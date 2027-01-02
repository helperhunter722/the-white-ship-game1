/**
 * Editable data source for the Book Summary flipbook (#view-summary).
 *
 * You can edit any title, paragraph, character card, theme tag, or even
 * add/remove pages below — the 3D flipbook in app.js adapts automatically.
 *
 * Tip: Even page counts (4, 6, 8) look best in the two-page open-book layout
 * on tablets, laptops, and landscape phones.
 */
window.SUMMARY_BOOK = {
  kicker: "Companion Section · Full Novel",
  title: "Book Summary",
  badge: "Contains Spoilers",
  // Optional audio file key in window.ASSETS.sounds.
  // If no file is set (or it fails to load), a real-time Web Audio paper-turn
  // rustle plays automatically with zero delay.
  pageTurnSoundId: "page_turn",
  swipeHint: "Swipe or click the page edges to turn",

  // Editable hardcover shown before page 1
  cover: {
    eyebrow: "Chingiz Aitmatov",
    title: "The White Ship",
    subtitle: "Full Book Summary",
    emblem: "◈",
    note: "A story of Issyk-Kul, innocence, and the sacred Horned Mother Deer.",
    prompt: "Swipe or tap to open →",
    // Optional audio file key in window.ASSETS.sounds.
    // Falls back to a deeper Web Audio hardcover thump/open sound.
    soundId: "cover_open",
  },

  pages: [
    {
      label: "Page 1 · Setting",
      heading: "Sarıtaş & the Quiet Boy",
      paragraphs: [
        "High in the quiet mountain forests of Sarıtaş, near the wide blue waters of Lake Issyk-Kul, a lonely seven-year-old boy lives in a tiny outpost with his gentle grandfather, Mümin.",
        "Left behind by his parents, the boy searches for comfort in small, faithful companions. He speaks to his treasured leather satchel as if it were a living friend, telling it his secrets and his hopes for school."
      ],
      quote: "“In a quiet valley, even a schoolbag can hold an entire world.”"
    },
    {
      label: "Page 2 · Dreams",
      heading: "The White Ship on the Horizon",
      paragraphs: [
        "Every clear day, the boy climbs up to Karavul Peak and gazes across Issyk-Kul through his grandfather’s binoculars. Far away, a gleaming white ship glides across the blue horizon.",
        "He believes his father works aboard that ship as a sailor. Longing to meet him, the boy daydreams of transforming into a fish—half boy, half fish—and swimming swiftly down the rushing mountain river to reach the lake."
      ],
      quote: "“One day, he would become a fish and follow the river all the way to the ship.”"
    },
    {
      label: "Page 3 · Legend",
      heading: "The Horned Mother Deer",
      paragraphs: [
        "Grandpa Mümin keeps the boy’s heart warm with the ancient, sacred legend of the Horned Mother Deer. Long ago, beside the rushing Enesay river, two orphaned children were rescued by a noble deer who carried them to safety.",
        "She led the children to the peaceful shores of Issyk-Kul and became the ancestral guardian of their clan. To the boy, this story is not just folklore—it is proof that mercy still lives in the mountains."
      ],
      quote: "“Where human cruelty ends, the forest remembers its sacred promise.”"
    },
    {
      label: "Page 4 · Conflict",
      heading: "Shadows in the Forest",
      paragraphs: [
        "Yet kindness is fragile in the tiny mountain outpost. Mümin’s son-in-law, Orozkul, is a bitter and cruel forester who bullies the gentle old man and respects neither tradition nor living things.",
        "When wild maral deer return to the surrounding forest after many years, the boy greets them as a living miracle. To him, the ancestors have finally come home."
      ],
      quote: "“The deer had returned—silent proof that Grandpa’s legend was true.”"
    },
    {
      label: "Page 5 · Ending",
      heading: "The Shattered Legend",
      paragraphs: [
        "The story reaches its heartbreaking climax when Orozkul forces Mümin to shoot one of the sacred deer. In a single devastating act, Orozkul shatters the old man’s conscience and the boy’s trust in the adult world.",
        "Unable to endure such betrayal, the innocent, feverish boy slips quietly into the cold mountain river. In his final dream, he transforms into a fish and swims away toward the white ship—leaving behind a world that could not protect what was sacred."
      ],
      quote: "“He swam toward the white ship, refusing a world without mercy.”"
    },
    {
      type: "overview",
      label: "Page 6 · Guide",
      heading: "Characters & Themes",
      characters: [
        {
          name: "The Boy",
          role: "Sensitive, unnamed child guided by imagination, hope, and faith in the sacred deer."
        },
        {
          name: "Grandpa Mümin",
          role: "Tender storyteller who loves his grandson deeply yet struggles to defy Orozkul."
        },
        {
          name: "Uncle Orozkul",
          role: "Harsh, resentful forester whose cruelty breaks the harmony of the outpost."
        },
        {
          name: "Mother Deer",
          role: "Mythical guardian symbolizing sacred nature, mercy, and ancestral memory."
        }
      ],
      themes: [
        "Innocence vs. Cruelty",
        "Sacred Nature & Tradition",
        "Imagination as Refuge",
        "Silence & Conscience"
      ],
      footnote: "First published in 1970, Chingiz Aitmatov’s The White Ship blends everyday realism with Kyrgyz folklore.",
      ctaLabel: "Try the Quiz or Game",
      ctaRoute: "hub"
    }
  ]
};
