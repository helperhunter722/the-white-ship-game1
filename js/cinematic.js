/** Optional chapter ending scenes built from the project's approved artwork. */
(function () {
  const overlay = document.getElementById("cinematicOverlay");
  const scene = overlay.querySelector(".cinematic-scene");
  const primary = overlay.querySelector(".cinematic-backdrop-primary");
  const secondary = overlay.querySelector(".cinematic-backdrop-secondary");
  const tertiary = overlay.querySelector(".cinematic-backdrop-tertiary");
  const art = overlay.querySelector(".cinematic-art");
  const shipSmall = overlay.querySelector(".cinematic-ship-small");
  const shipLarge = overlay.querySelector(".cinematic-ship-large");
  const kicker = document.getElementById("cinematicKicker");
  const title = document.getElementById("cinematicTitle");
  const caption = document.getElementById("cinematicCaption");
  const closeButton = document.getElementById("closeCinematicBtn");
  let closeTimer = 0;

  const scenes = {
    ch01: {
      kicker: "Chapter I · A Friend Made of Leather",
      title: "A small joy, pushed away",
      caption: "The schoolbag lands in the dust. The boy's pride gives way to silence.",
      background: "courtyard.jpg",
      art: "ch01_orozkul_bag_kick.png",
      className: "is-ch01",
      sound: "ch01_orozkul",
    },
    ch02: {
      kicker: "Chapter II · The Ship on the Horizon",
      title: "There it is",
      caption: "From Karavul Peak, the boy raises his binoculars. A white ship appears on Issyk-Kul.",
      background: "karavul_peak.jpg",
      art: "ch02_boy_binoculars_sprite_strip.png",
      frames: [1, 2, 3, 4].map((frame) => `assets/animations/frames/ch02_frame_0${frame}.png`),
      className: "is-ch02",
      sound: "ch02_ship_reveal",
      shore: "issyk_kul_shore.jpg",
      smallShip: true,
      largeShip: true,
      duration: 12000,
    },
    ch03: {
      kicker: "Chapter III · Half Boy, Half Fish",
      title: "Toward the White Ship",
      caption: "In his daydream, the boy becomes a fish and follows the river toward the lake.",
      background: "stone_pool.jpg",
      art: "ch03_fish_boy_transform_sprite_strip.png",
      frames: [1, 2, 3, 4].map((frame) => `assets/animations/frames/ch03_frame_0${frame}.png`),
      className: "is-ch03",
      sound: "ch03_fish_dream",
      river: "mountain_river.jpg",
      shore: "issyk_kul_shore.jpg",
      smallShip: true,
      largeShip: true,
      duration: 12000,
    },
    ch04: {
      kicker: "Chapter IV · The Legend of Mother Deer",
      title: "Safe at the lakeshore",
      caption: "Mother Deer leads the two children away from danger and toward Issyk-Kul.",
      background: "enesay_cliff.jpg",
      shore: "issyk_kul_shore.jpg",
      art: "ch04_mother_deer_rescue_sprite_strip.png",
      frames: [1, 2, 3, 4].map((frame) => `assets/animations/frames/ch04_frame_0${frame}.png`),
      className: "is-ch04",
      sound: "ch04_lakeshore",
      duration: 12000,
    },
  };

  function close() {
    window.clearTimeout(closeTimer);
    overlay.classList.add("hidden");
    overlay.setAttribute("aria-hidden", "true");
    scene.className = "cinematic-scene";
  }

  function play(chapterId, audio) {
    const data = scenes[chapterId];
    if (!data) return;
    window.clearTimeout(closeTimer);
    scene.className = `cinematic-scene ${data.className}`;
    primary.style.backgroundImage = `url("assets/backgrounds/${data.background}")`;
    secondary.style.backgroundImage = data.shore
      ? `url("assets/backgrounds/${data.river || data.shore}")`
      : "none";
    tertiary.style.backgroundImage = data.river && data.shore
      ? `url("assets/backgrounds/${data.shore}")`
      : "none";
    art.replaceChildren();
    art.style.backgroundImage = "none";
    if (data.frames) {
      data.frames.forEach((src, index) => {
        const frame = document.createElement("img");
        frame.className = `cinematic-frame cinematic-frame-${index + 1}`;
        frame.src = src;
        frame.alt = "";
        frame.draggable = false;
        art.appendChild(frame);
      });
    } else {
      art.style.backgroundImage = `url("assets/animations/${data.art}")`;
    }
    shipSmall.style.backgroundImage = data.smallShip
      ? `url("${window.ASSETS.characters.white_ship.src}")`
      : "none";
    shipLarge.style.backgroundImage = data.largeShip
      ? `url("${window.ASSETS.characters.white_ship_reveal.src}")`
      : "none";
    kicker.textContent = data.kicker;
    title.textContent = data.title;
    caption.textContent = data.caption;
    overlay.classList.remove("hidden");
    overlay.setAttribute("aria-hidden", "false");
    void scene.offsetWidth;
    if (data.sound) audio?.playSfx(data.sound);
    closeTimer = window.setTimeout(close, data.duration || 8500);
    closeButton.focus({ preventScroll: true });
  }

  closeButton.addEventListener("click", close);
  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) close();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !overlay.classList.contains("hidden")) close();
  });

  window.Cinematic = { play, close };
})();
