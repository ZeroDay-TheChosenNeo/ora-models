/* ------------------------------------------------------------------
   ORA Models — content data (ALL PLACEHOLDER).
   Every model, brand, photographer, number and photo is fictional.
   Replace here; every page reads from this file.
------------------------------------------------------------------- */

// Photos live in assets/img as <unsplash-id>-sm.jpg (700px wide) and -lg.jpg (1400px wide).
const IMG = (id, w = 1400) => `assets/img/${id}-${w <= 700 ? "sm" : "lg"}.jpg`;

/* Helper to build a model entry. `pics` = Unsplash photo IDs, first one is the cover. */
const M = (slug, name, cat, city, stats, pics, extra = {}) => ({
  slug, name, cat, city, ...stats,
  images: pics.map((p) => IMG(p)),
  thumb: IMG(pics[0], 700),
  thumb2: IMG(pics[1] || pics[0], 700),
  instagram: "@" + slug.replace(/-/g, "."),
  ...extra,
});

window.ORA = {
  brand: {
    name: "ORA",
    full: "ORA Models",
    tagline: "Model & Talent Management",
    cities: "Athens — Thessaloniki",
    email: "booking@ora-models.example",
    scouting: "scouting@ora-models.example",
    phone: "+30 210 000 0000",
    phoneHref: "+302100000000", // used in tel: links — digits only, with country code
    address: "Leof. Vasilissis Sofias 00, Athens",
    instagram: "@ora.models",
  },

  // Divisions = the categories in the menu (inspired by Women / Men / Curvy / Influencers)
  divisions: [
    { key: "women", label: "Women", cover: IMG("1529139574466-a303027c1d8b", 1000) },
    { key: "men", label: "Men", cover: IMG("1520975954732-35dd22299614", 1000) },
    { key: "curvy", label: "Curvy", cover: IMG("1531746020798-e6953c6e8e04", 1000) },
    { key: "influencers", label: "Influencers", cover: IMG("1581044777550-4cfa60707c03", 1000) },
  ],


  models: [
    // ---- WOMEN ----
    M("elena-mavri", "Elena Mavri", "women", "Athens",
      { height: 178, bust: 81, waist: 60, hips: 89, shoe: 40, hair: "Dark Brown", eyes: "Brown" },
      ["1534528741775-53994a69daeb", "1542206395-9feb3edaa68d", "1502823403499-6ccfcf4fb453", "1544005313-94ddf0286df2", "1509631179647-0177331693ae"],
      { isNew: true }),
    M("iris-calder", "Iris Calder", "women", "Athens",
      { height: 176, bust: 79, waist: 59, hips: 88, shoe: 39, hair: "Blonde", eyes: "Green" },
      ["1529139574466-a303027c1d8b", "1485875437342-9b39470b3d95", "1515372039744-b8f02a3ae446", "1469334031218-e382a71b716b"]),
    M("daria-moss", "Daria Moss", "women", "Thessaloniki",
      { height: 177, bust: 80, waist: 61, hips: 89, shoe: 39, hair: "Brown", eyes: "Hazel" },
      ["1524504388940-b1c1722653e1", "1464863979621-258859e62245", "1509967419530-da38b4704bc6", "1496747611176-843222e1e57c"],
      { isNew: true }),
    M("lia-sotiriou", "Lia Sotiriou", "women", "Athens",
      { height: 175, bust: 78, waist: 58, hips: 87, shoe: 38, hair: "Red", eyes: "Blue" },
      ["1438761681033-6461ffad8d80", "1534751516642-a1af1ef26a56", "1503104834685-7205e8607eb9", "1515886657613-9f3515b0c78f"]),
    M("mara-doukas", "Mara Doukas", "women", "Athens",
      { height: 179, bust: 82, waist: 61, hips: 90, shoe: 40, hair: "Brown", eyes: "Blue" },
      ["1529626455594-4ff0802cfb7e", "1503185912284-5271ff81b9a8", "1525134479668-1bee5c7c6845", "1483985988355-763728e1935b"]),
    M("sofia-renn", "Sofia Renn", "women", "Thessaloniki",
      { height: 177, bust: 80, waist: 60, hips: 88, shoe: 39, hair: "Brown", eyes: "Brown" },
      ["1485968579580-b6d095142e6e", "1544005313-94ddf0286df2", "1542206395-9feb3edaa68d", "1534751516642-a1af1ef26a56"]),

    // ---- MEN ----
    M("leo-varga", "Leo Varga", "men", "Athens",
      { height: 188, chest: 96, waist: 78, hips: null, shoe: 44, hair: "Brown", eyes: "Brown" },
      ["1520975954732-35dd22299614", "1539571696357-5a69c17a67c6", "1513956589380-bad6acb9b9d4"],
      { isNew: true }),
    M("nikos-arvan", "Nikos Arvan", "men", "Athens",
      { height: 186, chest: 98, waist: 80, hips: null, shoe: 44, hair: "Dark Brown", eyes: "Brown" },
      ["1506794778202-cad84cf45f1d", "1519085360753-af0119f7cbe7", "1521572267360-ee0c2909d518"]),
    M("theo-lind", "Theo Lind", "men", "Thessaloniki",
      { height: 185, chest: 94, waist: 76, hips: null, shoe: 43, hair: "Light Brown", eyes: "Blue" },
      ["1513956589380-bad6acb9b9d4", "1504593811423-6dd665756598", "1539571696357-5a69c17a67c6"]),
    M("marco-elias", "Marco Elias", "men", "Athens",
      { height: 187, chest: 97, waist: 79, hips: null, shoe: 44, hair: "Black", eyes: "Brown" },
      ["1521572267360-ee0c2909d518", "1506794778202-cad84cf45f1d", "1519085360753-af0119f7cbe7"]),

    // ---- CURVY ----
    M("kalli-moraiti", "Kalli Moraiti", "curvy", "Athens",
      { height: 174, bust: 98, waist: 80, hips: 108, shoe: 39, hair: "Black", eyes: "Brown" },
      ["1531746020798-e6953c6e8e04", "1488426862026-3ee34a7d66df", "1544005313-94ddf0286df2"]),
    M("ruby-hale", "Ruby Hale", "curvy", "Thessaloniki",
      { height: 173, bust: 100, waist: 82, hips: 110, shoe: 40, hair: "Red", eyes: "Green" },
      ["1526510747491-58f928ec870f", "1438761681033-6461ffad8d80", "1509967419530-da38b4704bc6"],
      { isNew: true }),
    M("zoe-andros", "Zoe Andros", "curvy", "Athens",
      { height: 175, bust: 99, waist: 81, hips: 109, shoe: 40, hair: "Blonde", eyes: "Blue" },
      ["1508214751196-bcfd4ca60f91", "1524250502761-1ac6f2e30d43", "1525134479668-1bee5c7c6845"]),

    // ---- INFLUENCERS ---- (followers instead of measurements)
    M("mei-laurent", "Mei Laurent", "influencers", "Athens",
      { followers: "312K", niche: "Fashion · Beauty" },
      ["1581044777550-4cfa60707c03", "1534751516642-a1af1ef26a56", "1488426862026-3ee34a7d66df"]),
    M("nora-vale", "Nora Vale", "influencers", "Thessaloniki",
      { followers: "128K", niche: "Street Style · Travel" },
      ["1517365830460-955ce3ccd263", "1496440737103-cd596325d314", "1515372039744-b8f02a3ae446"]),
    M("ivy-kosta", "Ivy Kosta", "influencers", "Athens",
      { followers: "540K", niche: "Lifestyle · Beauty" },
      ["1488426862026-3ee34a7d66df", "1531746020798-e6953c6e8e04", "1494790108377-be9c29b29330"]),
    M("jade-maro", "Jade Maro", "influencers", "Thessaloniki",
      { followers: "87K", niche: "Sustainable Fashion" },
      ["1524250502761-1ac6f2e30d43", "1508214751196-bcfd4ca60f91", "1525134479668-1bee5c7c6845"]),
  ],

  // News / portfolio posts — "MODEL for BRAND SEASON"
  news: [
    {
      slug: "elena-mavri-for-vireo-atelier-ss27", model: "elena-mavri",
      brand: "Vireo Atelier", type: "Campaign", season: "SS27", date: "2026-11-28",
      photographer: "Andreas Kalvos", stylist: "Mina Rallis",
      cover: IMG("1509631179647-0177331693ae"),
      gallery: ["1534528741775-53994a69daeb", "1542206395-9feb3edaa68d", "1502823403499-6ccfcf4fb453", "1544005313-94ddf0286df2"].map((p) => IMG(p, 1000)),
    },
    {
      slug: "leo-varga-for-atlas-denim-fw26", model: "leo-varga",
      brand: "Atlas Denim", type: "Campaign", season: "FW26-27", date: "2026-11-14",
      photographer: "Petros Ilias", stylist: "Jo Karam",
      cover: IMG("1520975954732-35dd22299614"),
      gallery: ["1539571696357-5a69c17a67c6", "1513956589380-bad6acb9b9d4", "1504593811423-6dd665756598"].map((p) => IMG(p, 1000)),
    },
    {
      slug: "iris-calder-editorial-for-halden-magazine", model: "iris-calder",
      brand: "Halden Magazine", type: "Editorial", season: "Winter Issue", date: "2026-10-30",
      photographer: "Lena Dorr", stylist: "Mina Rallis",
      cover: IMG("1529139574466-a303027c1d8b"),
      gallery: ["1485875437342-9b39470b3d95", "1515372039744-b8f02a3ae446", "1469334031218-e382a71b716b"].map((p) => IMG(p, 1000)),
    },
    {
      slug: "kalli-moraiti-for-kessa-swim", model: "kalli-moraiti",
      brand: "Kessa Swim", type: "Lookbook", season: "Resort 27", date: "2026-10-12",
      photographer: "Andreas Kalvos", stylist: "Eva Thanou",
      cover: IMG("1531746020798-e6953c6e8e04"),
      gallery: ["1488426862026-3ee34a7d66df", "1544005313-94ddf0286df2", "1531746020798-e6953c6e8e04"].map((p) => IMG(p, 1000)),
    },
    {
      slug: "daria-moss-for-lune-paris-show", model: "daria-moss",
      brand: "Lune Paris", type: "Runway", season: "FW26-27", date: "2026-09-26",
      photographer: "Backstage — Sam Orel", stylist: "Lune Studio",
      cover: IMG("1524504388940-b1c1722653e1"),
      gallery: ["1464863979621-258859e62245", "1509967419530-da38b4704bc6", "1496747611176-843222e1e57c"].map((p) => IMG(p, 1000)),
    },
    {
      slug: "mei-laurent-x-noma-knit", model: "mei-laurent",
      brand: "Noma Knit", type: "Social Campaign", season: "FW26", date: "2026-09-10",
      photographer: "Mei Laurent (self-shot)", stylist: "Noma Knit",
      cover: IMG("1581044777550-4cfa60707c03"),
      gallery: ["1534751516642-a1af1ef26a56", "1488426862026-3ee34a7d66df", "1581044777550-4cfa60707c03"].map((p) => IMG(p, 1000)),
    },
  ],

  // Short list of what brands can book
  services: [
    { n: "01", title: "Model Booking", text: "Campaigns, e-commerce, lookbooks and editorials — Athens, Thessaloniki and abroad.", img: IMG("1515886657613-9f3515b0c78f", 800) },
    { n: "02", title: "Runway & Shows", text: "Full show casting, fittings and on-the-day model coordination.", img: IMG("1524504388940-b1c1722653e1", 800) },
    { n: "03", title: "Influencer Campaigns", text: "Matching brands with creators, from briefing to reporting.", img: IMG("1581044777550-4cfa60707c03", 800) },
    { n: "04", title: "Scouting & Development", text: "We find new faces and build their careers, books and placements.", img: IMG("1534528741775-53994a69daeb", 800) },
  ],
};

/* Small lookups used by every page */
window.ORA.modelBySlug = (s) => window.ORA.models.find((m) => m.slug === s);
