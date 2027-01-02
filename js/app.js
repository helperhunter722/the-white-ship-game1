/**
 * Main application controller for The White Ship web app and Storyteller-style game.
 */
(function () {
  const audio = new window.AudioManager(window.ASSETS.sounds);

  const state = {
    route: "home",
    chapterIndex: 0,
    solvedChapters: new Set(),
    // Per-chapter array of panel objects: { bg: string|null, chars: string[] }
    boards: {},
    selectedTrayItem: null, // Click-to-select fallback alongside drag-and-drop
    dragPayload: null,
    legendShown: false,
    quizIndex: 0,
    quizScore: 0,
    quizAnswered: false,
    summaryUnlocked: false,
    presentationUnlocked: false,
    presentationIndex: 0,
    pendingSpoilerRoute: "quiz",
  };

  // Initialize blank boards for all chapters
  window.CHAPTERS.forEach((ch) => {
    state.boards[ch.id] = Array.from({ length: ch.panelCount }, () => ({
      bg: null,
      chars: [],
    }));
  });

  // DOM refs
  const views = {
    home: document.getElementById("view-home"),
    hub: document.getElementById("view-hub"),
    quiz: document.getElementById("view-quiz"),
    game: document.getElementById("view-game"),
    summary: document.getElementById("view-summary"),
    poem: document.getElementById("view-poem"),
    presentation: document.getElementById("view-presentation"),
    trailer: document.getElementById("view-trailer"),
    dictionary: document.getElementById("view-dictionary"),
  };
  const legendOverlayEl = document.getElementById("legendOverlay");

  const chapterTabsEl = document.getElementById("chapterTabs");
  const chapterSubtitleEl = document.getElementById("chapterSubtitle");
  const chapterTitleEl = document.getElementById("chapterTitle");
  const chapterGoalEl = document.getElementById("chapterGoal");
  const hintBoxEl = document.getElementById("hintBox");
  const panelGridEl = document.getElementById("panelGrid");
  const bgTrayEl = document.getElementById("bgTray");
  const tokenTrayEl = document.getElementById("tokenTray");
  const statusBannerEl = document.getElementById("statusBanner");
  const statusHeadingEl = document.getElementById("statusHeading");
  const statusMessageEl = document.getElementById("statusMessage");
  const watchEndingBtn = document.getElementById("watchEndingBtn");
  const nextChapterBtn = document.getElementById("nextChapterBtn");

  // Unlock browser audio on first user interaction
  const unlockOnce = () => {
    audio.unlock();
    const ch = currentChapter();
    if (state.route === "game" && ch?.ambience) {
      audio.playAmbience(ch.ambience);
    }
    window.removeEventListener("pointerdown", unlockOnce);
    window.removeEventListener("keydown", unlockOnce);
  };
  window.addEventListener("pointerdown", unlockOnce);
  window.addEventListener("keydown", unlockOnce);

  function currentChapter() {
    return window.CHAPTERS[state.chapterIndex];
  }

  function currentBoard() {
    return state.boards[currentChapter().id];
  }

  // --- Routing ---
  function navigate(route) {
    if (!views[route]) return;
    if (route === "summary" && !state.summaryUnlocked) {
      openSpoilerModal("summary");
      return;
    }
    if (route === "presentation" && !state.presentationUnlocked) {
      openSpoilerModal("presentation");
      return;
    }
    state.route = route;

    Object.entries(views).forEach(([key, el]) => {
      el.classList.toggle("active", key === route);
    });
    document.querySelectorAll(".nav-link").forEach((btn) => {
      const target = btn.dataset.route;
      const isGameSection = target === "hub" && (route === "hub" || route === "game" || route === "quiz");
      btn.classList.toggle("active", target === route || isGameSection);
    });
    const dictNavBtn = document.getElementById("openDictionaryBtn");
    if (dictNavBtn) dictNavBtn.classList.toggle("active", route === "dictionary");

    if (route === "game") {
      triggerChapterAnimation();
      renderGame();
      audio.playAmbience(currentChapter().ambience);
    } else if (route === "quiz") {
      audio.stopAmbience();
      renderQuizQuestion();
    } else if (route === "dictionary") {
      audio.stopAmbience();
      renderFullDictionary();
    } else if (route === "summary") {
      audio.stopAmbience();
      renderSummaryBook();
    } else if (route === "presentation") {
      audio.stopAmbience();
      renderPresentationSlide();
    } else if (route === "poem") {
      renderPoemCard();
      const poemMusic = window.POEM_DATA?.musicId || "poem_music";
      if (window.ASSETS?.sounds?.[poemMusic]) {
        audio.playAmbience(poemMusic);
      } else {
        audio.stopAmbience();
      }
    } else {
      audio.stopAmbience();
    }

    updateGlossaryButtonVisibility();
  }

  function triggerChapterAnimation() {
    panelGridEl.classList.remove("chapter-enter");
    void panelGridEl.offsetWidth;
    panelGridEl.classList.add("chapter-enter");
  }

  function maybeShowLegendTransition(ch, panel) {
    if (ch.id !== "ch04" || state.legendShown) return;
    if (panel.bg === "enesay_cliff" || panel.chars.includes("mother_deer")) {
      state.legendShown = true;
      legendOverlayEl.classList.remove("hidden");
      void legendOverlayEl.offsetWidth;
      setTimeout(() => legendOverlayEl.classList.add("hidden"), 2150);
    }
  }

  document.querySelectorAll("[data-route]").forEach((btn) => {
    btn.addEventListener("click", () => navigate(btn.dataset.route));
  });

  // --- Chapter Selection ---
  function selectChapter(index) {
    state.chapterIndex = Math.max(0, Math.min(window.CHAPTERS.length - 1, index));
    state.selectedTrayItem = null;
    hintBoxEl.classList.add("hidden");
    triggerChapterAnimation();
    renderGame();
    if (state.route === "game") {
      audio.playAmbience(currentChapter().ambience);
    }
  }

  function renderChapterTabs() {
    chapterTabsEl.innerHTML = "";
    window.CHAPTERS.forEach((ch, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chapter-tab";
      if (idx === state.chapterIndex) btn.classList.add("active");
      if (state.solvedChapters.has(ch.id)) btn.classList.add("solved");
      btn.innerHTML = `<span class="chapter-dot" aria-hidden="true"></span>Ch. ${ch.number}`;
      btn.addEventListener("click", () => selectChapter(idx));
      chapterTabsEl.appendChild(btn);
    });
  }

  // --- Game Rendering ---
  function renderGame(changedPanelIndex = -1) {
    const ch = currentChapter();
    const board = currentBoard();

    renderChapterTabs();
    chapterSubtitleEl.textContent = ch.subtitle;
    chapterTitleEl.textContent = ch.title;
    chapterGoalEl.textContent = ch.goal;
    hintBoxEl.textContent = ch.hint;

    panelGridEl.className = `panel-grid cols-${ch.panelCount}`;
    panelGridEl.innerHTML = "";

    const evals = board.map((panel, idx) => ch.evaluatePanel(panel, idx, board));

    board.forEach((panel, idx) => {
      const ev = evals[idx];
      const card = document.createElement("article");
      card.className = `story-panel mood-${ev.mood || "neutral"}`;
      card.dataset.panelIndex = String(idx);

      // Drag-and-drop listeners
      card.addEventListener("dragover", (e) => {
        e.preventDefault();
        card.classList.add("drag-over");
      });
      card.addEventListener("dragleave", () => card.classList.remove("drag-over"));
      card.addEventListener("drop", (e) => {
        e.preventDefault();
        card.classList.remove("drag-over");
        const payload = parseDropPayload(e);
        if (payload) applyItemToPanel(idx, payload);
      });

      // Click-to-place fallback when a tray card is selected
      card.addEventListener("click", (e) => {
        if (e.target.closest(".placed-token") || e.target.closest(".panel-bg-badge")) return;
        if (state.selectedTrayItem) {
          applyItemToPanel(idx, state.selectedTrayItem);
        }
      });

      const stage = document.createElement("div");
      stage.className = "panel-stage";

      const num = document.createElement("span");
      num.className = "panel-number";
      num.textContent = String(idx + 1);
      stage.appendChild(num);

      if (panel.bg && window.ASSETS.backgrounds[panel.bg]) {
        const bgAsset = window.ASSETS.backgrounds[panel.bg];
        const bgImg = document.createElement("img");
        bgImg.className = "panel-bg";
        bgImg.src = bgAsset.src;
        bgImg.alt = bgAsset.label;
        stage.appendChild(bgImg);

        const bgBadge = document.createElement("button");
        bgBadge.type = "button";
        bgBadge.className = "panel-bg-badge";
        bgBadge.title = "Click to remove setting";
        bgBadge.textContent = `${bgAsset.label} ×`;
        bgBadge.addEventListener("click", (e) => {
          e.stopPropagation();
          panel.bg = null;
          renderGame(idx);
        });
        stage.appendChild(bgBadge);
      } else if (panel.chars.length === 0) {
        const hint = document.createElement("div");
        hint.className = "panel-empty-hint";
        hint.textContent = "Drop a setting here";
        stage.appendChild(hint);
      }

      panel.chars.forEach((charId) => {
        const visualId = ev.spriteOverrides?.[charId] || charId;
        const asset = window.ASSETS.characters[visualId] || window.ASSETS.characters[charId];
        if (!asset) return;

        const tokenWrap = document.createElement("div");
        tokenWrap.className = "placed-token";
        tokenWrap.dataset.id = charId;
        if (asset.type === "prop") tokenWrap.classList.add("prop-token");
        if (charId === "white_ship") tokenWrap.classList.add("ship-token");
        tokenWrap.title = `Click to remove ${asset.label}`;

        if (ev.speech && ev.speech.target === charId) {
          const bubble = document.createElement("div");
          bubble.className = "speech-bubble";
          bubble.textContent = ev.speech.text;
          tokenWrap.appendChild(bubble);
        }

        const img = document.createElement("img");
        img.src = asset.src;
        img.alt = asset.label;
        tokenWrap.appendChild(img);

        tokenWrap.addEventListener("click", (e) => {
          e.stopPropagation();
          panel.chars = panel.chars.filter((id) => id !== charId);
          renderGame(idx);
        });

        stage.appendChild(tokenWrap);
      });

      const caption = document.createElement("div");
      caption.className = "panel-caption";
      caption.textContent = ev.caption;

      card.appendChild(stage);
      card.appendChild(caption);
      panelGridEl.appendChild(card);
    });

    // Play the SFX for the panel the user just interacted with
    if (changedPanelIndex >= 0 && evals[changedPanelIndex]?.sfx) {
      audio.playSfx(evals[changedPanelIndex].sfx);
    }

    renderTray(ch);
    updateGoalStatus(ch, ch.checkGoal(evals, board));
  }

  function renderTray(ch) {
    bgTrayEl.innerHTML = "";
    ch.backgrounds.forEach((bgId) => {
      const asset = window.ASSETS.backgrounds[bgId];
      if (!asset) return;
      bgTrayEl.appendChild(createTrayCard({ kind: "bg", id: bgId }, asset, true));
    });

    tokenTrayEl.innerHTML = "";
    ch.tokens.forEach((tokenId) => {
      const asset = window.ASSETS.characters[tokenId];
      if (!asset) return;
      tokenTrayEl.appendChild(createTrayCard({ kind: "char", id: tokenId }, asset, false));
    });
  }

  function createTrayCard(payload, asset, isBg) {
    const card = document.createElement("div");
    card.className = `tray-card ${isBg ? "bg-card" : ""}`;
    card.draggable = true;
    card.setAttribute("role", "button");
    card.tabIndex = 0;

    if (
      state.selectedTrayItem &&
      state.selectedTrayItem.kind === payload.kind &&
      state.selectedTrayItem.id === payload.id
    ) {
      card.classList.add("selected");
    }

    card.innerHTML = `
      <div class="tray-card-art">
        <img src="${asset.src}" alt="${asset.label}" />
      </div>
      <span>${asset.label}</span>
    `;

    card.addEventListener("dragstart", (e) => {
      state.dragPayload = payload;
      e.dataTransfer.setData("application/json", JSON.stringify(payload));
      e.dataTransfer.effectAllowed = "copy";
    });

    card.addEventListener("click", () => {
      const isSame =
        state.selectedTrayItem &&
        state.selectedTrayItem.kind === payload.kind &&
        state.selectedTrayItem.id === payload.id;
      state.selectedTrayItem = isSame ? null : payload;
      renderTray(currentChapter());
    });

    return card;
  }

  function parseDropPayload(event) {
    try {
      const raw = event.dataTransfer.getData("application/json");
      if (raw) return JSON.parse(raw);
    } catch (_) {
      // Fallback to in-memory payload if dataTransfer is unavailable.
    }
    return state.dragPayload;
  }

  function applyItemToPanel(panelIndex, payload) {
    const board = currentBoard();
    const panel = board[panelIndex];
    if (!panel) return;

    if (payload.kind === "bg") {
      panel.bg = payload.id;
    } else if (payload.kind === "char") {
      if (!panel.chars.includes(payload.id)) {
        // Allow up to 3 characters/props per panel (e.g., Grandpa + Boy + Schoolbag)
        if (panel.chars.length >= 3) {
          panel.chars.shift();
        }
        panel.chars.push(payload.id);
      }
    }

    maybeShowLegendTransition(currentChapter(), panel);
    state.selectedTrayItem = null;
    renderGame(panelIndex);
  }

  function updateGoalStatus(ch, result) {
    if (result.solved) {
      const newlySolved = !state.solvedChapters.has(ch.id);
      state.solvedChapters.add(ch.id);
      if (newlySolved) {
        audio.playSfx("puzzle_correct");
      }
      statusBannerEl.classList.remove("hidden");
      statusBannerEl.classList.add("solved");
      statusHeadingEl.textContent = "Chapter Complete";
      statusMessageEl.textContent = result.message;

      const hasNext = state.chapterIndex < window.CHAPTERS.length - 1;
      nextChapterBtn.classList.toggle("hidden", !hasNext);
      watchEndingBtn.classList.remove("hidden");
      renderChapterTabs();
    } else if (result.message) {
      statusBannerEl.classList.remove("hidden", "solved");
      statusHeadingEl.textContent = "An Alternate Ending";
      statusMessageEl.textContent = result.message;
      nextChapterBtn.classList.add("hidden");
      watchEndingBtn.classList.add("hidden");
    } else {
      statusBannerEl.classList.add("hidden");
      statusBannerEl.classList.remove("solved");
      nextChapterBtn.classList.add("hidden");
      watchEndingBtn.classList.add("hidden");
    }
  }

  // --- Controls ---
  document.getElementById("hintBtn").addEventListener("click", () => {
    hintBoxEl.classList.toggle("hidden");
  });

  document.getElementById("resetBtn").addEventListener("click", () => {
    const ch = currentChapter();
    state.boards[ch.id] = Array.from({ length: ch.panelCount }, () => ({ bg: null, chars: [] }));
    state.selectedTrayItem = null;
    hintBoxEl.classList.add("hidden");
    renderGame();
  });

  nextChapterBtn.addEventListener("click", () => {
    if (state.chapterIndex < window.CHAPTERS.length - 1) {
      selectChapter(state.chapterIndex + 1);
    }
  });

  watchEndingBtn.addEventListener("click", () => {
    window.Cinematic?.play(currentChapter().id, audio);
  });

  // --- Hub & Quiz Logic ---
  const spoilerModal = document.getElementById("spoilerModal");
  const spoilerHeadingEl = document.getElementById("spoilerHeading");
  const spoilerNoteEl = spoilerModal.querySelector(".modal-note");
  const quizProgressEl = document.getElementById("quizProgress");
  const quizScoreBadgeEl = document.getElementById("quizScoreBadge");
  const quizBodyEl = document.getElementById("quizBody");
  const quizHeadingEl = document.getElementById("quizHeading");
  const quizOptionsEl = document.getElementById("quizOptions");
  const quizFeedbackEl = document.getElementById("quizFeedback");
  const nextQuestionBtn = document.getElementById("nextQuestionBtn");
  const quizSummaryEl = document.getElementById("quizSummary");
  const quizFinalTitleEl = document.getElementById("quizFinalTitle");
  const quizFinalTextEl = document.getElementById("quizFinalText");
  const LETTERS = ["A", "B", "C", "D", "E"];

  function openSpoilerModal(targetRoute) {
    state.pendingSpoilerRoute = targetRoute;
    if (targetRoute === "summary") {
      spoilerHeadingEl.textContent = "Spoiler Warning";
      spoilerNoteEl.innerHTML =
        "This book summary contains <strong>major spoilers</strong> from <em>The White Ship</em>, including key events from the ending. If you have not read the book yet, consider playing the spoiler-free Game first.";
    } else if (targetRoute === "presentation") {
      spoilerHeadingEl.textContent = "Spoiler Warning";
      spoilerNoteEl.innerHTML =
        "This presentation covers the full novel, including <strong>major spoilers</strong> and the ending of <em>The White Ship</em>. If you have not read the book yet, consider playing the spoiler-free Game first.";
    } else {
      spoilerHeadingEl.textContent = "Spoiler Warning";
      spoilerNoteEl.innerHTML =
        "This test contains <strong>major spoilers</strong> from <em>The White Ship</em>, including key events from the ending. If you have not read the book yet, consider playing the spoiler-free Game first.";
    }
    spoilerModal.classList.remove("hidden");
  }

  document.getElementById("chooseGameBtn").addEventListener("click", () => navigate("game"));
  document.getElementById("chooseTestBtn").addEventListener("click", () => {
    openSpoilerModal("quiz");
  });
  document.getElementById("acceptSpoilerBtn").addEventListener("click", () => {
    spoilerModal.classList.add("hidden");
    if (state.pendingSpoilerRoute === "summary") {
      state.summaryUnlocked = true;
      navigate("summary");
    } else if (state.pendingSpoilerRoute === "presentation") {
      state.presentationUnlocked = true;
      navigate("presentation");
    } else {
      resetQuiz();
      navigate("quiz");
    }
  });

  function resetQuiz() {
    state.quizIndex = 0;
    state.quizScore = 0;
    state.quizAnswered = false;
    quizBodyEl.classList.remove("hidden");
    quizSummaryEl.classList.add("hidden");
    renderQuizQuestion();
  }

  function renderQuizQuestion() {
    const questions = window.QUIZ_QUESTIONS || [];
    if (state.quizIndex >= questions.length) {
      quizBodyEl.classList.add("hidden");
      quizSummaryEl.classList.remove("hidden");
      quizProgressEl.textContent = "Finished";
      quizScoreBadgeEl.textContent = `Score: ${state.quizScore} / ${questions.length}`;
      quizFinalTitleEl.textContent =
        state.quizScore >= questions.length - 1 ? "Outstanding!" :
        state.quizScore >= Math.ceil(questions.length / 2) ? "Well Done" : "Keep Reading";
      quizFinalTextEl.textContent = `You answered ${state.quizScore} out of ${questions.length} questions correctly.`;
      return;
    }

    const q = questions[state.quizIndex];
    state.quizAnswered = false;
    quizProgressEl.textContent = `Question ${state.quizIndex + 1} / ${questions.length}`;
    quizScoreBadgeEl.textContent = `Score: ${state.quizScore}`;
    quizHeadingEl.textContent = q.question;
    quizFeedbackEl.classList.add("hidden");
    quizFeedbackEl.classList.remove("correct", "incorrect");
    nextQuestionBtn.classList.add("hidden");
    quizOptionsEl.innerHTML = "";

    q.options.forEach((optText, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-option";
      btn.innerHTML = `<span class="option-letter">${LETTERS[idx]}</span><span>${optText}</span>`;
      btn.addEventListener("click", () => handleQuizAnswer(idx, btn));
      quizOptionsEl.appendChild(btn);
    });
  }

  function handleQuizAnswer(chosenIdx, clickedBtn) {
    if (state.quizAnswered) return;
    state.quizAnswered = true;

    const q = window.QUIZ_QUESTIONS[state.quizIndex];
    const buttons = quizOptionsEl.querySelectorAll(".quiz-option");
    buttons.forEach((b, i) => {
      b.disabled = true;
      if (i === q.answer) b.classList.add("correct");
    });

    if (chosenIdx === q.answer) {
      state.quizScore += 1;
      audio.playSfx("quiz_correct");
      quizFeedbackEl.className = "quiz-feedback correct";
      quizFeedbackEl.textContent = `Correct — ${q.explanation}`;
    } else {
      clickedBtn.classList.add("incorrect");
      audio.playSfx("quiz_incorrect");
      quizFeedbackEl.className = "quiz-feedback incorrect";
      quizFeedbackEl.textContent = `Incorrect — ${q.explanation}`;
    }

    quizScoreBadgeEl.textContent = `Score: ${state.quizScore}`;
    nextQuestionBtn.textContent =
      state.quizIndex === window.QUIZ_QUESTIONS.length - 1 ? "See Results →" : "Next Question →";
    nextQuestionBtn.classList.remove("hidden");
  }

  nextQuestionBtn.addEventListener("click", () => {
    state.quizIndex += 1;
    renderQuizQuestion();
  });

  document.getElementById("retryQuizBtn").addEventListener("click", resetQuiz);

  // --- Context-Aware Mini Glossary (non-destructive overlay) ---
  const glossaryModal = document.getElementById("glossaryModal");
  const openGlossaryBtn = document.getElementById("openGlossaryBtn");
  const glossaryHeadingEl = document.getElementById("glossaryHeading");
  const glossarySubtitleEl = document.getElementById("glossarySubtitle");
  const glossaryListEl = document.getElementById("glossaryList");

  function updateGlossaryButtonVisibility() {
    // Intentionally excluded on the Trailer and full Dictionary pages
    openGlossaryBtn.classList.toggle(
      "hidden",
      state.route === "trailer" || state.route === "dictionary"
    );
  }

  function getActiveGlossaryData() {
    const g = window.GLOSSARY;
    if (!g) return null;
    if (state.route === "game") {
      const ch = currentChapter();
      return g.game?.[ch.id] || null;
    }
    if (state.route === "presentation") {
      const seq = getPresentationSequence();
      const activeSlide = seq[state.presentationIndex];
      return (activeSlide && g.presentation?.[activeSlide.id]) || null;
    }
    return g[state.route] || null;
  }

  function renderGlossary() {
    const data = getActiveGlossaryData();
    glossaryListEl.innerHTML = "";

    if (!data) {
      glossaryHeadingEl.textContent = "Mini Glossary";
      glossarySubtitleEl.textContent = "";
      glossaryListEl.innerHTML = `<div class="glossary-empty">No glossary entries configured for this page yet.</div>`;
      return;
    }

    glossaryHeadingEl.textContent = data.title || "Mini Glossary";
    glossarySubtitleEl.textContent = data.subtitle || "";

    if (!data.entries || data.entries.length === 0) {
      glossaryListEl.innerHTML = `<div class="glossary-empty">Vocabulary list ready — add words in <code>js/glossary.js</code> once this section's text is added.</div>`;
      return;
    }

    data.entries.forEach((item) => {
      const row = document.createElement("div");
      row.className = "glossary-item";
      const badge = item.level ? `<span class="glossary-level">${item.level}</span>` : "";
      row.innerHTML = `
        <div class="glossary-word">${item.word}${badge}</div>
        <div class="glossary-meaning">${item.meaning}</div>
      `;
      glossaryListEl.appendChild(row);
    });
  }

  openGlossaryBtn.addEventListener("click", () => {
    renderGlossary();
    glossaryModal.classList.remove("hidden");
  });

  // --- Full Dictionary Page (collects every entry from window.GLOSSARY) ---
  const fullDictGridEl = document.getElementById("fullDictGrid");
  const dictSearchInput = document.getElementById("dictSearchInput");
  const dictFilterBarEl = document.getElementById("dictFilterBar");
  const dictCountBadgeEl = document.getElementById("dictCountBadge");
  let activeDictFilter = "all";

  function collectAllDictionaryEntries() {
    const g = window.GLOSSARY || {};
    const sections = [
      { key: "home", label: "Home", entries: g.home?.entries || [] },
      { key: "hub", label: "Game / Test", entries: g.hub?.entries || [] },
      { key: "ch01", label: "Ch. 1", entries: g.game?.ch01?.entries || [] },
      { key: "ch02", label: "Ch. 2", entries: g.game?.ch02?.entries || [] },
      { key: "ch03", label: "Ch. 3", entries: g.game?.ch03?.entries || [] },
      { key: "ch04", label: "Ch. 4", entries: g.game?.ch04?.entries || [] },
      { key: "quiz", label: "Test", entries: g.quiz?.entries || [] },
      { key: "summary", label: "Summary", entries: g.summary?.entries || [] },
      { key: "poem", label: "Poem", entries: g.poem?.entries || [] },
      {
        key: "presentation",
        label: "Presentation",
        entries: g.presentation
          ? Object.values(g.presentation).flatMap((s) => s.entries || [])
          : [],
      },
    ];

    const byWord = new Map();
    sections.forEach((sec) => {
      sec.entries.forEach((item) => {
        const norm = item.word.toLowerCase();
        if (!byWord.has(norm)) {
          byWord.set(norm, {
            word: item.word,
            level: item.level || "",
            meaning: item.meaning,
            sources: [sec.label],
            keys: [sec.key],
          });
        } else {
          const existing = byWord.get(norm);
          if (!existing.sources.includes(sec.label)) existing.sources.push(sec.label);
          if (!existing.keys.includes(sec.key)) existing.keys.push(sec.key);
        }
      });
    });

    return {
      sections: sections.filter((s) => s.entries.length > 0),
      entries: Array.from(byWord.values()).sort((a, b) => a.word.localeCompare(b.word)),
    };
  }

  function renderFullDictionary() {
    const { sections, entries } = collectAllDictionaryEntries();
    const q = dictSearchInput.value.trim().toLowerCase();

    dictFilterBarEl.innerHTML = "";
    const allBtn = document.createElement("button");
    allBtn.type = "button";
    allBtn.className = `dict-filter-btn ${activeDictFilter === "all" ? "active" : ""}`;
    allBtn.textContent = "All";
    allBtn.addEventListener("click", () => {
      activeDictFilter = "all";
      renderFullDictionary();
    });
    dictFilterBarEl.appendChild(allBtn);

    sections.forEach((sec) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `dict-filter-btn ${activeDictFilter === sec.key ? "active" : ""}`;
      btn.textContent = sec.label;
      btn.addEventListener("click", () => {
        activeDictFilter = sec.key;
        renderFullDictionary();
      });
      dictFilterBarEl.appendChild(btn);
    });

    const filtered = entries.filter((item) => {
      const matchesFilter = activeDictFilter === "all" || item.keys.includes(activeDictFilter);
      const matchesQuery =
        !q ||
        item.word.toLowerCase().includes(q) ||
        item.meaning.toLowerCase().includes(q);
      return matchesFilter && matchesQuery;
    });

    dictCountBadgeEl.textContent = `${filtered.length} words`;
    fullDictGridEl.innerHTML = "";

    if (filtered.length === 0) {
      fullDictGridEl.innerHTML = `<div class="glossary-empty">No matching words found.</div>`;
      return;
    }

    filtered.forEach((item) => {
      const row = document.createElement("div");
      row.className = "glossary-item";
      const badge = item.level ? `<span class="glossary-level">${item.level}</span>` : "";
      row.innerHTML = `
        <div class="glossary-word">${item.word}${badge}</div>
        <div class="dict-source-tag">${item.sources.join(" · ")}</div>
        <div class="glossary-meaning">${item.meaning}</div>
      `;
      fullDictGridEl.appendChild(row);
    });
  }

  dictSearchInput.addEventListener("input", renderFullDictionary);

  // --- Summary CSS 3D Flipbook (driven by js/summary.js) ---
  const summaryKickerEl = document.getElementById("summaryKicker");
  const summaryHeadingEl = document.getElementById("summaryHeading");
  const summarySpoilerBadgeEl = document.getElementById("summarySpoilerBadge");
  const summarySwipeHintEl = document.getElementById("summarySwipeHint");
  const summaryPageCounterEl = document.getElementById("summaryPageCounter");
  const summaryFlipbookEl = document.getElementById("summaryFlipbook");
  const flipbookPagesEl = document.getElementById("flipbookPages");
  const flipSheetEl = document.getElementById("flipSheet");
  const flipFrontEl = document.getElementById("flipFront");
  const flipBackEl = document.getElementById("flipBack");
  const flipEdgePrevBtn = document.getElementById("flipEdgePrev");
  const flipEdgeNextBtn = document.getElementById("flipEdgeNext");

  const singlePageQuery = window.matchMedia("(max-width: 780px)");
  let summaryCoverClosed = true;
  let summaryPageIndex = 0;
  let summaryFlipping = false;
  let dragStartX = null;
  let dragDeltaX = 0;

  function buildCoverMarkup(cover) {
    if (!cover) return "";
    return `
      <article class="book-cover" role="button" tabindex="0" aria-label="Open book cover">
        <div class="book-cover-eyebrow">${cover.eyebrow || ""}</div>
        <div class="book-cover-center">
          <div class="book-cover-emblem" aria-hidden="true">${cover.emblem || "◈"}</div>
          <h3 class="book-cover-title">${cover.title || "Book Summary"}</h3>
          <div class="book-cover-subtitle">${cover.subtitle || ""}</div>
          ${cover.note ? `<p class="book-cover-note">${cover.note}</p>` : ""}
        </div>
        <div class="book-cover-prompt">${cover.prompt || "Swipe or tap to open →"}</div>
      </article>
    `;
  }

  function isSingleBookMode() {
    return singlePageQuery.matches;
  }

  function bookStepSize() {
    return isSingleBookMode() ? 1 : 2;
  }

  function bookMaxIndex(total) {
    if (total <= 0) return 0;
    const step = bookStepSize();
    return step === 1 ? total - 1 : Math.floor((total - 1) / 2) * 2;
  }

  function buildBookPageMarkup(page, pageNum, total, sideClass = "") {
    if (!page) {
      return `<article class="book-page book-page-blank ${sideClass}" aria-hidden="true"></article>`;
    }

    if (page.type === "overview") {
      const charsHtml = (page.characters || [])
        .map(
          (c) => `<div class="book-char-card"><h4>${c.name}</h4><p>${c.role}</p></div>`
        )
        .join("");
      const themesHtml = (page.themes || [])
        .map((t) => `<span class="book-theme-tag">${t}</span>`)
        .join("");
      const ctaHtml = page.ctaLabel
        ? `<button class="btn-primary book-cta-btn" data-book-route="${page.ctaRoute || "hub"}" type="button">${page.ctaLabel}</button>`
        : "";
      return `
        <article class="book-page ${sideClass}">
          <div>
            ${page.label ? `<div class="book-page-label">${page.label}</div>` : ""}
            <h3 class="book-page-heading">${page.heading || ""}</h3>
            <div class="book-char-grid">${charsHtml}</div>
            <div class="book-themes">${themesHtml}</div>
            ${page.footnote ? `<p class="book-footnote">${page.footnote}</p>` : ""}
            ${ctaHtml}
          </div>
          <div class="book-page-footer">${pageNum} / ${total}</div>
        </article>
      `;
    }

    const parasHtml = (page.paragraphs || []).map((p) => `<p>${p}</p>`).join("");
    const quoteHtml = page.quote ? `<blockquote class="book-page-quote">${page.quote}</blockquote>` : "";

    return `
      <article class="book-page ${sideClass}">
        <div>
          ${page.label ? `<div class="book-page-label">${page.label}</div>` : ""}
          <h3 class="book-page-heading">${page.heading || ""}</h3>
          <div class="book-page-body">${parasHtml}</div>
          ${quoteHtml}
        </div>
        <div class="book-page-footer">${pageNum} / ${total}</div>
      </article>
    `;
  }

  function bindBookCtaButtons(container) {
    container.querySelectorAll("[data-book-route]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        navigate(btn.dataset.bookRoute);
      });
    });
  }

  function renderSummaryBook() {
    const book = window.SUMMARY_BOOK;
    if (!book || !summaryFlipbookEl) return;

    const pages = book.pages || [];
    const total = pages.length;
    const single = isSingleBookMode();

    summaryKickerEl.textContent = book.kicker || "Companion Section";
    summaryHeadingEl.textContent = book.title || "Book Summary";
    summarySpoilerBadgeEl.textContent = book.badge || "Contains Spoilers";

    if (summaryCoverClosed && book.cover) {
      flipbookPagesEl.classList.add("is-cover");
      flipbookPagesEl.innerHTML = buildCoverMarkup(book.cover);
      summarySwipeHintEl.textContent = book.cover.prompt || "Swipe or tap to open →";
      summaryPageCounterEl.textContent = "Cover";
      flipEdgePrevBtn.disabled = true;
      flipEdgeNextBtn.disabled = false;

      const coverEl = flipbookPagesEl.querySelector(".book-cover");
      if (coverEl) {
        coverEl.addEventListener("click", () => openSummaryCover());
        coverEl.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openSummaryCover();
          }
        });
      }
      return;
    }

    flipbookPagesEl.classList.remove("is-cover");
    summarySwipeHintEl.textContent = book.swipeHint || "Swipe or click the page edges to turn";

    if (!single && summaryPageIndex % 2 !== 0) {
      summaryPageIndex -= 1;
    }
    summaryPageIndex = Math.max(0, Math.min(summaryPageIndex, bookMaxIndex(total)));

    if (single) {
      flipbookPagesEl.innerHTML = buildBookPageMarkup(pages[summaryPageIndex], summaryPageIndex + 1, total);
      summaryPageCounterEl.textContent = `${summaryPageIndex + 1} / ${total}`;
    } else {
      const left = buildBookPageMarkup(pages[summaryPageIndex], summaryPageIndex + 1, total, "book-page-left");
      const right = buildBookPageMarkup(pages[summaryPageIndex + 1], summaryPageIndex + 2, total, "book-page-right");
      flipbookPagesEl.innerHTML = left + right;
      const endNum = Math.min(summaryPageIndex + 2, total);
      summaryPageCounterEl.textContent =
        endNum > summaryPageIndex + 1
          ? `${summaryPageIndex + 1}–${endNum} / ${total}`
          : `${summaryPageIndex + 1} / ${total}`;
    }

    bindBookCtaButtons(flipbookPagesEl);
    flipEdgePrevBtn.disabled = !book.cover && summaryPageIndex <= 0;
    flipEdgeNextBtn.disabled = summaryPageIndex >= bookMaxIndex(total);
  }

  function openSummaryCover() {
    const book = window.SUMMARY_BOOK;
    if (!book || !book.cover || !summaryCoverClosed || summaryFlipping) return;
    summaryFlipping = true;

    const pages = book.pages || [];
    const total = pages.length;
    const single = isSingleBookMode();

    // Heavier hardcover open sound fired simultaneously with the flip
    audio.unlock();
    audio.playCoverTurn(book.cover.soundId || "cover_open", false);

    // Prepare pages underneath while the cover swings open
    flipbookPagesEl.classList.remove("is-cover");
    if (single) {
      flipbookPagesEl.innerHTML = buildBookPageMarkup(pages[0], 1, total);
    } else {
      flipbookPagesEl.innerHTML =
        buildBookPageMarkup(pages[0], 1, total, "book-page-left") +
        buildBookPageMarkup(pages[1], 2, total, "book-page-right");
    }

    flipSheetEl.className = "flip-sheet is-cover-sheet";
    flipFrontEl.innerHTML = buildCoverMarkup(book.cover);
    flipBackEl.innerHTML = `<article class="book-page book-page-blank" aria-hidden="true"></article>`;
    flipSheetEl.style.transform = "translateX(-50%) rotateY(0deg)";
    flipSheetEl.classList.remove("hidden");
    void flipSheetEl.offsetWidth;
    flipSheetEl.classList.add("animating");
    flipSheetEl.style.transform = "translateX(-50%) rotateY(-165deg)";

    setTimeout(() => {
      summaryCoverClosed = false;
      summaryPageIndex = 0;
      flipSheetEl.classList.add("hidden");
      flipSheetEl.classList.remove("animating");
      flipSheetEl.style.transform = "";
      renderSummaryBook();
      summaryFlipping = false;
    }, 620);
  }

  function closeSummaryCover() {
    const book = window.SUMMARY_BOOK;
    if (!book || !book.cover || summaryCoverClosed || summaryFlipping) return;
    summaryFlipping = true;

    // Heavier hardcover close sound fired simultaneously with the flip
    audio.unlock();
    audio.playCoverTurn(book.cover.soundId || "cover_open", true);

    flipSheetEl.className = "flip-sheet is-cover-sheet";
    flipFrontEl.innerHTML = buildCoverMarkup(book.cover);
    flipBackEl.innerHTML = `<article class="book-page book-page-blank" aria-hidden="true"></article>`;
    flipSheetEl.style.transform = "translateX(-50%) rotateY(-165deg)";
    flipSheetEl.classList.remove("hidden");
    void flipSheetEl.offsetWidth;
    flipSheetEl.classList.add("animating");
    flipSheetEl.style.transform = "translateX(-50%) rotateY(0deg)";

    setTimeout(() => {
      summaryCoverClosed = true;
      summaryPageIndex = 0;
      flipSheetEl.classList.add("hidden");
      flipSheetEl.classList.remove("animating");
      flipSheetEl.style.transform = "";
      renderSummaryBook();
      summaryFlipping = false;
    }, 620);
  }

  function flipSummaryBook(direction) {
    const book = window.SUMMARY_BOOK;
    if (!book || summaryFlipping) return;

    if (summaryCoverClosed && book.cover) {
      if (direction > 0) openSummaryCover();
      return;
    }

    const pages = book.pages || [];
    const total = pages.length;
    const step = bookStepSize();
    const targetIndex = summaryPageIndex + direction * step;

    if (direction < 0 && summaryPageIndex <= 0 && book.cover) {
      closeSummaryCover();
      return;
    }

    if (targetIndex < 0 || targetIndex > bookMaxIndex(total)) return;

    summaryFlipping = true;
    const single = isSingleBookMode();

    // Trigger page-turn sound at the exact moment the flip begins (zero delay)
    audio.unlock();
    audio.playPageTurn(book.pageTurnSoundId || "page_turn");

    // Configure floating 3D sheet faces
    flipSheetEl.className = "flip-sheet";
    if (single) {
      flipSheetEl.classList.add("is-single");
      flipFrontEl.innerHTML = buildBookPageMarkup(pages[summaryPageIndex], summaryPageIndex + 1, total);
      flipBackEl.innerHTML = buildBookPageMarkup(pages[targetIndex], targetIndex + 1, total);
      flipSheetEl.style.transform = direction > 0 ? "rotateY(0deg)" : "rotateY(-180deg)";
    } else if (direction > 0) {
      flipSheetEl.classList.add("from-right");
      flipFrontEl.innerHTML = buildBookPageMarkup(pages[summaryPageIndex + 1], summaryPageIndex + 2, total, "book-page-right");
      flipBackEl.innerHTML = buildBookPageMarkup(pages[targetIndex], targetIndex + 1, total, "book-page-left");
      flipSheetEl.style.transform = "rotateY(0deg)";
      // Reveal next right page underneath while the sheet turns over
      flipbookPagesEl.innerHTML =
        buildBookPageMarkup(pages[summaryPageIndex], summaryPageIndex + 1, total, "book-page-left") +
        buildBookPageMarkup(pages[targetIndex + 1], targetIndex + 2, total, "book-page-right");
    } else {
      flipSheetEl.classList.add("from-left");
      flipFrontEl.innerHTML = buildBookPageMarkup(pages[summaryPageIndex], summaryPageIndex + 1, total, "book-page-left");
      flipBackEl.innerHTML = buildBookPageMarkup(pages[targetIndex + 1], targetIndex + 2, total, "book-page-right");
      flipSheetEl.style.transform = "rotateY(0deg)";
      // Reveal previous left page underneath while the sheet flips back
      flipbookPagesEl.innerHTML =
        buildBookPageMarkup(pages[targetIndex], targetIndex + 1, total, "book-page-left") +
        buildBookPageMarkup(pages[summaryPageIndex + 1], summaryPageIndex + 2, total, "book-page-right");
    }

    flipSheetEl.classList.remove("hidden");
    void flipSheetEl.offsetWidth;
    flipSheetEl.classList.add("animating");

    if (single) {
      flipSheetEl.style.transform = direction > 0 ? "rotateY(-180deg)" : "rotateY(0deg)";
    } else {
      flipSheetEl.style.transform = direction > 0 ? "rotateY(-180deg)" : "rotateY(180deg)";
    }

    setTimeout(() => {
      summaryPageIndex = targetIndex;
      flipSheetEl.classList.add("hidden");
      flipSheetEl.classList.remove("animating");
      flipSheetEl.style.transform = "";
      renderSummaryBook();
      summaryFlipping = false;
    }, 560);
  }

  if (summaryFlipbookEl) {
    flipEdgePrevBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      flipSummaryBook(-1);
    });
    flipEdgeNextBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      flipSummaryBook(1);
    });

    summaryFlipbookEl.addEventListener("keydown", (e) => {
      if (state.route !== "summary") return;
      if (e.key === "ArrowRight") flipSummaryBook(1);
      if (e.key === "ArrowLeft") flipSummaryBook(-1);
    });

    // Touch swipe & mouse drag gesture
    summaryFlipbookEl.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button")) return;
      if (summaryFlipping) return;
      dragStartX = e.clientX;
      dragDeltaX = 0;
    });

    summaryFlipbookEl.addEventListener("pointermove", (e) => {
      if (dragStartX === null || summaryFlipping) return;
      dragDeltaX = e.clientX - dragStartX;
      const tilt = Math.max(-10, Math.min(10, dragDeltaX / 18));
      flipbookPagesEl.style.transform = `perspective(1800px) rotateY(${tilt}deg)`;
    });

    const endDrag = () => {
      if (dragStartX === null) return;
      flipbookPagesEl.style.transform = "";
      const dx = dragDeltaX;
      dragStartX = null;
      dragDeltaX = 0;
      if (Math.abs(dx) > 48) {
        flipSummaryBook(dx < 0 ? 1 : -1);
      }
    };

    summaryFlipbookEl.addEventListener("pointerup", endDrag);
    summaryFlipbookEl.addEventListener("pointercancel", endDrag);
    summaryFlipbookEl.addEventListener("pointerleave", endDrag);

    singlePageQuery.addEventListener?.("change", () => {
      if (state.route === "summary") renderSummaryBook();
    });
  }

  // --- Poem 3D Rotatable Paper Sheet (driven by js/poem.js) ---
  const poemKickerEl = document.getElementById("poemKicker");
  const poemHeadingEl = document.getElementById("poemHeading");
  const poemSubtitleEl = document.getElementById("poemSubtitle");
  const poemCard3DEl = document.getElementById("poemCard3D");
  const poemFrontFaceEl = document.getElementById("poemFrontFace");
  const poemBackFaceEl = document.getElementById("poemBackFace");
  const poemFlipHintEl = document.getElementById("poemFlipHint");
  const poemSideBadgeEl = document.getElementById("poemSideBadge");

  let poemFlipped = false;
  let poemDragStartX = null;
  let poemDragDeltaX = 0;
  let poemDidDrag = false;

  function renderPoemCard() {
    const data = window.POEM_DATA;
    if (!data || !poemCard3DEl) return;

    poemKickerEl.textContent = data.kicker || "Companion Section";
    poemHeadingEl.textContent = data.heading || "Poem";
    poemSubtitleEl.textContent = data.subtitle || "";
    poemFlipHintEl.textContent = data.flipHint || "Swipe or tap the paper to turn it over";

    const front = data.front || {};
    const stanzasHtml = (front.stanzas || [])
      .map((lines) => `<p class="poem-stanza">${lines.join("<br />")}</p>`)
      .join("");

    poemFrontFaceEl.innerHTML = `
      <div>
        ${front.eyebrow ? `<div class="poem-eyebrow">${front.eyebrow}</div>` : ""}
        <h3 class="poem-paper-title">${front.title || ""}</h3>
        <div class="poem-divider" aria-hidden="true"></div>
        <div class="poem-stanzas">${stanzasHtml}</div>
      </div>
      ${front.footer ? `<div class="poem-paper-footer">${front.footer}</div>` : ""}
    `;

    const back = data.back || {};
    const backParasHtml = (back.paragraphs || []).map((p) => `<p>${p}</p>`).join("");

    poemBackFaceEl.innerHTML = `
      <div>
        ${back.eyebrow ? `<div class="poem-eyebrow">${back.eyebrow}</div>` : ""}
        <h3 class="poem-paper-title">${back.title || ""}</h3>
        <div class="poem-divider" aria-hidden="true"></div>
        <div class="poem-back-body">${backParasHtml}</div>
        ${back.signature ? `<p class="poem-back-sig">${back.signature}</p>` : ""}
      </div>
      ${back.footer ? `<div class="poem-paper-footer">${back.footer}</div>` : ""}
    `;

    poemCard3DEl.classList.toggle("is-flipped", poemFlipped);
    poemCard3DEl.setAttribute("aria-pressed", String(poemFlipped));
    poemSideBadgeEl.textContent = poemFlipped ? "Back" : "Front";
  }

  function flipPoemCard(targetState = !poemFlipped) {
    if (!poemCard3DEl || targetState === poemFlipped) return;
    poemFlipped = targetState;
    audio.unlock();
    audio.playPageTurn(window.POEM_DATA?.flipSoundId || "page_turn");
    poemCard3DEl.style.transform = "";
    poemCard3DEl.classList.toggle("is-flipped", poemFlipped);
    poemCard3DEl.setAttribute("aria-pressed", String(poemFlipped));
    poemSideBadgeEl.textContent = poemFlipped ? "Back" : "Front";
  }

  if (poemCard3DEl) {
    poemCard3DEl.addEventListener("pointerdown", (e) => {
      poemDragStartX = e.clientX;
      poemDragDeltaX = 0;
      poemDidDrag = false;
      poemCard3DEl.classList.add("is-dragging");
    });

    poemCard3DEl.addEventListener("pointermove", (e) => {
      if (poemDragStartX === null) return;
      poemDragDeltaX = e.clientX - poemDragStartX;
      if (Math.abs(poemDragDeltaX) > 10) poemDidDrag = true;
      const baseAngle = poemFlipped ? 180 : 0;
      const dragAngle = Math.max(-75, Math.min(75, poemDragDeltaX * 0.45));
      poemCard3DEl.style.transform = `rotateY(${baseAngle + dragAngle}deg)`;
    });

    const endPoemDrag = () => {
      if (poemDragStartX === null) return;
      const dx = poemDragDeltaX;
      const wasDragged = poemDidDrag;
      poemDragStartX = null;
      poemDragDeltaX = 0;
      poemCard3DEl.classList.remove("is-dragging");
      poemCard3DEl.style.transform = "";

      if (Math.abs(dx) > 48) {
        flipPoemCard(dx < 0 ? !poemFlipped : !poemFlipped);
      } else if (!wasDragged) {
        flipPoemCard();
      }
    };

    poemCard3DEl.addEventListener("pointerup", endPoemDrag);
    poemCard3DEl.addEventListener("pointercancel", endPoemDrag);
    poemCard3DEl.addEventListener("pointerleave", () => {
      if (poemDragStartX !== null) endPoemDrag();
    });

    poemCard3DEl.addEventListener("keydown", (e) => {
      if (state.route !== "poem") return;
      if (e.key === "Enter" || e.key === " " || e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        flipPoemCard();
      }
    });
  }

  // --- Presentation View (interactive slides driven by js/presentation.js) ---
  const presKickerEl = document.getElementById("presKicker");
  const presHeadingEl = document.getElementById("presentationHeading");
  const presSpoilerBadgeEl = document.getElementById("presSpoilerBadge");
  const presCounterEl = document.getElementById("presCounter");
  const presStageEl = document.getElementById("presStage");
  const presPrevBtn = document.getElementById("presPrevBtn");
  const presNextBtn = document.getElementById("presNextBtn");
  const presDotsEl = document.getElementById("presDots");
  const presSwipeHintEl = document.getElementById("presSwipeHint");
  let presDragStartX = null;

  function getPresentationSequence() {
    const p = window.PRESENTATION_DATA;
    if (!p) return [];
    const seq = [];
    if (p.intro) seq.push(p.intro);
    (p.slides || []).forEach((s) => seq.push(s));
    if (p.outro) seq.push(p.outro);
    return seq;
  }

  function renderPresentationSlide() {
    const data = window.PRESENTATION_DATA;
    if (!data || !presStageEl) return;

    const seq = getPresentationSequence();
    if (seq.length === 0) return;

    const mainCount = (data.slides || []).length;
    state.presentationIndex = Math.max(0, Math.min(state.presentationIndex, seq.length - 1));
    const item = seq[state.presentationIndex];

    presKickerEl.textContent = data.kicker || "Interactive Literary Presentation";
    presHeadingEl.textContent = data.title || "Presentation";
    presSpoilerBadgeEl.textContent = data.spoilerBadge || "Contains Spoilers";
    presSwipeHintEl.textContent = data.swipeHint || "";

    if (item.type === "intro") {
      presCounterEl.textContent = "Opening";
      const bgUrl = item.background ? new URL(item.background, window.location.href).href : "";
      presStageEl.innerHTML = `
        <article class="pres-hero" style="background-image: url('${bgUrl}')">
          <div class="pres-hero-inner">
            ${item.eyebrow ? `<div class="pres-hero-eyebrow">${item.eyebrow}</div>` : ""}
            <h3 class="pres-hero-title">${item.title || ""}</h3>
            ${item.quote ? `<p class="pres-hero-quote">${item.quote}</p>` : ""}
            ${item.subtitle ? `<p class="pres-hero-sub">${item.subtitle}</p>` : ""}
            <button class="btn-primary" id="presBeginBtn" type="button">${item.ctaLabel || "Begin Presentation →"}</button>
          </div>
        </article>
      `;
      const beginBtn = document.getElementById("presBeginBtn");
      if (beginBtn) {
        beginBtn.addEventListener("click", () => goToPresentationSlide(1));
      }
    } else if (item.type === "outro") {
      presCounterEl.textContent = "Closing";
      const bgUrl = item.background ? new URL(item.background, window.location.href).href : "";
      const tr = item.trailer || {};
      let trailerContent = "";
      if (tr.localSrc) {
        trailerContent = `<video controls preload="metadata" src="${tr.localSrc}"></video>`;
      } else if (tr.embedUrl) {
        trailerContent = `<iframe src="${tr.embedUrl}" title="Book Trailer" allowfullscreen loading="lazy"></iframe>`;
      } else {
        trailerContent = `<p>${tr.placeholderText || "Trailer video slot ready."}</p>`;
      }
      const actionsHtml = (item.actions || [])
        .map((a) => `<button class="btn-${a.style || "secondary"}" data-pres-route="${a.route}" type="button">${a.label}</button>`)
        .join("");

      presStageEl.innerHTML = `
        <article class="pres-hero" style="background-image: url('${bgUrl}')">
          <div class="pres-hero-inner">
            ${item.eyebrow ? `<div class="pres-hero-eyebrow">${item.eyebrow}</div>` : ""}
            ${item.quote ? `<p class="pres-hero-quote">${item.quote}</p>` : ""}
            ${item.thankYou ? `<div class="pres-thank-you">${item.thankYou}</div>` : ""}
            <div class="pres-trailer-box">
              <h4>${tr.heading || "Book Trailer"}</h4>
              ${trailerContent}
            </div>
            ${actionsHtml ? `<div class="pres-hero-actions">${actionsHtml}</div>` : ""}
          </div>
        </article>
      `;
      presStageEl.querySelectorAll("[data-pres-route]").forEach((btn) => {
        btn.addEventListener("click", () => navigate(btn.dataset.presRoute));
      });
    } else {
      presCounterEl.textContent = `${item.number} / ${mainCount}`;
      const parasHtml = (item.paragraphs || []).map((p) => `<p>${p}</p>`).join("");
      let interactiveHtml = "";

      if (item.interactive?.tabs?.length) {
        const tabs = item.interactive.tabs;
        const btns = tabs
          .map(
            (t, idx) =>
              `<button class="pres-tab-btn ${idx === 0 ? "active" : ""}" data-tab-idx="${idx}" type="button">${t.label}</button>`
          )
          .join("");
        interactiveHtml = `
          <div class="pres-interactive">
            <div class="pres-tab-row" role="tablist">${btns}</div>
            <div class="pres-tab-panel" id="presTabPanel">
              <h4>${tabs[0].heading}</h4>
              <p>${tabs[0].text}</p>
            </div>
          </div>
        `;
      } else if (item.interactive?.notes?.length) {
        const notes = item.interactive.notes
          .map(
            (n, idx) => `
            <div class="pres-note-item ${idx === 0 ? "open" : ""}">
              <button class="pres-note-trigger" type="button" aria-expanded="${idx === 0 ? "true" : "false"}">${n.label}</button>
              <div class="pres-note-body">${n.text}</div>
            </div>
          `
          )
          .join("");
        interactiveHtml = `<div class="pres-interactive"><div class="pres-notes">${notes}</div></div>`;
      }

      presStageEl.innerHTML = `
        <article class="pres-slide">
          <div class="pres-media">
            <img src="${item.image}" alt="${item.imageAlt || item.title}" />
          </div>
          <div class="pres-content">
            <div>
              ${item.eyebrow ? `<div class="pres-eyebrow">${item.eyebrow}</div>` : ""}
              <h3 class="pres-slide-title">${item.title}</h3>
              <div class="pres-paragraphs">${parasHtml}</div>
            </div>
            ${interactiveHtml}
          </div>
        </article>
      `;

      // Bind interactive tabs
      if (item.interactive?.tabs?.length) {
        const tabs = item.interactive.tabs;
        const panelEl = document.getElementById("presTabPanel");
        presStageEl.querySelectorAll(".pres-tab-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            const idx = Number(btn.dataset.tabIdx);
            audio.unlock();
            audio.playUiClick();
            presStageEl.querySelectorAll(".pres-tab-btn").forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            panelEl.innerHTML = `<h4>${tabs[idx].heading}</h4><p>${tabs[idx].text}</p>`;
          });
        });
      }

      // Bind expandable notes
      presStageEl.querySelectorAll(".pres-note-trigger").forEach((btn) => {
        btn.addEventListener("click", () => {
          audio.unlock();
          audio.playUiClick();
          const wrap = btn.closest(".pres-note-item");
          const isOpen = wrap.classList.toggle("open");
          btn.setAttribute("aria-expanded", String(isOpen));
        });
      });
    }

    // Progress dots (bookends styled distinctly from numbered content slides)
    presDotsEl.innerHTML = "";
    seq.forEach((s, idx) => {
      const dot = document.createElement("button");
      dot.type = "button";
      const isBookend = s.type === "intro" || s.type === "outro";
      dot.className = `pres-dot ${isBookend ? "is-bookend" : ""} ${idx === state.presentationIndex ? "active" : ""}`;
      dot.setAttribute("aria-label", s.type === "intro" ? "Opening slide" : s.type === "outro" ? "Closing slide" : `Slide ${s.number}`);
      dot.addEventListener("click", () => goToPresentationSlide(idx));
      presDotsEl.appendChild(dot);
    });

    presPrevBtn.disabled = state.presentationIndex <= 0;
    presNextBtn.disabled = state.presentationIndex >= seq.length - 1;
  }

  function goToPresentationSlide(index) {
    const seq = getPresentationSequence();
    if (seq.length === 0) return;
    const clamped = Math.max(0, Math.min(index, seq.length - 1));
    if (clamped === state.presentationIndex) return;
    audio.unlock();
    audio.playSlideTurn();
    state.presentationIndex = clamped;
    renderPresentationSlide();
  }

  if (presPrevBtn && presNextBtn && presStageEl) {
    presPrevBtn.addEventListener("click", () => goToPresentationSlide(state.presentationIndex - 1));
    presNextBtn.addEventListener("click", () => goToPresentationSlide(state.presentationIndex + 1));

    presStageEl.addEventListener("keydown", (e) => {
      if (state.route !== "presentation") return;
      if (e.key === "ArrowRight") goToPresentationSlide(state.presentationIndex + 1);
      if (e.key === "ArrowLeft") goToPresentationSlide(state.presentationIndex - 1);
    });

    presStageEl.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button, video, iframe")) return;
      presDragStartX = e.clientX;
    });
    presStageEl.addEventListener("pointerup", (e) => {
      if (presDragStartX === null) return;
      const dx = e.clientX - presDragStartX;
      presDragStartX = null;
      if (Math.abs(dx) > 55) {
        goToPresentationSlide(state.presentationIndex + (dx < 0 ? 1 : -1));
      }
    });
    presStageEl.addEventListener("pointercancel", () => {
      presDragStartX = null;
    });
  }

  // --- Settings Modal ---
  const settingsModal = document.getElementById("settingsModal");
  const shareModal = document.getElementById("shareModal");
  const musicVolumeInput = document.getElementById("musicVolume");
  const musicVolumeValue = document.getElementById("musicVolumeValue");
  const musicMuteInput = document.getElementById("musicMute");
  const sfxVolumeInput = document.getElementById("sfxVolume");
  const sfxVolumeValue = document.getElementById("sfxVolumeValue");
  const sfxMuteInput = document.getElementById("sfxMute");
  const voiceVolumeInput = document.getElementById("voiceVolume");
  const voiceVolumeValue = document.getElementById("voiceVolumeValue");
  const voiceMuteInput = document.getElementById("voiceMute");
  const themeSelectorEl = document.getElementById("themeSelector");
  const themeActiveLabelEl = document.getElementById("themeActiveLabel");
  const THEME_STORAGE_KEY = "whiteShipTheme_v1";

  function getThemes() {
    return Array.isArray(window.THEMES) && window.THEMES.length > 0
      ? window.THEMES
      : [{ id: "parchment", label: "Parchment" }];
  }

  function applyTheme(themeId) {
    const themes = getThemes();
    const chosen = themes.find((t) => t.id === themeId) || themes[0];
    document.documentElement.setAttribute("data-theme", chosen.id);
    if (chosen.background) {
      const resolvedBg = new URL(chosen.background, window.location.href).href;
      document.documentElement.style.setProperty("--custom-theme-bg", `url("${resolvedBg}")`);
    } else {
      document.documentElement.style.removeProperty("--custom-theme-bg");
    }
    if (themeActiveLabelEl) themeActiveLabelEl.textContent = chosen.label;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, chosen.id);
    } catch (_) {
      // Ignore storage errors.
    }
    if (themeSelectorEl) {
      themeSelectorEl.querySelectorAll(".theme-option-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.themeId === chosen.id);
      });
    }
  }

  function renderThemeSelector() {
    if (!themeSelectorEl) return;
    const themes = getThemes();
    const savedId = (() => {
      try {
        return localStorage.getItem(THEME_STORAGE_KEY);
      } catch (_) {
        return null;
      }
    })();
    const activeId = themes.some((t) => t.id === savedId) ? savedId : themes[0].id;

    themeSelectorEl.innerHTML = "";
    themes.forEach((t) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `theme-option-btn ${t.id === activeId ? "active" : ""}`;
      btn.dataset.themeId = t.id;
      btn.title = t.description || t.label;
      btn.innerHTML = `
        <span class="theme-swatch theme-swatch-${t.id}" aria-hidden="true"></span>
        <span>${t.label}</span>
      `;
      btn.addEventListener("click", () => applyTheme(t.id));
      themeSelectorEl.appendChild(btn);
    });

    applyTheme(activeId);
  }

  function syncAudioUI() {
    musicVolumeInput.value = Math.round(audio.musicVolume * 100);
    musicVolumeValue.textContent = `${Math.round(audio.musicVolume * 100)}%`;
    musicMuteInput.checked = audio.musicMuted;

    sfxVolumeInput.value = Math.round(audio.sfxVolume * 100);
    sfxVolumeValue.textContent = `${Math.round(audio.sfxVolume * 100)}%`;
    sfxMuteInput.checked = audio.sfxMuted;

    if (voiceVolumeInput) {
      voiceVolumeInput.value = Math.round(audio.voiceVolume * 100);
      voiceVolumeValue.textContent = `${Math.round(audio.voiceVolume * 100)}%`;
      voiceMuteInput.checked = audio.voiceMuted;
    }
  }

  musicVolumeInput.addEventListener("input", () => {
    const val = Number(musicVolumeInput.value) / 100;
    audio.setMusicVolume(val);
    musicVolumeValue.textContent = `${musicVolumeInput.value}%`;
  });

  musicMuteInput.addEventListener("change", () => {
    audio.setMusicMuted(musicMuteInput.checked);
  });

  sfxVolumeInput.addEventListener("input", () => {
    const val = Number(sfxVolumeInput.value) / 100;
    audio.setSfxVolume(val);
    sfxVolumeValue.textContent = `${sfxVolumeInput.value}%`;
  });

  sfxMuteInput.addEventListener("change", () => {
    audio.setSfxMuted(sfxMuteInput.checked);
  });

  if (voiceVolumeInput) {
    voiceVolumeInput.addEventListener("input", () => {
      const val = Number(voiceVolumeInput.value) / 100;
      audio.setVoiceVolume(val);
      voiceVolumeValue.textContent = `${voiceVolumeInput.value}%`;
    });
  }

  if (voiceMuteInput) {
    voiceMuteInput.addEventListener("change", () => {
      audio.setVoiceMuted(voiceMuteInput.checked);
    });
  }

  renderThemeSelector();

  document.getElementById("openSettingsBtn").addEventListener("click", () => {
    syncAudioUI();
    settingsModal.classList.remove("hidden");
  });

  const shareUrlInput = document.getElementById("shareUrlInput");
  const qrSlot = document.getElementById("qrSlot");
  const currentPublicUrl = /^https?:$/.test(window.location.protocol) ? window.location.href : "";

  function renderShareQr(url) {
    if (!url) {
      qrSlot.innerHTML = "<span>QR code appears after this game is published online.</span>";
      return;
    }
    const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=8&data=${encodeURIComponent(url)}`;
    qrSlot.innerHTML = `<img src="${qrImageUrl}" alt="QR code for the public game link"><span>Scan to open the game on your phone.</span>`;
  }

  document.getElementById("openShareBtn").addEventListener("click", () => {
    shareUrlInput.value = currentPublicUrl;
    renderShareQr(currentPublicUrl);
    shareModal.classList.remove("hidden");
  });

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById(btn.dataset.closeModal).classList.add("hidden");
    });
  });

  [settingsModal, shareModal, spoilerModal, glossaryModal].forEach((modal) => {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.add("hidden");
    });
  });

  // Share the public URL and display a QR code for it.
  document.getElementById("copyUrlBtn").addEventListener("click", async () => {
    const url = shareUrlInput.value.trim();
    if (!url) {
      renderShareQr("");
      return;
    }
    renderShareQr(url);
    try {
      await navigator.clipboard.writeText(url);
      qrSlot.insertAdjacentHTML("beforeend", "<span class=\"share-copy-status\">Link copied.</span>");
    } catch (_) {
      qrSlot.insertAdjacentHTML("beforeend", "<span class=\"share-copy-status\">Select and copy the link above.</span>");
    }
  });

  // Global subtle button feedback (leaves game drag-and-drop & existing custom sounds untouched)
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn || btn.disabled) return;

    // Skip elements that already have dedicated sounds or belong to game drag-and-drop
    if (
      btn.closest(".panel-stage, .tray, .quiz-options") ||
      btn.matches(
        ".pres-tab-btn, .pres-note-trigger, #presPrevBtn, #presNextBtn, .pres-dot, .flip-edge, #watchEndingBtn, #closeCinematicBtn"
      )
    ) {
      return;
    }

    audio.unlock();

    if (btn.matches(".modal-close, [data-close-modal]")) {
      audio.playModalCue(false);
    } else if (btn.matches("#openGlossaryBtn, #openSettingsBtn, #openShareBtn, #chooseTestBtn")) {
      audio.playModalCue(true);
    } else if (btn.matches(".nav-link, .dict-nav-btn, .brand, .chapter-tab, .dict-filter-btn, .theme-option-btn")) {
      audio.playNavTick();
    } else {
      audio.playUiClick();
    }
  });

  // Initial render
  syncAudioUI();
  updateGlossaryButtonVisibility();
  renderGame();
})();
