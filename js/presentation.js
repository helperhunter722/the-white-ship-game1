/**
 * Editable data source for the Presentation section (#view-presentation).
 *
 * Structure:
 *  - intro: Atmospheric opening cover + quote (NOT counted in the 5–10 slide total)
 *  - slides: 7 balanced content slides (each with 2–3 subtle interactive elements)
 *  - outro: Closing quote + Thank You + ready-to-fill Trailer video slot
 *
 * Every slide has its own matching glossary key in js/glossary.js
 * (window.GLOSSARY.presentation[slide.id]).
 */
window.PRESENTATION_DATA = {
  kicker: "Interactive Literary Presentation",
  title: "Presentation",
  spoilerBadge: "Contains Spoilers",
  swipeHint: "Use arrows, swipe, or press the dots to move through the slides",

  // Opening cover / quote (excluded from main slide counter)
  intro: {
    id: "intro",
    type: "intro",
    eyebrow: "Chingiz Aitmatov · 1970",
    title: "The White Ship",
    quote: "“He had two tales: one was his own, which nobody knew, and the other was the one his grandfather told him.”",
    subtitle: "A mature literary exhibition exploring innocence, sacred memory, and human conscience.",
    background: "assets/presentation/pres_intro.jpg",
    ctaLabel: "Begin Presentation →"
  },

  // Main balanced content slides (7 slides)
  slides: [
    {
      id: "slide01",
      number: 1,
      eyebrow: "Slide 01 · Context",
      title: "The Author & The World",
      image: "assets/backgrounds/mountain_path.jpg",
      imageAlt: "Mountain path winding through Kyrgyz highlands",
      paragraphs: [
        "Published in 1970, The White Ship is one of Chingiz Aitmatov’s most powerful novellas. Written in the quiet highlands of Kyrgyzstan, it brings together stark everyday realism and ancient oral folklore.",
        "Rather than writing a simple fairy tale, Aitmatov uses a child’s eyes to confront the moral cracks of adult society—where silence, fear, and greed slowly replace kindness."
      ],
      interactive: {
        tabs: [
          {
            label: "Historical Setting",
            heading: "Soviet-Era Outpost",
            text: "The story takes place in a tiny, isolated forestry station in the mountains, far from cities, schools, and laws—leaving its residents dependent on one harsh man."
          },
          {
            label: "Literary Style",
            heading: "Myth Meets Realism",
            text: "Aitmatov never separates daily hardship from myth. The legend of the deer and the cruelty of the forest live side by side in the same valley."
          },
          {
            label: "Why It Matters",
            heading: "A Voice of Conscience",
            text: "First published under censorship, the book challenged readers to ask what happens when people abandon respect for nature and their own values."
          }
        ]
      }
    },
    {
      id: "slide02",
      number: 2,
      eyebrow: "Slide 02 · Setting",
      title: "Sarıtaş & The Horizon",
      image: "assets/backgrounds/karavul_peak.jpg",
      imageAlt: "High mountain peak overlooking Lake Issyk-Kul",
      paragraphs: [
        "Life unfolds in Sarıtaş, a remote forest reserve tucked between pine ridges and the vast blue expanse of Lake Issyk-Kul. For the adults, the outpost is a place of routine, isolation, and quiet resentment.",
        "For the seven-year-old boy, however, those same mountains hold a doorway. From Karavul Peak, the distant water becomes a promise that a gentler world exists beyond the trees."
      ],
      interactive: {
        notes: [
          {
            label: "Inspect: Karavul Peak",
            text: "The high ridge where the boy climbs alone with his grandfather’s binoculars, searching the blue horizon for the white ship."
          },
          {
            label: "Inspect: Issyk-Kul",
            text: "A real high-altitude alpine lake in Kyrgyzstan. Its vast, quiet surface contrasts with the cramped tension inside the outpost."
          },
          {
            label: "Mood Note",
            text: "Notice how nature itself is never cruel in the novel—the coldness and harm always come from human choices."
          }
        ]
      }
    },
    {
      id: "slide03",
      number: 3,
      eyebrow: "Slide 03 · Perspective",
      title: "A Lonely Boy’s Refuge",
      image: "assets/backgrounds/courtyard.jpg",
      imageAlt: "Quiet courtyard beside the mountain cabin",
      paragraphs: [
        "Abandoned by his parents and raised by his aging grandfather Mümin, the boy has no friends his own age. To survive emotional neglect, he builds quiet inner worlds around ordinary objects.",
        "He confides in his leather schoolbag as a loyal friend, watches the white ship believing his father is a sailor aboard it, and dreams of turning into a fish to swim down the river and meet him."
      ],
      interactive: {
        tabs: [
          {
            label: "The Satchel",
            heading: "Pride & Belonging",
            text: "The leather bag is more than school gear—it symbolizes dignity, attention, and the promise of a future outside the silent outpost."
          },
          {
            label: "The White Ship",
            heading: "Hope Across Water",
            text: "The ship is an unreachable ideal. The boy refuses to accept that his father left him behind, choosing hope over painful truth."
          },
          {
            label: "The Fish Dream",
            heading: "Escape Into Nature",
            text: "Becoming a fish represents pure freedom—escaping human cruelty by dissolving into the clear, honest current of the river."
          }
        ]
      }
    },
    {
      id: "slide04",
      number: 4,
      eyebrow: "Slide 04 · Folklore",
      title: "The Sacred Mother Deer",
      image: "assets/presentation/pres_deer_legend.jpg",
      imageAlt: "Noble horned maral mother deer standing on a misty mountain ridge",
      paragraphs: [
        "Grandpa Mümin passes down the ancient legend of the Horned Mother Deer. Long ago, beside the rushing Enesay river, a gentle deer rescued two orphaned children from destruction and carried them safely to Issyk-Kul.",
        "She became the sacred ancestor of their clan. To remember her meant protecting the forest and showing mercy—a moral compass passed from one generation to the next."
      ],
      interactive: {
        tabs: [
          {
            label: "Legend’s Promise",
            heading: "Mercy Over Violence",
            text: "In the myth, survival comes from compassion. When humans forget gratitude, they lose the bond that protects both land and family."
          },
          {
            label: "Reality of the Clan",
            heading: "Forgotten Roots",
            text: "In the present day, the adults mock the legend as foolish superstition. Only the old man and the child still treat it as sacred truth."
          }
        ]
      }
    },
    {
      id: "slide05",
      number: 5,
      eyebrow: "Slide 05 · Conflict",
      title: "Orozkul & The Cost of Silence",
      image: "assets/backgrounds/forest.jpg",
      imageAlt: "Dark pine forest glowing softly around a fire",
      paragraphs: [
        "The novel refuses to hide behind comfort. Orozkul, Mümin’s son-in-law, represents petty tyranny: bitter, violent, and driven by frustration over his own empty life, he dominates everyone beneath him.",
        "Equally tragic is the silence around him. Mümin loves his grandson dearly, yet fear of losing shelter and angering Orozkul breaks his courage—showing how good people can still enable harm."
      ],
      interactive: {
        notes: [
          {
            label: "Orozkul’s Role",
            text: "He is not a cartoon villain; he embodies real-world resentment and the abuse of small power over vulnerable people."
          },
          {
            label: "Mümin’s Dilemma",
            text: "Gentle kindness without firmness cannot protect the innocent. That tension sits at the painful heart of the novel."
          },
          {
            label: "Key Question",
            text: "Who bears more responsibility: the person who commits cruelty, or the one who stays silent to keep the peace?"
          }
        ]
      }
    },
    {
      id: "slide06",
      number: 6,
      eyebrow: "Slide 06 · Climax",
      title: "Betrayal & The Ending",
      image: "assets/backgrounds/mountain_river.jpg",
      imageAlt: "Cold rushing mountain river between dark stones",
      paragraphs: [
        "When wild maral deer return to the mountains, the boy sees living proof of his grandfather’s legend. Yet Orozkul forces Mümin to shoot one of the sacred animals, crushing the old man’s conscience in front of the child.",
        "Sick with fever and grief, the boy cannot accept a world where even his grandfather betrays what is pure. He walks quietly into the cold river, choosing to become a fish and swim toward the white ship."
      ],
      interactive: {
        tabs: [
          {
            label: "The Turning Point",
            heading: "Loss of Trust",
            text: "The tragedy is not only the death of the deer—it is the collapse of the boy’s belief that adults protect what they teach children to love."
          },
          {
            label: "Meaning of the River",
            heading: "Refusal to Surrender",
            text: "The ending is heartbreaking and uncompromising. In Aitmatov’s words, the boy’s spirit rejects a world built on betrayal."
          }
        ]
      }
    },
    {
      id: "slide07",
      number: 7,
      eyebrow: "Slide 07 · Legacy",
      title: "Themes & Lasting Truth",
      image: "assets/backgrounds/issyk_kul_shore.jpg",
      imageAlt: "Wide calm shoreline of Lake Issyk-Kul",
      paragraphs: [
        "More than half a century later, The White Ship continues to move readers because its questions remain urgent: how do we guard innocence, honor nature, and keep our conscience intact when doing so is difficult?",
        "By combining quiet poetry with honest grief, Aitmatov reminds us that legends are not meant to make us escape reality—they are meant to help us measure it."
      ],
      interactive: {
        notes: [
          {
            label: "Innocence vs. Power",
            text: "The novel asks how fragile honesty survives inside systems ruled by fear and intimidation."
          },
          {
            label: "Ecological Memory",
            text: "Killing the Mother Deer mirrors humanity’s willingness to destroy living heritage for short-term ego."
          },
          {
            label: "Why It Endures",
            text: "It offers no easy happy ending—instead, it leaves the reader carrying the quiet duty to remember."
          }
        ]
      }
    }
  ],

  // Closing quote + Trailer embed slot (excluded from main slide counter)
  outro: {
    id: "outro",
    type: "outro",
    eyebrow: "Closing Reflection",
    quote: "“A person cannot live without faith in something pure—and when memory survives, the white ship never truly sinks.”",
    thankYou: "Thank you for reading.",
    background: "assets/presentation/pres_outro.jpg",
    trailer: {
      heading: "Book Trailer",
      placeholderText: "Video slot ready — add a local MP4 or YouTube embed URL in js/presentation.js once the trailer is finished.",
      // Set either localSrc (e.g. "assets/video/trailer.mp4") OR embedUrl (e.g. "https://www.youtube.com/embed/VIDEO_ID")
      localSrc: "",
      embedUrl: ""
    },
    actions: [
      { label: "Play the Game", route: "game", style: "secondary" },
      { label: "Take the Quiz", route: "hub", style: "primary" }
    ]
  }
};
