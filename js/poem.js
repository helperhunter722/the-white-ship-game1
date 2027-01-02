/**
 * Editable data source for the Original Poem section (#view-poem).
 *
 * Replace any title, stanza, back-face note, or sound/music key below —
 * no HTML or engine changes are needed.
 */
window.POEM_DATA = {
  kicker: "Companion Section · Original Verse",
  heading: "Poem",
  subtitle: "Inspired by Chingiz Aitmatov’s The White Ship",
  // Optional background music key in window.ASSETS.sounds (e.g. a soft bağlama/guitar track).
  // Stays silent while empty ("").
  musicId: "poem_music",
  flipSoundId: "page_turn",
  flipHint: "Swipe or tap the paper to turn it over",

  front: {
    eyebrow: "Issyk-Kul & the Mountain River",
    title: "The Boy Who Watched the Horizon",
    stanzas: [
      [
        "A leather satchel keeps his whispered dreams,",
        "Above the pines where pale morning glows;",
        "He traces ripples in the mountain streams",
        "And names the quiet water as it flows."
      ],
      [
        "Through borrowed glass he sweeps the distant blue,",
        "A white ship drifting on the slender line—",
        "He tells himself the far-off hull is true,",
        "A father waiting where the waters shine."
      ],
      [
        "Beneath the stars he learns the sacred tale",
        "Of Mother Deer, whose antlers held the grace",
        "To shield two orphans from a bitter gale",
        "And lead them safely to a tranquil place."
      ],
      [
        "When silence cracks beneath a cruel command,",
        "He turns from shadows that refuse to mend,",
        "And slips beyond the cold and heavy land",
        "Where silver fins and open waters blend."
      ],
      [
        "No cruelty can drown a gentle name,",
        "Nor shatter legends carved in mountain snow;",
        "Still sails the ship—a soft, unbroken flame—",
        "Across the lake where quiet spirits go."
      ]
    ],
    footer: "Draft Placeholder · Replace with your own poem in js/poem.js"
  },

  // Editable reverse side of the 3D paper sheet (future translation, analysis, or author note).
  back: {
    eyebrow: "Reverse Side · Ready to Edit",
    title: "Notes & Future Space",
    paragraphs: [
      "This back side of the paper is intentionally reserved for whatever you want to add later—such as a Turkish translation of the poem, a short reflection on its imagery, or the names of the students who wrote and recited it."
    ],
    signature: "Edit window.POEM_DATA.back in js/poem.js anytime.",
    footer: "Swipe or tap again to return to the poem"
  }
};
