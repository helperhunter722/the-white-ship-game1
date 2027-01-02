/**
 * Context-aware mini glossary for The White Ship.
 * Contains B1–B2 and literary vocabulary (skipping very basic A1 words).
 *
 * To edit or add words for any page (including future Summary / Poem pages),
 * just edit the arrays below — no changes to app.js are needed.
 * Note: "trailer" is intentionally excluded from the glossary system.
 */
window.GLOSSARY = {
  home: {
    title: "Home — Key Vocabulary",
    subtitle: "Words from the exhibition cover",
    entries: [
      { word: "horizon", level: "B1", meaning: "ufuk çizgisi" },
      { word: "sacred", level: "B2", meaning: "kutsal, manevi değeri yüksek" },
      { word: "legend", level: "B1", meaning: "efsane, kuşaktan kuşağa aktarılan hikâye" },
      { word: "exhibition", level: "B1", meaning: "sergi, tanıtım alanı" },
      { word: "companion", level: "B1", meaning: "yoldaş, eşlikçi" },
      { word: "spoil (the ending)", level: "B2", meaning: "sonunu önceden söyleyip tadını kaçırmak" },
    ],
  },

  hub: {
    title: "Game & Test — Key Vocabulary",
    subtitle: "Words from the experience selector",
    entries: [
      { word: "arrange", level: "B1", meaning: "sıralamak, düzenlemek" },
      { word: "illustrated", level: "B1", meaning: "resimli, çizimlerle anlatılmış" },
      { word: "experience", level: "B1", meaning: "deneyim" },
      { word: "knowledge", level: "B1", meaning: "bilgi birikimi" },
      { word: "novel", level: "B1", meaning: "roman" },
      { word: "theme", level: "B1", meaning: "tema, ana fikir" },
    ],
  },

  game: {
    ch01: {
      title: "Chapter I — Mini Glossary",
      subtitle: "A Friend Made of Leather",
      entries: [
        { word: "satchel", level: "B2", meaning: "askılı deri okul çantası" },
        { word: "clasp", level: "B2", meaning: "metal kilit / toka" },
        { word: "pride", level: "B1", meaning: "gurur" },
        { word: "treasure", level: "B2", meaning: "çok değer vermek, hazine gibi saklamak" },
        { word: "brush off", level: "B2", meaning: "umursamamak, başından savmak" },
        { word: "scowl", level: "B2", meaning: "kaşlarını çatıp sert bakmak" },
        { word: "fade", level: "B1", meaning: "yavaşça solmak, azalmak" },
        { word: "courtyard", level: "B1", meaning: "avlu" },
      ],
    },
    ch02: {
      title: "Chapter II — Mini Glossary",
      subtitle: "The Ship on the Horizon",
      entries: [
        { word: "binoculars", level: "B1", meaning: "dürbün" },
        { word: "scold", level: "B2", meaning: "azarlamak" },
        { word: "glimpse", level: "B2", meaning: "bir anlığına görmek" },
        { word: "horizon", level: "B1", meaning: "ufuk çizgisi" },
        { word: "glide", level: "B2", meaning: "süzülerek ilerlemek" },
        { word: "noble", level: "B2", meaning: "asil, görkemli" },
        { word: "peak", level: "B1", meaning: "zirve, tepe" },
        { word: "escape", level: "B1", meaning: "kaçmak, uzaklaşmak" },
      ],
    },
    ch03: {
      title: "Chapter III — Mini Glossary",
      subtitle: "Half Boy, Half Fish",
      entries: [
        { word: "imagination", level: "B1", meaning: "hayal gücü" },
        { word: "daydream", level: "B2", meaning: "gündüz düşü, dalıp gitmek" },
        { word: "swiftly", level: "B2", meaning: "hızlıca, çevik biçimde" },
        { word: "longingly", level: "B2", meaning: "özlemle, hasretle" },
        { word: "gaze", level: "B2", meaning: "uzun uzun, dikkatle bakmak" },
        { word: "murmur", level: "B2", meaning: "mırıldanmak / hafifçe şırıldamak" },
        { word: "rush", level: "B1", meaning: "hızla akmak, aceleyle gitmek" },
      ],
    },
    ch04: {
      title: "Chapter IV — Mini Glossary",
      subtitle: "The Legend of Mother Deer",
      entries: [
        { word: "sacred", level: "B2", meaning: "kutsal" },
        { word: "legend", level: "B1", meaning: "efsane" },
        { word: "cliff", level: "B1", meaning: "uçurum, sarp kaya" },
        { word: "adopt", level: "B1", meaning: "evlat edinmek, sahiplenmek" },
        { word: "rescue", level: "B1", meaning: "kurtarmak" },
        { word: "peaceful", level: "B1", meaning: "huzurlu, sakin" },
        { word: "ancient", level: "B1", meaning: "kadim, çok eski" },
        { word: "shore", level: "B1", meaning: "kıyı, sahil" },
      ],
    },
  },

  quiz: {
    title: "Test — Mini Glossary",
    subtitle: "Key literary terms in the quiz questions",
    entries: [
      { word: "companion", level: "B1", meaning: "yoldaş, arkadaş" },
      { word: "orphaned", level: "B2", meaning: "kimsesiz, öksüz/yetim kalmış" },
      { word: "chronically", level: "B2", meaning: "süreğen biçimde, hep devam ederek" },
      { word: "bitter", level: "B2", meaning: "öfke ve kırgınlık dolu, acı" },
      { word: "cruel", level: "B1", meaning: "zalim, acımasız" },
      { word: "devastating", level: "B2", meaning: "yıkıcı, derinden sarsan" },
      { word: "betrayal", level: "B2", meaning: "ihanet" },
      { word: "endure", level: "B2", meaning: "dayanmak, katlanmak" },
      { word: "conscience", level: "B2", meaning: "vicdan" },
      { word: "innocent", level: "B1", meaning: "masum, saf" },
      { word: "thrive", level: "B2", meaning: "gelişmek, serpilmek" },
      { word: "settlement", level: "B2", meaning: "yerleşim yeri" },
    ],
  },

  // Ready-to-fill infrastructure for future companion pages
  summary: {
    title: "Summary — Mini Glossary",
    subtitle: "Key vocabulary from the full book summary",
    entries: [
      { word: "lonely", level: "B1", meaning: "yalnız" },
      { word: "imagination", level: "B1", meaning: "hayal gücü" },
      { word: "treasured", level: "B2", meaning: "çok değer verilen, kıymetli" },
      { word: "transform", level: "B1", meaning: "dönüştürmek, dönüşmek" },
      { word: "sacred", level: "B2", meaning: "kutsal" },
      { word: "clan", level: "B2", meaning: "kabile, soy, boy" },
      { word: "outpost", level: "B2", meaning: "uzak yerleşim / ormancı karakolu" },
      { word: "fragile", level: "B2", meaning: "kırılgan, hassas" },
      { word: "bully", level: "B1", meaning: "zorbalık etmek, ezmek" },
      { word: "miracle", level: "B1", meaning: "mucize" },
      { word: "climax", level: "B2", meaning: "doruk noktası" },
      { word: "shatter", level: "B2", meaning: "paramparça etmek, yıkmak" },
      { word: "conscience", level: "B2", meaning: "vicdan" },
      { word: "betrayal", level: "B2", meaning: "ihanet" },
      { word: "endure", level: "B2", meaning: "dayanmak, katlanmak" },
      { word: "guardian", level: "B2", meaning: "koruyucu" },
      { word: "mercy", level: "B2", meaning: "merhamet, bağışlayıcılık" },
      { word: "ancestral", level: "B2", meaning: "atalardan kalma" },
      { word: "refuge", level: "B2", meaning: "sığınak" },
      { word: "folklore", level: "B2", meaning: "halk kültürü, sözlü gelenek" },
    ],
  },

  poem: {
    title: "Poem — Mini Glossary",
    subtitle: "Key vocabulary from the original poem",
    entries: [
      { word: "whispered", level: "B1", meaning: "fısıldanmış, kısık sesli" },
      { word: "trace", level: "B2", meaning: "izini sürmek, parmakla takip etmek" },
      { word: "ripple", level: "C1", meaning: "küçük su dalgası / hare" },
      { word: "drift", level: "B2", meaning: "sürüklenmek, yavaşça süzülmek" },
      { word: "slender", level: "C1", meaning: "ince, narin" },
      { word: "hull", level: "C2", meaning: "gemi gövdesi" },
      { word: "antler", level: "C1", meaning: "geyik boynuzu" },
      { word: "grace", level: "B2", meaning: "zarafet, lütuf" },
      { word: "shield", level: "B2", meaning: "korumak, siper olmak" },
      { word: "gale", level: "C1", meaning: "sert rüzgâr, fırtına" },
      { word: "tranquil", level: "C1", meaning: "sakin, huzurlu" },
      { word: "mend", level: "B2", meaning: "onarmak, düzeltmek" },
      { word: "blend", level: "B2", meaning: "karışmak, bütünleşmek" },
      { word: "drown", level: "B2", meaning: "boğulmak, bastırmak" },
      { word: "carve", level: "B2", meaning: "oymak, kazımak" },
      { word: "unbroken", level: "B2", meaning: "kırılmamış, kesintisiz" },
      { word: "flame", level: "B1", meaning: "alev, ışık" },
      { word: "spirit", level: "B1", meaning: "ruh" },
    ],
  },

  // Per-slide mini glossary for the Presentation section
  presentation: {
    intro: {
      title: "Presentation — Opening",
      subtitle: "Words from the opening quote",
      entries: [
        { word: "innocence", level: "B2", meaning: "masumiyet" },
        { word: "conscience", level: "B2", meaning: "vicdan" },
        { word: "sacred", level: "B2", meaning: "kutsal" },
      ],
    },
    slide01: {
      title: "Slide 1 — Mini Glossary",
      subtitle: "The Author & The World",
      entries: [
        { word: "novella", level: "B2", meaning: "kısa roman, uzun öykü" },
        { word: "highlands", level: "B1", meaning: "dağlık yüksek bölgeler" },
        { word: "realism", level: "B2", meaning: "gerçekçilik" },
        { word: "folklore", level: "B2", meaning: "halk kültürü, sözlü gelenek" },
        { word: "confront", level: "B2", meaning: "yüzleşmek" },
        { word: "censorship", level: "B2", meaning: "sansür" },
      ],
    },
    slide02: {
      title: "Slide 2 — Mini Glossary",
      subtitle: "Sarıtaş & The Horizon",
      entries: [
        { word: "remote", level: "B1", meaning: "uzak, ıssız" },
        { word: "reserve", level: "B2", meaning: "doğa koruma alanı" },
        { word: "vast", level: "B2", meaning: "enginin, çok geniş" },
        { word: "resentment", level: "B2", meaning: "kırgınlık, içten öfke" },
        { word: "horizon", level: "B1", meaning: "ufuk çizgisi" },
        { word: "contrast", level: "B1", meaning: "zıtlık oluşturmak" },
      ],
    },
    slide03: {
      title: "Slide 3 — Mini Glossary",
      subtitle: "A Lonely Boy’s Refuge",
      entries: [
        { word: "abandon", level: "B2", meaning: "terk etmek" },
        { word: "neglect", level: "B2", meaning: "ihmal, ilgisizlik" },
        { word: "confide", level: "B2", meaning: "sırrını açmak, güvenip anlatmak" },
        { word: "loyal", level: "B1", meaning: "sadık" },
        { word: "dignity", level: "B2", meaning: "onur, haysiyet" },
        { word: "current", level: "B1", meaning: "su akıntısı" },
      ],
    },
    slide04: {
      title: "Slide 4 — Mini Glossary",
      subtitle: "The Sacred Mother Deer",
      entries: [
        { word: "ancestor", level: "B2", meaning: "ata" },
        { word: "clan", level: "B2", meaning: "boy, kabile, soy" },
        { word: "compassion", level: "B2", meaning: "şefkat, merhamet" },
        { word: "gratitude", level: "B2", meaning: "minnettarlık, şükran" },
        { word: "mock", level: "B2", meaning: "alay etmek" },
        { word: "superstition", level: "B2", meaning: "batıl inanç" },
      ],
    },
    slide05: {
      title: "Slide 5 — Mini Glossary",
      subtitle: "Orozkul & The Cost of Silence",
      entries: [
        { word: "tyranny", level: "B2", meaning: "zorbalık, baskıcılık" },
        { word: "frustration", level: "B2", meaning: "hayal kırıklığı, bunalma" },
        { word: "dominate", level: "B2", meaning: "hükmetmek, baskı kurmak" },
        { word: "vulnerable", level: "B2", meaning: "savunmasız, kırılgan" },
        { word: "dilemma", level: "B2", meaning: "ikilem" },
        { word: "enable", level: "B2", meaning: "imkân vermek, önünü açmak" },
      ],
    },
    slide06: {
      title: "Slide 6 — Mini Glossary",
      subtitle: "Betrayal & The Ending",
      entries: [
        { word: "proof", level: "B1", meaning: "kanıt" },
        { word: "betray", level: "B2", meaning: "ihanet etmek" },
        { word: "grief", level: "B2", meaning: "derin keder, yas" },
        { word: "collapse", level: "B2", meaning: "çöküş, yıkılma" },
        { word: "surrender", level: "B2", meaning: "teslim olmak, boyun eğmek" },
        { word: "reject", level: "B1", meaning: "reddetmek" },
      ],
    },
    slide07: {
      title: "Slide 7 — Mini Glossary",
      subtitle: "Themes & Lasting Truth",
      entries: [
        { word: "urgent", level: "B1", meaning: "acil, güncelliğini koruyan" },
        { word: "intact", level: "B2", meaning: "bozulmamış, sağlam" },
        { word: "intimidation", level: "B2", meaning: "gözdağı, korkutma" },
        { word: "heritage", level: "B2", meaning: "miras, kültürel değer" },
        { word: "endure", level: "B2", meaning: "kalıcı olmak, dayanmak" },
        { word: "duty", level: "B1", meaning: "görev, sorumluluk" },
      ],
    },
    outro: {
      title: "Closing — Mini Glossary",
      subtitle: "Closing reflection & trailer",
      entries: [
        { word: "faith", level: "B2", meaning: "inanç, güven" },
        { word: "reflection", level: "B2", meaning: "düşünce, değerlendirme" },
        { word: "trailer", level: "B1", meaning: "tanıtım videosu, fragman" },
      ],
    },
  },
};
