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
};
