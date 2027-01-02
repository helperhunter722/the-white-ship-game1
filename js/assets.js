/**
 * Central asset registry for The White Ship.
 * To swap any illustration or sound later, simply place the new file in
 * assets/characters/, assets/backgrounds/, or assets/sounds/ and update
 * its path here — no game logic needs to change.
 */
window.ASSETS = {
  characters: {
    boy: {
      id: "boy",
      label: "The Boy",
      src: "assets/characters/boy.png",
      type: "character",
    },
    grandpa_mumin: {
      id: "grandpa_mumin",
      label: "Grandpa Mümin",
      src: "assets/characters/grandpa_mumin.png",
      type: "character",
    },
    grandma: {
      id: "grandma",
      label: "Grandma",
      src: "assets/characters/grandma.png",
      type: "character",
    },
    orozkul: {
      id: "orozkul",
      label: "Orozkul",
      src: "assets/characters/orozkul.png",
      type: "character",
    },
    mother_deer: {
      id: "mother_deer",
      label: "Mother Deer",
      src: "assets/characters/mother_deer.png",
      type: "character",
    },
    fish_boy: {
      id: "fish_boy",
      label: "Fish-Boy",
      src: "assets/characters/fish_boy.png",
      type: "character",
    },
    two_children: {
      id: "two_children",
      label: "Two Children",
      src: "assets/characters/two_children.png",
      type: "character",
    },
    schoolbag: {
      id: "schoolbag",
      label: "Schoolbag",
      src: "assets/characters/schoolbag.png",
      type: "prop",
    },
    binoculars: {
      id: "binoculars",
      label: "Binoculars",
      src: "assets/characters/binoculars.png",
      type: "prop",
    },
    white_ship: {
      id: "white_ship",
      label: "White Ship",
      src: "assets/characters/white_ship.png",
      type: "prop",
    },
    white_ship_reveal: {
      id: "white_ship_reveal",
      label: "White Ship — closer view",
      src: "assets/characters/white_ship_reveal.png",
      type: "prop",
    },
  },

  backgrounds: {
    courtyard: {
      id: "courtyard",
      label: "Courtyard",
      src: "assets/backgrounds/courtyard.jpg",
    },
    mountain_path: {
      id: "mountain_path",
      label: "Mountain Path",
      src: "assets/backgrounds/mountain_path.jpg",
    },
    karavul_peak: {
      id: "karavul_peak",
      label: "Karavul Peak",
      src: "assets/backgrounds/karavul_peak.jpg",
    },
    issyk_kul: {
      id: "issyk_kul",
      label: "Issyk-Kul Lake",
      src: "assets/backgrounds/issyk_kul_shore.jpg",
    },
    issyk_kul_shore: {
      id: "issyk_kul_shore",
      label: "Issyk-Kul Shore",
      src: "assets/backgrounds/issyk_kul_shore.jpg",
    },
    stone_pool: {
      id: "stone_pool",
      label: "Stone Pool",
      src: "assets/backgrounds/stone_pool.jpg",
    },
    mountain_river: {
      id: "mountain_river",
      label: "Mountain River",
      src: "assets/backgrounds/mountain_river.jpg",
    },
    forest: {
      id: "forest",
      label: "Forest Campfire",
      src: "assets/backgrounds/forest.jpg",
    },
    enesay_cliff: {
      id: "enesay_cliff",
      label: "Enesay Cliff",
      src: "assets/backgrounds/enesay_cliff.jpg",
    },
  },

  animations: {
    ch01_kick: "assets/animations/ch01_orozkul_bag_kick.png",
    ch02_binoculars: "assets/animations/ch02_boy_binoculars_sprite_strip.png",
    ch03_fish_transform: "assets/animations/ch03_fish_boy_transform_sprite_strip.png",
    ch04_deer_rescue: "assets/animations/ch04_mother_deer_rescue_sprite_strip.png",
  },

  sounds: {
    // Soft calm piano track ("Piano Reflections" — Mixkit Free License)
    // Used across chapters so music stays gentle and seamless.
    // Original 10s ambience WAV drafts remain in assets/sounds/ if you ever want them back.
    bg_music: "assets/sounds/bg_music_calm.mp3",

    ch01_ambience: "assets/sounds/bg_music_calm.mp3",
    ch01_schoolbag: "assets/sounds/ch01_leather_schoolbag_pickup.wav",
    ch01_orozkul: "assets/sounds/ch01_orozkul_discouragement.wav",

    ch02_ambience: "assets/sounds/bg_music_calm.mp3",
    ch02_wind: "assets/sounds/ch02_mountain_wind.wav",
    ch02_ship_reveal: "assets/sounds/ch02_binoculars_ship_reveal.wav",

    ch03_ambience: "assets/sounds/bg_music_calm.mp3",
    ch03_pool: "assets/sounds/ch03_stone_pool_water.wav",
    ch03_fish_dream: "assets/sounds/ch03_fish_dream_transition.wav",

    ch04_ambience: "assets/sounds/bg_music_calm.mp3",
    ch04_legend_begins: "assets/sounds/ch04_legend_begins.wav",
    ch04_deer_appears: "assets/sounds/ch04_mother_deer_appears.wav",
    ch04_lakeshore: "assets/sounds/ch04_children_reach_lakeshore.wav",

    puzzle_correct: "assets/sounds/ch01_story_puzzle_correct.wav",
    quiz_correct: "assets/sounds/quiz_answer_correct.wav",
    quiz_incorrect: "assets/sounds/quiz_answer_incorrect.wav",
  },
};
