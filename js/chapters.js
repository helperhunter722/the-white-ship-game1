/**
 * Storyteller-style chapter definitions and reactive narrative evaluator.
 * Every chapter is strictly spoiler-free and grounded in the early/middle
 * passages of Chingiz Aitmatov's The White Ship (Beyaz Gemi).
 */
window.CHAPTERS = [
  {
    id: "ch01",
    number: 1,
    title: "A Friend Made of Leather",
    subtitle: "Chapter I — The Schoolbag",
    goal: "The boy receives a schoolbag from Grandpa Mümin, treasures it as a friend, and then loses his joy when Orozkul brushes him off. (You can place up to 3 cards in a panel.)",
    hint: "Try: Courtyard (Grandpa + Boy + Schoolbag) → Courtyard (Boy + Schoolbag) → Mountain Path (Boy + Schoolbag + Orozkul).",
    ambience: "ch01_ambience",
    panelCount: 3,
    backgrounds: ["courtyard", "mountain_path"],
    tokens: ["grandpa_mumin", "boy", "schoolbag", "orozkul"],
    evaluatePanel(panel, index, allPanels) {
      const bg = panel.bg;
      const chars = panel.chars;
      const has = (id) => chars.includes(id);

      if (!bg && chars.length === 0) {
        return { caption: "Place a setting first", mood: "empty", speech: null, sfx: null, flags: {} };
      }

      if (bg === "courtyard" && has("grandpa_mumin") && has("boy") && has("schoolbag")) {
        return {
          caption: "Grandpa Mümin hands the black schoolbag to the delighted boy.",
          mood: "warm",
          speech: { target: "grandpa_mumin", text: "For school!" },
          sfx: "ch01_schoolbag",
          flags: { giftedBag: true },
        };
      }

      if (bg === "courtyard" && has("grandpa_mumin") && has("schoolbag")) {
        return {
          caption: "Grandpa Mümin buys the black schoolbag with the shiny clasp.",
          mood: "warm",
          speech: { target: "grandpa_mumin", text: "For school!" },
          sfx: "ch01_schoolbag",
          flags: { giftedBag: true },
        };
      }

      if (has("boy") && has("schoolbag") && has("orozkul")) {
        return {
          caption: "Orozkul scowls; the boy's bright pride suddenly fades.",
          mood: "sad",
          speech: { target: "orozkul", text: "Move along." },
          sfx: "ch01_orozkul",
          flags: { discouraged: true },
        };
      }

      if (has("boy") && has("orozkul")) {
        return {
          caption: bg === "mountain_path"
            ? "On the mountain path, Orozkul brushes the boy aside coldly."
            : "Orozkul barely glances at the boy. His excitement sinks.",
          mood: "sad",
          speech: { target: "orozkul", text: "Run along." },
          sfx: "ch01_orozkul",
          flags: { discouraged: true },
        };
      }

      if (has("boy") && has("schoolbag")) {
        return {
          caption: "The boy talks to his new satchel as if it were a friend.",
          mood: "happy",
          speech: { target: "boy", text: "My first friend!" },
          sfx: "ch01_schoolbag",
          flags: { befriendedBag: true },
        };
      }

      if (has("boy") && has("grandpa_mumin")) {
        return {
          caption: "Grandpa smiles warmly at his grandson — quiet and proud.",
          mood: "warm",
          speech: { target: "grandpa_mumin", text: "Good boy." },
          sfx: null,
          flags: { grandpaPride: true },
        };
      }

      if (has("grandpa_mumin") && has("orozkul")) {
        return {
          caption: "Orozkul gives orders while Grandpa listens in silence.",
          mood: "tense",
          speech: null,
          sfx: "ch01_orozkul",
          flags: {},
        };
      }

      if (bg && chars.length === 0) {
        return {
          caption: bg === "courtyard" ? "A quiet courtyard in Sarıtaş." : "The rocky path above the forest.",
          mood: "neutral",
          speech: null,
          sfx: null,
          flags: {},
        };
      }

      return {
        caption: "A moment passes in the mountains, waiting for the right meeting.",
        mood: "neutral",
        speech: null,
        sfx: null,
        flags: {},
      };
    },
    checkGoal(evals, panels) {
      const gifted = evals.findIndex((e) => e.flags.giftedBag);
      const befriended = evals.findIndex((e) => e.flags.befriendedBag);
      const discouraged = evals.findIndex((e) => e.flags.discouraged);
      if (gifted !== -1 && befriended !== -1 && discouraged !== -1 && gifted < discouraged && befriended < discouraged) {
        return {
          solved: true,
          message: "The boy's joy blooms with Grandpa's gift, then dims in the shadow of Orozkul's coldness.",
        };
      }
      if (gifted !== -1 && discouraged === -1 && evals[2]?.flags.grandpaPride) {
        return {
          solved: false,
          message: "Grandpa looks proud in the final panel — a sweet ending, though this tale asks for Orozkul's coldness.",
        };
      }
      return { solved: false, message: null };
    },
  },

  {
    id: "ch02",
    number: 2,
    title: "The Ship on the Horizon",
    subtitle: "Chapter II — The Binoculars",
    goal: "Grandma scolds the boy in the courtyard, so he climbs Karavul Peak with his binoculars to glimpse the White Ship on Issyk-Kul. (Up to 3 cards per panel.)",
    hint: "Try: Courtyard (Grandma + Boy + Binoculars) → Karavul Peak (Boy + Binoculars) → Issyk-Kul Lake (White Ship + Binoculars).",
    ambience: "ch02_ambience",
    panelCount: 3,
    backgrounds: ["courtyard", "karavul_peak", "issyk_kul"],
    tokens: ["boy", "grandma", "binoculars", "white_ship"],
    evaluatePanel(panel, index, allPanels) {
      const bg = panel.bg;
      const chars = panel.chars;
      const has = (id) => chars.includes(id);

      if (!bg && chars.length === 0) {
        return { caption: "Place a setting first", mood: "empty", speech: null, sfx: null, flags: {} };
      }

      if (bg === "courtyard" && has("grandma") && has("boy") && has("binoculars")) {
        return {
          caption: "Grandma catches the boy with the binoculars and scolds him sharply.",
          mood: "scold",
          speech: { target: "grandma", text: "Put those away!" },
          sfx: null,
          flags: { scolded: true },
        };
      }

      if (bg === "courtyard" && has("grandma") && has("boy")) {
        return {
          caption: "Grandma scolds sharply across the courtyard; the boy longs to escape.",
          mood: "scold",
          speech: { target: "grandma", text: "Enough!" },
          sfx: null,
          flags: { scolded: true },
        };
      }

      if (bg === "courtyard" && has("binoculars") && has("boy")) {
        return {
          caption: "Aiming the binoculars back at the courtyard only shows Grandma frowning.",
          mood: "sad",
          speech: { target: "boy", text: "Oh no..." },
          sfx: null,
          flags: { lookedHome: true },
        };
      }

      if (bg === "karavul_peak" && has("boy") && has("binoculars")) {
        return {
          caption: "High on Karavul Peak, the wind rises as the boy focuses toward the lake.",
          mood: "wonder",
          speech: { target: "boy", text: "Look there!" },
          sfx: "ch02_wind",
          flags: { climbedPeak: true },
        };
      }

      if (bg === "issyk_kul" && has("white_ship") && (has("binoculars") || has("boy"))) {
        return {
          caption: "Through the glass, the noble White Ship glides across blue Issyk-Kul.",
          mood: "wonder",
          speech: has("boy") ? { target: "boy", text: "The White Ship!" } : null,
          sfx: "ch02_ship_reveal",
          flags: { spottedShip: true },
        };
      }

      if (bg === "issyk_kul" && has("white_ship")) {
        return {
          caption: "Far out on Issyk-Kul, the White Ship drifts past snowy peaks.",
          mood: "calm",
          speech: null,
          sfx: "ch02_ship_reveal",
          flags: { shipVisible: true },
        };
      }

      if (bg === "karavul_peak" && has("boy")) {
        return {
          caption: "The boy stands in the mountain wind, wishing he could see farther.",
          mood: "neutral",
          speech: null,
          sfx: "ch02_wind",
          flags: {},
        };
      }

      if (bg && chars.length === 0) {
        const lines = {
          courtyard: "The courtyard feels noisy and small.",
          karavul_peak: "Karavul Peak overlooks the valley and lake.",
          issyk_kul: "Issyk-Kul gleams under the quiet afternoon sun.",
        };
        return { caption: lines[bg] || "An empty scene.", mood: "neutral", speech: null, sfx: null, flags: {} };
      }

      return {
        caption: "The horizon waits — try pairing the peak and lake with the binoculars.",
        mood: "neutral",
        speech: null,
        sfx: null,
        flags: {},
      };
    },
    checkGoal(evals) {
      const scolded = evals.findIndex((e) => e.flags.scolded);
      const climbed = evals.findIndex((e) => e.flags.climbedPeak);
      const spotted = evals.findIndex((e) => e.flags.spottedShip);
      if (scolded !== -1 && climbed !== -1 && spotted !== -1 && scolded < climbed && climbed < spotted) {
        return {
          solved: true,
          message: "Above the scolding courtyard, the binoculars open a window to the White Ship on the horizon.",
        };
      }
      if (evals.some((e) => e.flags.lookedHome)) {
        return {
          solved: false,
          message: "He pointed the binoculars at the courtyard and only saw Grandma scolding — try aiming from Karavul Peak!",
        };
      }
      return { solved: false, message: null };
    },
  },

  {
    id: "ch03",
    number: 3,
    title: "Half Boy, Half Fish",
    subtitle: "Chapter III — The Daydream",
    goal: "Grandpa builds a stone pool in the river; the boy imagines becoming a fish, swims down the river, and greets the White Ship.",
    hint: "Try: Stone Pool (Grandpa + Boy) → Stone Pool (Boy alone) → Mountain River (Boy) → Issyk-Kul Lake (Boy + White Ship).",
    ambience: "ch03_ambience",
    panelCount: 4,
    backgrounds: ["stone_pool", "mountain_river", "issyk_kul"],
    tokens: ["grandpa_mumin", "boy", "white_ship"],
    evaluatePanel(panel, index, allPanels) {
      const bg = panel.bg;
      const chars = panel.chars;
      const has = (id) => chars.includes(id);

      // Check whether the boy already dreamed of becoming a fish in an earlier panel
      const dreamedEarlier = allPanels.slice(0, index).some(
        (prev) => prev.bg === "stone_pool" && prev.chars.includes("boy") && !prev.chars.includes("grandpa_mumin")
      );

      if (!bg && chars.length === 0) {
        return { caption: "Place a setting first", mood: "empty", speech: null, sfx: null, flags: {} };
      }

      if (bg === "stone_pool" && has("grandpa_mumin") && has("boy")) {
        return {
          caption: "Grandpa builds a safe ring of stones so the boy can swim with eyes open.",
          mood: "warm",
          speech: { target: "grandpa_mumin", text: "Safe water!" },
          sfx: "ch03_pool",
          flags: { builtPool: true },
        };
      }

      if (bg === "stone_pool" && has("boy") && chars.length === 1) {
        return {
          caption: "Alone in the clear water, he imagines turning half boy, half fish.",
          mood: "dream",
          speech: { target: "boy", text: "Like a fish..." },
          sfx: "ch03_fish_dream",
          spriteOverrides: { boy: "fish_boy" },
          flags: { dreamedFish: true },
        };
      }

      if (bg === "mountain_river" && has("boy")) {
        if (dreamedEarlier) {
          return {
            caption: "In his daydream, the fish-boy glides swiftly down the mountain river.",
            mood: "swim",
            speech: { target: "boy", text: "To the lake!" },
            sfx: "ch03_fish_dream",
            spriteOverrides: { boy: "fish_boy" },
            flags: { swamRiver: true },
          };
        }
        return {
          caption: "The river is too fast for a small boy — perhaps he should dream in the stone pool first.",
          mood: "tense",
          speech: { target: "boy", text: "So fast..." },
          sfx: "ch03_pool",
          flags: {},
        };
      }

      if (bg === "issyk_kul" && has("boy") && has("white_ship")) {
        if (dreamedEarlier) {
          return {
            caption: "At last he greets the White Ship across the wide blue waters.",
            mood: "wonder",
            speech: { target: "boy", text: "Hello, White Ship!" },
            sfx: "ch02_ship_reveal",
            spriteOverrides: { boy: "fish_boy" },
            flags: { greetedShip: true },
          };
        }
        return {
          caption: "He gazes longingly at the ship, dreaming of a way to reach it.",
          mood: "calm",
          speech: { target: "boy", text: "If only..." },
          sfx: null,
          flags: {},
        };
      }

      if (bg && chars.length === 0) {
        const lines = {
          stone_pool: "Clear river water circles inside smooth stones.",
          mountain_river: "The mountain river rushes toward Issyk-Kul.",
          issyk_kul: "The lake stretches wide and blue.",
        };
        return { caption: lines[bg] || "A quiet water scene.", mood: "neutral", speech: null, sfx: null, flags: {} };
      }

      return {
        caption: "The water murmurs softly around the stones.",
        mood: "neutral",
        speech: null,
        sfx: null,
        flags: {},
      };
    },
    checkGoal(evals) {
      const built = evals.findIndex((e) => e.flags.builtPool);
      const dream = evals.findIndex((e) => e.flags.dreamedFish);
      const river = evals.findIndex((e) => e.flags.swamRiver);
      const ship = evals.findIndex((e) => e.flags.greetedShip);
      if (built !== -1 && dream !== -1 && river !== -1 && ship !== -1 && built < dream && dream < river && river < ship) {
        return {
          solved: true,
          message: "Half boy, half fish — in his imagination, the river carries him all the way to the White Ship.",
        };
      }
      return { solved: false, message: null };
    },
  },

  {
    id: "ch04",
    number: 4,
    title: "The Legend of Mother Deer",
    subtitle: "Chapter IV — Boynuzlu Maral Ana",
    goal: "Grandpa begins the ancient legend by the forest fire: two lone children at the Enesay cliff are rescued by the Horned Mother Deer and led safely to Issyk-Kul.",
    hint: "Try: Forest (Grandpa + Boy) → Enesay Cliff (Two Children) → Enesay Cliff (Two Children + Mother Deer) → Issyk-Kul (Mother Deer + Two Children).",
    ambience: "ch04_ambience",
    panelCount: 4,
    backgrounds: ["forest", "enesay_cliff", "issyk_kul_shore"],
    tokens: ["grandpa_mumin", "boy", "two_children", "mother_deer"],
    evaluatePanel(panel, index, allPanels) {
      const bg = panel.bg;
      const chars = panel.chars;
      const has = (id) => chars.includes(id);

      if (!bg && chars.length === 0) {
        return { caption: "Place a setting first", mood: "empty", speech: null, sfx: null, flags: {} };
      }

      if (bg === "forest" && has("grandpa_mumin") && has("boy")) {
        return {
          caption: "By the warm forest fire, Grandpa Mümin begins the sacred Kyrgyz legend.",
          mood: "warm",
          speech: { target: "grandpa_mumin", text: "Listen closely..." },
          sfx: "ch04_legend_begins",
          flags: { legendStarted: true },
        };
      }

      if (bg === "enesay_cliff" && has("two_children") && has("mother_deer")) {
        return {
          caption: "The milk-white Horned Mother Deer steps forward and adopts the children.",
          mood: "myth",
          speech: { target: "mother_deer", text: "Come with me." },
          sfx: "ch04_deer_appears",
          flags: { rescued: true },
        };
      }

      if (bg === "enesay_cliff" && has("two_children")) {
        return {
          caption: "High above the Enesay river, the last two children stand alone in danger.",
          mood: "tense",
          speech: { target: "two_children", text: "We're alone..." },
          sfx: null,
          flags: { childrenInDanger: true },
        };
      }

      if (bg === "issyk_kul_shore" && has("mother_deer") && has("two_children")) {
        return {
          caption: "She leads them across mountains to the peaceful shores of Issyk-Kul.",
          mood: "wonder",
          speech: { target: "mother_deer", text: "Your new home." },
          sfx: "ch04_lakeshore",
          flags: { reachedHome: true },
        };
      }

      if (bg === "issyk_kul_shore" && has("mother_deer")) {
        return {
          caption: "The sacred Mother Deer watches over the gleaming waters of Issyk-Kul.",
          mood: "myth",
          speech: null,
          sfx: "ch04_deer_appears",
          flags: {},
        };
      }

      if (bg && chars.length === 0) {
        const lines = {
          forest: "A quiet fire crackles beneath the tall pines.",
          enesay_cliff: "The steep cliff overlooks the ancient Enesay river.",
          issyk_kul_shore: "Issyk-Kul waits peacefully beneath the snow peaks.",
        };
        return { caption: lines[bg] || "An empty page.", mood: "neutral", speech: null, sfx: null, flags: {} };
      }

      return {
        caption: "The legend stirs quietly in the pine forest.",
        mood: "neutral",
        speech: null,
        sfx: null,
        flags: {},
      };
    },
    checkGoal(evals) {
      const start = evals.findIndex((e) => e.flags.legendStarted);
      const danger = evals.findIndex((e) => e.flags.childrenInDanger);
      const rescue = evals.findIndex((e) => e.flags.rescued);
      const home = evals.findIndex((e) => e.flags.reachedHome);
      if (start !== -1 && danger !== -1 && rescue !== -1 && home !== -1 && start < danger && danger < rescue && rescue < home) {
        return {
          solved: true,
          message: "So the legend tells: through kindness and memory, the Horned Mother Deer gave the children a new home by Issyk-Kul.",
        };
      }
      return { solved: false, message: null };
    },
  },
];
