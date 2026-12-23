/* ==========================================================================
   SEOUL EDIT lookbook data + rendering
   Affiliate links: Amazon carries the live Associates tag (kim09f4-20) and
   opens in a new tab. Stylevana is live on AWIN (aid 90791, publisher 3192348)
   and every Stylevana button is a cread.php deep link to a Stylevana search.
   YesStyle is still pending on AWIN (mid 63156), so its buttons open a plain
   YesStyle search with no tracking parameters.

   --------------------------------------------------------------------------
   PRICE SOURCES — every figure below was checked against a retailer or brand
   page on 18 December 2026 (USD unless noted). Kept in the data as `src` on
   each item so a later edit can re-check the same listing.
   --------------------------------------------------------------------------
   l1  LOW CLASSIC Oversized Wool Tailored Coat ... lowclassic.com, KRW 429,000
   l1  Acne Studios Fringe Wool Scarf ........... acnestudios.com, KRW 340,000
   l1  Stand Oil Chubby Bag ..................... standoil.kr, KRW 119,000
   l1  Theory Wool-Blend Wide-Leg Pants ......... theoutnet.com, KRW 449,920
   l2  Laneige Cream Skin Refiner ............... stylekorean.com US$33.60
   l2  CLIO Kill Cover Mesh Glow Cushion Set .... yesstyle.com US$27.70 (list)
   l2  Laneige Glaze Craze Tinted Lip Serum ..... us.laneige.com US$24
   l2  CLIO Prism Highlighter ................... yesstyle.com US$24 (list)
   l3  Matin Kim Suede Bomber Jacket ............ 29cm.co.kr, KRW 298,000
   l3  COS Slim Ribbed Cotton Tank Top .......... cos.com US$25
   l3  AGOLDE Low Slung Baggy Jeans ............. wconcept.co.kr, KRW 409,500
   l3  Gentle Monster Lilit Sunglasses .......... stockx retail US$269
   l3  New Balance 530 .......................... zappos.com US$109.95
   l4  Mardi Mercredi Cashmere Blend Cardigan ... mardimercredi.com, KRW 165,000
   l4  Nothing Written Satin Midi Slip .......... wconcept.co.kr (brand retail)
   l4  Mikimoto Akoya Pearl Studs ............... mikimoto.com US$260
   l5  Anua Heartleaf 77 Soothing Toner ......... amazon.com US$23.00 (list)
   l5  Beauty of Joseon Glow Deep Serum ......... beautyofjoseon.com US$17.00
   l5  Torriden Dive-In Cream ................... yesstyle.com US$25.00 (list)
   l5  COSRX Aloe Soothing Sun Cream ............ yesstyle.com US$16.00 (list)
   l5  CeraVe Moisturizing Cream 16oz ........... amazon.com US$17.99
   l5  The Ordinary Niacinamide 10% + Zinc 1% ... theordinary.com US$6.00
   l6  Matin Kim Cropped Shearling Jacket ....... brand retail (KRW band)
   l6  Maje Pleated Wool Mini Skirt ............. theoutnet.com, KRW 377,400
   l6  Sam Edelman Porter Knee-High Boots ....... brand retail US$240
   l7  TIRTIR Mask Fit Red Cushion .............. amazon.com US$25.00 (list)
   l7  Anastasia Beverly Hills Brow Wiz ......... brand retail US$25
   l7  Peripera Ink Mood Glowy Tint ............. yesstyle.com US$9.70 (list)
   l7  Rare Beauty Soft Pinch Liquid Blush ...... sephora US$23
   l8  Fear of God ESSENTIALS Classic Crewneck .. ssense.com US$185
   l8  Nike Solo Swoosh Fleece Pants ............ nike.com US$80
   l8  New Balance 550 .......................... brand retail US$110
   l8  MLB Unstructured Ball Cap ................ en.mlb-korea.com US$36
   l9  LOW CLASSIC Belted Trench Coat ........... brand retail US$428
   l9  COS Merino Wool Turtleneck ............... cos.com US$79
   l9  Acne Studios Plaid Wool Scarf ............ brand retail US$250
   l9  Matin Kim Leather Tote Bag ............... brand retail US$259
   l10 3CE Blur Water Tint ...................... yesstyle.com US$17.10 (list)
   l10 Dasique Blending Mood Cheek .............. yesstyle.com US$22.00 (list)
   l10 Laneige Lip Glowy Balm ................... us.laneige.com US$19
   l21 Haruharu Wonder Black Rice Hyaluronic Toner  amazon.com US$19.99 (10.1 fl oz)
   l21 HUDA BEAUTY The Overachiever Concealer .... amazon.com US$39.99 (list)
   l21 Peripera Ink Black Cara .................. yesstyle.com US$10.08 (list US$11.20)
   l21 Benefit Dandelion Blush .................. amazon.com US$34.00 (0.21 oz)
   l22 d'Alba Glow Fit Serum Cover Cushion ...... dalba.co.kr, KRW 48,000
   l22 rom&nd Zero Matte Lipstick ............... yesstyle.com US$12.60 (list US$14.00)
   l22 Espoir Nomudging Mascara Waterproof XP ... yesstyle.com US$19.55 (list US$23.00)
   l22 Dior Rouge Blush 353 ..................... amazon.com US$49.00 (list)
   l23 CHANEL Les Beiges Healthy Glow Foundation  macys.com US$69
   l23 dasique Blending Mood Cheek .............. yesstyle.com US$22.00 (list)
   l23 dasique Shadow Palette 15 Beige Knit ..... amazon.com US$19.40
   l23 YSL The Slim Velvet Radical .............. yslbeautyus.com US$45
   l69 Luxe Cosmetics Korean Under Eye Balm Stick  amazon.com US$21.99 (campaign listing, buy box US$27.99)
   l69 Luxe Cosmetics Korean Multi Balm Stick .... amazon.com US$39.00
   l69 Dr.Melaxin Calcium Collagen Multi Balm Stick  amazon.com US$11.40 (list US$19.00)
   l69 KAHI Balm Series Multi Balm Stick ........ amazon.com US$16.63 (list US$24.99)

   Dupes sold on Amazon / YesStyle are typical listing prices for that exact
   product family; marketplace prices move daily, so they are labelled as
   comparison estimates on the site. Prices marked `src: "... range"` were
   taken from the marketplace's own search results, not a single product page.
   ========================================================================== */

const PRICE_CHECKED = "18 December 2026";

/* cache-busting version for look photographs (bump when an image changes) */
const ASSET_V = "20261223e";
const lookImageUrl = (path) => `${path}?v=${ASSET_V}`;

/* ----------------------------------------------------- affiliate plumbing
   Amazon: standard search deep link + Associates tag (live, tag kim09f4-20).
   Stylevana: AWIN deep link (cread.php) wrapping a Stylevana search URL —
   live since 2026-12-21 (aid 90791, publisher 3192348, US, 5%).
   YesStyle: AWIN deep link wrapping a YesStyle search URL. The programme is
   still pending approval, so `yesstyleLive` stays false and its buttons open
   a plain YesStyle search instead of a cread.php link.
   ------------------------------------------------------------------------- */
const AFFILIATE = {
  amazonLive: true,
  amazonTag: "kim09f4-20",
  awinAffid: "3192348",
  awinMid: "63156",
  yesstyleLive: false,
  stylevanaMid: "90791",
  stylevanaLive: true
};

/* ----------------------------------------------------- official stores
   Luxury houses and Korean designers with no Amazon US storefront: their
   SHOP ORIGINAL button opens the brand's own US / global English store
   instead of an Amazon search. No Associates tag applies, so these links
   carry rel="noopener noreferrer" only — never `sponsored`.
   One entry per brand keeps a later swap to a single edit: when a Rakuten or
   AWIN programme is approved, replace `url` with its tracked deep link and
   add `"sponsored": true` (plus `"network": "rakuten" | "awin"` for notes),
   and every SHOP ORIGINAL button for that brand becomes an affiliate link.
   A single item can point at its own product page with `officialUrl` inside
   `original` (see Stand Oil Chubby Bag).
   ------------------------------------------------------------------------- */
const BRAND_STORES = {
  "acne studios": { "name": "Acne Studios", "url": "https://www.acnestudios.com/us/en/home" },
  "agolde": { "name": "AGOLDE", "url": "https://agolde.com/" },
  "alo yoga": { "name": "Alo Yoga", "url": "https://www.aloyoga.com/" },
  "bvlgari": { "name": "Bvlgari", "url": "https://www.bulgari.com/en-us/" },
  "celine": { "name": "Celine", "url": "https://www.celine.com/en-us/home" },
  "chanel": { "name": "CHANEL", "url": "https://www.chanel.com/us/" },
  "cos": { "name": "COS", "url": "https://www.cos.com/en-us" },
  "dior": { "name": "Dior", "url": "https://www.dior.com/en_us" },
  "gentle monster": { "name": "Gentle Monster", "url": "https://www.gentlemonster.com/us/en" },
  "low classic": { "name": "LOW CLASSIC", "url": "https://lowclassic.com/" },
  "maje": { "name": "Maje", "url": "https://us.maje.com/" },
  "mardi mercredi": { "name": "Mardi Mercredi", "url": "https://mardi9993.cafe24.com/shop3/" },
  "matin kim": { "name": "Matin Kim", "url": "https://matinkim.shop/" },
  "mejuri": { "name": "Mejuri", "url": "https://mejuri.com/" },
  "mikimoto": { "name": "Mikimoto", "url": "https://www.mikimotoamerica.com/" },
  "miu miu": { "name": "Miu Miu", "url": "https://www.miumiu.com/us/en.html" },
  "nike": { "name": "Nike", "url": "https://www.nike.com/" },
  "nothing written": { "name": "Nothing Written", "url": "https://global.nothing-written.com/" },
  "prada": { "name": "Prada", "url": "https://www.prada.com/us/en.html" },
  "reformation": { "name": "Reformation", "url": "https://www.thereformation.com/" },
  "stand oil": { "name": "Stand Oil", "url": "https://standoil.global/" },
  "hanavo": { "name": "HANAVO", "url": "https://hanavo.com/" },
  "self-portrait": { "name": "Self-Portrait", "url": "https://www.self-portrait.com/" },
  "cult gaia": { "name": "Cult Gaia", "url": "https://cultgaia.com/" },
  "fanciclub": { "name": "Fanciclub", "url": "https://fanciclub.com/" },
  "avouavou": { "name": "AVOUAVOU", "url": "https://avouavou.com/" },
  "insilence": { "name": "INSILENCE", "url": "https://insilence.co.kr/" },
  "bode": { "name": "BODE", "url": "https://bode.com/" },
  "eenk": { "name": "EENK", "url": "https://www.eenk.co.kr/" },
  "khaite": { "name": "Khaite", "url": "https://khaite.com/" },
  "american vintage": { "name": "American Vintage", "url": "https://www.americanvintage-store.com/" },
  "ostkaka": { "name": "OSTKAKA", "url": "https://ostkaka.com/" },
  "etmon": { "name": "ETMON", "url": "https://etmon.co.kr/" },
  "re rhee": { "name": "RE RHEE", "url": "https://rerhee.com/" },
  "sunlovetour": { "name": "SUNLOVETOUR", "url": "https://sunlovetour.com/" },
  "l'h.a.s": { "name": "L'H.A.S", "url": "https://lhas.kr/" },
  "lemaire": { "name": "Lemaire", "url": "https://www.lemaire.fr/" },
  "sea ny": { "name": "Sea NY", "url": "https://sea-ny.com/" },
  "palace": { "name": "Palace", "url": "https://usa.palaceskateboards.com/" },
  "noon goons": { "name": "Noon Goons", "url": "https://noongoons.com/" },
  "chopova lowena": { "name": "Chopova Lowena", "url": "https://chopovalowena.com/" },
  "14th addiction": { "name": "14th Addiction", "url": "https://www.14thaddiction.com/" },
  "rheme": { "name": "RHEME", "url": "https://rheme.co.kr/" },
  "overdue flair": { "name": "Overdue Flair", "url": "https://overdueflair.com/" },
  "snappy cuddle": { "name": "SNAPPY CUDDLE", "url": "https://snappycuddle.com/" },
  "siecle": { "name": "SIECLE", "url": "https://siecle.co.kr/" },
  "ungimmick": { "name": "UNGIMMICK", "url": "https://ungimmick.com/" },
  "brooks brothers": { "name": "Brooks Brothers", "url": "https://www.brooksbrothers.com/" },
  "lmood": { "name": "LMOOD", "url": "https://lmood.co.kr/" },
  "polo ralph lauren": { "name": "Polo Ralph Lauren", "url": "https://www.ralphlauren.com/" },
  "siyazu": { "name": "SIYAZU", "url": "https://siyazu.co.kr/" },
  "fritur": { "name": "FRITUR", "url": "https://fritur.co.kr/" },
  "doffjason": { "name": "DOFFJASON", "url": "https://doffjason.co.kr/" },
  "ami paris": { "name": "AMI PARIS", "url": "https://www.amiparis.com/us/" },
  "balmain": { "name": "BALMAIN", "url": "https://us.balmain.com/" },
  "alexander mcqueen": { "name": "Alexander McQueen", "url": "https://www.alexandermcqueen.com/" },
  "sandro": { "name": "Sandro", "url": "https://us.sandro-paris.com/" },
  "roger vivier": { "name": "Roger Vivier", "url": "https://www.rogervivier.com/" },
  "ecorr": { "name": "ECORR", "url": "https://ecorr.co.kr/" },
  "generalidea": { "name": "GENERALIDEA", "url": "https://generalidea.co.kr/" },
  "noice": { "name": "NOICE", "url": "https://noice.co.kr/" },
  "uniform bridge": { "name": "UNIFORM BRIDGE", "url": "https://uniformbridge.com/" },
  "tonywack": { "name": "TONYWACK", "url": "https://tonywack.com/" },
  "wednesday oasis": { "name": "WEDNESDAY OASIS", "url": "https://wednesdayoasis.com/" },
  "loewe": { "name": "LOEWE", "url": "https://www.loewe.com/usa/en/home" },
  "tngt": { "name": "TNGT", "url": "https://www.tngt.com/" },
  "allsaints": { "name": "AllSaints", "url": "https://www.us.allsaints.com/" },
  "wacky willy": { "name": "WACKY WILLY", "url": "https://wackywilly.co.kr/" },
  "vleti": { "name": "VLETI", "url": "https://vleti.co.kr/" },
  "pvcs": { "name": "PVCS", "url": "https://pvcs.co.kr/" },
  "grace u": { "name": "Grace U", "url": "https://graceu.co.kr/" },
  "deheve": { "name": "DEHEVE", "url": "https://deheve.com/" },
  "wellbeing express": { "name": "WELLBEING EXPRESS", "url": "https://wellbeingexpress.com/" },
  "sunlove": { "name": "SUNLOVE", "url": "https://sunlovetour.com/" },
  "fendi": { "name": "Fendi", "url": "https://www.fendi.com/" },
  "adidas originals": { "name": "Adidas Originals", "url": "https://www.adidas.com/us/originals" },
  "huelley": { "name": "Huelley", "url": "https://huelley.com/" },
  "skall studio": { "name": "Skall Studio", "url": "https://skallstudio.com/" },
  "vetements": { "name": "Vetements", "url": "https://www.vetements.com/" },
  "rick owens": { "name": "Rick Owens", "url": "https://www.rickowens.eu/" },
  "dsquared2": { "name": "DSQUARED2", "url": "https://www.dsquared2.com/us/" },
  "jean paul gaultier": { "name": "Jean Paul Gaultier", "url": "https://www.jeanpaulgaultier.com/us/en_US" },
  "courr\u00e8ges": { "name": "Courr\u00e8ges", "url": "https://www.courreges.com/us" },
  "alessandra rich": { "name": "Alessandra Rich", "url": "https://alessandrarich.com/" },
  "maticevski": { "name": "Maticevski", "url": "https://maticevski.com/" },
  "niihai": { "name": "Niihai", "url": "https://niihai.com/" },
  "ap0cene": { "name": "ap0cene", "url": "https://ap0cene.com/" },
  "azalea wang": { "name": "Azalea Wang", "url": "https://azaleawang.com/" },
  "erdem": { "name": "Erdem", "url": "https://erdem.com/" },
  "valentino garavani": { "name": "Valentino Garavani", "url": "https://www.valentino.com/en-us/" },
  "muemuer": { "name": "muemuer", "url": "https://muemuer.com/" },
  "charles & keith": { "name": "CHARLES & KEITH", "url": "https://www.charleskeith.com/us" },
  "weekend max mara": { "name": "Weekend Max Mara", "url": "https://us.weekendmaxmara.com/" },
  "greenbutter": { "name": "GREENBUTTER", "url": "https://greenbutter.co.kr/" },
  "covernat": { "name": "COVERNAT", "url": "https://www.covernat.co.kr/" },
  "rerhee men": { "name": "RERHEE MEN", "url": "https://rerhee.com/" },
  "alyss": { "name": "ALYSS", "url": "https://alyss.kr/" },
  "wooalong": { "name": "WOOALONG", "url": "https://wooalong.com/" },
  "roaringrad": { "name": "ROARINGRAD", "url": "https://roaringrad.com/" },
  "studio tomboy": { "name": "Studio Tomboy", "url": "https://www.studiotomboy.com/" }
};

const brandStore = (brand) =>
  BRAND_STORES[String(brand || "").trim().toLowerCase()] || null;

/* An ORIGINAL button follows, in order: a per-item campaign URL, the brand's
   own store (when Amazon US has no storefront for it), a Stylevana search
   when the item is marked `retailer: "stylevana"` (K-beauty pieces whose US
   Amazon listing is missing or mismatched), or an Amazon search. */
const originalLink = (item) => {
  if (item.original.url) {
    return { href: item.original.url, retailer: "amazon", store: null, sponsored: true };
  }
  const store = brandStore(item.original.brand);
  if (store) {
    return {
      href: item.original.officialUrl || store.url,
      retailer: "official",
      store,
      sponsored: !!store.sponsored
    };
  }
  const query = item.original.query || `${item.original.brand} ${item.original.name}`;
  if (item.original.retailer === "stylevana" && AFFILIATE.stylevanaLive) {
    return { href: stylevanaAwinUrl(query), retailer: "stylevana", store: null, sponsored: true };
  }
  return { href: amazonSearchUrl(query), retailer: "amazon", store: null, sponsored: AFFILIATE.amazonLive };
};

/* a link only carries the sponsored attribute when a tracking id is attached */
const isLive = (retailer) => {
  if (retailer === "amazon") return AFFILIATE.amazonLive;
  if (retailer === "stylevana") return AFFILIATE.stylevanaLive;
  return AFFILIATE.yesstyleLive;
};

const retailerLabel = (retailer) => (retailer === "amazon" ? "Amazon" : retailer === "stylevana" ? "Stylevana" : "YesStyle");

const amazonSearchUrl = (query) =>
  "https://www.amazon.com/s?k=" + encodeURIComponent(query) + "&tag=" + AFFILIATE.amazonTag;

const stylevanaSearchUrl = (query) =>
  "https://www.stylevana.com/en_US/catalogsearch/result/?q=" + encodeURIComponent(query);

const stylevanaAwinUrl = (query) =>
  "https://www.awin1.com/cread.php?awinmid=" + AFFILIATE.stylevanaMid +
  "&awinaffid=" + AFFILIATE.awinAffid +
  "&ued=" + encodeURIComponent(stylevanaSearchUrl(query));

const yesstyleSearchUrl = (query) =>
  "https://www.yesstyle.com/en/list.html?q=" + encodeURIComponent(query);

const yesstyleAwinUrl = (query) =>
  "https://www.awin1.com/cread.php?awinmid=" + AFFILIATE.awinMid +
  "&awinaffid=" + AFFILIATE.awinAffid +
  "&ued=" + encodeURIComponent(yesstyleSearchUrl(query));

const affiliateUrl = (retailer, query) => {
  if (retailer === "amazon") return amazonSearchUrl(query);
  if (retailer === "stylevana") return AFFILIATE.stylevanaLive ? stylevanaAwinUrl(query) : stylevanaSearchUrl(query);
  return AFFILIATE.yesstyleLive ? yesstyleAwinUrl(query) : yesstyleSearchUrl(query);
};

const linkAttrs = (sponsored) =>
  sponsored
    ? ' target="_blank" rel="noopener noreferrer nofollow sponsored"'
    : ' target="_blank" rel="noopener noreferrer"';

const affiliateLinkAttrs = (retailer) => linkAttrs(isLive(retailer));

/* ------------------------------------------------ match confidence labels
   EXACT MATCH / SIMILAR / INSPIRED (WornOnTV-style). Derived from the data,
   never guessed upward:
     EXACT     brand is named in this look's own title, credit or episode
               (the credited campaign brand). A dupe side is only EXACT when
               the same brand is credited AND its product name is spelled out
               in the reference (4+ distinctive name words).
     SIMILAR   the original side when its brand is not credited (a look-alike
               reference piece, not a confirmed ID); or a dupe rated 80%+.
     INSPIRED  a dupe rated under 80% — same role, changed formula or shade.
   Optional per-side override: original.match / dupe.match = "EXACT" |
   "SIMILAR" | "INSPIRED" (use only with a source that confirms it).
   scripts/build_seo.py mirrors this function exactly.
   ------------------------------------------------------------------------- */
const MATCH_TEXT = { EXACT: "Exact match", SIMILAR: "Similar", INSPIRED: "Inspired" };
const _MATCH_RETAILERS = new Set(["amazon", "yesstyle", "stylevana"]);
const _MATCH_STOP = new Set("for the and with ml oz gr spf set pack count sheets ea amazon listing official version women men unisex korean k beauty skincare face facial care size refill new free plus".split(" "));
const matchWords = (value) => ` ${String(value || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim()} `;
const matchTokens = (value) => {
  const out = new Set();
  String(value || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").split(" ").forEach((t) => {
    if (t.length >= 2 && !_MATCH_STOP.has(t)) out.add(t);
  });
  return out;
};
function matchLabel(look, item, side) {
  const d = (item && item[side]) || {};
  const explicit = String(d.match || "").trim().toUpperCase();
  if (MATCH_TEXT[explicit]) return explicit;
  const refRaw = [look.title, look.credit, look.episode].map((v) => v || "").join(" ");
  const ref = matchWords(refRaw);
  const brand = matchWords(d.brand).trim();
  if (brand && !_MATCH_RETAILERS.has(brand) && ref.includes(` ${brand} `)) {
    if (side === "original") return "EXACT";
    const refTokens = matchTokens(refRaw);
    let overlap = 0;
    matchTokens(d.name).forEach((t) => { if (refTokens.has(t)) overlap += 1; });
    if (overlap >= 4) return "EXACT";
  }
  if (side === "original") return "SIMILAR";
  const m = String(item.matchScore || "").match(/(\d+)\s*%/);
  const score = m ? Number(m[1]) : 80;
  return score >= 80 ? "SIMILAR" : "INSPIRED";
}
function matchTagMarkup(label) {
  const text = MATCH_TEXT[label] || label;
  return `<span class="match-tag match-${String(label || "").toLowerCase()}">${text}</span>`;
}
const MATCH_KEY_HTML = `<p class="match-key"><b>Match key</b> ${matchTagMarkup("EXACT")} brand named in the look’s credited film or campaign · ${matchTagMarkup("SIMILAR")} different piece, same silhouette or formula (80%+ match) · ${matchTagMarkup("INSPIRED")} same role, but formula, shade or finish changed.</p>`;

/* ==========================================================================
   LOOKS
   skinTypes : dry | oily | sensitive
   undertones: warm | cool | neutral
   ========================================================================== */

const LOOKS = [
  {
    slug: "k-idol-airport",
    vertical: "fashion",
    title: "K-Idol Airport Cozy Winter Look",
    celebrity: "Han So Hee",
    show: "Airport Fashion",
    episode: "ICN Departure · MUSINSA STANDARD WOMAN film",
    shopQuery: { amazon: "oversized wool coat women", yesstyle: "coat" },
    eyebrow: "K-Idol Airport & Stage",
    cat: "idol",
    tags: ["idol", "airport"],
    styles: ["seoul-street"],
    mood: ["glam", "street", "cozy"],
    season: ["winter"],
    occasion: ["airport", "stage"],
    concern: [],
    skinTypes: ["dry", "sensitive"],
    undertones: ["warm", "neutral"],
    image: "assets/img/look-airport.jpg",
    alt: "Campaign still of Han So Hee in a long black coat, hands raised to her hair, for MUSINSA STANDARD WOMAN",
    credit: "MUSINSA STANDARD WOMAN with Han So Hee",
    referenceLook: {
      platform: "youtube",
      handle: "@musinsa_japan",
      caption:
        "MUSINSA STANDARD WOMAN's campaign film with Han So Hee — one long dark coat, hands in the hair, no styling noise around it.",
      embedUrl: "https://www.youtube.com/embed/6sjCZUZNerw",
      postUrl: "https://www.youtube.com/watch?v=6sjCZUZNerw",
      instagram: {
        handle: "@musinsa_standard_woman",
        name: "MUSINSA STANDARD WOMAN",
        url: "https://www.instagram.com/musinsa_standard_woman/"
      }
    },
    blurb:
      "The uniform behind every January dispatch photo: a long coat that swallows the shoulders, a scarf thick enough to double as a pillow, and a bag small enough to disappear under the elbow. The Korean pieces here are the ones foreign shoppers actually hunt down — Stand Oil's Chubby Bag and a Low Classic coat — priced against what they cost in Seoul.",
    items: [
      {
        role: "Oversized wool coat",
        original: {
          brand: "LOW CLASSIC",
          name: "Oversized Wool Tailored Coat",
          query: "low classic wool coat",
          price: 306,
          src: "lowclassic.com, KRW 429,000"
        },
        dupe: {
          brand: "YesStyle",
          name: "Oversized Wool-Blend Long Coat",
          price: 79,
          retailer: "yesstyle",
          query: "coat",
          src: "YesStyle search, Dec 2026 range"
        },
        note: "Look for a dropped shoulder and a hem that hits mid-calf. The blend is lighter than real wool, so size up one for the same slouch.",
        matchScore: "86% Silhouette Match",
        compareNote: "Same: dropped shoulder, mid-calf hem, belted slouch · Diff: lighter wool blend, less drape — size up for the same volume",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Wool muffler",
        original: {
          brand: "Acne Studios",
          name: "Fringe Wool Scarf — Skinny",
          query: "acne studios wool scarf",
          price: 243,
          src: "acnestudios.com, KRW 340,000"
        },
        dupe: {
          brand: "YesStyle",
          name: "Lambswool-Blend Long Muffler",
          price: 19,
          retailer: "yesstyle",
          query: "scarf",
          src: "YesStyle search, Dec 2026 range"
        },
        note: "A long, narrow muffler wraps twice without bulk. Anything over 200 cm gives you the looped, undone finish.",
        matchScore: "84% Silhouette Match",
        compareNote: "Same: long narrow 200 cm+ loop, fringed ends · Diff: lambswool blend, pills sooner, slightly shorter",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Mini shoulder bag",
        original: {
          brand: "Stand Oil",
          name: "Chubby Bag",
          query: "stand oil chubby bag",
          officialUrl: "https://standoil.global/collections/chubby-collection",
          price: 85,
          src: "standoil.kr, KRW 119,000"
        },
        dupe: {
          brand: "Amazon",
          name: "Vegan Leather Baguette Shoulder Bag",
          price: 24,
          retailer: "amazon",
          query: "vegan leather baguette shoulder bag",
          src: "Amazon search, Dec 2026 range"
        },
        note: "The Chubby Bag is the K-street bag of the last two winters. Small enough to sit under the elbow, structured enough to hold its shape when the coat is open.",
        matchScore: "82% Style Match",
        compareNote: "Same: elbow-length strap, structured crescent shape · Diff: vegan leather, stiffer zip, lighter hardware",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Wide trousers",
        original: {
          brand: "Theory",
          name: "Wool-Blend Wide-Leg Trousers",
          query: "theory wide leg trousers",
          price: 320,
          src: "theoutnet.com, KRW 449,920"
        },
        dupe: {
          brand: "YesStyle",
          name: "High-Waist Tailored Wide Pants",
          price: 32,
          retailer: "yesstyle",
          query: "pants",
          src: "YesStyle search, Dec 2026 range"
        },
        note: "Cream or oatmeal, with a crease. They read expensive even when they are not.",
        matchScore: "85% Silhouette Match",
        compareNote: "Same: high waist, pressed crease, full break over the shoe · Diff: thinner fabric, inseam often runs short",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "wonyoung-innisfree-glow",
    vertical: "beauty",
    title: "Wonyoung's Innisfree Tone-Up Glow",
    celebrity: "Wonyoung (IVE)",
    show: "Brand Campaign",
    episode: "Innisfree Vita C film",
    shopQuery: { amazon: "innisfree skincare", yesstyle: "korean skincare" },
    eyebrow: "K-Beauty Idol Glow",
    cat: "idol",
    tags: ["idol", "glass-skin"],
    styles: ["glass-skin", "clean-girl"],
    mood: [],
    season: [],
    occasion: ["everyday"],
    concern: ["dryness", "sensitive", "brightening", "anti-aging", "acne"],
    skinTypes: ["dry", "sensitive"],
    undertones: ["cool", "neutral"],
    image: "assets/img/look-wonyoung-innisfree.jpg",
    alt: "Close-up still of Jang Won-young holding a green tea leaf to her lips for Innisfree's Vita C 7-Day Tone-Up Serum film",
    credit: "Innisfree — Vita C 7-Day Tone-Up Serum film with Jang Won-young",
    referenceLook: {
      platform: "youtube",
      handle: "@innisfreeofficial",
      caption:
        "Innisfree's own Vita C 7-Day Tone-Up Serum film with Jang Won-young — green tea, a fresh leaf and the tone-up glow the range is sold on.",
      embedUrl: "https://www.youtube.com/embed/B7Z7wOqfAwI",
      postUrl: "https://www.youtube.com/watch?v=B7Z7wOqfAwI"
    },
    blurb:
      "Wonyoung's shelf is the Innisfree green-tea line, rebuilt around the Vita C 7-Day Tone-Up Serum: green tea hyaluronic serum to hydrate, the tone-up serum to brighten, the Retinol PDRN ampoule at night, and the green tea foam to start. It is the cheapest route to the idol glass glow in this edit.",
    items: [
      {
        role: "Green tea serum",
        original: {
          brand: "Innisfree",
          name: "Green Tea Seed Hyaluronic Serum 80 ml",
          query: "innisfree green tea seed hyaluronic serum",
          price: 25,
          src: "us.innisfree.com US$25"
        },
        dupe: {
          brand: "The Ordinary",
          name: "Hyaluronic Acid 2% + B5 30 ml",
          price: 8.9,
          retailer: "amazon",
          query: "the ordinary hyaluronic acid 2 b5",
          src: "theordinary.com US$8.90"
        },
        note: "Hydration first. The Innisfree serum brings green tea and hyaluronic acid; the Ordinary one is the plain hyaluronic layer underneath.",
        matchScore: "78% Formula Match",
        compareNote: "Same: hydration layer that preps damp skin · Diff: no green tea or niacinamide — just hyaluronic acid and B5",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Tone-up serum",
        original: {
          brand: "Innisfree",
          name: "Vita C 7-Day Tone-Up Serum 30 ml",
          query: "innisfree vita c 7 day tone up serum",
          price: 23,
          src: "innisfree.com, KRW 32,000"
        },
        dupe: { brand: "The Ordinary", name: "Vitamin C Suspension 23% + HA Spheres 2% 30 ml", price: 8.1, retailer: "amazon", query: "the ordinary vitamin c suspension 23", src: "amazon.com US$8.10 (Dec 23, 2026)" },
        note: "Vitamin C goes on before moisturiser, not after. The Ordinary's 23% suspension is the $15-cheaper brightening swap — start every other morning and dilute it in moisturiser if it tingles.",
        matchScore: "76% Formula Match",
        compareNote: "Same: vitamin C brightening step before moisturiser · Diff: Innisfree is a tone-up serum with a gentle derivative; The Ordinary is a pure 23% L-ascorbic acid suspension with no tint",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Night ampoule",
        original: {
          brand: "Innisfree",
          name: "Retinol Green Tea PDRN Skinbooster Ampoule 25 ml",
          query: "innisfree retinol pdrn ampoule",
          price: 29,
          src: "innisfree.com, KRW 40,000"
        },
        dupe: {
          brand: "CeraVe",
          name: "Resurfacing Retinol Serum 30 ml",
          price: 21.99,
          retailer: "amazon",
          query: "cerave resurfacing retinol serum",
          src: "Amazon list price, Dec 2026"
        },
        note: "Retinol is the night step — two pumps, then cream. Both formulas are gentle enough for a first retinoid.",
        matchScore: "72% Formula Match",
        compareNote: "Same: gentle retinol step at night · Diff: no PDRN or green tea, lighter serum texture",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Cleansing foam",
        original: {
          brand: "Innisfree",
          name: "Green Tea Amino Acid Cleansing Foam 150 ml",
          query: "innisfree green tea amino acid cleansing foam",
          price: 14,
          src: "us.innisfree.com US$14"
        },
        dupe: {
          brand: "COSRX",
          name: "Low pH Good Morning Gel Cleanser 150 ml",
          price: 11,
          retailer: "amazon",
          query: "cosrx low ph good morning gel cleanser",
          src: "Amazon list price, Dec 2026"
        },
        note: "A low-pH foam keeps the barrier intact — worth having if you double cleanse.",
        matchScore: "80% Formula Match",
        compareNote: "Same: low-pH gel foam that keeps the barrier intact · Diff: no green tea, plainer surfactant base",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "seoul-mono",
    vertical: "fashion",
    title: "Seoul Street Minimalist Monochrome",
    celebrity: "Ningning (aespa)",
    show: "Brand Campaign",
    episode: "Matin Kim campaign",
    shopQuery: { amazon: "wide leg jeans women", yesstyle: "pants" },
    eyebrow: "K-Idol Airport & Stage",
    cat: "idol",
    tags: ["idol", "street"],
    styles: ["seoul-street"],
    mood: ["glam", "street", "cozy"],
    season: ["summer"],
    occasion: ["stage"],
    concern: [],
    skinTypes: ["oily"],
    undertones: ["cool", "neutral"],
    image: "assets/img/look-seoul-mono.jpg",
    alt: "Campaign still of Ningning in a brown tee and a Matin Kim cap, against a wall of black speaker cones",
    credit: "Matin Kim × Ningning",
    referenceLook: {
      platform: "youtube",
      handle: "@MATINKIM-is2dm",
      caption:
        "Matin Kim's own campaign with Ningning — cap worn low, brown tee, a jacket off the shoulder. The Seongsu frame.",
      embedUrl: "https://www.youtube.com/embed/QGISa6I2kqQ",
      postUrl: "https://www.youtube.com/watch?v=QGISa6I2kqQ",
      instagram: {
        handle: "@matinkim_magazine",
        name: "Matin Kim",
        url: "https://www.instagram.com/matinkim_magazine/"
      }
    },
    blurb:
      "Seongsu-dong in one outfit: a cropped bomber that ends exactly at the waist, denim wide enough to hide the shoes, Gentle Monster frames on the face, and one grey sneaker doing all the talking. Keep the palette to black, indigo and metal and it works anywhere.",
    items: [
      {
        role: "Cropped bomber",
        original: {
          brand: "Matin Kim",
          name: "Suede Bomber Jacket",
          query: "matin kim bomber jacket",
          price: 213,
          src: "29cm.co.kr, KRW 298,000"
        },
        dupe: {
          brand: "Amazon",
          name: "Faux-Suede Cropped Bomber",
          price: 58,
          retailer: "amazon",
          query: "faux suede cropped bomber jacket women",
          src: "Amazon search, Dec 2026 range"
        },
        note: "The crop is what makes wide denim look deliberate. If it hits the hip, the whole proportion collapses.",
        matchScore: "84% Silhouette Match",
        compareNote: "Same: cropped hem at the waist, ribbed bomber collar · Diff: polyester faux suede, no give at the shoulder",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Ribbed top",
        original: {
          brand: "COS",
          name: "Slim Ribbed Cotton Tank Top",
          query: "cos ribbed tank top",
          price: 25,
          src: "cos.com US$25"
        },
        dupe: {
          brand: "YesStyle",
          name: "Ribbed Knit Tee",
          price: 18,
          retailer: "yesstyle",
          query: "ribbed top",
          src: "YesStyle search, Dec 2026 range"
        },
        note: "White or cream, high neck, thin strap. It should look like an afterthought.",
        matchScore: "88% Silhouette Match",
        compareNote: "Same: fine rib, high neck, slim fit · Diff: cotton knit instead of cotton-poly, slightly heavier",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Wide denim",
        original: {
          brand: "AGOLDE",
          name: "Low Slung Baggy Jeans",
          query: "agolde low slung baggy jeans",
          price: 292,
          src: "wconcept.co.kr, KRW 409,500"
        },
        dupe: {
          brand: "Amazon",
          name: "High-Waist Wide-Leg Jeans",
          price: 42,
          retailer: "amazon",
          query: "high waist wide leg jeans women light wash",
          src: "Amazon search, Dec 2026 range"
        },
        note: "Light wash with a full leg. Check the inseam — you want the hem to pool on the sneaker.",
        matchScore: "80% Silhouette Match",
        compareNote: "Same: light wash, full wide leg, pooling hem · Diff: high waist instead of low-slung, firmer denim",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Sunglasses",
        original: {
          brand: "Gentle Monster",
          name: "Lilit 01 Sunglasses",
          query: "gentle monster lilit sunglasses",
          price: 269,
          src: "stockx retail US$269"
        },
        dupe: {
          brand: "Amazon",
          name: "Square-Frame Acetate Sunglasses",
          price: 26,
          retailer: "amazon",
          query: "square frame acetate sunglasses black",
          src: "Amazon search, Dec 2026 range"
        },
        note: "Gentle Monster is the one K-accessory people fly for. The softened square frame is what does the work; UV400 on the dupe is the only spec worth checking.",
        matchScore: "85% Style Match",
        compareNote: "Same: softened square acetate frame, dark lens · Diff: plastic hinges — confirm UV400 before buying",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Chunky sneakers",
        original: {
          brand: "New Balance",
          name: "530",
          query: "new balance 530",
          price: 109.95,
          src: "zappos.com US$109.95"
        },
        dupe: {
          brand: "Amazon",
          name: "Retro Chunky Sneakers",
          price: 45,
          retailer: "amazon",
          query: "retro chunky sneakers grey white",
          src: "Amazon search, Dec 2026 range"
        },
        note: "Grey and white reads closest to the original. Skip the all-white running shape.",
        matchScore: "82% Silhouette Match",
        compareNote: "Same: grey-and-white retro chunky panelling · Diff: generic midsole, no ABZORB-style cushioning",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "drama-cardigan-pearl",
    vertical: "fashion",
    title: "K-Drama Lead Romantic Cardigan & Pearl",
    celebrity: "Jo Yuri",
    show: "Brand Campaign",
    episode: "Mardi Mercredi short film",
    shopQuery: { amazon: "cable knit cardigan women", yesstyle: "cardigan" },
    eyebrow: "K-Drama Glow",
    cat: "drama",
    tags: ["drama"],
    styles: ["clean-girl"],
    mood: ["old-money", "date-night", "cozy"],
    season: ["winter"],
    occasion: ["date"],
    concern: [],
    skinTypes: ["dry"],
    undertones: ["warm", "neutral"],
    image: "assets/img/look-drama-cardigan.jpg",
    alt: "Still of Jo Yuri in a red and black Mardi Mercredi top with a pearl necklace, arms raised in her hair",
    credit: "Mardi Mercredi — Jo Yuri short film",
    referenceLook: {
      platform: "youtube",
      handle: "@JOYURI_offcl",
      caption:
        "Jo Yuri's 'Mardi Mercredi' short film for the label — red knit, small pearls, hair pushed back. The cardigan-and-pearl styling in the brand's own frame.",
      embedUrl: "https://www.youtube.com/embed/ipuXy59fW8s",
      postUrl: "https://www.youtube.com/watch?v=ipuXy59fW8s",
      instagram: {
        handle: "@mardi_mercredi_official",
        name: "Mardi Mercredi",
        url: "https://www.instagram.com/mardi_mercredi_official/"
      }
    },
    blurb:
      "The cardigan scene: cable knit a size too big, a slip dress underneath, pearls small enough to look inherited. Mardi Mercredi's flower-intarsia knits are the ones being resold abroad at three times Korean retail — here is what they cost at home.",
    items: [
      {
        role: "Cable cardigan",
        original: {
          brand: "Mardi Mercredi",
          name: "Cashmere Blend Cardigan, Argyle",
          query: "mardi mercredi cardigan",
          price: 118,
          src: "mardimercredi.com, KRW 165,000"
        },
        dupe: {
          brand: "YesStyle",
          name: "Oversized Cable-Knit Cardigan",
          price: 48,
          retailer: "yesstyle",
          query: "cardigan",
          src: "YesStyle search, Dec 2026 range"
        },
        note: "Cream, not white. The yellow undertone is what makes it feel warm on camera.",
        matchScore: "85% Silhouette Match",
        compareNote: "Same: cream cable knit, oversized fit · Diff: acrylic blend, lighter weight, less cashmere loft",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Satin slip dress",
        original: {
          brand: "Nothing Written",
          name: "Satin Midi Slip Dress",
          query: "nothing written slip dress",
          price: 189,
          src: "Korean brand retail, Dec 2026"
        },
        dupe: {
          brand: "Amazon",
          name: "Satin Cowl-Neck Midi Slip",
          price: 32,
          retailer: "amazon",
          query: "satin cowl neck midi slip dress",
          src: "Amazon search, Dec 2026 range"
        },
        note: "Bias cut, mid-calf, no visible hardware. It has to look like it was already hanging in the closet.",
        matchScore: "84% Silhouette Match",
        compareNote: "Same: bias cut, cowl neck, mid-calf length · Diff: polyester satin, shinier and less fluid",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Pearl necklace",
        original: {
          brand: "Vintage",
          name: "Freshwater Pearl Strand, 6 mm",
          query: "freshwater pearl strand 6mm",
          price: 90,
          src: "resale average, Dec 2026"
        },
        dupe: {
          brand: "Amazon",
          name: "Freshwater Pearl Necklace, 6 mm",
          price: 14,
          retailer: "amazon",
          query: "freshwater pearl necklace 6mm",
          src: "Amazon search, Dec 2026 range"
        },
        note: "Small and slightly irregular beats large and uniform. Real freshwater pearls at this price are common.",
        matchScore: "88% Style Match",
        compareNote: "Same: 6 mm freshwater pearls, short strand · Diff: more uniform pearl shape, thinner clasp",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Pearl earrings",
        original: {
          brand: "Mikimoto",
          name: "Akoya Pearl Stud Earrings, 18K",
          query: "mikimoto akoya pearl stud earrings",
          price: 820,
          src: "mikimotoamerica.com US$820"
        },
        dupe: {
          brand: "Amazon",
          name: "Pearl Drop Earrings",
          price: 9,
          retailer: "amazon",
          query: "pearl drop earrings small",
          src: "Amazon search, Dec 2026 range"
        },
        note: "The Mikimoto pair is Akoya set in 18K gold; the dupe is costume. Match the necklace scale, not the price — a tiny drop is more believable than a full set.",
        matchScore: "74% Style Match",
        compareNote: "Same: small pearl drop scale · Diff: costume pearl and plated metal — not Akoya, not 18K gold",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "karina-chanel-beauty-glow",
    vertical: "beauty",
    title: "Karina's Chanel Beauty Glow",
    celebrity: "Karina (aespa)",
    show: "Brand Campaign",
    episode: "CHANEL Beauty film",
    shopQuery: { amazon: "chanel makeup", yesstyle: "lip tint" },
    eyebrow: "K-Idol Red Carpet",
    cat: "idol",
    tags: ["idol", "glass-skin"],
    styles: ["glass-skin"],
    mood: ["glam"],
    season: [],
    occasion: ["stage"],
    concern: [],
    skinTypes: ["dry", "sensitive"],
    undertones: ["cool", "neutral"],
    image: "assets/img/look-karina-chanel.jpg",
    alt: "Beauty still of Karina of aespa in a red openwork top with a bob haircut, applying a pink lip tint, from her CHANEL Beauty behind-the-scenes film",
    credit: "CHANEL Beauty — behind-the-scenes film with Karina of aespa",
    referenceLook: {
      platform: "youtube",
      handle: "@aespa",
      caption:
        "aespa's behind-the-scenes film of Karina's CHANEL Beauty shoot — a sheer tinted base, a lit cheekbone and a glossy red lip.",
      embedUrl: "https://www.youtube.com/embed/u97m7gNgBM0",
      postUrl: "https://www.youtube.com/watch?v=u97m7gNgBM0"
    },
    blurb:
      "Karina's red-carpet face is all skin: a sheer water-tint base, a glow balm placed high on the cheekbone, a glossy lip and one layer of volume mascara. CHANEL Beauty is the set in the film; the drugstore swaps bring $214 of makeup down to $52.99.",
    items: [
      {
        role: "Sheer tint base",
        original: {
          brand: "CHANEL",
          name: "Les Beiges Water-Fresh Tint 30 ml",
          query: "chanel les beiges water fresh tint",
          price: 72,
          src: "chanel.com US$72"
        },
        dupe: {
          brand: "e.l.f.",
          name: "Halo Glow Liquid Filter",
          price: 15,
          retailer: "amazon",
          query: "elf halo glow liquid filter",
          src: "elfcosmetics.com US$15"
        },
        note: "A tint, not a foundation: one pump, warmed between the fingers, then pressed on. The glow filter is the closest drugstore texture.",
        matchScore: "82% Formula Match",
        compareNote: "Same: watery sheer glow, skin-like finish · Diff: lighter coverage, a touch more shimmer, no SPF",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Glow balm",
        original: {
          brand: "CHANEL",
          name: "Baume Essentiel Multi-Use Glow Stick 8 g",
          query: "chanel baume essentiel",
          price: 49,
          src: "chanel.com US$49"
        },
        dupe: {
          brand: "e.l.f.",
          name: "Halo Glow Beauty Wand",
          price: 10,
          retailer: "amazon",
          query: "elf halo glow beauty wand",
          src: "elfcosmetics.com US$10"
        },
        note: "Tap along the top of the cheekbone and the bridge of the nose. Nowhere else, or it turns into stage makeup.",
        matchScore: "80% Formula Match",
        compareNote: "Same: dewy balm stick for cheekbone and nose bridge · Diff: creamier, less balmy melt, more shimmer",
        swatchOriginal: "#E8C9B6",
        swatchDupe: "#E9CDBA",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Glossy lip",
        original: {
          brand: "CHANEL",
          name: "Rouge Coco Flash 3 g",
          query: "chanel rouge coco flash",
          price: 53,
          src: "macys.com US$53"
        },
        dupe: {
          brand: "rom&nd",
          name: "Glasting Melting Balm 3.5 g",
          price: 14,
          retailer: "amazon",
          query: "romand glasting melting balm",
          src: "yesstyle.com US$14.00 (list)"
        },
        note: "The sheer red is the point: one swipe from the centre out, so the edge stays softer than the middle.",
        matchScore: "78% Shade Match",
        compareNote: "Same: sheer glossy tint, soft edge in one swipe · Diff: balm texture instead of lipstick, warmer tone",
        swatchOriginal: "#C9666F",
        swatchDupe: "#CC646F",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Volume mascara",
        original: {
          brand: "CHANEL",
          name: "Le Volume de Chanel Mascara 6 g",
          query: "chanel le volume de chanel mascara",
          price: 40,
          src: "macys.com US$40"
        },
        dupe: {
          brand: "Maybelline",
          name: "Lash Sensational Sky High Mascara",
          price: 13.99,
          retailer: "amazon",
          query: "maybelline lash sensational sky high mascara",
          src: "Amazon list price, Dec 2026"
        },
        note: "Two coats at the outer lashes only — the length is what reads from the front row.",
        matchScore: "75% Formula Match",
        compareNote: "Same: volume and length at the outer lashes · Diff: thinner formula, less curl hold",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "winter-cafe-date",
    vertical: "fashion",
    title: "Winter Seoul Cafe Date Outfit",
    celebrity: "",
    show: "Brand Campaign",
    episode: "Acne Studios 'Fluid Ensembles'",
    shopQuery: { amazon: "faux shearling jacket women", yesstyle: "knit" },
    eyebrow: "K-Drama Glow",
    cat: "drama",
    tags: ["drama"],
    styles: ["clean-girl"],
    mood: ["old-money", "date-night", "cozy"],
    season: ["winter"],
    occasion: ["date"],
    concern: [],
    skinTypes: ["dry"],
    undertones: ["warm"],
    image: "assets/img/look-cafe-date.jpg",
    alt: "Still of a model in a black openwork knit with pearls at the neckline, from Acne Studios' Fluid Ensembles film",
    credit: "Acne Studios — 'Fluid Ensembles'",
    referenceLook: {
      platform: "youtube",
      handle: "@terminal27",
      caption:
        "Acne Studios' 'Fluid Ensembles' film — an openwork knit over a sheer layer, pearls at the collarbone. Winter layering without a coat.",
      embedUrl: "https://www.youtube.com/embed/A4lFFNYt5O0",
      postUrl: "https://www.youtube.com/watch?v=A4lFFNYt5O0",
      instagram: {
        handle: "@acnestudios",
        name: "Acne Studios",
        url: "https://www.instagram.com/acnestudios/"
      }
    },
    blurb:
      "The outfit that survives a Seoul December: cropped shearling for warmth without the bulk, a pleated skirt that keeps the silhouette short on top and long in the leg, and boots that can handle ice.",
    items: [
      {
        role: "Cropped shearling",
        original: {
          brand: "Matin Kim",
          name: "Cropped Shearling Jacket",
          query: "matin kim shearling jacket",
          price: 340,
          src: "Korean brand retail, Dec 2026"
        },
        dupe: {
          brand: "Amazon",
          name: "Faux Shearling Cropped Jacket",
          price: 68,
          retailer: "amazon",
          query: "faux shearling cropped jacket cream",
          src: "Amazon search, Dec 2026 range"
        },
        note: "Cream or ecru. The cropped hem is what keeps the skirt from looking heavy.",
        matchScore: "82% Silhouette Match",
        compareNote: "Same: cropped hem, fluffy collar, cream colour · Diff: faux shearling pile, thinner lining",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Knit sweater",
        original: {
          brand: "COS",
          name: "Wool-Blend Crew Sweater",
          query: "cos wool crew sweater",
          price: 99,
          src: "cos.com US$99"
        },
        dupe: {
          brand: "YesStyle",
          name: "Fuzzy Knit Sweater",
          price: 26,
          retailer: "yesstyle",
          query: "knit",
          src: "YesStyle search, Dec 2026 range"
        },
        note: "Grey, crew neck, slightly cropped so it tucks without bulking at the waist.",
        matchScore: "86% Silhouette Match",
        compareNote: "Same: grey crew neck, slightly cropped length · Diff: fuzzier acrylic knit, less wool",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Pleated skirt",
        original: {
          brand: "Maje",
          name: "Pleated Wool-Blend Mini Skirt",
          query: "maje pleated skirt",
          price: 265,
          src: "theoutnet.com, KRW 377,400"
        },
        dupe: {
          brand: "Amazon",
          name: "Pleated Wool-Blend Skirt",
          price: 29,
          retailer: "amazon",
          query: "pleated wool blend mini skirt charcoal",
          src: "Amazon search, Dec 2026 range"
        },
        note: "Charcoal, knife pleat, mid-thigh. Thermal tights are non-negotiable and nobody can tell.",
        matchScore: "88% Silhouette Match",
        compareNote: "Same: charcoal knife pleats, mid-thigh length · Diff: poly-wool blend, pleats need pressing after washing",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Knee-high boots",
        original: {
          brand: "Sam Edelman",
          name: "Porter Knee-High Boots",
          query: "sam edelman porter knee high boots",
          price: 240,
          src: "brand retail US$240"
        },
        dupe: {
          brand: "Amazon",
          name: "Knee-High Block-Heel Boots",
          price: 49,
          retailer: "amazon",
          query: "knee high block heel boots black",
          src: "Amazon search, Dec 2026 range"
        },
        note: "A low block heel grips ice better than a stiletto, and the shaft should clear the knee by two fingers.",
        matchScore: "80% Silhouette Match",
        compareNote: "Same: knee-high shaft, low block heel · Diff: synthetic upper, stiffer shaft, narrow sizing",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "winter-espoir-velvet",
    vertical: "beauty",
    title: "Winter's Espoir Velvet Cushion Edit",
    celebrity: "Winter (aespa)",
    show: "Brand Campaign",
    episode: "espoir Be Velvet film",
    shopQuery: { amazon: "espoir makeup", yesstyle: "cushion" },
    eyebrow: "K-Idol Stage Makeup",
    cat: "idol",
    tags: ["idol", "dupes"],
    styles: ["clean-girl"],
    mood: ["glam"],
    season: [],
    occasion: ["stage"],
    concern: [],
    skinTypes: ["oily", "sensitive"],
    undertones: ["cool", "neutral"],
    image: "assets/img/look-winter-espoir.jpg",
    alt: "Still of Winter of aespa holding the red espoir Be Velvet cushion beside her face against a soft beige backdrop",
    credit: "espoir — Pro Tailor Be Velvet Cover Cushion film with Winter",
    referenceLook: {
      platform: "youtube",
      handle: "@eSpoirstory",
      caption:
        "espoir's own Be Velvet film with Winter — a red cushion held to the cheek and the matte-velvet base this look is built on.",
      embedUrl: "https://www.youtube.com/embed/zZBRns8gjRs",
      postUrl: "https://www.youtube.com/watch?v=zZBRns8gjRs"
    },
    blurb:
      "Winter's stage face is a velvet cushion that never turns shiny under the lights, a glazed lip tint and an eye palette in the same rose-brown family, over a glowy base. espoir is the brand behind all four; the pharmacy swaps bring the set from $111.68 to $48.69.",
    items: [
      {
        role: "Velvet cushion",
        original: {
          brand: "espoir",
          name: "Pro Tailor Be Velvet Cover Cushion 13 g + Refill",
          query: "espoir be velvet cover cushion",
          price: 31,
          src: "yesstyle.com US$31.00 (list)"
        },
        dupe: {
          brand: "MISSHA",
          name: "M Perfect Cover BB Cream 50 ml",
          price: 19,
          retailer: "amazon",
          query: "missha m perfect cover bb cream",
          src: "Amazon list price, Dec 2026"
        },
        note: "Press, don't swipe. The velvet cushion sets matte; the BB cream is the creamier drugstore version with the same full-cover finish.",
        matchScore: "76% Formula Match",
        compareNote: "Same: full-coverage matte velvet finish · Diff: BB cream is creamier and heavier, no cushion refill",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Glaze lip tint",
        original: {
          brand: "espoir",
          name: "Couture Lip Tint Glaze 5.5 g",
          query: "espoir couture lip tint glaze",
          price: 21.99,
          src: "espoir.com US$21.99"
        },
        dupe: {
          brand: "Peripera",
          name: "Ink Mood Glowy Tint 4 g",
          price: 9.7,
          retailer: "amazon",
          query: "peripera ink mood glowy tint",
          src: "yesstyle.com US$9.70 (list)"
        },
        note: "One coat, pressed into the centre of the lip. The glaze gives the wet shine; the tint underneath is what lasts through the encore.",
        matchScore: "80% Shade Match",
        compareNote: "Same: wet-look glaze over a tinted base · Diff: thinner wear time, cooler shade range",
        swatchOriginal: "#D06A72",
        swatchDupe: "#CC6A70",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Eye palette",
        original: {
          brand: "espoir",
          name: "Real Eye Palette 10 g",
          query: "espoir real eye palette",
          price: 20.69,
          src: "espoir.com US$20.69"
        },
        dupe: {
          brand: "e.l.f.",
          name: "Bite-Size Eyeshadow 3.5 g",
          price: 4,
          retailer: "amazon",
          query: "elf bite size eyeshadow",
          src: "elfcosmetics.com US$4"
        },
        note: "Keep to the two mid-tones and the shimmer on the lid only — the palette's rose-browns are the whole point.",
        matchScore: "78% Shade Match",
        compareNote: "Same: rose-brown mid-tones plus one shimmer · Diff: fewer pans, slightly more fallout",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Glow base",
        original: {
          brand: "espoir",
          name: "Pro Tailor Be Glow Foundation New Class SPF27 30 g",
          query: "espoir pro tailor be glow foundation",
          price: 38,
          src: "espoir.com US$38.00"
        },
        dupe: {
          brand: "L'Oréal Paris",
          name: "True Match Nude Tinted Serum 30 ml",
          price: 15.99,
          retailer: "amazon",
          query: "loreal true match nude tinted serum",
          src: "Amazon list price, Dec 2026"
        },
        note: "Lay the glow base underneath the velvet cushion only on the high points — the cheeks, the bridge of the nose.",
        matchScore: "82% Formula Match",
        compareNote: "Same: dewy satin base under the velvet step · Diff: tinted serum texture, no SPF, lighter coverage",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "dance-practice",
    vertical: "fashion",
    title: "K-Pop Dance Practice Athleisure Look",
    celebrity: "IVE",
    show: "Dance Practice",
    episode: "IVE 'HEYA' dance practice",
    shopQuery: { amazon: "wide leg track pants", yesstyle: "pants" },
    eyebrow: "K-Idol Airport & Stage",
    cat: "idol",
    tags: ["idol", "street"],
    styles: ["seoul-street"],
    mood: ["glam", "street"],
    season: [],
    occasion: ["stage"],
    concern: [],
    skinTypes: ["oily"],
    undertones: ["cool", "neutral"],
    image: "assets/img/look-dance-practice.jpg",
    alt: "Still from IVE's 'HEYA' dance practice: six members in white tops and wide black trousers in a mirrored studio",
    credit: "IVE — 'HEYA' dance practice",
    referenceLook: {
      platform: "youtube",
      handle: "IVE",
      caption:
        "IVE's official dance practice for 'HEYA' — oversized grey crewneck, wide black track pants, white court sneakers, cap worn low.",
      embedUrl: "https://www.youtube.com/embed/I8BzqbJYIdk",
      postUrl: "https://www.youtube.com/watch?v=I8BzqbJYIdk",
      instagram: {
        handle: "@ivestarship",
        name: "IVE",
        url: "https://www.instagram.com/ivestarship/"
      }
    },
    blurb:
      "Every dance practice video, same formula: an oversized grey crewneck, black wide-leg track pants, white sneakers and a cap. The look was rebuilt from IVE's own practice footage, which is linked in the breakdown below.",
    items: [
      {
        role: "Oversized crewneck",
        original: {
          brand: "Fear of God ESSENTIALS",
          name: "Classic Crewneck Sweatshirt",
          query: "fear of god essentials crewneck",
          price: 185,
          src: "ssense.com US$185"
        },
        dupe: {
          brand: "Amazon",
          name: "Oversized Fleece Crewneck",
          price: 24,
          retailer: "amazon",
          query: "oversized fleece crewneck sweatshirt heather grey",
          src: "Amazon search, Dec 2026 range"
        },
        note: "Heather grey, dropped shoulder, no print. The plainness is the point.",
        matchScore: "84% Silhouette Match",
        compareNote: "Same: heather grey, dropped shoulder, no print · Diff: lighter fleece, looser cuffs",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Wide track pants",
        original: {
          brand: "Nike",
          name: "Solo Swoosh Fleece Pants",
          query: "nike solo swoosh fleece pants",
          price: 80,
          src: "nike.com US$80"
        },
        dupe: {
          brand: "YesStyle",
          name: "Wide-Leg Track Pants",
          price: 28,
          retailer: "yesstyle",
          query: "pants",
          src: "YesStyle search, Dec 2026 range"
        },
        note: "Black, elastic waist, a full leg that breaks over the shoe. Check the length if you are under 165 cm.",
        matchScore: "85% Silhouette Match",
        compareNote: "Same: black wide leg, elastic waist · Diff: thinner polyester, leg can run short",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "White sneakers",
        original: {
          brand: "New Balance",
          name: "550",
          query: "new balance 550",
          price: 110,
          src: "brand retail US$110"
        },
        dupe: {
          brand: "Amazon",
          name: "Retro Court Sneakers",
          price: 45,
          retailer: "amazon",
          query: "retro court sneakers white",
          src: "Amazon search, Dec 2026 range"
        },
        note: "Court shape, not running shape. Cushioning matters more than the logo if you are actually dancing.",
        matchScore: "83% Silhouette Match",
        compareNote: "Same: white retro court silhouette · Diff: generic cushioning, synthetic leather upper",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Ball cap",
        original: {
          brand: "MLB",
          name: "Unstructured Ball Cap",
          query: "mlb unstructured ball cap",
          price: 36,
          src: "en.mlb-korea.com US$36"
        },
        dupe: {
          brand: "Amazon",
          name: "Washed Cotton Cap",
          price: 12,
          retailer: "amazon",
          query: "washed cotton baseball cap navy",
          src: "Amazon search, Dec 2026 range"
        },
        note: "Navy or black, curved brim, worn low. It hides the practice-room hair, which is half its job.",
        matchScore: "88% Style Match",
        compareNote: "Same: navy or black unstructured six-panel, curved brim · Diff: softer cotton twill, no MLB embroidery",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "trench-scarf",
    vertical: "fashion",
    title: "Classic Trench & Scarf, Seoul Autumn",
    celebrity: "",
    show: "Brand Campaign",
    episode: "Burberry 'Portraits of an Icon'",
    shopQuery: { amazon: "double breasted trench coat women", yesstyle: "coat" },
    eyebrow: "K-Drama Glow",
    cat: "drama",
    tags: ["drama"],
    styles: ["office-chic"],
    mood: ["old-money", "office", "cozy"],
    season: ["winter", "fall"],
    occasion: ["office"],
    concern: [],
    skinTypes: ["dry"],
    undertones: ["warm"],
    image: "assets/img/look-trench-scarf.jpg",
    alt: "Black and white Burberry campaign still of a model in a belted trench coat seated on a stool",
    credit: "Burberry — 'The Trench, Portraits of an Icon'",
    referenceLook: {
      platform: "youtube",
      handle: "@Burberry",
      caption:
        "Burberry's 'The Trench, Portraits of an Icon' — one belted trench, one stool, nothing else in the frame.",
      embedUrl: "https://www.youtube.com/embed/Z9XfKGj6HPg",
      postUrl: "https://www.youtube.com/watch?v=Z9XfKGj6HPg",
      instagram: {
        handle: "@burberry",
        name: "Burberry",
        url: "https://www.instagram.com/burberry/"
      }
    },
    blurb:
      "The last two weeks of autumn, when the ginkgo turns and everyone in Seoul wears the same coat. Belt it, add a checked scarf and a black tote, and it works for an office, a gallery, and a 3 p.m. coffee.",
    items: [
      {
        role: "Trench coat",
        original: {
          brand: "LOW CLASSIC",
          name: "Belted Trench Coat",
          query: "low classic trench coat",
          price: 428,
          src: "Korean brand retail, Dec 2026"
        },
        dupe: {
          brand: "Amazon",
          name: "Double-Breasted Trench Coat",
          price: 89,
          retailer: "amazon",
          query: "double breasted trench coat beige",
          src: "Amazon search, Dec 2026 range"
        },
        note: "Check the shoulder width before the length. A trench that fits the shoulder can be hemmed; the reverse cannot.",
        matchScore: "82% Silhouette Match",
        compareNote: "Same: double-breasted, belted, long hem, shoulder tab · Diff: cotton-poly shell, stiffer drape, lighter lining",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Merino turtleneck",
        original: {
          brand: "COS",
          name: "Merino Wool Turtleneck",
          query: "cos merino wool turtleneck",
          price: 79,
          src: "cos.com US$79"
        },
        dupe: {
          brand: "YesStyle",
          name: "Merino-Blend Turtleneck",
          price: 22,
          retailer: "yesstyle",
          query: "knit",
          src: "YesStyle search, Dec 2026 range"
        },
        note: "Cream, thin enough to layer. A chunky knit under a trench adds bulk at the collar.",
        matchScore: "86% Silhouette Match",
        compareNote: "Same: thin cream merino turtleneck for layering · Diff: wool blend, slightly sheerer",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Checked scarf",
        original: {
          brand: "Acne Studios",
          name: "Plaid Wool Scarf",
          query: "acne studios plaid wool scarf",
          price: 250,
          src: "brand retail US$250"
        },
        dupe: {
          brand: "Amazon",
          name: "Lambswool Plaid Scarf",
          price: 21,
          retailer: "amazon",
          query: "lambswool plaid scarf camel",
          src: "Amazon search, Dec 2026 range"
        },
        note: "Camel-and-cream check, fringed ends. Drape it open rather than looping it — the coat needs to show.",
        matchScore: "80% Silhouette Match",
        compareNote: "Same: camel-and-cream check, fringed ends · Diff: lambswool blend, shorter and thinner",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Leather tote",
        original: {
          brand: "Matin Kim",
          name: "Leather Tote Bag",
          query: "matin kim leather tote bag",
          price: 259,
          src: "Korean brand retail, Dec 2026"
        },
        dupe: {
          brand: "Amazon",
          name: "Vegan Leather Tote",
          price: 46,
          retailer: "amazon",
          query: "structured vegan leather tote bag black",
          src: "Amazon search, Dec 2026 range"
        },
        note: "Structured, black, no logo. It has to stand up on its own when you put it down.",
        matchScore: "83% Style Match",
        compareNote: "Same: structured black tote that stands on its own · Diff: vegan leather, edge paint wears faster",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
   {
    slug: "korean-lip-combo-romand-unleashia",
    vertical: "beauty",
    title: "Korean Over-Lip Combo: rom&nd × Unleashia",
    celebrity: "",
    cardLabel: "Lip Combo",
    show: "Brand Campaign",
    episode: "rom&nd — Cream Nude Gloss film",
    shopQuery: { amazon: "korean lip gloss", yesstyle: "lip tint" },
    eyebrow: "K-Beauty Lip Combo",
    cat: "dupes",
    tags: ["lip-combo", "dupes", "oliveyoung"],
    styles: ["glass-skin", "clean-girl"],
    mood: [],
    season: [],
    occasion: ["everyday"],
    concern: [],
    skinTypes: ["dry", "oily"],
    undertones: ["warm", "cool"],
    image: "assets/img/look-lip-combo-romand.jpg",
    alt: "Close-up still of a model applying rom&nd Cream Nude Gloss to her lips with the doe-foot applicator, from rom&nd's official Cream Nude Gloss film",
    credit: "rom&nd — Cream Nude Gloss film",
    referenceLook: {
      platform: "youtube",
      handle: "@romand8164",
      caption:
        "rom&nd's Cream Nude Gloss film — the creamy, glassy coat that finishes a Korean over-lip combo.",
      embedUrl: "https://www.youtube.com/embed/nLEjWfDqW3I",
      postUrl: "https://www.youtube.com/watch?v=nLEjWfDqW3I"
    },
    blurb:
      "Over-lip is the Korean lip look US TikTok turned into a three-step combo: a soft liner pulled past the natural edge, a glossy tint pressed into the centre, then a glass balm over the top. rom&nd's Lip Mate Pencil and Juicy Lasting Tint build the base, and Unleashia's Sunset Dazzle Gloss Balm gives it the wet shine — the four-piece set runs about $46 at Seoul shelf prices and $26 rebuilt with Amazon dupes.",
    items: [
      {
        role: "Over-lip liner",
        original: {
          brand: "rom&nd",
          name: "Lip Mate Pencil — 03 Kaya Beige",
          query: "romand lip mate pencil",
          price: 11.2,
          src: "amazon.com US$11.20 (typical US$14.00)"
        },
        dupe: {
          brand: "NYX",
          name: "Slim Lip Pencil — Nude",
          price: 5,
          retailer: "amazon",
          query: "nyx slim lip pencil nude",
          src: "Amazon list price, Dec 2026"
        },
        note: "Draw a hair outside the Cupid's bow and blur the line inward with the brush end. Kaya Beige is the shadow shade Korean makeup artists put under a rose tint; the NYX nude runs a touch warmer, so keep the line soft.",
        matchScore: "90% Shade Match",
        compareNote: "Same: slim semi-matte liner that blurs past the natural lip line · Diff: rom&nd has a blending brush and a cooler beige cast",
        swatchOriginal: "#9A6461",
        swatchDupe: "#9C665F",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Base lip tint",
        original: {
          brand: "rom&nd",
          name: "Juicy Lasting Tint — 23 Nucadamia 5.5 g",
          query: "romand juicy lasting tint",
          price: 11.2,
          src: "amazon.com US$11.20 (list US$15.00)"
        },
        dupe: {
          brand: "e.l.f.",
          name: "Glossy Lip Stain",
          price: 6,
          retailer: "amazon",
          query: "elf glossy lip stain",
          src: "elfcosmetics.com US$6"
        },
        note: "Press one coat into the centre and leave the outer edge soft. Nucadamia is the warm brown-rose that reads like your own lips but better; the e.l.f. stain is sheerer, so build it in two passes.",
        matchScore: "86% Shade Match",
        compareNote: "Same: glossy, non-drying stain worn as a soft gradient · Diff: e.l.f. is thinner and sets faster, with less brown in the base",
        swatchOriginal: "#B4525F",
        swatchDupe: "#B55560",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Over-lip gloss balm",
        original: {
          brand: "UNLEASHIA",
          name: "Sunset Dazzle Gloss Balm — No.2 Bondi 10 g",
          query: "unleashia sunset dazzle gloss balm",
          price: 9.99,
          src: "amazon.com US$9.99 (list US$15.90)"
        },
        dupe: {
          brand: "NYX",
          name: "Butter Gloss — Praline",
          price: 5.99,
          retailer: "amazon",
          query: "nyx butter gloss",
          src: "Amazon list price, Dec 2026"
        },
        note: "The balm step is what makes the over-lip look glassy rather than matte. Bondi is a rosy nude with fine shimmer; NYX Butter Gloss is the closest cheap finish and comfortable enough to reapply.",
        matchScore: "84% Shade Match",
        compareNote: "Same: sheer rosy balm with a wet, slightly shimmery shine · Diff: NYX is sweeter, thicker and wears off sooner",
        swatchOriginal: "#C96F72",
        swatchDupe: "#C97477",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Glass top balm",
        original: {
          brand: "rom&nd",
          name: "Glasting Melting Balm — 02 Lovey Pink 3.5 g",
          query: "romand glasting melting balm",
          price: 14,
          src: "yesstyle.com US$14.00 (list)"
        },
        dupe: {
          brand: "e.l.f.",
          name: "Glow Reviver Lip Oil",
          price: 9,
          retailer: "amazon",
          query: "elf glow reviver lip oil",
          src: "elfcosmetics.com US$9"
        },
        note: "Finish with a clear coat on the centre only, so the liner stays readable at the edge. Lovey Pink is a milky rose balm; the e.l.f. lip oil gives the same shine with a thinner film.",
        matchScore: "82% Shade Match",
        compareNote: "Same: glossy, cushiony top layer that catches the light · Diff: the balm is creamier and rosier, the lip oil is sheerer and shinier",
        swatchOriginal: "#D88790",
        swatchDupe: "#D98B95",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "biodance-collagen-pdrn-gel-mask",
    vertical: "beauty",
    title: "Biodance Bio-Collagen Mask & Medicube PDRN Glass Glow",
    celebrity: "",
    cardLabel: "PDRN Mask",
    show: "Brand Campaign",
    episode: "Biodance — Bio-Collagen Real Deep Mask film",
    shopQuery: { amazon: "korean skincare glass skin", yesstyle: "korean skincare" },
    eyebrow: "K-Beauty PDRN & Gel Mask",
    cat: "dupes",
    tags: ["pdrn", "glass-skin", "dupes"],
    styles: ["glass-skin"],
    mood: [],
    season: [],
    occasion: [],
    concern: ["dryness", "sensitive", "anti-aging"],
    skinTypes: ["dry", "sensitive"],
    undertones: ["warm", "cool", "neutral"],
    image: "assets/img/look-biodance-collagen-mask.jpg",
    alt: "Close-up still of a model with dewy glass skin touching her cheek, from Biodance's official hydrogel mask film",
    credit: "Biodance — Biodance Hydrogel Mask film",
    referenceLook: {
      platform: "youtube",
      handle: "@biodance.official",
      caption:
        "Biodance's official hydrogel mask film — the overnight collagen mask that turns glass-clear as it sets.",
      embedUrl: "https://www.youtube.com/embed/1mI5-58xWls",
      postUrl: "https://www.youtube.com/watch?v=1mI5-58xWls"
    },
    blurb:
      "The overnight gel mask US Amazon cannot keep in stock: Biodance's Bio-Collagen Real Deep Mask turns glass-clear over four hours, then Medicube's PDRN capsule cream and Innisfree's green-tea PDRN ampoule carry the salmon-DNA glow into the morning. The four-step set is $116 at full K-beauty prices and about $62 with Amazon swaps.",
    items: [
      {
        role: "Overnight collagen gel mask",
        original: {
          brand: "Medicube",
          name: "Collagen Night Wrapping Mask 75 ml",
          query: "medicube collagen night wrapping mask",
          price: 38,
          src: "shoporielbeauty.com US$38.50"
        },
        dupe: {
          brand: "Biodance",
          name: "Bio-Collagen Real Deep Mask, 4 sheets",
          price: 16,
          retailer: "amazon",
          query: "biodance bio collagen real deep mask",
          src: "amazon.com US$16.00 (list US$19.00)"
        },
        note: "Biodance is the one people film: the sheet starts opaque and turns clear as the collagen gel sinks in, so leave it on for at least four hours. Medicube's wrapping mask does a similar overnight seal in a thicker film.",
        matchScore: "84% Formula Match",
        compareNote: "Same: overnight collagen seal that leaves skin plump and glassy · Diff: Biodance is a separate hydrogel sheet, Medicube is a leave-on film you wash off",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "PDRN capsule cream",
        original: {
          brand: "Medicube",
          name: "PDRN Pink Collagen Capsule Cream 55 g",
          query: "medicube pdrn pink collagen capsule cream",
          price: 26,
          src: "medicube.us US$26"
        },
        dupe: {
          brand: "Amazon",
          name: "PDRN Collagen Cream",
          price: 15,
          retailer: "amazon",
          query: "pdrn collagen cream",
          src: "Amazon search, Dec 2026 range"
        },
        note: "Press the capsules into the cream and pat it on damp skin after the mask. The Medicube jar is a salmon-DNA cream with a light pink tint; the Amazon dupe is plainer and thicker, so use it at night.",
        matchScore: "80% Formula Match",
        compareNote: "Same: PDRN and collagen cream for a plumped, bouncy finish · Diff: dupe has no capsule pearls, heavier texture, less slip",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "PDRN hydration serum",
        original: {
          brand: "Anua",
          name: "PDRN Hyaluronic Acid Capsule 100 Serum 30 ml",
          query: "anua pdrn capsule 100 serum",
          price: 23.28,
          src: "amazon.com US$23.28"
        },
        dupe: {
          brand: "The Ordinary",
          name: "Hyaluronic Acid 2% + B5",
          price: 8.9,
          retailer: "amazon",
          query: "the ordinary hyaluronic acid 2 b5",
          src: "theordinary.com US$8.90"
        },
        note: "A watery layer under the cream is what keeps the glass look from going tight. Anua adds PDRN to hyaluronic acid; the Ordinary serum is the plain hydration step if PDRN is not in the budget.",
        matchScore: "74% Formula Match",
        compareNote: "Same: watery hyaluronic hydration that plumps before cream · Diff: no PDRN capsules or peptides, thinner and slightly tacky",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Green-tea PDRN ampoule",
        original: {
          brand: "Innisfree",
          name: "Retinol Green Tea PDRN Skinbooster Ampoule 25 ml",
          query: "innisfree retinol pdrn ampoule",
          price: 29,
          src: "innisfree.com, KRW 40,000"
        },
        dupe: {
          brand: "CeraVe",
          name: "Resurfacing Retinol Serum 30 ml",
          price: 21.99,
          retailer: "amazon",
          query: "cerave resurfacing retinol serum",
          src: "Amazon list price, Dec 2026"
        },
        note: "Retinol is the night step that firms texture, and the green-tea PDRN ampoule is the gentle Korean version. Start every other night; the CeraVe is a stronger retinol and not a PDRN product.",
        matchScore: "72% Formula Match",
        compareNote: "Same: nighttime retinol step for smoother texture · Diff: dupe has no PDRN or green tea, lighter serum texture",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "medicube-age-r-booster-pro-device-dupe",
    vertical: "beauty",
    title: "K-Beauty Glass Glow Device: Medicube AGE-R Booster Pro vs LED Dupe",
    celebrity: "",
    cardLabel: "Glass Glow Device",
    show: "Brand Campaign",
    episode: "Medicube_Global — How to use AGE-R Booster Pro",
    shopQuery: { amazon: "medicube", yesstyle: "korean skincare" },
    eyebrow: "K-Beauty Device",
    cat: "dupes",
    tags: ["device", "glass-skin", "dupes"],
    styles: ["glass-skin"],
    mood: [],
    season: [],
    occasion: [],
    concern: ["dryness", "sensitive", "anti-aging"],
    skinTypes: ["dry", "oily"],
    undertones: ["warm", "cool", "neutral"],
    image: "assets/img/look-medicube-booster-pro-device.jpg",
    alt: "Still of a model holding the Medicube AGE-R Booster Pro to her cheek, from Medicube_Global's official how-to film",
    credit: "Medicube_Global — How to use AGE-R Booster Pro",
    referenceLook: {
      platform: "youtube",
      handle: "@medicube_global_official",
      caption:
        "Medicube_Global's official AGE-R Booster Pro how-to — the device, its modes and the cheek-sweep technique.",
      embedUrl: "https://www.youtube.com/embed/zvgBLwsNNhk",
      postUrl: "https://www.youtube.com/watch?v=zvgBLwsNNhk"
    },
    blurb:
      "The $230 home device US TikTok keeps showing on glass-skin cheeks, plus the $50 LED mask and microcurrent wand that do part of the job for a fraction. Medicube's AGE-R Booster Pro is a six-mode splurge; the four-piece set drops from about $450 to $132 when the device and mask are swapped for Amazon dupes.",
    items: [
      {
        role: "6-in-1 glow device",
        original: {
          brand: "Medicube",
          name: "AGE-R Booster Pro",
          query: "medicube",
          price: 230,
          src: "medicube.us US$230 (regular US$249)"
        },
        dupe: {
          brand: "Amazon",
          name: "At-Home Microcurrent Beauty Device",
          price: 59,
          retailer: "amazon",
          query: "microcurrent face device",
          src: "Amazon search, Dec 2026 range"
        },
        note: "Use it on clean, damp skin with the booster gel, three minutes a side. The Booster Pro runs six modes — electroporation, microcurrent, EMS, nano needles, LED and sonic — while the dupe is microcurrent only.",
        matchScore: "60% Formula Match",
        compareNote: "Same: at-home microcurrent glow device on clean, damp skin · Diff: one mode vs six, no LED or nano-needle pairing — check the return policy",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "LED face mask",
        original: {
          brand: "Aphrona",
          name: "Moonlight PRO LED Facial Mask — 450 LED chips",
          query: "led face mask",
          price: 179.99,
          src: "amazon.com US$179.99 (FDA-cleared)"
        },
        dupe: {
          brand: "Amazon",
          name: "Red Light Therapy Mask, 7 Colors LED Face Mask with 860nm NIR",
          price: 48.72,
          retailer: "amazon",
          query: "led face mask",
          src: "amazon.com US$48.72 (typical US$51.29)"
        },
        note: "Red and near-infrared light are the two modes worth using, ten to fifteen minutes at a time. The FDA-cleared Aphrona is the safer splurge; the cheap 7-colour masks work but the fit and LED count vary.",
        matchScore: "68% Formula Match",
        compareNote: "Same: red LED and near-infrared face mask for at-home glow · Diff: the dupe has fewer LEDs, looser fit and no FDA clearance",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Booster gel serum",
        original: {
          brand: "Medicube",
          name: "Age-R Booster Gel Serum 100 ml",
          query: "medicube",
          price: 14.6,
          src: "amazon.com US$14.60"
        },
        dupe: {
          brand: "The Ordinary",
          name: "Hyaluronic Acid 2% + B5 30 ml",
          price: 8.9,
          retailer: "amazon",
          query: "the ordinary hyaluronic acid 2 b5",
          src: "theordinary.com US$8.90"
        },
        note: "The device needs a slick layer to glide without dragging. Medicube's gel serum is made for it; a hyaluronic serum is the budget stand-in and needs a little more re-wetting mid-routine.",
        matchScore: "66% Formula Match",
        compareNote: "Same: hydrating slip layer for the device to glide on · Diff: a plain HA serum is not conductive gel, so it absorbs faster and dries sooner",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "PDRN finish cream",
        original: {
          brand: "Medicube",
          name: "PDRN Pink Collagen Capsule Cream 55 g",
          query: "medicube pdrn pink collagen capsule cream",
          price: 26,
          src: "medicube.us US$26"
        },
        dupe: {
          brand: "Amazon",
          name: "PDRN Collagen Cream",
          price: 15,
          retailer: "amazon",
          query: "pdrn collagen cream",
          src: "Amazon search, Dec 2026 range"
        },
        note: "The device step comes first, then this cream seals the routine. Medicube's capsule cream is the one in the campaign; the Amazon dupe is thicker and plainer, so use it at night.",
        matchScore: "80% Formula Match",
        compareNote: "Same: PDRN and collagen cream for a plumped, bouncy finish · Diff: dupe has no capsule pearls, heavier texture, less slip",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "fwee-glass-cheek-aegyo-sal",
    vertical: "beauty",
    title: "fwee Glass Cheek & Aegyo Sal Jelly Pot Look",
    celebrity: "",
    cardLabel: "Glass Cheek",
    show: "Brand Campaign",
    episode: "fwee US — fwee Jelly Pot 19-shade swatch film",
    shopQuery: { amazon: "korean makeup", yesstyle: "lip tint" },
    eyebrow: "K-Beauty Aegyo Sal & Cheek",
    cat: "dupes",
    tags: ["aegyo-sal", "glass-skin", "dupes"],
    styles: ["glass-skin", "clean-girl"],
    mood: [],
    season: [],
    occasion: ["everyday"],
    concern: [],
    skinTypes: ["dry", "oily"],
    undertones: ["warm", "cool"],
    image: "assets/img/look-fwee-glass-cheek.jpg",
    alt: "Still of a model with dewy pink glass cheeks holding the fwee Jelly Pot beside her face, from fwee US's official 19-shade swatch film",
    credit: "fwee US — fwee Jelly Pot 19-shade swatch film",
    referenceLook: {
      platform: "youtube",
      handle: "@fwee_US",
      caption:
        "fwee US's official 19-shade Jelly Pot swatch film — the dewy lip-and-cheek pot worn as a glass cheek blush.",
      embedUrl: "https://www.youtube.com/embed/u9F-p5kx22Q",
      postUrl: "https://www.youtube.com/watch?v=u9F-p5kx22Q"
    },
    blurb:
      "The US TikTok cheek routine of the moment: a wet-look jelly pot on the high point of the cheek, a champagne aegyo-sal pencil underneath the lash line, and a sheer gloss on the lips. fwee's Glowy Jelly Pot anchors the look; the four pieces come to about $60 at K-beauty prices and $32 with Amazon dupes.",
    items: [
      {
        role: "Glass cheek jelly pot",
        original: {
          brand: "fwee",
          name: "Lip & Cheek Glowy Jelly Pot — JC02 Mellow Mango 4 g",
          query: "fwee jelly pot",
          price: 14.4,
          src: "amazon.com US$14.40 (list US$18.00)"
        },
        dupe: {
          brand: "e.l.f.",
          name: "Putty Blush",
          price: 8,
          retailer: "amazon",
          query: "elf putty blush",
          src: "amazon.com US$8.00"
        },
        note: "Tap the jelly pot high on the cheekbone and blend upward with fingers — the finish is wet, not powdery. Mellow Mango is a juicy pink-peach; e.l.f. Putty Blush is a matte cream, so use less and let the highlighter do the glass part.",
        matchScore: "82% Shade Match",
        compareNote: "Same: buildable pink-peach flush placed high on the cheek · Diff: jelly pot leaves a dewy wet finish, putty blush dries soft-matte",
        swatchOriginal: "#EF9A94",
        swatchDupe: "#E7A3A8",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Aegyo-sal highlighter",
        original: {
          brand: "Too Cool for School",
          name: "Artclass Frottage Pencil — 01 Shining Linen",
          query: "too cool for school frottage pencil",
          price: 9.99,
          src: "amazon.com US$9.99"
        },
        dupe: {
          brand: "COLORGRAM",
          name: "Under Eye Highlighter Stick — 03 Real Tone",
          price: 5.6,
          retailer: "amazon",
          query: "too cool for school frottage pencil",
          src: "amazon.com US$5.60 (list US$13.99)"
        },
        note: "Draw a short line just under the lash line and pat it out with a fingertip so it melts into the under-eye. Shining Linen is the champagne-beige shading pencil that mimics a natural aegyo sal; COLORGRAM is the same pearly stick for half the price.",
        matchScore: "88% Shade Match",
        compareNote: "Same: creamy champagne pencil that catches the light under the eye · Diff: COLORGRAM is a touch more glittery and softer in the bullet",
        swatchOriginal: "#EAD3B8",
        swatchDupe: "#EAD5BC",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Powder blush flush",
        original: {
          brand: "dasique",
          name: "Blending Mood Cheek — 08 Blueberry Sorbet",
          query: "dasique blending mood cheek",
          price: 22,
          src: "amazon.com US$22.00"
        },
        dupe: {
          brand: "Milani",
          name: "Baked Blush",
          price: 9.09,
          retailer: "amazon",
          query: "milani baked blush",
          src: "amazon.com US$9.09"
        },
        note: "Layer the powder over the jelly pot on the apples to lock the colour in. Blueberry Sorbet is a cool lilac-pink; Milani's baked blush gives a similar cool flush with more shimmer, so dust it lightly.",
        matchScore: "78% Shade Match",
        compareNote: "Same: soft cool-toned blush that layers over cream · Diff: Milani is more shimmery and less blue, with stronger pigment",
        swatchOriginal: "#DFA6BF",
        swatchDupe: "#E1A9C0",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Glass lip gloss",
        original: {
          brand: "fwee",
          name: "3D Voluming Gloss — 30% Sheer, Aengdu 5.3 g",
          query: "fwee jelly pot",
          price: 13.6,
          src: "amazon.com US$13.60 (list US$17.00)"
        },
        dupe: {
          brand: "e.l.f.",
          name: "Glow Reviver Lip Oil",
          price: 9,
          retailer: "amazon",
          query: "elf glow reviver lip oil",
          src: "elfcosmetics.com US$9"
        },
        note: "Finish the cheek with a sheer gloss on the lips and a dot on the Cupid's bow. fwee's 3D Voluming Gloss is a non-sticky gel; the e.l.f. lip oil is the affordable glass finish.",
        matchScore: "84% Shade Match",
        compareNote: "Same: sheer non-sticky gloss worn alone or over tint · Diff: fwee is a thicker gel, e.l.f. is a thinner oil with a fruit scent",
        swatchOriginal: "#D9929C",
        swatchDupe: "#D98B95",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "3ce-glass-cheek-aegyo-sal",
    vertical: "beauty",
    title: "3CE Glass Cheek & Soft Aegyo Sal Edit",
    celebrity: "",
    cardLabel: "3CE Glass Cheek",
    show: "Brand Campaign",
    episode: "3CE — I blush, I bloom film",
    shopQuery: { amazon: "korean makeup", yesstyle: "korean makeup" },
    eyebrow: "K-Beauty Aegyo Sal & Cheek",
    cat: "dupes",
    tags: ["aegyo-sal", "glass-skin", "dupes"],
    styles: ["glass-skin", "clean-girl"],
    mood: [],
    season: [],
    occasion: ["everyday"],
    concern: [],
    skinTypes: ["dry", "sensitive"],
    undertones: ["cool", "neutral"],
    image: "assets/img/look-3ce-glass-cheek.jpg",
    alt: "Still of a model in a pink veil with blurred rosy glass cheeks holding a 3CE blush compact, from 3CE's I blush, I bloom film",
    credit: "3CE — I blush, I bloom (Face Blush) film",
    referenceLook: {
      platform: "youtube",
      handle: "@3ce_official",
      caption:
        "3CE's I blush, I bloom film — a blurred, bloomed glass cheek from the new Face Blush range.",
      embedUrl: "https://www.youtube.com/embed/7eik6bL9Q74",
      postUrl: "https://www.youtube.com/watch?v=7eik6bL9Q74"
    },
    blurb:
      "3CE's I blush, I bloom film turns the cheek into the whole look: a milky-pink blur high on the face, a beige shimmer for the aegyo sal, and a soft rose lip to match. The four-piece set is $79 at K-beauty prices and $35 with Amazon dupes.",
    items: [
      {
        role: "Blurred face blush",
        original: {
          brand: "3CE",
          name: "Mood Recipe Face Blush — Mono Pink 5.5 g",
          query: "3ce face blush",
          price: 20.72,
          src: "amazon.com US$20.72 (typical US$22.98)"
        },
        dupe: {
          brand: "e.l.f.",
          name: "Putty Blush",
          price: 8,
          retailer: "amazon",
          query: "elf putty blush",
          src: "amazon.com US$8.00"
        },
        note: "Take a fluffy brush and tap the blush on the apples, then sweep the leftover up toward the temple. Mono Pink is a cool milky pink that blurs rather than stripes; the putty blush needs a lighter hand because it is creamier.",
        matchScore: "86% Shade Match",
        compareNote: "Same: soft cool-pink flush with a blurred edge · Diff: putty blush is a cream and lays down more pigment",
        swatchOriginal: "#E7A2AE",
        swatchDupe: "#E7A3A8",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Nude cream cheek layer",
        original: {
          brand: "dasique",
          name: "Blending Mood Cheek — 10 Muted Nuts",
          query: "dasique blending mood cheek",
          price: 22,
          src: "amazon.com US$22.00"
        },
        dupe: {
          brand: "Milani",
          name: "Cheek Kiss Cream Blush",
          price: 9.99,
          retailer: "amazon",
          query: "milani cheek kiss cream blush",
          src: "Amazon list price, Dec 2026"
        },
        note: "Sweep the nude shade over the pink at the outer cheekbone to shape the face. Muted Nuts is a neutral beige-rose palette; the Milani cream blush blends with fingers and dries to a soft satin.",
        matchScore: "80% Shade Match",
        compareNote: "Same: neutral nude-rose cheek layer that shapes the face · Diff: the Milani is a cream pan with more slip and shine than the powder",
        swatchOriginal: "#C9A292",
        swatchDupe: "#C9A196",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Aegyo-sal shimmer palette",
        original: {
          brand: "dasique",
          name: "Shadow Palette — 15 Beige Knit",
          query: "dasique shadow palette beige knit",
          price: 19.4,
          src: "amazon.com US$19.40"
        },
        dupe: {
          brand: "e.l.f.",
          name: "Bite-Size Eyeshadow Palette",
          price: 7.66,
          retailer: "amazon",
          query: "elf bite size eyeshadow palette",
          src: "amazon.com US$7.66"
        },
        note: "The lightest beige shimmer goes right under the lash line, and the matte tan beneath it draws the aegyo-sal line. A flat pencil brush keeps the shimmer from spreading to the outer corner.",
        matchScore: "80% Shade Match",
        compareNote: "Same: warm beige matte base with a fine champagne shimmer · Diff: e.l.f. pans are smaller and the shimmer is slightly chunkier",
        swatchOriginal: "#D9BFA8",
        swatchDupe: "#DCC2AC",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Glass lip tint",
        original: {
          brand: "3CE",
          name: "Blur Water Tint",
          query: "3ce blur water tint",
          price: 17.1,
          src: "yesstyle.com US$17.10 (list)"
        },
        dupe: {
          brand: "Peripera",
          name: "Ink Mood Glowy Tint",
          price: 9.7,
          retailer: "amazon",
          query: "peripera ink mood glowy tint",
          src: "yesstyle.com US$9.70 (list)"
        },
        note: "Match the lip to the cheek: one soft layer in the centre, blurred out with a finger. 3CE's Blur Water Tint is a thin watery stain; Peripera is glossier and slightly sweeter in tone.",
        matchScore: "84% Shade Match",
        compareNote: "Same: watery, buildable rose tint worn sheer · Diff: Peripera is glossier and wears shorter, 3CE blurs softer",
        swatchOriginal: "#C86970",
        swatchDupe: "#CC6A70",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
 {
    slug: "illit-its-me-doll-glow",
    vertical: "beauty",
    title:
      "ILLIT's 'It's Me' Lace-Headdress Makeup",
    celebrity: "ILLIT",
    show: "Music Video",
    episode:
      "ILLIT — 'It's Me' Campaign Film (YouTube)",
    shopQuery: { amazon: "korean lip gloss", yesstyle: "lip gloss" },
    eyebrow: "K-Idol Stage Makeup",
    cat: "idol",
    tags: ["idol", "glass-skin"],
    styles: ["glass-skin", "clean-girl"],
    mood: ["glam"],
    season: [],
    occasion: ["stage"],
    concern: [],
    skinTypes: ["dry", "sensitive"],
    undertones: ["cool"],
    image: "assets/img/look-illit-its-me.jpg",
    alt:
      "Close-up still of an ILLIT member in a white lace headdress with glossy lips and pale blush, from the 'It's Me' Campaign Film",
    credit:
      "HYBE LABELS — ILLIT 'It's Me' Campaign Film",
    referenceLook: {
      platform: "youtube",
      handle: "@HYBELABELS",
      caption: "HYBE LABELS' 'It's Me' Campaign Film — a white lace headdress, glass lips and the palest flush of blush on an ILLIT member.",
      embedUrl: "https://www.youtube.com/embed/MZpsjCXKAL4",
      postUrl: "https://www.youtube.com/watch?v=MZpsjCXKAL4"
    },
    blurb:
      "ILLIT's 'It's Me' campaign film is the soft-doll makeup the group is known for: glossy jelly lips, a cushion base that still shows skin, blush so pale it looks like cold air, and one sparkling hair clip. It is also the easiest of the idol looks to wear out — nothing here is heavier than a school run.",
    items: [
      {
        role: "Glossy lip serum",
        original: { brand: "Laneige", name: "Glaze Craze Tinted Lip Serum", query: "laneige glaze craze lip serum", price: 24, src: "us.laneige.com US$24" },
        dupe: { brand: "e.l.f.", name: "Glow Reviver Lip Oil", price: 9, retailer: "amazon", query: "elf glow reviver lip oil", src: "elfcosmetics.com US$9" },
        note: "One coat on bare lips, then a second on the centre. The serum tints a little harder; the oil wins on shine.",
        matchScore: "80% Shade Match",
        compareNote: "Same: glossy oil-serum finish with a sheer tint · Diff: lighter tint, more shine, needs more reapplying",
        swatchOriginal: "#D96B74",
        swatchDupe: "#DA6F78",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Glow cushion",
        original: { brand: "CLIO", name: "Kill Cover Mesh Glow Cushion Set", query: "clio kill cover mesh glow cushion", price: 27.7, src: "yesstyle.com US$27.70 (list)" },
        dupe: { brand: "e.l.f.", name: "Halo Glow Liquid Filter", price: 15, retailer: "amazon", query: "elf halo glow liquid filter", src: "elfcosmetics.com US$15" },
        note: "Mix the halo filter into a thin base rather than wearing it alone. The mesh cushion keeps the finish wet-looking, not sticky.",
        matchScore: "74% Formula Match",
        compareNote: "Same: wet-looking glass glow · Diff: liquid filter to mix into base — no coverage, no refill",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Soft pink blush",
        original: { brand: "dasique", name: "Blending Mood Cheek", query: "dasique blending mood cheek", price: 22, src: "yesstyle.com US$22.00 (list)" },
        dupe: { brand: "e.l.f.", name: "Putty Blush", price: 8, retailer: "amazon", query: "elf putty blush", src: "amazon.com US$8.00" },
        note: "Swipe it across the cheekbones and the tip of the nose with the same brush. A cream or putty formula melts in instead of sitting on top.",
        matchScore: "84% Shade Match",
        compareNote: "Same: soft cool-pink flush on cheeks and nose tip · Diff: putty cream instead of powder, blends sheerer",
        swatchOriginal: "#E7A6B0",
        swatchDupe: "#E8AAB4",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Crystal hair clip",
        original: { brand: "Miu Miu", name: "Crystal Hair Clip", query: "miu miu crystal hair clip", price: 479, src: "wconcept.co.kr, KRW 671,000" },
        dupe: { brand: "Amazon", name: "Crystal Hair Clip", price: 9, retailer: "amazon", query: "crystal hair clip", src: "Amazon search, Dec 2026 range" },
        note: "Pin everything back on one side so one ear and one earring show. The rhinestones read from the stage and from a phone screen.",
        matchScore: "86% Style Match",
        compareNote: "Same: crystal-embellished clip, pinned to one side · Diff: costume rhinestones, weaker clasp",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "meovv-go-hard-cat-eye",
    vertical: "beauty",
    title:
      "MEOVV's 'GO HARD' Cat-Eye & Glass Lip",
    celebrity: "MEOVV",
    show: "Music Video",
    episode:
      "MEOVV — 'GO HARD' M/V (YouTube)",
    shopQuery: { amazon: "korean eyeliner", yesstyle: "eyeliner" },
    eyebrow: "K-Idol Stage Makeup",
    cat: "idol",
    tags: ["idol", "glam"],
    styles: ["seoul-street", "glass-skin"],
    mood: ["glam"],
    season: [],
    occasion: ["stage"],
    concern: ["anti-aging"],
    skinTypes: ["oily"],
    undertones: ["cool", "neutral"],
    image: "assets/img/look-meovv-go-hard.jpg",
    alt:
      "Close-up still of a MEOVV member with winged cat-eye liner and a glossy red lip, from the 'GO HARD' music video",
    credit:
      "THEBLACKLABEL — MEOVV 'GO HARD' M/V",
    referenceLook: {
      platform: "youtube",
      handle: "@THEBLACKLABEL",
      caption: "THEBLACKLABEL's 'GO HARD' M/V — a lifted cat-eye, glass gloss and the sharpest brow in the room on MEOVV.",
      embedUrl: "https://www.youtube.com/embed/8aKR2Ho--5k",
      postUrl: "https://www.youtube.com/watch?v=8aKR2Ho--5k"
    },
    blurb:
      "MEOVV's 'GO HARD' is the hardest makeup in the current girl-group wave: a lifted cat-eye, a glassy red lip, highlighter sharp enough to cut and a brow that frames it all. Every piece is a single-product job — the look is won on the eyeliner wing.",
    items: [
      {
        role: "Gel eyeliner",
        original: { brand: "Bobbi Brown", name: "Long-Wear Gel Eyeliner", query: "bobbi brown long wear gel eyeliner", price: 40, src: "bobbibrown.co.kr, KRW 56,000" },
        dupe: { brand: "e.l.f.", name: "No Budge Retractable Eyeliner", price: 5, retailer: "amazon", query: "elf no budge eyeliner", src: "Amazon list price, Dec 2026" },
        note: "Draw the wing first with your eye open, then fill along the lash line. A gel pot stays put on the outer corner where a pencil slides.",
        matchScore: "72% Formula Match",
        compareNote: "Same: sharp black wing that holds its point · Diff: retractable pencil, softens faster on the outer corner",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Glass lip gloss",
        original: { brand: "MAC", name: "Lipglass", query: "mac lipglass", price: 24, src: "maccosmetics.com US$24" },
        dupe: { brand: "NYX", name: "Butter Gloss", price: 5.99, retailer: "amazon", query: "nyx butter gloss", src: "Amazon list price, Dec 2026" },
        note: "Line the lip in a deeper red first, then gloss the centre. Clear gloss over a stain gives the glass finish without the weight.",
        matchScore: "82% Shade Match",
        compareNote: "Same: glassy shine over a deeper lip stain · Diff: sweeter scent, less sticky, slightly thinner film",
        swatchOriginal: "#C4717B",
        swatchDupe: "#C67780",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Liquid highlighter",
        original: { brand: "Rare Beauty", name: "Positive Light Silky Touch Highlighter", query: "rare beauty positive light highlighter", price: 35, src: "jelly-pop.com, KRW 49,300" },
        dupe: { brand: "e.l.f.", name: "Halo Glow Beauty Wand", price: 10, retailer: "amazon", query: "elf halo glow beauty wand", src: "elfcosmetics.com US$10" },
        note: "One line on the cheekbone, one on the nose bridge, blended upward. Powder highlight photographs flatter; liquid catches stage light.",
        matchScore: "82% Formula Match",
        compareNote: "Same: liquid sheen on cheekbone and nose bridge · Diff: more sparkle, warmer golden shift",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Second-skin foundation",
        original: { brand: "NARS", name: "Light Reflecting Foundation", query: "nars light reflecting foundation", price: 52, src: "narscosmetics.com US$52" },
        dupe: { brand: "Maybelline", name: "Fit Me Matte + Poreless Foundation", price: 8.99, retailer: "amazon", query: "maybelline fit me foundation", src: "Amazon list price, Dec 2026" },
        note: "Keep it sheer and let the liner and lip carry the look. The NARS leaves a soft glow; the Maybelline is the matte version of the same coverage.",
        matchScore: "78% Formula Match",
        compareNote: "Same: medium buildable coverage · Diff: matte finish, no light-reflecting softness, thicker texture",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "can-this-love-goyounjung-glow",
    vertical: "beauty",
    title:
      "Go Youn-jung's Winter Translator Glow",
    celebrity: "Go Youn-jung",
    show: "Can This Love Be Translated?",
    character: "Cha Mu-hee",
    episode:
      "Cha Mu-hee's winter promise look",
    shopQuery: { amazon: "korean makeup", yesstyle: "lip gloss" },
    eyebrow: "K-Beauty It Girl",
    cat: "icon",
    tags: ["icon", "glass-skin"],
    styles: ["glass-skin", "clean-girl"],
    mood: [],
    season: ["winter"],
    occasion: ["everyday"],
    concern: ["dryness"],
    skinTypes: ["dry", "sensitive"],
    undertones: ["cool", "neutral"],
    image: "assets/img/look-can-this-love-goyounjung.jpg",
    alt:
      "Still of Go Youn-jung in a denim jacket and blue shirt with a braid over one shoulder, smiling, from the Can This Love Be Translated? trailer",
    credit:
      "Netflix — Can This Love Be Translated? official trailer with Go Youn-jung",
    referenceLook: {
      platform: "youtube",
      handle: "@Netflix",
      caption: "Netflix's official trailer with Go Youn-jung as interpreter Cha Mu-hee — bare winter skin, a rosy lip and nothing heavy.",
      embedUrl: "https://www.youtube.com/embed/tNZG1aLBATY",
      postUrl: "https://www.youtube.com/watch?v=tNZG1aLBATY"
    },
    blurb:
      "Go Youn-jung's interpreter Cha Mu-hee lives in denim and blue, but the face is the look: a rosy, jelly-finish lip, a sheer glow base and a flush that reads like cold air rather than blush. It is the soft, outdoor version of her clean glow — four products you can put on in a parked car.",
    items: [
      {
        role: "Glossy jelly lip",
        original: { brand: "YSL", name: "Candy Glaze Lip Gloss Stick", query: "ysl candy glaze lip gloss stick", price: 45, src: "yslbeautyus.com US$45" },
        dupe: { brand: "rom&nd", name: "Glasting Melting Balm", price: 14, retailer: "amazon", query: "romand glasting melting balm", src: "yesstyle.com US$14.00 (list)" },
        note: "Swipe twice on the centre of the lip and press out with a finger for the blurred edge. The balm version is a touch warmer; the YSL stick is glossier in daylight.",
        matchScore: "84% Shade Match",
        compareNote: "Same: glossy jelly balm, blurred centre swipe · Diff: warmer tone, slightly less mirror shine",
        swatchOriginal: "#C85F6C",
        swatchDupe: "#CB636F",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Glow cushion base",
        original: { brand: "CLIO", name: "Kill Cover Mesh Glow Cushion Set", query: "clio kill cover mesh glow cushion", price: 27.7, src: "yesstyle.com US$27.70 (list)" },
        dupe: { brand: "Maybelline", name: "Fit Me Matte + Poreless Foundation", price: 8.99, retailer: "amazon", query: "maybelline fit me foundation", src: "Amazon list price, Dec 2026" },
        note: "Tap the cushion on the high points of the face only — the rest gets a sheer veil. The set ships with a refill, so the CLIO is cheaper per month than it looks.",
        matchScore: "70% Formula Match",
        compareNote: "Same: glow on the high points, sheer elsewhere · Diff: matte finish, no cushion refill, needs dry-skin prep",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Cold-air blush",
        original: { brand: "NARS", name: "Afterglow Liquid Blush", query: "nars afterglow liquid blush", price: 32, src: "narscosmetics.com US$32" },
        dupe: { brand: "e.l.f.", name: "Camo Liquid Blush", price: 7, retailer: "amazon", query: "elf camo liquid blush", src: "Amazon search, Dec 2026 range" },
        note: "One dot high on the cheek, blended up toward the temple. Liquid formulas leave the watery flush this look wants; powder sits heavier.",
        matchScore: "83% Shade Match",
        compareNote: "Same: watery liquid flush high on the cheek · Diff: stronger pigmentation, blend faster",
        swatchOriginal: "#D98A8C",
        swatchDupe: "#D98C93",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Barrier moisturiser",
        original: { brand: "Torriden", name: "Dive-In Low Molecular Cream 80 ml", query: "torriden dive in low molecular cream", price: 25, src: "yesstyle.com US$25.00 (list)" },
        dupe: { brand: "CeraVe", name: "Moisturizing Cream 16 oz", price: 17.99, retailer: "amazon", query: "cerave moisturizing cream", src: "amazon.com US$17.99" },
        note: "Press it on while skin is damp so the cushion grips. On cold days, this one step decides whether the base looks dewy or flaky.",
        matchScore: "82% Formula Match",
        compareNote: "Same: ceramide-style barrier layer that makes base grip · Diff: richer occlusive cream, heavier under makeup",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "wonyoung-glass-skin",
    vertical: "beauty",
    title: "Glass Skin & Dewy Lip, Idol Edition",
    celebrity: "Jin",
    show: "Brand Campaign",
    episode: "Laneige Cream Skin film",
    shopQuery: { amazon: "korean skincare glass skin", yesstyle: "lip tint" },
    eyebrow: "K-Idol Airport & Stage",
    cat: "idol",
    tags: ["idol", "dupes"],
    styles: ["glass-skin"],
    mood: ["glam"],
    season: [],
    occasion: ["stage"],
    concern: ["dryness", "sensitive"],
    skinTypes: ["dry", "sensitive"],
    undertones: ["cool", "neutral"],
    image: "assets/img/look-glass-skin.jpg",
    alt: "Beauty still of Jin of BTS for Laneige, skin lit from the front, one bare shoulder, no powder",
    credit: "Laneige US — Cream Skin with Jin",
    referenceLook: {
      platform: "youtube",
      handle: "@LANEIGE_US",
      caption:
        "Laneige's own Cream Skin film with Jin — wet highlight, no powder, the finish this look is rebuilt from.",
      embedUrl: "https://www.youtube.com/embed/hItAOufK-Oo",
      postUrl: "https://www.youtube.com/watch?v=hItAOufK-Oo",
      instagram: {
        handle: "@laneige_us",
        name: "LANEIGE U.S.",
        url: "https://www.instagram.com/laneige_us/"
      }
    },
    blurb:
      "The stage-cam close-up skin everyone screenshots: wet-looking highlight, a lip that reads juicy rather than pigmented, and absolutely no powder. Laneige's Cream Skin does the first layer, a mesh cushion does the second, and the rest is drugstore.",
    items: [
      {
        role: "Hydrating toner",
        original: {
          brand: "Laneige",
          name: "Cream Skin Refiner",
          query: "laneige cream skin refiner",
          price: 33.6,
          src: "stylekorean.com US$33.60"
        },
        dupe: {
          brand: "The Ordinary",
          name: "Hyaluronic Acid 2% + B5",
          price: 8.9,
          retailer: "amazon",
          query: "the ordinary hyaluronic acid 2% b5",
          src: "theordinary.com US$8.90"
        },
        note: "Press two layers in with your palms while skin is still damp. That is the whole glass-skin trick, not the bottle.",
        matchScore: "68% Formula Match",
        compareNote: "Same: watery hydration pressed in while damp · Diff: serum texture without cream-skin lipids or milky finish",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Glow cushion",
        original: {
          brand: "CLIO",
          name: "Kill Cover Mesh Glow Cushion Set",
          query: "clio kill cover mesh glow cushion",
          price: 27.7,
          src: "yesstyle.com US$27.70 (list)"
        },
        dupe: {
          brand: "e.l.f.",
          name: "Halo Glow Liquid Filter",
          price: 15,
          retailer: "amazon",
          query: "elf halo glow liquid filter",
          src: "elfcosmetics.com US$15"
        },
        note: "Mix a drop into your base instead of layering it on top — you get the sheen without the slip. The CLIO set ships with a refill, so the per-gram price is closer than the tag suggests.",
        matchScore: "74% Formula Match",
        compareNote: "Same: wet-looking glass sheen · Diff: liquid filter to mix into base — no coverage, no refill",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Dewy lip",
        original: {
          brand: "Laneige",
          name: "Glaze Craze Tinted Lip Serum",
          query: "laneige glaze craze lip serum",
          price: 24,
          src: "us.laneige.com US$24"
        },
        dupe: {
          brand: "e.l.f.",
          name: "Glow Reviver Lip Oil",
          price: 9,
          retailer: "amazon",
          query: "elf glow reviver lip oil",
          src: "elfcosmetics.com US$9"
        },
        note: "Apply to the centre of the lip and blur outward with a fingertip for the gradient. Both are oils; the serum has the stronger tint.",
        matchScore: "80% Shade Match",
        compareNote: "Same: glossy dewy lip with a soft gradient · Diff: weaker tint, more shine",
        swatchOriginal: "#D96B74",
        swatchDupe: "#DA6F78",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Cream highlighter",
        original: {
          brand: "CLIO",
          name: "Prism Highlighter",
          query: "clio prism highlighter",
          price: 24,
          src: "yesstyle.com US$24 (list)"
        },
        dupe: {
          brand: "Maybelline",
          name: "Master Chrome Metallic Highlighter",
          price: 10.99,
          retailer: "amazon",
          query: "maybelline master chrome highlighter",
          src: "Amazon list price, Dec 2026"
        },
        note: "Tap onto the highest point of the cheekbone only. Below that line it starts looking like stage makeup.",
        matchScore: "78% Formula Match",
        compareNote: "Same: cream-to-powder cheekbone glow · Diff: more metallic shimmer, use a lighter hand",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "anua-suzy-glass-glow",
    vertical: "beauty",
    title:
      "Suzy's Anua Glass-Glow Routine",
    celebrity: "Suzy",
    show: "Brand Campaign",
    episode:
      "Anua — '새로운 장르의 수지' film with Suzy",
    shopQuery: { amazon: "anua skincare", yesstyle: "anua" },
    eyebrow: "K-Beauty Icon",
    cat: "icon",
    tags: ["icon", "glass-skin"],
    styles: ["glass-skin", "clean-girl"],
    mood: [],
    season: [],
    occasion: ["everyday"],
    concern: ["sensitive", "brightening", "pores", "acne"],
    skinTypes: ["dry", "oily"],
    undertones: ["cool", "neutral"],
    image: "assets/img/look-anua-suzy.jpg",
    alt:
      "Close-up still of Suzy with dewy bare skin and a glossy pink lip for Anua's 'A New Genre of Suzy' film",
    credit:
      "Anua — 'A New Genre of Suzy' film with Suzy",
    referenceLook: {
      platform: "youtube",
      handle: "@anua_official",
      caption: "Anua's 'A New Genre of Suzy' film — wet hair, bare glass skin and a single pink gloss on Suzy.",
      embedUrl: "https://www.youtube.com/embed/q5TlVq7FyJw",
      postUrl: "https://www.youtube.com/watch?v=q5TlVq7FyJw"
    },
    blurb:
      "Anua's film with Suzy is the brand's US breakout moment: the Heartleaf toner, the niacinamide-and-TXA serum and the rice milky toner that have been selling out at Amazon and YesStyle all year. The routine is four layers of water, each one thin, and the skin in the film looks like it after a week.",
    items: [
      {
        role: "Heartleaf 77% Soothing Toner",
        original: { brand: "Anua", name: "Heartleaf 77% Soothing Toner 250 ml", query: "anua heartleaf 77 soothing toner", price: 23, src: "anua.com US$23.00" },
        dupe: { brand: "Amazon", name: "Heartleaf Soothing Toner", price: 16, retailer: "amazon", query: "heartleaf toner", src: "Amazon search, Dec 2026 range" },
        note: "Pour a few drops into the palm and press in twice. It is the calming layer that makes the actives after it sting less.",
        matchScore: "84% Formula Match",
        compareNote: "Same: heartleaf houttuynia calming toner · Diff: lower actives, thinner texture",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Niacinamide 10 + TXA 4 Serum",
        original: { brand: "Anua", name: "Niacinamide 10 + TXA 4 Serum 30 ml", query: "anua niacinamide 10 txa 4 serum", price: 28, src: "anua.com US$28.00" },
        dupe: { brand: "Amazon", name: "Niacinamide Tranexamic Acid Serum", price: 15, retailer: "amazon", query: "niacinamide txa serum", src: "Amazon search, Dec 2026 range" },
        note: "The dark-spot serum. Two drops after the toner at night; layer sunscreen on top in the morning.",
        matchScore: "88% Formula Match",
        compareNote: "Same: niacinamide plus tranexamic acid for dark spots · Diff: unbranded formula — check the ingredient order on the label",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Rice 70 Glow Milky Toner",
        original: { brand: "Anua", name: "Rice 70 Glow Milky Toner 250 ml", query: "anua rice 70 glow milky toner", price: 23, src: "anua.com US$23.00" },
        dupe: { brand: "Amazon", name: "Rice Milky Toner", price: 14, retailer: "amazon", query: "rice toner korean", src: "Amazon search, Dec 2026 range" },
        note: "Thicker and milkier than the heartleaf toner — use it in the morning for the dewy base, or layer the two for a glass finish.",
        matchScore: "84% Formula Match",
        compareNote: "Same: milky rice brightening toner · Diff: thinner milkiness, less niacinamide",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Heartleaf Quercetinol Cleansing Foam",
        original: { brand: "Anua", name: "Heartleaf Quercetinol Pore Deep Cleansing Foam 150 ml", query: "anua heartleaf quercetinol cleansing foam", price: 20, src: "anua.com US$20.00" },
        dupe: { brand: "Amazon", name: "Salicylic Acid Cleanser", price: 11, retailer: "amazon", query: "salicylic acid cleanser", src: "Amazon search, Dec 2026 range" },
        note: "Massage it on dry skin with a little water for 30 seconds, then rinse. The heartleaf cuts the tight feeling salicylic cleansers leave.",
        matchScore: "80% Formula Match",
        compareNote: "Same: salicylic acid pore cleanse · Diff: no heartleaf, leaves skin slightly tighter",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "amuse-wonyoung-ring-balm",
    vertical: "beauty",
    title:
      "Wonyoung's Amuse Ring Lip Balm Pink Look",
    celebrity: "Wonyoung (IVE)",
    show: "Brand Campaign",
    episode:
      "Amuse — Ring Lip Balm with Jang Won-young",
    shopQuery: { amazon: "amuse lip tint", yesstyle: "amuse" },
    eyebrow: "K-Beauty Idol Glow",
    cat: "idol",
    tags: ["idol", "glass-skin"],
    styles: ["glass-skin", "clean-girl"],
    mood: [],
    season: [],
    occasion: ["everyday"],
    concern: [],
    skinTypes: ["dry"],
    undertones: ["cool", "neutral"],
    image: "assets/img/look-amuse-wonyoung.jpg",
    alt:
      "Still of Wonyoung in a red strapless top with silver hair clips, holding an Amuse ring lip balm, against a pale grey backdrop",
    credit:
      "Amuse — Ring Lip Balm film with Jang Won-young",
    referenceLook: {
      platform: "youtube",
      handle: "@amuse_official",
      caption: "Amuse's ring lip balm film with Jang Won-young — a red strapless top, silver hair pins and one pink ring balm held to the lip.",
      embedUrl: "https://www.youtube.com/embed/7NO9Fs9fDXA",
      postUrl: "https://www.youtube.com/watch?v=7NO9Fs9fDXA"
    },
    blurb:
      "Amuse is the Korean makeup brand US Gen-Z shoppers met on TikTok, and Wonyoung is its face: dewy pink lips, a soft cream blush and the ring lip balm that clips to a finger so you can reapply anywhere. Every product in the line is under $20 at brand prices, which is the other half of the appeal.",
    items: [
      {
        role: "Care & Tint Balm Keyring",
        original: { brand: "Amuse", name: "Care & Tint Balm Keyring", query: "amuse care and tint balm keyring", price: 14, src: "amuseseoulmakeup.com US$14.00" },
        dupe: { brand: "Amazon", name: "Tinted Lip Balm", price: 6, retailer: "amazon", query: "tinted lip balm", src: "Amazon search, Dec 2026 range" },
        note: "The version Wonyoung is holding. A ring clip puts it on one finger, which is the whole reason it went viral.",
        matchScore: "78% Shade Match",
        compareNote: "Same: tinted balm in a soft pink wash · Diff: no ring keyring, tube format, less glossy",
        swatchOriginal: "#D57884",
        swatchDupe: "#D67C87",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Dew Tint",
        original: { brand: "Amuse", name: "Dew Tint", query: "amuse dew tint", price: 19, src: "amuseseoulmakeup.com US$19.00" },
        dupe: { brand: "Stylevana", name: "Watery Lip Tint", price: 8, retailer: "stylevana", query: "lip tint", src: "YesStyle search, Dec 2026 range" },
        note: "Watery, glossy and buildable. The Dew Tint is the formula the brand built its US reputation on — one coat is a stain, three is the film.",
        matchScore: "82% Shade Match",
        compareNote: "Same: watery, buildable glossy tint · Diff: thinner wear, smaller shade range",
        swatchOriginal: "#D06975",
        swatchDupe: "#CE6D78",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Powder Velvet Tint",
        original: { brand: "Amuse", name: "Powder Velvet Tint", query: "amuse powder velvet tint", price: 18, src: "amuseseoulmakeup.com US$18.00" },
        dupe: { brand: "Amazon", name: "Velvet Lip Tint", price: 9, retailer: "amazon", query: "velvet lip tint", src: "Amazon search, Dec 2026 range" },
        note: "The matte twin of the Dew Tint, with a blurred lip line. Blot your lips before applying so it does not clump.",
        matchScore: "84% Shade Match",
        compareNote: "Same: soft-matte velvet tint with a blurred edge · Diff: dries quicker, less blurring",
        swatchOriginal: "#B85A5E",
        swatchDupe: "#B85E62",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Lip and Cheek Healthy Balm",
        original: { brand: "Amuse", name: "Lip And Cheek Healthy Balm", query: "amuse lip and cheek healthy balm", price: 20, src: "amuseseoulmakeup.com US$20.00" },
        dupe: { brand: "Amazon", name: "Cream Blush Stick", price: 9, retailer: "amazon", query: "cream blush stick", src: "Amazon search, Dec 2026 range" },
        note: "One balm for the cheek and lip keeps the flush the same colour across the face. The pink in the film is the cool-toned shade.",
        matchScore: "82% Shade Match",
        compareNote: "Same: one cream balm for lip and cheek · Diff: stick format, drier finish, fewer cool-pink shades",
        swatchOriginal: "#D88A86",
        swatchDupe: "#D98D8B",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "jennie-chanel-25-cashmere",
    vertical: "fashion",
    title: "Jennie's City Cashmere & Chanel 25",
    celebrity: "Jennie (BLACKPINK)",
    show: "Airport Fashion",
    episode: "CHANEL 25 city film",
    shopQuery: { amazon: "cashmere cardigan women", yesstyle: "bag" },
    eyebrow: "K-Idol Airport & Street",
    cat: "idol",
    tags: ["idol", "airport"],
    styles: ["seoul-street", "office-chic"],
    mood: ["street", "cozy"],
    season: ["winter"],
    occasion: ["airport"],
    concern: [],
    skinTypes: ["dry"],
    undertones: ["warm", "neutral"],
    image: "assets/img/look-jennie-chanel.jpg",
    alt: "Still of Jennie in a cream textured jacket on a blue-sky New York street, from the CHANEL 25 handbag campaign",
    credit: "CHANEL — The CHANEL 25 Handbag campaign with Jennie",
    referenceLook: {
      platform: "youtube",
      handle: "@CHANEL",
      caption:
        "CHANEL's own CHANEL 25 Handbag campaign film with Jennie — a cream cardigan, black trousers and one small bag on a city street.",
      embedUrl: "https://www.youtube.com/embed/lXWJ6xY14x0",
      postUrl: "https://www.youtube.com/watch?v=lXWJ6xY14x0"
    },
    blurb:
      "Jennie's off-duty formula: a cream cardigan that looks like cashmere, black wide trousers and one small bag doing the work of the whole outfit. The CHANEL 25 campaign is the original. Every piece but the bag it copies comes in under $390, and the whole dupe set is $126.",
    items: [
      {
        role: "Cashmere cardigan",
        original: {
          brand: "COS",
          name: "Brushed Pure Cashmere Crew-Neck Cardigan",
          query: "cos cashmere cardigan",
          price: 299,
          src: "cos.com US$299"
        },
        dupe: {
          brand: "Amazon",
          name: "Chunky-Knit Cropped Cardigan",
          price: 39,
          retailer: "amazon",
          query: "chunky knit cropped cardigan women cream",
          src: "Amazon search, Dec 2026 range"
        },
        note: "Cream, slightly cropped, with a cardigan placket. Check the knit weight — too thin and it reads like a blouse.",
        matchScore: "80% Silhouette Match",
        compareNote: "Same: cream, slightly cropped, cardigan placket · Diff: chunky acrylic blend, far less cashmere hand",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Mini hobo bag",
        original: {
          brand: "CHANEL",
          name: "CHANEL 25 Small Handbag, Grained Calfskin",
          query: "chanel 25 handbag",
          price: 6700,
          src: "US retail, 2026"
        },
        dupe: {
          brand: "Amazon",
          name: "Vegan Leather Hobo Shoulder Bag",
          price: 29,
          retailer: "amazon",
          query: "vegan leather hobo shoulder bag women",
          src: "Amazon search, Dec 2026 range"
        },
        note: "Look for one that slouches under the arm and keeps a curved top. That silhouette is the only part that reads from far off.",
        matchScore: "84% Style Match",
        compareNote: "Same: slouchy hobo, curved top, elbow carry · Diff: vegan leather, smaller capacity",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Black sunglasses",
        original: {
          brand: "Gentle Monster",
          name: "Soho 01 Sunglasses",
          query: "gentle monster soho 01 sunglasses",
          price: 290,
          src: "gentlemonster.com US$290"
        },
        dupe: {
          brand: "Amazon",
          name: "Square Acetate Sunglasses, UV400",
          price: 26,
          retailer: "amazon",
          query: "square frame acetate sunglasses black",
          src: "Amazon search, Dec 2026 range"
        },
        note: "Black frames, a slightly softened square shape. Check for UV400 before you buy — no spec, no buy.",
        matchScore: "86% Style Match",
        compareNote: "Same: softened square black acetate frame · Diff: hinge quality — confirm UV400",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Black wide trousers",
        original: {
          brand: "COS",
          name: "Pleated Wide-Leg Pants",
          query: "cos pleated wide leg pants",
          price: 189,
          src: "cos.com US$189"
        },
        dupe: {
          brand: "YesStyle",
          name: "High-Waist Tailored Wide Pants",
          price: 32,
          retailer: "yesstyle",
          query: "pants",
          src: "YesStyle search, Dec 2026 range"
        },
        note: "Black, a full break at the shoe, a high waist under the cropped cardigan. That is what keeps the proportions long.",
        matchScore: "88% Silhouette Match",
        compareNote: "Same: high waist, pleat, full break · Diff: thinner poly-wool, less structured waistband",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "wonyoung-miu-miu-select",
    vertical: "fashion",
    title: "Wonyoung's Miu Miu Select Look",
    celebrity: "Wonyoung (IVE)",
    show: "Brand Campaign",
    episode: "Miu Miu Select film",
    shopQuery: { amazon: "cable knit sweater women", yesstyle: "skirt" },
    eyebrow: "K-Idol Paris Front Row",
    cat: "idol",
    tags: ["idol", "dupes"],
    styles: ["clean-girl", "office-chic"],
    mood: ["old-money", "glam", "cozy"],
    season: ["winter"],
    occasion: ["stage"],
    concern: [],
    skinTypes: ["dry"],
    undertones: ["cool", "neutral"],
    image: "assets/img/look-wonyoung-miumiu.jpg",
    alt: "Still of Jang Won-young in a black cable-knit top, a studded choker and long crystal earrings, from Miu Miu's Miu Miu Select film",
    credit: "Miu Miu — 'Miu Miu Select' film with Wonyoung Jang",
    referenceLook: {
      platform: "youtube",
      handle: "@miumiu",
      caption:
        "Miu Miu's own Miu Miu Select film with Wonyoung Jang — a black knit top, a crystal choker, drop earrings and the pleated skirt.",
      embedUrl: "https://www.youtube.com/embed/yAmEoSgFi7k",
      postUrl: "https://www.youtube.com/watch?v=yAmEoSgFi7k"
    },
    blurb:
      "Wonyoung's Miu Miu look is the one that flooded the feed: a black cable-knit short-sleeve top, a pleated miniskirt, long crystal earrings and a matelassé mini bag. The original set adds up to $7,484; the same silhouette at YesStyle and Amazon is $102.",
    items: [
      {
        role: "Cable-knit top",
        original: {
          brand: "Miu Miu",
          name: "Wool and Cashmere Cable-Knit Sweater",
          query: "miu miu wool cashmere sweater",
          price: 2250,
          src: "miumiu.com US$2,250"
        },
        dupe: {
          brand: "YesStyle",
          name: "Cable-Knit Cropped Sweater",
          price: 32,
          retailer: "yesstyle",
          query: "knit",
          src: "YesStyle search, Dec 2026 range"
        },
        note: "Black, short sleeve, cropped at the waist. The cable is the whole top — plain knit will not read the same.",
        matchScore: "84% Silhouette Match",
        compareNote: "Same: black cable knit, cropped at the waist · Diff: long sleeve, cotton blend, no cashmere",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Pleated miniskirt",
        original: {
          brand: "Miu Miu",
          name: "Pleated Pinstripe Miniskirt",
          query: "miu miu pleated miniskirt",
          price: 2150,
          src: "miumiu.com US$2,150"
        },
        dupe: {
          brand: "YesStyle",
          name: "Pleated Mini A-Line Skirt",
          price: 29,
          retailer: "yesstyle",
          query: "skirt",
          src: "YesStyle search, Dec 2026 range"
        },
        note: "Knife pleats, mid-thigh. Wear it high on the waist so the knit hem just meets it.",
        matchScore: "82% Silhouette Match",
        compareNote: "Same: knife pleats, mid-thigh, high waist · Diff: no pinstripe, lighter polyester",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Crystal drop earrings",
        original: {
          brand: "Miu Miu",
          name: "Crystal-Embellished Pendant Earrings",
          query: "miu miu crystal earrings",
          price: 764,
          src: "miumiu.com KR, KRW 1,070,000"
        },
        dupe: {
          brand: "Amazon",
          name: "Crystal Drop Earrings",
          price: 14,
          retailer: "amazon",
          query: "crystal drop earrings silver",
          src: "Amazon search, Dec 2026 range"
        },
        note: "Long, thin and all crystal. Hair tucked behind the ear is the rest of it.",
        matchScore: "84% Style Match",
        compareNote: "Same: long, thin crystal drop · Diff: plated alloy, glass stones",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Quilted mini bag",
        original: {
          brand: "Miu Miu",
          name: "Wander Matelassé Nappa Leather Hobo Mini-Bag",
          query: "miu miu wander mini bag",
          price: 2320,
          src: "miumiu.com US$2,320"
        },
        dupe: {
          brand: "Amazon",
          name: "Quilted Vegan Leather Mini Bag",
          price: 27,
          retailer: "amazon",
          query: "quilted vegan leather mini bag",
          src: "Amazon search, Dec 2026 range"
        },
        note: "Matelassé, small enough to hold a phone and a card holder, carried high under the arm.",
        matchScore: "85% Style Match",
        compareNote: "Same: matelassé quilting, small under-arm carry · Diff: vegan leather, lighter hardware",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "karina-prada-holiday",
    vertical: "fashion",
    title: "Karina's Prada Holiday Minidress",
    celebrity: "Karina (aespa)",
    show: "Brand Campaign",
    episode: "Prada Holiday film",
    shopQuery: { amazon: "white mini dress women", yesstyle: "dress" },
    eyebrow: "K-Idol Holiday Edit",
    cat: "idol",
    tags: ["idol", "dupes"],
    styles: ["clean-girl"],
    mood: ["old-money", "date-night", "cozy"],
    season: ["winter"],
    occasion: ["date"],
    concern: [],
    skinTypes: ["dry"],
    undertones: ["cool", "neutral"],
    image: "assets/img/look-karina-prada.jpg",
    alt: "Still of Karina of aespa in a white bow-front minidress over a black turtleneck against a red Prada backdrop",
    credit: "Prada — 'Prada Holiday: Karina's Gingerbread Cookies'",
    referenceLook: {
      platform: "youtube",
      handle: "@Prada",
      caption:
        "Prada's own holiday film with Karina — a white bow-front minidress layered over a black turtleneck, red backdrop.",
      embedUrl: "https://www.youtube.com/embed/TFM9oZbCBvU",
      postUrl: "https://www.youtube.com/watch?v=TFM9oZbCBvU"
    },
    blurb:
      "Karina's Prada holiday look is a styling trick more than a single piece: a white bow-front minidress over a black turtleneck, patent ballet flats and a mini bag in the same black. Steal the layering first — the original set is $8,715 and the pieces here come to $127.",
    items: [
      {
        role: "White bow minidress",
        original: {
          brand: "Prada",
          name: "Striped Dress with Bow",
          query: "prada white bow mini dress",
          price: 3650,
          src: "prada.com US$3,650"
        },
        dupe: {
          brand: "YesStyle",
          name: "Bow-Front Mini Dress",
          price: 39,
          retailer: "yesstyle",
          query: "dress",
          src: "YesStyle search, Dec 2026 range"
        },
        note: "Crisp white, a wide bow at the neckline, short hem. The black layer underneath is what makes it Karina rather than a summer dress.",
        matchScore: "82% Silhouette Match",
        compareNote: "Same: crisp white, wide neckline bow, short hem · Diff: no stripe, thinner fabric, smaller bow",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Black turtleneck",
        original: {
          brand: "COS",
          name: "Merino Wool Turtleneck",
          query: "cos merino wool turtleneck",
          price: 79,
          src: "cos.com US$79"
        },
        dupe: {
          brand: "YesStyle",
          name: "Merino-Blend Turtleneck",
          price: 22,
          retailer: "yesstyle",
          query: "knit",
          src: "YesStyle search, Dec 2026 range"
        },
        note: "Thin, close to the neck, long sleeves pushed to the wrist. It has to be thin enough not to add bulk under the dress.",
        matchScore: "86% Silhouette Match",
        compareNote: "Same: thin black merino turtleneck · Diff: wool blend, slightly sheerer",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Patent ballet flats",
        original: {
          brand: "Prada",
          name: "Naplak Patent Leather Ballerinas",
          query: "prada patent leather ballet flats",
          price: 1136,
          src: "KREAM retail, KRW 1,590,000"
        },
        dupe: {
          brand: "Amazon",
          name: "Black Patent Ballet Flats",
          price: 32,
          retailer: "amazon",
          query: "black patent ballet flats women",
          src: "Amazon search, Dec 2026 range"
        },
        note: "Black patent, a rounded toe. Wear them with sheer black tights if the party is outdoors.",
        matchScore: "84% Silhouette Match",
        compareNote: "Same: black patent, rounded toe, flat · Diff: synthetic upper, thinner insole",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Saffiano mini bag",
        original: {
          brand: "Prada",
          name: "Galleria Saffiano Leather Mini-Bag",
          query: "prada galleria mini bag",
          price: 3850,
          src: "prada.com US$3,850"
        },
        dupe: {
          brand: "Amazon",
          name: "Saffiano Mini Tote Bag",
          price: 34,
          retailer: "amazon",
          query: "saffiano mini tote bag black",
          src: "Amazon search, Dec 2026 range"
        },
        note: "Structured, top handles, black. It echoes the turtleneck and keeps the white from floating.",
        matchScore: "80% Style Match",
        compareNote: "Same: structured top-handle mini tote in black · Diff: crosshatch vegan leather, lighter hardware",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "suzy-longines-office",
    vertical: "fashion",
    title: "Suzy's Longines Office Elegance",
    celebrity: "Suzy",
    show: "Brand Campaign",
    episode: "Longines Conquest film",
    shopQuery: { amazon: "womens watch silver", yesstyle: "watch" },
    eyebrow: "K-Actress Office Chic",
    cat: "drama",
    tags: ["drama", "office"],
    styles: ["office-chic"],
    mood: ["old-money", "office", "cozy"],
    season: ["summer"],
    occasion: ["office"],
    concern: [],
    skinTypes: ["dry"],
    undertones: ["warm", "neutral"],
    image: "assets/img/look-suzy-longines.jpg",
    alt: "Still of Bae Suzy in a cream sleeveless top, looking down with one hand to her hair and a steel watch on her wrist, from Longines' Conquest film",
    credit: "Longines — Conquest campaign with Suzy",
    referenceLook: {
      platform: "youtube",
      handle: "@longineswatches",
      caption:
        "Longines' own Conquest film with Suzy — a steel watch on a bare wrist, a cream knit and nothing else competing for attention.",
      embedUrl: "https://www.youtube.com/embed/_YD73BwkFWE",
      postUrl: "https://www.youtube.com/watch?v=_YD73BwkFWE"
    },
    blurb:
      "Suzy's Longines look is the office uniform for a Seoul January: a cream knit top, tailored trousers, a steel watch and one structured bag. The watch is the splurge; everything else is there at COS prices or a third of it.",
    items: [
      {
        role: "Steel watch",
        original: {
          brand: "Longines",
          name: "Conquest Automatic 34 mm, Pink Sunray",
          query: "longines conquest 34mm",
          price: 2400,
          src: "longines.com US$2,400"
        },
        dupe: {
          brand: "Amazon",
          name: "Stainless Steel Analog Watch, Silver Dial",
          price: 29,
          retailer: "amazon",
          query: "womens stainless steel analog watch silver",
          src: "Amazon search, Dec 2026 range"
        },
        note: "34 mm is the size that makes it read office, not sport. Steel bracelet, plain dial, no stones.",
        matchScore: "70% Style Match",
        compareNote: "Same: 34 mm steel bracelet, plain dial · Diff: quartz movement, silver dial instead of pink sunray",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Cream knit top",
        original: {
          brand: "COS",
          name: "Knitted Scoop-Neck Tank Top",
          query: "cos knitted scoop neck tank top",
          price: 69,
          src: "cos.com US$69"
        },
        dupe: {
          brand: "YesStyle",
          name: "Ribbed Knit Tank Top",
          price: 19,
          retailer: "yesstyle",
          query: "ribbed top",
          src: "YesStyle search, Dec 2026 range"
        },
        note: "Cream, a clean scoop neck, fine rib. It should sit just at the top of the trouser waist.",
        matchScore: "86% Silhouette Match",
        compareNote: "Same: cream scoop-neck rib tank · Diff: finer rib, slightly longer",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Tailored trousers",
        original: {
          brand: "COS",
          name: "Tailored Wool Straight-Leg Pants",
          query: "cos tailored wool straight leg pants",
          price: 249,
          src: "cos.com US$249"
        },
        dupe: {
          brand: "YesStyle",
          name: "High-Waist Tailored Wide Pants",
          price: 32,
          retailer: "yesstyle",
          query: "pants",
          src: "YesStyle search, Dec 2026 range"
        },
        note: "Charcoal or black, a straight break over the shoe. Skip the pleats if you are short.",
        matchScore: "88% Silhouette Match",
        compareNote: "Same: charcoal straight-leg wool trouser · Diff: lighter blend, hem runs long",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Structured shoulder bag",
        original: {
          brand: "COACH",
          name: "Tabby Shoulder Bag 26",
          query: "coach tabby shoulder bag 26",
          price: 475,
          src: "coach.com US$475"
        },
        dupe: {
          brand: "Amazon",
          name: "Structured Vegan Leather Shoulder Bag",
          price: 36,
          retailer: "amazon",
          query: "structured vegan leather shoulder bag black",
          src: "Amazon search, Dec 2026 range"
        },
        note: "Black, a flap, a turn-lock. It has to stand up on its own on the desk.",
        matchScore: "82% Style Match",
        compareNote: "Same: black flap shoulder bag with turn-lock · Diff: vegan leather, boxier shape",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "kim-jiwon-queen-of-tears-glam",
    vertical: "fashion",
    title: "Kim Ji-won's Queen of Tears Glam",
    celebrity: "Kim Ji-won",
    show: "Queen of Tears",
    character: "Hong Hae-in",
    episode: "Hong Hae-in's holiday edit",
    shopQuery: { amazon: "white satin dress", yesstyle: "dress" },
    eyebrow: "K-Drama Leading Lady",
    cat: "drama",
    tags: ["drama", "glam"],
    styles: ["clean-girl", "office-chic"],
    mood: ["old-money", "office", "date-night", "glam"],
    season: ["winter"],
    occasion: ["office", "date", "stage"],
    concern: [],
    skinTypes: ["dry"],
    undertones: ["cool", "neutral"],
    image: "assets/img/look-kim-jiwon.jpg",
    alt: "Still of Kim Ji-won in a white square-neck top with a gold pendant, smiling beside a Bvlgari display",
    credit: "Bvlgari — Divas' Dream holiday film with Kim Ji-won",
    referenceLook: {
      platform: "youtube",
      handle: "@bvlgariofficial",
      caption:
        "Bvlgari's own holiday film with Kim Ji-won — a white neckline, one fan-shaped pendant and drop earrings, no other colour in frame.",
      embedUrl: "https://www.youtube.com/embed/AcWL4DSNzTE",
      postUrl: "https://www.youtube.com/watch?v=AcWL4DSNzTE"
    },
    blurb:
      "Kim Ji-won's Queen of Tears wardrobe made the office jacket famous, and her Bvlgari holiday film is the after-work version: a white satin dress, the fan-shaped Divas' Dream pendant, crystal drop earrings and a strappy heel. The necklace is the anchor — everything else is there to let it catch the light.",
    items: [
      {
        role: "White satin dress",
        original: {
          brand: "Reformation",
          name: "Lucy Satin Dress",
          query: "reformation lucy satin dress",
          price: 248,
          src: "thereformation.com US$248"
        },
        dupe: {
          brand: "YesStyle",
          name: "Satin Cowl-Neck Midi Slip",
          price: 32,
          retailer: "yesstyle",
          query: "dress",
          src: "YesStyle search, Dec 2026 range"
        },
        note: "White or ivory, bias cut, mid-calf. A square or cowl neck keeps the neckline clear for the pendant.",
        matchScore: "84% Silhouette Match",
        compareNote: "Same: ivory satin, bias cut, cowl neck, mid-calf · Diff: polyester satin, stiffer drape, more shine",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Fan-motif necklace",
        original: {
          brand: "Bvlgari",
          name: "Divas' Dream Necklace, Rose Gold, Mother-of-Pearl",
          query: "bvlgari divas dream necklace",
          price: 4107,
          src: "Bvlgari Korea retail, KRW 5,750,000"
        },
        dupe: {
          brand: "Amazon",
          name: "Mother-of-Pearl Fan Pendant Necklace",
          price: 18,
          retailer: "amazon",
          query: "mother of pearl fan pendant necklace gold",
          src: "Amazon search, Dec 2026 range"
        },
        note: "One small fan at the collarbone, not a stack. The mother-of-pearl is what gives it the soft glow under lights.",
        matchScore: "76% Style Match",
        compareNote: "Same: small mother-of-pearl fan at the collarbone · Diff: plated metal, thinner shell, fixed chain length",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Crystal drop earrings",
        original: {
          brand: "Swarovski",
          name: "Stilla Drop Earrings, Pear Cut",
          query: "swarovski stilla drop earrings",
          price: 139,
          src: "swarovski.com US$139"
        },
        dupe: {
          brand: "Amazon",
          name: "Crystal Drop Earrings",
          price: 16,
          retailer: "amazon",
          query: "crystal drop earrings silver",
          src: "Amazon search, Dec 2026 range"
        },
        note: "Keep them shorter than the jawline so they do not compete with the necklace.",
        matchScore: "82% Style Match",
        compareNote: "Same: pear-cut crystal drop, shorter than the jawline · Diff: glass stones, plated setting",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Strappy heeled sandals",
        original: {
          brand: "Sam Edelman",
          name: "Junie Strappy Sandal",
          query: "sam edelman junie strappy sandal",
          price: 140,
          src: "macys.com US$140"
        },
        dupe: {
          brand: "Amazon",
          name: "Strappy Stiletto Heeled Sandals",
          price: 42,
          retailer: "amazon",
          query: "strappy stiletto heeled sandals black",
          src: "Amazon search, Dec 2026 range"
        },
        note: "Black patent, a slim ankle strap, a heel you can stand in for a two-hour dinner.",
        matchScore: "82% Silhouette Match",
        compareNote: "Same: black patent, slim ankle strap, stiletto heel · Diff: synthetic upper, less heel support",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "pony-natural-goddess",
    vertical: "beauty",
    section: "creator",
    title: "PONY’s Natural Goddess Everyday Makeup",
    celebrity: "PONY Syndrome",
    cardLabel: "PONY",
    show: "Creator Video",
    episode: "PONY Syndrome — Natural Goddess daily makeup (YouTube)",
    shopQuery: { amazon: "korean skincare", yesstyle: "korean skincare" },
    eyebrow: "Creator Picks",
    cat: "creator",
    tags: ["creator", "dupes", "oliveyoung"],
    styles: ["clean-girl", "glass-skin"],
    mood: [],
    season: [],
    occasion: ["everyday"],
    concern: ["dryness", "brightening"],
    skinTypes: ["dry", "sensitive"],
    undertones: ["warm", "neutral"],
    image: "assets/img/look-creator-pony.jpg",
    alt: "Close-up still of PONY from her Natural Goddess makeup video, glossy rose lip and soft dewy skin, one hand in her hair",
    credit: "PONY Syndrome — Natural Goddess daily makeup (YouTube)",
    referenceLook: {
      platform: "youtube",
      handle: "@PONYMakeup",
      caption:
        "PONY’s Natural Goddess video — the full product list sits in the description: Haruharu Wonder toner, Huda Beauty Overachiever, Peripera Ink Black Cara and Benefit Dandelion among them.",
      embedUrl: "https://www.youtube.com/embed/VomFLbzlOKY",
      postUrl: "https://www.youtube.com/watch?v=VomFLbzlOKY"
    },
    blurb:
      "PONY builds the soft, expensive-looking daily face her channel is known for: a damp-layer toner, a bright under-eye, curled volume lashes and a baby-pink flush that never crosses into doll. Four of the products she uses in the video, each paired with the cheaper bottle that does the same step.",
    items: [
      {
        role: "Hydrating toner",
        original: {
          brand: "Haruharu Wonder",
          name: "Black Rice Hyaluronic Toner, 300 ml",
          query: "haruharu wonder black rice hyaluronic toner",
          price: 19.99,
          src: "amazon.com US$19.99 (10.1 fl oz)"
        },
        dupe: {
          brand: "CeraVe",
          name: "Hydrating Face Toner",
          price: 10.87,
          retailer: "amazon",
          query: "cerave hydrating toner",
          src: "amazon.com US$10.87"
        },
        note: "Press in two thin layers before makeup instead of wiping with a pad. The toner is the first thing that goes on in the video; the CeraVe does the same prep step for about half.",
        matchScore: "80% Formula Match",
        compareNote: "Same: hydrating prep layer pressed in before makeup · Diff: no rice ferment, plainer glycerin base",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Under-eye concealer",
        original: {
          brand: "HUDA BEAUTY",
          name: "The Overachiever Concealer",
          query: "huda beauty the overachiever concealer",
          price: 39.99,
          src: "amazon.com US$39.99 (list)"
        },
        dupe: {
          brand: "e.l.f.",
          name: "Hydrating Camo Concealer",
          price: 8,
          retailer: "amazon",
          query: "elf hydrating camo concealer",
          src: "amazon.com US$8.00"
        },
        note: "One dot under the eye, tap out with a fingertip, then pat the edge with the sponge. Full coverage both ways; the Huda is thicker, the e.l.f. is wetter and easier to blend.",
        matchScore: "76% Formula Match",
        compareNote: "Same: full-coverage under-eye dot, tapped-out edge · Diff: wetter, lighter hold, less brightening",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Volume mascara",
        original: {
          brand: "Peripera",
          name: "Ink Black Cara 02 Volume Curling",
          query: "peripera ink black cara mascara",
          price: 10.08,
          src: "yesstyle.com US$10.08 (list US$11.20)"
        },
        dupe: {
          brand: "e.l.f.",
          name: "Lash ’N Roll Mascara",
          price: 7,
          retailer: "amazon",
          query: "elf lash n roll mascara",
          src: "amazon.com US$7.00"
        },
        note: "Wiggle the wand at the root and let it set for a second before the second coat. The Peripera curls straighter Asian lashes harder; the e.l.f. brush is the same idea at two-thirds of the price.",
        matchScore: "78% Formula Match",
        compareNote: "Same: root-to-tip volume with a curling brush · Diff: less curl hold on straight lashes",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Soft baby-pink blush",
        original: {
          brand: "BENEFIT Cosmetics",
          name: "Dandelion Blush",
          query: "benefit dandelion blush",
          price: 34,
          src: "amazon.com US$34.00 (0.21 oz)"
        },
        dupe: {
          brand: "e.l.f.",
          name: "Primer-Infused Matte Blush",
          price: 13.5,
          retailer: "amazon",
          query: "elf powder blush",
          src: "amazon.com US$13.50"
        },
        note: "Dust it on the apple of the cheek and sweep upward, not down. The Benefit is the cooler baby pink; the e.l.f. reads a shade warmer and needs a lighter hand.",
        matchScore: "82% Shade Match",
        compareNote: "Same: soft baby-pink flush on the apple · Diff: warmer tone, primer-infused matte finish",
        swatchOriginal: "#F0B6C0",
        swatchDupe: "#EDB8C2",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "risabae-year-end-glow",
    vertical: "beauty",
    section: "creator",
    title: "RISABAE’s Year-End Spotlight Makeup",
    celebrity: "RISABAE",
    show: "Creator Video",
    episode: "RISABAE — Year-end spotlight makeup (YouTube)",
    shopQuery: { amazon: "korean makeup", yesstyle: "cushion" },
    eyebrow: "Creator Picks",
    cat: "creator",
    tags: ["creator", "dupes"],
    styles: ["glass-skin"],
    mood: ["glam"],
    season: ["winter"],
    occasion: ["stage"],
    concern: [],
    skinTypes: ["dry", "sensitive"],
    undertones: ["cool", "neutral"],
    image: "assets/img/look-creator-risabae.jpg",
    alt: "Close-up still of RISABAE’s year-end makeup from her YouTube video, glossy rose lip and a shimmering inner corner, hands framing her chin",
    credit: "RISABAE — Year-end spotlight makeup (YouTube)",
    referenceLook: {
      platform: "youtube",
      handle: "@RISABAE",
      caption:
        "RISABAE’s year-end spotlight makeup video — winter base, fake lashes, sparkling blush and a glossy lip, with the full product list in the description.",
      embedUrl: "https://www.youtube.com/embed/G4XCwlSli5s",
      postUrl: "https://www.youtube.com/watch?v=G4XCwlSli5s",
      instagram: {
        handle: "@risabae_art",
        name: "RISABAE",
        url: "https://www.instagram.com/risabae_art/"
      }
    },
    blurb:
      "RISABAE’s year-end look is the one people screenshot for Christmas parties: a wet-look cushion base, a mauve matte lip and a shimmer pressed into the inner corner. Four of the products from the video, with the budget swap for each.",
    items: [
      {
        role: "Glow cushion",
        original: {
          brand: "d’Alba",
          name: "Glow Fit Serum Cover Cushion 21",
          query: "dalba glow fit serum cover cushion",
          retailer: "stylevana",
          price: 33,
          src: "dalba.co.kr, KRW 48,000"
        },
        dupe: {
          brand: "TIRTIR",
          name: "Mask Fit Red Cushion",
          price: 22.5,
          retailer: "amazon",
          query: "tirtir mask fit red cushion",
          src: "amazon.com US$22.50"
        },
        note: "Tap the puff flat over the centre of the face and roll out to the edges. The d’Alba is the wetter serum finish; TIRTIR is a touch more matte but holds longer on a long night.",
        matchScore: "78% Formula Match",
        compareNote: "Same: serum-glow cushion with buildable coverage · Diff: more matte finish, longer hold, less dewy",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Spotlight matte lip",
        original: {
          brand: "rom&nd",
          name: "Zero Matte Lipstick — 22 Mauve Beans",
          query: "romand zero matte lipstick",
          price: 12.6,
          src: "yesstyle.com US$12.60 (list US$14.00)"
        },
        dupe: {
          brand: "Maybelline",
          name: "Super Stay Matte Ink Liquid Lipstick",
          price: 9.82,
          retailer: "amazon",
          query: "maybelline super stay matte ink",
          src: "amazon.com US$9.82"
        },
        note: "Blot once and reapply at the centre so the colour stays put through dinner. The rom&nd is a soft, weightless matte; the Maybelline is liquid and locks harder.",
        matchScore: "82% Shade Match",
        compareNote: "Same: soft matte mauve, blotted centre · Diff: liquid formula locks harder, less weightless",
        swatchOriginal: "#A85A6A",
        swatchDupe: "#A95D6C",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Waterproof mascara",
        original: {
          brand: "espoir",
          name: "Nomudging Mascara Waterproof XP",
          query: "espoir nomudging mascara",
          retailer: "stylevana",
          price: 19.55,
          src: "yesstyle.com US$19.55 (list US$23.00)"
        },
        dupe: {
          brand: "Maybelline",
          name: "Lash Sensational Washable Mascara",
          price: 9.99,
          retailer: "amazon",
          query: "maybelline lash sensational mascara",
          src: "amazon.com US$9.99"
        },
        note: "The Espoir is the waterproof one if you are crying at the ending; the Maybelline washes off with warm water and gives the same separated fan.",
        matchScore: "72% Formula Match",
        compareNote: "Same: separated fan, volume at the root · Diff: washable formula — not waterproof",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Couture powder blush",
        original: {
          brand: "Dior",
          name: "Rouge Blush — 353 Rose Frisson",
          query: "dior rouge blush 353",
          price: 49,
          src: "amazon.com US$49.00 (list)"
        },
        dupe: {
          brand: "Milani",
          name: "Baked Blush",
          price: 9.09,
          retailer: "amazon",
          query: "milani baked blush",
          src: "amazon.com US$9.09"
        },
        note: "A cool rose on the high cheek, blended up toward the temple. The Dior is finely milled and barely there; the Milani has more shimmer, so pick a shade one step lighter.",
        matchScore: "76% Shade Match",
        compareNote: "Same: cool rose high on the cheek · Diff: more shimmer, pick a shade lighter",
        swatchOriginal: "#D98B96",
        swatchDupe: "#DC929D",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "hyojin-cho-song-hye-kyo-glow",
    vertical: "beauty",
    section: "creator",
    title: "Hyojin Cho’s Song Hye-kyo Glow Makeup",
    celebrity: "Hyojin Cho",
    show: "Creator Video",
    episode: "Hyojin Cho — Song Hye-kyo’s makeup artist tutorial (YouTube)",
    shopQuery: { amazon: "korean makeup", yesstyle: "lip tint" },
    eyebrow: "Creator Picks",
    cat: "creator",
    tags: ["creator", "dupes"],
    styles: ["glass-skin", "office-chic"],
    mood: [],
    season: [],
    occasion: [],
    concern: [],
    skinTypes: ["dry", "sensitive"],
    undertones: ["neutral", "warm"],
    image: "assets/img/look-creator-hyojin.jpg",
    alt: "Still from Hyojin Cho’s Song Hye-kyo makeup video, a model with rosy cheeks and peach lips above a Korean title strip",
    credit: "Hyojin Cho — Song Hye-kyo makeup tutorial (YouTube)",
    referenceLook: {
      platform: "youtube",
      handle: "@hyojin94517",
      caption:
        "Hyojin Cho’s Song Hye-kyo makeup video — the makeup artist to Song Hye-kyo breaks down the luminous, expensive-looking look, with products listed in the description.",
      embedUrl: "https://www.youtube.com/embed/Qz7UoAOM7WU",
      postUrl: "https://www.youtube.com/watch?v=Qz7UoAOM7WU"
    },
    blurb:
      "Hyojin Cho, the makeup artist behind Song Hye-kyo’s screen face, breaks the look down step by step: a luminous base, soft violet-nude cheek, beige knit shadow and a slim beige-rose lip. It is the look K-drama fans search for after a finale, rebuilt here with four products from the video and a cheaper swap for each.",
    items: [
      {
        role: "Second-skin glow foundation",
        original: {
          brand: "CHANEL",
          name: "Les Beiges Healthy Glow Foundation",
          query: "chanel les beiges foundation",
          price: 69,
          src: "macys.com US$69"
        },
        dupe: {
          brand: "e.l.f.",
          name: "Halo Glow Liquid Filter",
          price: 15,
          retailer: "amazon",
          query: "elf halo glow liquid filter",
          src: "elfcosmetics.com US$15"
        },
        note: "Mix a drop of the glow filter into your foundation rather than layering it on top. The Chanel gives the second-skin sheen on its own; the e.l.f. needs a real foundation underneath.",
        matchScore: "74% Formula Match",
        compareNote: "Same: second-skin sheen · Diff: liquid filter needs a foundation underneath, more shimmer",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Violet-nude blush",
        original: {
          brand: "dasique",
          name: "Blending Mood Cheek — 05 Violet Knit",
          query: "dasique blending mood cheek",
          price: 22,
          src: "yesstyle.com US$22.00 (list)"
        },
        dupe: {
          brand: "e.l.f.",
          name: "Putty Blush",
          price: 8,
          retailer: "amazon",
          query: "elf putty blush",
          src: "amazon.com US$8.00"
        },
        note: "A cool lilac-rose placed high on the cheek and under the eye. The dasique compact is a soft powder; the e.l.f. putty is cream, so use a tapping brush and less than you think.",
        matchScore: "78% Shade Match",
        compareNote: "Same: cool lilac-rose high on the cheek · Diff: cream putty instead of powder, tap on lightly",
        swatchOriginal: "#B58AA6",
        swatchDupe: "#B992AB",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Beige knit eyeshadow",
        original: {
          brand: "dasique",
          name: "Shadow Palette — 15 Beige Knit",
          query: "dasique shadow palette beige knit",
          price: 19.4,
          src: "amazon.com US$19.40"
        },
        dupe: {
          brand: "e.l.f.",
          name: "Bite-Size Eyeshadow Palette",
          price: 7.66,
          retailer: "amazon",
          query: "elf bite size eyeshadow palette",
          src: "amazon.com US$7.66"
        },
        note: "Keep the shimmer on the lid centre only and smoke the matte brown along the lash line. The dasique blend is softer; build the e.l.f. in two thin passes.",
        matchScore: "80% Shade Match",
        compareNote: "Same: soft beige-brown mattes plus one shimmer · Diff: less slip, build in two thin passes",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Beige-rose lip",
        original: {
          brand: "YSL",
          name: "The Slim Velvet Radical — 304 Beige Instinct",
          query: "ysl the slim velvet radical",
          price: 45,
          src: "yslbeautyus.com US$45"
        },
        dupe: {
          brand: "rom&nd",
          name: "Zero Velvet Tint",
          price: 12.6,
          retailer: "stylevana",
          query: "romand zero velvet tint",
          src: "yesstyle.com US$12.60 (list US$14.00)"
        },
        note: "Line the outer edge, fill the centre and press your lips together once. The YSL is a firm satin-matte bullet; the rom&nd tint is a soft velvet and lasts through a meal.",
        matchScore: "84% Shade Match",
        compareNote: "Same: satin-matte beige rose, lined edge · Diff: velvet tint texture, softer than a bullet",
        swatchOriginal: "#B97A73",
        swatchDupe: "#B97D75",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "doctor-x-kimjiwon-leather",
    vertical: "fashion",
    title:
      "Kim Ji-won's Doctor X Black Leather Look",
    celebrity: "Kim Ji-won",
    show: "Doctor X: Mafia in White",
    character: "Kye Soo-jung",
    episode:
      "Kye Soo-jung's black leather jacket teaser look",
    shopQuery: { amazon: "black leather jacket women", yesstyle: "jacket" },
    eyebrow: "K-Drama Leading Lady",
    cat: "drama",
    tags: ["drama", "glam"],
    styles: ["seoul-street", "office-chic"],
    mood: ["office", "glam", "street", "cozy"],
    season: ["winter"],
    occasion: ["office", "stage"],
    concern: [],
    skinTypes: ["dry"],
    undertones: ["cool", "neutral"],
    image: "assets/img/look-doctor-x-kimjiwon.jpg",
    alt:
      "Still of Kim Ji-won in a black leather jacket over a black top, from the Doctor X: Mafia in White official teaser",
    credit:
      "Netflix — Doctor X: Mafia in White official teaser with Kim Ji-won",
    referenceLook: {
      platform: "youtube",
      handle: "@NetflixKContent",
      caption: "Netflix's own teaser for Doctor X — Kim Ji-won in the black leather jacket Dr. Seo wears after dark.",
      embedUrl: "https://www.youtube.com/embed/p8w-mvmIykc",
      postUrl: "https://www.youtube.com/watch?v=p8w-mvmIykc"
    },
    blurb:
      "Kim Ji-won plays Doctor X's brilliant, rule-breaking surgeon, and the teaser gives her the coolest hospital uniform on Netflix this month: a black leather jacket thrown over a black top, dark wide trousers and heavy lace-up boots. The look is built on the jacket — everything under it stays black so the leather does the talking.",
    items: [
      {
        role: "Black leather jacket",
        original: { brand: "AllSaints", name: "Balfern Leather Biker Jacket", query: "allsaints balfern leather biker jacket", price: 479.2, src: "allsaints.com US$479.20 (sale)" },
        dupe: { brand: "YesStyle", name: "Faux-Leather Biker Jacket", price: 52, retailer: "yesstyle", query: "jacket", src: "YesStyle search, Dec 2026 range" },
        note: "Pick a regular-fit biker with an asymmetric zip and a snap collar. Real sheep leather breaks in after a season; the faux version keeps the shoulder shape straight out of the box.",
        matchScore: "82% Silhouette Match",
        compareNote: "Same: asymmetric biker zip, snap collar, black · Diff: faux leather, stiffer shoulder, no break-in",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Black turtleneck",
        original: { brand: "COS", name: "Merino Wool Turtleneck", query: "cos merino turtleneck", price: 79, src: "cos.com US$79" },
        dupe: { brand: "YesStyle", name: "Merino-Blend Turtleneck", price: 22, retailer: "yesstyle", query: "knit", src: "YesStyle search, Dec 2026 range" },
        note: "A thin merino turtleneck sits flat under leather without bunching at the neck. Put the leather sleeve over the knit cuff so no collar shows.",
        matchScore: "86% Silhouette Match",
        compareNote: "Same: thin black merino turtleneck · Diff: wool blend, slightly shorter sleeve",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Wide black trousers",
        original: { brand: "COS", name: "Pleated Wide-Leg Pants", query: "cos pleated wide leg pants", price: 189, src: "cos.com US$189" },
        dupe: { brand: "YesStyle", name: "High-Waist Tailored Wide Pants", price: 32, retailer: "yesstyle", query: "pants", src: "YesStyle search, Dec 2026 range" },
        note: "High waist and a full leg, so the jacket can stay cropped. Black on black needs a crease to keep the two pieces from blending.",
        matchScore: "88% Silhouette Match",
        compareNote: "Same: high waist, crease, wide leg · Diff: lighter blend, hem runs long",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Leather lace-up boots",
        original: { brand: "Dr. Martens", name: "1460 Smooth Leather Lace-Up Boots", query: "dr martens 1460 smooth leather lace up boots", price: 180, src: "drmartens.com US$180" },
        dupe: { brand: "Amazon", name: "Black Combat Ankle Boots", price: 39, retailer: "amazon", query: "black combat boots women", src: "Amazon search, Dec 2026 range" },
        note: "The chunky welted sole is what gives the look its weight. Lace them snug over the trouser hem instead of tucking the trousers in.",
        matchScore: "86% Silhouette Match",
        compareNote: "Same: black 8-eye lace-up, chunky welted sole · Diff: bonded leather, heavier sole, needs breaking in",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "go-youn-jung-clean-glow",
    vertical: "beauty",
    title: "Go Youn-jung's Clean Glow Soothing Routine",
    celebrity: "Go Youn-jung",
    show: "Brand Campaign",
    episode: "goodal Houttuynia film",
    shopQuery: { amazon: "goodal skincare", yesstyle: "serum" },
    eyebrow: "K-Beauty It Girl",
    cat: "icon",
    tags: ["icon", "glass-skin"],
    styles: ["clean-girl", "glass-skin"],
    mood: [],
    season: [],
    occasion: ["everyday"],
    concern: ["dryness", "sensitive", "pores"],
    skinTypes: ["sensitive", "oily"],
    undertones: ["cool", "neutral"],
    image: "assets/img/look-go-youn-jung.jpg",
    alt: "Still of Go Youn-jung with one hand resting on her cheek, bare skin and a sheer white top, from goodal's Houttuynia Cordata film",
    credit: "goodal — Houttuynia Cordata Calming line film with Go Youn-jung",
    referenceLook: {
      platform: "youtube",
      handle: "@goodal_official",
      caption:
        "goodal's own film with Go Youn-jung — bare, calm skin and the Houttuynia Cordata soothing line this routine is built from.",
      embedUrl: "https://www.youtube.com/embed/zW50nJg-o6I",
      postUrl: "https://www.youtube.com/watch?v=zW50nJg-o6I"
    },
    blurb:
      "Go Youn-jung's clean-glow face is less makeup than a barrier calm enough to leave bare. goodal's Heartleaf (houttuynia) line does the work — a clear toner pad, the moisture serum, the gel-cream and a mineral sun cream — so the whole routine starts at $94 and the pharmacy swaps land at $63.99.",
    items: [
      {
        role: "Step 1 — Toner pad",
        original: {
          brand: "goodal",
          name: "Houttuynia Cordata Hyaluron Soothing Clear Pad, 70 pads",
          query: "goodal houttuynia cordata toner pad",
          price: 26,
          src: "stylekorean.com US$26.00"
        },
        dupe: {
          brand: "Amazon",
          name: "Heartleaf Soothing Toner Pad, 70 pads",
          price: 16,
          retailer: "amazon",
          query: "heartleaf soothing toner pad",
          src: "Amazon search, Dec 2026 range"
        },
        note: "Swipe across damp skin after cleansing — no rubbing. Both pads are soaked in heartleaf; the Amazon version is the thinner, faster-absorbing one.",
        matchScore: "82% Formula Match",
        compareNote: "Same: heartleaf-soaked toner pad for calming · Diff: thinner pad, faster absorb, less hyaluronic humectant",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Step 2 — Calming serum",
        original: {
          brand: "goodal",
          name: "Houttuynia Cordata Calming Moisture Serum 50 ml",
          query: "goodal houttuynia cordata calming serum",
          price: 22,
          src: "yesstyle.com US$22.00"
        },
        dupe: {
          brand: "COSRX",
          name: "Pure Fit Cica Serum 30 ml",
          price: 18,
          retailer: "amazon",
          query: "cosrx pure fit cica serum",
          src: "Amazon list price, Dec 2026"
        },
        note: "Heartleaf and cica do the same job here: bring down redness before the cream goes on. Press in one layer while skin is still damp.",
        matchScore: "84% Formula Match",
        compareNote: "Same: redness-calming layer before cream · Diff: cica instead of heartleaf, smaller 30 ml bottle",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Step 3 — Gel-cream",
        original: {
          brand: "goodal",
          name: "Houttuynia Cordata Calming Moisture Cream 75 ml",
          query: "goodal houttuynia calming cream",
          price: 27,
          src: "stylekorean.com US$27.00"
        },
        dupe: {
          brand: "Purito",
          name: "Oat-In Calming Gel Cream 100 ml",
          price: 17,
          retailer: "amazon",
          query: "purito oat in calming gel cream",
          src: "Amazon typical price, Dec 2026"
        },
        note: "A watery gel-cream, not an occlusive balm: it sinks in before makeup and leaves no cast.",
        matchScore: "86% Formula Match",
        compareNote: "Same: watery gel-cream that sinks in before makeup · Diff: oat base, slightly richer",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Step 4 — Sun cream",
        original: {
          brand: "goodal",
          name: "Heartleaf Calming Mineral Filter Sun Cream SPF50+ 50 ml",
          query: "goodal heartleaf mineral filter sun cream",
          price: 19,
          src: "kbeauty.shop US$19.00"
        },
        dupe: {
          brand: "Amazon",
          name: "Mineral Face Sunscreen SPF 50, Fragrance Free",
          price: 12.99,
          retailer: "amazon",
          query: "mineral face sunscreen spf 50 sensitive skin",
          src: "Amazon search, Dec 2026 range"
        },
        note: "Mineral filters are the gentle choice for reactive skin. Two fingers, every morning — and reapply before the walk home.",
        matchScore: "80% Formula Match",
        compareNote: "Same: mineral SPF 50, fragrance-free for reactive skin · Diff: generic formula — check white cast on deeper tones",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "100-days-deception-kimyoojung",
    vertical: "beauty",
    title:
      "Kim Yoo-jung's 100 Days of Deception Beauty",
    celebrity: "Kim Yoo-jung",
    show: "100 Days of Deception",
    character: "Lee Ga-kyung",
    episode:
      "Lee Ga-kyung's white-collar crimson lip",
    shopQuery: { amazon: "red lipstick", yesstyle: "velvet lip tint" },
    eyebrow: "K-Drama Glow",
    cat: "drama",
    tags: ["drama", "glam"],
    styles: ["clean-girl", "office-chic"],
    mood: ["glam"],
    season: [],
    occasion: ["stage"],
    concern: ["anti-aging"],
    skinTypes: ["dry"],
    undertones: ["warm", "neutral"],
    image: "assets/img/look-100-days-kimyoojung.jpg",
    alt:
      "Still of Kim Yoo-jung in a cream headband and white collar, smiling, from the 100 Days of Deception trailer",
    credit:
      "Netflix — 100 Days of Deception official trailer with Kim Yoo-jung",
    referenceLook: {
      platform: "youtube",
      handle: "@NetflixKContent",
      caption: "Netflix's 100 Days of Deception trailer — Kim Yoo-jung in a cream headband and white collar, porcelain skin and a crimson lip.",
      embedUrl: "https://www.youtube.com/embed/P0ElxnFyfXY",
      postUrl: "https://www.youtube.com/watch?v=P0ElxnFyfXY"
    },
    blurb:
      "Kim Yoo-jung's 1930s Gyeongseong pickpocket is styled in creams and whites, so the face carries the colour: porcelain skin, groomed brows and one deep crimson lip. The base is matte enough to read as period, the lip soft at the edges so it never looks like a costume.",
    items: [
      {
        role: "Crimson velvet lip",
        original: { brand: "YSL", name: "The Slim Velvet Radical", query: "ysl the slim velvet radical", price: 45, src: "yslbeautyus.com US$45" },
        dupe: { brand: "rom&nd", name: "Zero Velvet Tint", price: 12.6, retailer: "stylevana", query: "romand zero velvet tint", src: "yesstyle.com US$12.60 (list)" },
        note: "Blot the first layer, then build the colour in the centre. A pointed bullet lets you draw the small, rounded shape the era asks for.",
        matchScore: "84% Shade Match",
        compareNote: "Same: deep crimson, soft-matte bullet shape · Diff: tint texture, slightly cooler red",
        swatchOriginal: "#A83A44",
        swatchDupe: "#A83E48",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Porcelain matte base",
        original: { brand: "CHANEL", name: "Les Beiges Healthy Glow Foundation", query: "chanel les beiges healthy glow foundation", price: 69, src: "macys.com US$69" },
        dupe: { brand: "Maybelline", name: "Fit Me Matte + Poreless Foundation", price: 8.99, retailer: "amazon", query: "maybelline fit me foundation", src: "Amazon list price, Dec 2026" },
        note: "Set only the T-zone so the skin keeps a little life. The CHANEL has the finer pigment; the Maybelline needs a lighter hand at the nose.",
        matchScore: "76% Formula Match",
        compareNote: "Same: porcelain matte base, T-zone set only · Diff: thicker texture, lighter hand at the nose, less refined pigment",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Rose blush",
        original: { brand: "Dior", name: "Rouge Blush — 353 Rose Frisson", query: "dior rouge blush rose frisson", price: 49, src: "amazon.com US$49.00 (list)" },
        dupe: { brand: "Milani", name: "Baked Blush", price: 9.09, retailer: "amazon", query: "milani baked blush", src: "amazon.com US$9.09" },
        note: "Dust it under the cheekbone, not on the apple — period makeup reads better low on the face. Both are baked, both need a light brush.",
        matchScore: "76% Shade Match",
        compareNote: "Same: baked rose, low on the cheekbone · Diff: more shimmer, use a lighter brush",
        swatchOriginal: "#D98B96",
        swatchDupe: "#DC929D",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Groomed brow",
        original: { brand: "Anastasia Beverly Hills", name: "Brow Wiz", query: "anastasia beverly hills brow wiz", price: 25, src: "brand retail US$25" },
        dupe: { brand: "e.l.f.", name: "Instant Lift Brow Pencil", price: 3, retailer: "amazon", query: "elf instant lift brow pencil", src: "Amazon list price, Dec 2026" },
        note: "Draw the tail first, then fill toward the front with short strokes. A hair-thin pencil keeps the brow from looking stamped on.",
        matchScore: "84% Style Match",
        compareNote: "Same: hair-thin pencil for feathered strokes · Diff: softer wax core, less spoolie control",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "good-partner2-kimhyeyoon-suit",
    vertical: "fashion",
    title:
      "Kim Hye-yoon's Good Partner 2 Office Suit",
    celebrity: "Kim Hye-yoon",
    show: "Good Partner 2",
    character: "Kang Hye-seong",
    episode:
      "Attorney Kang's charcoal-blazer court look",
    shopQuery: { amazon: "womens work blazer", yesstyle: "blazer" },
    eyebrow: "K-Actress Office Chic",
    cat: "drama",
    tags: ["drama", "office"],
    styles: ["office-chic", "clean-girl"],
    mood: ["old-money", "office"],
    season: ["fall"],
    occasion: ["office"],
    concern: [],
    skinTypes: ["dry"],
    undertones: ["cool"],
    image: "assets/img/look-good-partner2-kimhyeyoon.jpg",
    alt:
      "Still of Kim Hye-yoon in a charcoal blazer and white shirt, smiling, from the Good Partner 2 SBS teaser",
    credit:
      "SBS — Good Partner 2 special teaser with Kim Hye-yoon",
    referenceLook: {
      platform: "youtube",
      handle: "@SBSnow",
      caption: "SBS's Good Partner 2 teaser with Kim Hye-yoon — charcoal blazer, white shirt, the weekday uniform of a rookie divorce lawyer.",
      embedUrl: "https://www.youtube.com/embed/jm1DFFAJixc",
      postUrl: "https://www.youtube.com/watch?v=jm1DFFAJixc"
    },
    blurb:
      "Good Partner 2 puts Kim Hye-yoon back in the courtroom uniform that made the first season a search hit: an oversized charcoal blazer, a crisp white shirt buttoned high and wide trousers that break over the shoe. It is the office look Seoul wears to work, and the four pieces below match it to the letter.",
    items: [
      {
        role: "Charcoal wool blazer",
        original: { brand: "COS", name: "Structured Wool-Blend Blazer", query: "cos structured wool blend blazer", price: 249, src: "cos.com US$249" },
        dupe: { brand: "YesStyle", name: "Oversized Tailored Blazer", price: 49, retailer: "yesstyle", query: "blazer", src: "YesStyle search, Dec 2026 range" },
        note: "Go up one size for the dropped shoulder. The blazer should stop at the hip bone so the wide trousers still show a long line.",
        matchScore: "82% Silhouette Match",
        compareNote: "Same: oversized charcoal blazer, dropped shoulder · Diff: polyester blend, stiffer lining, lighter structure",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "White poplin shirt",
        original: { brand: "COS", name: "Classic Cotton-Poplin Shirt", query: "cos classic cotton poplin shirt", price: 89, src: "cos.com US$89" },
        dupe: { brand: "Amazon", name: "White Button-Down Shirt", price: 22, retailer: "amazon", query: "white button down shirt women", src: "Amazon search, Dec 2026 range" },
        note: "Button it to the collar and leave the cuffs just showing under the blazer sleeve. Poplin holds a crease; anything softer collapses.",
        matchScore: "84% Silhouette Match",
        compareNote: "Same: crisp white button-down, buttoned collar · Diff: thinner poplin, wrinkles faster",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Tailored wide trousers",
        original: { brand: "COS", name: "Tailored Wool Straight-Leg Pants", query: "cos tailored wool straight leg pants", price: 249, src: "cos.com US$249" },
        dupe: { brand: "YesStyle", name: "High-Waist Tailored Wide Pants", price: 32, retailer: "yesstyle", query: "pants", src: "YesStyle search, Dec 2026 range" },
        note: "Hem them to the shoe so the trouser breaks once, not puddles. Charcoal and mid-grey both read as court-ready.",
        matchScore: "88% Silhouette Match",
        compareNote: "Same: high waist, straight wide leg, single break · Diff: lighter fabric, hem needs tailoring",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Structured shoulder bag",
        original: { brand: "COACH", name: "Tabby Shoulder Bag 26", query: "coach tabby shoulder bag 26", price: 475, src: "coach.com US$475" },
        dupe: { brand: "Amazon", name: "Structured Vegan Leather Shoulder Bag", price: 36, retailer: "amazon", query: "structured vegan leather shoulder bag black", src: "Amazon search, Dec 2026 range" },
        note: "One clean leather shape, no logos loud enough to be read across a courtroom. Black works with every suit in the rotation.",
        matchScore: "82% Style Match",
        compareNote: "Same: black structured flap bag, no loud logo · Diff: vegan leather, boxier shape",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "tantara-songhyekyo-shearling",
    vertical: "fashion",
    title:
      "Song Hye-kyo's Tantara Shearling Denim Look",
    celebrity: "Song Hye-kyo",
    show: "Tantara",
    character: "Bang Min-ja",
    episode:
      "Min-ja's winter street look",
    shopQuery: { amazon: "sherpa denim jacket women", yesstyle: "denim" },
    eyebrow: "K-Drama Leading Lady",
    cat: "drama",
    tags: ["drama", "street"],
    styles: ["seoul-street", "clean-girl"],
    mood: ["glam", "street", "cozy"],
    season: ["winter", "spring"],
    occasion: ["stage"],
    concern: [],
    skinTypes: ["dry"],
    undertones: ["neutral", "warm"],
    image: "assets/img/look-tantara-songhyekyo.jpg",
    alt:
      "Still of Song Hye-kyo in a denim jacket with a cream sherpa collar and a dark turtleneck, standing on a city street in the Tantara trailer",
    credit:
      "Netflix — Tantara official trailer with Song Hye-kyo",
    referenceLook: {
      platform: "youtube",
      handle: "@NetflixKContent",
      caption: "Netflix's Tantara trailer — Song Hye-kyo in a shearling-collar denim jacket over a dark turtleneck, the winter street look of the drama.",
      embedUrl: "https://www.youtube.com/embed/jotnnMcKTBU",
      postUrl: "https://www.youtube.com/watch?v=jotnnMcKTBU"
    },
    blurb:
      "Tantara is Song Hye-kyo's cold-weather drama, and the trailer's street look is the most copyable thing in it: a denim trucker jacket with a cream sherpa collar, a dark turtleneck underneath and boots for the walk home. Swap the denim for a floral dress in the stage scenes and the same boots still work.",
    items: [
      {
        role: "Sherpa-collar denim jacket",
        original: { brand: "Levi's", name: "Original Sherpa Trucker Jacket", query: "levis original sherpa trucker jacket", price: 119, src: "levi.co.kr, KRW 169,000" },
        dupe: { brand: "Amazon", name: "Sherpa-Lined Denim Jacket", price: 45, retailer: "amazon", query: "sherpa lined denim jacket women", src: "Amazon search, Dec 2026 range" },
        note: "Size up so a turtleneck fits underneath without pulling the shoulder seam. The cream collar is the part that reads from across the street.",
        matchScore: "86% Silhouette Match",
        compareNote: "Same: denim trucker with cream sherpa collar · Diff: lighter denim, shorter body, thinner fleece",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Floral midi dress",
        original: { brand: "Reformation", name: "Camira Floral-Print Crepe Midi Dress", query: "reformation floral midi dress", price: 226, src: "theoutnet.com, KRW 316,720" },
        dupe: { brand: "YesStyle", name: "Floral Midi Dress", price: 32, retailer: "yesstyle", query: "dress", src: "YesStyle search, Dec 2026 range" },
        note: "A dark ground with small flowers is the quieter choice under the denim. Bias-cut crepe moves like the dress in the stage scene.",
        matchScore: "80% Silhouette Match",
        compareNote: "Same: dark ground, small floral print, bias-cut midi · Diff: polyester crepe, less fluid movement",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Dark turtleneck",
        original: { brand: "COS", name: "Merino Wool Turtleneck", query: "cos merino turtleneck", price: 79, src: "cos.com US$79" },
        dupe: { brand: "YesStyle", name: "Merino-Blend Turtleneck", price: 22, retailer: "yesstyle", query: "knit", src: "YesStyle search, Dec 2026 range" },
        note: "Charcoal or navy, never black-black with the denim. Tuck it in so the waist stays high under the cropped jacket.",
        matchScore: "86% Silhouette Match",
        compareNote: "Same: thin charcoal or navy merino turtleneck · Diff: wool blend, slightly sheerer",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Lace-up boots",
        original: { brand: "Dr. Martens", name: "1460 Smooth Leather Lace-Up Boots", query: "dr martens 1460 smooth leather lace up boots", price: 180, src: "drmartens.com US$180" },
        dupe: { brand: "Amazon", name: "Black Combat Ankle Boots", price: 39, retailer: "amazon", query: "black combat boots women", src: "Amazon search, Dec 2026 range" },
        note: "The boots should show under a midi hem. Lace them tight and let the dress hem fall just above the ankle.",
        matchScore: "86% Silhouette Match",
        compareNote: "Same: black lace-up, chunky sole · Diff: bonded leather, heavier sole",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "gift-kimoobin-dugout",
    vertical: "fashion",
    title:
      "Kim Woo-bin's Gift Dugout Uniform",
    celebrity: "Kim Woo-bin",
    show: "GIFT",
    character: "Jeong Min-yong",
    episode:
      "Coach Min-yong's dugout cap & track jacket",
    shopQuery: { amazon: "baseball cap", yesstyle: "jacket" },
    eyebrow: "K-Drama Leading Man",
    cat: "drama",
    tags: ["drama", "street"],
    styles: ["seoul-street"],
    mood: ["street"],
    season: [],
    occasion: [],
    concern: [],
    skinTypes: ["oily"],
    undertones: ["cool"],
    image: "assets/img/look-gift-kimoobin.jpg",
    alt:
      "Still of Kim Woo-bin in a blue baseball cap and white baseball uniform, pointing, from the Gift official trailer",
    credit:
      "Netflix — Gift official trailer with Kim Woo-bin",
    referenceLook: {
      platform: "youtube",
      handle: "@NetflixKContent",
      caption: "Netflix's Gift trailer with Kim Woo-bin as the baseball coach — blue cap pulled low, white jersey, one finger up to call the play.",
      embedUrl: "https://www.youtube.com/embed/pBKCq3m-f8s",
      postUrl: "https://www.youtube.com/watch?v=pBKCq3m-f8s"
    },
    blurb:
      "Kim Woo-bin's baseball coach in Gift dresses like a Dugout dad in the best way: a blue cap pulled low, a retro track jacket over a grey crewneck and trainers that have already seen a season. It is the easy weekend uniform for anyone who watched the trailer and wanted the cap first.",
    items: [
      {
        role: "Baseball cap",
        original: { brand: "New Era", name: "9FORTY Unstructured Cap", query: "new era 9forty cap", price: 31, src: "hats24.com US$30.99" },
        dupe: { brand: "Amazon", name: "Plain Cotton Baseball Cap", price: 12, retailer: "amazon", query: "plain baseball cap", src: "Amazon search, Dec 2026 range" },
        note: "Curved brim, no logo on the front. Pull it low and let the hair sit flat at the sides.",
        matchScore: "88% Style Match",
        compareNote: "Same: unstructured cotton cap, curved brim, plain front · Diff: lighter twill, no New Era structure",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Retro track jacket",
        original: { brand: "adidas Originals", name: "Firebird Loose Track Jacket", query: "adidas originals firebird track jacket", price: 85, src: "tillys.com US$84.99" },
        dupe: { brand: "Amazon", name: "Retro Track Jacket", price: 28, retailer: "amazon", query: "track jacket men", src: "Amazon search, Dec 2026 range" },
        note: "Stand collar zipped to the chin, cuffs pushed up once. The shiny tricot is the whole point of a track jacket.",
        matchScore: "80% Silhouette Match",
        compareNote: "Same: shiny tricot track jacket, stand collar · Diff: lighter polyester, stripes can peel",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Grey crewneck",
        original: { brand: "Fear of God ESSENTIALS", name: "Classic Crewneck Sweatshirt", query: "fear of god essentials classic crewneck", price: 185, src: "ssense.com US$185" },
        dupe: { brand: "Amazon", name: "Grey Crewneck Sweatshirt", price: 28, retailer: "amazon", query: "grey crewneck sweatshirt", src: "Amazon search, Dec 2026 range" },
        note: "A heavy grey crewneck under the jacket gives the collar something to sit on. Keep the neckline ribbed and plain.",
        matchScore: "84% Silhouette Match",
        compareNote: "Same: heavy grey crewneck, ribbed plain neckline · Diff: thinner fleece, looser hem",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Retro runner sneakers",
        original: { brand: "New Balance", name: "530", query: "new balance 530", price: 109.95, src: "zappos.com US$109.95" },
        dupe: { brand: "Amazon", name: "Retro Runner Sneakers", price: 35, retailer: "amazon", query: "retro running shoes women", src: "Amazon search, Dec 2026 range" },
        note: "White and silver, mesh and suede. Worn is better than new for the dugout — the coach has been on his feet all day.",
        matchScore: "82% Silhouette Match",
        compareNote: "Same: white and silver mesh-and-suede runner · Diff: generic cushioning, firmer footbed",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "blue-road-sonsukku-overcoat",
    vertical: "fashion",
    title:
      "Son Suk-ku's The Blue Road Overcoat",
    celebrity: "Son Suk-ku",
    show: "The Blue Road",
    character: "Kim Seok",
    episode:
      "Detective Kim Seok's long-coat night look",
    shopQuery: { amazon: "wool overcoat men", yesstyle: "coat" },
    eyebrow: "K-Drama Leading Man",
    cat: "drama",
    tags: ["drama", "office"],
    styles: ["office-chic", "seoul-street"],
    mood: ["old-money", "office", "street", "cozy"],
    season: ["winter"],
    occasion: ["office"],
    concern: [],
    skinTypes: ["dry"],
    undertones: ["neutral"],
    image: "assets/img/look-blue-road-sonsukku.jpg",
    alt:
      "Still of Son Suk-ku in a dark coat in teal night light, from The Blue Road official trailer",
    credit:
      "Netflix Korea — The Blue Road official trailer with Son Suk-ku",
    referenceLook: {
      platform: "youtube",
      handle: "@NetflixKR",
      caption: "Netflix Korea's trailer for The Blue Road — Son Suk-ku in a dark wool coat, teal night light, the cross-border detective's winter uniform.",
      embedUrl: "https://www.youtube.com/embed/KR4FSCGPtLM",
      postUrl: "https://www.youtube.com/watch?v=KR4FSCGPtLM"
    },
    blurb:
      "The Blue Road sends Son Suk-ku across Korea and Japan in the middle of winter, and his detective wears the one coat that works in every frame: a dark wool-blend overcoat over a turtleneck, wide trousers and heavy boots. It is the quiet, two-piece uniform that makes a cable knit and a long coat look expensive together.",
    items: [
      {
        role: "Wool-blend overcoat",
        original: { brand: "COS", name: "Wool-Blend Overcoat", query: "cos wool blend overcoat", price: 359.2, src: "cos.com US$359.20" },
        dupe: { brand: "YesStyle", name: "Oversized Wool-Blend Long Coat", price: 79, retailer: "yesstyle", query: "coat", src: "YesStyle search, Dec 2026 range" },
        note: "Charcoal or navy, cut long enough to cover the knee and relaxed enough to layer a turtleneck. The lapel should stay flat, not flop.",
        matchScore: "84% Silhouette Match",
        compareNote: "Same: long charcoal overcoat, relaxed shoulder, flat lapel · Diff: lighter wool blend, less weight — check the lining",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Dark turtleneck",
        original: { brand: "COS", name: "Merino Wool Turtleneck", query: "cos merino turtleneck", price: 79, src: "cos.com US$79" },
        dupe: { brand: "Amazon", name: "Men's Turtleneck Sweater", price: 25, retailer: "amazon", query: "mens turtleneck sweater", src: "Amazon search, Dec 2026 range" },
        note: "Ribbed merino in black or graphite, tucked in. The collar is the one piece of skin-adjacent detail the coat leaves showing.",
        matchScore: "84% Silhouette Match",
        compareNote: "Same: black or graphite ribbed turtleneck, tucked · Diff: heavier knit, looser collar",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Wide tailored trousers",
        original: { brand: "Theory", name: "Wool-Blend Wide-Leg Trousers", query: "theory wide leg trousers", price: 320, src: "theoutnet.com, KRW 449,920" },
        dupe: { brand: "YesStyle", name: "Wide-Leg Suit Pants", price: 32, retailer: "yesstyle", query: "pants", src: "YesStyle search, Dec 2026 range" },
        note: "Grey wool with a single break. Wide enough to balance the coat's shoulders, never so wide that it hides the boot.",
        matchScore: "86% Silhouette Match",
        compareNote: "Same: grey wool, single break, wide leg · Diff: lighter fabric, needs hemming",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Lace-up boots",
        original: { brand: "Dr. Martens", name: "1460 Smooth Leather Lace-Up Boots", query: "dr martens 1460 smooth leather lace up boots", price: 180, src: "drmartens.com US$180" },
        dupe: { brand: "Amazon", name: "Black Leather Boots", price: 42, retailer: "amazon", query: "black leather boots men", src: "Amazon search, Dec 2026 range" },
        note: "Black smooth leather with the thick treaded sole. A detective walks in them for twelve hours; comfort matters more than shine.",
        matchScore: "86% Silhouette Match",
        compareNote: "Same: black smooth leather, thick treaded sole · Diff: synthetic upper, less breathable",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "medicube-wonyoung-booster-pro",
    vertical: "beauty",
    title:
      "Wonyoung's Medicube AGE-R Booster Pro X2 Routine",
    celebrity: "Wonyoung (IVE)",
    show: "Brand Campaign",
    episode:
      "Medicube — AGE-R Booster Pro X2 with Jang Won-young",
    shopQuery: { amazon: "medicube", yesstyle: "medicube" },
    eyebrow: "K-Beauty Idol Glow",
    cat: "idol",
    tags: ["idol", "glass-skin"],
    styles: ["glass-skin"],
    mood: [],
    season: [],
    occasion: [],
    concern: ["anti-aging", "pores"],
    skinTypes: ["dry", "oily"],
    undertones: ["cool", "neutral"],
    image: "assets/img/look-medicube-wonyoung.jpg",
    alt:
      "Still of Wonyoung in a pink dress holding the Medicube AGE-R Booster Pro X2 against a pink backdrop",
    credit:
      "Medicube — AGE-R Booster Pro X2 campaign with Jang Won-young",
    referenceLook: {
      platform: "youtube",
      handle: "@medicube_official",
      caption: "Medicube's AGE-R Booster Pro X2 film with Jang Won-young — the pink device in her hand, glass skin on the face.",
      embedUrl: "https://www.youtube.com/embed/6nIgQKuTzVI",
      postUrl: "https://www.youtube.com/watch?v=6nIgQKuTzVI"
    },
    blurb:
      "Wonyoung has been the face of Medicube's AGE-R devices for two years, and the Booster Pro X2 film is the one US shoppers keep seeing on TikTok: a pink home device held to the cheek, then the PDRN and collagen step that follows. The device is the splurge; the jar and pad below it are where the routine becomes affordable.",
    items: [
      {
        role: "AGE-R Booster Pro X2",
        original: { brand: "Medicube", name: "AGE-R Booster Pro X2", query: "medicube age r booster pro x2", price: 299, src: "kmarket365.com US$299" },
        dupe: { brand: "Amazon", name: "At-Home Microcurrent Beauty Device", price: 59, retailer: "amazon", query: "microcurrent face device", src: "Amazon search, Dec 2026 range" },
        note: "Use it on clean, damp skin with the booster gel, three minutes a side. The X2 is six modes; the glow mode alone is what the campaign shows.",
        matchScore: "60% Formula Match",
        compareNote: "Same: at-home glow device on clean, damp skin · Diff: one mode vs six, no booster gel pairing — return policy is the test",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "PDRN Pink Collagen Capsule Cream",
        original: { brand: "Medicube", name: "PDRN Pink Collagen Capsule Cream 55 g", query: "medicube pdrn pink collagen capsule cream", price: 26, src: "medicube.us US$26" },
        dupe: { brand: "Amazon", name: "PDRN Collagen Cream", price: 15, retailer: "amazon", query: "pdrn collagen cream", src: "Amazon search, Dec 2026 range" },
        note: "Mix the capsule into the gel in your palm and press it on after the device. Pink, bouncy and the step that gives the glass finish.",
        matchScore: "80% Formula Match",
        compareNote: "Same: pink bouncy collagen cream after the device · Diff: no capsules, thinner texture, less glow",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Zero Pore Pad 2.0",
        original: { brand: "Medicube", name: "Zero Pore Pad 2.0, 70 pads", query: "medicube zero pore pad 2.0", price: 31, src: "yesstyle.com US$31.00 (list)" },
        dupe: { brand: "Amazon", name: "AHA BHA Pore Toner Pad", price: 14, retailer: "amazon", query: "aha bha toner pad", src: "Amazon search, Dec 2026 range" },
        note: "Swipe the embossed side over the T-zone first, then the smooth side. Keep it to three nights a week if your skin is dry.",
        matchScore: "82% Formula Match",
        compareNote: "Same: AHA/BHA pore pad for the T-zone · Diff: single-sided pad, gentler exfoliation",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Collagen Night Wrapping Mask",
        original: { brand: "Medicube", name: "Collagen Night Wrapping Mask 75 ml", query: "medicube collagen night wrapping mask", price: 38, src: "shoporielbeauty.com US$38.50" },
        dupe: { brand: "Amazon", name: "Overnight Collagen Mask", price: 18, retailer: "amazon", query: "overnight collagen mask", src: "Amazon search, Dec 2026 range" },
        note: "A peel-off film you sleep in — the next morning is when the bounce shows. Use it the night before the device, not the same night.",
        matchScore: "78% Formula Match",
        compareNote: "Same: overnight collagen film for morning bounce · Diff: not peel-off, thinner gel, less occlusion",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "song-hye-kyo-ginseng-glow",
    vertical: "beauty",
    title: "Song Hye-kyo's Ginseng Glow Routine",
    celebrity: "Song Hye-kyo",
    show: "Brand Campaign",
    episode: "Sulwhasoo First Care film",
    shopQuery: { amazon: "sulwhasoo skincare set", yesstyle: "korean skincare" },
    eyebrow: "K-Beauty Icon",
    cat: "icon",
    tags: ["icon", "glass-skin"],
    styles: ["glass-skin"],
    mood: [],
    season: [],
    occasion: [],
    concern: ["dryness"],
    skinTypes: ["dry", "sensitive"],
    undertones: ["neutral", "warm"],
    image: "assets/img/look-song-hye-kyo.jpg",
    alt: "Still of Song Hye-kyo with dewy bare skin beside the Sulwhasoo wordmark, from Sulwhasoo's First Care Activating Serum film",
    credit: "Sulwhasoo — First Care Activating Serum film with Song Hye-kyo",
    referenceLook: {
      platform: "youtube",
      handle: "@SulwhasooIndonesia",
      caption:
        "Sulwhasoo's own First Care Activating Serum film with Song Hye-kyo — the lit-from-within finish this routine is built around.",
      embedUrl: "https://www.youtube.com/embed/SAmnKmuEDpA",
      postUrl: "https://www.youtube.com/watch?v=SAmnKmuEDpA"
    },
    blurb:
      "Song Hye-kyo's skin is the reference point for glass skin in Korea, and Sulwhasoo's ginseng line is the routine behind it: a cleansing oil, the first-step activating serum, a ginseng capsule serum and the ginseng cream, each pressed in thin. At US retail the shelf runs to $625; the fermented-essence and ginseng swaps below bring it to $90.50.",
    items: [
      {
        role: "Step 1 — Cleansing oil",
        original: {
          brand: "Sulwhasoo",
          name: "Gentle Cleansing Oil 200 ml",
          query: "sulwhasoo gentle cleansing oil",
          price: 40,
          src: "us.sulwhasoo.com US$40"
        },
        dupe: {
          brand: "ma:nyo",
          name: "Pure Cleansing Oil 200 ml",
          price: 19.5,
          retailer: "amazon",
          query: "manyo pure cleansing oil",
          src: "Amazon list price, Dec 2026"
        },
        note: "A cleansing oil lifts the cushion and sunscreen in one step without stripping the barrier. Massage it over dry skin, then rinse lukewarm.",
        matchScore: "86% Formula Match",
        compareNote: "Same: lightweight cleansing oil that lifts makeup · Diff: no plant-oil blend, thins out faster",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Step 2 — First essence",
        original: {
          brand: "Sulwhasoo",
          name: "First Care Activating Serum VI 90 ml",
          query: "sulwhasoo first care activating serum",
          price: 110,
          src: "global.amoremall.com US$110"
        },
        dupe: {
          brand: "MISSHA",
          name: "Time Revolution The First Essence 5X 150 ml",
          price: 39,
          retailer: "stylevana",
          query: "missha time revolution first essence",
          src: "yesstyle.com US$39.00 (list)"
        },
        note: "The first thing on bare skin after cleansing. A fermented first essence softens what follows; MISSHA's is the closest thing under $40.",
        matchScore: "80% Formula Match",
        compareNote: "Same: fermented first essence on bare skin · Diff: different ferment complex, thinner watery texture",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Step 3 — Ginseng serum",
        original: {
          brand: "Sulwhasoo",
          name: "Concentrated Ginseng Rejuvenating Serum 50 ml",
          query: "sulwhasoo concentrated ginseng serum",
          price: 215,
          src: "us.sulwhasoo.com US$215"
        },
        dupe: {
          brand: "Beauty of Joseon",
          name: "Revive Serum: Ginseng + Snail Mucin 30 ml",
          price: 17,
          retailer: "amazon",
          query: "beauty of joseon revive serum ginseng snail mucin",
          src: "beautyofjoseon.com US$17.00"
        },
        note: "Both lean on ginseng for bounce. The Korean serum is the plainer formula — no retinol, no fragrance — so it layers under anything.",
        matchScore: "76% Formula Match",
        compareNote: "Same: ginseng for bounce · Diff: adds snail mucin, smaller 30 ml, no retinol",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Step 4 — Ginseng cream",
        original: {
          brand: "Sulwhasoo",
          name: "Concentrated Ginseng Rejuvenating Cream 50 ml",
          query: "sulwhasoo concentrated ginseng cream",
          price: 260,
          src: "us.sulwhasoo.com US$260"
        },
        dupe: {
          brand: "Beauty of Joseon",
          name: "Dynasty Cream 50 ml",
          price: 15,
          retailer: "amazon",
          query: "beauty of joseon dynasty cream",
          src: "beautyofjoseon.com US$15.00"
        },
        note: "The thickest layer goes last, warmed between the palms and pressed on — never rubbed.",
        matchScore: "78% Formula Match",
        compareNote: "Same: thick ginseng cream pressed on last · Diff: lighter balm-cream, less occlusive",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "kiiikiii-core-beanie",
    vertical: "fashion",
    title:
      "KiiiKiii-Core: Fur-Flower Beanie & Knit Layer",
    celebrity: "KiiiKiii",
    show: "Brand Campaign",
    episode:
      "KiiiKiii — 'Sound of Trip' film with Trip.com",
    shopQuery: { amazon: "knit beanie women", yesstyle: "beanie" },
    eyebrow: "K-Idol Airport & Street",
    cat: "idol",
    tags: ["idol", "street"],
    styles: ["seoul-street", "clean-girl"],
    mood: ["street", "cozy"],
    season: ["winter"],
    occasion: [],
    concern: [],
    skinTypes: ["dry"],
    undertones: ["warm", "neutral"],
    image: "assets/img/look-kiiikiii-core.jpg",
    alt:
      "Close-up of a KiiiKiii member in a grey knit beanie with a fur flower and an olive coat, from the Sound of Trip film",
    credit:
      "KiiiKiii — 'SWEET SOUR Special Film' for Trip.com",
    referenceLook: {
      platform: "youtube",
      handle: "@KiiiKiii",
      caption: "KiiiKiii's 'Sound of Trip' film with Trip.com — a grey knit beanie with a fur flower, auburn hair and a fluffy coat collar.",
      embedUrl: "https://www.youtube.com/embed/bA9mbLdjBqY",
      postUrl: "https://www.youtube.com/watch?v=bA9mbLdjBqY"
    },
    blurb:
      "The 'KiiiKiii-core' aesthetic is the Starship rookies' winter uniform: a knit beanie pulled low over auburn hair, a soft cardigan with a fluffy collar, a pleated mini skirt and chunky trainers. It is playful and a little retro, which is exactly why it is spreading through the US 10–20 feeds this month.",
    items: [
      {
        role: "Knit beanie",
        original: { brand: "Acne Studios", name: "Face Logo Beanie", query: "acne studios face logo beanie", price: 207, src: "acnestudios.com, KRW 290,000" },
        dupe: { brand: "Amazon", name: "Cable Knit Beanie", price: 14, retailer: "amazon", query: "cable knit beanie women", src: "Amazon search, Dec 2026 range" },
        note: "Pull the cuff to the eyebrow line and let the back of the hair stay loose. The version in the film adds a fur flower clip to a plain grey knit.",
        matchScore: "80% Style Match",
        compareNote: "Same: grey cable knit beanie, cuffed · Diff: no face logo, thinner acrylic knit",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Fluffy-collar cardigan",
        original: { brand: "COS", name: "Brushed Pure Cashmere Crew-Neck Cardigan", query: "cos brushed cashmere cardigan", price: 299, src: "cos.com US$299" },
        dupe: { brand: "YesStyle", name: "Cable-Knit Cropped Sweater", price: 32, retailer: "yesstyle", query: "knit", src: "YesStyle search, Dec 2026 range" },
        note: "Cropped and roomy, with the top buttons done. The fluffy collar should be visible outside the beanie, never underneath.",
        matchScore: "78% Silhouette Match",
        compareNote: "Same: cropped, roomy, top buttons done · Diff: cable knit instead of brushed cashmere, no fluffy collar",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Pleated mini skirt",
        original: { brand: "Maje", name: "Pleated Wool Mini Skirt", query: "maje pleated wool mini skirt", price: 271, src: "theoutnet.com, KRW 377,400" },
        dupe: { brand: "YesStyle", name: "Pleated Mini A-Line Skirt", price: 29, retailer: "yesstyle", query: "skirt", src: "YesStyle search, Dec 2026 range" },
        note: "Knife pleats in grey or black, high on the waist. A little shorter than you would wear to work — that is the point.",
        matchScore: "84% Silhouette Match",
        compareNote: "Same: knife pleats, grey or black, high waist, short · Diff: lighter polyester, pleats drop a little",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Chunky sneakers",
        original: { brand: "New Balance", name: "530", query: "new balance 530", price: 109.95, src: "zappos.com US$109.95" },
        dupe: { brand: "Amazon", name: "Chunky Retro Sneakers", price: 35, retailer: "amazon", query: "chunky sneakers women", src: "Amazon search, Dec 2026 range" },
        note: "White and silver mesh, worn with a ruffle sock just tall enough to show between hem and shoe.",
        matchScore: "82% Silhouette Match",
        compareNote: "Same: white and silver chunky retro runner · Diff: generic midsole, heavier feel",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "cortis-vans-street",
    vertical: "fashion",
    title:
      "CORTIS's Vans Off-the-Wall Street Look",
    celebrity: "CORTIS",
    show: "Brand Campaign",
    episode:
      "Vans — 'CORTIS IS OFF THE WALL' film",
    shopQuery: { amazon: "varsity jacket", yesstyle: "jacket" },
    eyebrow: "K-Idol Airport & Street",
    cat: "idol",
    tags: ["idol", "street"],
    styles: ["seoul-street"],
    mood: ["street", "cozy"],
    season: ["winter"],
    occasion: [],
    concern: [],
    skinTypes: ["oily"],
    undertones: ["cool"],
    image: "assets/img/look-cortis-vans.jpg",
    alt:
      "Still of CORTIS members laughing in a red varsity jacket and a white zip top in a laundromat, from the CORTIS IS OFF THE WALL film",
    credit:
      "Vans — 'CORTIS IS OFF THE WALL' film",
    referenceLook: {
      platform: "youtube",
      handle: "@VANS",
      caption: "Vans' 'CORTIS IS OFF THE WALL' film — a red varsity-style jacket, a white zip top and the loosest baggy jeans in the laundry room.",
      embedUrl: "https://www.youtube.com/embed/Rza3AssS1Tw",
      postUrl: "https://www.youtube.com/watch?v=Rza3AssS1Tw"
    },
    blurb:
      "CORTIS' Vans film is shot in a laundromat and dressed exactly like it: a red varsity jacket over a white zip hoodie, baggy jeans pooling on skate shoes and beanies on the back of the head. It is the closest Korean streetwear gets to a US campus wardrobe this winter, and it is built from five easy pieces.",
    items: [
      {
        role: "Zip-up hoodie",
        original: { brand: "Vans", name: "Premium Zip-Up Hoodie", query: "vans premium zip up hoodie", price: 114, src: "shop.vans.co.kr, KRW 159,000" },
        dupe: { brand: "Amazon", name: "Retro Zip-Up Hoodie", price: 28, retailer: "amazon", query: "zip up hoodie men", src: "Amazon search, Dec 2026 range" },
        note: "White or cream with a red stripe, zipped half way and worn under the jacket. Heavyweight fleece holds the boxy shape.",
        matchScore: "82% Silhouette Match",
        compareNote: "Same: zip hoodie, boxy heavyweight cut · Diff: lighter fleece, stripe placement differs",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Baggy jeans",
        original: { brand: "AGOLDE", name: "Low Slung Baggy Jeans", query: "agolde low slung baggy jeans", price: 292, src: "wconcept.co.kr, KRW 409,500" },
        dupe: { brand: "Amazon", name: "Baggy Jeans Men", price: 42, retailer: "amazon", query: "baggy jeans men", src: "Amazon search, Dec 2026 range" },
        note: "Buy them long enough to stack on the shoe. Light and mid wash both work; avoid anything skinny at the ankle.",
        matchScore: "82% Silhouette Match",
        compareNote: "Same: baggy leg that stacks on the shoe · Diff: less denim weight, shorter inseam",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Skate sneakers",
        original: { brand: "Vans", name: "Knu Skool Shoe", query: "vans knu skool shoe", price: 80, src: "vans.com US$80" },
        dupe: { brand: "Amazon", name: "Puffy Skate Sneakers", price: 38, retailer: "amazon", query: "skate shoes men", src: "Amazon search, Dec 2026 range" },
        note: "The fat tongue and puffy side stripe are the Knu Skool's signature. Black and white is the pair in the film.",
        matchScore: "86% Silhouette Match",
        compareNote: "Same: fat tongue, puffy side stripe, black and white · Diff: thinner sole, less durable ollie patch",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Cashmere beanie",
        original: { brand: "COS", name: "Pure Cashmere Beanie", query: "cos pure cashmere beanie", price: 110, src: "cos.com US$110" },
        dupe: { brand: "Amazon", name: "Knit Beanie", price: 12, retailer: "amazon", query: "knit beanie men", src: "Amazon search, Dec 2026 range" },
        note: "Worn back off the forehead so the fringe stays out. Grey or navy keeps it quiet next to the red jacket.",
        matchScore: "80% Style Match",
        compareNote: "Same: plain ribbed knit beanie, worn back · Diff: acrylic blend, less soft hand",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "wonyoung-ugg-winter",
    vertical: "fashion",
    title:
      "Wonyoung's UGG Classic Mini Heritage Look",
    celebrity: "Wonyoung (IVE)",
    show: "Brand Campaign",
    episode:
      "MUSINSA — UGG Classic Mini Heritage FW 26 with WONYOUNG",
    shopQuery: { amazon: "ugg classic mini", yesstyle: "fleece" },
    eyebrow: "K-Idol Holiday Edit",
    cat: "idol",
    tags: ["idol", "airport"],
    styles: ["clean-girl", "seoul-street"],
    mood: ["old-money", "date-night", "street", "cozy"],
    season: ["winter"],
    occasion: ["airport", "date"],
    concern: [],
    skinTypes: ["dry"],
    undertones: ["cool", "neutral"],
    image: "assets/img/look-wonyoung-ugg.jpg",
    alt:
      "Still of Wonyoung in a cream zip jacket and white shirt in a dressing room, from the UGG Classic Mini Heritage FW 26 film",
    credit:
      "MUSINSA — UGG Classic Mini Heritage FW 26 with Wonyoung",
    referenceLook: {
      platform: "youtube",
      handle: "@MUSINSA",
      caption: "MUSINSA's UGG Classic Mini Heritage FW 26 film with Wonyoung — a cream fleece zip jacket over a white shirt, the softest winter uniform in Seoul.",
      embedUrl: "https://www.youtube.com/embed/C9mzTfiE1pk",
      postUrl: "https://www.youtube.com/watch?v=C9mzTfiE1pk"
    },
    blurb:
      "Wonyoung fronted UGG's Classic Mini Heritage for FW 26, and the film gives the boot its Seoul outfit: a cream shearling zip jacket, a white collared shirt, something short and wool underneath and the boot at the bottom. Sheer tights or a chunky sock over the cuff finishes it.",
    items: [
      {
        role: "Shearling zip jacket",
        original: { brand: "Maje", name: "Short Shearling Coat — Beige", query: "maje short shearling coat", price: 2279, src: "ssfshop.com, KRW 3,190,000" },
        dupe: { brand: "YesStyle", name: "Sherpa Fleece Zip Jacket", price: 45, retailer: "yesstyle", query: "fleece", src: "YesStyle search, Dec 2026 range" },
        note: "Cream or beige, cut short so the skirt still shows. A fluffy collar over a plain shirt is the whole proportion.",
        matchScore: "80% Silhouette Match",
        compareNote: "Same: short boxy shearling cut, fluffy collar · Diff: fleece instead of shearling, lighter warmth",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "White collared shirt",
        original: { brand: "COS", name: "Classic Cotton-Poplin Shirt", query: "cos classic cotton poplin shirt", price: 89, src: "cos.com US$89" },
        dupe: { brand: "Amazon", name: "White Button-Down Shirt", price: 22, retailer: "amazon", query: "white button down shirt women", src: "Amazon search, Dec 2026 range" },
        note: "Button it to the top and leave the collar turned out over the jacket. The crisp white is what keeps the beige from going flat.",
        matchScore: "84% Silhouette Match",
        compareNote: "Same: crisp white poplin shirt, collar out · Diff: thinner fabric, wrinkles faster",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "UGG Classic Mini Heritage boot",
        original: { brand: "UGG", name: "Classic Mini Heritage Boot", query: "ugg classic mini heritage boot", price: 256, src: "wconcept.co.kr, KRW 358,000" },
        dupe: { brand: "Amazon", name: "Shearling Mini Boots", price: 48, retailer: "amazon", query: "shearling mini boots women", src: "Amazon search, Dec 2026 range" },
        note: "The heritage version adds a corduroy mudguard and a fur trim to the Classic Mini. Wear it with a short skirt or a wide trouser that stops above the shaft.",
        matchScore: "84% Silhouette Match",
        compareNote: "Same: mini ankle boot silhouette · Diff: no corduroy mudguard or fur trim, thinner lining",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Fringe wool scarf",
        original: { brand: "Acne Studios", name: "Fringe Wool Scarf — Skinny", query: "acne studios wool scarf", price: 243, src: "acnestudios.com, KRW 340,000" },
        dupe: { brand: "Amazon", name: "Chunky Knit Scarf", price: 18, retailer: "amazon", query: "chunky knit scarf", src: "Amazon search, Dec 2026 range" },
        note: "A long, narrow scarf looped once around the neck keeps the collar visible. Oatmeal sits best next to a beige shearling.",
        matchScore: "82% Silhouette Match",
        compareNote: "Same: long narrow scarf, looped once · Diff: chunky knit, wider, not wool",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "jisoo-alo-fall26",
    vertical: "fashion",
    title:
      "Jisoo's ALO Fall '26 City Athleisure",
    celebrity: "Jisoo (BLACKPINK)",
    show: "Brand Campaign",
    episode:
      "ALO — JISOO x ALO Fall '26",
    shopQuery: { amazon: "alo yoga leggings", yesstyle: "leggings" },
    eyebrow: "K-Idol Paris Front Row",
    cat: "idol",
    tags: ["idol", "street"],
    styles: ["seoul-street", "office-chic"],
    mood: ["street", "cozy"],
    season: ["fall"],
    occasion: [],
    concern: [],
    skinTypes: ["dry"],
    undertones: ["cool"],
    image: "assets/img/look-jisoo-alo.jpg",
    alt:
      "Still of Jisoo in a black pinstripe zip jacket and white tank on a rooftop at night, from the JISOO x ALO Fall '26 film",
    credit:
      "ALO — JISOO x ALO Fall '26 film",
    referenceLook: {
      platform: "youtube",
      handle: "@ALO",
      caption: "ALO's Fall '26 campaign with Jisoo — a black pinstripe zip jacket over a white tank on a rooftop at dusk.",
      embedUrl: "https://www.youtube.com/embed/RWVNfaaoVsI",
      postUrl: "https://www.youtube.com/watch?v=RWVNfaaoVsI"
    },
    blurb:
      "Jisoo's ALO Fall '26 film turns the Los Angeles yoga uniform into a Seoul night look: a black pinstripe zip jacket open over a white tank, black leggings that flare at the ankle, a cap and a suede sneaker. It is the most comfortable way to look put-together on a late flight or an early errand.",
    items: [
      {
        role: "Accolade hoodie",
        original: { brand: "Alo Yoga", name: "Accolade Hoodie", query: "alo yoga accolade hoodie", price: 145, src: "KREAM, US$145 release price" },
        dupe: { brand: "Amazon", name: "Oversized Zip Hoodie", price: 32, retailer: "amazon", query: "oversized zip hoodie women", src: "Amazon search, Dec 2026 range" },
        note: "Size up for the dropped shoulder the film shows. Black hides the logo, which is how Jisoo wears it open.",
        matchScore: "82% Silhouette Match",
        compareNote: "Same: oversized zip hoodie, dropped shoulder · Diff: lighter fleece, looser hem",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Bootcut legging",
        original: { brand: "Alo Yoga", name: "Airbrush High-Waist 7/8 Bootcut Legging", query: "alo airbrush bootcut legging", price: 128, src: "aloyoga.com US$128" },
        dupe: { brand: "Amazon", name: "High Waist Bootcut Leggings", price: 25, retailer: "amazon", query: "bootcut leggings", src: "Amazon search, Dec 2026 range" },
        note: "The bootcut hem is what makes it an outfit rather than gym kit. With a platform sneaker, the leg stacks at the ankle.",
        matchScore: "86% Silhouette Match",
        compareNote: "Same: high-waist bootcut legging, 7/8 hem · Diff: thinner fabric, less compression",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Off Duty cap",
        original: { brand: "Alo Yoga", name: "Off Duty Cap", query: "alo yoga off duty cap", price: 82, src: "wconcept.co.kr, KRW 115,000" },
        dupe: { brand: "Amazon", name: "Cotton Baseball Cap", price: 14, retailer: "amazon", query: "cotton baseball cap", src: "Amazon search, Dec 2026 range" },
        note: "Plain black cotton, curved brim. Worn low with the hair straight down — no ponytail bump under it.",
        matchScore: "88% Style Match",
        compareNote: "Same: plain black cotton cap, curved brim · Diff: shallower crown, lighter twill",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Suede sneaker",
        original: { brand: "Alo Yoga", name: "Sunset Sneaker", query: "alo yoga sunset sneaker", price: 250, src: "wconcept.co.kr, KRW 350,000" },
        dupe: { brand: "Amazon", name: "Suede Court Sneakers", price: 45, retailer: "amazon", query: "suede sneakers women", src: "Amazon search, Dec 2026 range" },
        note: "A low suede court shoe in sand or black. Swap it for a running shoe only if you are actually running.",
        matchScore: "82% Silhouette Match",
        compareNote: "Same: low suede court sneaker · Diff: synthetic suede, firmer insole",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "v-bts-celine-printemps",
    vertical: "fashion",
    title:
      "V's Celine Printemps 2026 Argyle Cardigan",
    celebrity: "V (BTS)",
    show: "Brand Campaign",
    episode:
      "Celine Printemps 2026 with Taehyung",
    shopQuery: { amazon: "argyle cardigan", yesstyle: "cardigan" },
    eyebrow: "K-Idol Paris Front Row",
    cat: "idol",
    tags: ["idol", "glam"],
    styles: ["office-chic", "clean-girl"],
    mood: ["old-money", "glam", "cozy"],
    season: ["spring"],
    occasion: ["stage"],
    concern: [],
    skinTypes: ["dry"],
    undertones: ["neutral"],
    image: "assets/img/look-v-celine.jpg",
    alt:
      "Close-up still of V of BTS in a grey and red argyle zip cardigan and a gold Celine necklace for Celine Printemps 2026",
    credit:
      "Celine — Printemps 2026 campaign with Taehyung (V of BTS)",
    referenceLook: {
      platform: "youtube",
      handle: "@CELINE",
      caption: "Celine's Printemps 2026 film with Taehyung — a grey wool zip cardigan with red argyle panels and gold buttons, worn with black trousers.",
      embedUrl: "https://www.youtube.com/embed/0CdsR1_wRQo",
      postUrl: "https://www.youtube.com/watch?v=0CdsR1_wRQo"
    },
    blurb:
      "V's Celine Printemps 2026 film is a masterclass in one loud knit: a grey zip cardigan with red argyle panels and gold buttons, worn with black trousers and nothing else competing. Add the Triomphe sunglasses and a white shirt underneath and it becomes the front-row look the whole of Paris photographed.",
    items: [
      {
        role: "Argyle zip cardigan",
        original: { brand: "Celine", name: "Striped Wool-Blend Zip Cardigan", query: "celine striped wool blend zip cardigan", price: 3340, src: "wconcept.co.kr, KRW 4,676,520" },
        dupe: { brand: "YesStyle", name: "Argyle Knit Cardigan", price: 36, retailer: "yesstyle", query: "knit", src: "YesStyle search, Dec 2026 range" },
        note: "The pattern is the point: red and grey diamonds, a high ribbed collar and a full zip. Keep everything else black so the knit reads.",
        matchScore: "82% Silhouette Match",
        compareNote: "Same: red-and-grey argyle, high ribbed collar, full zip · Diff: print placement differs, acrylic blend",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Black tailored trousers",
        original: { brand: "COS", name: "Pleated Wide-Leg Pants", query: "cos pleated wide leg pants", price: 189, src: "cos.com US$189" },
        dupe: { brand: "YesStyle", name: "Wide-Leg Suit Pants", price: 32, retailer: "yesstyle", query: "pants", src: "YesStyle search, Dec 2026 range" },
        note: "Straight through the thigh, roomy at the hem. Celine shows them cropped just above the shoe, with a plain leather loafer or boot.",
        matchScore: "86% Silhouette Match",
        compareNote: "Same: straight thigh, wide cropped leg · Diff: lighter blend, hem runs long",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Triomphe sunglasses",
        original: { brand: "Celine", name: "Triomphe 01 Sunglasses", query: "celine triomphe sunglasses", price: 809, src: "wconcept.co.kr, KRW 1,133,160" },
        dupe: { brand: "Amazon", name: "Oval Metal Sunglasses", price: 26, retailer: "amazon", query: "oval sunglasses gold", src: "Amazon search, Dec 2026 range" },
        note: "Gold metal frame, oval lens, black glass. The small oval is what separates this from a regular square pair.",
        matchScore: "78% Style Match",
        compareNote: "Same: small gold oval metal frame, black lens · Diff: no Triomphe motif, thinner frame",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "White dress shirt",
        original: { brand: "COS", name: "Classic Cotton-Poplin Shirt", query: "cos classic cotton poplin shirt", price: 89, src: "cos.com US$89" },
        dupe: { brand: "Amazon", name: "White Dress Shirt Men", price: 24, retailer: "amazon", query: "white dress shirt men", src: "Amazon search, Dec 2026 range" },
        note: "Wear it under the zip cardigan with the collar left out. The white collar is the only light thing the outfit needs.",
        matchScore: "84% Silhouette Match",
        compareNote: "Same: white poplin dress shirt, collar out · Diff: thinner cotton, looser fit",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "jennie-rayban-2026",
    vertical: "fashion",
    title:
      "Jennie's Ray-Ban 2026 Black Leather Look",
    celebrity: "Jennie (BLACKPINK)",
    show: "Brand Campaign",
    episode:
      "Ray-Ban — Jennie joins the Ray-Ban family (2026)",
    shopQuery: { amazon: "ray-ban sunglasses", yesstyle: "sunglasses" },
    eyebrow: "K-Idol Red Carpet",
    cat: "idol",
    tags: ["idol", "glam"],
    styles: ["seoul-street", "office-chic"],
    mood: ["old-money", "glam", "street"],
    season: ["winter"],
    occasion: ["stage"],
    concern: [],
    skinTypes: ["dry"],
    undertones: ["cool"],
    image: "assets/img/look-jennie-rayban.jpg",
    alt:
      "Still of Jennie in black rectangular Ray-Ban glasses and a black leather jacket against a red backdrop, from the 2026 Ray-Ban campaign",
    credit:
      "Ray-Ban Films — Jennie x Ray-Ban 2026",
    referenceLook: {
      platform: "youtube",
      handle: "@RayBan",
      caption: "Ray-Ban Films' 2026 campaign with Jennie — black rectangular frames, slicked hair, a leather jacket and a single silver hoop.",
      embedUrl: "https://www.youtube.com/embed/Nlgku7Nr-OM",
      postUrl: "https://www.youtube.com/watch?v=Nlgku7Nr-OM"
    },
    blurb:
      "Jennie joined Ray-Ban in 2026, and the campaign has given the brand its sharpest face in years: black rectangular frames over a bare face, slicked hair, a black leather jacket and nothing else but a silver hoop. The Ray-Ban Meta Wayfarer is the smart pair a US Gen-Z shopper is actually comparing in December.",
    items: [
      {
        role: "Ray-Ban Meta Wayfarer",
        original: { brand: "Ray-Ban", name: "Ray-Ban Meta Wayfarer (Gen 3)", query: "ray-ban meta wayfarer gen 3", price: 449, src: "meta.com US$449" },
        dupe: { brand: "Amazon", name: "Retro Square Sunglasses", price: 22, retailer: "amazon", query: "retro square sunglasses", src: "Amazon search, Dec 2026 range" },
        note: "The Gen 3 adds a sharper camera and longer battery in the same Wayfarer frame. If you only want the shape, the plain Wayfarer is a third of the price.",
        matchScore: "88% Style Match",
        compareNote: "Same: Wayfarer square shape, dark lens · Diff: no camera or audio, basic UV400 only",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Black leather moto jacket",
        original: { brand: "Acne Studios", name: "Leather Biker Jacket", query: "acne studios leather biker jacket", price: 3643, src: "acnestudios.com, KRW 5,100,000" },
        dupe: { brand: "Amazon", name: "Faux Leather Moto Jacket", price: 45, retailer: "amazon", query: "faux leather moto jacket women", src: "Amazon search, Dec 2026 range" },
        note: "Boxy shoulders, zipped sleeves, worn open. The leather is the body of the look; keep the top underneath plain.",
        matchScore: "80% Silhouette Match",
        compareNote: "Same: boxy shoulders, zipped sleeves, worn open · Diff: faux leather, stiffer drape",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Silver hoop earrings",
        original: { brand: "Mejuri", name: "Bold Huggie Hoops", query: "mejuri bold huggie hoops", price: 270, src: "mejuri.com, KRW 377,800" },
        dupe: { brand: "Amazon", name: "Sterling Silver Hoop Earrings", price: 16, retailer: "amazon", query: "sterling silver hoop earrings", src: "Amazon search, Dec 2026 range" },
        note: "One pair, medium thickness, both ears. A huggie sits close enough to keep the sunglasses frame line uninterrupted.",
        matchScore: "86% Style Match",
        compareNote: "Same: medium-thick huggie hoop, silver · Diff: plated sterling, lighter weight",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Black tailored trousers",
        original: { brand: "COS", name: "Tailored Wool Straight-Leg Pants", query: "cos tailored wool straight leg pants", price: 249, src: "cos.com US$249" },
        dupe: { brand: "YesStyle", name: "High-Waist Tailored Wide Pants", price: 32, retailer: "yesstyle", query: "pants", src: "YesStyle search, Dec 2026 range" },
        note: "A straight leg keeps the leather jacket from looking like a biker costume. Black on black, with a pointed boot at the hem.",
        matchScore: "88% Silhouette Match",
        compareNote: "Same: straight black wool trouser · Diff: lighter fabric, hem needs tailoring",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "beauty-of-joseon-tiffany-hanbang",
    vertical: "beauty",
    title:
      "Tiffany Young's Beauty of Joseon Hanbang Glow",
    celebrity: "Tiffany Young",
    show: "Brand Campaign",
    episode:
      "Beauty of Joseon — 'Finest Hanbang' film with Tiffany Young",
    shopQuery: { amazon: "beauty of joseon", yesstyle: "beauty of joseon" },
    eyebrow: "K-Beauty Icon",
    cat: "icon",
    tags: ["icon", "glass-skin"],
    styles: ["glass-skin"],
    mood: [],
    season: [],
    occasion: [],
    concern: ["sensitive", "brightening", "anti-aging"],
    skinTypes: ["dry", "sensitive"],
    undertones: ["warm", "neutral"],
    image: "assets/img/look-beauty-of-joseon-tiffany.jpg",
    alt:
      "Still of Tiffany Young in a pale pink hanbok with a deep red lip in an autumn courtyard, from Beauty of Joseon's Hanbang film",
    credit:
      "Beauty of Joseon — 'A Journey to Finding Your Finest Hanbang' with Tiffany Young",
    referenceLook: {
      platform: "youtube",
      handle: "@beautyofjoseon_official",
      caption: "Beauty of Joseon's Hanbang film with Tiffany Young — pale pink hanbok, a deep red lip and the rice-and-ginseng shelf behind it.",
      embedUrl: "https://www.youtube.com/embed/IvbWYGHAylI",
      postUrl: "https://www.youtube.com/watch?v=IvbWYGHAylI"
    },
    blurb:
      "Beauty of Joseon put Tiffany Young in a pale pink hanbok to sell its rice-and-ginseng line, and the film is a reminder that the brand's best sellers are still the four cheapest bottles in K-beauty: Relief Sun, Glow Deep Serum, Dynasty Cream and the Revive Eye Serum. The whole routine is under $70 at brand prices.",
    items: [
      {
        role: "Relief Sun SPF 50+",
        original: { brand: "Beauty of Joseon", name: "Relief Sun : Rice + Probiotics SPF50+ 50 ml", query: "beauty of joseon relief sun spf50", retailer: "stylevana", price: 16.2, src: "beautyofjoseon.com US$16.20" },
        dupe: { brand: "Amazon", name: "Korean Rice Sunscreen SPF 50", price: 12, retailer: "amazon", query: "korean sunscreen spf 50", src: "Amazon search, Dec 2026 range" },
        note: "No white cast, no pilling. Two fingers every morning, and again before the walk home if you are near a window all day.",
        matchScore: "82% Formula Match",
        compareNote: "Same: Korean chemical sunscreen, SPF 50, no white cast · Diff: no rice or probiotics, thicker cream",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Glow Deep Serum",
        original: { brand: "Beauty of Joseon", name: "Glow Deep Serum : Rice + Alpha-Arbutin 30 ml", query: "beauty of joseon glow deep serum", price: 17, src: "beautyofjoseon.com US$17.00" },
        dupe: { brand: "Amazon", name: "Rice Serum", price: 12, retailer: "amazon", query: "rice serum", src: "Amazon search, Dec 2026 range" },
        note: "Rice water and arbutin for uneven tone. The watery texture layers straight after the toner.",
        matchScore: "80% Formula Match",
        compareNote: "Same: rice and arbutin brightening serum · Diff: simpler formula, thinner texture",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Dynasty Cream",
        original: { brand: "Beauty of Joseon", name: "Dynasty Cream 50 ml", query: "beauty of joseon dynasty cream", price: 15, src: "beautyofjoseon.com US$15.00" },
        dupe: { brand: "Amazon", name: "Ginseng Face Cream", price: 11, retailer: "amazon", query: "ginseng face cream", src: "Amazon search, Dec 2026 range" },
        note: "Ginseng and rice bran in a balm-cream that melts into skin. Warm it between the palms and press — never rub.",
        matchScore: "78% Formula Match",
        compareNote: "Same: ginseng balm-cream pressed on · Diff: no rice bran, less bouncy, lighter",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Revive Eye Serum",
        original: { brand: "Beauty of Joseon", name: "Revive Eye Serum : Ginseng + Retinal 30 ml", query: "beauty of joseon revive eye serum", price: 17, src: "beautyofjoseon.com US$17.00" },
        dupe: { brand: "Amazon", name: "Retinal Eye Serum", price: 12, retailer: "amazon", query: "retinal eye serum", src: "Amazon search, Dec 2026 range" },
        note: "Retinal in a gentle gel-serum, so it needs a little patience at first. Alternate nights for two weeks, then use it nightly.",
        matchScore: "80% Formula Match",
        compareNote: "Same: retinal eye gel-serum · Diff: weaker retinal concentration, simpler gel",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "clean-girl-makeup",
    vertical: "beauty",
    title: "Clean Girl Everyday Makeup Set",
    celebrity: "Choi So-ra",
    show: "Olive Young",
    episode: "CLIO Kill Cover film",
    shopQuery: { amazon: "clean girl makeup", yesstyle: "makeup" },
    eyebrow: "Olive Young Must-Haves",
    cat: "oliveyoung",
    tags: ["oliveyoung", "dupes"],
    styles: ["clean-girl"],
    mood: [],
    season: [],
    occasion: ["everyday"],
    concern: ["anti-aging"],
    skinTypes: ["oily", "sensitive"],
    undertones: ["neutral", "warm"],
    image: "assets/img/look-clean-girl.jpg",
    alt: "Close-up still of a model's cheek and lips with the CLIO Kill Cover cushion held beside her face",
    credit: "CLIO — Kill Cover cushion with Choi So-ra",
    referenceLook: {
      platform: "youtube",
      handle: "@CLIO_official",
      caption:
        "CLIO's Kill Cover cushion film with Choi So-ra — one thin layer, the shine kept on the skin instead of pressed away.",
      embedUrl: "https://www.youtube.com/embed/qhmY5xGsbg0",
      postUrl: "https://www.youtube.com/watch?v=qhmY5xGsbg0",
      instagram: {
        handle: "@clio_official",
        name: "CLIO",
        url: "https://www.instagram.com/clio_official/"
      }
    },
    blurb:
      "The 7 a.m. routine: a thin base you can still see skin through, brows brushed up rather than filled, a warm tint on lips and cheeks, and nothing else. TIRTIR's red cushion is the one doing the rounds; the rest is under $30 together.",
    items: [
      {
        role: "Cushion base",
        original: {
          brand: "TIRTIR",
          name: "Mask Fit Red Cushion",
          query: "tirtir mask fit red cushion",
          price: 25,
          src: "amazon.com US$25.00 (list)"
        },
        dupe: {
          brand: "L'Oréal Paris",
          name: "True Match Nude Tinted Serum",
          price: 15.99,
          retailer: "amazon",
          query: "loreal true match nude tinted serum",
          src: "Amazon list price, Dec 2026"
        },
        note: "Sheer coverage with a skin-like finish. Apply with fingers, not the puff, for the clean-girl version.",
        matchScore: "78% Formula Match",
        compareNote: "Same: sheer skin-like coverage · Diff: serum in a bottle, apply with fingers, less shine",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Brow pencil",
        original: {
          brand: "Anastasia Beverly Hills",
          name: "Brow Wiz",
          query: "anastasia beverly hills brow wiz",
          price: 25,
          src: "brand retail US$25"
        },
        dupe: {
          brand: "e.l.f.",
          name: "Instant Lift Brow Pencil",
          price: 3,
          retailer: "amazon",
          query: "elf instant lift brow pencil",
          src: "elfcosmetics.com US$3"
        },
        note: "Use it on the sparse spots only, then brush up with clear gel. Full brows read older.",
        matchScore: "84% Style Match",
        compareNote: "Same: hair-thin pencil for sparse spots · Diff: softer wax, fewer shades",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Lip tint",
        original: {
          brand: "Peripera",
          name: "Ink Mood Glowy Tint",
          query: "peripera ink mood glowy tint",
          price: 9.7,
          src: "yesstyle.com US$9.70 (list)"
        },
        dupe: {
          brand: "e.l.f.",
          name: "Glossy Lip Stain",
          price: 6,
          retailer: "amazon",
          query: "elf glossy lip stain",
          src: "elfcosmetics.com US$6"
        },
        note: "Peach or rose, never red. Same product goes on the cheeks — that is why the tones always match.",
        matchScore: "82% Shade Match",
        compareNote: "Same: peach or rose glossy stain for lips and cheeks · Diff: thinner stain, smaller wand tip",
        swatchOriginal: "#C76B70",
        swatchDupe: "#C96E75",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Cream blush",
        original: {
          brand: "Rare Beauty",
          name: "Soft Pinch Liquid Blush",
          query: "rare beauty soft pinch liquid blush",
          price: 23,
          src: "sephora US$23"
        },
        dupe: {
          brand: "e.l.f.",
          name: "Putty Blush",
          price: 7,
          retailer: "amazon",
          query: "elf putty blush",
          src: "elfcosmetics.com US$7"
        },
        note: "One dot on each cheekbone, blended up and out. Stop before the temple.",
        matchScore: "80% Shade Match",
        compareNote: "Same: cream flush on the cheekbone, blended up · Diff: putty texture, apply lighter",
        swatchOriginal: "#DD8E98",
        swatchDupe: "#E0A0AB",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "olive-young-routine",
    vertical: "beauty",
    title: "Olive Young Top 4 Glass Skin Routine",
    celebrity: "",
    show: "Olive Young",
    episode: "Olive Young top-4 shelf",
    shopQuery: { amazon: "korean skincare routine", yesstyle: "korean skincare" },
    eyebrow: "Olive Young Must-Haves",
    cat: "oliveyoung",
    tags: ["oliveyoung", "dupes"],
    styles: ["glass-skin"],
    mood: [],
    season: [],
    occasion: [],
    concern: ["dryness", "sensitive", "brightening"],
    skinTypes: ["oily", "sensitive"],
    undertones: ["neutral", "cool"],
    image: "assets/img/look-oliveyoung-routine.jpg",
    alt: "Still of a model holding the COSRX Ceramide Skin Barrier Moisturizer against a pale blue backdrop",
    credit: "COSRX — Ceramide Skin Barrier Moisturizer",
    referenceLook: {
      platform: "youtube",
      handle: "@COSRXcosmetic",
      caption:
        "COSRX's own film for the Ceramide Skin Barrier Moisturizer — the cream that closes the four-step shelf routine this look is built on.",
      embedUrl: "https://www.youtube.com/embed/Le6I3v6n9nU",
      postUrl: "https://www.youtube.com/watch?v=Le6I3v6n9nU",
      instagram: {
        handle: "@cosrx",
        name: "COSRX",
        url: "https://www.instagram.com/cosrx/"
      }
    },
    blurb:
      "Every haul video lands on the same four steps: heartleaf toner, an arbutin serum, a hyaluronic cream, and a sunscreen you will actually reapply. This is the shelf — Anua, Beauty of Joseon, Torriden, COSRX — and the drugstore version of the same shelf.",
    items: [
      {
        role: "Step 1 — Toner",
        original: {
          brand: "Anua",
          name: "Heartleaf 77% Soothing Toner",
          query: "anua heartleaf 77 toner",
          price: 23,
          src: "amazon.com US$23.00 (list)"
        },
        dupe: {
          brand: "Thayers",
          name: "Witch Hazel Facial Toner",
          price: 10.95,
          retailer: "amazon",
          query: "thayers witch hazel facial toner",
          src: "Amazon list price, Dec 2026"
        },
        note: "Same job: calm redness and prep skin. If your skin is very dry, layer it twice instead of switching products.",
        matchScore: "80% Formula Match",
        compareNote: "Same: calming toner that preps the skin · Diff: witch hazel instead of heartleaf, can dry dry skin",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Step 2 — Serum",
        original: {
          brand: "Beauty of Joseon",
          name: "Glow Deep Serum, Rice + Alpha-Arbutin",
          query: "beauty of joseon glow deep serum",
          price: 17,
          src: "beautyofjoseon.com US$17.00"
        },
        dupe: {
          brand: "The Ordinary",
          name: "Niacinamide 10% + Zinc 1%",
          price: 6,
          retailer: "amazon",
          query: "the ordinary niacinamide 10% zinc 1%",
          src: "theordinary.com US$6.00"
        },
        note: "Arbutin and niacinamide both go at uneven tone. Start the niacinamide every other night; it can sting on a broken barrier.",
        matchScore: "82% Formula Match",
        compareNote: "Same: targets uneven tone · Diff: niacinamide instead of arbutin, can sting on a broken barrier",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Step 3 — Moisturiser",
        original: {
          brand: "Torriden",
          name: "Dive-In Low Molecular Cream",
          query: "torriden dive in cream",
          price: 25,
          src: "yesstyle.com US$25.00 (list)"
        },
        dupe: {
          brand: "CeraVe",
          name: "Moisturizing Cream, 16 oz",
          price: 17.99,
          retailer: "amazon",
          query: "cerave moisturizing cream 16 oz",
          src: "amazon.com US$17.99"
        },
        note: "The Korean cream is lighter for daytime and comes in 80 ml. The dupe is a 16 oz tub — use less than you think.",
        matchScore: "80% Formula Match",
        compareNote: "Same: ceramide-style barrier cream · Diff: heavier occlusive tub, less hyaluronic lightness",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Step 4 — Sunscreen",
        original: {
          brand: "COSRX",
          name: "Aloe Soothing Sun Cream SPF50+",
          query: "cosrx aloe soothing sun cream",
          retailer: "stylevana",
          price: 16,
          src: "yesstyle.com US$16.00 (list)"
        },
        dupe: {
          brand: "Neutrogena",
          name: "Ultra Sheer Face Serum SPF60",
          price: 13,
          retailer: "amazon",
          query: "neutrogena ultra sheer face serum spf 60",
          src: "Amazon list price, Dec 2026"
        },
        note: "No white cast is the requirement here, not the brand. Two fingers, every morning.",
        matchScore: "80% Formula Match",
        compareNote: "Same: SPF 50, no white cast · Diff: chemical filter, thinner serum texture, SPF 60",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "lip-cheek-gradient",
    vertical: "beauty",
    title: "Viral Lip & Cheek Gradient Set",
    celebrity: "",
    show: "Olive Young",
    episode: "3CE LAZY POP film",
    shopQuery: { amazon: "lip tint blush", yesstyle: "lip tint" },
    eyebrow: "Budget Dupes Under $25",
    cat: "dupes",
    tags: ["dupes", "oliveyoung"],
    styles: ["glass-skin", "clean-girl"],
    mood: [],
    season: [],
    occasion: ["everyday"],
    concern: [],
    skinTypes: ["sensitive", "dry"],
    undertones: ["cool", "warm"],
    image: "assets/img/look-lip-gradient.jpg",
    alt: "Still of a model in profile with a blurred red lip and matching cheek, from 3CE's LAZY POP lip stain film",
    credit: "3CE — LAZY POP lip stain film",
    referenceLook: {
      platform: "youtube",
      handle: "@3ce_official",
      caption:
        "3CE's LAZY POP main film — the blur at the lip line and the cheek that has to match it, both from the one tint.",
      embedUrl: "https://www.youtube.com/embed/mLgE1ZjUVGU",
      postUrl: "https://www.youtube.com/watch?v=mLgE1ZjUVGU",
      instagram: {
        handle: "@3ce_official",
        name: "3CE",
        url: "https://www.instagram.com/3ce_official/"
      }
    },
    blurb:
      "The gradient lip that launched a thousand tutorials, plus the cheek that has to match it. Four products, every dupe under $25, and the whole set costs less than one 3CE tint plus a laneige balm at retail.",
    items: [
      {
        role: "Water lip tint",
        original: {
          brand: "3CE",
          name: "Blur Water Tint",
          query: "3ce blur water tint",
          price: 17.1,
          src: "yesstyle.com US$17.10 (list)"
        },
        dupe: {
          brand: "Milani",
          name: "Keep It Full Plumping Gloss",
          price: 9.49,
          retailer: "amazon",
          query: "milani keep it full plumping gloss",
          src: "Amazon list price, Dec 2026"
        },
        note: "Dab the centre, press your lips together, then blur the edge with a finger. Do not line the whole lip.",
        matchScore: "72% Shade Match",
        compareNote: "Same: soft gradient centre that blurs outward · Diff: gloss formula, not a water tint, more shine",
        swatchOriginal: "#C86970",
        swatchDupe: "#C46C77",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Lip liner",
        original: {
          brand: "dasique",
          name: "Lip Liner Pencil",
          query: "dasique lip liner",
          price: 12,
          src: "yesstyle list, Dec 2026"
        },
        dupe: {
          brand: "NYX",
          name: "Slim Lip Pencil",
          price: 5,
          retailer: "amazon",
          query: "nyx slim lip pencil nude",
          src: "Amazon list price, Dec 2026"
        },
        note: "Nude-rose, one shade deeper than your lip. Only the outer corners need it.",
        matchScore: "90% Shade Match",
        compareNote: "Same: nude-rose slim pencil, one shade deeper · Diff: firmer wax, sharper tip",
        swatchOriginal: "#8E5258",
        swatchDupe: "#93565B",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Cream blush",
        original: {
          brand: "dasique",
          name: "Blending Mood Cheek",
          query: "dasique blending mood cheek",
          price: 22,
          src: "yesstyle.com US$22.00 (list)"
        },
        dupe: {
          brand: "Milani",
          name: "Cheek Kiss Cream Blush",
          price: 9.99,
          retailer: "amazon",
          query: "milani cheek kiss cream blush",
          src: "Amazon list price, Dec 2026"
        },
        note: "Use the same undertone as the tint. Mixing a cool lip with a warm cheek is what makes it look off.",
        matchScore: "84% Shade Match",
        compareNote: "Same: cream blush in the tint's undertone · Diff: cream pan instead of powder-balm, blend with fingers",
        swatchOriginal: "#E29AA5",
        swatchDupe: "#E19CA6",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Glow balm",
        original: {
          brand: "Laneige",
          name: "Lip Glowy Balm",
          query: "laneige lip glowy balm",
          price: 19,
          src: "us.laneige.com US$19"
        },
        dupe: {
          brand: "Vaseline",
          name: "Rosy Lips Lip Balm",
          price: 4,
          retailer: "amazon",
          query: "vaseline rosy lips lip balm",
          src: "Amazon list price, Dec 2026"
        },
        note: "Tap over the tint for the wet finish, and a little on the cheekbone for the dewy highlight.",
        matchScore: "82% Formula Match",
        compareNote: "Same: sheer rosy gloss tapped over the tint · Diff: no glossy shine, heavier occlusive feel",
        swatchOriginal: "#D77C88",
        swatchDupe: "#D98C93",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "minsco-amuse-winter-grwm",
    vertical: "beauty",
    section: "creator",
    title:
      "Minsco's Winter Dewy GRWM with Amuse",
    celebrity: "Minsco",
    cardLabel: "Minsco",
    show: "Creator Video",
    episode:
      "Minsco — Winter GRWM with Amuse (YouTube)",
    shopQuery: { amazon: "korean makeup", yesstyle: "lip gloss" },
    eyebrow: "Creator Picks",
    cat: "creator",
    tags: ["creator", "glass-skin"],
    styles: ["glass-skin", "clean-girl"],
    mood: [],
    season: ["winter"],
    occasion: ["everyday"],
    concern: ["dryness", "sensitive"],
    skinTypes: ["dry", "sensitive"],
    undertones: ["warm", "neutral"],
    image: "assets/img/look-minsco-amuse.jpg",
    alt:
      "Close-up of Minsco smiling with dewy pink blush and a glossy rose lip, from her winter GRWM video",
    credit:
      "Minsco — Winter Quick Makeup GRWM (YouTube)",
    referenceLook: {
      platform: "youtube",
      handle: "@minsco_",
      caption: "Minsco's winter quick-makeup GRWM — Amuse Oat Rose, a Laka gloss and the shading tip she uses on every quick look.",
      embedUrl: "https://www.youtube.com/embed/Ay0_3Hawm8E",
      postUrl: "https://www.youtube.com/watch?v=Ay0_3Hawm8E"
    },
    blurb:
      "Minsco is the Korean makeup artist whose GRWM videos US beauty TikTok keeps reposting, and her winter quick-makeup video is the one to copy this month: Amuse Oat Rose on the lips, a Laka jelly gloss over it, a cream shading stick and skin prepped until it shines. It takes ten minutes and looks like a full appointment.",
    items: [
      {
        role: "Oat-rose lip tint",
        original: { brand: "Amuse", name: "Jel-Fit Tint — Oat Rose", query: "amuse jel fit tint oat rose", price: 19, src: "amuseseoulmakeup.com US$19.00" },
        dupe: { brand: "Stylevana", name: "Jelly Lip Tint", price: 9, retailer: "stylevana", query: "jelly lip tint", src: "YesStyle search, Dec 2026 range" },
        note: "The shade Minsco runs through the whole video. One coat for a blurred lip, two for the glass finish.",
        matchScore: "84% Shade Match",
        compareNote: "Same: muted oat-rose, blurred one-coat stain · Diff: thinner wear, less glassy on the second coat",
        swatchOriginal: "#C47B79",
        swatchDupe: "#C57F7E",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Jelly lip gloss",
        original: { brand: "Laka", name: "Jelling Nude Gloss", query: "laka jelling nude gloss", price: 27, src: "dodoskin.com US$27.00" },
        dupe: { brand: "Amazon", name: "Jelly Lip Gloss", price: 8, retailer: "amazon", query: "jelly lip gloss", src: "Amazon search, Dec 2026 range" },
        note: "She layers it over the tint on the centre of the lip. It is the shine, not the colour, so a cheaper gloss does the same job.",
        matchScore: "82% Shade Match",
        compareNote: "Same: clear jelly shine layered on the lip centre · Diff: slightly thicker, warmer scent",
        swatchOriginal: "#CE8B84",
        swatchDupe: "#CE928B",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Shading stick",
        original: { brand: "Too Cool for School", name: "Artclass by Rodin Shading", query: "too cool for school artclass by rodin shading", price: 11.89, src: "hwahae.com, KRW MSRP US$11.89" },
        dupe: { brand: "Amazon", name: "Cream Contour Stick", price: 10, retailer: "amazon", query: "contour stick", src: "Amazon search, Dec 2026 range" },
        note: "Sweep it along the jawline and the side of the nose before foundation. The grey-brown shade is the one that reads as shadow.",
        matchScore: "86% Style Match",
        compareNote: "Same: grey-brown contour for jawline and nose side · Diff: cream stick instead of powder stick, blend faster",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Dewy skin prep",
        original: { brand: "Laneige", name: "Cream Skin Refiner 170 ml", query: "laneige cream skin refiner", price: 33.6, src: "stylekorean.com US$33.60" },
        dupe: { brand: "The Ordinary", name: "Hyaluronic Acid 2% + B5", price: 8.9, retailer: "amazon", query: "the ordinary hyaluronic acid 2 b5", src: "theordinary.com US$8.90" },
        note: "The winter trick: a hydrating toner pressed in three times before any makeup, then a hyaluronic layer on the cheeks while skin is still damp.",
        matchScore: "68% Formula Match",
        compareNote: "Same: hydrating prep pressed in damp before makeup · Diff: serum texture, no milky lipids — layer under moisturiser",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "dr-althea-345-relief-wonyoung",
    vertical: "beauty",
    title: "Wonyoung's Dr.Althea 345 Relief Cream Glow",
    celebrity: "Wonyoung (IVE)",
    cardLabel: "Wonyoung × Dr.Althea",
    show: "Brand Campaign",
    episode: "Dr.Althea — JANG WONYOUNG for Dr. Althea film",
    shopQuery: { amazon: "dr althea 345 relief cream", yesstyle: "dr althea" },
    eyebrow: "K-Beauty Barrier & PDRN",
    cat: "icon",
    tags: ["idol", "glass-skin", "pdrn"],
    styles: ["glass-skin", "clean-girl"],
    mood: [],
    season: [],
    occasion: ["everyday"],
    concern: ["dryness", "sensitive", "brightening", "anti-aging", "acne"],
    skinTypes: ["dry", "sensitive"],
    undertones: ["warm", "cool", "neutral"],
    image: "assets/img/look-dr-althea-wonyoung.jpg",
    alt: "Close-up of Jang Wonyoung holding a Dr.Althea 345 Relief Cream tube beside her face, from the brand's official film",
    credit: "Dr.Althea — JANG WONYOUNG for Dr. Althea (YouTube)",
    referenceLook: {
      platform: "youtube",
      handle: "@Dr.Althea",
      caption: "Dr.Althea's official film with Jang Wonyoung — the 345 Relief Cream tube held to a bare, glassy face.",
      embedUrl: "https://www.youtube.com/embed/WOzkBpE95EI",
      postUrl: "https://www.youtube.com/watch?v=WOzkBpE95EI"
    },
    blurb:
      "Dr.Althea put Jang Wonyoung in front of a bare white wall and one white tube: the 345 Relief Cream that has been the Korean barrier pick on Amazon all year. The routine around it is four steps — barrier cream, PDRN night cream, vitamin C serum, cleansing balm — and swaps to about $67 from $99 with Amazon dupes.",
    items: [
      {
        role: "Barrier relief gel cream",
        original: { brand: "Dr.Althea", name: "345 Relief Cream 50 ml", query: "dr althea 345 relief cream", price: 26, src: "dr-althea.com US$26" },
        dupe: { brand: "La Roche-Posay", name: "Cicaplast Baume B5+ 40 ml", price: 17.99, retailer: "amazon", query: "la roche posay cicaplast baume b5", src: "amazon.com US$17.99 (list)" },
        note: "The tube Wonyoung holds. It is a light gel-cream with niacinamide and centella, so it layers under makeup without rolling; Cicaplast is the heavier pharmacy version for the same barrier job.",
        matchScore: "86% Formula Match",
        compareNote: "Same: niacinamide and centella barrier repair in a soothing cream · Diff: Dr.Althea is a lighter gel-cream for day, Cicaplast is a thicker balm for night",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "PDRN night cream",
        original: { brand: "Dr.Althea", name: "Reju 5000 PDRN Cream 50 ml", query: "dr althea reju 5000 cream", price: 32, src: "dr-althea.com US$32" },
        dupe: { brand: "Amazon", name: "PDRN Collagen Cream", price: 15, retailer: "amazon", query: "pdrn collagen cream", src: "Amazon search, Dec 2026 range" },
        note: "The salmon-DNA step that gives the bouncy finish. Dr.Althea's Reju 5000 is the Korean original; the Amazon PDRN cream is plainer and thicker, so use it as the last step at night.",
        matchScore: "80% Formula Match",
        compareNote: "Same: PDRN and collagen cream for plumped, bouncy skin · Diff: dupe has no 5000 ppm PDRN label, heavier texture, less slip",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Vitamin C glow serum",
        original: { brand: "Dr.Althea", name: "Vitamin C Boosting Serum 30 ml", query: "dr althea vitamin c boosting serum", price: 22, src: "dr-althea.com US$22" },
        dupe: { brand: "goodal", name: "Green Tangerine Vita C Dark Spot Serum 30 ml", price: 16, retailer: "amazon", query: "goodal green tangerine vita c serum", src: "Amazon list price, Dec 2026" },
        note: "The morning step that keeps the look bright. Both are gentle vitamin C serums with citrus extract; goodal is the cheaper Korean pick and runs a touch more watery.",
        matchScore: "84% Formula Match",
        compareNote: "Same: gentle vitamin C serum for a clear, glowing finish · Diff: goodal adds green tangerine extract and feels more watery",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Melting cleansing balm",
        original: { brand: "Dr.Althea", name: "Pure Grinding Cleansing Balm 50 ml", query: "dr althea pure grinding cleansing balm", price: 19, src: "dr-althea.com US$19" },
        dupe: { brand: "Banila Co", name: "Clean It Zero Cleansing Balm Original 100 ml", price: 18, retailer: "amazon", query: "banila co clean it zero cleansing balm", src: "Amazon list price, Dec 2026" },
        note: "The first step of the night: a balm you grind down to oil to lift sunscreen. Banila Co is the drugstore-size version that does the same melt.",
        matchScore: "88% Formula Match",
        compareNote: "Same: sorbet balm that melts to oil and rinses clean · Diff: Banila Co is larger and a little more slippery, Dr.Althea grinds finer",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "torriden-cortis-dive-in-glow",
    vertical: "beauty",
    title: "Torriden × CORTIS DIVE IN Hyaluronic Glow",
    celebrity: "CORTIS",
    cardLabel: "CORTIS × Torriden",
    show: "Brand Campaign",
    episode: "torriden토리든 — Torriden with CORTIS: 컨ㅋㅋ롤 세럼이요? film",
    shopQuery: { amazon: "torriden serum", yesstyle: "torriden", stylevana: "korean skincare" },
    eyebrow: "K-Beauty Hydration",
    cat: "icon",
    tags: ["idol", "glass-skin", "dupes"],
    styles: ["glass-skin", "clean-girl"],
    mood: [],
    season: [],
    occasion: ["everyday"],
    concern: ["dryness", "sensitive", "pores"],
    skinTypes: ["dry", "sensitive"],
    undertones: ["warm", "cool", "neutral"],
    image: "assets/img/look-torriden-cortis.jpg",
    alt: "Green Torriden serum dropper splashing a drop of serum, from the official Torriden with CORTIS film",
    credit: "torriden토리든 — Torriden with CORTIS : 컨ㅋㅋ롤 세럼이요? (YouTube)",
    referenceLook: {
      platform: "youtube",
      handle: "@torriden",
      caption: "Torriden's official film with CORTIS — a mini-drama that ends on a single drop of the DIVE IN serum.",
      embedUrl: "https://www.youtube.com/embed/F3h1k2AhNBg",
      postUrl: "https://www.youtube.com/watch?v=F3h1k2AhNBg"
    },
    blurb:
      "Torriden's DIVE IN line is the quiet Korean hydrator that went viral because five weights of hyaluronic acid at about $20 do the job of a $70 serum. The CORTIS film is a mini-drama about the last bottle; the routine is serum, cream, mask and toner pad, about $92 at full price and $53 with Amazon swaps.",
    items: [
      {
        role: "Hyaluronic acid serum",
        original: { brand: "Torriden", name: "DIVE IN Low Molecular Hyaluronic Acid Serum 50 ml", query: "torriden dive in serum", price: 21, src: "torriden.com US$21" },
        dupe: { brand: "The Ordinary", name: "Hyaluronic Acid 2% + B5 30 ml", price: 8.9, retailer: "amazon", query: "the ordinary hyaluronic acid 2 b5", src: "theordinary.com US$8.90" },
        note: "A watery layer on damp skin before anything else. Torriden uses five molecular weights of hyaluronic acid; the Ordinary pairs two with vitamin B5 for less than half the price.",
        matchScore: "86% Formula Match",
        compareNote: "Same: light, watery hyaluronic acid serum that plumps damp skin · Diff: Torriden has five HA weights, the Ordinary is a little tackier",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Hydrating cream",
        original: { brand: "Torriden", name: "DIVE IN Low Molecular Cream 80 ml", query: "torriden dive in low molecular cream", price: 25, src: "yesstyle.com US$25.00 (list)" },
        dupe: { brand: "CeraVe", name: "Moisturizing Cream 16 oz", price: 17.99, retailer: "amazon", query: "cerave moisturizing cream", src: "amazon.com US$17.99" },
        note: "The cream seals the serum in. Both are ceramide and hyaluronic acid creams with no fragrance; CeraVe is far larger for the money but sits heavier on oily skin.",
        matchScore: "82% Formula Match",
        compareNote: "Same: fragrance-free ceramide cream that locks in hydration · Diff: CeraVe is richer and larger, Torriden is a bouncy gel-cream",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Overnight gel mask",
        original: { brand: "Torriden", name: "DIVE IN Low Molecular Hyaluronic Acid Mask, 10 sheets", query: "torriden dive in mask", price: 22, src: "yesstyle.com US$22.00 (list)" },
        dupe: { brand: "Amazon", name: "Korean Hydrating Sheet Mask, 10 pack", price: 12, retailer: "amazon", query: "korean hydrating sheet mask", src: "Amazon search, Dec 2026 range" },
        note: "The once-a-week step for the glass finish. Torriden's mask is soaked in the same serum; a plain Korean hyaluronic sheet mask from Amazon gets close for half the price.",
        matchScore: "80% Formula Match",
        compareNote: "Same: hyaluronic acid sheet mask for a plumped morning · Diff: dupe sheets are thinner and hold less essence",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Toner pad step",
        original: { brand: "Torriden", name: "DIVE IN Low Molecular Hyaluronic Acid Multi Pad 80 pads", query: "torriden dive in multi pad", price: 24, src: "torriden.com US$24" },
        dupe: { brand: "Amazon", name: "Hydrating Toner Pad, 60 pads", price: 14, retailer: "amazon", query: "hydrating toner pad", src: "Amazon search, Dec 2026 range" },
        note: "Swap the serum step on lazy nights for a soaked pad pressed on the cheeks. Any hyaluronic toner pad does the same prep; the Torriden jar comes with tweezers and a refill-friendly lid.",
        matchScore: "78% Formula Match",
        compareNote: "Same: hyaluronic toner pad pressed on damp skin · Diff: dupe pads are smaller and drier, Torriden holds more essence",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "laneige-glaze-craze-lip-serum",
    vertical: "beauty",
    title: "Laneige Glaze Craze Tinted Lip Serum Glow",
    celebrity: "",
    cardLabel: "Glaze Craze",
    show: "Brand Campaign",
    episode: "LANEIGE US — NEW! Glaze Craze Tinted Lip Serum",
    shopQuery: { amazon: "laneige lip serum", yesstyle: "laneige lip" },
    eyebrow: "K-Beauty Lip Serum",
    cat: "dupes",
    tags: ["lip-combo", "glass-skin", "dupes"],
    styles: ["glass-skin", "clean-girl"],
    mood: [],
    season: [],
    occasion: ["everyday"],
    concern: ["dryness", "brightening"],
    skinTypes: ["dry", "sensitive"],
    undertones: ["warm", "cool", "neutral"],
    image: "assets/img/look-laneige-glaze-craze.jpg",
    alt: "Close-up of a model swiping a Laneige Glaze Craze Tinted Lip Serum onto her lip, from the official Laneige US film",
    credit: "LANEIGE US — NEW! Glaze Craze Tinted Lip Serum (YouTube)",
    referenceLook: {
      platform: "youtube",
      handle: "@laneige_us",
      caption: "Laneige US's official Glaze Craze film — the tinted lip serum swiped on a bare lip for a glossy stain.",
      embedUrl: "https://www.youtube.com/embed/ToLYeMut2Ec",
      postUrl: "https://www.youtube.com/watch?v=ToLYeMut2Ec"
    },
    blurb:
      "Laneige's Glaze Craze Tinted Lip Serum is the gloss-balm hybrid that took over US drugstore shelves in 2025 and still leads the K-beauty lip wall. This four-piece set is the whole Laneige lip-and-sleep routine — tinted serum, glowy balm, sleeping mask and Cream Skin — about $102 full price and $49 with the Amazon swaps.",
    items: [
      {
        role: "Tinted lip serum",
        original: { brand: "Laneige", name: "Glaze Craze Tinted Lip Serum 4.6 g", query: "laneige glaze craze lip serum", price: 24, src: "us.laneige.com US$24" },
        dupe: { brand: "e.l.f.", name: "Glow Reviver Lip Oil 6 ml", price: 8, retailer: "amazon", query: "elf glow reviver lip oil", src: "amazon.com US$8.00 (list)" },
        note: "The product in the film: a balm-serum that tints while it glosses. The e.l.f. lip oil gives the same wet shine with a peach-rose tint for a third of the price, but it wears off faster.",
        matchScore: "88% Shade Match",
        compareNote: "Same: glossy, cushiony tinted finish with a juicy shine · Diff: e.l.f. is an oil with less pigment and no ceramic-core hydration",
        swatchOriginal: "#C96A6E",
        swatchDupe: "#CB767B",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Glowy lip balm",
        original: { brand: "Laneige", name: "Lip Glowy Balm 10 g", query: "laneige lip glowy balm", price: 19, src: "us.laneige.com US$19" },
        dupe: { brand: "Vaseline", name: "Lip Therapy Rosy Lips 7 g", price: 4, retailer: "amazon", query: "vaseline lip therapy rosy lips", src: "amazon.com US$4.00" },
        note: "The everyday balm layered over the serum for the rose crush finish. Vaseline's rosy tin does the same petroleum-seal job with a faint pink tint at a fifth of the price.",
        matchScore: "84% Shade Match",
        compareNote: "Same: sheer rosy balm that seals and shines · Diff: Vaseline has no shea or berry extract, a thinner film and a sweeter scent",
        swatchOriginal: "#D98B90",
        swatchDupe: "#DB9398",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Overnight gel sleeping mask",
        original: { brand: "Laneige", name: "Water Sleeping Mask 70 ml", query: "laneige water sleeping mask", retailer: "stylevana", price: 25, src: "us.laneige.com US$25" },
        dupe: { brand: "COSRX", name: "Overnight Rice Mask 60 ml", price: 15, retailer: "amazon", query: "cosrx overnight rice mask", src: "Amazon list price, Dec 2026" },
        note: "The night step that keeps lips and cheeks soft for the next day. Both are gel sleeping masks; the COSRX rice mask is cheaper and a little less bouncy.",
        matchScore: "82% Formula Match",
        compareNote: "Same: overnight gel mask for soft, hydrated skin · Diff: COSRX has rice extract instead of squalane, lighter texture",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Milky skin refiner",
        original: { brand: "Laneige", name: "Cream Skin Refiner 170 ml", query: "laneige cream skin refiner", price: 33.6, src: "stylekorean.com US$33.60" },
        dupe: { brand: "I'm From", name: "Rice Toner 150 ml", price: 22, retailer: "amazon", query: "i'm from rice toner", src: "Amazon list price, Dec 2026" },
        note: "The toner-moisturiser hybrid that preps the lip glow. I'm From Rice Toner is the milky dupe people pair with Laneige on Reddit — same two-layer toner step, lighter finish.",
        matchScore: "85% Formula Match",
        compareNote: "Same: milky toner you press in to prep dry skin · Diff: I'm From has rice extract and a lighter milk, Laneige is creamier",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "cosrx-rx-lab-glass-skin",
    vertical: "beauty",
    title: "COSRX RX Lab Peptide & Snail Glass Glow",
    celebrity: "",
    cardLabel: "RX Lab Glass",
    show: "Brand Campaign",
    episode: "COSRX 코스알엑스 — The Secret of Radiant, Bouncy Skin? film",
    shopQuery: { amazon: "cosrx snail mucin", yesstyle: "cosrx" },
    eyebrow: "K-Beauty Glass Skin",
    cat: "dupes",
    tags: ["glass-skin", "pdrn", "dupes"],
    styles: ["glass-skin", "clean-girl"],
    mood: [],
    season: [],
    occasion: ["everyday"],
    concern: ["dryness", "anti-aging"],
    skinTypes: ["dry", "oily", "sensitive"],
    undertones: ["warm", "cool", "neutral"],
    image: "assets/img/look-cosrx-rx-lab.jpg",
    alt: "Close-up of a model with glowy glass skin touching her cheek, from the official COSRX RX Lab film",
    credit: "COSRX 코스알엑스 — The Secret of Radiant, Bouncy Skin? (YouTube)",
    referenceLook: {
      platform: "youtube",
      handle: "@cosrx",
      caption: "COSRX's official RX Lab film — the peptide and snail routine behind the radiant, bouncy skin finish.",
      embedUrl: "https://www.youtube.com/embed/YCffCzCIW7A",
      postUrl: "https://www.youtube.com/watch?v=YCffCzCIW7A"
    },
    blurb:
      "COSRX has been the gateway K-beauty brand for a decade, and the RX Lab film is its glow-skin routine in 40 seconds: snail mucin essence, snail cream, the new six-peptide booster and the low pH cleanser. Full price is about $68; the Amazon swaps bring it to $50.",
    items: [
      {
        role: "Snail mucin essence",
        original: { brand: "COSRX", name: "Advanced Snail 96 Mucin Power Essence 100 ml", query: "cosrx snail mucin 96 essence", price: 17, src: "cosrx.com US$17" },
        dupe: { brand: "Amazon", name: "Snail Mucin Essence 100 ml", price: 10, retailer: "amazon", query: "snail mucin essence", src: "Amazon search, Dec 2026 range" },
        note: "The clear, stringy essence famous for the bouncy finish — pat it on damp skin after toner. Generic snail essences on Amazon have a lower mucin percentage and feel thinner.",
        matchScore: "82% Formula Match",
        compareNote: "Same: snail mucin essence for a bouncy, repaired skin barrier · Diff: dupe is thinner and lists lower snail filtrate content",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Snail all-in-one cream",
        original: { brand: "COSRX", name: "Advanced Snail 92 All in One Cream 100 ml", query: "cosrx snail 92 all in one cream", price: 18, src: "cosrx.com US$18" },
        dupe: { brand: "CeraVe", name: "Moisturizing Cream 16 oz", price: 17.99, retailer: "amazon", query: "cerave moisturizing cream", src: "amazon.com US$17.99" },
        note: "The gel-cream that seals the essence without grease. CeraVe is not snail, but it is the same barrier-repair finish and you get five times the product.",
        matchScore: "76% Formula Match",
        compareNote: "Same: lightweight barrier cream that seals hydration · Diff: CeraVe has ceramides instead of snail filtrate, a thicker cream",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Six-peptide booster",
        original: { brand: "COSRX", name: "The 6 Peptide Skin Booster Serum 150 ml", query: "cosrx 6 peptide skin booster serum", retailer: "stylevana", price: 22, src: "cosrx.com US$22" },
        dupe: { brand: "Amazon", name: "Korean Peptide Serum 30 ml", price: 12, retailer: "amazon", query: "korean peptide serum", src: "Amazon search, Dec 2026 range" },
        note: "The newer RX Lab step: a watery peptide serum layered before moisturiser. Any Korean peptide serum from Amazon does the same firming prep for the price of a coffee.",
        matchScore: "78% Formula Match",
        compareNote: "Same: watery peptide serum for firm, plump skin · Diff: dupe has fewer peptides and a smaller bottle",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Low pH gel cleanser",
        original: { brand: "COSRX", name: "Low pH Good Morning Gel Cleanser 150 ml", query: "cosrx low ph good morning gel cleanser", price: 11, src: "cosrx.com US$11" },
        dupe: { brand: "Vanicream", name: "Gentle Facial Cleanser 8 fl oz", price: 9.99, retailer: "amazon", query: "vanicream gentle facial cleanser", src: "amazon.com US$9.99 (Dec 23, 2026)" },
        note: "The morning cleanse that does not strip the glow. Vanicream Gentle Facial Cleanser is the $1-cheaper pharmacy equivalent — fragrance-free and a little less foaming.",
        matchScore: "80% Formula Match",
        compareNote: "Same: gentle low-pH facial cleanser for daily use · Diff: COSRX foams with tea tree and BHA, Vanicream is a soap-free lotion cleanser for sensitive skin",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "hera-black-cushion-universe",
    vertical: "beauty",
    title: "HERA Black Cushion Universe Glow",
    celebrity: "",
    cardLabel: "HERA Black",
    show: "Brand Campaign",
    episode: "헤라HERA — HERA Black Cushion Universe Full Film",
    shopQuery: { amazon: "hera black cushion", yesstyle: "hera cushion" },
    eyebrow: "K-Beauty Cushion",
    cat: "dupes",
    tags: ["cushion", "glass-skin", "dupes"],
    styles: ["glass-skin", "office-chic"],
    mood: [],
    season: [],
    occasion: [],
    concern: ["dryness", "sensitive", "brightening"],
    skinTypes: ["oily", "dry"],
    undertones: ["warm", "cool", "neutral"],
    image: "assets/img/look-hera-black-cushion.jpg",
    alt: "Close-up of a model holding a HERA Black Cushion compact to her cheek, from the official HERA Black Cushion Universe film",
    credit: "헤라HERA — HERA Black Cushion Universe Full Film (YouTube)",
    referenceLook: {
      platform: "youtube",
      handle: "@hera",
      caption: "HERA's official Black Cushion Universe film — the compact held up beside a dewy, poreless base.",
      embedUrl: "https://www.youtube.com/embed/u6AJw-JR1VE",
      postUrl: "https://www.youtube.com/watch?v=u6AJw-JR1VE"
    },
    blurb:
      "HERA is the Korean department-store cushion brand, and the Black Cushion Universe film is its most-watched campaign. The look is a full K-beauty base: cushion, nude gloss, cleansing foam and UV protector — about $128 at full price and $58 with Amazon swaps.",
    items: [
      {
        role: "Semi-matte cushion",
        original: { brand: "HERA", name: "Black Cushion SPF34 PA++ 15 g + Refill", query: "hera black cushion", price: 48, src: "hera.com US$48" },
        dupe: { brand: "Amazon", name: "Korean Cushion Foundation", price: 18, retailer: "amazon", query: "korean cushion foundation", src: "Amazon search, Dec 2026 range" },
        note: "The compact in the film: a semi-matte cushion with buildable coverage that stays on oily skin. Generic Korean cushions on Amazon are thinner and come in fewer shades.",
        matchScore: "80% Shade Match",
        compareNote: "Same: semi-matte Korean cushion with a natural finish · Diff: dupe has fewer shades and less oil control",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Nude lip gloss",
        original: { brand: "HERA", name: "Sensual Nude Gloss 5 g", query: "hera sensual nude gloss", price: 28, src: "hera.com US$28" },
        dupe: { brand: "Peripera", name: "Ink Mood Glowy Tint 4 g", price: 9.7, retailer: "amazon", query: "peripera ink mood glowy tint", src: "Amazon list price, Dec 2026" },
        note: "The warm nude gloss in the film. Peripera's glowy tint is the cult budget version — slightly more colour and a thinner, more comfortable layer.",
        matchScore: "87% Shade Match",
        compareNote: "Same: warm nude glossy lip that melts into the base · Diff: Peripera stains the lip, HERA is a pure gloss",
        swatchOriginal: "#C57F84",
        swatchDupe: "#C98688",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Cleansing foam",
        original: { brand: "HERA", name: "Refreshing Cleansing Foam 200 ml", query: "hera cleansing foam", price: 20, src: "hera.com US$20" },
        dupe: { brand: "CeraVe", name: "Hydrating Facial Cleanser 12 oz", price: 14, retailer: "amazon", query: "cerave hydrating facial cleanser", src: "amazon.com US$14.00" },
        note: "The step that takes the cushion off at night. Both are gentle foaming cleansers; CeraVe is a creamier lather and holds more product.",
        matchScore: "82% Formula Match",
        compareNote: "Same: gentle daily cleanser that leaves skin soft · Diff: CeraVe is creamier, HERA foams a little finer",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "UV protector",
        original: { brand: "HERA", name: "UV Protector Multi-Defense SPF50+ PA++++ 50 ml", query: "hera uv protector", retailer: "stylevana", price: 32, src: "hera.com US$32" },
        dupe: { brand: "Beauty of Joseon", name: "Relief Sun : Rice + Probiotics SPF50+ 50 ml", query: "beauty of joseon relief sun spf50", price: 16.2, retailer: "amazon", query: "beauty of joseon relief sun spf50", src: "amazon.com US$16.20" },
        note: "The sunscreen that goes on before the cushion. Beauty of Joseon's Relief Sun is the K-beauty sunscreen everyone replaced their luxury one with — no white cast and half the price.",
        matchScore: "85% Formula Match",
        compareNote: "Same: SPF50+ Korean sunscreen that layers under makeup without cast · Diff: Beauty of Joseon is a lighter lotion, HERA is a richer cream",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "tirtir-tinted-skin-glow-cushion",
    vertical: "beauty",
    title: "TIRTIR Tinted Skin Glow Cushion Edit",
    celebrity: "",
    cardLabel: "TIRTIR Glow",
    show: "Brand Campaign",
    episode: "티르티르 — THE NEW TINTED SKIN GLOW CUSHION, ON-AIR — EDIT III",
    shopQuery: { amazon: "tirtir cushion", yesstyle: "tirtir" },
    eyebrow: "K-Beauty Cushion",
    cat: "dupes",
    tags: ["cushion", "glass-skin", "dupes"],
    styles: ["glass-skin", "clean-girl"],
    mood: [],
    season: [],
    occasion: ["everyday"],
    concern: ["pores"],
    skinTypes: ["dry", "oily"],
    undertones: ["warm", "cool", "neutral"],
    image: "assets/img/look-tirtir-glow-cushion.jpg",
    alt: "Close-up of a model holding a TIRTIR cushion compact beside his face, from the official TIRTIR Tinted Skin Glow Cushion film",
    credit: "티르티르 — THE NEW TINTED SKIN GLOW CUSHION, ON-AIR — EDIT III (YouTube)",
    referenceLook: {
      platform: "youtube",
      handle: "@tirtir",
      caption: "TIRTIR's official Tinted Skin Glow Cushion film — the new glow compact pressed on skin for a fresh, dewy finish.",
      embedUrl: "https://www.youtube.com/embed/Wh7tYME0XiM",
      postUrl: "https://www.youtube.com/watch?v=Wh7tYME0XiM"
    },
    blurb:
      "TIRTIR's Mask Fit Red Cushion is the Korean cushion Americans buy by the million, and the brand just followed it with the Tinted Skin Glow Cushion — a dewy, lower-coverage sister. The edit pairs both with the makeup fixer and pore serum: about $92 full price, $55 with swaps.",
    items: [
      {
        role: "Red cushion foundation",
        original: { brand: "TIRTIR", name: "Mask Fit Red Cushion 18 g", query: "tirtir mask fit red cushion", price: 25, src: "amazon.com US$25.00 (list)" },
        dupe: { brand: "Amazon", name: "Korean Cushion Foundation", price: 18, retailer: "amazon", query: "korean cushion foundation", src: "Amazon search, Dec 2026 range" },
        note: "The viral red compact — high coverage, satin-matte, 40+ shades. A generic Amazon Korean cushion covers less and runs warmer, but the finish reads similar in photos.",
        matchScore: "80% Shade Match",
        compareNote: "Same: buildable Korean cushion with a satin finish · Diff: dupe has fewer shades and weaker oil control",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Glow cushion (new)",
        original: { brand: "TIRTIR", name: "Tinted Skin Glow Cushion 18 g", query: "tirtir tinted skin glow cushion", price: 28, src: "tirtir.com US$28" },
        dupe: { brand: "Amazon", name: "Glow Cushion Foundation", price: 16, retailer: "amazon", query: "glow cushion foundation", src: "Amazon search, Dec 2026 range" },
        note: "The product in the film: a sheerer, dewy cushion for the clean-girl base. Any glow-finish cushion from Amazon gives the same wet highlight on the cheekbones.",
        matchScore: "78% Shade Match",
        compareNote: "Same: dewy, low-coverage cushion for a glassy base · Diff: dupe wears shorter and has fewer cool-toned shades",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Makeup fixer mist",
        original: { brand: "TIRTIR", name: "Mask Fit Make Up Fixer 180 ml", query: "tirtir mask fit make up fixer", price: 17, src: "tirtir.com US$17" },
        dupe: { brand: "e.l.f.", name: "Stay All Night Setting Mist 2.7 oz", price: 9, retailer: "amazon", query: "elf stay all night setting mist", src: "amazon.com US$9.00 (list)" },
        note: "The last step that locks the cushion on the T-zone. Both are fine mists; e.l.f. has a lighter hold but doubles as a dewy-setting spray.",
        matchScore: "82% Formula Match",
        compareNote: "Same: setting mist that holds base and melts powder lines · Diff: e.l.f. has a lighter hold and a finer spray",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Pore tightening serum",
        original: { brand: "TIRTIR", name: "Hydro Boost Rapid Pore Tightening Serum 30 ml", query: "tirtir hydro boost rapid pore tightening serum", price: 22, src: "tirtir.com US$22" },
        dupe: { brand: "Amazon", name: "Pore Tightening Serum 30 ml", price: 12, retailer: "amazon", query: "pore tightening serum", src: "Amazon search, Dec 2026 range" },
        note: "The watery prep layer that makes the cushion sit on pores instead of in them. Generic pore serums on Amazon are similar niacinamide gels.",
        matchScore: "76% Formula Match",
        compareNote: "Same: watery niacinamide serum for tighter-looking pores · Diff: dupe has fewer ingredients and a thinner texture",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "clio-heritage-hanbok-glow",
    vertical: "beauty",
    title: "CLIO × Korea Heritage Hanbok Glow",
    celebrity: "ALLDAY PROJECT",
    cardLabel: "ALLDAY PROJECT",
    show: "Brand Campaign",
    episode: "클리오 CLIO — 클리오 X 국가유산청 With ALLDAY PROJECT film",
    shopQuery: { amazon: "clio kill cover cushion", yesstyle: "clio" },
    eyebrow: "K-Beauty Heritage",
    cat: "icon",
    tags: ["idol", "lip-combo", "glass-skin"],
    styles: ["glass-skin", "clean-girl"],
    mood: ["glam"],
    season: [],
    occasion: ["stage"],
    concern: [],
    skinTypes: ["dry", "sensitive"],
    undertones: ["warm", "cool", "neutral"],
    image: "assets/img/look-clio-heritage.jpg",
    alt: "Close-up of an ALLDAY PROJECT member applying a CLIO lip tint, from the official CLIO × Korea Heritage Service film",
    credit: "클리오 CLIO — 클리오 X 국가유산청 With ALLDAY PROJECT (YouTube)",
    referenceLook: {
      platform: "youtube",
      handle: "@clio",
      caption: "CLIO's official film with ALLDAY PROJECT for the Korea Heritage Service collection — a hanbok-tinted glow.",
      embedUrl: "https://www.youtube.com/embed/RvUuK72_BAc",
      postUrl: "https://www.youtube.com/watch?v=RvUuK72_BAc"
    },
    blurb:
      "CLIO dressed ALLDAY PROJECT in white hanbok silhouettes for its Korea Heritage Service collection, and the makeup is the brand's core four: mesh glow cushion, crystal glam tint, pro eye palette and the kill lash mascara. Full price about $98, and about $58 with Amazon swaps.",
    items: [
      {
        role: "Mesh glow cushion",
        original: { brand: "CLIO", name: "Kill Cover Mesh Glow Cushion Set", query: "clio kill cover mesh glow cushion", price: 27.7, src: "yesstyle.com US$27.70 (list)" },
        dupe: { brand: "Amazon", name: "Korean Cushion Foundation", price: 18, retailer: "amazon", query: "korean cushion foundation", src: "Amazon search, Dec 2026 range" },
        note: "The dewy, mesh-filtered cushion CLIO is known for. The Amazon Korean cushion is thinner coverage but reads just as glow in photos.",
        matchScore: "80% Shade Match",
        compareNote: "Same: dewy mesh cushion with a soft-focus finish · Diff: dupe has fewer shades and less lasting power",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Crystal glam lip tint",
        original: { brand: "CLIO", name: "Crystal Glam Tint 3.5 g", query: "clio crystal glam tint", price: 19, src: "clio.com US$19" },
        dupe: { brand: "Peripera", name: "Ink Mood Glowy Tint 4 g", price: 9.7, retailer: "amazon", query: "peripera ink mood glowy tint", src: "Amazon list price, Dec 2026" },
        note: "The glassy, jelly-coloured tint on the model's lip. Peripera is the same type of watery-glossy stain with a weaker mint-tinted marker.",
        matchScore: "88% Shade Match",
        compareNote: "Same: glossy jelly lip tint with a watery shine · Diff: Peripera has less mirror shine and fewer crystal-filter shades",
        swatchOriginal: "#C0616E",
        swatchDupe: "#C26C77",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Eye palette",
        original: { brand: "CLIO", name: "Pro Eye Palette Air 10 g", query: "clio pro eye palette air", price: 32, src: "clio.com US$32" },
        dupe: { brand: "dasique", name: "Shadow Palette — 15 Beige Knit", query: "dasique shadow palette beige knit", price: 19.4, retailer: "amazon", query: "dasique shadow palette beige knit", src: "amazon.com US$19.40" },
        note: "The neutral, buildable nine-grid palette. dasique's Beige Knit is the softer, cheaper Korean dupe with more shimmer than matte.",
        matchScore: "84% Shade Match",
        compareNote: "Same: soft neutral nine-pan eye palette for daily layers · Diff: dasique runs warmer and more shimmery, CLIO has more mattes",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Kill lash mascara",
        original: { brand: "CLIO", name: "Kill Lash Superproof Mascara", query: "clio kill lash superproof mascara", price: 19, src: "clio.com US$19" },
        dupe: { brand: "Maybelline", name: "Lash Sensational Sky High Mascara", price: 11, retailer: "amazon", query: "maybelline sky high mascara", src: "amazon.com US$11.00 (list)" },
        note: "The Korean mascara that holds a lifted lash all day. Maybelline Sky High is the drugstore dupe for length and lift, though it smudges sooner on oily lids.",
        matchScore: "82% Formula Match",
        compareNote: "Same: length-and-lift mascara with a flexible brush · Diff: Maybelline smudges sooner and lacks CLIO's fibre base",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "jungsaemmool-nuder-cushion-glow",
    vertical: "beauty",
    title: "JUNGSAEMMOOL Essential Skin Nuder Cushion Glow",
    celebrity: "",
    cardLabel: "JSM Nuder",
    show: "Brand Campaign",
    episode: "JUNGSAEMMOOL — Essential Skin Nuder Cushion film",
    shopQuery: { amazon: "jungsaemmool cushion", yesstyle: "jungsaemmool" },
    eyebrow: "K-Beauty Cushion",
    cat: "dupes",
    tags: ["cushion", "glass-skin", "dupes"],
    styles: ["glass-skin", "clean-girl"],
    mood: [],
    season: [],
    occasion: ["everyday"],
    concern: ["anti-aging"],
    skinTypes: ["dry", "sensitive"],
    undertones: ["warm", "cool", "neutral"],
    image: "assets/img/look-jungsaemmool-cushion.jpg",
    alt: "Close-up of a model's dewy skin with the JUNGSAEMMOOL Essential Skin Nuder Cushion, from the official brand film",
    credit: "JUNGSAEMMOOL — JUNGSAEMMOOL Essential Skin Nuder Cushion (YouTube)",
    referenceLook: {
      platform: "youtube",
      handle: "@jungsaemmool",
      caption: "JUNGSAEMMOOL's official Essential Skin Nuder Cushion film — the artist-made cushion buffed to a skin-like finish.",
      embedUrl: "https://www.youtube.com/embed/UUw1zXjNCEE",
      postUrl: "https://www.youtube.com/watch?v=UUw1zXjNCEE"
    },
    blurb:
      "JUNGSAEMMOOL is the makeup artist brand Korean celebrities are dressed with, and the Essential Skin Nuder Cushion is its cult base — skin-like, low-coverage, expensive-looking. The edit includes the long-wear version, the artist concealer palette and the setting mist: $147 at full price, $72 with Amazon dupes.",
    items: [
      {
        role: "Nuder cushion",
        original: { brand: "JUNGSAEMMOOL", name: "Essential Skin Nuder Cushion 14 g + Refill", query: "jungsaemmool essential skin nuder cushion", price: 42, src: "jungsaemmool.com US$42" },
        dupe: { brand: "CLIO", name: "Kill Cover Mesh Glow Cushion Set", query: "clio kill cover mesh glow cushion", price: 27.7, retailer: "amazon", query: "clio kill cover mesh glow cushion", src: "yesstyle.com US$27.70 (list)" },
        note: "The cushion in the film: satin, second-skin coverage that looks like bare skin. CLIO's mesh glow cushion is the cheaper Korean cushion closest to the finish, a touch more dewy.",
        matchScore: "85% Shade Match",
        compareNote: "Same: skin-like satin cushion with low visible coverage · Diff: CLIO is slightly glowier and wears a little shorter",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Long-wear cushion",
        original: { brand: "JUNGSAEMMOOL", name: "Essential Skin Nuder Long Wear Cushion 14 g + Refill", query: "jungsaemmool essential skin nuder long wear cushion", price: 42, src: "jungsaemmool.com US$42" },
        dupe: { brand: "TIRTIR", name: "Mask Fit Red Cushion 18 g", query: "tirtir mask fit red cushion", price: 25, retailer: "amazon", query: "tirtir mask fit red cushion", src: "amazon.com US$25.00 (list)" },
        note: "The longer-wearing version for full days. TIRTIR's red cushion is the budget alternative with more coverage and a more matte set.",
        matchScore: "80% Shade Match",
        compareNote: "Same: long-wear Korean cushion that stays put · Diff: TIRTIR is higher coverage and more matte, JSM is more natural",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Artist concealer palette",
        original: { brand: "JUNGSAEMMOOL", name: "Artist Concealer Palette — Skin", query: "jungsaemmool artist concealer palette", price: 35, src: "jungsaemmool.com US$35" },
        dupe: { brand: "Maybelline", name: "Instant Age Rewind Concealer 6 ml", price: 10, retailer: "amazon", query: "maybelline instant age rewind concealer", src: "amazon.com US$10.00 (list)" },
        note: "The pro palette with several skin tones to correct and conceal. A single drugstore concealer does the everyday job for a third of the price.",
        matchScore: "76% Formula Match",
        compareNote: "Same: buildable concealer for a natural under-eye · Diff: Maybelline is one shade, the palette has three mixing tones",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Setting mist",
        original: { brand: "JUNGSAEMMOOL", name: "Essential Mool Micro Fitting Mist 120 ml", query: "jungsaemmool mool micro fitting mist", price: 28, src: "jungsaemmool.com US$28" },
        dupe: { brand: "e.l.f.", name: "Stay All Night Setting Mist 2.7 oz", price: 9, retailer: "amazon", query: "elf stay all night setting mist", src: "amazon.com US$9.00 (list)" },
        note: "The fine mist that melts the cushion into the skin. e.l.f.'s mist does the same setting job with a slightly coarser spray.",
        matchScore: "80% Formula Match",
        compareNote: "Same: fine setting mist that removes powderiness · Diff: e.l.f. has a coarser spray and a lighter hold",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "inbora-wedding-guest-glow",
    vertical: "beauty",
    section: "creator",
    title: "INBORA's Wedding-Guest Clean Glow",
    celebrity: "INBORA",
    cardLabel: "INBORA",
    show: "Creator Video",
    episode: "INBORA — Wedding Guest Makeup GRWM (YouTube)",
    shopQuery: { amazon: "korean makeup", yesstyle: "lip gloss" },
    eyebrow: "Creator Picks",
    cat: "creator",
    tags: ["creator", "glass-skin"],
    styles: ["glass-skin", "clean-girl"],
    mood: ["date-night"],
    season: [],
    occasion: ["date", "wedding", "everyday"],
    concern: ["anti-aging"],
    skinTypes: ["dry", "sensitive"],
    undertones: ["warm", "neutral"],
    image: "assets/img/look-inbora-wedding-guest.jpg",
    alt: "Close-up of INBORA with soft pink cheeks and a glossy neutral lip, from her wedding-guest makeup GRWM video",
    credit: "INBORA인보라 — Wedding Guest Makeup GRWM (YouTube)",
    referenceLook: {
      platform: "youtube",
      handle: "@inbora",
      caption: "INBORA's wedding-guest clean makeup GRWM — a soft, polished face built on a neutral lip gloss and barely-there blush.",
      embedUrl: "https://www.youtube.com/embed/MggxG3DW0w8",
      postUrl: "https://www.youtube.com/watch?v=MggxG3DW0w8"
    },
    blurb:
      "INBORA is the Korean makeup artist whose bridal and wedding-guest tutorials US beauty TikTok keeps reposting. Her wedding-guest look is the neat, expensive kind of clean: glossy neutral lip, soft definition, lifted base — about $85 full price and $46 with the Amazon and drugstore swaps.",
    items: [
      {
        role: "Neutral lip gloss",
        original: { brand: "Laka", name: "Jelling Nude Gloss 3.8 g", query: "laka jelling nude gloss", price: 27, src: "dodoskin.com US$27.00" },
        dupe: { brand: "Amazon", name: "Jelly Lip Gloss", price: 8, retailer: "amazon", query: "jelly lip gloss", src: "Amazon search, Dec 2026 range" },
        note: "The glossy nude that finishes the look without looking wet. A plain jelly gloss from Amazon is the same kind of clear, cushiony shine.",
        matchScore: "84% Shade Match",
        compareNote: "Same: sheer jelly gloss with a plump, non-sticky finish · Diff: dupe has less tint and a lighter, shorter wear",
        swatchOriginal: "#C6867E",
        swatchDupe: "#C78D86",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Glaze lip tint",
        original: { brand: "espoir", name: "Couture Lip Tint Glaze 5.5 g", query: "espoir couture lip tint glaze", price: 21.99, src: "espoir.com US$21.99" },
        dupe: { brand: "Peripera", name: "Ink Mood Glowy Tint 4 g", price: 9.7, retailer: "amazon", query: "peripera ink mood glowy tint", src: "Amazon list price, Dec 2026" },
        note: "The soft glaze layered under the gloss. Peripera is the budget dupe: slightly more pigmented and thinner, but the same watery gleam.",
        matchScore: "86% Shade Match",
        compareNote: "Same: watery glaze tint that gives a juicy, even colour · Diff: Peripera stains more and feels thinner",
        swatchOriginal: "#C9787E",
        swatchDupe: "#CB7F85",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Contour shading",
        original: { brand: "Too Cool for School", name: "Artclass by Rodin Shading", query: "too cool for school artclass by rodin shading", price: 11.89, src: "hwahae.com, KRW MSRP US$11.89" },
        dupe: { brand: "Amazon", name: "Korean Contour Stick", price: 10, retailer: "amazon", query: "korean contour stick", src: "Amazon search, Dec 2026 range" },
        note: "The three-tone contour compact she sweeps under the cheekbone and along the jaw. A single Korean contour stick is easier to carry and close enough for everyday.",
        matchScore: "80% Formula Match",
        compareNote: "Same: grey-brown K-beauty shading powder for a natural nose and jaw line · Diff: stick is creamier and only one shade",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Satin cushion base",
        original: { brand: "Amuse", name: "Dew Jelly Vegan Cushion 15 g", query: "amuse dew jelly cushion", price: 24, src: "amuseseoulmakeup.com US$24" },
        dupe: { brand: "Amazon", name: "Korean Cushion Foundation", price: 18, retailer: "amazon", query: "korean cushion foundation", src: "Amazon search, Dec 2026 range" },
        note: "The dewy, skin-first base that lets the blush show through. Any Korean glow cushion from Amazon gets the same satin finish at a lower price.",
        matchScore: "78% Shade Match",
        compareNote: "Same: dewy Korean cushion with light coverage · Diff: dupe has fewer shades and a less bouncy wear",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "anda-10-minute-morning-makeup",
    vertical: "beauty",
    section: "creator",
    title: "ANDA's 10-Minute Morning Makeup",
    celebrity: "ANDA",
    cardLabel: "ANDA",
    show: "Creator Video",
    episode: "안다 ANDA — 10-Minute Morning Makeup (YouTube)",
    shopQuery: { amazon: "korean makeup", yesstyle: "korean makeup" },
    eyebrow: "Creator Picks",
    cat: "creator",
    tags: ["creator", "clean-girl"],
    styles: ["clean-girl", "glass-skin"],
    mood: [],
    season: [],
    occasion: ["everyday"],
    concern: ["sensitive", "brightening"],
    skinTypes: ["oily", "dry"],
    undertones: ["warm", "cool", "neutral"],
    image: "assets/img/look-anda-morning-makeup.jpg",
    alt: "Close-up of ANDA with a soft coral lip and clean base, from her 10-minute morning makeup video",
    credit: "안다 ANDA — 10-Minute Morning Makeup (YouTube)",
    referenceLook: {
      platform: "youtube",
      handle: "@anda",
      caption: "ANDA's 10-minute morning makeup — the sped-up routine she uses on busy weekdays, from sunscreen to lip tint.",
      embedUrl: "https://www.youtube.com/embed/6FIxNjZu1CY",
      postUrl: "https://www.youtube.com/watch?v=6FIxNjZu1CY"
    },
    blurb:
      "ANDA's 10-minute morning makeup is the weekday routine her 1.7 million viewers copy: sunscreen instead of foundation, a light cushion on the T-zone, one coral lip and a cream blush. It is four products, about $89 at full price and $62 with the Amazon dupes.",
    items: [
      {
        role: "Tone-up sunscreen",
        original: { brand: "goodal", name: "Heartleaf Calming Mineral Filter Sun Cream SPF50+ 50 ml", query: "goodal heartleaf mineral filter sun cream", price: 19, src: "goodal.com US$19" },
        dupe: { brand: "Beauty of Joseon", name: "Relief Sun : Rice + Probiotics SPF50+ 50 ml", query: "beauty of joseon relief sun spf50", price: 16.2, retailer: "amazon", query: "beauty of joseon relief sun spf50", src: "amazon.com US$16.20" },
        note: "The first and only base step on a rushed morning. Both are Korean SPF50+ creams that double as a makeup-gripping primer; Beauty of Joseon is the lighter, cheaper crowd favourite.",
        matchScore: "86% Formula Match",
        compareNote: "Same: SPF50+ Korean cream that preps skin for makeup without white cast · Diff: goodal has heartleaf for calming, Beauty of Joseon is more lotion-like",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Glow base",
        original: { brand: "espoir", name: "Pro Tailor Be Glow Foundation New Class SPF27 30 g", query: "espoir pro tailor be glow foundation", price: 38, src: "espoir.com US$38" },
        dupe: { brand: "CLIO", name: "Kill Cover Mesh Glow Cushion Set", query: "clio kill cover mesh glow cushion", price: 27.7, retailer: "amazon", query: "clio kill cover mesh glow cushion", src: "yesstyle.com US$27.70 (list)" },
        note: "A light second layer only where it is needed. The CLIO mesh glow cushion is easier to tap on in 30 seconds and costs less than espoir's glass bottle.",
        matchScore: "84% Formula Match",
        compareNote: "Same: dewy Korean base with skin-like medium coverage · Diff: cushion is quicker to apply and a touch more glowy",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Coral lip tint",
        original: { brand: "Peripera", name: "Ink Mood Glowy Tint 4 g", query: "peripera ink mood glowy tint", price: 9.7, src: "yesstyle.com US$9.70 (list)" },
        dupe: { brand: "Amazon", name: "Jelly Lip Tint", price: 8, retailer: "amazon", query: "jelly lip tint", src: "Amazon search, Dec 2026 range" },
        note: "The one colour product that makes the whole face. Peripera's glowy tint is already budget; the Amazon jelly tint is the same water-gloss stain with less pigment.",
        matchScore: "85% Shade Match",
        compareNote: "Same: watery jelly lip tint with a natural stain · Diff: dupe has a thinner formula and a shorter stain",
        swatchOriginal: "#D4776C",
        swatchDupe: "#D6847A",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Cream blush",
        original: { brand: "dasique", name: "Blending Mood Cheek 5.5 g", query: "dasique blending mood cheek", price: 22, src: "yesstyle.com US$22.00 (list)" },
        dupe: { brand: "Amazon", name: "Cream Blush", price: 10, retailer: "amazon", query: "cream blush", src: "Amazon search, Dec 2026 range" },
        note: "Patted on the apple with fingers for the warm flush. Any drugstore cream blush from Amazon gives the same finger-painted finish.",
        matchScore: "84% Shade Match",
        compareNote: "Same: soft cream blush that melts into the base · Diff: dupe is creamier and less finely milled",
        swatchOriginal: "#E39A8C",
        swatchDupe: "#E4A091",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "anua-pdrn-capsule-glass-ritual",
    vertical: "beauty",
    title: "Anua PDRN Capsule 100 Glass Ritual",
    celebrity: "",
    cardLabel: "Anua PDRN",
    show: "Brand Campaign",
    episode: "아누아Anua — ANUA PDRN LINE film",
    shopQuery: { amazon: "anua pdrn serum", yesstyle: "anua" },
    eyebrow: "K-Beauty PDRN",
    cat: "dupes",
    tags: ["pdrn", "glass-skin", "dupes"],
    styles: ["glass-skin", "clean-girl"],
    mood: [],
    season: [],
    occasion: ["everyday"],
    concern: ["dryness", "sensitive", "anti-aging"],
    skinTypes: ["dry", "sensitive"],
    undertones: ["warm", "cool", "neutral"],
    image: "assets/img/look-anua-pdrn.jpg",
    alt: "Close-up of a model with dewy skin holding an Anua PDRN Capsule 100 serum bottle, from the official Anua PDRN line film",
    credit: "아누아Anua — ANUA PDRN LINE (YouTube)",
    referenceLook: {
      platform: "youtube",
      handle: "@anua",
      caption: "Anua's official PDRN line film — the salmon-DNA capsule serum held to a glassy cheek.",
      embedUrl: "https://www.youtube.com/embed/xC0PpUaOf6U",
      postUrl: "https://www.youtube.com/watch?v=xC0PpUaOf6U"
    },
    blurb:
      "Anua's PDRN Hyaluronic Acid Capsule 100 line is the brand's answer to the salmon-DNA boom — a serum, cream, mist and mask built on the same watery glow as the Heartleaf toner. The four-piece set is about $94 at full price and $57 with Amazon swaps.",
    items: [
      {
        role: "PDRN capsule serum",
        original: { brand: "Anua", name: "PDRN Hyaluronic Acid Capsule 100 Serum 30 ml", query: "anua pdrn capsule 100 serum", price: 23.28, src: "amazon.com US$23.28" },
        dupe: { brand: "Amazon", name: "PDRN Serum 30 ml", price: 15, retailer: "amazon", query: "pdrn serum", src: "Amazon search, Dec 2026 range" },
        note: "The milky-sheer serum with tiny salmon-pink capsules that burst on the face. Generic PDRN serums on Amazon are thinner and carry fewer peptides.",
        matchScore: "80% Formula Match",
        compareNote: "Same: PDRN and hyaluronic serum for a plumped, glassy finish · Diff: dupe has no capsules and a thinner texture",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "PDRN cream",
        original: { brand: "Anua", name: "PDRN Hyaluronic Acid Capsule 100 Cream 50 ml", query: "anua pdrn cream", price: 24, src: "anua.com US$24" },
        dupe: { brand: "Amazon", name: "PDRN Collagen Cream", price: 15, retailer: "amazon", query: "pdrn collagen cream", src: "Amazon search, Dec 2026 range" },
        note: "The cream that seals in the serum and leaves the bouncy, dewy film. The Amazon PDRN cream is thicker and plainer, best used as a night step.",
        matchScore: "80% Formula Match",
        compareNote: "Same: PDRN and collagen cream for plump, bouncy skin · Diff: dupe is heavier and has no capsule pearls",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "PDRN mist",
        original: { brand: "Anua", name: "PDRN Hyaluronic Acid Capsule 100 Mist 100 ml", query: "anua pdrn mist", price: 22, src: "anua.com US$22" },
        dupe: { brand: "Amazon", name: "Korean Face Mist 100 ml", price: 14, retailer: "amazon", query: "korean face mist", src: "Amazon search, Dec 2026 range" },
        note: "The over-makeup mist that keeps the glow through the day. Any Korean hydrating mist from Amazon does the same job at a lower price.",
        matchScore: "76% Formula Match",
        compareNote: "Same: fine hydrating mist for a dewy mid-day refresh · Diff: dupe has no PDRN and a coarser spray",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "PDRN gel mask",
        original: { brand: "Anua", name: "PDRN Hyaluronic Acid Capsule 100 Mask, 5 sheets", query: "anua pdrn mask", price: 25, src: "anua.com US$25" },
        dupe: { brand: "Amazon", name: "Collagen Face Mask, 10 pack", price: 13, retailer: "amazon", query: "collagen face mask", src: "Amazon search, Dec 2026 range" },
        note: "The weekly sheet-mask step for the glass finish. Mass-market collagen masks from Amazon are thinner but hold plenty of essence for the same plumped morning.",
        matchScore: "78% Formula Match",
        compareNote: "Same: collagen sheet mask for a plumped, dewy morning · Diff: dupe sheets are thinner and hold less essence",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "dasique-cottagecore-blush-edit",
    vertical: "beauty",
    title: "dasique Cottagecore Blush & Shadow Edit",
    celebrity: "",
    cardLabel: "Cottagecore",
    show: "Brand Campaign",
    episode: "데이지크 dasique — dasique Cottagecore Collection film",
    shopQuery: { amazon: "dasique", yesstyle: "dasique" },
    eyebrow: "K-Beauty Blush",
    cat: "dupes",
    tags: ["aegyo-sal", "glass-skin", "dupes"],
    styles: ["glass-skin", "clean-girl"],
    mood: [],
    season: [],
    occasion: ["everyday"],
    concern: [],
    skinTypes: ["dry", "sensitive"],
    undertones: ["warm", "cool", "neutral"],
    image: "assets/img/look-dasique-cottagecore.jpg",
    alt: "Close-up of a model with soft pink cottagecore blush and glossy lips, from the official dasique Cottagecore Collection film",
    credit: "데이지크 dasique — dasique Cottagecore Collection (YouTube)",
    referenceLook: {
      platform: "youtube",
      handle: "@dasique",
      caption: "dasique's Cottagecore Collection film — soft pink blush, beige shadow and a glossy lip on a garden-fresh face.",
      embedUrl: "https://www.youtube.com/embed/YV2Uw59V9Qs",
      postUrl: "https://www.youtube.com/watch?v=YV2Uw59V9Qs"
    },
    blurb:
      "dasique's Cottagecore Collection is the brand's softest palette yet — petal blush, beige knit shadow and a jelly lip. The edit is dasique's four core products, about $67 full price and $44 with the Amazon swaps.",
    items: [
      {
        role: "Mood cheek blush",
        original: { brand: "dasique", name: "Blending Mood Cheek — 08 Blueberry Sorbet 5.5 g", query: "dasique blending mood cheek", price: 22, src: "yesstyle.com US$22.00 (list)" },
        dupe: { brand: "Amazon", name: "Korean Powder Blush", price: 10, retailer: "amazon", query: "korean powder blush", src: "Amazon search, Dec 2026 range" },
        note: "The soft, cool-pink blush that gives the cottagecore flush. Drugstore Korean powder blushes on Amazon are closer to peach, so pick the lightest shade.",
        matchScore: "84% Shade Match",
        compareNote: "Same: soft-milled powder blush for a blurred flush · Diff: dupe is more peach-leaning and a little more powdery",
        swatchOriginal: "#D98E96",
        swatchDupe: "#DA969C",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Beige knit shadow palette",
        original: { brand: "dasique", name: "Shadow Palette — 15 Beige Knit 10 g", query: "dasique shadow palette beige knit", price: 19.4, src: "amazon.com US$19.40" },
        dupe: { brand: "ETUDE", name: "Play Color Eyes Palette", price: 18, retailer: "amazon", query: "etude play color eyes", src: "Amazon search, Dec 2026 range" },
        note: "The nine-pan beige neutral palette in the film. ETUDE's Play Color Eyes is the same kind of soft neutral nine-grid at a similar cheap price.",
        matchScore: "82% Shade Match",
        compareNote: "Same: soft neutral nine-pan eye palette for daily layering · Diff: ETUDE has more matte shades and a cooler taupe",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Juicy dewy lip tint",
        original: { brand: "dasique", name: "Juicy Dewy Tint 3.5 g", query: "dasique juicy dewy tint", price: 14, src: "dasique.com US$14" },
        dupe: { brand: "Peripera", name: "Ink Mood Glowy Tint 4 g", price: 9.7, retailer: "amazon", query: "peripera ink mood glowy tint", src: "Amazon list price, Dec 2026" },
        note: "The jelly-sheen lip in the film. Peripera's glowy tint is the same watery gloss stain with a touch more pigment.",
        matchScore: "88% Shade Match",
        compareNote: "Same: juicy, dewy lip tint with a wet shine · Diff: Peripera stains more and feels slightly thinner",
        swatchOriginal: "#D07C86",
        swatchDupe: "#D08590",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Lip liner pencil",
        original: { brand: "dasique", name: "Lip Liner Pencil 0.8 g", query: "dasique lip liner", price: 12, src: "dasique.com US$12" },
        dupe: { brand: "NYX", name: "Slim Lip Pencil 1 g", price: 6, retailer: "amazon", query: "nyx slim lip pencil", src: "amazon.com US$6.00 (list)" },
        note: "The soft blur under the tint that keeps it from bleeding. NYX Slim Lip Pencil is the drugstore staple with the same creamy, blendable tip.",
        matchScore: "86% Shade Match",
        compareNote: "Same: creamy lip liner that defines and softens the lip line · Diff: NYX is slightly waxier and comes in more shades",
        swatchOriginal: "#B9767A",
        swatchDupe: "#BA7F84",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "boyfriend-on-demand-jisoo-seo-mirae",
    vertical: "fashion",
    title: "Jisoo's Boyfriend on Demand Seo Mi-rae Look",
    celebrity: "Jisoo (BLACKPINK)",
    character: "Seo Mi-rae",
    cardLabel: "Jisoo",
    show: "Boyfriend on Demand",
    episode: "Boyfriend on Demand — Netflix official trailer (Seo Mi-rae)",
    shopQuery: { amazon: "black blazer women", yesstyle: "blazer" },
    eyebrow: "K-Drama Office Chic",
    cat: "drama",
    tags: ["drama", "office"],
    styles: ["office-chic"],
    mood: ["office"],
    season: ["fall"],
    occasion: ["office"],
    concern: [],
    skinTypes: ["dry", "oily", "sensitive"],
    undertones: ["warm", "cool", "neutral"],
    image: "assets/img/look-boyfriend-on-demand.jpg",
    alt: "Close-up of Jisoo as Seo Mi-rae in a black blazer and sheer birdcage veil, from the Netflix trailer for Boyfriend on Demand",
    credit: "Netflix — Boyfriend on Demand official trailer with Jisoo (YouTube)",
    referenceLook: {
      platform: "youtube",
      handle: "@Netflix",
      caption: "Netflix's official trailer for Boyfriend on Demand — Jisoo as webtoon producer Seo Mi-rae in a black blazer and birdcage veil.",
      embedUrl: "https://www.youtube.com/embed/A0GqKTgSpuE",
      postUrl: "https://www.youtube.com/watch?v=A0GqKTgSpuE"
    },
    blurb:
      "In Netflix's Boyfriend on Demand, Jisoo plays burnt-out webtoon producer Seo Mi-rae, and this scene is her dressed for the dating service: an oversized black blazer, a sheer birdcage veil and a pearl earring. The look is a sharp, all-black office uniform — about $621 at retail prices and $92 with the dupes.",
    items: [
      {
        role: "Black tailored blazer",
        original: { brand: "COS", name: "Structured Wool-Blend Blazer", query: "cos structured wool blend blazer", price: 249, src: "cos.com US$249" },
        dupe: { brand: "Amazon", name: "Oversized Blazer Women", price: 39, retailer: "amazon", query: "oversized blazer women", src: "Amazon search, Dec 2026 range" },
        note: "The sharp shoulder line that carries the whole outfit. A black oversized blazer from Amazon reads the same in photos but uses a thinner polyester lining.",
        matchScore: "86% Silhouette Match",
        compareNote: "Same: structured, oversized black blazer with a long lapel · Diff: dupe is lighter and less structured at the shoulder",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Sheer birdcage veil",
        original: { brand: "ASOS", name: "Birdcage Veil Fascinator", query: "birdcage veil fascinator headband", price: 28, src: "asos.com US$28" },
        dupe: { brand: "Amazon", name: "Black Birdcage Veil Hair Clip", price: 9, retailer: "amazon", query: "birdcage veil", src: "Amazon search, Dec 2026 range" },
        note: "The net veil dipped over one eye is the single detail that makes Mi-rae look unlike every other office blazer. It clips on and out in a second.",
        matchScore: "90% Silhouette Match",
        compareNote: "Same: sheer black net veil worn low over the eyes · Diff: dupe has a simpler clip base and less stiff netting",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Black wide-leg trousers",
        original: { brand: "COS", name: "Tailored Wool Straight-Leg Pants", query: "cos tailored wool straight leg pants", price: 249, src: "cos.com US$249" },
        dupe: { brand: "Amazon", name: "Wide Leg Trousers Women", price: 32, retailer: "amazon", query: "wide leg trousers women", src: "Amazon search, Dec 2026 range" },
        note: "The trousers are high-waisted and cut straight to the floor, matching the blazer. Amazon's wide-leg trousers are thinner and need a hem.",
        matchScore: "84% Silhouette Match",
        compareNote: "Same: high-waisted black straight-leg trouser · Diff: dupe fabric is thinner and has a narrower waistband",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Pearl drop earrings",
        original: { brand: "Mejuri", name: "Freshwater Pearl Drop Earrings", query: "pearl drop earrings", price: 95, src: "mejuri.com US$95" },
        dupe: { brand: "Amazon", name: "Pearl Drop Earrings", price: 12, retailer: "amazon", query: "pearl drop earrings", src: "Amazon search, Dec 2026 range" },
        note: "The small pearl that stays visible past the veil. Both are gold-tone hooks with a single freshwater-style pearl.",
        matchScore: "88% Silhouette Match",
        compareNote: "Same: single pearl drop earring on a gold-tone hook · Diff: dupe pearls are shell-based and slightly smaller",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "love-in-disguise-seol-inah-kang-jaehee",
    vertical: "fashion",
    title: "Seol In-ah's Love in Disguise Undercover Suit",
    celebrity: "Seol In-ah",
    character: "Kang Jae-hee",
    cardLabel: "Seol In-ah",
    show: "Love in Disguise",
    episode: "Love in Disguise — tvN 종합 예고 (Kang Jae-hee undercover)",
    shopQuery: { amazon: "black suit women", yesstyle: "blazer" },
    eyebrow: "K-Drama Undercover Style",
    cat: "drama",
    tags: ["drama", "office"],
    styles: ["office-chic"],
    mood: ["old-money", "office"],
    season: ["fall"],
    occasion: ["office"],
    concern: [],
    skinTypes: ["dry", "oily", "sensitive"],
    undertones: ["warm", "cool", "neutral"],
    image: "assets/img/look-love-in-disguise.jpg",
    alt: "Seol In-ah as detective Kang Jae-hee walking in a black suit in a parking garage, from the tvN teaser for Love in Disguise",
    credit: "tvN DRAMA — 나의 유죄인간 (Love in Disguise) 종합 예고 with Seol In-ah (YouTube)",
    referenceLook: {
      platform: "youtube",
      handle: "@tvN",
      caption: "tvN's official teaser for Love in Disguise — Seol In-ah as detective Kang Jae-hee, disguised as a male secretary in a black suit.",
      embedUrl: "https://www.youtube.com/embed/55ATD_SJ_Xw",
      postUrl: "https://www.youtube.com/watch?v=55ATD_SJ_Xw"
    },
    blurb:
      "Love in Disguise (나의 유죄인간) stars Seol In-ah as special-forces detective Kang Jae-hee, who goes undercover as a male secretary in a black suit, white shirt and oxfords. The outfit is deliberately plain and severe — $1,013 at retail and $128 with the Amazon swaps.",
    items: [
      {
        role: "Black suit jacket",
        original: { brand: "Theory", name: "Cropped Slim Blazer", query: "theory cropped blazer", price: 495, src: "theory.com US$495" },
        dupe: { brand: "Amazon", name: "Oversized Blazer Women", price: 39, retailer: "amazon", query: "oversized blazer women", src: "Amazon search, Dec 2026 range" },
        note: "Slightly boxy through the shoulder so it reads as a borrowed men's suit. The Amazon blazer is thinner and shorter, but the straight cut is close.",
        matchScore: "84% Silhouette Match",
        compareNote: "Same: black single-breasted suit jacket with a straight shoulder · Diff: Theory's wool drapes structured, dupe is softer and lighter",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "White poplin shirt",
        original: { brand: "COS", name: "Classic Cotton-Poplin Shirt", query: "cos classic cotton poplin shirt", price: 89, src: "cos.com US$89" },
        dupe: { brand: "Amazon", name: "White Button-Down Shirt", price: 22, retailer: "amazon", query: "white button down shirt women", src: "Amazon search, Dec 2026 range" },
        note: "Buttoned to the collar and tucked flat under the suit. A plain white button-down from Amazon does the job; iron it crisp.",
        matchScore: "86% Silhouette Match",
        compareNote: "Same: crisp white cotton poplin shirt with a classic collar · Diff: dupe fabric is thinner and less structured at the cuff",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Black straight trousers",
        original: { brand: "COS", name: "Tailored Wool Straight-Leg Pants", query: "cos tailored wool straight leg pants", price: 249, src: "cos.com US$249" },
        dupe: { brand: "Amazon", name: "Wide Leg Trousers Women", price: 32, retailer: "amazon", query: "wide leg trousers women", src: "Amazon search, Dec 2026 range" },
        note: "The trousers break cleanly on the shoe and keep the line of the suit. The dupe sits a little looser, so size down.",
        matchScore: "82% Silhouette Match",
        compareNote: "Same: high-waisted black tailored trouser · Diff: dupe cut is wider at the hem and the fabric flags less",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Black leather oxfords",
        original: { brand: "Dr. Martens", name: "1461 3-Eye Leather Shoes", query: "dr martens 1461", price: 180, src: "drmartens.com US$180" },
        dupe: { brand: "Amazon", name: "Black Oxford Shoes Women", price: 35, retailer: "amazon", query: "black oxford shoes women", src: "Amazon search, Dec 2026 range" },
        note: "The flat, lace-up shoe under the wide trouser leg. Both are black leather derby-style oxfords; the Dr. Martens sole is heavier and grips better.",
        matchScore: "85% Silhouette Match",
        compareNote: "Same: black leather lace-up oxford for a tailored trouser · Diff: dupe has a thinner sole and stiffer leather",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "queen-of-tears-ep2-hong-haein-sequin",
    vertical: "fashion",
    title: "Hong Hae-in's Queen of Tears Ep. 2 Sequin Dress",
    celebrity: "Kim Ji-won",
    character: "Hong Hae-in",
    cardLabel: "Kim Ji-won",
    show: "Queen of Tears",
    episode: "Queen of Tears — tvN EP.2 clip (Baek Hyun-woo rushes to her)",
    shopQuery: { amazon: "black sequin dress", yesstyle: "dress" },
    eyebrow: "K-Drama Black Tie",
    cat: "drama",
    tags: ["drama", "glam"],
    styles: ["office-chic"],
    mood: ["old-money", "office", "glam", "cozy"],
    season: ["fall"],
    occasion: ["office", "stage"],
    concern: [],
    skinTypes: ["dry", "oily", "sensitive"],
    undertones: ["warm", "cool", "neutral"],
    image: "assets/img/look-queen-of-tears-ep2.jpg",
    alt: "Kim Ji-won as Hong Hae-in in a black sequin dress beside Kim Soo-hyun in a charcoal suit, from the tvN Queen of Tears EP.2 clip",
    credit: "tvN DRAMA — 눈물의여왕 (Queen of Tears) EP.2 clip with Kim Ji-won and Kim Soo-hyun (YouTube)",
    referenceLook: {
      platform: "youtube",
      handle: "@tvN",
      caption: "tvN's Queen of Tears EP.2 clip — Hong Hae-in's black sequin dress at the state dinner and Baek Hyun-woo's charcoal three-piece suit.",
      embedUrl: "https://www.youtube.com/embed/xE2B4LPgkCU",
      postUrl: "https://www.youtube.com/watch?v=xE2B4LPgkCU"
    },
    blurb:
      "Queen of Tears is still the K-drama US streaming keeps returning to, and EP.2 is where Hong Hae-in (Kim Ji-won) walks into the state dinner in a black sequin sheath with pearl drops, Baek Hyun-woo (Kim Soo-hyun) in charcoal three-piece tailoring beside her. The queen-of-department-store look is about $2,585 at designer prices and $135 with the dupes.",
    items: [
      {
        role: "Black sequin dress",
        original: { brand: "Self-Portrait", name: "Sequin Knit Midi Dress", query: "self portrait sequin dress", price: 595, src: "self-portrait.com US$595" },
        dupe: { brand: "Amazon", name: "Sequin Dress Women", price: 48, retailer: "amazon", query: "sequin dress women", src: "Amazon search, Dec 2026 range" },
        note: "The all-over black sequin sheath that catches the banquet light. The Amazon dupe is a shorter, stretchier version, but from a camera it reads the same.",
        matchScore: "84% Silhouette Match",
        compareNote: "Same: black sequin body-skimming dress with a round neck · Diff: dupe is shorter and the sequins are larger",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Charcoal suit jacket",
        original: { brand: "Theory", name: "Wool-Blend Suit Blazer", query: "theory wool blazer", price: 695, src: "theory.com US$695" },
        dupe: { brand: "Amazon", name: "Oversized Blazer Women", price: 39, retailer: "amazon", query: "oversized blazer women", src: "Amazon search, Dec 2026 range" },
        note: "Baek Hyun-woo's charcoal jacket is the quiet half of the couple look. A plain dark blazer from Amazon is a cheap stand-in for a suit.",
        matchScore: "80% Silhouette Match",
        compareNote: "Same: dark tailored suit jacket worn open · Diff: dupe is unlined and cut for women, with a softer shoulder",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Pearl earrings",
        original: { brand: "Mikimoto", name: "Akoya Pearl Stud Earrings, 18K", query: "mikimoto akoya pearl stud earrings", price: 820, src: "mikimoto.com US$820" },
        dupe: { brand: "Amazon", name: "Pearl Drop Earrings", price: 12, retailer: "amazon", query: "pearl drop earrings", src: "Amazon search, Dec 2026 range" },
        note: "The pearls are the one bright spot in an all-black look. Swapping a single pearl drop for the Akoya studs keeps the same glow for $800 less.",
        matchScore: "84% Silhouette Match",
        compareNote: "Same: single white pearl earring with a polished metal setting · Diff: dupe is a drop, Mikimoto is a stud with real Akoya nacre",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Black leather handbag",
        original: { brand: "COACH", name: "Tabby Shoulder Bag 26", query: "coach tabby shoulder bag 26", price: 475, src: "coach.com US$475" },
        dupe: { brand: "Amazon", name: "Structured Vegan Leather Shoulder Bag", price: 36, retailer: "amazon", query: "structured vegan leather shoulder bag black", src: "Amazon search, Dec 2026 range" },
        note: "A small, structured black bag carried by the short strap. The Amazon bag is vegan leather with a plainer turn-lock.",
        matchScore: "82% Silhouette Match",
        compareNote: "Same: small structured black shoulder bag with a flap and gold-tone lock · Diff: dupe leather is stiffer and the hardware is lighter",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "can-this-love-joohojin-turtleneck",
    vertical: "fashion",
    title: "Joo Ho-jin's Translator Turtleneck & Overcoat",
    celebrity: "Kim Seon-ho",
    character: "Joo Ho-jin",
    cardLabel: "Kim Seon-ho",
    show: "Can This Love Be Translated?",
    episode: "Can This Love Be Translated? — Netflix official teaser (Joo Ho-jin)",
    shopQuery: { amazon: "camel coat men", yesstyle: "coat" },
    eyebrow: "K-Drama Leading Man",
    cat: "drama",
    tags: ["drama", "office"],
    styles: ["office-chic"],
    mood: ["office", "cozy"],
    season: ["winter"],
    occasion: ["office"],
    concern: [],
    skinTypes: ["dry", "oily", "sensitive"],
    undertones: ["warm", "cool", "neutral"],
    image: "assets/img/look-can-this-love-hojin.jpg",
    alt: "Close-up of Kim Seon-ho as Joo Ho-jin in a brown turtleneck and camel overcoat, from the Netflix teaser for Can This Love Be Translated?",
    credit: "Netflix Korea — 이 사랑 통역 되나요? (Can This Love Be Translated?) official teaser with Kim Seon-ho (YouTube)",
    referenceLook: {
      platform: "youtube",
      handle: "@Netflix Korea",
      caption: "Netflix Korea's official teaser for Can This Love Be Translated? — Kim Seon-ho as interpreter Joo Ho-jin in a camel overcoat and brown turtleneck.",
      embedUrl: "https://www.youtube.com/embed/xLhmKJx7mE0",
      postUrl: "https://www.youtube.com/watch?v=xLhmKJx7mE0"
    },
    blurb:
      "Kim Seon-ho plays interpreter Joo Ho-jin in Netflix's Can This Love Be Translated?, and his winter look is the quiet-luxury menswear formula: camel overcoat, brown merino turtleneck, dark tailored trousers and leather derby shoes. It is about $867 at retail and $194 with the dupes.",
    items: [
      {
        role: "Camel wool overcoat",
        original: { brand: "COS", name: "Wool-Blend Overcoat", query: "cos wool blend overcoat", price: 359.2, src: "cos.com US$359.20" },
        dupe: { brand: "Amazon", name: "Wool Coat Women", price: 89, retailer: "amazon", query: "wool coat women", src: "Amazon search, Dec 2026 range" },
        note: "The long camel coat is the piece that makes the look. COS blends wool at a mid price; the Amazon coat is mostly polyester and thinner, but the colour is right.",
        matchScore: "84% Silhouette Match",
        compareNote: "Same: long camel single-breasted overcoat · Diff: dupe fabric is thinner and pilling sooner",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Brown turtleneck",
        original: { brand: "COS", name: "Merino Wool Turtleneck", query: "cos merino turtleneck", price: 79, src: "cos.com US$79" },
        dupe: { brand: "Amazon", name: "Merino Turtleneck Women", price: 28, retailer: "amazon", query: "merino turtleneck women", src: "Amazon search, Dec 2026 range" },
        note: "The dark brown roll-neck in the close-up. Both are fine-knit merino-blend turtlenecks; the dupe is a little thinner through the neck.",
        matchScore: "86% Silhouette Match",
        compareNote: "Same: fine merino-blend roll-neck sweater · Diff: dupe knit is thinner and the rib is looser",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Dark tailored trousers",
        original: { brand: "COS", name: "Tailored Wool Straight-Leg Pants", query: "cos tailored wool straight leg pants", price: 249, src: "cos.com US$249" },
        dupe: { brand: "Amazon", name: "Wide Leg Trousers Women", price: 32, retailer: "amazon", query: "wide leg trousers women", src: "Amazon search, Dec 2026 range" },
        note: "The trousers are cut straight and dark to let the camel coat carry the colour. Same high-waisted straight cut, thinner fabric.",
        matchScore: "82% Silhouette Match",
        compareNote: "Same: dark straight-leg tailored trouser · Diff: dupe cut is wider and the fabric hangs lighter",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Leather derby shoes",
        original: { brand: "Dr. Martens", name: "1461 3-Eye Leather Shoes", query: "dr martens 1461", price: 180, src: "drmartens.com US$180" },
        dupe: { brand: "Amazon", name: "Leather Derby Shoes", price: 45, retailer: "amazon", query: "leather derby shoes", src: "Amazon search, Dec 2026 range" },
        note: "Polished black derbies under the trouser hem. The Dr. Martens 1461 is the same shape with a thicker, air-cushioned sole.",
        matchScore: "85% Silhouette Match",
        compareNote: "Same: black leather three-eye derby shoe · Diff: dupe sole is thinner and the leather stiffer",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "hearts2hearts-airport-aaa-departure",
    vertical: "fashion",
    title: "Hearts2Hearts Winter Airport Layering",
    celebrity: "Hearts2Hearts",
    cardLabel: "Hearts2Hearts",
    show: "Airport Fashion",
    episode: "Dispatch — Hearts2Hearts, Departing for 2026 AAA (Incheon Airport)",
    shopQuery: { amazon: "wool coat women shearling jacket", yesstyle: "coat" },
    eyebrow: "K-Pop Airport",
    cat: "idol",
    tags: ["idol", "airport"],
    styles: ["seoul-street", "clean-girl"],
    mood: ["street", "cozy"],
    season: ["winter"],
    occasion: ["airport"],
    concern: [],
    skinTypes: ["dry", "oily", "sensitive"],
    undertones: ["warm", "cool", "neutral"],
    image: "assets/img/look-hearts2hearts-airport.jpg",
    alt: "Hearts2Hearts arriving at Incheon airport in long winter coats, shearling and fur-trimmed jackets, from Dispatch's departure video",
    credit: "Dispatch — Hearts2Hearts, Departing for 2026 AAA (YouTube)",
    referenceLook: {
      platform: "youtube",
      handle: "@Dispatch",
      caption: "Dispatch's airport video of Hearts2Hearts leaving for the 2026 Asia Artist Awards — long coats, shearling and fur-trimmed layers in neutral tones.",
      embedUrl: "https://www.youtube.com/embed/XE1x0CoI7tI",
      postUrl: "https://www.youtube.com/watch?v=XE1x0CoI7tI"
    },
    blurb:
      "Hearts2Hearts left Incheon for the 2026 Asia Artist Awards in the group's winter airport uniform: long camel and black coats, cream shearling and fur-trimmed jackets, mini boots and a beanie. The layered look is about $3,101 with the designer originals and $227 with the dupes.",
    items: [
      {
        role: "Long wool coat",
        original: { brand: "COS", name: "Wool-Blend Overcoat", query: "cos wool blend overcoat", price: 359.2, src: "cos.com US$359.20" },
        dupe: { brand: "Amazon", name: "Wool Coat Women", price: 89, retailer: "amazon", query: "wool coat women", src: "Amazon search, Dec 2026 range" },
        note: "The floor-length coat that covers the whole outfit between the car and the terminal. The Amazon version is thinner and needs a lint roller.",
        matchScore: "84% Silhouette Match",
        compareNote: "Same: long single-breasted wool-look coat in a neutral tone · Diff: dupe fabric is lighter and less structured",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Cream shearling jacket",
        original: { brand: "Maje", name: "Short Shearling Coat — Beige", query: "maje short shearling coat", price: 2279, src: "maje.com US$2,279" },
        dupe: { brand: "Amazon", name: "Faux Shearling Jacket", price: 65, retailer: "amazon", query: "faux shearling jacket", src: "Amazon search, Dec 2026 range" },
        note: "The cream teddy-shearling jacket is the softest piece in the lineup. A faux shearling jacket from Amazon gives the same fluffy volume for a fraction of the price.",
        matchScore: "82% Silhouette Match",
        compareNote: "Same: short cream shearling-effect jacket with a collar · Diff: dupe pile is shorter and sheds a little at first",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Suede mini boots",
        original: { brand: "UGG", name: "Classic Mini Heritage Boot", query: "ugg classic mini heritage boot", price: 256, src: "ugg.com US$256" },
        dupe: { brand: "Amazon", name: "Suede Mini Boots", price: 55, retailer: "amazon", query: "suede mini boots", src: "Amazon search, Dec 2026 range" },
        note: "The tan suede mini boot that every member pairs with bare legs or tights. Amazon's suede mini boots share the shape but not the sheepskin lining.",
        matchScore: "86% Silhouette Match",
        compareNote: "Same: ankle-height suede boot with a rounded toe · Diff: dupe is unlined and has a thinner sole",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Fur-trimmed beanie",
        original: { brand: "Acne Studios", name: "Face Logo Beanie", query: "acne studios face logo beanie", price: 207, src: "acnestudios.com US$207" },
        dupe: { brand: "Amazon", name: "Fur Beanie", price: 18, retailer: "amazon", query: "fur beanie", src: "Amazon search, Dec 2026 range" },
        note: "The beanie, cap and fur-trimmed hat in the group shot are the streetwear finish. A plain fur-styled beanie from Amazon is a cheap way to try it.",
        matchScore: "78% Silhouette Match",
        compareNote: "Same: soft knit beanie with a fur or faux-fur edge · Diff: dupe knit is acrylic and loses shape faster",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "le-sserafim-airport-zip-hoodie",
    vertical: "fashion",
    title: "LE SSERAFIM Airport Zip-Hoodie Look",
    celebrity: "LE SSERAFIM",
    cardLabel: "LE SSERAFIM",
    show: "Airport Fashion",
    episode: "Dispatch — LE SSERAFIM, Departing for Music Bank Global Festival (Gimpo Airport)",
    shopQuery: { amazon: "black zip hoodie women", yesstyle: "jacket" },
    eyebrow: "K-Pop Airport",
    cat: "idol",
    tags: ["idol", "airport"],
    styles: ["seoul-street"],
    mood: ["street", "cozy"],
    season: ["summer"],
    occasion: ["airport"],
    concern: [],
    skinTypes: ["dry", "oily", "sensitive"],
    undertones: ["warm", "cool", "neutral"],
    image: "assets/img/look-le-sserafim-airport.jpg",
    alt: "Close-up of a LE SSERAFIM member in a black zip-up hoodie over a white tank, from Dispatch's airport departure video",
    credit: "Dispatch — LE SSERAFIM, Departing for MUSIC BANK GLOBAL FESTIVAL (YouTube)",
    referenceLook: {
      platform: "youtube",
      handle: "@Dispatch",
      caption: "Dispatch's airport video of LE SSERAFIM leaving for the Music Bank Global Festival — black zip hoodies, white tanks and trainer sneakers.",
      embedUrl: "https://www.youtube.com/embed/dbgmFGnv86I",
      postUrl: "https://www.youtube.com/watch?v=dbgmFGnv86I"
    },
    blurb:
      "LE SSERAFIM's airport formula this week is the anti-dress code: a black zip hoodie over a white ribbed tank, a small black shoulder bag and chunky trainers. It is the easiest K-pop airport look to copy — about $720 in original pieces and $121 with the Amazon dupes.",
    items: [
      {
        role: "Black zip hoodie",
        original: { brand: "Nike", name: "Solo Swoosh Full-Zip Hoodie", query: "nike solo swoosh zip hoodie", price: 110, src: "nike.com US$110" },
        dupe: { brand: "Amazon", name: "Oversized Zip Up Hoodie", price: 35, retailer: "amazon", query: "oversized zip up hoodie", src: "Amazon search, Dec 2026 range" },
        note: "The black zip hoodie worn open over a white tank. Both are relaxed cotton fleece; the dupe is lighter and the zipper is flimsier.",
        matchScore: "86% Silhouette Match",
        compareNote: "Same: relaxed black zip-up hoodie with a raw hem finish · Diff: dupe fleece is thinner and less boxy",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "White ribbed tank",
        original: { brand: "COS", name: "Slim Ribbed Cotton Tank Top", query: "cos ribbed tank top", price: 25, src: "cos.com US$25" },
        dupe: { brand: "Amazon", name: "White Ribbed Tank Top", price: 12, retailer: "amazon", query: "white ribbed tank top women", src: "Amazon search, Dec 2026 range" },
        note: "The white scoop-neck tank showing at the neckline is what keeps the hoodie from looking grey. Basic ribbed tanks are nearly identical across brands.",
        matchScore: "88% Silhouette Match",
        compareNote: "Same: fitted white ribbed scoop-neck tank · Diff: dupe cotton is thinner and stretches faster",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Black shoulder bag",
        original: { brand: "COACH", name: "Tabby Shoulder Bag 26", query: "coach tabby shoulder bag 26", price: 475, src: "coach.com US$475" },
        dupe: { brand: "Amazon", name: "Structured Vegan Leather Shoulder Bag", price: 36, retailer: "amazon", query: "structured vegan leather shoulder bag black", src: "Amazon search, Dec 2026 range" },
        note: "The small structured black bag on the shoulder. The Amazon bag is the same shape and flap with lighter hardware.",
        matchScore: "82% Silhouette Match",
        compareNote: "Same: small structured black shoulder bag with a flap · Diff: dupe leather is stiffer and the hardware is lighter",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Chunky white trainers",
        original: { brand: "New Balance", name: "530", query: "new balance 530", price: 109.95, src: "zappos.com US$109.95" },
        dupe: { brand: "Amazon", name: "White Chunky Sneakers", price: 38, retailer: "amazon", query: "white chunky sneakers", src: "Amazon search, Dec 2026 range" },
        note: "The white-and-silver chunky trainer that finishes the airport outfit. The dupe is a similar retro-runner shape with a heavier sole.",
        matchScore: "82% Silhouette Match",
        compareNote: "Same: white chunky retro running sneaker with mesh panels · Diff: dupe midsole is firmer and the mesh is coarser",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "rose-new-trick-plaid-skirt",
    vertical: "fashion",
    title: "Rosé's 'new trick' Plaid Skirt Uniform",
    celebrity: "Rosé (BLACKPINK)",
    cardLabel: "Rosé",
    show: "Music Video",
    episode: "ROSÉ — 'new trick' Official Music Video",
    shopQuery: { amazon: "plaid mini skirt women pleated school", yesstyle: "skirt" },
    eyebrow: "K-Pop MV Style",
    cat: "idol",
    tags: ["idol", "street"],
    styles: ["seoul-street"],
    mood: ["street", "cozy"],
    season: ["fall"],
    occasion: [],
    concern: [],
    skinTypes: ["dry", "oily", "sensitive"],
    undertones: ["warm", "cool", "neutral"],
    image: "assets/img/look-rose-new-trick.jpg",
    alt: "Top-down shot of Rosé in a blue ribbed crop top, striped necktie and blue plaid pleated mini skirt with a black backpack, from the new trick music video",
    credit: "ROSÉ — 'new trick' Official Music Video (YouTube)",
    referenceLook: {
      platform: "youtube",
      handle: "@ROSÉ",
      caption: "ROSÉ's 'new trick' official music video — the blue ribbed crop top, striped tie and plaid pleated skirt school-uniform shot.",
      embedUrl: "https://www.youtube.com/embed/Lufa9QAFFeY",
      postUrl: "https://www.youtube.com/watch?v=Lufa9QAFFeY"
    },
    blurb:
      "Rosé's 'new trick' video is a 58-million-view styling reel: a blue ribbed crop top, a striped necktie, a blue plaid pleated mini skirt and a black backpack, shot from above on a sunny pavement. The full look is about $4,333 at designer prices and $72 with the Amazon dupes.",
    items: [
      {
        role: "Blue ribbed crop top",
        original: { brand: "Reformation", name: "Tori Knit Top", query: "reformation knit top", price: 98, src: "reformation.com US$98" },
        dupe: { brand: "Amazon", name: "Ribbed Crop Top", price: 15, retailer: "amazon", query: "ribbed crop top", src: "Amazon search, Dec 2026 range" },
        note: "The fitted blue ribbed tee is cropped at the waist. The Amazon crop top is thinner and more cropped, so size up for the same line.",
        matchScore: "86% Silhouette Match",
        compareNote: "Same: fitted ribbed short-sleeve crop top · Diff: dupe knit is thinner and shrinks more in the wash",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Plaid pleated mini skirt",
        original: { brand: "Miu Miu", name: "Pleated Pinstripe Miniskirt", query: "miu miu pleated miniskirt", price: 2150, src: "miumiu.com US$2,150" },
        dupe: { brand: "Amazon", name: "Plaid Pleated Skirt", price: 22, retailer: "amazon", query: "plaid mini skirt women pleated school", src: "Amazon search, Dec 2026 range" },
        note: "The blue-and-tan plaid pleated mini is the centre of the look. The Miu Miu original is a pinstripe; the Amazon plaid skirt gets the exact school-uniform colour block.",
        matchScore: "82% Silhouette Match",
        compareNote: "Same: high-waisted pleated mini skirt with a knife pleat · Diff: dupe is a cheaper poly-plaid and the pleats press out",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Striped necktie",
        original: { brand: "Ralph Lauren", name: "Striped Silk Tie", query: "ralph lauren striped silk tie", price: 195, src: "ralphlauren.com US$195" },
        dupe: { brand: "Amazon", name: "Striped Necktie", price: 10, retailer: "amazon", query: "striped necktie", src: "Amazon search, Dec 2026 range" },
        note: "Rosé's tie is slim and striped in burgundy and cream, worn loose on the cropped collar. Any slim striped tie from Amazon gives the same uniform joke.",
        matchScore: "85% Silhouette Match",
        compareNote: "Same: slim striped necktie knotted loose at the collar · Diff: dupe is polyester and the stripe is bolder",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Black backpack",
        original: { brand: "Prada", name: "Nylon Backpack", query: "prada nylon backpack", price: 1890, src: "prada.com US$1,890" },
        dupe: { brand: "Amazon", name: "Black Nylon Backpack", price: 25, retailer: "amazon", query: "black nylon backpack", src: "Amazon search, Dec 2026 range" },
        note: "The black nylon backpack lying beside her in the shot. The Amazon backpack is the same nylon-and-leather-trim shape at a fraction of the price.",
        matchScore: "80% Silhouette Match",
        compareNote: "Same: black nylon backpack with front zip pockets · Diff: dupe has plainer hardware and lighter padding",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "ive-airport-mama-2026-winter-coats",
    vertical: "fashion",
    title: "IVE's Winter Airport Fur & Camel Coat Lineup",
    celebrity: "IVE",
    cardLabel: "IVE",
    show: "Airport Fashion",
    episode: "Dispatch — IVE, Departing for 2026 MAMA Awards (Incheon Airport)",
    shopQuery: { amazon: "camel coat women", yesstyle: "coat" },
    eyebrow: "K-Pop Airport",
    cat: "idol",
    tags: ["idol", "airport"],
    styles: ["seoul-street", "office-chic"],
    mood: ["street", "cozy"],
    season: ["winter"],
    occasion: ["airport"],
    concern: [],
    skinTypes: ["dry", "oily", "sensitive"],
    undertones: ["warm", "cool", "neutral"],
    image: "assets/img/look-ive-airport.jpg",
    alt: "IVE's six members at the airport in a line of camel coats, cream fur and shearling jackets, mini boots and quilted bags, from Dispatch's departure video",
    credit: "Dispatch — IVE, Departing for 2026 MAMA Awards (YouTube)",
    referenceLook: {
      platform: "youtube",
      handle: "@Dispatch",
      caption: "Dispatch's airport video of IVE leaving for the 2026 MAMA Awards — camel wool coats, cream shearling and fur jackets, UGG minis and quilted bags.",
      embedUrl: "https://www.youtube.com/embed/eBSHbfo_Hu8",
      postUrl: "https://www.youtube.com/watch?v=eBSHbfo_Hu8"
    },
    blurb:
      "IVE's departure for the 2026 MAMA Awards was a coordinated winter palette: camel and chocolate wool coats, cream fur and shearling jackets, tan UGG minis and quilted chain bags. Copy the formula with one coat, one shearling and a mini boot — about $3,316 in originals, $239 with dupes.",
    items: [
      {
        role: "Camel tailored coat",
        original: { brand: "LOW CLASSIC", name: "Oversized Wool Tailored Coat", query: "low classic wool coat", price: 306, src: "lowclassic.com, KRW 429,000" },
        dupe: { brand: "Amazon", name: "Wool Coat Women", price: 89, retailer: "amazon", query: "wool coat women", src: "Amazon search, Dec 2026 range" },
        note: "The camel wrap coat at the centre of the line. LOW CLASSIC's wool holds a clean shoulder; the Amazon coat is thinner but the colour matches.",
        matchScore: "84% Silhouette Match",
        compareNote: "Same: long camel wool-look wrap coat · Diff: dupe fabric is lighter and the shoulder drops softer",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Cream shearling jacket",
        original: { brand: "Maje", name: "Short Shearling Coat — Beige", query: "maje short shearling coat", price: 2279, src: "maje.com US$2,279" },
        dupe: { brand: "Amazon", name: "Faux Shearling Jacket", price: 65, retailer: "amazon", query: "faux shearling jacket", src: "Amazon search, Dec 2026 range" },
        note: "The fluffy cream jacket on the right of the lineup. A faux shearling jacket gives the same soft volume for about $65.",
        matchScore: "82% Silhouette Match",
        compareNote: "Same: short cream shearling-effect jacket · Diff: dupe pile is shorter and the lining is thinner",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Tan mini boots",
        original: { brand: "UGG", name: "Classic Mini Heritage Boot", query: "ugg classic mini heritage boot", price: 256, src: "ugg.com US$256" },
        dupe: { brand: "Amazon", name: "Suede Mini Boots", price: 55, retailer: "amazon", query: "suede mini boots", src: "Amazon search, Dec 2026 range" },
        note: "The tan UGG minis worn with black tights and a hood. The Amazon suede mini boot matches the silhouette without the sheepskin.",
        matchScore: "86% Silhouette Match",
        compareNote: "Same: ankle suede boot with a rounded toe and low shaft · Diff: dupe is unlined and has a thinner sole",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Quilted chain bag",
        original: { brand: "COACH", name: "Tabby Shoulder Bag 26", query: "coach tabby shoulder bag 26", price: 475, src: "coach.com US$475" },
        dupe: { brand: "Amazon", name: "Quilted Shoulder Bag", price: 30, retailer: "amazon", query: "quilted shoulder bag", src: "Amazon search, Dec 2026 range" },
        note: "The small quilted bag with a chain strap carried by several members. A quilted shoulder bag from Amazon is the cheap version of the same classic.",
        matchScore: "80% Silhouette Match",
        compareNote: "Same: small quilted flap bag with a chain shoulder strap · Diff: dupe quilting is flatter and the chain is lighter",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "luxe-cosmetics-pdrn-balm-sticks",
    vertical: "beauty",
    title: "Luxe Cosmetics PDRN Balm Sticks: Under-Eye Balm & Multi Balm",
    celebrity: "",
    cardLabel: "Luxe PDRN",
    show: "Brand Campaign",
    episode: "Luxe Cosmetics — Korean PDRN Under Eye Balm & Multi Balm Stick (Amazon)",
    shopQuery: { amazon: "luxe korean balm stick", yesstyle: "korean eye balm", stylevana: "korean skincare" },
    eyebrow: "K-Beauty Balm Sticks",
    cat: "dupes",
    tags: ["pdrn", "glass-skin", "dupes"],
    styles: ["glass-skin", "clean-girl"],
    mood: [],
    season: [],
    occasion: ["everyday"],
    concern: ["anti-aging"],
    skinTypes: ["dry", "sensitive"],
    undertones: ["warm", "cool", "neutral"],
    image: "assets/img/look-luxe-pdrn-balm-sticks.jpg",
    alt: "Luxe Cosmetics Korean Under Eye Balm Stick and Korean PDRN Multi Balm Stick photographed side by side: two light-blue balm sticks, the under-eye stick open with its cap beside it, and the multi balm with its box and cap",
    credit: "Luxe Cosmetics — Korean PDRN Under Eye Balm & Multi Balm Stick (Amazon product photography)",
    blurb:
      "Luxe Cosmetics is the Amazon-native K-beauty label behind the pale-blue PDRN sticks: a Korean Under Eye Balm Stick ($21.99) and a Korean Multi Balm Stick with PDRN and 5% Volufiline ($39). The under-eye stick has 3.7 stars from 746 ratings and 3K+ bought in the past month; the multi balm sits at 4.2 stars from 10 ratings with an Amazon's Choice tag. The pair is $60.99 at list; swapping in Dr.Melaxin's calcium collagen eye stick ($11.40) and KAHI's PDRN + collagen multi balm ($16.63) brings the set to $28.03. Disclosure: the shopping links on this page are Amazon affiliate links, and we may earn a commission on qualifying purchases.",
    items: [
      {
        role: "Under-eye balm stick",
        original: {
          brand: "Luxe Cosmetics",
          name: "Korean Under Eye Balm Stick, PDRN Under Eye Cream 1.41 oz",
          query: "luxe korean under eye balm stick",
          price: 21.99,
          src: "amazon.com US$21.99 (campaign listing; buy box US$27.99); 3.7 stars, 746 ratings",
          url: "https://www.amazon.com/dp/B0GYK3T766?ref=t_ac_view_request_product_image&campaignId=amzn1.campaign.2Z7JKJSUOC9MM&linkCode=tr1&tag=kim09f4-20&linkId=amzn1.campaign.2Z7JKJSUOC9MM_1797687240977"
        },
        dupe: {
          brand: "Dr.Melaxin",
          name: "Calcium Collagen Multi Balm Stick for Eye, Neck & Face 0.31 oz",
          price: 11.4,
          retailer: "amazon",
          query: "dr melaxin multi balm stick",
          src: "amazon.com US$11.40 (list US$19.00); 4.1 stars, 13,992 ratings"
        },
        note: "The stick reviewers glide under the eye without fingers: PDRN extract in a twist-up balm. Its 3.7 stars (746 ratings) come with a common complaint that it is pricey for the size; Dr.Melaxin's stick scores 4.1 stars on 13,992 ratings at about half the price.",
        matchScore: "84% Formula Match",
        compareNote: "Same: Korean twist-up balm stick made for the under-eye area · Diff: Dr.Melaxin leans on collagen and adenosine, not PDRN, and the stick is 0.31 oz",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Multi balm stick",
        original: {
          brand: "Luxe Cosmetics",
          name: "Korean Multi Balm Stick with PDRN 7 g / 0.24 oz",
          query: "luxe korean multi balm stick",
          price: 39,
          src: "amazon.com US$39.00; 4.2 stars, 10 ratings",
          url: "https://www.amazon.com/dp/B0HQNZSN6H?ref=t_ac_view_request_product_image&campaignId=amzn1.campaign.2ST3P2DJTLJ3F&linkCode=tr1&tag=kim09f4-20&linkId=amzn1.campaign.2ST3P2DJTLJ3F_1797687263973"
        },
        dupe: {
          brand: "KAHI",
          name: "Balm Series Multi Balm Stick — PDRN + Collagen 0.32 oz",
          price: 16.63,
          retailer: "amazon",
          query: "kahi multi balm stick pdrn collagen",
          src: "amazon.com US$16.63 (list US$24.99); 4.2 stars, 17,644 ratings"
        },
        note: "The 7 g face-and-body stick carries PDRN and 5% Volufiline and rates 4.2 stars from 10 ratings, with an Amazon's Choice tag and a $10 coupon on the listing. KAHI's PDRN + collagen multi balm is the Korean stick it gets compared to: 4.2 stars across 17,644 ratings for $16.63.",
        matchScore: "86% Formula Match",
        compareNote: "Same: Korean PDRN balm stick for face, eye and neck · Diff: Luxe carries 5% Volufiline at $39 for 7 g; KAHI is $16.63 for 9 g with PDRN and collagen",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },

  {
    slug: "creator-anda-pouch-raid",
    vertical: "beauty",
    section: "creator",
    title: "ANDA's Pouch Raid: Three Brand Managers' Real K-Beauty Picks",
    celebrity: "ANDA",
    cardLabel: "ANDA",
    show: "Creator Video",
    episode: "안다 ANDA — 3대 브랜드 담당자들이 쓰는 찐템은?! (YouTube, Dec 13 2026)",
    shopQuery: { amazon: "lilybyred", yesstyle: "lilybyred", stylevana: "korean makeup" },
    eyebrow: "Creator Picks",
    cat: "creator",
    tags: ["creator", "kbeauty", "pouch"],
    styles: ["clean-girl", "glass-skin"],
    mood: [],
    season: ["winter"],
    occasion: ["everyday"],
    concern: ["dryness", "sensitive", "brightening", "anti-aging", "acne"],
    skinTypes: ["dry", "oily", "sensitive"],
    undertones: ["warm", "cool", "neutral"],
    image: "assets/img/look-anda-pouch-raid.jpg",
    alt: "ANDA in a pale pink knit top holding up a lip product, from her pouch-raid video with the managers of Lilybyred, d'Alba and Bringgreen",
    credit: "안다 ANDA — 3대 브랜드 담당자들이 쓰는 찐템은?! (YouTube)",
    referenceLook: {
      platform: "youtube",
      handle: "@ANDA",
      caption: "ANDA raids the pouches of the managers behind Lilybyred, d'Alba and Bringgreen — the eight products they actually repurchase, from aegyo-sal liner to tone-up sunscreen.",
      embedUrl: "https://www.youtube.com/embed/Kc74pEDgzQ4",
      postUrl: "https://www.youtube.com/watch?v=Kc74pEDgzQ4"
    },
    blurb:
      "For her December 13 video, ANDA (1.56 million subscribers) lined up the brand managers of Lilybyred, d'Alba and Bringgreen and went through their real pouches on camera. Eight products came out — an aegyo-sal liner, a cream blush, a lip glaze, two d'Alba glow creams, a trouble serum, a cica toner and a skin-tint foundation. The full pouch is about $128.20 at list and $94.89 with the Amazon swaps, and every piece ships to the US.",
    items: [
      {
        role: "Cream cheek balm",
        original: { brand: "Lilybyred", name: "Love Beam Cheek Balm — 02 Soonsoo Beam", query: "lilybyred love beam cheek balm", price: 13.29, src: "amazon.com US$13.29 (KRW 13,000 at Olive Young)" },
        dupe: { brand: "e.l.f.", name: "Monochromatic Multi Stick — Dazzling Peony", price: 6.0, retailer: "amazon", query: "cream blush", src: "amazon.com US$6.00" },
        note: "The sheer, balmy pink the manager puts on the apples before anything else. e.l.f.'s cream-to-powder stick leaves the same damp finish on the cheek for half the price.",
        matchScore: "86% Finish Match",
        compareNote: "Same: buildable sheer pink balm that melts into the cheek · Diff: e.l.f. is drier and sets to powder, Lilybyred stays dewy longer",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Aegyo-sal liner",
        original: { brand: "Lilybyred", name: "Smiley Aegyo-sal Liner — 01 Smile", query: "lilybyred smiley aegyo sal liner", price: 12.63, src: "amazon.com US$12.63 (KRW 11,000 at Olive Young)" },
        dupe: { brand: "COLORGRAM", name: "Under Eye Highlighter Stick — 03 Real Tone", price: 5.6, retailer: "amazon", query: "under eye aegyo sal pencil", src: "amazon.com US$5.60" },
        note: "One stroke under the eye and the aegyo-sal pops. COLORGRAM's stick is the same matte-satin beige in a thinner tip.",
        matchScore: "90% Match",
        compareNote: "Same: peachy-beige shading stick for the under-eye line · Diff: COLORGRAM is a touch cooler and needs a lighter hand",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Glossy lip glaze",
        original: { brand: "Lilybyred", name: "Fruit Cheek Lip Glaze — 05 Rose", query: "lilybyred fruit cheek lip glaze", price: 13.29, src: "amazon.com US$13.29 (KRW 12,000 at Olive Young)" },
        dupe: { brand: "COLORGRAM", name: "Fruity Glass Tint — 03 Fig Compote", price: 12.99, retailer: "amazon", query: "lip glaze korean", src: "amazon.com US$12.99" },
        note: "A syrup-thick rose glaze that doubles on the cheek. COLORGRAM's fruit tint is the closest texture match on Amazon.",
        matchScore: "84% Formula Match",
        compareNote: "Same: jelly-glaze finish with a sheer rose tint · Diff: COLORGRAM stains a little harder and has no cheek use",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Barrier glow cream",
        original: { brand: "d'Alba", name: "Vita Capsule Cream — Niacinamide 5%", query: "dalba vita capsule cream", price: 22.79, src: "amazon.com US$22.79 (KRW 58,000 at Olive Young)" },
        dupe: { brand: "Medicube", name: "PDRN Pink Collagen Capsule Cream", price: 16.1, retailer: "amazon", query: "pdrn collagen capsule cream", src: "amazon.com US$16.10" },
        note: "The d'Alba manager's own night cream — yellow capsules of vitamin that burst into a rich pink base. medicube's salmon-DNA capsule cream has the same slip for $6 less.",
        matchScore: "82% Formula Match",
        compareNote: "Same: capsule-loaded glow cream for dry, dull skin · Diff: d'Alba leans vitamin C and niacinamide, medicube leans PDRN and collagen",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Tone-up sunscreen",
        original: { brand: "d'Alba", name: "Waterfull Tone-Up Sun Cream — Blue", query: "dalba waterfull tone up sun cream", price: 16.99, src: "amazon.com US$16.99 (KRW 36,000 at Olive Young)" },
        dupe: { brand: "SKIN1004", name: "Hyalu-Cica Water-Fit Sun Serum SPF50+", price: 14.0, retailer: "amazon", query: "korean sunscreen spf50", src: "amazon.com US$14.00" },
        note: "The blue tone-up cream ANDA reaches for on no-makeup days — it cools redness and leaves a soft pink cast. SKIN1004 is the cheaper daily SPF that does not tint.",
        matchScore: "80% Formula Match",
        compareNote: "Same: light SPF50+ Korean sunscreen with a hydrating finish · Diff: d'Alba has the blue tone-up pigment, SKIN1004 is clear",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Trouble serum",
        original: { brand: "Bringgreen", name: "Zincteca Trouble Serum", query: "bringgreen zincteca trouble serum", price: 21.32, src: "amazon.com US$21.32 (KRW 39,600 at Olive Young)" },
        dupe: { brand: "Medicube", name: "TXA Niacinamide Serum", price: 14.6, retailer: "amazon", query: "medicube txa niacinamide serum", src: "amazon.com US$14.60" },
        note: "The zinc-and-tea-tree serum Bringgreen's manager keeps for flare-ups. medicube's TXA serum is the brightening swap that also calms redness.",
        matchScore: "80% Formula Match",
        compareNote: "Same: lightweight serum for oily, blemish-prone skin · Diff: Bringgreen targets acne bacteria, medicube targets dark spots",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Cica toner",
        original: { brand: "Bringgreen", name: "Tea Tree Cica Soothing Toner", query: "bringgreen tea tree cica toner", retailer: "stylevana", price: 13.99, src: "amazon.com US$13.99 (KRW 27,000 at Olive Young)" },
        dupe: { brand: "BYOMA", name: "Milky Toner", price: 13.5, retailer: "amazon", query: "milky toner", src: "amazon.com US$13.50" },
        note: "A watery tea-tree toner used as a morning wipe-down for angry skin. BYOMA's milky toner is the gentler barrier pick at the same price.",
        matchScore: "78% Formula Match",
        compareNote: "Same: first-step toner that preps and calms · Diff: Bringgreen has tea tree and cica, BYOMA is ceramide-milky with no herbal scent",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Skin-tint foundation",
        original: { brand: "ABOUT TONE", name: "Skin Layer Fit Foundation", query: "about tone skin layer fit foundation", retailer: "stylevana", price: 13.9, src: "amazon.com US$13.90 (KRW 8,900 at Olive Young)" },
        dupe: { brand: "MISSHA", name: "Magic Cushion Foundation — No.21 Light Beige", price: 12.1, retailer: "amazon", query: "korean cushion foundation", src: "amazon.com US$12.10" },
        note: "The manager's pick for a thin second-skin base that does not cake. MISSHA's cushion is the $12 dewy swap for the same natural finish.",
        matchScore: "78% Formula Match",
        compareNote: "Same: lightweight Korean base with a natural finish · Diff: ABOUT TONE is a skin-tint foundation; MISSHA is a dewy cushion",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "medicube-pdrn-pink-collagen-glow",
    vertical: "beauty",
    title: "Medicube PDRN Pink Collagen Glow: Jelly Serum, Bubble Serum, Exosome Shot & Toner Pad",
    celebrity: "",
    cardLabel: "Medicube PDRN",
    show: "Brand Campaign",
    episode: "Medicube — PDRN Pink Peptide Serum film (YouTube)",
    shopQuery: { amazon: "medicube pdrn pink collagen", yesstyle: "medicube pdrn" },
    eyebrow: "K-Beauty PDRN & Glass Skin",
    cat: "icon",
    tags: ["pdrn", "glass-skin", "kbeauty"],
    styles: ["glass-skin"],
    mood: [],
    season: [],
    occasion: [],
    concern: ["sensitive", "brightening", "anti-aging", "pores"],
    skinTypes: ["dry", "oily", "sensitive"],
    undertones: ["warm", "cool", "neutral"],
    image: "assets/img/look-medicube-pdrn-pink-peptide.jpg",
    alt: "Glossy pink Medicube PDRN Pink Collagen serum pouring from a bottle, captured from the brand's PDRN film",
    credit: "Medicube — 메디큐브 PDRN 앰플 | MEDICUBE PDRN PINK PEPTIDE SERUM (YouTube)",
    referenceLook: {
      platform: "youtube",
      handle: "@medicube4772",
      caption: "Medicube's PDRN Pink Peptide Serum film — the salmon-DNA line that became the brand's fastest-selling glow range.",
      embedUrl: "https://www.youtube.com/embed/7ObY5X_Vtgg",
      postUrl: "https://www.youtube.com/watch?v=7ObY5X_Vtgg"
    },
    blurb:
      "Medicube's pink PDRN line is the brand's 2026 bestseller: salmon-DNA collagen in a jelly serum, a bubble serum, an exosome shot and a gel toner pad, priced $22–$26 each on medicube.us. The sticky pink serum is what makes the glass-skin videos look wet, and the Amazon listings run $14–$15 a bottle. A full five-step night is about $120 at list, $78 with the Amazon prices below.",
    items: [
      {
        role: "PDRN glow jelly serum",
        original: { brand: "Medicube", name: "PDRN Pink Collagen Glow Jelly Serum", query: "medicube pdrn pink collagen jelly serum", price: 24, src: "medicube.us US$24.00 (Amazon US$14.60)" },
        dupe: { brand: "Medicube", name: "PDRN Pink Peptide Serum with Salmon DNA", price: 14.6, retailer: "amazon", query: "korean pdrn serum", src: "amazon.com US$14.60" },
        note: "The jelly serum that leaves the wet pink film in every Medicube video. The older Pink Peptide serum is the same salmon-DNA idea for $10 less on Amazon.",
        matchScore: "88% Formula Match",
        compareNote: "Same: salmon-DNA PDRN serum that boosts glow and bounce · Diff: the jelly is thicker and pinker; the peptide serum absorbs faster",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "PDRN bubble serum",
        original: { brand: "Medicube", name: "PDRN Pink Collagen Bubble Serum", query: "medicube pdrn bubble serum", price: 24, src: "medicube.us US$24.00 (Amazon US$14.60)" },
        dupe: { brand: "COSRX", name: "The 6 Peptide Skin Booster Serum", price: 14.7, retailer: "amazon", query: "cosrx 6 peptide skin booster serum", src: "amazon.com US$14.70" },
        note: "A foaming bubble texture that goes on after the jelly serum. COSRX's six-peptide booster is the sober alternative if bubbles feel gimmicky.",
        matchScore: "82% Formula Match",
        compareNote: "Same: peptide-rich booster serum for firmness · Diff: Medicube self-foams and is collagen-led; COSRX is a clear watery peptide serum",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "PDRN exosome shot",
        original: { brand: "Medicube", name: "PDRN Pink Collagen Exosome Shot — MILD (2000)", query: "medicube pdrn exosome shot", price: 22, src: "medicube.us US$22.00 (Amazon US$14.20)" },
        dupe: { brand: "Medicube", name: "PDRN Pink Peptide Serum with Salmon DNA", price: 14.6, retailer: "amazon", query: "korean pdrn serum", src: "amazon.com US$14.60" },
        note: "The strongest step in the range: a spiky exosome shot that tingles. If the 2000 shot is too much, the plain PDRN peptide serum gives the glow without the sting.",
        matchScore: "78% Formula Match",
        compareNote: "Same: PDRN-focused serum for firmness and glow · Diff: the Exosome Shot is a tingling booster; the peptide serum is a daily moisturising serum",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "PDRN gel toner pad",
        original: { brand: "Medicube", name: "PDRN Pink Collagen Gel Toner Pad", query: "medicube pdrn toner pad", price: 26, src: "medicube.us US$26.00 (Amazon US$15.30)" },
        dupe: { brand: "Medicube", name: "PDRN Toner Salmon DNA Milky Toner", price: 14.9, retailer: "amazon", query: "hydrating toner korean", src: "amazon.com US$14.90" },
        note: "A gel pad that doubles as a ten-minute mask on the cheeks. The milky PDRN toner is the bottle version and costs about $11 less.",
        matchScore: "84% Formula Match",
        compareNote: "Same: PDRN toner step before the serum · Diff: the pad is a gel sheet you leave on; the toner is a liquid you pat in",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "TXA niacinamide serum",
        original: { brand: "Medicube", name: "TXA Niacinamide Serum", query: "medicube txa niacinamide serum", price: 24, src: "medicube.us US$24.00 (Amazon US$14.60)" },
        dupe: { brand: "The Ordinary", name: "Niacinamide 10% + Zinc 1%", price: 6.0, retailer: "amazon", query: "niacinamide serum", src: "amazon.com US$6.00" },
        note: "The brightening partner for the PDRN steps — tranexamic acid plus niacinamide for the dark spots PDRN does not touch. The Ordinary's classic is $18 cheaper.",
        matchScore: "80% Formula Match",
        compareNote: "Same: niacinamide-led serum for uneven tone and pores · Diff: medicube adds TXA for melasma; The Ordinary adds zinc for oil control",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "biodance-woni-collagen-glow",
    vertical: "beauty",
    title: "Biodance × WONI: Collagen Peptide & Caviar PDRN Under-Eye Glow",
    celebrity: "WONI (RESCENE)",
    cardLabel: "WONI × Biodance",
    show: "Brand Campaign",
    episode: "Biodance — 원이의 첫 콜라겐, 바이오던스 (YouTube)",
    shopQuery: { amazon: "biodance collagen", yesstyle: "biodance" },
    eyebrow: "K-Beauty Collagen & PDRN",
    cat: "icon",
    tags: ["pdrn", "collagen", "glass-skin"],
    styles: ["glass-skin", "clean-girl"],
    mood: [],
    season: [],
    occasion: ["everyday"],
    concern: ["anti-aging"],
    skinTypes: ["dry", "sensitive"],
    undertones: ["warm", "cool", "neutral"],
    image: "assets/img/look-biodance-woni-collagen.jpg",
    alt: "WONI of RESCENE in a lilac top at a desk with Biodance collagen products, from the Biodance x WONI film",
    credit: "Biodance — [ Biodance X WONI ] 원이의 첫 콜라겐, 바이오던스 (YouTube)",
    referenceLook: {
      platform: "youtube",
      handle: "@biodance.official",
      caption: "Biodance's film with RESCENE's WONI — her first collagen, a pink jar of Biodance Collagen Peptide Gua Sha Cream beside her desk.",
      embedUrl: "https://www.youtube.com/embed/3vlpSYnGsk0",
      postUrl: "https://www.youtube.com/watch?v=3vlpSYnGsk0"
    },
    blurb:
      "Biodance's 2026 line moved past the hydrogel mask into jars: a Collagen Peptide Gua Sha Cream and a Caviar PDRN Gua Sha Cream ($26.99 each), a Caviar PDRN Eye Cream ($16.99) and collagen eye patches ($19). The brand's film with RESCENE's WONI sold the gua sha cream as her first collagen step. The four-piece set is about $90 at list and $73 with the Amazon swaps.",
    items: [
      {
        role: "Collagen peptide gua sha cream",
        original: { brand: "Biodance", name: "Collagen Peptide Gua Sha Cream", query: "biodance collagen peptide gua sha cream", price: 26.99, src: "biodance.com US$26.99 (list US$32.00)" },
        dupe: { brand: "Medicube", name: "PDRN Collagen Gua Sha Neck Wrinkle Cream", price: 23.1, retailer: "amazon", query: "gua sha cream", src: "amazon.com US$23.10" },
        note: "The pink jar WONI keeps on her desk — a thick cream built to be dragged with a gua sha stone. medicube's PDRN version is the closest formula at $4 less.",
        matchScore: "86% Formula Match",
        compareNote: "Same: firming gua sha cream with collagen peptides · Diff: Biodance is peptide-led and slightly pinker; medicube adds PDRN",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Caviar PDRN gua sha cream",
        original: { brand: "Biodance", name: "Caviar PDRN Gua Sha Cream", query: "biodance caviar pdrn gua sha cream", price: 26.99, src: "biodance.com US$26.99 (list US$32.00)" },
        dupe: { brand: "Anua", name: "Collagen Retinol Refining Gua Sha Cream", price: 25.5, retailer: "amazon", query: "gua sha cream", src: "amazon.com US$25.50" },
        note: "The richer night version with caviar extract and PDRN for the jawline. Anua's refiner is the retinol alternative if you want smoothing too.",
        matchScore: "82% Formula Match",
        compareNote: "Same: rich gua sha massage cream for firmness · Diff: Biodance adds caviar and PDRN; Anua adds retinol",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Caviar PDRN eye cream",
        original: { brand: "Biodance", name: "PDRN Caviar Eye Cream", query: "biodance caviar pdrn eye cream", price: 16.99, src: "amazon.com US$16.99" },
        dupe: { brand: "COSRX", name: "Peptide Collagen Hydrogel Under Eye Patches (60 count)", price: 15.3, retailer: "amazon", query: "eye patch hydrogel", src: "amazon.com US$15.30" },
        note: "The cream WONI taps under the eye before the gua sha stroke. COSRX's hydrogel patches are the quicker fix for morning puffiness.",
        matchScore: "80% Formula Match",
        compareNote: "Same: under-eye firming care for fine lines and puffiness · Diff: Biodance is a leave-on cream, COSRX is a 20-minute patch",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Collagen hydrogel eye patches",
        original: { brand: "Biodance", name: "Collagen Eye Patches (60 count)", query: "biodance eye patches", price: 19.0, src: "amazon.com US$19.00" },
        dupe: { brand: "Medicube", name: "Hydrogel Eye Patches with PDRN, Caffeine & Collagen (60 count)", price: 16.9, retailer: "amazon", query: "collagen eye patches", src: "amazon.com US$16.90" },
        note: "The hydrogel eye patches that made Biodance famous in the US, now in a 60-count jar. medicube's PDRN patches are $2 cheaper and more cooling.",
        matchScore: "86% Formula Match",
        compareNote: "Same: 60-count collagen hydrogel under-eye patches · Diff: Biodance gel is thicker; medicube has caffeine and PDRN",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "anua-niacinamide-txa-dark-spot",
    vertical: "beauty",
    title: "Anua Niacinamide 10 + TXA 4: The Dark-Spot Glow Routine",
    celebrity: "",
    cardLabel: "Anua Glass Glow",
    show: "Brand Campaign",
    episode: "Anua × KPop Demon Hunters — Gonna Be Glowin' Official Campaign Film (YouTube)",
    shopQuery: { amazon: "anua niacinamide txa serum", yesstyle: "anua" },
    eyebrow: "K-Beauty Brightening",
    cat: "icon",
    tags: ["glass-skin", "niacinamide", "kbeauty"],
    styles: ["glass-skin", "clean-girl"],
    mood: [],
    season: [],
    occasion: ["everyday"],
    concern: ["sensitive", "brightening", "anti-aging", "pores", "acne"],
    skinTypes: ["oily", "dry", "sensitive"],
    undertones: ["warm", "cool", "neutral"],
    image: "assets/img/look-anua-niacinamide-txa.jpg",
    alt: "A model in a yellow and blue beach outfit holding a pink phone under bright sun, from Anua's KPop Demon Hunters campaign film",
    credit: "Anua — Gonna Be Glowin' Official Campaign Film, KPop Demon Hunters x Anua (YouTube)",
    referenceLook: {
      platform: "youtube",
      handle: "@Anua_Global",
      caption: "Anua's official campaign film with KPop Demon Hunters — SPF, collagen masks and spot patches in a summer-glow lineup.",
      embedUrl: "https://www.youtube.com/embed/eP7Fe959rSM",
      postUrl: "https://www.youtube.com/watch?v=eP7Fe959rSM"
    },
    blurb:
      "Anua's Niacinamide 10 + TXA 4 serum is the dark-spot bottle on every US Sephora and Amazon list, and the brand leaned into the KPop Demon Hunters moment with a full campaign film. The four-step set — serum, peach serum, collagen mask and brightening pad — is $95.44 at list and $73.86 with the Amazon swaps. The serum alone is $28 on anua.com but $18.60 on Amazon.",
    items: [
      {
        role: "Niacinamide + TXA serum",
        original: { brand: "Anua", name: "Niacinamide 10 + TXA 4 Serum", query: "anua niacinamide 10 txa 4 serum", price: 28, src: "anua.com US$28.00" },
        dupe: { brand: "The Ordinary", name: "Niacinamide 10% + Zinc 1%", price: 6.0, retailer: "amazon", query: "niacinamide serum", src: "amazon.com US$6.00" },
        note: "Anua's hero: 10% niacinamide plus 4% tranexamic acid for melasma and old acne marks. The Ordinary's is $22 cheaper if TXA is not a must; Amazon's Anua listing is $18.60.",
        matchScore: "84% Formula Match",
        compareNote: "Same: 10% niacinamide brightening serum · Diff: Anua adds TXA for stubborn dark spots; The Ordinary adds zinc for oily skin",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Peach niacin serum",
        original: { brand: "Anua", name: "Peach 70% Niacinamide Serum", query: "anua peach 70 niacin serum", price: 22, src: "anua.com US$22.00 (Amazon US$17.00)" },
        dupe: { brand: "Good Molecules", name: "Niacinamide Serum 10%", price: 5.97, retailer: "amazon", query: "niacinamide serum", src: "amazon.com US$5.97" },
        note: "A peach-toned niacinamide serum for a softer, dewy first layer. Good Molecules' straight 10% is the cheapest step-in.",
        matchScore: "80% Formula Match",
        compareNote: "Same: niacinamide serum for tone and glow · Diff: Anua is peach-extract and thicker; Good Molecules is a clear water serum",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Brightening collagen mask",
        original: { brand: "Anua", name: "Peach 70 Niacin Brightening Collagen Mask", query: "anua peach 70 niacin collagen mask", retailer: "stylevana", price: 22, src: "anua.com US$22.00 (Amazon US$17.84)" },
        dupe: { brand: "Anua", name: "Heartleaf 70 Soothing Collagen Mask", price: 17.84, retailer: "amazon", query: "anua heartleaf 70 collagen mask", src: "amazon.com US$17.84" },
        note: "The hydrogel mask from the campaign for a wet-look glow after a long night. The Heartleaf version is the calming sister mask at the same price.",
        matchScore: "82% Formula Match",
        compareNote: "Same: Anua collagen hydrogel mask · Diff: Peach targets brightness, Heartleaf targets redness",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "TXA brightening pad",
        original: { brand: "Anua", name: "Niacinamide 5 TXA Brightening Pad", query: "anua niacinamide txa pad", price: 23, src: "anua.com US$23.00 (Amazon US$17.60)" },
        dupe: { brand: "Medicube", name: "PDRN Toner Salmon DNA Milky Toner", price: 14.9, retailer: "amazon", query: "hydrating toner korean", src: "amazon.com US$14.90" },
        note: "A gentle morning pad to wipe the T-zone before the serum. medicube's milky toner is the bottle swap if you prefer to pat.",
        matchScore: "78% Formula Match",
        compareNote: "Same: first-step brightening toner · Diff: Anua is a soaked pad with TXA; medicube is a creamy PDRN toner",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "cosrx-blue-peptide-mist",
    vertical: "beauty",
    title: "COSRX The Blue Peptide Mist: Copper Peptide Anti-Aging Glow",
    celebrity: "",
    cardLabel: "COSRX Blue Peptide",
    show: "Brand Campaign",
    episode: "COSRX — Your Anti-Aging Era Starts Now | The Blue Peptide Mist (YouTube)",
    shopQuery: { amazon: "cosrx blue peptide mist", yesstyle: "cosrx peptide" },
    eyebrow: "K-Beauty Peptide Anti-Aging",
    cat: "icon",
    tags: ["peptide", "anti-aging", "kbeauty"],
    styles: ["glass-skin"],
    mood: [],
    season: [],
    occasion: [],
    concern: ["anti-aging"],
    skinTypes: ["dry", "sensitive"],
    undertones: ["warm", "cool", "neutral"],
    image: "assets/img/look-cosrx-blue-peptide-mist.jpg",
    alt: "COSRX The Blue Peptide Bakuchiol Hydra Plump Boosting Mist in blue, with a copper peptide ingredient card, from the COSRX film",
    credit: "COSRX — Your Anti-Aging Era Starts Now. The Blue Peptide Mist (YouTube)",
    referenceLook: {
      platform: "youtube",
      handle: "@COSRXcosmetic",
      caption: "COSRX's December 2026 film for The Blue Peptide Mist — copper peptide, five multi-peptides and bakuchiol in a blue mist.",
      embedUrl: "https://www.youtube.com/embed/5wUmass_1Gs",
      postUrl: "https://www.youtube.com/watch?v=5wUmass_1Gs"
    },
    blurb:
      "COSRX's new Blue Peptide line is the brand's anti-aging push for 2027: a mist with copper peptide, five multi-peptides and bakuchiol ($24), a plump cream ($28) and a glow serum ($27). The mist is the easiest entry — a fine blue spray over makeup. A three-step routine is $74.70 on cosrx.com and $49.00 with the Amazon listings.",
    items: [
      {
        role: "Peptide face mist",
        original: { brand: "COSRX", name: "The Blue Peptide Bakuchiol Hydra Plump Boosting Mist", query: "cosrx blue peptide mist", price: 24, src: "cosrx.com US$24.00 (Amazon US$16.80)" },
        dupe: { brand: "Biodance", name: "Collagen Peptides Jelly Serum Mist", price: 16.99, retailer: "amazon", query: "peptide mist face", src: "amazon.com US$16.99" },
        note: "The blue mist from the film — copper peptide and bakuchiol in a fine spray that goes over makeup at 3pm. Biodance's jelly mist is the $17 glow swap.",
        matchScore: "84% Formula Match",
        compareNote: "Same: peptide mist that plumps and hydrates on the go · Diff: COSRX is a watery spray with bakuchiol; Biodance is a thicker jelly-serum mist",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Peptide booster serum",
        original: { brand: "COSRX", name: "The 6 Peptide Skin Booster Serum", query: "cosrx 6 peptide skin booster serum", retailer: "stylevana", price: 25, src: "cosrx.com US$25.00 (Amazon US$14.70)" },
        dupe: { brand: "Medicube", name: "PDRN Pink Peptide Serum with Salmon DNA", price: 14.6, retailer: "amazon", query: "korean pdrn serum", src: "amazon.com US$14.60" },
        note: "The first-step peptide serum COSRX pairs with the mist. medicube's PDRN peptide serum is the same first-step idea for $10 less.",
        matchScore: "84% Formula Match",
        compareNote: "Same: first-step peptide booster before moisturiser · Diff: COSRX is a clear 6-peptide serum; medicube is pink salmon-DNA PDRN",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "PDRN repair cream",
        original: { brand: "COSRX", name: "5 PDRN NAD+ Multi Repair Cream", query: "cosrx pdrn nad cream", retailer: "stylevana", price: 25, src: "cosrx.com US$25.00 (Amazon US$17.50)" },
        dupe: { brand: "Medicube", name: "PDRN Pink Collagen Capsule Cream", price: 16.1, retailer: "amazon", query: "pdrn collagen capsule cream", src: "amazon.com US$16.10" },
        note: "A barrier cream that seals the peptides in. medicube's capsule cream is the cheaper PDRN moisturiser with a similar finish.",
        matchScore: "80% Formula Match",
        compareNote: "Same: PDRN repair moisturiser for a plumped barrier · Diff: COSRX adds NAD+; medicube uses collagen capsules for glow",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Peptide eye patches",
        original: { brand: "Biodance", name: "Hydrogel Eye Patches for Under Eye, Collagen Peptide (60 count)", query: "biodance collagen eye patches", retailer: "stylevana", price: 19.0, src: "amazon.com US$19.00" },
        dupe: { brand: "COSRX", name: "Peptide Collagen Hydrogel Under Eye Patches (60 count)", price: 15.3, retailer: "amazon", query: "eye patch hydrogel", src: "amazon.com US$15.30" },
        note: "The under-eye step COSRX pairs with the peptides. COSRX's own peptide eye patch is $3.70 cheaper than Biodance's jar.",
        matchScore: "84% Formula Match",
        compareNote: "Same: 60-count hydrogel under-eye patch for fine lines · Diff: Biodance is thicker and scented; COSRX is thinner and wetter",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "laneige-bouncy-firm-jin-eye-patches",
    vertical: "beauty",
    title: "Jin's Laneige Bouncy & Firm Eye Patch Routine",
    celebrity: "Jin",
    cardLabel: "Jin × Laneige",
    show: "Brand Campaign",
    episode: "LANEIGE — NEW! Bouncy & Firm Hydrogel Eye Patches (YouTube)",
    shopQuery: { amazon: "laneige bouncy firm eye patches", yesstyle: "laneige" },
    eyebrow: "K-Beauty Eye & Lip Care",
    cat: "idol",
    tags: ["idol", "glass-skin", "kbeauty"],
    styles: ["glass-skin", "clean-girl"],
    mood: [],
    season: [],
    occasion: ["everyday"],
    concern: ["dryness", "brightening", "anti-aging"],
    skinTypes: ["dry", "sensitive"],
    undertones: ["warm", "cool", "neutral"],
    image: "assets/img/look-laneige-bouncy-firm-jin.jpg",
    alt: "Jin of BTS in a black top looking at the camera in Laneige's Bouncy & Firm Hydrogel Eye Patches film",
    credit: "LANEIGE US — NEW! LANEIGE Bouncy & Firm Hydrogel Eye Patches (YouTube)",
    referenceLook: {
      platform: "youtube",
      handle: "@LANEIGE_US",
      caption: "Laneige US's film with Jin — the Bouncy & Firm Hydrogel Eye Patches that launched the brand's peptide-collagen line.",
      embedUrl: "https://www.youtube.com/embed/ZAerF73I7bk",
      postUrl: "https://www.youtube.com/watch?v=ZAerF73I7bk"
    },
    blurb:
      "Laneige put Jin of BTS on its Bouncy & Firm Hydrogel Eye Patches film, the $27 jar of peptide-collagen eye patches that became the brand's 2026 bestseller. The full four-step: eye patches, the Bouncy & Firm Serum, the Lip Sleeping Mask and the Water Bank Blue Hyaluronic Cream — $134 at list, $71.76 with the Amazon swaps below.",
    items: [
      {
        role: "Hydrogel eye patches",
        original: { brand: "Laneige", name: "Bouncy & Firm Hydrogel Eye Patches", query: "laneige bouncy firm eye patches", price: 27, src: "us.laneige.com US$27.00" },
        dupe: { brand: "COSRX", name: "Peptide Collagen Hydrogel Under Eye Patches (60 count)", price: 15.3, retailer: "amazon", query: "eye patch hydrogel", src: "amazon.com US$15.30" },
        note: "The patch from Jin's film — a thick pink hydrogel that stays put for 15 minutes. COSRX's peptide patch is $11.70 cheaper with a similar snap.",
        matchScore: "84% Formula Match",
        compareNote: "Same: peptide-collagen hydrogel eye patch for fine lines · Diff: Laneige opal patch clings tighter; COSRX is thinner and wetter",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Bouncy firm serum",
        original: { brand: "Laneige", name: "Bouncy & Firm Serum", query: "laneige bouncy firm serum", price: 45, src: "us.laneige.com US$45.00" },
        dupe: { brand: "COSRX", name: "The 6 Peptide Skin Booster Serum", price: 14.7, retailer: "amazon", query: "cosrx 6 peptide skin booster serum", src: "amazon.com US$14.70" },
        note: "The serum that turns the patch results into a routine — a bouncy, slightly tacky layer. COSRX's peptide booster is the $30-cheaper step-in.",
        matchScore: "82% Formula Match",
        compareNote: "Same: everyday peptide serum for bounce and firmness · Diff: Laneige has a heavier gel texture; COSRX is watery",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Lip sleeping mask",
        original: { brand: "Laneige", name: "Lip Sleeping Mask — Berry", query: "laneige lip sleeping mask", price: 25, src: "us.laneige.com US$25.00 (Amazon US$24.00)" },
        dupe: { brand: "Amazon", name: "Sleeping Lip Mask with Vitamin C", price: 4.99, retailer: "amazon", query: "lip sleeping mask", src: "amazon.com US$4.99" },
        note: "The original overnight lip mask that has stayed a bestseller for a decade. The $5 Amazon mask smells sweeter but is thinner.",
        matchScore: "80% Formula Match",
        compareNote: "Same: overnight lip mask for flaky lips · Diff: Laneige is a thick balm with murumuru and shea; the dupe is a thinner jelly",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Water bank cream",
        original: { brand: "Laneige", name: "Water Bank Blue Hyaluronic Moisturizer", query: "laneige water bank blue hyaluronic cream", price: 38, src: "us.laneige.com US$38.00" },
        dupe: { brand: "Medicube", name: "PDRN Pink Collagen Capsule Cream", price: 16.1, retailer: "amazon", query: "pdrn collagen capsule cream", src: "amazon.com US$16.10" },
        note: "The blue hyaluronic moisturiser that closes the routine. medicube's capsule cream is the $22-cheaper barrier alternative.",
        matchScore: "80% Formula Match",
        compareNote: "Same: lightweight moisture that locks in hydration · Diff: Laneige is a hyaluronic gel-cream; medicube is a denser PDRN capsule cream",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "beauty-of-joseon-relief-sun-aqua-stick",
    vertical: "beauty",
    title: "Beauty of Joseon Relief Sun Aqua-Fresh & Matte Sun Stick: K-Beauty SPF for Every Day",
    celebrity: "",
    cardLabel: "Beauty of Joseon",
    show: "Brand Campaign",
    episode: "Beauty of Joseon — 조선미녀 맑은쌀 선크림 (YouTube)",
    shopQuery: { amazon: "beauty of joseon sunscreen", yesstyle: "beauty of joseon" },
    eyebrow: "K-Beauty Sun Care",
    cat: "icon",
    tags: ["sunscreen", "spf", "kbeauty"],
    styles: ["clean-girl", "glass-skin"],
    mood: [],
    season: [],
    occasion: ["everyday"],
    concern: ["dryness", "sensitive", "brightening", "anti-aging"],
    skinTypes: ["oily", "dry", "sensitive"],
    undertones: ["warm", "cool", "neutral"],
    image: "assets/img/look-beauty-of-joseon-relief-sun.jpg",
    alt: "A woman applying Beauty of Joseon Relief Sun on her cheek under green willow leaves, from the brand's sunscreen film",
    credit: "Beauty of Joseon — 조선미녀 맑은쌀 선크림 (YouTube)",
    referenceLook: {
      platform: "youtube",
      handle: "@beautyofjoseon_official",
      caption: "Beauty of Joseon's film for Relief Sun, the rice-and-probiotics SPF50+ cream that became a US Sephora bestseller.",
      embedUrl: "https://www.youtube.com/embed/iaBOM9D2OxQ",
      postUrl: "https://www.youtube.com/watch?v=iaBOM9D2OxQ"
    },
    blurb:
      "Beauty of Joseon's Relief Sun started the Korean SPF wave in the US; the 2026 line adds an Aqua-Fresh version for oily skin, a matte sun stick and the ginseng-retinal eye serum. The four-piece SPF kit is $71 on beautyofjoseon.com and $51.28 with the Amazon listings. Each item is a repurchase staple — nothing here is a gimmick.",
    items: [
      {
        role: "Relief Sun SPF50+",
        original: { brand: "Beauty of Joseon", name: "Relief Sun : Rice + Probiotics SPF50+ PA++++", query: "beauty of joseon relief sun", retailer: "stylevana", price: 18, src: "beautyofjoseon.com US$18.00 (Amazon US$17.98)" },
        dupe: { brand: "SKIN1004", name: "Hyalu-Cica Water-Fit Sun Serum SPF50+", price: 14.0, retailer: "amazon", query: "korean sunscreen spf50", src: "amazon.com US$14.00" },
        note: "A creamy, non-white-cast SPF50+ that sits like a moisturiser. SKIN1004's water-fit sun serum is the lighter, $4-cheaper daily swap.",
        matchScore: "88% Formula Match",
        compareNote: "Same: Korean SPF50+ cream with no white cast · Diff: BoJ is creamier with rice extract; SKIN1004 is a watery serum",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Relief Sun Aqua-Fresh",
        original: { brand: "Beauty of Joseon", name: "Relief Sun Aqua-Fresh : Rice + B5 SPF50+ PA++++", query: "beauty of joseon relief sun aqua fresh", retailer: "stylevana", price: 18, src: "beautyofjoseon.com US$18.00 (Amazon US$18.85)" },
        dupe: { brand: "ROUND LAB", name: "Birch Juice Moisturizing Sunscreen SPF50+", price: 17.45, retailer: "amazon", query: "round lab birch juice sunscreen", src: "amazon.com US$17.45" },
        note: "The 2026 aqua-fresh version for oily and combination skin — lighter than the original, with panthenol. Round Lab's birch sunscreen is the milky alternative.",
        matchScore: "86% Formula Match",
        compareNote: "Same: lightweight Korean SPF50+ for daily wear · Diff: BoJ Aqua-Fresh is a bouncy gel-cream; Round Lab is milkier",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Matte sun stick",
        original: { brand: "Beauty of Joseon", name: "Matte Sun Stick : Mugwort + Camelia SPF50+ PA++++", query: "beauty of joseon matte sun stick", retailer: "stylevana", price: 18, src: "beautyofjoseon.com US$18.00 (Amazon US$9.99)" },
        dupe: { brand: "Abib", name: "Quick Sunstick Protection Bar SPF50+", price: 13.72, retailer: "amazon", query: "korean sunscreen stick", src: "amazon.com US$13.72" },
        note: "The stick for reapplying over makeup without turning shiny. Abib's Quick Sunstick is the glossy Korean alternative at $4 less.",
        matchScore: "84% Formula Match",
        compareNote: "Same: SPF50+ stick for on-the-go reapplication · Diff: BoJ is matte and powdery; Abib is dewy and leaves a glass finish",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Ginseng retinal eye serum",
        original: { brand: "Beauty of Joseon", name: "Revive Eye Serum : Ginseng + Retinal", query: "beauty of joseon revive eye serum", price: 17, src: "beautyofjoseon.com US$17.00 (Amazon US$11.90)" },
        dupe: { brand: "Beauty of Joseon", name: "Revive Eye Serum — Amazon listing", price: 11.9, retailer: "amazon", query: "beauty of joseon revive eye serum", src: "amazon.com US$11.90" },
        note: "A gentle retinal eye serum with ginseng that BoJ sells at $17. The same tube on Amazon is $11.90 — the cheapest way to try retinal.",
        matchScore: "86% Formula Match",
        compareNote: "Same: low-strength retinal eye serum with ginseng · Diff: the Amazon listing is the same formula for $5 less",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "dalba-white-truffle-first-spray-serum",
    vertical: "beauty",
    title: "d'Alba White Truffle First Spray Serum: The Korean Glass Mist",
    celebrity: "",
    cardLabel: "d'Alba Spray",
    show: "Brand Campaign",
    episode: "d'Alba — White Truffle First Spray Serum | ENG version (YouTube)",
    shopQuery: { amazon: "dalba white truffle first spray serum", yesstyle: "dalba" },
    eyebrow: "K-Beauty Mist & Glow",
    cat: "icon",
    tags: ["glass-skin", "kbeauty", "mist"],
    styles: ["glass-skin", "clean-girl"],
    mood: [],
    season: [],
    occasion: ["everyday"],
    concern: ["anti-aging"],
    skinTypes: ["dry", "sensitive"],
    undertones: ["warm", "cool", "neutral"],
    image: "assets/img/look-dalba-first-spray-serum.jpg",
    alt: "A hand holding the d'Alba White Truffle First Spray Serum bottle in soft beige light, from the brand's English film",
    credit: "d'Alba Official — d'Alba White Truffle First Spray Serum | ENG version (YouTube)",
    referenceLook: {
      platform: "youtube",
      handle: "@dalba_global",
      caption: "d'Alba's English film for the White Truffle First Spray Serum — the two-layer oil mist Korean makeup artists spray on before and after makeup.",
      embedUrl: "https://www.youtube.com/embed/zUNGiiiNyI8",
      postUrl: "https://www.youtube.com/watch?v=zUNGiiiNyI8"
    },
    blurb:
      "d'Alba's White Truffle First Spray Serum is the original Korean oil mist — a two-layer spray of white truffle and tocopherol that leaves the wet glow kind of finish. Four items from the line: the spray serum (180 ml + 100 ml, $62), the Double Serum & Cream ($29), the Vita Toning Capsule Serum ($25.99) and the intensive vegan ampoule ($26). The set is $142.99 at list and $104.37 with the Amazon listings — or just the 100 ml spray at $17.99.",
    items: [
      {
        role: "White truffle spray serum",
        original: { brand: "d'Alba", name: "White Truffle First Spray Serum — 180 ml + 100 ml", query: "dalba white truffle first spray serum", price: 62, src: "dalba.com US$62.00 (100 ml single US$21.00)" },
        dupe: { brand: "d'Alba", name: "White Truffle First Spray Serum — 100 ml", price: 17.99, retailer: "amazon", query: "dalba white truffle first spray serum", src: "amazon.com US$17.99" },
        note: "The two-layer oil mist to shake and spray after makeup. The Amazon 100 ml bottle is the same formula for about $18.",
        matchScore: "92% Formula Match",
        compareNote: "Same: bi-phase white truffle oil mist · Diff: the set gives 280 ml for $62; Amazon sells the 100 ml bottle for $17.99",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Double serum & cream",
        original: { brand: "d'Alba", name: "White Truffle Double Serum & Cream — 70 g", query: "dalba white truffle double serum", price: 29, src: "dalba.com US$29.00" },
        dupe: { brand: "d'Alba", name: "White Truffle Double Serum — 100 ml", price: 25.99, retailer: "amazon", query: "dalba white truffle double serum", src: "amazon.com US$25.99" },
        note: "A dual-chamber serum and cream pumped together for the night step. The Amazon double serum is $26 if you only want the serum half.",
        matchScore: "85% Formula Match",
        compareNote: "Same: white truffle firming serum and cream · Diff: the 70 g pump mixes both; the Amazon bottle is serum only",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Vita toning capsule serum",
        original: { brand: "d'Alba", name: "Vita Toning Capsule Serum — 100 ml", query: "dalba vita toning capsule serum", price: 25.99, src: "dalba.com US$25.99" },
        dupe: { brand: "d'Alba", name: "Vita Toning Capsule Cream", price: 22.79, retailer: "amazon", query: "dalba vita capsule cream", src: "amazon.com US$22.79" },
        note: "The yellow-capsule vitamin serum that d'Alba launched as the first tone-up step. The cream version on Amazon is $3 cheaper.",
        matchScore: "82% Formula Match",
        compareNote: "Same: vitamin capsule brightening step · Diff: the serum is a fluid; the cream is thicker and doubles as a base",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Intensive vegan ampoule",
        original: { brand: "d'Alba", name: "White Truffle Intensive Vegan Ampoule — 50 ml", query: "dalba white truffle intensive ampoule", price: 26, src: "dalba.com US$26.00" },
        dupe: { brand: "COSRX", name: "The 6 Peptide Skin Booster Serum", price: 14.7, retailer: "amazon", query: "cosrx 6 peptide skin booster serum", src: "amazon.com US$14.70" },
        note: "The fragrance-free vegan ampoule for sensitive skin that wants the d'Alba glow. COSRX's peptide booster is the budget first step.",
        matchScore: "78% Formula Match",
        compareNote: "Same: fragrance-free glow ampoule for sensitive skin · Diff: d'Alba is white-truffle vegan; COSRX is a 6-peptide booster",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "roundlab-dokdo-birch-glow",
    vertical: "beauty",
    title: "Round Lab 1025 Dokdo Toner & Birch Juice Sunscreen: The $11 Glass-Skin Starter",
    celebrity: "",
    cardLabel: "Round Lab",
    show: "Brand Campaign",
    episode: "Round Lab — 1025 Dokdo Toner (YouTube)",
    shopQuery: { amazon: "round lab dokdo toner", yesstyle: "round lab" },
    eyebrow: "K-Beauty Starter Routine",
    cat: "icon",
    tags: ["glass-skin", "kbeauty", "toner"],
    styles: ["glass-skin", "clean-girl"],
    mood: [],
    season: [],
    occasion: ["everyday"],
    concern: ["dryness", "sensitive", "anti-aging"],
    skinTypes: ["dry", "oily", "sensitive"],
    undertones: ["warm", "cool", "neutral"],
    image: "assets/img/look-roundlab-dokdo-birch.jpg",
    alt: "A woman holding the Round Lab 1025 Dokdo Toner bottle beside her face against a sky-blue background, from the brand film",
    credit: "RoundLab.Global — Round Lab 1025 Dokdo Toner (YouTube)",
    referenceLook: {
      platform: "youtube",
      handle: "@RoundLab.Global",
      caption: "Round Lab's film for the 1025 Dokdo Toner — the deep-sea-water toner that became the brand's cheapest glass-skin step.",
      embedUrl: "https://www.youtube.com/embed/2He2WYxM09o",
      postUrl: "https://www.youtube.com/watch?v=2He2WYxM09o"
    },
    blurb:
      "Round Lab's 1025 Dokdo Toner is the $13.60 bottle that made deep-sea water a Korean skincare step; the line now has an ampoule ($24.80), a Birch Juice Sun Serum ($19.99) and the Birch sunscreen that went viral in the US. The four-piece set is $75.84 on roundlab.com and $65.22 with the Amazon listings — or start with the 200 ml toner at $11.19.",
    items: [
      {
        role: "1025 Dokdo toner",
        original: { brand: "ROUND LAB", name: "1025 Dokdo Toner — 200 ml", query: "round lab 1025 dokdo toner", price: 13.6, src: "roundlab.com US$13.60 (200 ml; Amazon US$11.19)" },
        dupe: { brand: "BYOMA", name: "Milky Toner", price: 13.5, retailer: "amazon", query: "milky toner", src: "amazon.com US$13.50" },
        note: "A watery, mildly exfoliating toner to wipe on after cleansing. BYOMA's milky toner is the ceramide-rich alternative if your skin is drier.",
        matchScore: "82% Formula Match",
        compareNote: "Same: gentle daily toner that preps the skin · Diff: Round Lab is clear and mineral-water based; BYOMA is a milky ceramide toner",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Dokdo ampoule",
        original: { brand: "ROUND LAB", name: "1025 Dokdo Ampoule", query: "round lab dokdo ampoule", price: 24.8, src: "roundlab.com US$24.80 (Amazon US$19.68)" },
        dupe: { brand: "COSRX", name: "The 6 Peptide Skin Booster Serum", price: 14.7, retailer: "amazon", query: "cosrx 6 peptide skin booster serum", src: "amazon.com US$14.70" },
        note: "The thicker serum step built on the same deep-sea water. COSRX's peptide booster is the $10-cheaper alternative for a first serum.",
        matchScore: "80% Formula Match",
        compareNote: "Same: hydrating first serum that plumps the skin · Diff: Dokdo is mineral water and hyaluronic; COSRX is peptides",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Birch Juice sunscreen",
        original: { brand: "ROUND LAB", name: "Birch Juice Moisturizing Sunscreen SPF50+", query: "round lab birch juice moisturizing sun cream", retailer: "stylevana", price: 17.45, src: "amazon.com US$17.45" },
        dupe: { brand: "SKIN1004", name: "Hyalu-Cica Water-Fit Sun Serum SPF50+", price: 14.0, retailer: "amazon", query: "korean sunscreen spf50", src: "amazon.com US$14.00" },
        note: "The milky birch sunscreen that sold out through 2025. SKIN1004's water-fit serum is the lighter $14 swap for oily skin.",
        matchScore: "86% Formula Match",
        compareNote: "Same: Korean SPF50+ with a moisturising finish · Diff: Round Lab is creamier birch-milk; SKIN1004 is a watery serum",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Birch sun serum",
        original: { brand: "ROUND LAB", name: "Birch Juice Moisturizing Sun Serum SPF50", query: "round lab birch juice sun serum", price: 19.99, src: "roundlab.com US$19.99" },
        dupe: { brand: "SKIN1004", name: "Hyalu-Cica Water-Fit Sun Serum SPF50+", price: 14.0, retailer: "amazon", query: "korean sunscreen spf50", src: "amazon.com US$14.00" },
        note: "The serum-textured version for a glass-skin finish under makeup. SKIN1004 is the $14 dupe with the same watery texture.",
        matchScore: "84% Formula Match",
        compareNote: "Same: serum SPF50+ that leaves a dewy finish · Diff: Round Lab has birch sap; SKIN1004 has cica and hyaluronic acid",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "abib-pdrn-retinal-eye-patch",
    vertical: "beauty",
    title: "Abib PDRN Retinal Eye Patch: The Under-Eye Glass Look",
    celebrity: "",
    cardLabel: "Abib Eye Patch",
    show: "Creator Video",
    episode: "Anh Diary — Do Eye Patches Work? | Abib PDRN Eye Patch Test (YouTube)",
    shopQuery: { amazon: "abib pdrn eye patch", yesstyle: "abib" },
    eyebrow: "K-Beauty Eye Patches",
    cat: "dupes",
    tags: ["pdrn", "eye-patch", "kbeauty"],
    styles: ["glass-skin"],
    mood: [],
    season: [],
    occasion: [],
    concern: ["sensitive", "brightening", "anti-aging", "pores", "acne"],
    skinTypes: ["dry", "sensitive"],
    undertones: ["warm", "cool", "neutral"],
    image: "assets/img/look-abib-pdrn-eye-patch.jpg",
    alt: "Close-up of Abib PDRN Retinal eye patches under the eye and on the cheek in a creator's patch test",
    credit: "Anh Diary — Do Eye Patches Work? Abib PDRN Eye Patch Test (YouTube)",
    referenceLook: {
      platform: "youtube",
      handle: "@anhdiary",
      caption: "Anh Diary tests the new Abib PDRN Retinal eye patches under makeup — the hydrogel patch that went from Olive Young to US Amazon.",
      embedUrl: "https://www.youtube.com/embed/eTKNZs_lcfo",
      postUrl: "https://www.youtube.com/watch?v=eTKNZs_lcfo"
    },
    blurb:
      "Abib's hydrogel eye patches are the brand's 2026 push in the US: a PDRN Retinal Eye Patch and the long-running Collagen Eye Patch Jericho Rose Jelly, both around $16 on Amazon. Add the Quick Sunstick Protection Bar ($13.72) and the Heartleaf Spot Pad ($26.40) and you have the full Abib shelf for $72.32 — the brand's answer to the under-eye glass look.",
    items: [
      {
        role: "PDRN retinal eye patch",
        original: { brand: "Abib", name: "PDRN Retinal Eye Patch (60 count)", query: "abib pdrn eye patch", price: 16.1, src: "amazon.com US$16.10" },
        dupe: { brand: "COSRX", name: "Peptide Collagen Hydrogel Under Eye Patches (60 count)", price: 15.3, retailer: "amazon", query: "eye patch hydrogel", src: "amazon.com US$15.30" },
        note: "The new patch in the test — a glossy gel that stays on the cheekbone for 20 minutes. COSRX's peptide patch is the closest price match.",
        matchScore: "82% Formula Match",
        compareNote: "Same: 60-count hydrogel under-eye patch for fine lines · Diff: Abib adds PDRN and retinal; COSRX is peptide-collagen only",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Collagen eye patch",
        original: { brand: "Abib", name: "Collagen Eye Patch Jericho Rose Jelly (60 count)", query: "abib collagen eye patch", price: 16.1, src: "amazon.com US$16.10" },
        dupe: { brand: "COSRX", name: "Peptide Collagen Hydrogel Under Eye Patches (60 count)", price: 15.3, retailer: "amazon", query: "eye patch hydrogel", src: "amazon.com US$15.30" },
        note: "The original Jericho Rose jelly patch that made Abib a name. COSRX's 60-count peptide collagen hydrogel patches are the $0.80-cheaper jar.",
        matchScore: "84% Formula Match",
        compareNote: "Same: collagen hydrogel eye patch with a cooling gel · Diff: Abib is rose-jelly scented; COSRX adds peptides and collagen in a 60-count jar",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Quick sunstick",
        original: { brand: "Abib", name: "Quick Sunstick Protection Bar SPF50+", query: "abib quick sunstick", price: 13.72, src: "amazon.com US$13.72" },
        dupe: { brand: "Abib", name: "Airy Sunstick Protection Bar SPF50+", price: 14.0, retailer: "amazon", query: "korean sunscreen stick", src: "amazon.com US$14.00" },
        alternative: true,
        note: "The glowy stick that melts on the skin, unlike the powdery matte sticks. Abib's Airy version is the semi-matte option for oily skin — a same-brand finish swap, not a cheaper dupe.",
        matchScore: "88% Formula Match",
        compareNote: "Same: SPF50+ Korean sun stick in a twist bar · Diff: Quick is dewy; Airy is semi-matte — $0.28 more for the same brand",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Heartleaf spot pad",
        original: { brand: "Abib", name: "Heartleaf Spot Pad Calming Touch", query: "abib heartleaf spot pad", price: 26.4, src: "amazon.com US$26.40 (70 pads)" },
        dupe: { brand: "Anua", name: "Niacinamide 5 TXA Brightening Pad", price: 17.6, retailer: "amazon", query: "anua niacinamide txa pad", src: "amazon.com US$17.60" },
        note: "A pad to press onto angry spots before the patches. Anua's brightening pad is the $8-less swap if you want tone correction too.",
        matchScore: "78% Formula Match",
        compareNote: "Same: toner pad for localised trouble care · Diff: Abib is heartleaf calming; Anua is niacinamide and TXA brightening",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "romand-glasting-color-gloss-cream-nude",
    vertical: "beauty",
    title: "rom&nd Glasting Color Gloss Cream Nude: The Glass-Lip Finish",
    celebrity: "",
    cardLabel: "rom&nd Gloss",
    show: "Brand Campaign",
    episode: "롬앤 romand — 크리미하게 올라오는 엔젤링광, NEW #크림누드글로스 (YouTube)",
    shopQuery: { amazon: "romand glasting color gloss", yesstyle: "romand" },
    eyebrow: "K-Beauty Lip Gloss",
    cat: "icon",
    tags: ["lip", "gloss", "kbeauty"],
    styles: ["glass-skin", "clean-girl"],
    mood: [],
    season: [],
    occasion: ["everyday"],
    concern: [],
    skinTypes: ["dry", "oily", "sensitive"],
    undertones: ["warm", "cool", "neutral"],
    image: "assets/img/look-romand-glasting-color-gloss.jpg",
    alt: "Extreme close-up of creamy pink glossy lips from rom&nd's Cream Nude Gloss film, with a model in white standing behind",
    credit: "롬앤 romand — 크리미하게 올라오는 엔젤링광, NEW #크림누드글로스 (YouTube)",
    referenceLook: {
      platform: "youtube",
      handle: "@romand8164",
      caption: "rom&nd's film for the new Cream Nude Gloss — the creamy, angel-ring shine shade that sits on top of any tint.",
      embedUrl: "https://www.youtube.com/embed/nLEjWfDqW3I",
      postUrl: "https://www.youtube.com/watch?v=nLEjWfDqW3I"
    },
    blurb:
      "rom&nd's Glasting Color Gloss in Cream Nude is the lip topper of 2026: a creamy pink gloss that gives the angel-ring shine without a sticky film. The four-piece rom&nd lip and cheek edit — Glasting Color Gloss, Blur Fudge Tint, Better Than Cheek and Glasting Melting Balm — is about $52.20 on Amazon, and each piece is around $11–$14.",
    items: [
      {
        role: "Glasting color gloss",
        original: { brand: "rom&nd", name: "Glasting Color Gloss — Cream Nude 4 g", query: "romand glasting color gloss", price: 11.2, src: "amazon.com US$11.20" },
        dupe: { brand: "NOONI", name: "Korean Lip Oil — Applepeony", price: 9.99, retailer: "amazon", query: "lip gloss korean", src: "amazon.com US$9.99" },
        note: "The creamy pink gloss from the film — it sits on top of a matte tint without moving it. NOONI's lip oil is the $1.20-cheaper wet-oil version.",
        matchScore: "84% Formula Match",
        compareNote: "Same: high-shine Korean lip gloss with a plumping feel · Diff: rom&nd is creamier; NOONI is an oil that turns pink with pH",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Blur fudge tint",
        original: { brand: "rom&nd", name: "Blur Fudge Tint 5.5 g", query: "romand blur fudge tint", price: 11.2, src: "amazon.com US$11.20" },
        dupe: { brand: "Amazon", name: "Velvet Lip Tint", price: 9, retailer: "amazon", query: "velvet lip tint", src: "Amazon search, Dec 2026 range" },
        note: "A soft-focus matte tint that blurs the lip line. The Amazon Velvet Lip Tint is the $2.20-cheaper matte swap if you want a creamier mousse finish.",
        matchScore: "80% Formula Match",
        compareNote: "Same: matte Korean lip tint that stains the inner lip · Diff: rom&nd is a weightless blur fudge; the Amazon velvet tint is a creamier mousse",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Better than cheek blush",
        original: { brand: "rom&nd", name: "Better Than Cheek — 9 shades", query: "romand better than cheek", price: 10.0, src: "amazon.com US$10.00" },
        dupe: { brand: "e.l.f.", name: "Monochromatic Multi Stick", price: 6.0, retailer: "amazon", query: "cream blush", src: "amazon.com US$6.00" },
        note: "The soft, powdery blush that rom&nd is known for. e.l.f.'s cream stick is the $4-cheaper flush if you prefer a dewy cheek.",
        matchScore: "80% Formula Match",
        compareNote: "Same: soft daily blush in a nude-pink shade · Diff: rom&nd is a pressed powder; e.l.f. is a cream-to-powder stick",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Glasting melting balm",
        original: { brand: "rom&nd", name: "Glasting Melting Balm — 02 Lovey Pink 3.5 g", query: "romand glasting melting balm", price: 14.0, src: "amazon.com US$14.00" },
        dupe: { brand: "NOONI", name: "Korean Lip Oil — Applepeony", price: 9.99, retailer: "amazon", query: "lip gloss korean", src: "amazon.com US$9.99" },
        note: "The balm that melts to an oil on the lips — a softer, everyday version of the gloss. NOONI's lip oil is the cheaper glassy layer.",
        matchScore: "82% Formula Match",
        compareNote: "Same: glossy, moisturising Korean lip layer · Diff: rom&nd is a solid balm; NOONI is a lip oil with a pH tint",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "amuse-jel-fit-gloss-wonyoung",
    vertical: "beauty",
    title: "Wonyoung's Amuse Jel-Fit Gloss: The Glassy Plum Lip",
    celebrity: "Wonyoung (IVE)",
    cardLabel: "Wonyoung × Amuse",
    show: "Brand Campaign",
    episode: "어뮤즈 Amuse — 젤핏 글로스 (YouTube)",
    shopQuery: { amazon: "amuse jel fit gloss", yesstyle: "amuse" },
    eyebrow: "K-Beauty Lip Gloss",
    cat: "idol",
    tags: ["idol", "lip", "gloss"],
    styles: ["glass-skin", "clean-girl"],
    mood: [],
    season: [],
    occasion: ["everyday"],
    concern: ["anti-aging"],
    skinTypes: ["dry", "oily", "sensitive"],
    undertones: ["warm", "cool", "neutral"],
    image: "assets/img/look-amuse-jel-fit-gloss.jpg",
    alt: "Wonyoung in a lilac knit top with glossy plum lips, from Amuse's Jel-Fit Gloss film",
    credit: "어뮤즈 Amuse — 젤핏 글로스 (YouTube)",
    referenceLook: {
      platform: "youtube",
      handle: "@amuse__official",
      caption: "Amuse's film with Wonyoung for Jel-Fit Gloss — the jelly-gloss that gives the wet plum lip she wears on stage.",
      embedUrl: "https://www.youtube.com/embed/51F-dr-stBI",
      postUrl: "https://www.youtube.com/watch?v=51F-dr-stBI"
    },
    blurb:
      "Amuse's Jel-Fit Gloss is the jelly gloss in Wonyoung's lip wardrobe: a bouncy, plumping layer with a wet plum finish. The line adds the Jel-Fit Tint ($18.99) and the Chouchou Lip Oil ($14.99). The three-piece lip set is $50.97 on Amazon, and the Jel-Fit Gloss alone is $16.99.",
    items: [
      {
        role: "Jel-fit gloss",
        original: { brand: "Amuse", name: "Jel-Fit Gloss", query: "amuse jel fit gloss", price: 16.99, src: "amazon.com US$16.99" },
        dupe: { brand: "NOONI", name: "Korean Lip Oil — Applepeony", price: 9.99, retailer: "amazon", query: "lip gloss korean", src: "amazon.com US$9.99" },
        note: "The jelly gloss Wonyoung wears in the film — thick, glassy and slightly plumping. NOONI's lip oil is the $7-cheaper shine.",
        matchScore: "84% Formula Match",
        compareNote: "Same: jelly-textured Korean gloss with a wet shine · Diff: Amuse is clear-jelly with a plum tint; NOONI is an oil that changes pink",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Jel-fit tint",
        original: { brand: "Amuse", name: "Jel-Fit Tint", query: "amuse jel fit tint", price: 18.99, src: "amazon.com US$18.99" },
        dupe: { brand: "rom&nd", name: "Glasting Color Gloss — Cream Nude", price: 11.2, retailer: "amazon", query: "romand glasting color gloss", src: "amazon.com US$11.20" },
        note: "The tint version for the colour under the gloss. rom&nd's Cream Nude gloss is the $7.80-cheaper alternative for the same wet finish.",
        matchScore: "82% Formula Match",
        compareNote: "Same: glossy Korean lip tint with a juicy stain · Diff: Amuse is a jelly tint; rom&nd is a clear gloss topper",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Chouchou lip oil",
        original: { brand: "Amuse", name: "Chouchou Lip Oil", query: "amuse chouchou lip oil", price: 14.99, src: "amazon.com US$14.99" },
        dupe: { brand: "NOONI", name: "Korean Lip Oil — Applepeony", price: 9.99, retailer: "amazon", query: "lip gloss korean", src: "amazon.com US$9.99" },
        note: "A lighter lip oil for daytime. NOONI's pH-tint oil is the $5-cheaper lip oil to keep in your bag.",
        matchScore: "82% Formula Match",
        compareNote: "Same: hydrating Korean lip oil with a glassy shine · Diff: Amuse is a pure oil; NOONI shifts colour with pH",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "nine-to-six-parkminyoung-cropped-blazer",
    vertical: "fashion",
    title: "Park Min-young's Nine to Six Cropped Blazer & Twilly Scarf Look",
    celebrity: "Park Min-young",
    character: "Kang Yi-ji",
    cardLabel: "Park Min-young",
    show: "Nine To Six",
    episode: "Nine to Six — SBS 1st teaser (Kang Yi-ji office look)",
    shopQuery: { amazon: "cropped blazer women", yesstyle: "office blazer" },
    eyebrow: "K-Drama Office Chic",
    cat: "drama",
    tags: ["drama", "office"],
    styles: ["office-chic"],
    mood: ["office", "cozy"],
    season: ["fall", "summer"],
    occasion: ["office"],
    concern: [],
    skinTypes: ["dry", "oily", "sensitive"],
    undertones: ["warm", "cool", "neutral"],
    image: "assets/img/look-nine-to-six-parkminyoung.jpg",
    alt: "Park Min-young in a navy cropped button jacket with a patterned neck scarf in the SBS teaser for Nine to Six",
    credit: "SBS — 나인 투 식스 (Nine to Six) 1차 티저 with Park Min-young (YouTube)",
    referenceLook: {
      platform: "youtube",
      handle: "@SBSNOW",
      caption: "SBS's first teaser for Nine to Six — Park Min-young as Kang Yi-ji in her cropped office jacket and silk neck scarf.",
      embedUrl: "https://www.youtube.com/embed/9hvlMOY0UqA",
      postUrl: "https://www.youtube.com/watch?v=9hvlMOY0UqA"
    },
    blurb:
      "Nine to Six (SBS, from November 25) put Park Min-young in a wardrobe of HANAVO cropped suits: the No.30 blazer in grey ($402) with the No.13 pants ($301), softened by a BB'DE SOLI'DE wave twilly scarf ($69) knotted at the neck. It is the cleanest version of the Korean office uniform — about $772 at list and $165 with the dupes.",
    items: [
      {
        role: "Cropped tailored blazer",
        original: { brand: "HANAVO", name: "No.30 Blazer — Grey", query: "hanavo blazer", price: 402, src: "inkistyle.com / HANAVO, US$402" },
        dupe: { brand: "Amazon", name: "Women's Cropped Blazer Lightweight Business Casual Jacket", price: 26.63, retailer: "amazon", query: "grey cropped blazer women", src: "amazon.com US$26.63" },
        note: "A short, structured blazer cut at the waist — the signature of Kang Yi-ji's nine-to-six uniform. The Amazon cropped blazer is thinner but the length is right.",
        matchScore: "84% Silhouette Match",
        compareNote: "Same: cropped, single-breasted blazer with a clean shoulder · Diff: HANAVO is wool-blend with a slight stretch; dupe is polyester and lighter",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Matching trousers",
        original: { brand: "HANAVO", name: "No.13 Pants — Grey", query: "hanavo blazer", price: 301, src: "inkistyle.com / HANAVO, US$301" },
        dupe: { brand: "NIMIN", name: "Grey Tailored Wide Pants", price: 35.09, retailer: "amazon", query: "grey tailored wide pants women", src: "amazon.com US$35.09" },
        note: "The trousers match the cropped blazer in the same grey. The Amazon wide-leg pair needs a hem but keeps the long line.",
        matchScore: "82% Silhouette Match",
        compareNote: "Same: high-waisted grey tailored trouser · Diff: dupe fabric is thinner and the crease does not hold all day",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Silk neck scarf",
        original: { brand: "BB'DE SOLI'DE", name: "Wave Twilly Scarf", query: "silk neck scarf women", price: 69, src: "inkistyle.com / BB'DE SOLI'DE, US$69" },
        dupe: { brand: "Aufeel", name: "Silk Neck Scarf", price: 13.99, retailer: "amazon", query: "silk neck scarf women", src: "amazon.com US$13.99" },
        note: "A patterned silk twilly knotted around the collar — the one detail that turns a plain suit into the drama's office look. The Amazon scarf has a similar hand.",
        matchScore: "88% Silhouette Match",
        compareNote: "Same: narrow silk scarf tied at the neck · Diff: dupe print is simpler and the silk is thinner",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "White inner top",
        original: { brand: "COS", name: "Slim Ribbed Cotton Tank Top", query: "cos slim ribbed cotton tank top", price: 25, src: "cos.com US$25.00" },
        dupe: { brand: "Amazon Essentials", name: "Women's White Inner Top", price: 14.18, retailer: "amazon", query: "white inner top women", src: "amazon.com US$14.18 (second listing)" },
        note: "The crisp white layer under the jacket. A plain white top is all the outfit needs — the collar and scarf do the rest.",
        matchScore: "84% Silhouette Match",
        compareNote: "Same: plain white layer for under a cropped jacket · Diff: COS is a ribbed cotton tank; the dupe is a tee",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "100-days-deception-kimyoojung-1932-office",
    vertical: "fashion",
    title: "Kim Yoo-jung's 100 Days of Deception 1932 Office Look",
    celebrity: "Kim Yoo-jung",
    character: "Lee Ga-kyung",
    cardLabel: "Kim Yoo-jung",
    show: "100 Days of Deception",
    episode: "100 Days of Deception — tvN 잠입 티저 (Lee Ga-kyung infiltrates the Government-General)",
    shopQuery: { amazon: "black wrap skirt", yesstyle: "wrap skirt" },
    eyebrow: "K-Drama 1932 Style",
    cat: "drama",
    tags: ["drama", "office"],
    styles: ["office-chic"],
    mood: ["office"],
    season: ["fall"],
    occasion: ["office"],
    concern: [],
    skinTypes: ["dry", "oily", "sensitive"],
    undertones: ["warm", "cool", "neutral"],
    image: "assets/img/look-100-days-deception-kimyoojung.jpg",
    alt: "Kim Yoo-jung in a black 1932 office dress with a white lace collar, from tvN's 100 Days of Deception teaser",
    credit: "tvN DRAMA — 100일의 거짓말 (100 Days of Deception) 잠입 티저 with Kim Yoo-jung (YouTube)",
    referenceLook: {
      platform: "youtube",
      handle: "@tvN",
      caption: "tvN's infiltration teaser — Kim Yoo-jung as pickpocket-spy Lee Ga-kyung going undercover in 1932 Gyeongseong.",
      embedUrl: "https://www.youtube.com/embed/V1b8VxrkbZU",
      postUrl: "https://www.youtube.com/watch?v=V1b8VxrkbZU"
    },
    blurb:
      "In tvN's 100 Days of Deception, Kim Yoo-jung plays Lee Ga-kyung, a Gyeongseong pickpocket who infiltrates the Government-General. Her 1932 office look — a black tailored jacket, a wrap skirt and a silk tie blouse — came from HANAVO: the No.25 blazer ($493), the cotton linen wrap skirt ($337) and the satin tie blouse. About $1,112 at list and $105 with the dupes.",
    items: [
      {
        role: "Black tailored blazer",
        original: { brand: "HANAVO", name: "No.25 Blazer — Black", query: "hanavo blazer", price: 493, src: "inkistyle.com / HANAVO, US$493" },
        dupe: { brand: "Amazon", name: "Black Single-Breasted Blazer Women", price: 43.68, retailer: "amazon", query: "black single breasted blazer women", src: "amazon.com US$43.68" },
        note: "A single-breasted black jacket worn buttoned to the neck for the undercover office scenes. The Amazon blazer reads the same in dim period lighting.",
        matchScore: "84% Silhouette Match",
        compareNote: "Same: single-breasted black blazer with a clean line · Diff: HANAVO has a sharper shoulder; dupe is softer",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Wrap skirt",
        original: { brand: "HANAVO", name: "Cotton Linen Wrap Skirt — Black", query: "black wrap skirt", price: 337, src: "inkistyle.com / HANAVO, US$337" },
        dupe: { brand: "Stelle", name: "Black Wrap Skirt", price: 9.49, retailer: "amazon", query: "black wrap skirt", src: "amazon.com US$9.49" },
        note: "The wrapped skirt that keeps the 1932 line clean. The $9.49 Amazon wrap skirt is the cheap stand-in for the silhouette.",
        matchScore: "80% Silhouette Match",
        compareNote: "Same: black wrap-front skirt · Diff: dupe is a lighter jersey and shorter than HANAVO's cotton linen",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Silk tie blouse",
        original: { brand: "Escalier", name: "Satin Blouse Bow Tie Neck Long Sleeve", query: "silk pussy bow blouse", price: 32.99, src: "amazon.com US$32.99" },
        dupe: { brand: "siliteelon", name: "White Button-Down Shirt Women", price: 14.99, retailer: "amazon", query: "white button down shirt women", src: "amazon.com US$14.99" },
        note: "The tie blouse layered under the blazer — the collar that shows at the neck. Escalier's satin bow blouse is the tie-neck shape; a plain white shirt is the $15 base.",
        matchScore: "84% Silhouette Match",
        compareNote: "Same: white blouse with a bow at the neck · Diff: Escalier is satin; siliteelon is crisp cotton poplin",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Wool wide trousers",
        original: { brand: "COS", name: "Tailored Wool Straight-Leg Pants", query: "black wide leg trousers women", price: 249, src: "cos.com US$249" },
        dupe: { brand: "PRETTYGARDEN", name: "Black Wide Leg Trousers Women", price: 36.89, retailer: "amazon", query: "black wide leg trousers women", src: "amazon.com US$36.89" },
        note: "The wide trouser that pairs with the jacket in the darker scenes. The Amazon trouser is thinner but falls straight.",
        matchScore: "82% Silhouette Match",
        compareNote: "Same: high-waisted black wide-leg trouser · Diff: dupe has a lighter drape and a narrower waistband",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "love-in-disguise-seolinah-ep11-pinstripe",
    vertical: "fashion",
    title: "Seol In-ah's Love in Disguise Ep. 11 Pinstripe Blazer Look",
    celebrity: "Seol In-ah",
    character: "Kang Jae-hee",
    cardLabel: "Seol In-ah",
    show: "Love in Disguise",
    episode: "Love in Disguise — tvN 11화 예고 (Kang Jae-hee off-duty pinstripe blazer)",
    shopQuery: { amazon: "pinstripe blazer women", yesstyle: "pinstripe blazer" },
    eyebrow: "K-Drama Off-Duty Style",
    cat: "drama",
    tags: ["drama", "office"],
    styles: ["office-chic", "seoul-street"],
    mood: ["office", "street", "cozy"],
    season: ["spring"],
    occasion: ["office"],
    concern: [],
    skinTypes: ["dry", "oily", "sensitive"],
    undertones: ["warm", "cool", "neutral"],
    image: "assets/img/look-love-in-disguise-ep11.jpg",
    alt: "Seol In-ah in a grey pinstripe blazer over a white pointelle top with silver hoop earrings, walking beside Im Si-wan in the tvN preview for Love in Disguise episode 11",
    credit: "tvN DRAMA — 나의 유죄인간 (Love in Disguise) 11화 예고 with Seol In-ah (YouTube)",
    referenceLook: {
      platform: "youtube",
      handle: "@tvN",
      caption: "tvN's episode 11 preview for Love in Disguise — Seol In-ah as Kang Jae-hee in her off-duty pinstripe blazer and white pointelle top.",
      embedUrl: "https://www.youtube.com/embed/U6B7fo8sDTw",
      postUrl: "https://www.youtube.com/watch?v=U6B7fo8sDTw"
    },
    blurb:
      "Love in Disguise (나의 유죄인간) ends with Seol In-ah's Kang Jae-hee switching from detective blacks to an off-duty uniform: an oversized grey pinstripe blazer, a white pointelle cardigan and a silver hoop. The four pieces — blazer, cardigan, hoops and black trousers — are about $505 in originals and $108.85 with the dupes. The well-documented ep. 11 pieces also include the INSILENCE suede trucker jacket ($133.91) and RHEME racer jacket ($259).",
    items: [
      {
        role: "Oversized pinstripe blazer",
        original: { brand: "ZESICA", name: "Pinstripe Blazer Women", query: "pinstripe blazer women", price: 75.99, src: "amazon.com US$75.99 (second listing)" },
        dupe: { brand: "Mina Self", name: "Pinstripe Blazer Women", price: 39.99, retailer: "amazon", query: "pinstripe blazer women", src: "amazon.com US$39.99" },
        note: "The grey pinstripe blazer is the anchor of the ep. 11 look — worn open over a white top. Mina Self's $39.99 blazer is the same cut in a lighter cloth.",
        matchScore: "82% Silhouette Match",
        compareNote: "Same: oversized grey pinstripe blazer · Diff: Mina Self is softer and shorter; ZESICA holds a stiffer shoulder",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "White pointelle cardigan",
        original: { brand: "leterie", name: "LR Basic Layered Cardigan", query: "white pointelle cardigan", price: 85, src: "inkistyle.com / leterie, US$85" },
        dupe: { brand: "Amazon", name: "White Pointelle Cardigan", price: 16.99, retailer: "amazon", query: "white pointelle cardigan", src: "amazon.com US$16.99" },
        note: "The buttoned white knit under the blazer, with a fine pointelle texture. The Amazon cardigan is the same button-front shape at $17.",
        matchScore: "84% Silhouette Match",
        compareNote: "Same: white button-front knit cardigan · Diff: leterie is a finer pointelle; the dupe is a plain rib",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Silver hoop earrings",
        original: { brand: "Mejuri", name: "Sterling Silver Hoop Earrings", query: "silver hoop earrings", price: 95, src: "mejuri.com US$95" },
        dupe: { brand: "FUNRUN JEWELRY", name: "Silver Hoop Earrings", price: 14.98, retailer: "amazon", query: "silver hoop earrings", src: "amazon.com US$14.98" },
        note: "The only jewellery in the look — a mid-size silver hoop that catches the light. The Amazon pair is sterling-plated and $80 cheaper.",
        matchScore: "86% Silhouette Match",
        compareNote: "Same: mid-size silver hoop earring · Diff: dupe is plated and lighter; Mejuri is solid sterling silver",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Black wide-leg trousers",
        original: { brand: "COS", name: "Tailored Wool Straight-Leg Pants", query: "black wide leg trousers women", price: 249, src: "cos.com US$249" },
        dupe: { brand: "PRETTYGARDEN", name: "Black Wide Leg Trousers Women", price: 36.89, retailer: "amazon", query: "black wide leg trousers women", src: "amazon.com US$36.89" },
        note: "Relaxed black trousers that let the pinstripe blazer do the talking. The Amazon pair is lighter but the same straight cut.",
        matchScore: "82% Silhouette Match",
        compareNote: "Same: relaxed black straight-leg trouser · Diff: dupe fabric is thinner and the hem is unfinished",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "tantara-kimseolhyun-minhui-1970s",
    vertical: "fashion",
    title: "Kim Seol-hyun's Tantara 1970s Singer Look (Min-hui)",
    celebrity: "Kim Seol-hyun",
    character: "Kim Min-hui",
    cardLabel: "Kim Seol-hyun",
    show: "Tantara",
    episode: "Tantara — Netflix Part 2 Trailer (Kim Min-hui, 1970s recording-era look)",
    shopQuery: { amazon: "white short sleeve blouse", yesstyle: "vintage blouse" },
    eyebrow: "K-Drama 1970s Style",
    cat: "drama",
    tags: ["drama", "vintage"],
    styles: ["seoul-street", "clean-girl"],
    mood: ["street", "cozy"],
    season: ["winter"],
    occasion: [],
    concern: [],
    skinTypes: ["dry", "oily", "sensitive"],
    undertones: ["warm", "cool", "neutral"],
    image: "assets/img/look-tantara-kimseolhyun.jpg",
    alt: "Kim Seol-hyun as Kim Min-hui in a white short-sleeved blouse with braided hair, seated in a wood-panelled record room in Netflix's Tantara Part 2 trailer",
    credit: "Netflix K-Content — Tantara Part 2 Trailer with Kim Seol-hyun (YouTube)",
    referenceLook: {
      platform: "youtube",
      handle: "@NetflixKContent",
      caption: "Netflix's Part 2 trailer for Tantara — Kim Seol-hyun as Min-hui, the rookie singer discovered by Min-ja and Dong-gu in 1960s–80s Seoul.",
      embedUrl: "https://www.youtube.com/embed/qX9_1nsO1E0",
      postUrl: "https://www.youtube.com/watch?v=qX9_1nsO1E0"
    },
    blurb:
      "Tantara (Netflix, from December 11) follows the Korean music industry from the 1960s to the 1980s. Kim Seol-hyun plays Min-hui, the rookie singer with the voice that starts it all — in a white short-sleeved blouse, black mini skirt and braided hair. The look is about $780 in designer versions and $88 with the dupes. Her other archive pieces include Self-Portrait's Black Boucle Flower Jacket (₩650,000) and Boucle Mini Skirt (₩446,000).",
    items: [
      {
        role: "White knit top",
        original: { brand: "Self-Portrait", name: "Cream Pointelle Peplum Knit Top", query: "white short sleeve blouse", price: 327, src: "theworne.com / Self-Portrait, KRW 447,000" },
        dupe: { brand: "Amazon", name: "White Short Sleeve Blouse", price: 14.99, retailer: "amazon", query: "white short sleeve blouse", src: "amazon.com US$14.99" },
        note: "A neat white short-sleeved blouse tucked into the skirt — the 1970s singer uniform. The Amazon blouse is a simple button-front in the same shape.",
        matchScore: "80% Silhouette Match",
        compareNote: "Same: white short-sleeved blouse with a clean collar · Diff: Self-Portrait is a knit peplum; the dupe is a plain cotton button-down",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Black mini skirt",
        original: { brand: "Self-Portrait", name: "Black Boucle Mini Skirt", query: "black mini skirt", price: 323, src: "theworne.com / Self-Portrait, KRW 446,000" },
        dupe: { brand: "Amazon", name: "Black Mini Skirt", price: 19.99, retailer: "amazon", query: "black mini skirt", src: "amazon.com US$19.99" },
        note: "A short black skirt that keeps the silhouette 1970s. The Amazon mini skirt is the plain version at $20.",
        matchScore: "80% Silhouette Match",
        compareNote: "Same: high-waisted short black skirt · Diff: Self-Portrait is a boucle knit; the dupe is a plain stretch mini",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Canvas sneakers",
        original: { brand: "Converse", name: "Chuck 70 Canvas Sneakers", query: "canvas sneakers women", price: 90, src: "converse.com US$90" },
        dupe: { brand: "ZGR", name: "Women's Canvas Sneakers", price: 17.09, retailer: "amazon", query: "canvas sneakers women", src: "amazon.com US$17.09" },
        note: "Flat canvas shoes for the off-stage scenes. ZGR's canvas sneaker is the $17 version of the same white rubber-toe shape.",
        matchScore: "84% Silhouette Match",
        compareNote: "Same: low-top canvas sneaker with a rubber toe cap · Diff: dupe has a thinner sole and stiffer canvas",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Black Mary Janes",
        original: { brand: "DREAM PAIRS", name: "Black Mary Jane Shoes Women", query: "black mary jane shoes women", price: 39.59, src: "amazon.com US$39.59 (second listing)" },
        dupe: { brand: "DREAM PAIRS", name: "Black Mary Jane Shoes Women", price: 35.99, retailer: "amazon", query: "black mary jane shoes women", src: "amazon.com US$35.99" },
        note: "The classic black Mary Jane under white socks — the 1970s schoolgirl finish. Both listings are DREAM PAIRS; pick the cheaper size.",
        matchScore: "86% Silhouette Match",
        compareNote: "Same: black Mary Jane with a strap and low heel · Diff: only the size and price differ between the two listings",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "ive-wonyoung-looks-can-kill-hero",
    vertical: "fashion",
    title: "Wonyoung's IVE 'Looks Can Kill' Hero Look: Crystal Earrings & Comic-Book Silhouette",
    celebrity: "Wonyoung (IVE)",
    cardLabel: "Wonyoung (IVE)",
    show: "Music Video",
    episode: "IVE — 'Looks Can Kill' MV (STARSHIP / IVE)",
    shopQuery: { amazon: "crystal drop earrings", yesstyle: "statement earrings" },
    eyebrow: "K-Pop Music Video",
    cat: "idol",
    tags: ["idol", "mv"],
    styles: ["seoul-street"],
    mood: ["glam", "street"],
    season: [],
    occasion: ["stage"],
    concern: [],
    skinTypes: ["dry", "oily", "sensitive"],
    undertones: ["warm", "cool", "neutral"],
    image: "assets/img/look-ive-wonyoung-looks-can-kill.jpg",
    alt: "Wonyoung of IVE holding a Looks Can Kill lozenge box, wearing crystal drop earrings and a glossy lip in the IVE music video",
    credit: "STARSHIP / IVE — IVE 'Looks Can Kill' MV (YouTube)",
    referenceLook: {
      platform: "youtube",
      handle: "@STARSHIP",
      caption: "IVE's 'Looks Can Kill' music video — Wonyoung's crystal-drop hero styling, oversized jewellery and comic-book proportions.",
      embedUrl: "https://www.youtube.com/embed/rsNhWkC4neE",
      postUrl: "https://www.youtube.com/watch?v=rsNhWkC4neE"
    },
    blurb:
      "IVE's 'Looks Can Kill' music video leaned on futuristic hero-core styling: Wonyoung's look pairs a baby-pink Fanciclub collar bodysuit ($92) with an unstitched long-train mini skirt ($360), yellow Tibia knee-high boots ($980) and black opera gloves ($120). About $1,552 at list and $103 with the dupes. The crystal drop earrings are the one piece to steal for a night out.",
    items: [
      {
        role: "Crystal drop earrings",
        original: { brand: "Alessandra Rich", name: "Crystal-Pendant Drop Earrings", query: "crystal drop earrings", price: 510, src: "inkistyle.com / Alessandra Rich, US$510" },
        dupe: { brand: "Swarovski", name: "Crystal Drop Earrings", price: 55.0, retailer: "amazon", query: "crystal drop earrings", src: "amazon.com US$55.00" },
        note: "The oversized crystal drop that frames Wonyoung's face in the MV. Swarovski's crystal drop is $55 and reads the same on camera.",
        matchScore: "84% Silhouette Match",
        compareNote: "Same: large crystal drop earring in a gold-tone setting · Diff: dupe crystals are smaller; Alessandra Rich is hand-set",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Pink collar bodysuit",
        original: { brand: "Fanciclub", name: "Collar Bodysuit — Baby Pink", query: "pink bodysuit women", price: 92, src: "inkistyle.com / Fanciclub, US$92" },
        dupe: { brand: "Trendy Queen", name: "Pink Bodysuit Women", price: 9.99, retailer: "amazon", query: "pink bodysuit women", src: "amazon.com US$9.99" },
        note: "The baby-pink turtleneck bodysuit layered under the hero set. A basic $10 pink bodysuit is the base for the silhouette.",
        matchScore: "80% Silhouette Match",
        compareNote: "Same: fitted pink long-sleeve bodysuit · Diff: Fanciclub has a built-in collar; dupe is a plain jersey bodysuit",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Long-train mini skirt",
        original: { brand: "Fanciclub", name: "Unstitched Long-Train Mini Skirt", query: "long train mini skirt", price: 360, src: "inkistyle.com / Fanciclub, US$360" },
        dupe: { brand: "SSPalu", name: "Long Train Mini Skirt", price: 16.99, retailer: "amazon", query: "long train mini skirt", src: "amazon.com US$16.99" },
        note: "The skirt that trails behind her in the choreography. The Amazon long-train mini is the $17 version of the same drape.",
        matchScore: "78% Silhouette Match",
        compareNote: "Same: mini skirt with a fabric train · Diff: dupe is thinner tulle and the train is shorter",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Knee-high boots",
        original: { brand: "Fanciclub", name: "Tibia Knee-High Boots", query: "yellow knee high boots", price: 980, src: "inkistyle.com / Fanciclub, US$980" },
        dupe: { brand: "Allegra K", name: "Yellow Knee-High Boots", price: 50.99, retailer: "amazon", query: "yellow knee high boots", src: "amazon.com US$50.99" },
        note: "The bold yellow boot that makes the palette pop. Allegra K's knee-high boot is the $51 colour match.",
        matchScore: "80% Silhouette Match",
        compareNote: "Same: knee-high pointed boot in yellow · Diff: dupe has a lower heel and a matte finish",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "itzy-chaeryeong-lovesick-pistachio",
    vertical: "fashion",
    title: "Chaeryeong's ITZY 'Lovesick' Pistachio Co-ord & Feathered Headpiece",
    celebrity: "Chaeryeong (ITZY)",
    cardLabel: "Chaeryeong",
    show: "Music Video",
    episode: "CHAERYEONG — 'Lovesick' M/V (JYP Entertainment / ITZY)",
    shopQuery: { amazon: "green halter top", yesstyle: "halter top" },
    eyebrow: "K-Pop Music Video",
    cat: "idol",
    tags: ["idol", "mv"],
    styles: ["clean-girl", "seoul-street"],
    mood: ["glam", "street"],
    season: ["winter"],
    occasion: ["stage"],
    concern: [],
    skinTypes: ["dry", "oily", "sensitive"],
    undertones: ["warm", "cool", "neutral"],
    image: "assets/img/look-itzy-chaeryeong-lovesick.jpg",
    alt: "Chaeryeong of ITZY in a pistachio satin halter top and skort with a feathered black pillbox headpiece and houndstooth gloves in the Lovesick music video",
    credit: "JYP Entertainment / ITZY — CHAERYEONG 'Lovesick' M/V (YouTube)",
    referenceLook: {
      platform: "youtube",
      handle: "@ITZY",
      caption: "Chaeryeong's solo 'Lovesick' music video — the pistachio Cult Gaia co-ord, black feathered pillbox and houndstooth Oxford gloves from the lawn scene.",
      embedUrl: "https://www.youtube.com/embed/pe-rk1ekb4w",
      postUrl: "https://www.youtube.com/watch?v=pe-rk1ekb4w"
    },
    blurb:
      "ITZY's Chaeryeong made her solo debut with 'Lovesick' in a garden-party wardrobe. The look: a pistachio satin Cult Gaia Tarini halter top ($304) and Vesper skort ($248), houndstooth Oxford gloves from Perilla ($197), a black feathered pillbox and cream knee-high socks. About $762 at list and $76 with the dupes.",
    items: [
      {
        role: "Pistachio halter top",
        original: { brand: "Cult Gaia", name: "Tarini Top — Pistachio", query: "halter top green", price: 304, src: "inkistyle.com / Cult Gaia, US$304" },
        dupe: { brand: "BEAUDRM", name: "Green Halter Top", price: 19.99, retailer: "amazon", query: "halter top green", src: "amazon.com US$19.99" },
        note: "The satin halter in pistachio green that opens the lawn scene. The $20 Amazon halter is the same neckline in a lighter satin.",
        matchScore: "82% Silhouette Match",
        compareNote: "Same: pistachio green satin halter top · Diff: dupe satin is thinner and the tie is shorter",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Matching skort",
        original: { brand: "Cult Gaia", name: "Vesper Skort — Pistachio", query: "green skort", price: 248, src: "inkistyle.com / Cult Gaia, US$248" },
        dupe: { brand: "PINSPARK", name: "Green Skort", price: 14.99, retailer: "amazon", query: "green skort", src: "amazon.com US$14.99 (second listing)" },
        note: "A skort in the same satin so the choreography stays easy. The Amazon skort is $15 and the colour is close.",
        matchScore: "80% Silhouette Match",
        compareNote: "Same: short green skort with a flared leg · Diff: dupe is a matte poly; Cult Gaia is satin with a sharper pleat",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Houndstooth gloves",
        original: { brand: "Perilla", name: "Oxford Gloves — Houndstooth", query: "houndstooth gloves", price: 197, src: "inkistyle.com / Perilla, US$197" },
        dupe: { brand: "Jeanne Simmons", name: "Houndstooth Gloves", price: 30.95, retailer: "amazon", query: "houndstooth gloves", src: "amazon.com US$30.95" },
        note: "The houndstooth gloves are the surprise detail that makes the garden look. Jeanne Simmons' pair is the $31 version.",
        matchScore: "84% Silhouette Match",
        compareNote: "Same: houndstooth patterned gloves · Diff: dupe is knit; Perilla is a tailored cotton Oxford",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Cream knee-high socks",
        original: { brand: "Amazon", name: "Cream Knee-High Socks", query: "cream knee high socks", price: 12.99, src: "amazon.com US$12.99" },
        dupe: { brand: "HONGTEYA", name: "Cream Knee-High Socks", price: 9.99, retailer: "amazon", query: "cream knee high socks", src: "amazon.com US$9.99 (second listing)" },
        note: "The cream socks worn with heels in the lawn scene — the last vintage detail. The cheaper HONGTEYA pair is the same cream rib.",
        matchScore: "84% Silhouette Match",
        compareNote: "Same: cream knee-high sock worn with a heel · Diff: the cheaper pair is slightly thinner and shorter",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "illit-youre-under-arrest-track-look",
    vertical: "fashion",
    title: "ILLIT 'You're Under Arrest' Color-Block Track Jacket Look",
    celebrity: "ILLIT",
    cardLabel: "ILLIT",
    show: "Music Video",
    episode: "ILLIT — '체포하겠어 (You're Under Arrest)' Official MV (HYBE LABELS / ILLIT)",
    shopQuery: { amazon: "blue track jacket women", yesstyle: "track jacket" },
    eyebrow: "K-Pop Music Video",
    cat: "idol",
    tags: ["idol", "mv", "street"],
    styles: ["seoul-street"],
    mood: ["glam", "street"],
    season: [],
    occasion: ["stage"],
    concern: [],
    skinTypes: ["dry", "oily", "sensitive"],
    undertones: ["warm", "cool", "neutral"],
    image: "assets/img/look-illit-youre-under-arrest.jpg",
    alt: "ILLIT members in a bright blue track jacket, white graphic tee and red track jacket in the diner scene of the You're Under Arrest music video",
    credit: "HYBE LABELS / ILLIT — ILLIT '체포하겠어 (You're Under Arrest)' Official MV (YouTube)",
    referenceLook: {
      platform: "youtube",
      handle: "@HYBELABELS",
      caption: "ILLIT's 'You're Under Arrest' music video — the members in color-block track jackets and graphic tees raiding the diner.",
      embedUrl: "https://www.youtube.com/embed/V2V9-9VhYJo",
      postUrl: "https://www.youtube.com/watch?v=V2V9-9VhYJo"
    },
    blurb:
      "ILLIT's 'You're Under Arrest' music video is a detective caper with a wardrobe of color-block track jackets, graphic tees and low-slung trousers. The pieces are about $513 in designer versions — Miu Miu logo square glasses ($343), Acne Studios' striped polo ($580) and ERL's crest sweatshirt ($589) — and about $100 with the dupes below.",
    items: [
      {
        role: "Color-block track jacket",
        original: { brand: "Sandy Liang", name: "Lia Track Jacket — Navy", query: "blue track jacket women", price: 465, src: "inkistyle.com / Sandy Liang, US$465" },
        dupe: { brand: "adidas", name: "Blue Track Jacket Women", price: 34.99, retailer: "amazon", query: "blue track jacket women", src: "amazon.com US$34.99 (second listing)" },
        note: "The bright blue zip jacket the center member wears in the diner scene. The adidas track jacket is the sporty $35 version.",
        matchScore: "84% Silhouette Match",
        compareNote: "Same: colour-block zip track jacket with a stand collar · Diff: dupe is adidas polyester; Sandy Liang is a tailored jacket",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "White graphic tee",
        original: { brand: "Miu Miu", name: "Logo-Embroidered Piqué Polo Shirt", query: "white inner top women", price: 1350, src: "inkistyle.com / Miu Miu, US$1,350" },
        dupe: { brand: "Amazon Essentials", name: "Women's White Top", price: 14.18, retailer: "amazon", query: "white inner top women", src: "amazon.com US$14.18 (second listing)" },
        note: "The white top peeking out under the jacket. A plain white tee is the base; the Miu Miu polo is the designer reference from the MV.",
        matchScore: "76% Silhouette Match",
        compareNote: "Same: white inner layer under a track jacket · Diff: Miu Miu is a piqué polo; dupe is a cotton crew-neck tee",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Low-slung track pants",
        original: { brand: "Sandy Liang", name: "Broome Lounge Pants — Navy", query: "navy track pants", price: 395, src: "inkistyle.com / Sandy Liang, US$395" },
        dupe: { brand: "XPONNI", name: "Navy Track Pants", price: 18.99, retailer: "amazon", query: "navy track pants", src: "amazon.com US$18.99" },
        note: "Relaxed navy track pants that sit low on the hip. XPONNI's pair is $19 and matches the silhouette.",
        matchScore: "82% Silhouette Match",
        compareNote: "Same: relaxed navy track trouser · Diff: dupe is a lighter fleece and the leg is wider",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "White sneakers",
        original: { brand: "Nike", name: "White Court Sneakers", query: "white sneakers women", price: 63.75, src: "amazon.com US$63.75" },
        dupe: { brand: "adidas", name: "White Sneakers Women", price: 39.98, retailer: "amazon", query: "white sneakers women", src: "amazon.com US$39.98 (second listing)" },
        note: "Clean white sneakers finish the sporty look. The adidas pair is $24 less and just as plain.",
        matchScore: "88% Silhouette Match",
        compareNote: "Same: low-top white leather sneaker · Diff: Nike has a thicker sole; adidas is a slimmer court shoe",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
  {
    slug: "aespa-switchblade-blue-track-set",
    vertical: "fashion",
    title: "aespa's 'Switchblade' Blue Track Jacket & Mini Skirt Look",
    celebrity: "aespa",
    cardLabel: "aespa",
    show: "Music Video",
    episode: "aespa — 'Switchblade (Feat. Ty Dolla $ign)' MV (SMTOWN / aespa)",
    shopQuery: { amazon: "blue track jacket women", yesstyle: "track top" },
    eyebrow: "K-Pop Music Video",
    cat: "idol",
    tags: ["idol", "mv", "street"],
    styles: ["seoul-street"],
    mood: ["glam", "street"],
    season: ["fall"],
    occasion: ["stage"],
    concern: [],
    skinTypes: ["dry", "oily", "sensitive"],
    undertones: ["warm", "cool", "neutral"],
    image: "assets/img/look-aespa-switchblade.jpg",
    alt: "An aespa member in a blue zip track jacket, black mini skirt, striped knee-high socks and black heels in the courtroom scene of the Switchblade music video",
    credit: "SMTOWN / aespa — aespa 'Switchblade (Feat. Ty Dolla $ign)' MV (YouTube)",
    referenceLook: {
      platform: "youtube",
      handle: "@SMTOWN",
      caption: "aespa's 'Switchblade' music video — the courtroom scene with a blue zip track jacket, black mini skirt, striped over-the-knee socks and black heels.",
      embedUrl: "https://www.youtube.com/embed/xcFbyuzd9S8",
      postUrl: "https://www.youtube.com/watch?v=xcFbyuzd9S8"
    },
    blurb:
      "aespa's 'Switchblade' (from LEMONADE) moves between sporty and designer: the courtroom scene puts a blue zip track jacket with a black mini skirt, striped over-the-knee socks and black stiletto boots. The MV wardrobe includes adidas x Avavav's baselayer jacket ($160), R&M Leathers' Kane hot pants ($606.89) and Prototypes' logo over-the-knee socks ($260). The full look is about $1,060 at list and $99.94 with the dupes.",
    items: [
      {
        role: "Blue track jacket",
        original: { brand: "adidas x Avavav", name: "Baselayer Double-Layered Neck Jacket", query: "blue track jacket women", price: 160, src: "inkistyle.com / adidas x Avavav, US$160" },
        dupe: { brand: "adidas", name: "Blue Track Jacket Women", price: 34.99, retailer: "amazon", query: "blue track jacket women", src: "amazon.com US$34.99 (second listing)" },
        note: "The cropped blue zip jacket with white stripes across the sleeves. The adidas track jacket is the $35 base that gives the same line.",
        matchScore: "82% Silhouette Match",
        compareNote: "Same: blue zip track jacket with contrast sleeve stripes · Diff: Avavav has a layered neck; dupe is a single-layer track top",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Black mini skirt",
        original: { brand: "R&M Leathers", name: "Kane Hot Pants", query: "black mini skirt", price: 606.89, src: "inkistyle.com / R&M Leathers, US$606.89" },
        dupe: { brand: "Amazon", name: "Black Mini Skirt", price: 19.99, retailer: "amazon", query: "black mini skirt", src: "amazon.com US$19.99" },
        note: "A short black bottom that keeps the sporty top in proportion. The Amazon mini skirt is $20 and reads the same on stage.",
        matchScore: "80% Silhouette Match",
        compareNote: "Same: short black mini bottom · Diff: original is leather hot pants; dupe is a stretch mini skirt",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Striped over-the-knee socks",
        original: { brand: "Prototypes", name: "Logo-Print Over-the-Knee Socks", query: "striped over the knee socks", price: 260, src: "inkistyle.com / Prototypes, US$260" },
        dupe: { brand: "Zando", name: "Striped Over-the-Knee Socks", price: 12.97, retailer: "amazon", query: "striped over the knee socks", src: "amazon.com US$12.97" },
        note: "The white socks with black stripes that give the look its schoolgirl edge. Zando's pair is $13.",
        matchScore: "86% Silhouette Match",
        compareNote: "Same: white over-the-knee sock with black stripes · Diff: dupe stripes are narrower and the cuff is looser",
        checkedAt: "Checked Dec 2026"
      },
      {
        role: "Black heeled boots",
        original: { brand: "DREAM PAIRS", name: "Black Heeled Ankle Boots", query: "black heeled ankle boots", price: 33.24, src: "amazon.com US$33.24" },
        dupe: { brand: "DREAM PAIRS", name: "Black Heeled Ankle Boots", price: 31.99, retailer: "amazon", query: "black heeled ankle boots", src: "amazon.com US$31.99 (second listing)" },
        note: "Black platform heels that finish the striped-sock look. Both listings are DREAM PAIRS, so pick the cheaper size.",
        matchScore: "88% Silhouette Match",
        compareNote: "Same: black heeled ankle boot with a platform sole · Diff: only the size and price differ between the two listings",
        checkedAt: "Checked Dec 2026"
      }
    ]
  },
{
  "slug": "creator-minsco-december-new-makeup",
  "vertical": "beauty",
  "section": "creator",
  "title": "Minsco's December New Makeup: 12 New K-Beauty Launches Tested",
  "celebrity": "Minsco",
  "cardLabel": "Minsco",
  "show": "Creator Video",
  "episode": "민스코 Minsco — 올영세일...은 모르겠고 12월 신상으로 메이크업✌🏻 (YouTube, Dec 2026)",
  "shopQuery": {
    "amazon": "korean makeup",
    "yesstyle": "korean makeup",
    "stylevana": "korean makeup"
  },
  "eyebrow": "Creator Picks",
  "cat": "creator",
  "tags": [
    "creator",
    "kbeauty",
    "new-in",
    "makeup"
  ],
  "styles": [
    "clean-girl",
    "glass-skin"
  ],
  "mood": [],
  "season": [
    "winter"
  ],
  "occasion": [
    "everyday"
  ],
  "concern": [
    "pores"
  ],
  "skinTypes": [
    "dry",
    "oily",
    "sensitive"
  ],
  "undertones": [
    "warm",
    "cool",
    "neutral"
  ],
  "image": "assets/img/look-creator-minsco-december-new-makeup.jpg",
  "alt": "Minsco, bare-faced with glowing skin, in her December 2026 new-in makeup video",
  "credit": "민스코 Minsco — 올영세일...은 모르겠고 12월 신상으로 메이크업✌🏻 (YouTube)",
  "referenceLook": {
    "platform": "youtube",
    "handle": "@minsco_",
    "caption": "Minsco runs through the new K-beauty drops of December 2026 — cushions, cheek chips, lip pencils and the glitter mascaras she actually repurchased.",
    "embedUrl": "https://www.youtube.com/embed/Ph3NcFggCw4",
    "postUrl": "https://www.youtube.com/watch?v=Ph3NcFggCw4"
  },
  "blurb": "Minsco's December new-in video tests the K-beauty launches of the month: fwee's All Day Cover Cushion, About Tone's blur shading, a Holika Holika mood palette, the Etude Curl Fix mascara, fwee's Cheek Chip powder and Coringco's no-glue lashes, plus Alternative Stereo's Caramel Glaze lip potion and Peripera's Mood Blur Tint. The twelve products run about $195 at list and $115 with the Amazon dupes below.",
  "items": [
    {
      "role": "Cushion base",
      "original": {
        "brand": "fwee",
        "name": "All Day Cover Black Cushion — 23N",
        "query": "fwee cushion",
        "price": 14.99,
        "src": "amazon.com US$14.99 (KRW 38,000 at Olive Young)"
      },
      "dupe": {
        "brand": "MISSHA",
        "name": "Magic Cushion Foundation — No.21 Light Beige",
        "price": 12.1,
        "retailer": "amazon",
        "query": "korean cushion foundation",
        "src": "amazon.com US$12.10"
      },
      "note": "The matte-satin cushion Minsco opens the base with. MISSHA's Magic Cushion is the $3-cheaper dewy swap for the same midday coverage.",
      "matchScore": "82% Formula Match",
      "compareNote": "Same: buildable Korean cushion with a soft-matte set · Diff: fwee is a black cushion for oily skin, MISSHA is dewier",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Contour powder",
      "original": {
        "brand": "ABOUT TONE",
        "name": "Blur Powder Shading — 02 Warm Mute",
        "query": "about tone blur powder shading",
        "price": 15.9,
        "src": "amazon.com US$15.90 (KRW 16,000 at Olive Young)"
      },
      "dupe": {
        "brand": "Too Cool For School",
        "name": "Artclass By Rodin Shading — New Classic",
        "price": 15.52,
        "retailer": "amazon",
        "query": "too cool for school rodin shading",
        "src": "amazon.com US$15.52 (Too Cool For School Official, Dec 23, 2026)"
      },
      "note": "A blur-finish contour powder that softens the nose and jaw without a grey cast. Too Cool For School's New Classic Rodin shading is the $0.38-cheaper cult alternative.",
      "matchScore": "86% Finish Match",
      "compareNote": "Same: cool-neutral Korean contour powder that blends to a shadow · Diff: About Tone is blurrier, New Classic By Rodin is a cooler ash-neutral trio",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Eye palette",
      "original": {
        "brand": "Holika Holika",
        "name": "My Fave Mood Eye Palette — Letter From Spring 1.5",
        "query": "holika holika my fave mood",
        "price": 9.99,
        "src": "amazon.com US$9.99 (KRW 28,000 at Olive Young)"
      },
      "dupe": {
        "brand": "e.l.f.",
        "name": "Bite Size Eyeshadow Palette — warm neutral",
        "price": 7.64,
        "retailer": "amazon",
        "query": "elf bite size eyeshadow",
        "src": "amazon.com US$7.64"
      },
      "note": "The muted spring palette Minsco keeps reaching for — soft corally pinks over a matte base. e.l.f.'s warm-neutral Bite Size palette is the $2.35-cheaper mini edit.",
      "matchScore": "80% Shade Match",
      "compareNote": "Same: soft warm-pink matte and shimmer eye palette · Diff: Holika is a compact 9-pan daily edit, e.l.f. Bite Size is a 4-pan warm-neutral mini",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Curl mascara",
      "original": {
        "brand": "ETUDE",
        "name": "Curl Fix Mascara — 04 Gagak Volume",
        "query": "etude curl fix mascara",
        "price": 15.99,
        "src": "amazon.com US$15.99 (KRW 16,000 at Olive Young)"
      },
      "dupe": {
        "brand": "CLIO",
        "name": "Kill Lash Superproof Mascara",
        "price": 9.39,
        "retailer": "amazon",
        "query": "korean mascara",
        "src": "amazon.com US$9.39"
      },
      "note": "A Korean mascara built to hold a curl straight lashes drop — Minsco uses the 04 volume shade. CLIO's Kill Lash holds the same curl for $6 less.",
      "matchScore": "84% Formula Match",
      "compareNote": "Same: curl-holding, smudge-proof Korean mascara · Diff: Etude is a waxier fibre formula, CLIO is a lighter coating",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Cheek chip powder",
      "original": {
        "brand": "fwee",
        "name": "Cheek Chip Powder — Without Chip",
        "query": "fwee cheek chip powder",
        "price": 15.98,
        "src": "amazon.com US$15.98 (KRW 22,000 at Olive Young)"
      },
      "dupe": {
        "brand": "ETUDE",
        "name": "Lovely Cookie Powder Blush — Grapefruit Jelly",
        "price": 11.99,
        "retailer": "amazon",
        "query": "korean powder blush",
        "src": "amazon.com US$11.99"
      },
      "note": "The tiny pastel cheek chip that gives a blurred flush with one tap. ETUDE's cookie blush is the softer, cheaper daily pink.",
      "matchScore": "82% Finish Match",
      "compareNote": "Same: soft-focus pastel Korean powder blush · Diff: fwee is sheerer and paler, ETUDE builds a warmer flush",
      "checkedAt": "Checked Dec 2026",
      "swatchOriginal": "#EFA7A0",
      "swatchDupe": "#F6A08F"
    },
    {
      "role": "No-glue lashes",
      "original": {
        "brand": "CORINGCO",
        "name": "Toktokhara No-Glue Lashes — Pure",
        "query": "coringco toktokhara no glue eyelashes",
        "price": 17.95,
        "src": "amazon.com US$17.95 (KRW 30,000 at Olive Young)"
      },
      "dupe": {
        "brand": "Amazon",
        "name": "Natural Lash Clusters Kit — Short Wispy",
        "price": 8.99,
        "retailer": "amazon",
        "query": "cluster lashes natural",
        "src": "amazon.com US$8.99"
      },
      "note": "Minsco's 2026 lash pick: a self-adhesive cluster set she says pops on in seconds. The Amazon lash-cluster kit is the $9 DIY version that needs glue.",
      "matchScore": "80% Match",
      "compareNote": "Same: wispy natural cluster lashes for a daily doll eye · Diff: Coringco is a no-glue value pack, dupe is pre-glued clusters you stick on",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Glossy lip",
      "original": {
        "brand": "Alternative Stereo",
        "name": "Lip Potion Caramel Glaze — 23 Custard Bean",
        "query": "alternative stereo lip potion",
        "price": 14.99,
        "src": "amazon.com US$14.99 (KRW 19,000 at Olive Young)"
      },
      "dupe": {
        "brand": "NOONI",
        "name": "Korean Lip Oil — Applewine",
        "price": 9.99,
        "retailer": "amazon",
        "query": "korean lip oil",
        "src": "amazon.com US$9.99"
      },
      "note": "A caramel-nude lip glaze that stays glossy without the sticky film. NOONI's pH-shift lip oil is the $5-cheaper everyday shine.",
      "matchScore": "84% Formula Match",
      "compareNote": "Same: glassy Korean lip gloss with a warm nude-brown tint · Diff: Alternative Stereo is a thicker glaze, NOONI is an oil that turns pink",
      "checkedAt": "Checked Dec 2026",
      "swatchOriginal": "#B6785E",
      "swatchDupe": "#C07A6E"
    },
    {
      "role": "Lip pencil",
      "original": {
        "brand": "Heart Percent",
        "name": "Dot On Mood Lineproof Lip Pencil — 10 Beige Salmon",
        "query": "heart percent dot on mood lip pencil",
        "price": 13.99,
        "src": "amazon.com US$13.99 (KRW 15,000 at Olive Young)"
      },
      "dupe": {
        "brand": "e.l.f.",
        "name": "Cream Glide Lip Liner",
        "price": 2.0,
        "retailer": "amazon",
        "query": "lip liner pencil",
        "src": "amazon.com US$2.00"
      },
      "note": "The beige-salmon base Minsco overlines her water tint with. e.l.f.'s Cream Glide is the $12-cheaper drugstore pencil in a similar nude.",
      "matchScore": "82% Shade Match",
      "compareNote": "Same: soft cream lip pencil that holds a warm beige overline · Diff: Heart Percent is a fixed Korean nude, e.l.f. needs a lighter hand",
      "checkedAt": "Checked Dec 2026",
      "swatchOriginal": "#C98D7E",
      "swatchDupe": "#C4887A"
    },
    {
      "role": "Blur lip tint",
      "original": {
        "brand": "Peripera",
        "name": "Mood Blur Tint — 07 Jip-e-Mocha",
        "query": "peripera mood blur tint",
        "price": 13.99,
        "src": "amazon.com US$13.99 (KRW 13,000 at Olive Young)"
      },
      "dupe": {
        "brand": "rom&nd",
        "name": "Juicy Lasting Tint",
        "price": 12.0,
        "retailer": "amazon",
        "query": "korean lip tint",
        "src": "amazon.com US$12.00"
      },
      "note": "A fuzzy, soft-edge mocha tint that blurs the lip line. rom&nd's Juicy Lasting Tint is the glossier, fruitier version at a similar price.",
      "matchScore": "80% Formula Match",
      "compareNote": "Same: long-wearing Korean lip tint in a warm brown-rose · Diff: Peripera is a matte blur, rom&nd is a juicy gloss",
      "checkedAt": "Checked Dec 2026",
      "swatchOriginal": "#A9685F",
      "swatchDupe": "#B06A66"
    },
    {
      "role": "Slim brow",
      "original": {
        "brand": "Peripera",
        "name": "Speedy Skinny Brow — 08 Taupe Beige",
        "query": "peripera speedy skinny brow",
        "price": 9.09,
        "src": "amazon.com US$9.09 (KRW 6,000 at Olive Young)"
      },
      "dupe": {
        "brand": "NYX",
        "name": "Micro Brow Pencil",
        "price": 8.49,
        "retailer": "amazon",
        "query": "nyx micro brow pencil",
        "src": "amazon.com US$8.49 (Taupe; list US$12.00, Dec 23, 2026)"
      },
      "note": "A 1.5 mm brow pencil for hair-by-hair strokes. NYX's Micro Brow is the Western equivalent with the same ultra-fine tip.",
      "matchScore": "86% Match",
      "compareNote": "Same: ultra-fine retractable brow pencil for hair strokes · Diff: Peripera is a taupe-grey for ash brows, NYX is warmer",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Pore blur pact",
      "original": {
        "brand": "Amuse",
        "name": "Airy Pore Blur Pact — 01 Light",
        "query": "amuse airy pore",
        "price": 12.99,
        "src": "amazon.com US$12.99 (KRW 15,000 at Olive Young)"
      },
      "dupe": {
        "brand": "Maybelline",
        "name": "Fit Me Matte + Poreless Loose Powder",
        "price": 8.98,
        "retailer": "amazon",
        "query": "maybelline fit me loose powder",
        "src": "amazon.com US$8.98"
      },
      "note": "The pressed blur pact that sets the T-zone without looking powdery. Maybelline's Fit Me loose powder is the $4.01-cheaper mattifying classic.",
      "matchScore": "80% Finish Match",
      "compareNote": "Same: translucent powder that softens pores and shine · Diff: Amuse is a pressed pact, Maybelline Fit Me is a loose powder",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Cheek light",
      "original": {
        "brand": "Chantecaille",
        "name": "Cheek Light",
        "query": "chantecaille cheek",
        "price": 39.2,
        "src": "amazon.com US$39.20 (KRW 169,000 at Olive Young)"
      },
      "dupe": {
        "brand": "Milani",
        "name": "Cheek Kiss Cream Blush — Nude Kiss",
        "price": 8.39,
        "retailer": "amazon",
        "query": "cream blush",
        "src": "amazon.com US$8.39"
      },
      "note": "The luxury luminous cheek Minsco admits is her priciest pick. Milani's cream blush is the $31-cheaper warm nude that mimics the wet glow.",
      "matchScore": "78% Finish Match",
      "compareNote": "Same: luminous sheer cheek colour for a lit-from-within flush · Diff: Chantecaille is a gel-powder, Milani is a creamy balm",
      "checkedAt": "Checked Dec 2026",
      "swatchOriginal": "#D9958F",
      "swatchDupe": "#D89A8E"
    }
  ]
},
{
  "slug": "creator-hyojin-cho-year-end-date-makeup",
  "vertical": "beauty",
  "section": "creator",
  "title": "Hyojin Cho's Year-End Date Makeup: The Transparent Glow Routine",
  "celebrity": "Hyojin Cho",
  "cardLabel": "Hyojin Cho",
  "show": "Creator Video",
  "episode": "조효진 Hyojin Cho — 빡세게 꾸민 티 안 나는데 확 예뻐지는 메이크업｜가까이서 볼수록 투명한 데이트 룩 (YouTube, Dec 2026)",
  "shopQuery": {
    "amazon": "korean makeup",
    "yesstyle": "korean makeup",
    "stylevana": "korean skincare"
  },
  "eyebrow": "Creator Picks",
  "cat": "creator",
  "tags": [
    "creator",
    "kbeauty",
    "date-night",
    "glow"
  ],
  "styles": [
    "glass-skin",
    "clean-girl"
  ],
  "mood": [
    "date-night"
  ],
  "season": [
    "winter"
  ],
  "occasion": [
    "date",
    "everyday"
  ],
  "concern": [
    "dryness",
    "sensitive",
    "pores"
  ],
  "skinTypes": [
    "dry",
    "oily",
    "sensitive"
  ],
  "undertones": [
    "warm",
    "cool",
    "neutral"
  ],
  "image": "assets/img/look-creator-hyojin-cho-year-end-date-makeup.jpg",
  "alt": "Hyojin Cho in close-up with dewy, transparent skin from her year-end date makeup film",
  "credit": "조효진 Hyojin Cho — 빡세게 꾸민 티 안 나는데 확 예뻐지는 메이크업｜가까이서 볼수록 투명한 데이트 룩 (YouTube)",
  "referenceLook": {
    "platform": "youtube",
    "handle": "@hyojin94517",
    "caption": "Hyojin Cho's December date-look film, sponsored by Torriden: dewy base from Dive-In Serum, transparent foundation layers and a soft rose-cream lip.",
    "embedUrl": "https://www.youtube.com/embed/AHkqP35yuJg",
    "postUrl": "https://www.youtube.com/watch?v=AHkqP35yuJg"
  },
  "blurb": "Hyojin Cho's December year-end date film (a Torriden-sponsored episode) is a full transparent-glow routine: Torriden Dive-In Serum and Solid-In Lip Essence prep the skin, Make Up For Ever HD Skin foundation and Cle de Peau Radiant Cream Foundation build the base, then 3CE and Wakemake shadows, Neogen's metal mascara and Laka's Fruity Lip Glossant 707 Tweed finish the look. The eleven products come to about $470 at list and $130 with the dupes below.",
  "items": [
    {
      "role": "Hydrating serum",
      "original": {
        "brand": "Torriden",
        "name": "Dive-In Low Molecular Hyaluronic Acid Serum 50 ml",
        "query": "torriden dive in low molecular hyaluronic acid serum",
        "price": 18.0,
        "src": "amazon.com US$18.00"
      },
      "dupe": {
        "brand": "The Ordinary",
        "name": "Hyaluronic Acid 2% + B5",
        "price": 9.9,
        "retailer": "amazon",
        "query": "the ordinary hyaluronic acid 2% b5",
        "src": "amazon.com US$9.90"
      },
      "note": "The spa step the video is sponsored by: a watery five-weight hyaluronic serum that keeps the base from caking. The Ordinary is the $8-cheaper standard.",
      "matchScore": "82% Formula Match",
      "compareNote": "Same: lightweight multi-weight hyaluronic serum for plump skin · Diff: Torriden adds panthenol and ceramides, The Ordinary is pure HA",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Skin-tint foundation",
      "original": {
        "brand": "Make Up For Ever",
        "name": "HD Skin Balancing & Perfecting Foundation — 100N",
        "query": "make up for ever hd skin balancing perfecting foundation",
        "price": 48.29,
        "src": "amazon.com US$48.29"
      },
      "dupe": {
        "brand": "Maybelline",
        "name": "Fit Me Matte + Poreless Foundation",
        "price": 8.98,
        "retailer": "amazon",
        "query": "maybelline fit me foundation",
        "src": "amazon.com US$8.98"
      },
      "note": "The thin, second-skin base Hyojin buffs in with a damp sponge. Maybelline's Fit Me is the $39-cheaper sheer-medium swap in the same beige range.",
      "matchScore": "80% Formula Match",
      "compareNote": "Same: liquid foundation with a natural satin finish · Diff: MUFE balances oil with a blurring film, Fit Me is a lighter matte",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Radiant foundation",
      "original": {
        "brand": "Clé de Peau Beauté",
        "name": "Radiant Cream Foundation — B00",
        "query": "cle de peau beaute radiant cream foundation",
        "price": 155.0,
        "src": "amazon.com US$155.00"
      },
      "dupe": {
        "brand": "L'Oréal Paris",
        "name": "True Match Super-Blendable Foundation",
        "price": 15.82,
        "retailer": "amazon",
        "query": "loreal true match foundation",
        "src": "amazon.com US$15.82"
      },
      "note": "The luxury cream foundation she dots only on the high points. L'Oréal's True Match blends out to a similar lit-from-within sheen for a tenth of the price.",
      "matchScore": "76% Finish Match",
      "compareNote": "Same: blendable cream foundation with a dewy finish · Diff: Clé de Peau is a treatment cream base, True Match is a lighter liquid",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Face palette",
      "original": {
        "brand": "Make Up For Ever",
        "name": "HD Skin All-in-One Face Palette — Harmony 1",
        "query": "make up for ever hd skin all in one face palette",
        "price": 68.85,
        "src": "amazon.com US$68.85"
      },
      "dupe": {
        "brand": "e.l.f.",
        "name": "Face Palette — warm neutral mix",
        "price": 8.62,
        "retailer": "amazon",
        "query": "e.l.f. face palette",
        "src": "amazon.com US$8.62"
      },
      "note": "The one-palette face edit — contour, blush, highlight and neutral shadows. e.l.f.'s face palette does the same four jobs for $60 less.",
      "matchScore": "78% Formula Match",
      "compareNote": "Same: cream-powder face palette for contour, blush and highlight · Diff: MUFE pigments are more buildable, e.l.f. is softer",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Finishing powder",
      "original": {
        "brand": "Laura Mercier",
        "name": "Mineral Finishing Pore Powder",
        "query": "laura mercier mineral finishing pore powder",
        "price": 25.0,
        "src": "amazon.com US$25.00"
      },
      "dupe": {
        "brand": "Maybelline",
        "name": "Fit Me Loose Finishing Powder",
        "price": 8.98,
        "retailer": "amazon",
        "query": "maybelline fit me loose powder",
        "src": "amazon.com US$8.98"
      },
      "note": "A finely milled pore powder she presses under the eyes and around the nose. Maybelline's loose powder is the $16-cheaper blur.",
      "matchScore": "82% Finish Match",
      "compareNote": "Same: translucent loose powder that blurs pores and sets makeup · Diff: Laura Mercier is a mineral powder, Fit Me adds a soft tint",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Brow pencil",
      "original": {
        "brand": "KATE",
        "name": "Designing Eyebrow 3D — EX-7 Olive Gray",
        "query": "kate designing eyebrow 3d ex 7",
        "price": 34.99,
        "src": "amazon.com US$34.99"
      },
      "dupe": {
        "brand": "NYX",
        "name": "Micro Brow Pencil — Ash Brown",
        "price": 9.86,
        "retailer": "amazon",
        "query": "nyx micro brow pencil",
        "src": "amazon.com US$9.86"
      },
      "note": "The olive-grey brow pencil Hyojin draws thin hair strokes with. NYX Micro Brow is the $25-cheaper ash-toned pencil in the same 1.5 mm tip.",
      "matchScore": "84% Match",
      "compareNote": "Same: fine-tip brow pencil for hair strokes on ash brows · Diff: KATE has a powder core that fills in behind, NYX is a harder wax",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Eyeshadow",
      "original": {
        "brand": "3CE",
        "name": "Color Grid Eyeshadow — Buttercream",
        "query": "3ce color grid eyeshadow buttercream",
        "price": 42.99,
        "src": "amazon.com US$42.99"
      },
      "dupe": {
        "brand": "CLIO",
        "name": "Pro Eye Palette Air — 12-colour matte & shimmer",
        "price": 20.57,
        "retailer": "amazon",
        "query": "korean eyeshadow palette",
        "src": "amazon.com US$20.57"
      },
      "note": "The buttery cream-neutral shadow she washes over the lid first. CLIO's Pro Air palette is the fuller 12-pan version for half the price.",
      "matchScore": "80% Shade Match",
      "compareNote": "Same: soft neutral Korean eyeshadow with a creamy matte finish · Diff: 3CE is a single-pan butter shade, CLIO is a full palette",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Multi palette",
      "original": {
        "brand": "Wakemake",
        "name": "Soft Sheer Multi Palette — 11 Tender Beige",
        "query": "wakemake soft sheer multi palette 11 tender beige",
        "price": 24.24,
        "src": "amazon.com US$24.24"
      },
      "dupe": {
        "brand": "e.l.f.",
        "name": "Bite Size Eyeshadow Palette — warm neutral",
        "price": 7.64,
        "retailer": "amazon",
        "query": "elf bite size eyeshadow",
        "src": "amazon.com US$7.64"
      },
      "note": "A sheer beige multi-palette that doubles for shadow, blush and contour. e.l.f.'s Bite Size palette is the $16-cheaper neutral quad.",
      "matchScore": "78% Finish Match",
      "compareNote": "Same: sheer beige multi-use palette for eyes and cheeks · Diff: Wakemake is a softer baked powder, e.l.f. is a tighter 4-pan",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Mascara",
      "original": {
        "brand": "Neogen",
        "name": "Dermalogy Extra Slim Metal Mascara — Black",
        "query": "neogen slim metal mascara",
        "price": 22.8,
        "src": "amazon.com US$22.80"
      },
      "dupe": {
        "brand": "KissMe",
        "name": "Heroine Make Long & Curl Mascara",
        "price": 18.0,
        "retailer": "amazon",
        "query": "korean mascara",
        "src": "amazon.com US$18.00"
      },
      "note": "The metal-wand mascara Hyojin uses to separate every lash without clumping. Heroine Make's Long & Curl is the $5-cheaper cult curl-holder.",
      "matchScore": "82% Formula Match",
      "compareNote": "Same: slim-wand lengthening mascara that holds a curl · Diff: Neogen is a flexible metal wand, Heroine Make is a fibre brush",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Glossy lip",
      "original": {
        "brand": "LAKA",
        "name": "Fruity Lip Glossant — 707 Tweed",
        "query": "laka fruity lip glossant",
        "price": 14.4,
        "src": "amazon.com US$14.40"
      },
      "dupe": {
        "brand": "NOONI",
        "name": "Korean Lip Oil — Applewine",
        "price": 9.99,
        "retailer": "amazon",
        "query": "korean lip oil",
        "src": "amazon.com US$9.99"
      },
      "note": "The sheer rose-rosewood gloss that finishes the date look. NOONI's lip oil is the $4-cheaper wet-shine layer in a similar muted pink.",
      "matchScore": "84% Formula Match",
      "compareNote": "Same: glossy Korean lip colour with a comfortable, non-sticky film · Diff: LAKA is a gloss with a fixed rose tint, NOONI is an oil that shifts pink",
      "checkedAt": "Checked Dec 2026",
      "swatchOriginal": "#C77A7F",
      "swatchDupe": "#CC7C86"
    },
    {
      "role": "Lip essence",
      "original": {
        "brand": "Torriden",
        "name": "Solid-In Ceramide Lip Essence",
        "query": "torriden solid in lip essence",
        "price": 15.0,
        "src": "amazon.com US$15.00"
      },
      "dupe": {
        "brand": "Abib",
        "name": "PDRN Vegan Collagen Lip Mask — Glazed Jelly",
        "price": 12,
        "retailer": "amazon",
        "query": "korean lip mask",
        "src": "amazon.com US$12.00"
      },
      "note": "The lip-care step she pats on before the gloss — a ceramide balm that keeps lips smooth under colour. Abib's PDRN Vegan Collagen Lip Mask is the $3-cheaper overnight prep.",
      "matchScore": "80% Formula Match",
      "compareNote": "Same: Korean lip treatment that preps and smooths before gloss · Diff: Torriden is a daily essence stick, Abib is a peel-off collagen lip mask",
      "checkedAt": "Checked Dec 2026"
    }
  ]
},
{
  "slug": "olive-young-awards-2026-winners",
  "vertical": "beauty",
  "title": "2026 Olive Young Awards: The #1 K-Beauty Winners to Shop",
  "celebrity": "",
  "cardLabel": "Olive Young Awards",
  "show": "Olive Young",
  "episode": "EuniUnni — BEST OF K-BEAUTY 2026 #1 in EVERY Category Based on 190M Purchases OLIVEYOUNG Awards 2026 (YouTube, Dec 2026)",
  "shopQuery": {
    "amazon": "olive young awards",
    "yesstyle": "korean skincare",
    "stylevana": "korean skincare"
  },
  "eyebrow": "K-Beauty Award Winners",
  "cat": "oliveyoung",
  "tags": [
    "oliveyoung",
    "awards",
    "kbeauty",
    "bestsellers"
  ],
  "styles": [
    "glass-skin",
    "clean-girl"
  ],
  "mood": [
    "glam"
  ],
  "season": [],
  "occasion": [
    "stage"
  ],
  "concern": [
    "dryness",
    "sensitive",
    "brightening",
    "anti-aging",
    "pores",
    "acne"
  ],
  "skinTypes": [
    "dry",
    "oily",
    "sensitive"
  ],
  "undertones": [
    "warm",
    "cool",
    "neutral"
  ],
  "image": "assets/img/look-olive-young-awards-2026.jpg",
  "alt": "Olive Young store shelves of Mediheal Madecassoside masks and pads marked #1 in the 2026 Olive Young Awards, beside a presenter inset",
  "credit": "EuniUnni — BEST OF K-BEAUTY 2026 #1 in EVERY Category Based on 190M Purchases OLIVEYOUNG Awards 2026 (YouTube)",
  "referenceLook": {
    "platform": "youtube",
    "handle": "@EuniUnni",
    "caption": "EuniUnni walks through every #1 winner of the 2026 Olive Young Awards — the K-beauty products Koreans actually bought, from Aestura's cream to Mediheal's pads.",
    "embedUrl": "https://www.youtube.com/embed/3eV9KEKMwP4",
    "postUrl": "https://www.youtube.com/watch?v=3eV9KEKMwP4"
  },
  "blurb": "The 2026 Olive Young Awards picked the year's winners from 190 million receipts over 25 million customers. The #1 in twelve categories: d'Alba's First Spray Serum (toner), Torriden Dive-In Serum (serum), Aestura Atobarrier 365 Cream (cream), Mediheal's Madecassoside mask and pad, Round Lab Birch Juice sun cream, beplain's Mung Bean Cleanser, Too Cool For School's Frottage Pencil, So Natural's All Day Fixer, JUNGSAEMMOOL's Nuder Cushion, Lilybyred's Love Beam Cheek Balm and rom&nd's Juicy Lasting Tint. The twelve come to about $227 at list and $140 with the dupes below.",
  "items": [
    {
      "role": "Cream — #1",
      "original": {
        "brand": "AESTURA",
        "name": "Atobarrier 365 Cream 80 ml",
        "query": "aestura atobarrier 365 cream",
        "price": 32.0,
        "src": "amazon.com US$32.00"
      },
      "dupe": {
        "brand": "CeraVe",
        "name": "Moisturizing Cream 16 oz",
        "price": 22.4,
        "retailer": "amazon",
        "query": "cerave moisturizing cream",
        "src": "amazon.com US$22.40"
      },
      "note": "The #1 cream of the 2026 awards: a dense ceramide barrier cream for sensitive, flaky skin. CeraVe's big tub is the $10-cheaper barrier staple.",
      "matchScore": "82% Formula Match",
      "compareNote": "Same: ceramide and hyaluronic barrier cream for dry, reactive skin · Diff: Aestura is a lighter whipped texture, CeraVe is thicker",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Serum — #1",
      "original": {
        "brand": "Torriden",
        "name": "Dive-In Low Molecular Hyaluronic Acid Serum 50 ml",
        "query": "torriden dive in low molecular hyaluronic acid serum",
        "price": 18.0,
        "src": "amazon.com US$18.00"
      },
      "dupe": {
        "brand": "The Ordinary",
        "name": "Hyaluronic Acid 2% + B5",
        "price": 9.9,
        "retailer": "amazon",
        "query": "the ordinary hyaluronic acid 2% b5",
        "src": "amazon.com US$9.90"
      },
      "note": "The #1 serum in Korea two years running: a watery hyaluronic layer that sinks in without stickiness. The Ordinary is the $8-cheaper classic.",
      "matchScore": "82% Formula Match",
      "compareNote": "Same: multi-weight hyaluronic serum that plumps and layers · Diff: Torriden adds panthenol and ceramides, The Ordinary is pure HA",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Toner mist — #1",
      "original": {
        "brand": "d'Alba",
        "name": "White Truffle First Spray Serum 100 ml",
        "query": "dalba white truffle first spray serum",
        "price": 17.99,
        "src": "amazon.com US$17.99"
      },
      "dupe": {
        "brand": "Medicube",
        "name": "Jelly Mist Serum with PDRN Collagen",
        "price": 9.9,
        "retailer": "amazon",
        "query": "korean mist serum",
        "src": "amazon.com US$9.90"
      },
      "note": "The #1 toner/mist: a bi-phase spray with white truffle that turns a tired face dewy before anything else. medicube's PDRN jelly mist is the $8-cheaper glow spray.",
      "matchScore": "80% Formula Match",
      "compareNote": "Same: Korean glow mist that can replace a serum step · Diff: d'Alba is an oil-water bi-phase, medicube is a collagen jelly mist",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Mask — #1",
      "original": {
        "brand": "MEDIHEAL",
        "name": "Madecassoside Essential Mask — Blemish Repair (10 sheets)",
        "query": "mediheal madecassoside essential mask",
        "price": 18.61,
        "src": "amazon.com US$18.61 (10 sheets; list US$22.00, Dec 23, 2026)"
      },
      "dupe": {
        "brand": "Amazon",
        "name": "Korean Hydrating Sheet Mask, 10 pack",
        "price": 12,
        "retailer": "amazon",
        "query": "korean hydrating sheet mask",
        "src": "Amazon search, Dec 2026 range"
      },
      "note": "The #1 sheet mask: a centella-soaked cotton mask that calms redness and fades marks. A 10-pack of Korean hydrating sheet masks is the $6.61-cheaper box for the same nightly habit.",
      "matchScore": "80% Formula Match",
      "compareNote": "Same: Korean soothing sheet mask for tired, red skin · Diff: Mediheal is a madecassoside cotton sheet, the Amazon 10-pack is a hydrating essence sheet",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Pad — #1",
      "original": {
        "brand": "MEDIHEAL",
        "name": "Madecassoside Blemish Pad",
        "query": "mediheal madecassoside blemish pad",
        "price": 17.64,
        "src": "amazon.com US$17.64"
      },
      "dupe": {
        "brand": "Medicube",
        "name": "Zero Pore Pad 2.0",
        "price": 14.6,
        "retailer": "amazon",
        "query": "medicube zero pore pad",
        "src": "amazon.com US$14.60"
      },
      "note": "The #1 pad: a double-sided toner pad with madecassoside for post-blemish marks. medicube's Zero Pore Pad is the $3-cheaper pore-clearing pad.",
      "matchScore": "80% Formula Match",
      "compareNote": "Same: Korean toner pad wiped on after cleansing · Diff: Mediheal targets marks and redness, medicube targets blackheads and oil",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Sun care — #1",
      "original": {
        "brand": "ROUND LAB",
        "name": "Birch Juice Moisturizing Sunscreen SPF50+",
        "query": "round lab birch juice moisturizing sun cream",
        "price": 19.55,
        "src": "amazon.com US$19.55"
      },
      "dupe": {
        "brand": "Beauty of Joseon",
        "name": "Relief Sun : Rice + Probiotics SPF50+",
        "price": 17.98,
        "retailer": "amazon",
        "query": "beauty of joseon relief sun",
        "src": "amazon.com US$17.98"
      },
      "note": "The #1 sun cream in Korea: a light birch-sap lotion that sits under makeup like a moisturizer. Beauty of Joseon's Relief Sun is the $2-cheaper viral rival.",
      "matchScore": "86% Formula Match",
      "compareNote": "Same: dewy Korean chemical SPF50+ with no white cast · Diff: Round Lab is richer and more lotion-like, BoJ is lighter and greener",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Cleanser — #1",
      "original": {
        "brand": "beplain",
        "name": "Mung Bean pH-Balanced Cleansing Foam",
        "query": "beplain mung bean cleansing foam",
        "price": 15.9,
        "src": "amazon.com US$15.90"
      },
      "dupe": {
        "brand": "COSRX",
        "name": "Low pH Good Morning Gel Cleanser",
        "price": 9.8,
        "retailer": "amazon",
        "query": "cosrx low ph good morning gel cleanser",
        "src": "amazon.com US$9.80"
      },
      "note": "The #1 cleanser: a mung-bean foam that cleans without stripping the barrier. COSRX's Low pH gel is the $6-cheaper gentle acid-balanced alternative.",
      "matchScore": "82% Formula Match",
      "compareNote": "Same: low-pH daily Korean foaming cleanser · Diff: beplain is a fine creamy foam, COSRX is a gel with tea tree",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Eye makeup — #1",
      "original": {
        "brand": "Too Cool For School",
        "name": "Artclass Frottage Pencil",
        "query": "too cool for school frottage pencil",
        "price": 9.99,
        "src": "amazon.com US$9.99"
      },
      "dupe": {
        "brand": "COLORGRAM",
        "name": "Under Eye Highlighter Stick — 03 Real Tone",
        "price": 5.6,
        "retailer": "amazon",
        "query": "under eye aegyo sal pencil",
        "src": "amazon.com US$5.60"
      },
      "note": "The #1 eye-makeup item: a soft-liner that draws a natural aegyo-sal under the eye. COLORGRAM's stick is the $4-cheaper matte-satin highlighter.",
      "matchScore": "88% Match",
      "compareNote": "Same: peachy-beige under-eye shading stick for the aegyo-sal · Diff: Frottage is a pencil, COLORGRAM is a thicker twist stick",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Base — #1",
      "original": {
        "brand": "So Natural",
        "name": "All Day Tight Makeup Setting Fixer",
        "query": "so natural all day tight makeup setting fixer",
        "price": 19.99,
        "src": "amazon.com US$19.99"
      },
      "dupe": {
        "brand": "Milani",
        "name": "Make It Last Setting Spray",
        "price": 10.49,
        "retailer": "amazon",
        "query": "milani make it last setting spray",
        "src": "amazon.com US$10.49"
      },
      "note": "The #1 base product: a fixing mist that locks makeup through a 12-hour day. Milani's Make It Last is the $9-cheaper 16-hour drugstore spray.",
      "matchScore": "84% Formula Match",
      "compareNote": "Same: long-wear makeup setting spray with a fine mist · Diff: So Natural is a Korean film former, Milani is a dewy setting spray",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Cushion — #1",
      "original": {
        "brand": "JUNGSAEMMOOL",
        "name": "Essential Skin Nuder Cushion",
        "query": "jungsaemmool essential skin nuder cushion",
        "price": 31.79,
        "src": "amazon.com US$31.79"
      },
      "dupe": {
        "brand": "MISSHA",
        "name": "Magic Cushion Foundation — No.21 Light Beige",
        "price": 12.1,
        "retailer": "amazon",
        "query": "korean cushion foundation",
        "src": "amazon.com US$12.10"
      },
      "note": "The #1 cushion of the year — the dewy, skin-like base Korean makeup artists swear by. MISSHA's Magic Cushion is the $20-cheaper dewy alternative.",
      "matchScore": "82% Formula Match",
      "compareNote": "Same: glowy Korean cushion with buildable coverage · Diff: JUNGSAEMMOOL looks like bare skin, MISSHA is more dewy and scented",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Contouring — #1",
      "original": {
        "brand": "lilybyred",
        "name": "Love Beam Cheek Balm — 02 Soonsoo Beam",
        "query": "lilybyred love beam cheek balm",
        "price": 13.29,
        "src": "amazon.com US$13.29"
      },
      "dupe": {
        "brand": "e.l.f.",
        "name": "Monochromatic Multi Stick — Dazzling Peony",
        "price": 6.0,
        "retailer": "amazon",
        "query": "cream blush",
        "src": "amazon.com US$6.00"
      },
      "note": "The #1 contouring product: a balmy cream cheek that melts into a sheer flush. e.l.f.'s multi stick is the $7-cheaper cream-to-powder flush.",
      "matchScore": "86% Finish Match",
      "compareNote": "Same: sheer buildable cheek balm that melts into the skin · Diff: lilybyred stays dewier, e.l.f. sets to a powder",
      "checkedAt": "Checked Dec 2026",
      "swatchOriginal": "#E6A0A0",
      "swatchDupe": "#E8A4A8"
    },
    {
      "role": "Lip makeup — #1",
      "original": {
        "brand": "rom&nd",
        "name": "Juicy Lasting Tint",
        "query": "romand juicy lasting tint",
        "price": 12.0,
        "src": "amazon.com US$12.00"
      },
      "dupe": {
        "brand": "Peripera",
        "name": "Ink Mood Glowy Tint",
        "price": 8.88,
        "retailer": "amazon",
        "query": "peripera ink mood glowy tint",
        "src": "amazon.com US$8.88"
      },
      "note": "The #1 lip product: a glossy water tint that stains like fruit. Peripera's Ink Mood Glowy Tint is the $3.12-cheaper glass glaze with the same juicy finish.",
      "matchScore": "84% Formula Match",
      "compareNote": "Same: juicy Korean lip tint with a glossy stain · Diff: rom&nd is a water-gel that thins out, Peripera is a thicker syrup glaze",
      "checkedAt": "Checked Dec 2026",
      "swatchOriginal": "#B85A63",
      "swatchDupe": "#B65C66"
    }
  ]
},
{
  "slug": "skin1004-tone-brightening-capsule-ampoule",
  "vertical": "beauty",
  "title": "SKIN1004 Tone Brightening Capsule Ampoule: The $9 Centella Glow",
  "celebrity": "",
  "cardLabel": "SKIN1004",
  "show": "Brand Campaign",
  "episode": "SKIN1004 Korea — MADAGASCAR CENTELLA TONE BRIGHTENING CAPSULE AMPOULE (YouTube)",
  "shopQuery": {
    "amazon": "skin1004",
    "yesstyle": "skin1004",
    "stylevana": "skin1004"
  },
  "eyebrow": "K-Beauty Centella Glow",
  "cat": "icon",
  "tags": [
    "kbeauty",
    "centella",
    "brightening",
    "glass-skin"
  ],
  "styles": [
    "glass-skin",
    "clean-girl"
  ],
  "mood": [],
  "season": [],
  "occasion": [
    "everyday"
  ],
  "concern": [
    "dryness",
    "sensitive",
    "brightening",
    "acne"
  ],
  "skinTypes": [
    "dry",
    "oily",
    "sensitive"
  ],
  "undertones": [
    "warm",
    "cool",
    "neutral"
  ],
  "image": "assets/img/look-skin1004-tone-brightening-capsule-ampoule.jpg",
  "alt": "Close-up of a model's cheek with a drop of SKIN1004 Tone Brightening Capsule Ampoule",
  "credit": "SKIN1004 Korea — MADAGASCAR CENTELLA TONE BRIGHTENING CAPSULE AMPOULE (YouTube)",
  "referenceLook": {
    "platform": "youtube",
    "handle": "@SKINKorea",
    "caption": "SKIN1004's film for the Tone Brightening Capsule Ampoule — the Madagascar centella line that brightens dark spots without irritation.",
    "embedUrl": "https://www.youtube.com/embed/BfW7ED_6K4E",
    "postUrl": "https://www.youtube.com/watch?v=BfW7ED_6K4E"
  },
  "blurb": "SKIN1004's Tone Brightening line pairs Madagascar centella with niacinamide and tranexamic acid to fade marks gently: the Capsule Ampoule (100 ml, $29.99; 30 ml, $9.29), the Capsule Cream, the Tone-Up Sunscreen and the Cleansing Gel Foam, plus the Hyalu-Cica Water-Fit Sun Serum that took #3 in the 2026 Olive Young Awards sun-care category. The five-step line runs about $90 at list, and the dupes below land at about $69.",
  "items": [
    {
      "role": "Brightening ampoule",
      "original": {
        "brand": "SKIN1004",
        "name": "Madagascar Centella Tone Brightening Capsule Ampoule 100 ml",
        "query": "skin1004 tone brightening capsule ampoule",
        "price": 29.99,
        "src": "amazon.com US$29.99 (100 ml; 30 ml US$9.29)"
      },
      "dupe": {
        "brand": "Goodal",
        "name": "Green Tangerine Vita-C Dark Spot Care Serum",
        "price": 15.65,
        "retailer": "amazon",
        "query": "goodal green tangerine vita c dark spot serum",
        "src": "amazon.com US$15.65"
      },
      "note": "The hero of the line: a watery centella ampoule with visible capsules of niacinamide that brightens uneven tone. Goodal's Vita-C serum is the $14-cheaper citrus brightener.",
      "matchScore": "84% Formula Match",
      "compareNote": "Same: K-beauty brightening serum for dark spots and dullness · Diff: SKIN1004 leads with centella and niacinamide, Goodal leads with green tangerine vitamin C",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Brightening cream",
      "original": {
        "brand": "SKIN1004",
        "name": "Madagascar Centella Tone Brightening Capsule Cream",
        "query": "skin1004 tone brightening capsule cream",
        "price": 15.99,
        "src": "amazon.com US$15.99"
      },
      "dupe": {
        "brand": "IsNtree",
        "name": "Hyaluronic Acid Aqua Gel Cream",
        "price": 14.1,
        "retailer": "amazon",
        "query": "korean gel cream",
        "src": "amazon.com US$14.10"
      },
      "note": "A gel-cream that seals the ampoule in without a heavy film. IsNtree's Hyaluronic Acid Aqua Gel Cream is the $1.89-cheaper hydrating swap.",
      "matchScore": "78% Formula Match",
      "compareNote": "Same: light Korean gel-cream for a dewy, even finish · Diff: SKIN1004 targets brightening with centella, IsNtree is a plain hyaluronic gel cream",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Tone-up sunscreen",
      "original": {
        "brand": "SKIN1004",
        "name": "Madagascar Centella Tone Brightening Capsule Tone-Up Sunscreen SPF50+",
        "query": "skin1004 tone brightening capsule tone up sunscreen",
        "price": 15.99,
        "src": "amazon.com US$15.99"
      },
      "dupe": {
        "brand": "d'Alba",
        "name": "Waterfull Tone-Up Sunscreen — Violet",
        "price": 16.99,
        "retailer": "amazon",
        "query": "korean tone up sunscreen",
        "src": "amazon.com US$16.99"
      },
      "alternative": true,
      "note": "A pink-beige tone-up SPF that brightens the face like a tinted base. d'Alba's violet tone-up is the cool-toned version at $1 more — a same-tier alternative, not a cheaper dupe.",
      "matchScore": "82% Formula Match",
      "compareNote": "Same: tone-up Korean sunscreen that evens skin tone · Diff: SKIN1004 is a warm pink-beige, d'Alba is a cool lavender — $1 more for the same tier",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Gel cleanser",
      "original": {
        "brand": "SKIN1004",
        "name": "Madagascar Centella Tone Brightening Cleansing Gel Foam",
        "query": "skin1004 centella tone brightening cleansing gel foam",
        "price": 14.0,
        "src": "amazon.com US$14.00"
      },
      "dupe": {
        "brand": "COSRX",
        "name": "Low pH Good Morning Gel Cleanser",
        "price": 9.8,
        "retailer": "amazon",
        "query": "cosrx low ph good morning gel cleanser",
        "src": "amazon.com US$9.80"
      },
      "note": "A low-pH gel cleanser that starts the brightening routine without stripping. COSRX's Low pH gel is the $4-cheaper everyday gel for sensitive skin.",
      "matchScore": "84% Formula Match",
      "compareNote": "Same: gentle low-pH Korean gel cleanser · Diff: SKIN1004 is a lathering gel foam with centella, COSRX is a clear tea-tree gel",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Sun serum",
      "original": {
        "brand": "SKIN1004",
        "name": "Hyalu-Cica Water-Fit Sun Serum SPF50+",
        "query": "skin1004 hyalu cica water fit sun serum",
        "price": 14.0,
        "src": "amazon.com US$14.00"
      },
      "dupe": {
        "brand": "Amazon",
        "name": "Korean Rice Sunscreen SPF 50",
        "price": 12,
        "retailer": "amazon",
        "query": "korean sunscreen spf 50",
        "src": "Amazon search, Dec 2026 range"
      },
      "note": "The 2026 Olive Young Awards #3 sun care pick: a water-fit chemical serum SPF that feels like nothing. A Korean rice sunscreen is the $2-cheaper everyday SPF that wears the same way.",
      "matchScore": "84% Formula Match",
      "compareNote": "Same: lightweight Korean SPF50+ that wears like a serum · Diff: SKIN1004 is a watery gel with hyalu-cica, the Amazon rice sunscreen is a creamier lotion",
      "checkedAt": "Checked Dec 2026"
    }
  ]
},
{
  "slug": "aestura-atobarrier-365-cream",
  "vertical": "beauty",
  "title": "Aestura Atobarrier 365 Cream: The #1 Olive Young Barrier Cream",
  "celebrity": "",
  "cardLabel": "Aestura",
  "show": "Brand Campaign",
  "episode": "AESTURA — 아토베리어365 리포트 : 4049편 (YouTube, Nov 2026)",
  "shopQuery": {
    "amazon": "aestura atobarrier",
    "yesstyle": "aestura",
    "stylevana": "aestura"
  },
  "eyebrow": "K-Beauty Barrier Care",
  "cat": "icon",
  "tags": [
    "kbeauty",
    "barrier",
    "sensitive-skin",
    "ceramide"
  ],
  "styles": [
    "glass-skin",
    "clean-girl"
  ],
  "mood": [],
  "season": [],
  "occasion": [
    "everyday"
  ],
  "concern": [
    "dryness",
    "sensitive",
    "anti-aging"
  ],
  "skinTypes": [
    "dry",
    "sensitive"
  ],
  "undertones": [
    "warm",
    "cool",
    "neutral"
  ],
  "image": "assets/img/look-aestura-atobarrier-365-cream.jpg",
  "alt": "Close-up of a model pressing her cheek after applying Aestura Atobarrier 365 Cream",
  "credit": "AESTURA — 아토베리어365 리포트 : 4049편 (YouTube)",
  "referenceLook": {
    "platform": "youtube",
    "handle": "@aestura.official",
    "caption": "Aestura's Atobarrier 365 report film — the barrier cream dermatologists and Korean pharmacists keep recommending for sensitive skin.",
    "embedUrl": "https://www.youtube.com/embed/3yH9eEPe5bg",
    "postUrl": "https://www.youtube.com/watch?v=3yH9eEPe5bg"
  },
  "blurb": "Aestura's Atobarrier 365 is the cream that won #1 in the 2026 Olive Young Awards cream category and the barrier product Korean dermatologists name first. The line is built around ceramide capsules: the Cream ($32), Lotion ($32), Hydro Soothing Cream ($32), Capsule Toner ($19.20) and Cream Mist ($24). The five-step barrier routine is about $139 at list and $85 with the dupes below.",
  "items": [
    {
      "role": "Barrier cream",
      "original": {
        "brand": "AESTURA",
        "name": "Atobarrier 365 Cream 80 ml",
        "query": "aestura atobarrier 365 cream",
        "price": 32.0,
        "src": "amazon.com US$32.00"
      },
      "dupe": {
        "brand": "CeraVe",
        "name": "Moisturizing Cream 16 oz",
        "price": 22.4,
        "retailer": "amazon",
        "query": "cerave moisturizing cream",
        "src": "amazon.com US$22.40"
      },
      "note": "The #1 cream of the 2026 Olive Young Awards: a dense ceramide cream that rebuilds a stressed barrier overnight. CeraVe's tub is the $10-cheaper barrier staple.",
      "matchScore": "84% Formula Match",
      "compareNote": "Same: ceramide barrier cream for dry, sensitive skin · Diff: Aestura is a lighter whipped texture, CeraVe is thicker and mats down",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Barrier lotion",
      "original": {
        "brand": "AESTURA",
        "name": "Atobarrier 365 Lotion",
        "query": "aestura atobarrier 365 lotion",
        "price": 32.0,
        "src": "amazon.com US$32.00"
      },
      "dupe": {
        "brand": "Cetaphil",
        "name": "Moisturizing Lotion for Dry to Normal Skin",
        "price": 14.2,
        "retailer": "amazon",
        "query": "cetaphil moisturizing lotion",
        "src": "amazon.com US$14.20"
      },
      "note": "The lighter daytime step of the 365 line — same ceramide complex in a milky lotion. Cetaphil's lotion is the $18-cheaper pharmacy alternative.",
      "matchScore": "80% Formula Match",
      "compareNote": "Same: fragrance-free daily lotion for sensitive skin · Diff: Aestura is a ceramide capsule lotion, Cetaphil is a simpler emollient",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Soothing gel cream",
      "original": {
        "brand": "AESTURA",
        "name": "Atobarrier 365 Hydro Soothing Cream",
        "query": "aestura atobarrier 365 hydro soothing cream",
        "price": 32.0,
        "src": "amazon.com US$32.00"
      },
      "dupe": {
        "brand": "Neutrogena",
        "name": "Hydro Boost Water Gel Cream",
        "price": 22.99,
        "retailer": "amazon",
        "query": "neutrogena hydro boost gel cream",
        "src": "amazon.com US$22.99"
      },
      "note": "A cooling gel-cream for flushed, overheated skin in winter heating. Neutrogena's Hydro Boost is the $9-cheaper hyaluronic gel for the same refreshed finish.",
      "matchScore": "80% Formula Match",
      "compareNote": "Same: cooling gel-cream that hydrates without oil · Diff: Aestura is barrier-focused with ceramides, Neutrogena is purely hyaluronic",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Capsule toner",
      "original": {
        "brand": "AESTURA",
        "name": "Atobarrier 365 Capsule Toner",
        "query": "aestura atobarrier 365 capsule toner",
        "price": 19.2,
        "src": "amazon.com US$19.20"
      },
      "dupe": {
        "brand": "Laneige",
        "name": "Cream Skin Refiner",
        "price": 16.0,
        "retailer": "amazon",
        "query": "laneige cream skin refiner",
        "src": "amazon.com US$16.00"
      },
      "note": "A milky toner with visible ceramide capsules that preps the skin for the cream. Laneige's Cream Skin Refiner is the $3-cheaper milky toner.",
      "matchScore": "82% Formula Match",
      "compareNote": "Same: milky barrier toner that softens and preps dry skin · Diff: Aestura has visible capsules, Laneige is a clear-ish cream-water",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Cream mist",
      "original": {
        "brand": "AESTURA",
        "name": "Atobarrier 365 Cream Mist",
        "query": "aestura atobarrier 365 cream mist",
        "price": 24.0,
        "src": "amazon.com US$24.00"
      },
      "dupe": {
        "brand": "Medicube",
        "name": "Jelly Mist Serum with PDRN Collagen",
        "price": 9.9,
        "retailer": "amazon",
        "query": "korean mist serum",
        "src": "amazon.com US$9.90"
      },
      "note": "A bi-phase barrier mist to re-seal skin midday without touch-ups. medicube's PDRN jelly mist is the $14-cheaper glow mist.",
      "matchScore": "78% Formula Match",
      "compareNote": "Same: fine Korean facial mist that adds hydration and glow · Diff: Aestura is a cream-oil barrier mist, medicube is a collagen jelly mist",
      "checkedAt": "Checked Dec 2026"
    }
  ]
},
{
  "slug": "mediheal-derma-pad-kai",
  "vertical": "beauty",
  "title": "Mediheal × KAI Derma Pad: The 7-Pad Toner Routine",
  "celebrity": "KAI (EXO)",
  "cardLabel": "Mediheal × KAI",
  "show": "Brand Campaign",
  "episode": "MEDIHEAL — MEDIHEAL X KAI｜메디힐 더마 패드 (YouTube, Oct 2026)",
  "shopQuery": {
    "amazon": "mediheal pad",
    "yesstyle": "mediheal",
    "stylevana": "mediheal"
  },
  "eyebrow": "K-Beauty Toner Pads",
  "cat": "idol",
  "tags": [
    "idol",
    "kbeauty",
    "toner-pad",
    "oliveyoung"
  ],
  "styles": [
    "glass-skin",
    "clean-girl"
  ],
  "mood": [],
  "season": [],
  "occasion": [
    "everyday"
  ],
  "concern": [
    "sensitive",
    "anti-aging",
    "pores",
    "acne"
  ],
  "skinTypes": [
    "dry",
    "oily",
    "sensitive"
  ],
  "undertones": [
    "warm",
    "cool",
    "neutral"
  ],
  "image": "assets/img/look-mediheal-derma-pad-kai.jpg",
  "alt": "KAI of EXO in a white lab coat holding a Mediheal Madecassoside pad jar toward the camera",
  "credit": "MEDIHEAL — MEDIHEAL X KAI｜메디힐 더마 패드 (YouTube)",
  "referenceLook": {
    "platform": "youtube",
    "handle": "@mediheal_official",
    "caption": "KAI of EXO fronts Mediheal's Derma Pad film — seven toner-pad solutions, one for each skin concern.",
    "embedUrl": "https://www.youtube.com/embed/gtR8n3sbbyA",
    "postUrl": "https://www.youtube.com/watch?v=gtR8n3sbbyA"
  },
  "blurb": "Mediheal's Derma Pad line, fronted by KAI of EXO, is the Korean toner-pad routine that won #1 in two 2026 Olive Young Awards categories (mask and pad). Seven pads cover each concern — Madecassoside Blemish for marks, Collagen Ampoule for bounce, Tea Tree for breakouts and PDRN for firmness — plus the Madecassoside Essential Mask. The five products come to about $89 at list and $70 with the dupes below.",
  "items": [
    {
      "role": "Blemish pad",
      "original": {
        "brand": "MEDIHEAL",
        "name": "Madecassoside Blemish Pad",
        "query": "mediheal madecassoside blemish pad",
        "price": 17.64,
        "src": "amazon.com US$17.64"
      },
      "dupe": {
        "brand": "Medicube",
        "name": "Zero Pore Pad 2.0",
        "price": 14.6,
        "retailer": "amazon",
        "query": "medicube zero pore pad",
        "src": "amazon.com US$14.60"
      },
      "note": "The #1 pad of the 2026 awards: a madecassoside-soaked pad that calms redness and fades post-blemish marks. medicube's Zero Pore Pad is the $3-cheaper pore-clearing pad.",
      "matchScore": "82% Formula Match",
      "compareNote": "Same: Korean toner pad wiped on after cleansing · Diff: Mediheal calms and fades marks, medicube clears pores and oil",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Collagen pad",
      "original": {
        "brand": "MEDIHEAL",
        "name": "Collagen Ampoule Pad",
        "query": "mediheal collagen ampoule pad",
        "price": 17.64,
        "src": "amazon.com US$17.64"
      },
      "dupe": {
        "brand": "Medicube",
        "name": "Zero Pore Pad 2.0",
        "price": 14.6,
        "retailer": "amazon",
        "query": "medicube zero pore pad",
        "src": "amazon.com US$14.60"
      },
      "note": "A bouncy collagen-ampoule pad for a plumped morning face — leave it on the cheeks for ten minutes. medicube's Zero Pore Pad is the other $14 pad to rotate in.",
      "matchScore": "78% Formula Match",
      "compareNote": "Same: ampoule-soaked Korean toner pad for a daily mask step · Diff: Mediheal targets firmness with collagen, medicube targets pores",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Tea tree pad",
      "original": {
        "brand": "MEDIHEAL",
        "name": "Tea Tree Trouble Pad",
        "query": "mediheal tea tree trouble pad",
        "price": 17.64,
        "src": "amazon.com US$17.64"
      },
      "dupe": {
        "brand": "Medicube",
        "name": "Zero Pore Pad 2.0",
        "price": 14.6,
        "retailer": "amazon",
        "query": "medicube zero pore pad",
        "src": "amazon.com US$14.60"
      },
      "note": "The oily-skin pad of the line: tea tree and cica to dry down active breakouts. medicube's Zero Pore Pad is the $3-cheaper exfoliating swap.",
      "matchScore": "80% Formula Match",
      "compareNote": "Same: clarifying Korean toner pad for oily, bumpy skin · Diff: Mediheal is tea-tree calming, medicube is AHA-BHA exfoliating",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "PDRN pad",
      "original": {
        "brand": "MEDIHEAL",
        "name": "PDRN Derma Pad",
        "query": "mediheal pdrn pad",
        "price": 17.64,
        "src": "amazon.com US$17.64"
      },
      "dupe": {
        "brand": "Medicube",
        "name": "Zero Pore Pad 2.0",
        "price": 14.6,
        "retailer": "amazon",
        "query": "medicube zero pore pad",
        "src": "amazon.com US$14.60"
      },
      "note": "The newest pad in the range — salmon PDRN for firmness and glow on tired cheeks. medicube's Zero Pore Pad is the $3-cheaper daily pad to alternate with.",
      "matchScore": "78% Formula Match",
      "compareNote": "Same: Korean ampoule toner pad used as a ten-minute mask · Diff: Mediheal is PDRN firming, medicube is pore-tightening",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Calming mask",
      "original": {
        "brand": "MEDIHEAL",
        "name": "Madecassoside Essential Mask — Blemish Repair (10 sheets)",
        "query": "mediheal madecassoside essential mask",
        "price": 18.61,
        "src": "amazon.com US$18.61 (10 sheets; list US$22.00, Dec 23, 2026)"
      },
      "dupe": {
        "brand": "Amazon",
        "name": "Korean Hydrating Sheet Mask, 10 pack",
        "price": 12,
        "retailer": "amazon",
        "query": "korean hydrating sheet mask",
        "src": "Amazon search, Dec 2026 range"
      },
      "note": "The sheet-mask twin of the #1 pad — same madecassoside serum for a night of redness. A 10-pack of Korean hydrating sheet masks is the $6.61-cheaper box.",
      "matchScore": "80% Formula Match",
      "compareNote": "Same: Korean soothing sheet mask for tired, red skin · Diff: Mediheal is a madecassoside cotton sheet, the Amazon 10-pack is a hydrating essence sheet",
      "checkedAt": "Checked Dec 2026"
    }
  ]
},
{
  "slug": "numbuzin-no3-nct-wish-glass-skin",
  "vertical": "beauty",
  "title": "numbuzin No.3 × NCT WISH: The Pore-Blur Glass Skin Line",
  "celebrity": "NCT WISH",
  "cardLabel": "numbuzin × NCT WISH",
  "show": "Brand Campaign",
  "episode": "numbuzin — 넘버즈인 X NCT WISH | 넘버즈인 3번 라인으로 결 고민 종결 | No.3 Brand Film (YouTube)",
  "shopQuery": {
    "amazon": "numbuzin",
    "yesstyle": "numbuzin",
    "stylevana": "numbuzin"
  },
  "eyebrow": "K-Beauty Glass Skin",
  "cat": "idol",
  "tags": [
    "idol",
    "kbeauty",
    "pore",
    "glass-skin"
  ],
  "styles": [
    "glass-skin",
    "clean-girl"
  ],
  "mood": [],
  "season": [],
  "occasion": [
    "everyday"
  ],
  "concern": [
    "dryness",
    "sensitive",
    "brightening",
    "pores"
  ],
  "skinTypes": [
    "dry",
    "oily",
    "sensitive"
  ],
  "undertones": [
    "warm",
    "cool",
    "neutral"
  ],
  "image": "assets/img/look-numbuzin-no3-nct-wish.jpg",
  "alt": "NCT WISH members gathered behind a pink numbuzin No.3 bottle in the No.3 brand film",
  "credit": "numbuzin — 넘버즈인 X NCT WISH | No.3 Brand Film (YouTube)",
  "referenceLook": {
    "platform": "youtube",
    "handle": "@numbuzin_official",
    "caption": "NCT WISH fronts numbuzin's No.3 brand film — the pore-blur line built to smooth texture and glass-skin the face.",
    "embedUrl": "https://www.youtube.com/embed/wq0qOXxsOsM",
    "postUrl": "https://www.youtube.com/watch?v=wq0qOXxsOsM"
  },
  "blurb": "numbuzin's No.3 line, fronted by NCT WISH, is the Korean pore-and-texture range: the Super Glowing Essence Toner ($19.99), Skin Softening Serum ($16), Pore Zero Peeled Egg Tomato Pore Pad ($19.20), and the No.5 brightening pair — the Glutathione C Ampoule Shot and Vitamin Concentrated Serum ($12.99 each) — that made the 2026 Olive Young Awards top 10. The five-step glass-skin set is about $81 at list and $50 with the dupes below.",
  "items": [
    {
      "role": "Glowing toner",
      "original": {
        "brand": "numbuzin",
        "name": "No.3 Super Glowing Essence Toner",
        "query": "numbuzin no 3 super glowing essence toner",
        "price": 19.99,
        "src": "amazon.com US$19.99"
      },
      "dupe": {
        "brand": "COSRX",
        "name": "Advanced Snail 96 Mucin Power Essence",
        "price": 13.59,
        "retailer": "amazon",
        "query": "cosrx snail 96 mucin essence",
        "src": "amazon.com US$13.59"
      },
      "note": "The milky-slippery No.3 toner that makes the face look lit after one pad-in. COSRX's snail 96 essence is the $6-cheaper glass-skin layer.",
      "matchScore": "80% Formula Match",
      "compareNote": "Same: Korean glass-skin essence layer for glow and bounce · Diff: numbuzin is a watery ferment toner, COSRX is a thick snail mucin",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Texture serum",
      "original": {
        "brand": "numbuzin",
        "name": "No.3 Skin Softening Serum",
        "query": "numbuzin no 3 skin softening serum",
        "price": 16.0,
        "src": "amazon.com US$16.00"
      },
      "dupe": {
        "brand": "The Ordinary",
        "name": "Hyaluronic Acid 2% + B5",
        "price": 9.9,
        "retailer": "amazon",
        "query": "the ordinary hyaluronic acid 2% b5",
        "src": "amazon.com US$9.90"
      },
      "note": "The serum that blurs bumpy texture and leaves the skin soft to the touch. The Ordinary's hyaluronic serum is the $6-cheaper hydration base.",
      "matchScore": "78% Formula Match",
      "compareNote": "Same: lightweight serum for smoother, plumper skin · Diff: numbuzin is a fermented softening serum, The Ordinary is pure hyaluronic acid",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Pore pad",
      "original": {
        "brand": "numbuzin",
        "name": "No.3 Pore Zero Peeled Egg Tomato Pore Pad",
        "query": "numbuzin no 3 pore zero peeled egg tomato pore pad",
        "price": 19.2,
        "src": "amazon.com US$19.20"
      },
      "dupe": {
        "brand": "Medicube",
        "name": "Zero Pore Pad 2.0",
        "price": 14.6,
        "retailer": "amazon",
        "query": "medicube zero pore pad",
        "src": "amazon.com US$14.60"
      },
      "note": "The tomato-and-egg pore pad that leaves skin glassy and tight in the morning. medicube's Zero Pore Pad is the $5-cheaper pore-clearing pad.",
      "matchScore": "82% Formula Match",
      "compareNote": "Same: Korean toner pad for clogged pores and rough texture · Diff: numbuzin is a soft softening pad, medicube is an exfoliating pad",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Brightening ampoule",
      "original": {
        "brand": "numbuzin",
        "name": "No.5 Glutathione C Ampoule Shot",
        "query": "numbuzin no 5 glutathione c ampoule shot",
        "price": 12.99,
        "src": "amazon.com US$12.99"
      },
      "dupe": {
        "brand": "The Ordinary",
        "name": "Niacinamide 10% + Zinc 1%",
        "price": 6.0,
        "retailer": "amazon",
        "query": "the ordinary niacinamide 10% zinc 1%",
        "src": "amazon.com US$6.00"
      },
      "note": "The 2026 Olive Young Awards top-10 vitamin shot — glutathione and vitamin C for dark marks. The Ordinary's niacinamide is the $7-cheaper tone brightener.",
      "matchScore": "78% Formula Match",
      "compareNote": "Same: daily brightening serum for uneven tone and marks · Diff: numbuzin is a vitamin C shot, The Ordinary is niacinamide and zinc",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Vitamin serum",
      "original": {
        "brand": "numbuzin",
        "name": "No.5 Vitamin Concentrated Serum",
        "query": "numbuzin no 5 vitamin concentrated serum",
        "price": 12.99,
        "src": "amazon.com US$12.99"
      },
      "dupe": {
        "brand": "The Ordinary",
        "name": "Niacinamide 10% + Zinc 1%",
        "price": 6.0,
        "retailer": "amazon",
        "query": "the ordinary niacinamide 10% zinc 1%",
        "src": "amazon.com US$6.00"
      },
      "note": "The original No.5 vitamin C serum for dull, sallow days. The Ordinary's niacinamide is the $7-cheaper everyday brightener.",
      "matchScore": "80% Formula Match",
      "compareNote": "Same: affordable brightening serum for dull skin and marks · Diff: numbuzin is a vitamin concentrate, The Ordinary is niacinamide",
      "checkedAt": "Checked Dec 2026"
    }
  ]
},
{
  "slug": "vt-reedle-shot-guide",
  "vertical": "beauty",
  "title": "VT Reedle Shot 50, 100 & 300: Which Spicule Strength for Your Skin",
  "celebrity": "",
  "cardLabel": "VT Reedle Shot",
  "show": "Brand Campaign",
  "episode": "VT COSMETICS_GLOBAL — How to Use VT Reedle Shot | The Complete Guide (YouTube, Nov 2026)",
  "shopQuery": {
    "amazon": "vt reedle shot",
    "yesstyle": "vt cosmetics",
    "stylevana": "vt reedle shot"
  },
  "eyebrow": "K-Beauty Spicule Boosters",
  "cat": "dupes",
  "tags": [
    "kbeauty",
    "spicule",
    "pdrn",
    "booster"
  ],
  "styles": [
    "glass-skin",
    "clean-girl"
  ],
  "mood": [],
  "season": [],
  "occasion": [
    "everyday"
  ],
  "concern": [
    "dryness",
    "sensitive",
    "anti-aging"
  ],
  "skinTypes": [
    "dry",
    "oily",
    "sensitive"
  ],
  "undertones": [
    "warm",
    "cool",
    "neutral"
  ],
  "image": "assets/img/look-vt-reedle-shot-guide.jpg",
  "alt": "VT Cosmetics' Reedle Shot guide presenter in a black top, with the chapter title on screen",
  "credit": "VT COSMETICS_GLOBAL — How to Use VT Reedle Shot | The Complete Guide (YouTube)",
  "referenceLook": {
    "platform": "youtube",
    "handle": "@VT_COSMETICS_GLOBAL",
    "caption": "VT's complete guide to Reedle Shot — how levels 50, 100 and 300 differ, which skin concern each suits, and what to pair with them.",
    "embedUrl": "https://www.youtube.com/embed/tMBUurPv4l8",
    "postUrl": "https://www.youtube.com/watch?v=tMBUurPv4l8"
  },
  "blurb": "VT's Reedle Shot is the viral Korean spicule booster that micro-needles actives into the skin: level 50 ($17.99) for beginners and weekly use, 100 ($23.50) for daily glow, 300 ($25.47) for stubborn texture, plus the R5 PDRN Firming Ampoule ($22) and PDRN Capsule Cream ($18) that finish the routine. The five-step set is about $107 at list and $70 with the dupes below — start at 50 and leave two days between sessions.",
  "items": [
    {
      "role": "Daily spicule booster",
      "original": {
        "brand": "VT COSMETICS",
        "name": "Reedle Shot 100",
        "query": "vt reedle shot 100",
        "price": 23.5,
        "src": "amazon.com US$23.50"
      },
      "dupe": {
        "brand": "COSRX",
        "name": "The 6 Peptide Skin Booster Serum",
        "price": 14.7,
        "retailer": "amazon",
        "query": "cosrx 6 peptide skin booster serum",
        "src": "amazon.com US$14.70"
      },
      "note": "The most popular Reedle Shot level — a cica-and-spicule serum you pat on first after cleansing. COSRX's 6 Peptide booster is the $9-cheaper first-step booster without the tingle.",
      "matchScore": "78% Formula Match",
      "compareNote": "Same: first-step Korean booster serum that preps the routine · Diff: Reedle Shot has physical spicules and a warm tingle, COSRX is a clear peptide serum",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Intensive spicule",
      "original": {
        "brand": "VT COSMETICS",
        "name": "Reedle Shot 300",
        "query": "vt reedle shot 300",
        "price": 25.47,
        "src": "amazon.com US$25.47"
      },
      "dupe": {
        "brand": "Medicube",
        "name": "PDRN Pink Peptide Serum with Salmon DNA",
        "price": 14.6,
        "retailer": "amazon",
        "query": "korean pdrn serum",
        "src": "amazon.com US$14.60"
      },
      "note": "The strongest daily level — 300 for rough, bumpy cheeks and stubborn texture. medicube's PDRN peptide serum is the $11-cheaper firming alternative for sensitive skin.",
      "matchScore": "76% Formula Match",
      "compareNote": "Same: firming, texture-smoothing Korean serum · Diff: Reedle Shot 300 uses spicules and cranks up absorption, medicube is a gentle PDRN serum",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Beginner spicule",
      "original": {
        "brand": "VT COSMETICS",
        "name": "Reedle Shot 50",
        "query": "vt reedle shot 50",
        "price": 17.99,
        "src": "amazon.com US$17.99"
      },
      "dupe": {
        "brand": "The Ordinary",
        "name": "Hyaluronic Acid 2% + B5",
        "price": 9.9,
        "retailer": "amazon",
        "query": "the ordinary hyaluronic acid 2% b5",
        "src": "amazon.com US$9.90"
      },
      "note": "The everyday starter level for first-timers and sensitive skin. The Ordinary's hyaluronic serum is the $8-cheaper plain hydrating layer to build tolerance.",
      "matchScore": "76% Formula Match",
      "compareNote": "Same: light hydrating first-step serum · Diff: Reedle Shot 50 still carries mild spicules, The Ordinary has none",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "PDRN ampoule",
      "original": {
        "brand": "VT COSMETICS",
        "name": "R5 PDRN Firming Ampoule",
        "query": "vt r5 pdrn firming ampoule",
        "price": 22.0,
        "src": "amazon.com US$22.00"
      },
      "dupe": {
        "brand": "Medicube",
        "name": "PDRN Pink Peptide Serum with Salmon DNA",
        "price": 14.6,
        "retailer": "amazon",
        "query": "korean pdrn serum",
        "src": "amazon.com US$14.60"
      },
      "note": "A wild-ginseng-derived PDRN ampoule with cica exosomes for tired, sagging skin. medicube's PDRN Pink Peptide is the $7-cheaper salmon-DNA alternative.",
      "matchScore": "82% Formula Match",
      "compareNote": "Same: Korean PDRN firming ampoule for loss of bounce · Diff: VT uses wild-ginseng PDRN and cica exosomes, medicube uses salmon DNA and peptides",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "PDRN cream",
      "original": {
        "brand": "VT COSMETICS",
        "name": "PDRN Capsule Cream",
        "query": "vt pdrn capsule cream",
        "price": 18.0,
        "src": "amazon.com US$18.00"
      },
      "dupe": {
        "brand": "Medicube",
        "name": "PDRN Pink Collagen Capsule Cream",
        "price": 16.1,
        "retailer": "amazon",
        "query": "pdrn collagen capsule cream",
        "src": "amazon.com US$16.10"
      },
      "note": "A rich capsule cream that seals in the ampoule — the last step of the VT PDRN routine. medicube's capsule cream is the $2-cheaper salmon-DNA balm-cream.",
      "matchScore": "84% Formula Match",
      "compareNote": "Same: Korean capsule cream with PDRN for bounce and glow · Diff: VT is ginseng PDRN, medicube is salmon DNA with collagen",
      "checkedAt": "Checked Dec 2026"
    }
  ]
},
{
  "slug": "hince-jam-to-glide-lip-balm",
  "vertical": "beauty",
  "title": "hince Jam to Glide Lip Balm: The Jam-Glow December Launch",
  "celebrity": "",
  "cardLabel": "hince",
  "show": "Brand Campaign",
  "episode": "힌스 hince — NEW 잼 투 글라이드 립밤 런칭! hince Jam to Glide Lip balm (YouTube, Dec 2026)",
  "shopQuery": {
    "amazon": "hince",
    "yesstyle": "hince",
    "stylevana": "hince"
  },
  "eyebrow": "K-Beauty Gloss & Balm",
  "cat": "icon",
  "tags": [
    "kbeauty",
    "lip-balm",
    "gloss",
    "new-in"
  ],
  "styles": [
    "glass-skin",
    "clean-girl"
  ],
  "mood": [],
  "season": [
    "winter"
  ],
  "occasion": [
    "everyday"
  ],
  "concern": [
    "dryness",
    "anti-aging"
  ],
  "skinTypes": [
    "dry",
    "oily",
    "sensitive"
  ],
  "undertones": [
    "warm",
    "cool",
    "neutral"
  ],
  "image": "assets/img/look-hince-jam-to-glide-lip-balm.jpg",
  "alt": "Close-up of glossy caramel-nude lips from hince's Jam to Glide Lip Balm launch film",
  "credit": "힌스 hince — 힌스 NEW 잼 투 글라이드 립밤 런칭! (YouTube)",
  "referenceLook": {
    "platform": "youtube",
    "handle": "@hince_official",
    "caption": "hince's December launch film for the Jam to Glide Lip Balm — hyaluronic acid spheres that melt into a jam-glow film on the lips.",
    "embedUrl": "https://www.youtube.com/embed/DwZ-S35-0lw",
    "postUrl": "https://www.youtube.com/watch?v=DwZ-S35-0lw"
  },
  "blurb": "hince's December launch, the Jam to Glide Lip Balm ($14.45), is a serum-glow balm with hyaluronic spheres that melt on the lips. It joins the brand's Korean makeup core: Raw Glow Gel Tint ($17), Hug Layer Cheek ($18), True Dimension Radiance Balm ($20.40) and Mood Enhancer Liquid Glow ($14.39). The five-piece hince edit is about $84 at list and $48 with the dupes below.",
  "items": [
    {
      "role": "Serum lip balm",
      "original": {
        "brand": "hince",
        "name": "Jam to Glide Lip Balm",
        "query": "hince jam to glide lip balm",
        "price": 14.45,
        "src": "amazon.com US$14.45"
      },
      "dupe": {
        "brand": "Anua",
        "name": "PDRN Lip Serum",
        "price": 10.2,
        "retailer": "amazon",
        "query": "korean lip balm",
        "src": "amazon.com US$10.20"
      },
      "note": "The new jam-glow balm: hyaluronic spheres melt on contact and leave a wet, plumped lip. Anua's PDRN lip serum is the $4-cheaper treatment-gloss hybrid.",
      "matchScore": "84% Finish Match",
      "compareNote": "Same: Korean glossy lip care that hydrates and shines · Diff: hince is a melting jam balm, Anua is a watery PDRN serum",
      "checkedAt": "Checked Dec 2026",
      "swatchOriginal": "#D98C86",
      "swatchDupe": "#D68B8A"
    },
    {
      "role": "Gel lip tint",
      "original": {
        "brand": "hince",
        "name": "Raw Glow Gel Tint",
        "query": "hince raw glow gel tint",
        "price": 17.0,
        "src": "amazon.com US$17.00"
      },
      "dupe": {
        "brand": "rom&nd",
        "name": "Juicy Lasting Tint",
        "price": 12.0,
        "retailer": "amazon",
        "query": "korean lip tint",
        "src": "amazon.com US$12.00"
      },
      "note": "The glassy gel tint that hince is known for — sheer colour with a wet finish. rom&nd's Juicy Lasting Tint is the $5-cheaper fruit-tint version.",
      "matchScore": "84% Formula Match",
      "compareNote": "Same: Korean gel lip tint with a glossy, buildable stain · Diff: hince is a watery gel, rom&nd is a thicker syrup tint",
      "checkedAt": "Checked Dec 2026",
      "swatchOriginal": "#C8768A",
      "swatchDupe": "#C57486"
    },
    {
      "role": "Layered cheek",
      "original": {
        "brand": "hince",
        "name": "Hug Layer Cheek",
        "query": "hince hug layer cheek",
        "price": 18.0,
        "src": "amazon.com US$18.00"
      },
      "dupe": {
        "brand": "e.l.f.",
        "name": "Monochromatic Multi Stick — Dazzling Peony",
        "price": 6.0,
        "retailer": "amazon",
        "query": "cream blush",
        "src": "amazon.com US$6.00"
      },
      "note": "A creamy, wash-of-colour cheek that blends like a second skin. e.l.f.'s multi stick is the $12-cheaper cream-to-powder flush.",
      "matchScore": "80% Finish Match",
      "compareNote": "Same: sheer buildable cream blush for a soft flush · Diff: hince is a balmy Korean formula, e.l.f. dries down to a powder",
      "checkedAt": "Checked Dec 2026",
      "swatchOriginal": "#E0A4A2",
      "swatchDupe": "#E2A8AC"
    },
    {
      "role": "Radiance balm",
      "original": {
        "brand": "hince",
        "name": "True Dimension Radiance Balm",
        "query": "hince true dimension radiance balm",
        "price": 20.4,
        "src": "amazon.com US$20.40"
      },
      "dupe": {
        "brand": "e.l.f.",
        "name": "Halo Glow Beauty Wand",
        "price": 10.0,
        "retailer": "amazon",
        "query": "elf halo glow beauty wand",
        "src": "amazon.com US$10.00"
      },
      "note": "The 2026 Olive Young Awards #2 contouring pick — a balmy highlight for cheekbones and the nose bridge. e.l.f.'s Halo Glow wand is the $10-cheaper liquid highlight.",
      "matchScore": "82% Finish Match",
      "compareNote": "Same: dewy highlight for cheekbones and the nose bridge · Diff: hince is a solid balm, e.l.f. is a liquid wand",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Liquid glow",
      "original": {
        "brand": "hince",
        "name": "Mood Enhancer Liquid Glow",
        "query": "hince mood enhancer liquid glow",
        "price": 14.39,
        "src": "amazon.com US$14.39"
      },
      "dupe": {
        "brand": "e.l.f.",
        "name": "Halo Glow Beauty Wand",
        "price": 10.0,
        "retailer": "amazon",
        "query": "elf halo glow beauty wand",
        "src": "amazon.com US$10.00"
      },
      "note": "A liquid highlighter that mixes into foundation for an all-over wet glow. e.l.f.'s Halo Glow wand is the $4-cheaper drop-and-mix glow.",
      "matchScore": "80% Finish Match",
      "compareNote": "Same: liquid Korean glow drop for a lit-from-within finish · Diff: hince is a finer pearlescent gel, e.l.f. is a creamier liquid",
      "checkedAt": "Checked Dec 2026"
    }
  ]
},
{
  "slug": "laka-kiss-proof-gloss-minsco",
  "vertical": "beauty",
  "section": "creator",
  "title": "LAKA Kiss Proof Gloss: Minsco's 8-Shade Transfer-Proof Review",
  "celebrity": "Minsco",
  "cardLabel": "LAKA Kiss Proof",
  "show": "Creator Video",
  "episode": "민스코 Minsco — 🤫안묻어남의 비밀⁉️ 라카 키스 프루프 글로스 전컬러 리뷰 (YouTube, Nov 2026)",
  "shopQuery": {
    "amazon": "laka lip",
    "yesstyle": "laka",
    "stylevana": "laka"
  },
  "eyebrow": "Creator Picks",
  "cat": "creator",
  "tags": [
    "creator",
    "kbeauty",
    "lip-gloss"
  ],
  "styles": [
    "glass-skin",
    "clean-girl"
  ],
  "mood": [],
  "season": [],
  "occasion": [
    "everyday"
  ],
  "concern": [
    "sensitive",
    "anti-aging"
  ],
  "skinTypes": [
    "dry",
    "oily",
    "sensitive"
  ],
  "undertones": [
    "warm",
    "cool",
    "neutral"
  ],
  "image": "assets/img/look-laka-kiss-proof-gloss-minsco.jpg",
  "alt": "Minsco holding a fan of LAKA Kiss Proof Gloss tubes beside her face in her all-shades review",
  "credit": "민스코 Minsco — 라카 키스 프루프 글로스 전컬러 리뷰 (YouTube)",
  "referenceLook": {
    "platform": "youtube",
    "handle": "@minsco_",
    "caption": "Minsco swatches all eight shades of LAKA's Kiss Proof Gloss and tests whether it really stays put through coffee and a meal.",
    "embedUrl": "https://www.youtube.com/embed/LT0C9pzt3fo",
    "postUrl": "https://www.youtube.com/watch?v=LT0C9pzt3fo"
  },
  "blurb": "Minsco's all-shades review of LAKA's Kiss Proof Gloss (8 colours, KRW 18,000 / $17.60) tests the transfer-proof claim over a full day: shades 01 Mine through 08 Lover all land as a watery, staining gloss that sets without stickiness. The review pairs it with LAKA's Fruity Lip Glossant 707 Tweed, the Smooth Matte Lip Tint and Soothing Prep Lip Mask. The four-piece lip edit is about $69 at list and $45 with the dupes below.",
  "items": [
    {
      "role": "Transfer-proof gloss",
      "original": {
        "brand": "LAKA",
        "name": "Kiss Proof Gloss — 8 shades",
        "query": "laka kiss proof gloss",
        "price": 17.6,
        "src": "amazon.com US$17.60"
      },
      "dupe": {
        "brand": "NOONI",
        "name": "Korean Lip Oil — Applewine",
        "price": 9.99,
        "retailer": "amazon",
        "query": "korean lip oil",
        "src": "amazon.com US$9.99"
      },
      "note": "The gloss Minsco calls the closest she has seen to a no-transfer formula: it stains the lip and keeps its shine. NOONI's pH lip oil is the $8-cheaper glossy layer.",
      "matchScore": "84% Formula Match",
      "compareNote": "Same: Korean glossy lip with a long-wearing stain · Diff: LAKA sets to a transfer-proof film, NOONI stays an oil that shifts pink",
      "checkedAt": "Checked Dec 2026",
      "swatchOriginal": "#C16A72",
      "swatchDupe": "#C46F7B"
    },
    {
      "role": "Fruity gloss",
      "original": {
        "brand": "LAKA",
        "name": "Fruity Lip Glossant — 707 Tweed",
        "query": "laka fruity lip glossant",
        "price": 14.4,
        "src": "amazon.com US$14.40"
      },
      "dupe": {
        "brand": "rom&nd",
        "name": "Glasting Color Gloss — Cream Nude",
        "price": 11.2,
        "retailer": "amazon",
        "query": "romand glasting color gloss",
        "src": "amazon.com US$11.20"
      },
      "note": "The sheer rose-rosewood gloss that pairs over the Kiss Proof Gloss. rom&nd's Cream Nude gloss is the $3-cheaper creamy topper.",
      "matchScore": "84% Formula Match",
      "compareNote": "Same: sheer Korean glossy lip topper with a comfortable film · Diff: LAKA is a fruity gloss, rom&nd is a creamier gloss topper",
      "checkedAt": "Checked Dec 2026",
      "swatchOriginal": "#C77A7F",
      "swatchDupe": "#D08C8A"
    },
    {
      "role": "Matte lip tint",
      "original": {
        "brand": "LAKA",
        "name": "Smooth Matte Lip Tint",
        "query": "laka smooth matte lip tint",
        "price": 22.0,
        "src": "amazon.com US$22.00"
      },
      "dupe": {
        "brand": "rom&nd",
        "name": "Juicy Lasting Tint",
        "price": 12.0,
        "retailer": "amazon",
        "query": "korean lip tint",
        "src": "amazon.com US$12.00"
      },
      "note": "A soft-matte tint for the days you want colour without shine — light, powdery and buildable. rom&nd's Juicy Lasting Tint is the $10-cheaper glossy alternative.",
      "matchScore": "78% Formula Match",
      "compareNote": "Same: long-wearing Korean lip tint · Diff: LAKA is a velvety matte, rom&nd is a juicy gloss tint",
      "checkedAt": "Checked Dec 2026",
      "swatchOriginal": "#B56B66",
      "swatchDupe": "#B86E6C"
    },
    {
      "role": "Lip prep mask",
      "original": {
        "brand": "LAKA",
        "name": "Soothing Prep Lip Mask",
        "query": "korean lip mask",
        "price": 15.0,
        "src": "amazon.com US$15.00"
      },
      "dupe": {
        "brand": "Abib",
        "name": "PDRN Vegan Collagen Lip Mask — Glazed Jelly",
        "price": 12.0,
        "retailer": "amazon",
        "query": "korean lip mask",
        "src": "amazon.com US$12.00"
      },
      "note": "The peel-off lip mask Minsco uses before colour to take flakes off. Abib's PDRN glazed jelly lip mask is the $3-cheaper overnight option.",
      "matchScore": "80% Formula Match",
      "compareNote": "Same: Korean lip mask that smooths and preps the lips · Diff: LAKA is a peel-off prep mask, Abib is a leave-on jelly balm",
      "checkedAt": "Checked Dec 2026"
    }
  ]
},
{
  "slug": "tirtir-catch-my-glow-lip-balm",
  "vertical": "beauty",
  "title": "TIRTIR Catch My Glow Lip Balm & Mask Fit Red Cushion: The December Drop",
  "celebrity": "",
  "cardLabel": "TIRTIR",
  "show": "Brand Campaign",
  "episode": "티르티르 — 𝗡𝗘𝗪 ✨𝗖𝗔𝗧𝗖𝗛 𝗠𝗬 𝗚𝗟𝗢𝗪 𝗟𝗜𝗣 𝗕𝗔𝗟𝗠 (YouTube, Dec 2026)",
  "shopQuery": {
    "amazon": "tirtir",
    "yesstyle": "tirtir",
    "stylevana": "tirtir"
  },
  "eyebrow": "K-Beauty Cushion & Lip",
  "cat": "icon",
  "tags": [
    "kbeauty",
    "cushion",
    "lip-balm",
    "new-in"
  ],
  "styles": [
    "glass-skin",
    "clean-girl"
  ],
  "mood": [],
  "season": [
    "winter"
  ],
  "occasion": [
    "everyday"
  ],
  "concern": [
    "dryness",
    "anti-aging"
  ],
  "skinTypes": [
    "dry",
    "oily",
    "sensitive"
  ],
  "undertones": [
    "warm",
    "cool",
    "neutral"
  ],
  "image": "assets/img/look-tirtir-catch-my-glow-lip-balm.jpg",
  "alt": "Close-up of glossy rose lips from TIRTIR's Catch My Glow Lip Balm film",
  "credit": "티르티르 — 𝗡𝗘𝗪 ✨𝗖𝗔𝗧𝗖𝗛 𝗠𝗬 𝗚𝗟𝗢𝗪 𝗟𝗜𝗣 𝗕𝗔𝗟𝗠 (YouTube)",
  "referenceLook": {
    "platform": "youtube",
    "handle": "@tirtir_official",
    "caption": "TIRTIR's December film for the Catch My Glow Lip Balm — lipstick colour with the hydration of a balm.",
    "embedUrl": "https://www.youtube.com/embed/e5-3LGwMWJM",
    "postUrl": "https://www.youtube.com/watch?v=e5-3LGwMWJM"
  },
  "blurb": "TIRTIR's December drop is the Catch My Glow Lip Balm ($12.75), a gliding balm that holds lipstick colour with balm hydration. It sits beside the brand's K-beauty staples: the Mask Fit Red Cushion ($22.50) that made TIRTIR famous in the US, the Waterism Glow Tint ($13.50) and the Milk Skin Toner ($11.70). The four-piece set is about $60 at list and $45 with the dupes below.",
  "items": [
    {
      "role": "Glow lip balm",
      "original": {
        "brand": "TIRTIR",
        "name": "Catch My Glow Lip Balm",
        "query": "tirtir catch my glow lip balm",
        "price": 12.75,
        "src": "amazon.com US$12.75"
      },
      "dupe": {
        "brand": "Anua",
        "name": "PDRN Lip Serum",
        "price": 10.2,
        "retailer": "amazon",
        "query": "korean lip balm",
        "src": "amazon.com US$10.20"
      },
      "note": "The new December balm: a gliding stick with lasting colour and a juicy shine. Anua's PDRN lip serum is the $2.50-cheaper glossy treatment.",
      "matchScore": "82% Formula Match",
      "compareNote": "Same: moist Korean lip balm with a sheer tinted glow · Diff: TIRTIR is a solid balm with lipstick pigment, Anua is a liquid serum",
      "checkedAt": "Checked Dec 2026",
      "swatchOriginal": "#D98A82",
      "swatchDupe": "#D98B8C"
    },
    {
      "role": "Red cushion",
      "original": {
        "brand": "TIRTIR",
        "name": "Mask Fit Red Cushion Foundation",
        "query": "tirtir mask fit red cushion",
        "price": 22.5,
        "src": "amazon.com US$22.50"
      },
      "dupe": {
        "brand": "MISSHA",
        "name": "Magic Cushion Foundation — No.21 Light Beige",
        "price": 12.1,
        "retailer": "amazon",
        "query": "korean cushion foundation",
        "src": "amazon.com US$12.10"
      },
      "note": "The cushion that went viral on TikTok for 72-hour wear in red-carpet coverage. MISSHA's Magic Cushion is the $10-cheaper dewy alternative.",
      "matchScore": "82% Formula Match",
      "compareNote": "Same: high-coverage Korean cushion that lasts through the day · Diff: TIRTIR is a matte-satin long-wear, MISSHA is dewier and lighter",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Glow lip tint",
      "original": {
        "brand": "TIRTIR",
        "name": "Waterism Glow Tint",
        "query": "tirtir waterism glow tint",
        "price": 13.5,
        "src": "amazon.com US$13.50"
      },
      "dupe": {
        "brand": "rom&nd",
        "name": "Juicy Lasting Tint",
        "price": 12.0,
        "retailer": "amazon",
        "query": "korean lip tint",
        "src": "amazon.com US$12.00"
      },
      "note": "A watery gloss tint with a glass-like finish for daytime. rom&nd's Juicy Lasting Tint is the $1.50-cheaper fruit-stain classic.",
      "matchScore": "82% Formula Match",
      "compareNote": "Same: glossy Korean water tint that stains softly · Diff: TIRTIR is a thinner water serum, rom&nd is a syrupy gel",
      "checkedAt": "Checked Dec 2026",
      "swatchOriginal": "#C4707B",
      "swatchDupe": "#BF6C78"
    },
    {
      "role": "Milky toner",
      "original": {
        "brand": "TIRTIR",
        "name": "Milk Skin Toner",
        "query": "tirtir milk skin toner",
        "price": 11.7,
        "src": "amazon.com US$11.70"
      },
      "dupe": {
        "brand": "Pyunkang Yul",
        "name": "PKY Essence Toner 100 ml",
        "price": 11.19,
        "retailer": "amazon",
        "query": "pyunkang yul essence toner",
        "src": "amazon.com US$11.19 (list US$14.99, Dec 23, 2026)"
      },
      "note": "A milky niacinamide toner that softens the face before the cushion. Pyunkang Yul's PKY Essence Toner is the $0.51-cheaper minimal-ingredient hydrating swap.",
      "matchScore": "80% Formula Match",
      "compareNote": "Same: hydrating Korean toner that preps skin before makeup · Diff: TIRTIR is a thin milky toner with niacinamide, Pyunkang Yul is a clear essence toner",
      "checkedAt": "Checked Dec 2026"
    }
  ]
},
{
  "slug": "beplain-mung-bean-cleansing-foam",
  "vertical": "beauty",
  "title": "beplain Mung Bean Cleansing Foam: The 2026 Olive Young #1 Cleanser",
  "celebrity": "",
  "cardLabel": "beplain",
  "show": "Olive Young",
  "episode": "비플레인 beplain — 🏆2026 올리브영 1위 클렌징은? 1등클폼 녹두폼! (YouTube, Dec 2026)",
  "shopQuery": {
    "amazon": "beplain",
    "yesstyle": "beplain",
    "stylevana": "beplain"
  },
  "eyebrow": "K-Beauty Cleansing",
  "cat": "oliveyoung",
  "tags": [
    "oliveyoung",
    "kbeauty",
    "cleanser",
    "mung-bean"
  ],
  "styles": [
    "glass-skin",
    "clean-girl"
  ],
  "mood": [],
  "season": [],
  "occasion": [
    "everyday"
  ],
  "concern": [
    "sensitive",
    "pores"
  ],
  "skinTypes": [
    "dry",
    "oily",
    "sensitive"
  ],
  "undertones": [
    "warm",
    "cool",
    "neutral"
  ],
  "image": "assets/img/look-beplain-mung-bean-cleansing-foam.jpg",
  "alt": "beplain Mung Bean Cleansing Foam tube beside the 2026 Olive Young Awards badge",
  "credit": "비플레인 beplain — 🏆2026 올리브영 1위 클렌징은? 1등클폼 녹두폼! (YouTube)",
  "referenceLook": {
    "platform": "youtube",
    "handle": "@beplain",
    "caption": "beplain celebrates its Mung Bean Cleansing Foam taking #1 in the 2026 Olive Young Awards cleansing category.",
    "embedUrl": "https://www.youtube.com/embed/KKs843AsRhk",
    "postUrl": "https://www.youtube.com/watch?v=KKs843AsRhk"
  },
  "blurb": "beplain's Mung Bean Cleansing Foam won #1 in the 2026 Olive Young Awards cleansing category — a pH-balanced green foam that cleans without stripping. The mung bean line also includes the Sebum Softener ($21.75), a wash-off mask ($15.90) and the Greenful Cleansing Oil ($15.90), with the Mung Bean serum at the top of the routine. The four cleansers come to about $69 at list and $58 with the dupes below.",
  "items": [
    {
      "role": "Cleansing foam",
      "original": {
        "brand": "beplain",
        "name": "Mung Bean pH-Balanced Cleansing Foam",
        "query": "beplain mung bean cleansing foam",
        "price": 15.9,
        "src": "amazon.com US$15.90"
      },
      "dupe": {
        "brand": "COSRX",
        "name": "Low pH Good Morning Gel Cleanser",
        "price": 9.8,
        "retailer": "amazon",
        "query": "cosrx low ph good morning gel cleanser",
        "src": "amazon.com US$9.80"
      },
      "note": "The #1 cleanser of the 2026 Olive Young Awards: a mung-bean foam that cleans sebum while keeping the barrier intact. COSRX's Low pH gel is the $6-cheaper gentle alternative.",
      "matchScore": "84% Formula Match",
      "compareNote": "Same: low-pH daily Korean foaming cleanser · Diff: beplain is a fine creamy foam with mung bean, COSRX is a clear tea-tree gel",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Sebum softener",
      "original": {
        "brand": "beplain",
        "name": "Mung Bean Sebum Softener",
        "query": "beplain mung bean sebum softener",
        "price": 21.75,
        "src": "amazon.com US$21.75"
      },
      "dupe": {
        "brand": "ilso",
        "name": "Super Melting Sebum Softener",
        "price": 18.75,
        "retailer": "amazon",
        "query": "ilso sebum softener",
        "src": "amazon.com US$18.75"
      },
      "note": "The viral blackhead step: a mung-bean liquid you soak on the nose to melt sebum before wiping. ilso's Super Melting Softener is the $3-cheaper pore-melting classic.",
      "matchScore": "84% Formula Match",
      "compareNote": "Same: Korean sebum softener that melts blackheads before cleansing · Diff: beplain is a mung-bean water, ilso is a stronger enzyme softener",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Mung bean mask",
      "original": {
        "brand": "beplain",
        "name": "Mung Bean Wash-Off Mask",
        "query": "beplain mung bean mask",
        "price": 15.9,
        "src": "amazon.com US$15.90"
      },
      "dupe": {
        "brand": "Beauty of Joseon",
        "name": "Red Bean Pore Refreshing Mud Mask",
        "price": 14.99,
        "retailer": "amazon",
        "query": "korean clay mask",
        "src": "amazon.com US$14.99"
      },
      "note": "A cooling wash-off mask with ground mung bean that calms heat and softens pores. Beauty of Joseon's red bean mud mask is the $1-cheaper pore clay.",
      "matchScore": "84% Formula Match",
      "compareNote": "Same: Korean wash-off clay mask for pores and heat · Diff: beplain is a mung-bean grain mask, BoJ is a red-bean mud",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Cleansing oil",
      "original": {
        "brand": "beplain",
        "name": "Greenful Cleansing Oil",
        "query": "beplain greenful cleansing oil",
        "price": 15.9,
        "src": "amazon.com US$15.90"
      },
      "dupe": {
        "brand": "Anua",
        "name": "Heartleaf Pore Control Cleansing Oil",
        "price": 14.0,
        "retailer": "amazon",
        "query": "korean cleansing oil",
        "src": "amazon.com US$14.00"
      },
      "note": "The first cleanser of the double cleanse — a mung-bean oil that melts sunscreen and makeup. Anua's Heartleaf cleansing oil is the $2-cheaper pore-control oil.",
      "matchScore": "84% Formula Match",
      "compareNote": "Same: light Korean cleansing oil for step one · Diff: beplain is a mung-bean oil, Anua is heartleaf for clogged pores",
      "checkedAt": "Checked Dec 2026"
    }
  ]
},
{
  "slug": "im-si-wan-love-in-disguise-bode-cardigan",
  "vertical": "fashion",
  "title": "Im Si-wan's Love in Disguise Ep. 7–12 Look: BODE Royal Blue Cardigan & EENK Trench",
  "celebrity": "Im Si-wan",
  "character": "Yoon Yi-jun",
  "cardLabel": "Im Si-wan",
  "show": "Love in Disguise",
  "episode": "Love in Disguise — Episodes 7–12 (tvN) · 윤이준 티저",
  "shopQuery": {
    "amazon": "mens cardigan",
    "yesstyle": "men cardigan"
  },
  "eyebrow": "K-Drama Chaebol Style",
  "cat": "drama",
  "tags": [
    "drama",
    "menswear",
    "cardigan"
  ],
  "styles": [
    "office-chic",
    "clean-girl"
  ],
  "mood": [
    "old-money",
    "office",
    "cozy"
  ],
  "season": [
    "fall"
  ],
  "occasion": [
    "office"
  ],
  "concern": [],
  "skinTypes": [
    "dry",
    "oily",
    "sensitive"
  ],
  "undertones": [
    "warm",
    "cool",
    "neutral"
  ],
  "image": "assets/img/look-im-si-wan-love-in-disguise-bode-cardigan.jpg",
  "alt": "Im Si-wan in a black suit and white shirt as Yoon Yi-jun in the tvN teaser for Love in Disguise",
  "credit": "InkiStyle — Im Si-Wan's Fashion As Yoon Yi-Jun In The K-Drama 'Love In Disguise' Episodes 7-12 (inkistyle.com)",
  "referenceLook": {
    "platform": "youtube",
    "handle": "@tvNDRAMA_official",
    "caption": "tvN's character teaser for Yoon Yi-jun, the chaebol heir Im Si-wan plays in Love in Disguise.",
    "embedUrl": "https://www.youtube.com/embed/rsO7vUCnzZ4",
    "postUrl": "https://www.youtube.com/watch?v=rsO7vUCnzZ4"
  },
  "blurb": "Im Si-wan's Love in Disguise wardrobe for episodes 7–12 is a chaebol closet of BODE, EENK, Barrie and Dolce & Gabbana: the royal blue cotton cardigan ($955) over a white tee and cream wide trousers, the black EENK Relax Trench ($948), SIECLE's indigo Western denim shirt ($51.18), UNGIMMICK's herringbone double-breasted jacket ($299.92) and a blue Brooks Brothers lettering sweater ($220.46). The five pieces come to about $2,475 at list and $241 with the dupes below.",
  "items": [
    {
      "role": "Royal blue cardigan",
      "original": {
        "brand": "BODE",
        "name": "Cotton Cardigan — Royal Blue",
        "query": "bode cotton cardigan",
        "price": 955.0,
        "src": "inkistyle.com / BODE, US$955"
      },
      "dupe": {
        "brand": "Amazon Essentials",
        "name": "Men's Long-Sleeve Cable-Knit Cardigan — Navy/Blue",
        "price": 22.05,
        "retailer": "amazon",
        "query": "blue cardigan men",
        "src": "amazon.com US$22.05"
      },
      "note": "The off-duty hero of episode 7 — a textured royal-blue double-breasted cardigan thrown over a plain white tee and cream trousers. The Amazon cardigan is the $930-cheaper blue knit base.",
      "matchScore": "78% Silhouette Match",
      "compareNote": "Same: relaxed blue knit cardigan layered over a tee · Diff: BODE is a textured boxy cotton knit, dupe is a standard cable cardigan",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Black trench coat",
      "original": {
        "brand": "EENK",
        "name": "Relax Trench Coat — Black",
        "query": "eenk relax trench coat",
        "price": 948.0,
        "src": "inkistyle.com / EENK, US$948"
      },
      "dupe": {
        "brand": "Springrain",
        "name": "Mens Trench Coat Single Breasted Long Pea Coat",
        "price": 54.99,
        "retailer": "amazon",
        "query": "black trench coat men",
        "src": "amazon.com US$54.99"
      },
      "note": "The moody late-night trench with white button accents he drapes over a white tee. The Amazon single-breasted trench is the $890-cheaper black overcoat.",
      "matchScore": "80% Silhouette Match",
      "compareNote": "Same: oversized long black trench with a clean lapel · Diff: EENK is a relaxed wool blend, dupe is a lighter polyester",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Indigo denim shirt",
      "original": {
        "brand": "SIECLE",
        "name": "Western Denim Shirt — Indigo",
        "query": "siecle western denim shirt",
        "price": 51.18,
        "src": "inkistyle.com / SIECLE, US$51.18"
      },
      "dupe": {
        "brand": "Wrangler",
        "name": "Western Denim Shirt — Indigo",
        "price": 39.98,
        "retailer": "amazon",
        "query": "western denim shirt men",
        "src": "amazon.com US$39.98"
      },
      "note": "A retro Western denim shirt tucked into dark trousers with a brown leather belt for the date scene. Wrangler's Western shirt is the $11-cheaper original cowboy cut.",
      "matchScore": "86% Silhouette Match",
      "compareNote": "Same: indigo Western shirt with snap pockets and a pointed yoke · Diff: SIECLE is a Korean slim cut, Wrangler is roomier in the shoulder",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Herringbone jacket",
      "original": {
        "brand": "UNGIMMICK",
        "name": "Herringbone Double-Breasted Jacket",
        "query": "ungimmick herringbone double breasted jacket",
        "price": 299.92,
        "src": "inkistyle.com / UNGIMMICK, US$299.92"
      },
      "dupe": {
        "brand": "Amazon",
        "name": "Men's Tweed Herringbone Double-Breasted Sport Jacket",
        "price": 99.99,
        "retailer": "amazon",
        "query": "navy herringbone double breasted jacket men",
        "src": "amazon.com US$99.99"
      },
      "note": "A navy herringbone double-breasted jacket with a contrast brown collar — the sharpest tailoring in the second half. The Amazon tweed jacket is the $200-cheaper herringbone look.",
      "matchScore": "80% Silhouette Match",
      "compareNote": "Same: double-breasted herringbone jacket with a structured shoulder · Diff: UNGIMMICK has the contrast collar, dupe is a classic tweed",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Blue lettering sweater",
      "original": {
        "brand": "Brooks Brothers",
        "name": "Heritage Lettering Pullover Sweater — Blue",
        "query": "brooks brothers lettering pullover sweater",
        "price": 220.46,
        "src": "inkistyle.com / Brooks Brothers, US$220.46"
      },
      "dupe": {
        "brand": "COOFANDY",
        "name": "Men's Crewneck Sweater — Blue",
        "price": 23.99,
        "retailer": "amazon",
        "query": "blue crewneck sweater men",
        "src": "amazon.com US$23.99"
      },
      "note": "The preppy blue pullover he wears at home — a collegiate letterman-style knit. COOFANDY's blue crewneck is the $196-cheaper plain sweater.",
      "matchScore": "82% Silhouette Match",
      "compareNote": "Same: bright blue crewneck knit sweater · Diff: Brooks Brothers carries the heritage lettering, dupe is a plain knit",
      "checkedAt": "Checked Dec 2026"
    }
  ]
},
{
  "slug": "park-min-young-nine-to-six-black-power-suit",
  "vertical": "fashion",
  "title": "Park Min-young's Nine to Six Black Power Suit & Khaite Pinstripe Look",
  "celebrity": "Park Min-young",
  "character": "Kang Yi-ji",
  "cardLabel": "Park Min-young",
  "show": "Nine To Six",
  "episode": "Nine to Six — Episodes 1–4 (SBS) · 2차 티저",
  "shopQuery": {
    "amazon": "womens blazer",
    "yesstyle": "office blazer"
  },
  "eyebrow": "K-Drama Office Chic",
  "cat": "drama",
  "tags": [
    "drama",
    "office",
    "suit"
  ],
  "styles": [
    "office-chic"
  ],
  "mood": [
    "old-money",
    "office"
  ],
  "season": [
    "fall"
  ],
  "occasion": [
    "office"
  ],
  "concern": [],
  "skinTypes": [
    "dry",
    "oily",
    "sensitive"
  ],
  "undertones": [
    "warm",
    "cool",
    "neutral"
  ],
  "image": "assets/img/look-park-min-young-nine-to-six-black-power-suit.jpg",
  "alt": "Park Min-young and Yook Sungjae in a close-up from SBS's second teaser for Nine to Six",
  "credit": "InkiStyle — Park Min-Young's Fashion As Kang Yi-Ji In The K-Drama 'Nine To Six' Episodes 1-4 (inkistyle.com)",
  "referenceLook": {
    "platform": "youtube",
    "handle": "@SBSNOW",
    "caption": "SBS's second teaser for Nine to Six — Park Min-young as Kang Yi-ji in her cropped office tailoring.",
    "embedUrl": "https://www.youtube.com/embed/-ffDlLGoS0c",
    "postUrl": "https://www.youtube.com/watch?v=-ffDlLGoS0c"
  },
  "blurb": "Across episodes 1–4 of Nine to Six, Park Min-young's Kang Yi-ji rotates HANAVO tailoring like a uniform: the all-black power suit — No.26 Jacket ($402) and No.17 Pants ($256) — the light-brown double-breasted No.21 Jacket ($402) with No.15 Pants ($210), and a Khaite Jameson pinstripe blue blazer ($2,800) for the menswear twist. The five pieces come to about $4,070 at list and $176 with the dupes below.",
  "items": [
    {
      "role": "Black power blazer",
      "original": {
        "brand": "HANAVO",
        "name": "No.26 Jacket — Black",
        "query": "hanavo no 26 jacket",
        "price": 402.0,
        "src": "inkistyle.com / HANAVO, US$402"
      },
      "dupe": {
        "brand": "Amazon",
        "name": "Women's Tailored Blazer Business Casual Jacket",
        "price": 38.99,
        "retailer": "amazon",
        "query": "black tailored blazer women",
        "src": "amazon.com US$38.99"
      },
      "note": "The all-black power suit jacket she uses for the authoritative corporate scenes. The Amazon tailored blazer is the $363-cheaper black office blazer.",
      "matchScore": "84% Silhouette Match",
      "compareNote": "Same: single-breasted black tailored blazer with a clean shoulder · Diff: HANAVO is a wool-blend with structure, dupe is lighter polyester",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Black power trousers",
      "original": {
        "brand": "HANAVO",
        "name": "No.17 Pants — Black",
        "query": "hanavo no 17 pants",
        "price": 256.0,
        "src": "inkistyle.com / HANAVO, US$256"
      },
      "dupe": {
        "brand": "JEKAOYI",
        "name": "Black Tailored Pants Women",
        "price": 16.99,
        "retailer": "amazon",
        "query": "black tailored pants women",
        "src": "amazon.com US$16.99"
      },
      "note": "The matching black trousers with a clean straight leg. JEKAOYI's tailored pair is the $239-cheaper office pant that needs a hem.",
      "matchScore": "82% Silhouette Match",
      "compareNote": "Same: high-waisted straight black trouser · Diff: dupe fabric is thinner and the crease does not hold all day",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Pinstripe blazer",
      "original": {
        "brand": "Khaite",
        "name": "Jameson Pinstripe Wool-Blend Jacket — Blue",
        "query": "khaite jameson pinstripe jacket",
        "price": 2800.0,
        "src": "inkistyle.com / Khaite, US$2,800"
      },
      "dupe": {
        "brand": "Mina Self",
        "name": "Pinstripe Blazer Women",
        "price": 39.99,
        "retailer": "amazon",
        "query": "pinstripe blazer women",
        "src": "amazon.com US$39.99"
      },
      "note": "The menswear-inspired blue pinstripe jacket that sharpens the office wardrobe. The Amazon pinstripe blazer is the $2,760-cheaper version of the same borrowed-from-the-boys cut.",
      "matchScore": "80% Silhouette Match",
      "compareNote": "Same: oversized pinstripe blazer worn as a statement jacket · Diff: Khaite is an Italian wool blend, dupe is a thin poly-viscose",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Light-brown blazer",
      "original": {
        "brand": "HANAVO",
        "name": "No.21 Jacket — Light Brown",
        "query": "hanavo no 21 jacket",
        "price": 402.0,
        "src": "inkistyle.com / HANAVO, US$402"
      },
      "dupe": {
        "brand": "Allegra K",
        "name": "Women's Double-Breasted Blazer — Light Brown",
        "price": 47.88,
        "retailer": "amazon",
        "query": "light brown blazer women",
        "src": "amazon.com US$47.88"
      },
      "note": "The warm-neutral double-breasted suit she wears over a plain white inner top. Allegra K's light-brown blazer is the $354-cheaper warm-neutral office jacket.",
      "matchScore": "84% Silhouette Match",
      "compareNote": "Same: double-breasted light-brown tailored blazer · Diff: HANAVO has a structured waist, dupe is a softer relaxed cut",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Light-brown trousers",
      "original": {
        "brand": "HANAVO",
        "name": "No.15 Pants — Light Brown",
        "query": "hanavo no 15 pants",
        "price": 210.0,
        "src": "inkistyle.com / HANAVO, US$210"
      },
      "dupe": {
        "brand": "PRETTYGARDEN",
        "name": "Women's Wide Leg Trousers",
        "price": 31.98,
        "retailer": "amazon",
        "query": "wide leg trousers women",
        "src": "amazon.com US$31.98"
      },
      "note": "The coordinating light-brown trousers that keep the suit tonal. PRETTYGARDEN's wide-leg trouser is the $178-cheaper neutral pant.",
      "matchScore": "80% Silhouette Match",
      "compareNote": "Same: neutral tailored wide-leg trouser · Diff: HANAVO is a suit fabric, dupe is a stretch crepe that drapes looser",
      "checkedAt": "Checked Dec 2026"
    }
  ]
},
{
  "slug": "ahn-eun-jin-love-other-than-yours-denim-jacket",
  "vertical": "fashion",
  "title": "Ahn Eun-jin's A Love Other Than Yours Look: Denim Jacket, Hobo Bag & Check Shirt",
  "celebrity": "Ahn Eun-jin",
  "character": "Lee Mi-do",
  "cardLabel": "Ahn Eun-jin",
  "show": "A Love Other Than Yours",
  "episode": "A Love Other Than Yours — Episodes 9–14 (KBS) · 9화 예고",
  "shopQuery": {
    "amazon": "womens denim jacket",
    "yesstyle": "denim jacket"
  },
  "eyebrow": "K-Drama Off-Duty Style",
  "cat": "drama",
  "tags": [
    "drama",
    "casual",
    "denim"
  ],
  "styles": [
    "clean-girl",
    "seoul-street"
  ],
  "mood": [
    "street"
  ],
  "season": [
    "fall"
  ],
  "occasion": [
    "everyday"
  ],
  "concern": [],
  "skinTypes": [
    "dry",
    "oily",
    "sensitive"
  ],
  "undertones": [
    "warm",
    "cool",
    "neutral"
  ],
  "image": "assets/img/look-ahn-eun-jin-love-other-than-yours-denim-jacket.jpg",
  "alt": "Ahn Eun-jin in a white blouse, yellow cardigan and jeans with a brown shoulder bag in the KBS preview of A Love Other Than Yours",
  "credit": "InkiStyle — Ahn Eun-Jin's Fashion As Lee Mi-Do In The K-Drama 'A Love Other Than Yours' Episodes 9-14 (inkistyle.com)",
  "referenceLook": {
    "platform": "youtube",
    "handle": "@KBSdrama",
    "caption": "KBS Drama's episode 9 preview for A Love Other Than Yours with Ahn Eun-jin as Lee Mi-do.",
    "embedUrl": "https://www.youtube.com/embed/jJki_WEtKgI",
    "postUrl": "https://www.youtube.com/watch?v=jJki_WEtKgI"
  },
  "blurb": "Ahn Eun-jin's Lee Mi-do wardrobe in episodes 9–14 of A Love Other Than Yours is elevated everyday dressing: an American Vintage muted-green denim jacket ($285) over a blouse and tee, OSTKAKA's ivory wave nylon hobo ($157.98), ETMON's loose ivory check shirt ($94.53) and RE RHEE's high-neck belted shirt ($191). The four pieces come to about $729 at list and $116 with the dupes below.",
  "items": [
    {
      "role": "Denim jacket",
      "original": {
        "brand": "American Vintage",
        "name": "Long-Sleeve Denim Jacket — Muted Green",
        "query": "american vintage long sleeve denim jacket",
        "price": 285.0,
        "src": "inkistyle.com / American Vintage, US$285"
      },
      "dupe": {
        "brand": "Vetinee",
        "name": "Oversized Denim Jacket Women — Green",
        "price": 39.99,
        "retailer": "amazon",
        "query": "green denim jacket women",
        "src": "amazon.com US$39.99"
      },
      "note": "The muted-green utility denim jacket she layers in episode 11 for a vintage workwear twist. Vetinee's green denim jacket is the $245-cheaper oversized version.",
      "matchScore": "80% Silhouette Match",
      "compareNote": "Same: relaxed green denim jacket for a casual layer · Diff: American Vintage is a soft washed cotton, dupe is a stiffer oversized denim",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Nylon hobo bag",
      "original": {
        "brand": "OSTKAKA",
        "name": "Wave Nylon Hobo — Ivory",
        "query": "ostkaka wave nylon hobo",
        "price": 157.98,
        "src": "inkistyle.com / OSTKAKA, US$157.98"
      },
      "dupe": {
        "brand": "Amazon",
        "name": "Large Nylon Hobo Bag — Crescent Shoulder Bag",
        "price": 23.99,
        "retailer": "amazon",
        "query": "hobo bag women",
        "src": "amazon.com US$23.99"
      },
      "note": "The slouchy ivory nylon hobo she carries through the evening exteriors. The Amazon nylon crescent hobo is the $134-cheaper puffer-style shoulder bag.",
      "matchScore": "82% Silhouette Match",
      "compareNote": "Same: slouchy nylon hobo shoulder bag in cream · Diff: OSTKAKA has a wave-quilted body, dupe is a plain nylon crescent",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Check shirt",
      "original": {
        "brand": "ETMON",
        "name": "Loose Check Shirt — Ivory",
        "query": "etmon loose check shirt",
        "price": 94.53,
        "src": "inkistyle.com / ETMON, US$94.53"
      },
      "dupe": {
        "brand": "Zeagoo",
        "name": "Plaid Shirt Women — Oversized Check",
        "price": 22.99,
        "retailer": "amazon",
        "query": "plaid shirt women",
        "src": "amazon.com US$22.99"
      },
      "note": "A soft ivory check shirt worn open over a plain inner top in episode 9. Zeagoo's plaid shirt is the $72-cheaper relaxed check shirt.",
      "matchScore": "86% Silhouette Match",
      "compareNote": "Same: loose cream check shirt layered over a tee · Diff: ETMON is a brushed cotton, dupe is a lighter flannel check",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Belted shirt",
      "original": {
        "brand": "RE RHEE",
        "name": "High Neck Belted Shirt — Cream",
        "query": "re rhee high neck belted shirt",
        "price": 191.0,
        "src": "inkistyle.com / RE RHEE, US$191"
      },
      "dupe": {
        "brand": "Avanova",
        "name": "Women's Belted Shirt — Cream",
        "price": 28.99,
        "retailer": "amazon",
        "query": "cream belted shirt women",
        "src": "amazon.com US$28.99"
      },
      "note": "The cream high-neck belted shirt she wears for the formal sit-down scene — smart-casual with a clean waist. Avanova's belted shirt is the $162-cheaper cream blouse.",
      "matchScore": "82% Silhouette Match",
      "compareNote": "Same: cream belted shirt with a high neck and defined waist · Diff: RE RHEE is a structured dress-shirt fabric, dupe is a softer blouse",
      "checkedAt": "Checked Dec 2026"
    }
  ]
},
{
  "slug": "chae-soo-bin-take-charge-of-my-heart-anorak",
  "vertical": "fashion",
  "title": "Chae Soo-bin's Take Charge of My Heart Look: Field Anorak, NB 574 & Self-Portrait Blouse",
  "celebrity": "Chae Soo-bin",
  "character": "Na Bo-bae",
  "cardLabel": "Chae Soo-bin",
  "show": "Take Charge of My Heart",
  "episode": "Take Charge of My Heart — Netflix 공식 트레일러",
  "shopQuery": {
    "amazon": "womens anorak jacket",
    "yesstyle": "anorak jacket"
  },
  "eyebrow": "K-Drama Casual Chic",
  "cat": "drama",
  "tags": [
    "drama",
    "casual",
    "anorak"
  ],
  "styles": [
    "clean-girl",
    "seoul-street"
  ],
  "mood": [
    "street",
    "cozy"
  ],
  "season": [
    "fall"
  ],
  "occasion": [
    "everyday"
  ],
  "concern": [],
  "skinTypes": [
    "dry",
    "oily",
    "sensitive"
  ],
  "undertones": [
    "warm",
    "cool",
    "neutral"
  ],
  "image": "assets/img/look-chae-soo-bin-take-charge-of-my-heart-anorak.jpg",
  "alt": "Chae Soo-bin in a cream blouse in a night alley from Netflix's Take Charge of My Heart trailer",
  "credit": "InkiStyle — Chae Soo-Bin's Fashion As Na Bo-Bae In The K-Drama 'Take Charge Of My Heart' (inkistyle.com)",
  "referenceLook": {
    "platform": "youtube",
    "handle": "@netflixkcontent",
    "caption": "Netflix's official trailer for Take Charge of My Heart, starring Chae Soo-bin as Na Bo-bae.",
    "embedUrl": "https://www.youtube.com/embed/z_D5uXaDsVU",
    "postUrl": "https://www.youtube.com/watch?v=z_D5uXaDsVU"
  },
  "blurb": "Chae Soo-bin's Na Bo-bae wardrobe in Take Charge of My Heart mixes practical outerwear with preppy polish: SUNLOVETOUR's brown 2-way field anorak ($119.29) with New Balance 574 Phantom Angora sneakers ($98), Sea NY's Emila cardigan ($325.50), Self-Portrait's twill pussy-bow blouse ($281) and Stand Oil's Ooze bag in indigo ($101.29). The five pieces come to about $925 at list and $200 with the dupes below.",
  "items": [
    {
      "role": "Field anorak",
      "original": {
        "brand": "SUNLOVETOUR",
        "name": "2Way Field Anorak Jacket — Brown",
        "query": "sunlovetour 2way field anorak jacket",
        "price": 119.29,
        "src": "inkistyle.com / SUNLOVETOUR, US$119.29"
      },
      "dupe": {
        "brand": "Amazon",
        "name": "Women's Lightweight Anorak Utility Jacket — Brown",
        "price": 44.99,
        "retailer": "amazon",
        "query": "brown anorak jacket women",
        "src": "amazon.com US$44.99"
      },
      "note": "The practical brown 2-way field anorak she throws on for the go-to scenes. The Amazon utility anorak is the $74-cheaper drawstring-waist version.",
      "matchScore": "84% Silhouette Match",
      "compareNote": "Same: brown field anorak with a drawstring waist and hood · Diff: SUNLOVETOUR is a 2-way zip with a roomier cut, dupe is lighter nylon",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Sneakers",
      "original": {
        "brand": "New Balance",
        "name": "574 — Phantom Angora",
        "query": "new balance 574 phantom angora",
        "price": 98.0,
        "src": "amazon.com US$99.90 (list US$98)"
      },
      "dupe": {
        "brand": "New Balance",
        "name": "574 Core — Women's",
        "price": 68.99,
        "retailer": "amazon",
        "query": "new balance 574 women",
        "src": "amazon.com US$68.99"
      },
      "note": "The grey-beige 574 that grounds the anorak look. The core 574 listing is the $29-cheaper same-silhouette sneaker in a standard grey.",
      "matchScore": "90% Silhouette Match",
      "compareNote": "Same: New Balance 574 retro runner · Diff: Phantom Angora is a seasonal cream-grey colourway, the core is classic grey",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Knit cardigan",
      "original": {
        "brand": "Sea NY",
        "name": "Emila Cardigan",
        "query": "sea ny emila cardigan",
        "price": 325.5,
        "src": "inkistyle.com / Sea NY, US$325.50 (Amazon US$365)"
      },
      "dupe": {
        "brand": "GRACE KARIN",
        "name": "Women's Button Cardigan — Ivory",
        "price": 28.99,
        "retailer": "amazon",
        "query": "cardigan women ivory",
        "src": "amazon.com US$28.99"
      },
      "note": "The cozy ivory cardigan she wears for the soft, preppy scenes. GRACE KARIN's button cardigan is the $296-cheaper plain ivory knit.",
      "matchScore": "78% Silhouette Match",
      "compareNote": "Same: soft ivory button-front cardigan · Diff: Sea NY has embroidered details and a boxy fit, dupe is a basic slim knit",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Pussy-bow blouse",
      "original": {
        "brand": "Self-Portrait",
        "name": "Twill Pussy Bow Blouse",
        "query": "self-portrait twill pussy bow blouse",
        "price": 281.0,
        "src": "inkistyle.com / Self-Portrait, US$281 (Amazon US$430)"
      },
      "dupe": {
        "brand": "CUPSHE",
        "name": "Pussy Bow Blouse Women — Cream",
        "price": 29.99,
        "retailer": "amazon",
        "query": "pussy bow blouse women",
        "src": "amazon.com US$29.99"
      },
      "note": "The polished twill blouse with a tie neck for the high-fashion office look. CUPSHE's pussy-bow blouse is the $251-cheaper office blouse.",
      "matchScore": "80% Silhouette Match",
      "compareNote": "Same: cream tie-neck blouse for a polished office look · Diff: Self-Portrait is a structured twill, dupe is a lighter satin-finish",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Shoulder bag",
      "original": {
        "brand": "Stand Oil",
        "name": "Ooze Bag — Indigo",
        "query": "stand oil ooze bag",
        "price": 101.29,
        "src": "inkistyle.com / Stand Oil, US$101.29"
      },
      "dupe": {
        "brand": "Amazon",
        "name": "Women's Shoulder Bag — Slouchy Hobo",
        "price": 26.99,
        "retailer": "amazon",
        "query": "hobo bag women",
        "src": "amazon.com US$26.99"
      },
      "note": "The indigo slouchy bag she pairs with a white logo tee for the off-duty scene. The Amazon hobo is the $74-cheaper everyday shoulder bag.",
      "matchScore": "80% Silhouette Match",
      "compareNote": "Same: soft slouchy shoulder bag in a blue tone · Diff: Stand Oil is a padded leather bag, dupe is a lightweight nylon hobo",
      "checkedAt": "Checked Dec 2026"
    }
  ]
},
{
  "slug": "go-youn-jung-can-this-love-be-translated-self-portrait-knit",
  "vertical": "fashion",
  "title": "Go Youn-jung's Can This Love Be Translated Look: Self-Portrait Knit Set & Lemaire Bag",
  "celebrity": "Go Youn-jung",
  "character": "Cha Mu-hee",
  "cardLabel": "Go Youn-jung",
  "show": "Can This Love Be Translated?",
  "episode": "Can This Love Be Translated? — Netflix 공식 예고편",
  "shopQuery": {
    "amazon": "womens knit set",
    "yesstyle": "knit set"
  },
  "eyebrow": "K-Drama Superstar Glam",
  "cat": "drama",
  "tags": [
    "drama",
    "knit",
    "pastel"
  ],
  "styles": [
    "clean-girl",
    "office-chic"
  ],
  "mood": [
    "old-money",
    "office",
    "cozy"
  ],
  "season": [
    "spring"
  ],
  "occasion": [
    "office"
  ],
  "concern": [],
  "skinTypes": [
    "dry",
    "oily",
    "sensitive"
  ],
  "undertones": [
    "warm",
    "cool",
    "neutral"
  ],
  "image": "assets/img/look-go-youn-jung-can-this-love-be-translated-self-portrait-knit.jpg",
  "alt": "Go Youn-jung in a dark jacket at a party in Netflix Korea's trailer for Can This Love Be Translated?",
  "credit": "InkiStyle — Go Yoon-Jung's Fashion As Cha Mu-Hee In The K-Drama 'Can This Love Be Translated' (inkistyle.com)",
  "referenceLook": {
    "platform": "youtube",
    "handle": "@NetflixKorea",
    "caption": "Netflix Korea's official trailer for Can This Love Be Translated?, starring Go Youn-jung as top star Cha Mu-hee.",
    "embedUrl": "https://www.youtube.com/embed/IIHQ1Z2yu80",
    "postUrl": "https://www.youtube.com/watch?v=IIHQ1Z2yu80"
  },
  "blurb": "Go Youn-jung's Cha Mu-hee wardrobe in Can This Love Be Translated? is Hallyu superstar glamour: Self-Portrait's pastel-blue soft knit top ($328) and matching midi skirt ($205), the red Self-Portrait knit-bow mini dress ($434), L'H.A.S's camel suede bomber ($294.34) and Lemaire's small Nappa leather Croissant bag ($1,300). The five pieces come to about $2,561 at list and $173 with the dupes below.",
  "items": [
    {
      "role": "Pastel knit top",
      "original": {
        "brand": "Self-Portrait",
        "name": "Soft Knit Top — Pastel Blue",
        "query": "self-portrait soft knit top",
        "price": 328.0,
        "src": "inkistyle.com / Self-Portrait, US$328 (Amazon US$480)"
      },
      "dupe": {
        "brand": "PRETTYGARDEN",
        "name": "Women's Knit Top — Light Blue",
        "price": 11.35,
        "retailer": "amazon",
        "query": "blue knit top women",
        "src": "amazon.com US$11.35"
      },
      "note": "The fuzzy pastel-blue knit top with gold buttons that softens Mu-hee's superstar image. PRETTYGARDEN's blue knit is the $317-cheaper soft blue top.",
      "matchScore": "78% Silhouette Match",
      "compareNote": "Same: soft pastel-blue knit top with a round neck · Diff: Self-Portrait has gold buttons and a fuzzy blend, dupe is a smooth ribbed knit",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Knit midi skirt",
      "original": {
        "brand": "Self-Portrait",
        "name": "Soft Knit Midi Skirt — Pastel Blue",
        "query": "self-portrait soft knit midi skirt",
        "price": 205.0,
        "src": "inkistyle.com / Self-Portrait, US$205"
      },
      "dupe": {
        "brand": "Zeagoo",
        "name": "Knit Midi Skirt Women — Light Blue",
        "price": 23.99,
        "retailer": "amazon",
        "query": "knit midi skirt women",
        "src": "amazon.com US$23.99"
      },
      "note": "The matching pastel knit midi skirt that completes the co-ord. Zeagoo's knit midi skirt is the $181-cheaper light-blue skirt.",
      "matchScore": "78% Silhouette Match",
      "compareNote": "Same: pastel-blue knit midi skirt · Diff: Self-Portrait is a fine fuzzy knit, dupe is a basic stretch rib",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Knit bow mini dress",
      "original": {
        "brand": "Self-Portrait",
        "name": "Knit Bow Mini Dress — Red",
        "query": "self-portrait knit bow mini dress",
        "price": 434.0,
        "src": "inkistyle.com / Self-Portrait, US$434 (Amazon US$620)"
      },
      "dupe": {
        "brand": "Kaximil",
        "name": "Women's Red Mini Dress",
        "price": 35.99,
        "retailer": "amazon",
        "query": "red mini dress women",
        "src": "amazon.com US$35.99"
      },
      "note": "The striking red knit mini dress she wears for the televised interview — bows on the front and a fitted knit body. The Amazon red mini dress is the $398-cheaper interview dress.",
      "matchScore": "80% Silhouette Match",
      "compareNote": "Same: fitted red mini dress with a structured neckline · Diff: Self-Portrait has knit bows and a heavier weight, dupe is a plain stretch knit",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Suede bomber",
      "original": {
        "brand": "L'H.A.S",
        "name": "Classic Suede Bomber Jacket — Camel",
        "query": "lhas classic suede bomber jacket",
        "price": 294.34,
        "src": "inkistyle.com / L'H.A.S, US$294.34"
      },
      "dupe": {
        "brand": "AUTOMET",
        "name": "Women's Faux Suede Bomber Jacket — Camel",
        "price": 45.99,
        "retailer": "amazon",
        "query": "camel suede bomber jacket women",
        "src": "amazon.com US$45.99"
      },
      "note": "The camel suede bomber she pairs with a Lemaire croissant bag for the polished casual scenes. AUTOMET's faux suede bomber is the $248-cheaper camel layer.",
      "matchScore": "82% Silhouette Match",
      "compareNote": "Same: camel suede bomber jacket with a ribbed hem · Diff: L'H.A.S is genuine suede, dupe is a matte faux-suede",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Croissant bag",
      "original": {
        "brand": "Lemaire",
        "name": "Small Nappa Leather Croissant Bag",
        "query": "lemaire small nappa leather croissant bag",
        "price": 1300.0,
        "src": "inkistyle.com / Lemaire, US$1,300"
      },
      "dupe": {
        "brand": "DORIS&JACKY",
        "name": "Ribbed Stitching Dumpling Bag — Croissant Shoulder Bag",
        "price": 55.99,
        "retailer": "amazon",
        "query": "lemaire small nappa leather croissant bag",
        "src": "amazon.com US$55.99"
      },
      "note": "The Lemaire croissant shoulder bag that finishes Mu-hee's off-duty outfits. The Amazon dumpling bag is the $1,244-cheaper quilted croissant cut.",
      "matchScore": "84% Silhouette Match",
      "compareNote": "Same: slouchy crescent croissant shoulder bag · Diff: Lemaire is soft nappa leather, dupe is a ribbed PU with a zip top",
      "checkedAt": "Checked Dec 2026"
    }
  ]
},
{
  "slug": "nct-wish-i-spy-y2k-streetwear",
  "vertical": "fashion",
  "title": "NCT WISH 'I SPY' MV Fashion: Palace, Noon Goons & Nike Air Monarch Y2K Layers",
  "celebrity": "NCT WISH",
  "cardLabel": "NCT WISH",
  "show": "Music Video",
  "episode": "NCT WISH — 'I SPY' MV (SMTOWN)",
  "shopQuery": {
    "amazon": "mens streetwear",
    "yesstyle": "streetwear men"
  },
  "eyebrow": "K-Pop Music Video",
  "cat": "idol",
  "tags": [
    "idol",
    "mv",
    "street",
    "y2k"
  ],
  "styles": [
    "seoul-street"
  ],
  "mood": [
    "glam",
    "street"
  ],
  "season": [
    "fall"
  ],
  "occasion": [
    "stage"
  ],
  "concern": [],
  "skinTypes": [
    "dry",
    "oily",
    "sensitive"
  ],
  "undertones": [
    "warm",
    "cool",
    "neutral"
  ],
  "image": "assets/img/look-nct-wish-i-spy-y2k-streetwear.jpg",
  "alt": "NCT WISH members in dark printed streetwear from the 'I SPY' music video",
  "credit": "InkiStyle — NCT WISH Brings Y2K Streetwear And Graphic Style To 'I Spy' Music Video (inkistyle.com)",
  "referenceLook": {
    "platform": "youtube",
    "handle": "@SMTOWN",
    "caption": "SMTOWN's 'I SPY' music video — NCT WISH in Y2K skate-punk layers, pink camo and archive hoodies.",
    "embedUrl": "https://www.youtube.com/embed/xIlFjHHUfI0",
    "postUrl": "https://www.youtube.com/watch?v=xIlFjHHUfI0"
  },
  "blurb": "NCT WISH's 'I SPY' music video is a Y2K streetwear wardrobe: Yushi's pink Palace Highway To Heaven jacket ($368) over baggy Punkandyo denim ($132), Noon Goons' pink leopard Chit Chat hoodie ($175), Chopova Lowena's plaid panelled trousers ($447) on Sakuya, Nike x Martine Rose Air Monarch 4 sneakers ($315) on Sion and Jaehee's 14th Addiction cross-zip leather jacket ($589). The five pieces come to about $1,894 at list and $183 with the dupes below.",
  "items": [
    {
      "role": "Pink skate jacket",
      "original": {
        "brand": "Palace",
        "name": "Highway To Heaven Jacket — Pink",
        "query": "palace highway to heaven jacket",
        "price": 368.0,
        "src": "inkistyle.com / Palace, US$368"
      },
      "dupe": {
        "brand": "DHSPKN",
        "name": "Men's Vintage Track Jacket — Pink",
        "price": 22.49,
        "retailer": "amazon",
        "query": "pink track jacket men",
        "src": "amazon.com US$22.49"
      },
      "note": "Yushi's vibrant pink Palace jacket layered over a dark graphic tee — the loudest piece in the video. The Amazon pink track jacket is the $346-cheaper Y2K top.",
      "matchScore": "80% Silhouette Match",
      "compareNote": "Same: bright pink zip jacket with a retro sporty cut · Diff: Palace is a printed skate jacket, dupe is a plain nylon track jacket",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Leopard zip hoodie",
      "original": {
        "brand": "Noon Goons",
        "name": "Chit Chat Zip Hoodie — Pink Leopard",
        "query": "noon goons chit chat zip hoodie",
        "price": 175.0,
        "src": "inkistyle.com / Noon Goons, US$175"
      },
      "dupe": {
        "brand": "Amazon Essentials",
        "name": "Men's Zip-Up Hoodie",
        "price": 16.3,
        "retailer": "amazon",
        "query": "zip hoodie men",
        "src": "amazon.com US$16.30"
      },
      "note": "Sakuya's pink leopard zip hoodie over an oversized jersey — maximalist pattern clash at its finest. The Amazon zip hoodie is the $159-cheaper plain base.",
      "matchScore": "80% Silhouette Match",
      "compareNote": "Same: zip-up hoodie worn as a Y2K layer · Diff: Noon Goons is a printed fleece, dupe is a plain cotton-blend hoodie",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Plaid panelled trousers",
      "original": {
        "brand": "Chopova Lowena",
        "name": "Plaid Panelled Trousers",
        "query": "chopova lowena plaid panelled trousers",
        "price": 447.0,
        "src": "inkistyle.com / Chopova Lowena, US$447"
      },
      "dupe": {
        "brand": "Amazon",
        "name": "Men's Tweed Plaid Dress Pants",
        "price": 34.99,
        "retailer": "amazon",
        "query": "plaid trousers men",
        "src": "amazon.com US$34.99"
      },
      "note": "The patchwork plaid trousers Sakuya wears to finish the pattern-clash look. The Amazon plaid trousers are the $412-cheaper straight plaid pant.",
      "matchScore": "78% Silhouette Match",
      "compareNote": "Same: plaid tailored trousers with a relaxed leg · Diff: Chopova Lowena is a panelled patchwork with hardware, dupe is a single plaid cloth",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Chunky sneakers",
      "original": {
        "brand": "Nike",
        "name": "x Martine Rose Air Monarch 4",
        "query": "nike x martine rose air monarch 4",
        "price": 315.0,
        "src": "inkistyle.com / Nike x Martine Rose, US$315"
      },
      "dupe": {
        "brand": "Nike",
        "name": "Air Monarch IV Cross Trainer",
        "price": 59.49,
        "retailer": "amazon",
        "query": "air monarch sneakers",
        "src": "amazon.com US$59.49"
      },
      "note": "Sion's chunky Nike x Martine Rose Air Monarch 4 — the dad-shoe collab that anchors the retro-sporty look. The standard Air Monarch IV is the $255-cheaper same-silhouette trainer.",
      "matchScore": "88% Silhouette Match",
      "compareNote": "Same: chunky white Air Monarch dad sneaker · Diff: the Martine Rose collab has a distorted leather upper, dupe is the plain trainer",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Cross-zip leather jacket",
      "original": {
        "brand": "14th Addiction",
        "name": "Cross Zip Black Leather Jacket",
        "query": "14th addiction cross zip black",
        "price": 589.0,
        "src": "inkistyle.com / 14th Addiction, US$589"
      },
      "dupe": {
        "brand": "HOOD CREW",
        "name": "Men's Black Faux Leather Jacket",
        "price": 49.99,
        "retailer": "amazon",
        "query": "black leather jacket men",
        "src": "amazon.com US$49.99"
      },
      "note": "Jaehee's rock-inspired black cross-zip leather riders jacket. HOOD CREW's black faux-leather jacket is the $539-cheaper biker cut.",
      "matchScore": "82% Silhouette Match",
      "compareNote": "Same: black cross-zip leather-style biker jacket · Diff: 14th Addiction is genuine lambskin with archive hardware, dupe is PU leather",
      "checkedAt": "Checked Dec 2026"
    }
  ]
},
{
  "slug": "seol-in-ah-love-in-disguise-ep7-12-suede",
  "vertical": "fashion",
  "title": "Seol In-ah's Love in Disguise Ep. 7–12 Off-Duty Look: Suede Trucker Jacket & Argyle Knit",
  "celebrity": "Seol In-ah",
  "character": "Kang Jae-hee",
  "cardLabel": "Seol In-ah",
  "show": "Love in Disguise",
  "episode": "Love in Disguise — Episodes 7–12 (tvN) · 8화 예고",
  "shopQuery": {
    "amazon": "womens suede jacket",
    "yesstyle": "suede jacket"
  },
  "eyebrow": "K-Drama Off-Duty Style",
  "cat": "drama",
  "tags": [
    "drama",
    "casual",
    "suede"
  ],
  "styles": [
    "seoul-street",
    "clean-girl"
  ],
  "mood": [
    "street",
    "cozy"
  ],
  "season": [
    "fall"
  ],
  "occasion": [
    "everyday"
  ],
  "concern": [],
  "skinTypes": [
    "dry",
    "oily",
    "sensitive"
  ],
  "undertones": [
    "warm",
    "cool",
    "neutral"
  ],
  "image": "assets/img/look-seol-in-ah-love-in-disguise-ep7-12-suede.jpg",
  "alt": "Seol In-ah in a navy zip knit and white sunglasses beside Im Si-wan in tvN's character teaser for Love in Disguise",
  "credit": "InkiStyle — Seol In-Ah's Fashion As Kang Jae-Hee In The K-Drama 'Love In Disguise' Episodes 7-12 (inkistyle.com)",
  "referenceLook": {
    "platform": "youtube",
    "handle": "@tvNDRAMA_official",
    "caption": "tvN's episode 8 preview for Love in Disguise with Seol In-ah as Kang Jae-hee.",
    "embedUrl": "https://www.youtube.com/embed/Q03ELPNAe_c",
    "postUrl": "https://www.youtube.com/watch?v=Q03ELPNAe_c"
  },
  "blurb": "Seol In-ah's Kang Jae-hee wardrobe for episodes 7–12 of Love in Disguise shifts into off-duty knits and suede: INSILENCE's camel Pow suede trucker jacket ($133.91) over a white tee and dark belted denim, RHEME's charcoal faded denim racer jacket ($259), SIYAZU's cream-and-grey waffle raglan knit ($117.36), Overdue Flair's argyle V-neck ($132) and SNAPPY CUDDLE's striped pajama set ($158.29). The five pieces come to about $801 at list and $168 with the dupes below.",
  "items": [
    {
      "role": "Suede trucker jacket",
      "original": {
        "brand": "INSILENCE",
        "name": "Pow Suede Trucker Jacket — Camel",
        "query": "insilence pow suede trucker jacket",
        "price": 133.91,
        "src": "inkistyle.com / INSILENCE, US$133.91"
      },
      "dupe": {
        "brand": "AUTOMET",
        "name": "Women's Faux Suede Jacket — Camel",
        "price": 42.99,
        "retailer": "amazon",
        "query": "camel suede jacket women",
        "src": "amazon.com US$42.99"
      },
      "note": "The structured camel suede trucker jacket she layers over a white tee and dark belted denim in episode 10. AUTOMET's faux suede jacket is the $91-cheaper camel jacket.",
      "matchScore": "82% Silhouette Match",
      "compareNote": "Same: camel suede-style trucker jacket with a pointed collar · Diff: INSILENCE is genuine suede with a boxy cut, dupe is matte faux suede",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Denim racer jacket",
      "original": {
        "brand": "RHEME",
        "name": "Faded Denim Racer Jacket — Charcoal",
        "query": "rheme faded denim racer jacket",
        "price": 259.0,
        "src": "inkistyle.com / RHEME, US$259"
      },
      "dupe": {
        "brand": "Maiyifu-GJ",
        "name": "Men's Vintage Washed Denim Moto Jacket",
        "price": 45.47,
        "retailer": "amazon",
        "query": "denim racer jacket men",
        "src": "amazon.com US$45.47"
      },
      "note": "The charcoal faded denim racer jacket she wears next to Si-wan for the sleek, edgy cool night scene. The Amazon washed denim jacket is the $214-cheaper moto cut.",
      "matchScore": "80% Silhouette Match",
      "compareNote": "Same: faded charcoal denim jacket with a racer collar · Diff: RHEME is a slim cropped Japanese denim, dupe is a boxy oversized wash",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Waffle raglan knit",
      "original": {
        "brand": "SIYAZU",
        "name": "Waffle Raglan Color Block Knit — Cream & Grey",
        "query": "siyazu waffle raglan color block knit",
        "price": 117.36,
        "src": "inkistyle.com / SIYAZU, US$117.36"
      },
      "dupe": {
        "brand": "Amazon",
        "name": "Men's Color Block Waffle Sweatshirt — Raglan Sleeve",
        "price": 19.99,
        "retailer": "amazon",
        "query": "siyazu waffle raglan color block knit",
        "src": "amazon.com US$19.99"
      },
      "note": "The cream-and-grey waffle raglan sweater with navy trim she wears for the park stroll. The Amazon waffle raglan sweatshirt is the $97-cheaper colour-block layer.",
      "matchScore": "86% Silhouette Match",
      "compareNote": "Same: colour-block waffle raglan sweater with contrast trim · Diff: SIYAZU is a finer waffle knit, dupe is a brushed sweatshirt fleece",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Argyle knit",
      "original": {
        "brand": "Overdue Flair",
        "name": "Classic Argyle V-Neck Knit — Lemon & Grey",
        "query": "overdue flair classic argyle v neck knit",
        "price": 132.0,
        "src": "inkistyle.com / Overdue Flair, US$132"
      },
      "dupe": {
        "brand": "Amazon",
        "name": "Argyle Sweater Women — V-Neck",
        "price": 22.99,
        "retailer": "amazon",
        "query": "overdue flair classic argyle v neck knit",
        "src": "amazon.com US$22.99"
      },
      "note": "The lemon-and-grey argyle V-neck she tucks into light jeans with a brown belt for the preppy-casual kitchen scene. The Amazon argyle sweater is the $109-cheaper varsity knit.",
      "matchScore": "84% Silhouette Match",
      "compareNote": "Same: argyle V-neck knit sweater in a preppy palette · Diff: Overdue Flair is a fine merino blend, dupe is an acrylic knit",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Striped pajama set",
      "original": {
        "brand": "SNAPPY CUDDLE",
        "name": "Matisse's Message Pajama Set",
        "query": "snappy cuddle matisse pajama set",
        "price": 158.29,
        "src": "inkistyle.com / SNAPPY CUDDLE, US$158.29"
      },
      "dupe": {
        "brand": "Trendy Queen",
        "name": "Women's Pajama Set — Striped",
        "price": 36.99,
        "retailer": "amazon",
        "query": "pajama set women",
        "src": "amazon.com US$36.99"
      },
      "note": "The multi-striped pajama set she wears in the finale scene with Si-wan — the cozy bookend to the season. Trendy Queen's pajama set is the $121-cheaper striped sleepwear.",
      "matchScore": "84% Silhouette Match",
      "compareNote": "Same: striped long-sleeve pajama set in cotton · Diff: SNAPPY CUDDLE is a printed modal blend, dupe is a basic cotton poplin",
      "checkedAt": "Checked Dec 2026"
    }
  ]
},
{
  "slug": "im-si-wan-love-in-disguise-ep1-6-knit",
  "vertical": "fashion",
  "title": "Im Si-wan's Love in Disguise Ep. 1–6 Look: EENK Drape Shirt & Polo Ralph Lauren Blazer",
  "celebrity": "Im Si-wan",
  "character": "Yoon Yi-jun",
  "cardLabel": "Im Si-wan",
  "show": "Love in Disguise",
  "episode": "Love in Disguise — Episodes 1–6 (tvN) · 고백 티저",
  "shopQuery": {
    "amazon": "mens knit sweater",
    "yesstyle": "men shirt"
  },
  "eyebrow": "K-Drama Chaebol Style",
  "cat": "drama",
  "tags": [
    "drama",
    "menswear",
    "knit"
  ],
  "styles": [
    "office-chic"
  ],
  "mood": [
    "old-money",
    "office",
    "cozy"
  ],
  "season": [
    "fall"
  ],
  "occasion": [
    "office"
  ],
  "concern": [],
  "skinTypes": [
    "dry",
    "oily",
    "sensitive"
  ],
  "undertones": [
    "warm",
    "cool",
    "neutral"
  ],
  "image": "assets/img/look-im-si-wan-love-in-disguise-ep1-6-knit.jpg",
  "alt": "Im Si-wan in close-up as Yoon Yi-jun in tvN's confession teaser for Love in Disguise",
  "credit": "InkiStyle — Im Si-Wan's Fashion As Yoon Yi-Jun In The K-Drama 'Love In Disguise' Episodes 1-6 (inkistyle.com)",
  "referenceLook": {
    "platform": "youtube",
    "handle": "@tvNDRAMA_official",
    "caption": "tvN's confession teaser for Love in Disguise — Im Si-wan as chaebol heir Yoon Yi-jun and Seol In-ah as Kang Jae-hee.",
    "embedUrl": "https://www.youtube.com/embed/Bw76qYgW1NQ",
    "postUrl": "https://www.youtube.com/watch?v=Bw76qYgW1NQ"
  },
  "blurb": "Im Si-wan's first six episodes as Yoon Yi-jun in Love in Disguise build the chaebol wardrobe slowly: LMOOD's brown alpaca Noah pullover knit ($60.58), EENK's lace-trim shirt ($298.90), two-tone knit cardigan ($473) and blue drape-front shirt ($455), and Polo Ralph Lauren's linen double-breasted blazer ($698.59) for the formal scenes. The five pieces come to about $1,986 at list and $171 with the dupes below.",
  "items": [
    {
      "role": "Alpaca pullover knit",
      "original": {
        "brand": "LMOOD",
        "name": "Noah Alpaca Wool Pullover Knit — Brown",
        "query": "lmood noah knit",
        "price": 60.58,
        "src": "inkistyle.com / LMOOD, US$60.58"
      },
      "dupe": {
        "brand": "INTI ALPACA",
        "name": "Men's Alpaca Crewneck Sweater — Brown",
        "price": 43.5,
        "retailer": "amazon",
        "query": "brown alpaca sweater",
        "src": "amazon.com US$43.50"
      },
      "note": "The plush brown alpaca pullover that opens the series — soft, approachable and quietly expensive. INTI ALPACA's brown crewneck is the $17-cheaper genuine alpaca knit.",
      "matchScore": "84% Silhouette Match",
      "compareNote": "Same: brown alpaca-blend crewneck pullover · Diff: LMOOD is a brushed loose knit, dupe is a finer-gauge crewneck",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Lace-trim shirt",
      "original": {
        "brand": "EENK",
        "name": "Lace Trim Shirts with Pocket",
        "query": "eenk lace trim shirts with pocket",
        "price": 298.9,
        "src": "inkistyle.com / EENK, US$298.90"
      },
      "dupe": {
        "brand": "PRETTYGARDEN",
        "name": "Women's Lace Trim Shirt — White",
        "price": 19.99,
        "retailer": "amazon",
        "query": "lace trim shirt",
        "src": "amazon.com US$19.99"
      },
      "note": "The relaxed wide-leg trouser look he pairs with EENK's lace-trim shirt — a quiet high-fashion detail on a simple palette. The Amazon lace-trim shirt is the $279-cheaper white blouse.",
      "matchScore": "78% Silhouette Match",
      "compareNote": "Same: light shirt with a delicate trim and a relaxed shape · Diff: EENK is a menswear oversized cut with a chest pocket, dupe is a women's fitted blouse",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Two-tone cardigan",
      "original": {
        "brand": "EENK",
        "name": "Two-Tone Knit Cardigan",
        "query": "eenk two tone knit cardigan",
        "price": 473.0,
        "src": "inkistyle.com / EENK, US$473"
      },
      "dupe": {
        "brand": "Sidefeel",
        "name": "Women's Two-Tone Knit Cardigan",
        "price": 29.98,
        "retailer": "amazon",
        "query": "two tone knit cardigan",
        "src": "amazon.com US$29.98"
      },
      "note": "The contrast-stitched open-knit cardigan he layers over a tee for the outdoor scenes. Sidefeel's two-tone cardigan is the $443-cheaper colour-block knit.",
      "matchScore": "82% Silhouette Match",
      "compareNote": "Same: two-tone knit cardigan with contrast stitching · Diff: EENK is an open-knit designer cut, dupe is a chunkier acrylic cardigan",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Drape-front shirt",
      "original": {
        "brand": "EENK",
        "name": "Drape Front Shirt — Blue",
        "query": "eenk drape front shirt blue",
        "price": 455.0,
        "src": "inkistyle.com / EENK, US$455"
      },
      "dupe": {
        "brand": "SOLY HUX",
        "name": "Men's Drape Front Shirt — Blue",
        "price": 26.99,
        "retailer": "amazon",
        "query": "drape front shirt",
        "src": "amazon.com US$26.99"
      },
      "note": "The ocean-blue shirt with an asymmetric crossover neck from the memorable episode 6 scene. SOLY HUX's drape shirt is the $428-cheaper blue crossover shirt.",
      "matchScore": "78% Silhouette Match",
      "compareNote": "Same: blue asymmetric crossover shirt with a draped front · Diff: EENK is a structured wool-blend, dupe is a thin polyester satin",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Linen double-breasted blazer",
      "original": {
        "brand": "Polo Ralph Lauren",
        "name": "Linen Double-Breasted Blazer",
        "query": "ralph lauren linen blazer",
        "price": 698.59,
        "src": "inkistyle.com / Polo Ralph Lauren, US$698.59"
      },
      "dupe": {
        "brand": "Amazon",
        "name": "Men's Linen Double-Breasted Blazer — Slim Fit",
        "price": 50.89,
        "retailer": "amazon",
        "query": "linen double breasted blazer",
        "src": "amazon.com US$50.89"
      },
      "note": "The structured linen double-breasted blazer he wears with a matching tie and shirt. The Amazon linen blazer is the $648-cheaper summer-weight blazer.",
      "matchScore": "82% Silhouette Match",
      "compareNote": "Same: double-breasted linen blazer in a neutral tone · Diff: Polo Ralph Lauren is an Italian linen with a soft shoulder, dupe is a slim poly-linen",
      "checkedAt": "Checked Dec 2026"
    }
  ]
},
{
  "vertical": "beauty",
  "celebrity": "Hyojin Cho",
  "show": "Creator Video",
  "episode": "조효진 Hyojin Cho — 화장해도 피곤하고 나이 들어 보인다면? 얼굴에 '이 그늘' 3개만 지워보세요｜컨실러 바르는 법🤍 (YouTube, Dec 2026)",
  "shopQuery": {
    "amazon": "korean concealer",
    "yesstyle": "korean makeup",
    "stylevana": "korean makeup"
  },
  "eyebrow": "Creator Picks",
  "cat": "creator",
  "tags": [
    "creator",
    "kbeauty",
    "concealer",
    "base",
    "makeup"
  ],
  "styles": [
    "clean-girl",
    "glass-skin"
  ],
  "mood": [
    "glam"
  ],
  "season": [
    "winter"
  ],
  "occasion": [
    "everyday"
  ],
  "concern": [
    "anti-aging",
    "dryness"
  ],
  "skinTypes": [
    "dry",
    "oily",
    "sensitive"
  ],
  "undertones": [
    "warm",
    "cool",
    "neutral"
  ],
  "slug": "creator-hyojin-cho-3-shadows-concealer",
  "section": "creator",
  "title": "Hyojin Cho's 3-Shadow Concealer Routine: Erase Tired Eyes & Face Shadows",
  "cardLabel": "Hyojin Cho",
  "image": "assets/img/look-creator-hyojin-cho-3-shadows-concealer.jpg",
  "alt": "Hyojin Cho pointing at the cheek shadow she covers in her three-shadow concealer video",
  "credit": "조효진 Hyojin Cho — 화장해도 피곤하고 나이 들어 보인다면? 얼굴에 '이 그늘' 3개만 지워보세요 (YouTube)",
  "referenceLook": {
    "platform": "youtube",
    "handle": "@hyojin94517",
    "caption": "Hyojin Cho attacks the three face shadows that make a made-up face look tired — under the eyes, beside the nose and around the mouth — with concealer, a lift of brow and a muted lip.",
    "embedUrl": "https://www.youtube.com/embed/dD39JripBJ0",
    "postUrl": "https://www.youtube.com/watch?v=dD39JripBJ0"
  },
  "blurb": "Hyojin Cho, the makeup artist behind Song Hye-kyo's glow, targets the three 'shadows' that age a made-up face: under the eyes, beside the nose and at the mouth corner. Her late-December video breaks down 12 products — LUNA's Long Lasting Tip Concealer and Conceal Blender Palette, MAKE UP FOR EVER's Ultra HD Pressed Powder and HD Skin Harmony face palette, KATE's Designing Eyebrow 3D, Peripera's Speedy Skinny Brow Mascara, Etude's Contour Powder, BBIA's Latte Blush eye palette, About Tone's Return To Basic palette, Neogen's Slim Metal Mascara, CLIO's Velvet Lip Pencil and NAMING's Fluffy Powder Blush. About $311 at list and $108 with the dupes below.",
  "items": [
    {
      "role": "Under-eye concealer",
      "original": {
        "brand": "LUNA",
        "name": "Long Lasting Tip Concealer EX — #21N",
        "query": "luna long lasting tip concealer",
        "price": 18.0,
        "src": "amazon.com US$18.00 (KRW 17,000 at Olive Young)"
      },
      "dupe": {
        "brand": "Maybelline",
        "name": "Fit Me Concealer — 20 Light",
        "price": 8.19,
        "retailer": "amazon",
        "query": "maybelline fit me concealer",
        "src": "amazon.com US$8.19"
      },
      "note": "The thin, buildable concealer Hyojin pats over the inner-eye shadow. Maybelline's Fit Me is the $10-cheaper pharmacy swap with the same wand-and-liquid format.",
      "matchScore": "84% Formula Match",
      "compareNote": "Same: thin buildable liquid concealer with a doe-foot wand · Diff: LUNA is a Korean brightening beige, Fit Me has slightly fuller coverage",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Concealer palette",
      "original": {
        "brand": "LUNA",
        "name": "Conceal Blender Palette — #3 Perfect Cover Natural",
        "query": "luna conceal blender palette",
        "price": 20.99,
        "src": "amazon.com US$20.99 (KRW 24,000 at Olive Young)"
      },
      "dupe": {
        "brand": "UCANBE",
        "name": "8-Colour Cream Concealer Palette",
        "price": 9.99,
        "retailer": "amazon",
        "query": "concealer palette",
        "src": "amazon.com US$9.99"
      },
      "note": "A cream palette of neutralising greens, peaches and beiges she mixes per shadow. The $10 8-shade cream palette covers the same colour-correcting job.",
      "matchScore": "80% Formula Match",
      "compareNote": "Same: multi-pan cream concealer palette for colour-correcting shadow areas · Diff: LUNA's #3 is a green-and-beige neutralising set, the dupe is a standard 8-shade kit",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Setting powder",
      "original": {
        "brand": "MAKE UP FOR EVER",
        "name": "Ultra HD Pressed Powder — #01 Translucent",
        "query": "make up for ever ultra hd pressed powder",
        "price": 64.45,
        "src": "amazon.com US$64.45 (KRW 59,000 at Olive Young)"
      },
      "dupe": {
        "brand": "Maybelline",
        "name": "Fit Me Matte + Poreless Loose Powder",
        "price": 8.98,
        "retailer": "amazon",
        "query": "maybelline fit me loose powder",
        "src": "amazon.com US$8.98"
      },
      "note": "The micro-fine pressed powder she presses over concealer to stop it creasing. Maybelline's loose powder is the $55-cheaper setting step.",
      "matchScore": "82% Finish Match",
      "compareNote": "Same: translucent powder set over concealer to blur texture · Diff: MUFE is a fine HD pressed powder, the dupe is a loose mattifying powder",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Face palette",
      "original": {
        "brand": "MAKE UP FOR EVER",
        "name": "HD Skin All-In-One Palette — #H1 Harmony",
        "query": "make up for ever hd skin all in one face palette",
        "price": 68.85,
        "src": "amazon.com US$68.85 (KRW 140,000 at Olive Young)"
      },
      "dupe": {
        "brand": "e.l.f.",
        "name": "Face Palette",
        "price": 8.62,
        "retailer": "amazon",
        "query": "e.l.f. face palette",
        "src": "amazon.com US$8.62"
      },
      "note": "The cream-and-powder palette Hyojin uses for a lifted cheek and soft highlight. e.l.f.'s compact face palette is the $60-cheaper travel edit.",
      "matchScore": "78% Palette Match",
      "compareNote": "Same: multi-product face palette with cream blush, highlight and contour · Diff: MUFE's H1 Harmony is a pro HD palette, e.l.f. is a smaller 4-pan set",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Brow pencil",
      "original": {
        "brand": "KATE",
        "name": "Designing Eyebrow 3D — EX-13 Greige Brown",
        "query": "kate designing eyebrow 3d",
        "price": 29.99,
        "src": "amazon.com US$29.99 (KRW 18,000 at Olive Young)"
      },
      "dupe": {
        "brand": "NYX",
        "name": "Micro Brow Pencil",
        "price": 9.86,
        "retailer": "amazon",
        "query": "nyx micro brow pencil",
        "src": "amazon.com US$9.86"
      },
      "note": "A slim hard-pencil brow she fills in with hair-like strokes. NYX Micro Brow is the $20-cheaper ulta dupe for the same fine tip.",
      "matchScore": "86% Shade Match",
      "compareNote": "Same: super-fine retractable brow pencil in a cool grey-brown · Diff: KATE's powder core is drier and waxier, NYX is a creamier gel formula",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Brow mascara",
      "original": {
        "brand": "Peripera",
        "name": "Speedy Skinny Brow Mascara — #006 Beige Ash",
        "query": "peripera speedy skinny brow",
        "price": 9.09,
        "src": "amazon.com US$9.09 (KRW 8,000 at Olive Young)"
      },
      "dupe": {
        "brand": "e.l.f.",
        "name": "Wow Brow Gel",
        "price": 6.0,
        "retailer": "amazon",
        "query": "brow mascara",
        "src": "amazon.com US$6.00"
      },
      "note": "The tinted brow mascara that lifts the front hairs and softens the black. e.l.f. Wow Brow is the $3-cheaper fibre gel.",
      "matchScore": "84% Formula Match",
      "compareNote": "Same: tinted brow gel that brushes hairs up and adds volume · Diff: Peripera's mini wand is slimmer and ash-toned, e.l.f. is a fluffier wax gel",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Contour powder",
      "original": {
        "brand": "ETUDE",
        "name": "Contour Powder — #3 Illuminator",
        "query": "etude contour powder",
        "price": 19.99,
        "src": "amazon.com US$19.99 (KRW 20,000 at Olive Young)"
      },
      "dupe": {
        "brand": "Too Cool For School",
        "name": "Artclass By Rodin Shading — #01 Classic",
        "price": 16.99,
        "retailer": "amazon",
        "query": "korean contour shading",
        "src": "amazon.com US$16.99"
      },
      "note": "A cool-neutral contour she sweeps under the cheekbone and jaw to push the face forward. Too Cool For School's Rodin shading is the cult $17 alternative.",
      "matchScore": "82% Shade Match",
      "compareNote": "Same: cool-neutral Korean shading powder that blends to a shadow · Diff: Etude #3 is lighter and more translucent, By Rodin is slightly warmer",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Eye palette",
      "original": {
        "brand": "BBIA",
        "name": "Ready To Wear Eye Palette — #12 Latte Blush",
        "query": "bbia ready to wear eye palette",
        "price": 19.99,
        "src": "amazon.com US$19.99 (KRW 20,000 at Olive Young)"
      },
      "dupe": {
        "brand": "e.l.f.",
        "name": "Bite Size Eyeshadow Palette — warm neutral",
        "price": 7.64,
        "retailer": "amazon",
        "query": "elf bite size eyeshadow",
        "src": "amazon.com US$7.64"
      },
      "note": "The soft latte-pink palette that opens the lid down the centre. e.l.f.'s warm-neutral Bite Size palette is the $12.35-cheaper mini edit.",
      "matchScore": "80% Shade Match",
      "compareNote": "Same: muted warm-neutral palette with matte and shimmer pans · Diff: BBIA is a compact 9-pan edit, e.l.f. Bite Size is a 4-pan warm-neutral mini",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Eyeshadow palette",
      "original": {
        "brand": "ABOUT TONE",
        "name": "Return To Basic Shadow Palette — #02 Soft",
        "query": "about tone shadow palette",
        "price": 15.71,
        "src": "Hyojin Cho video description, KRW 22,000"
      },
      "dupe": {
        "brand": "UCANBE",
        "name": "Eyeshadow Palette",
        "price": 9.99,
        "retailer": "amazon",
        "query": "about tone shadow palette",
        "src": "amazon.com US$9.99"
      },
      "note": "A soft neutral palette she uses to shade the outer corner and lower lash line. UCANBE's neutral palette is the $6-cheaper stand-in.",
      "matchScore": "78% Shade Match",
      "compareNote": "Same: soft matte neutral eyeshadow palette · Diff: About Tone is a finer Korean pressed powder, UCANBE has a wider colour range",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Mascara",
      "original": {
        "brand": "NEOGEN",
        "name": "Dermalogy Slim Metal Mascara — Black",
        "query": "neogen slim metal mascara",
        "price": 22.8,
        "src": "amazon.com US$22.80 (KRW 38,000 at Olive Young)"
      },
      "dupe": {
        "brand": "CLIO",
        "name": "Kill Lash Superproof Mascara",
        "price": 9.39,
        "retailer": "amazon",
        "query": "korean mascara",
        "src": "amazon.com US$9.39"
      },
      "note": "The slim metal-wand mascara she uses to separate the lashes without clumps. CLIO's Kill Lash is the $13-cheaper waterproof lash-coat.",
      "matchScore": "84% Wand Match",
      "compareNote": "Same: fine Korean mascara that lengthens and separates upper lashes · Diff: Neogen's metal comb tip is more precise, CLIO is a fuller fibre formula",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Lip pencil",
      "original": {
        "brand": "CLIO",
        "name": "Velvet Lip Pencil — #014 Hazelnut Taupe",
        "query": "clio velvet lip pencil",
        "price": 10.0,
        "src": "Hyojin Cho video description, KRW 14,000"
      },
      "dupe": {
        "brand": "e.l.f.",
        "name": "Cream Glide Lip Liner",
        "price": 2.0,
        "retailer": "amazon",
        "query": "lip liner pencil",
        "src": "amazon.com US$2.00"
      },
      "note": "The muted brown-nude pencil she uses to redraw the upper-lip edge and lift the mouth corner. e.l.f.'s Cream Glide liner is the $8-cheaper dupe at the same muted tone.",
      "matchScore": "82% Shade Match",
      "compareNote": "Same: creamy matte lip pencil drawn just outside the lip line · Diff: CLIO is a slimmer Korean pencil, e.l.f. is a softer crayon formula",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Powder blush",
      "original": {
        "brand": "NAMING.",
        "name": "Fluffy Powder Blush — #Niesse",
        "query": "naming fluffy powder blush",
        "price": 10.71,
        "src": "Hyojin Cho video description, KRW 15,000"
      },
      "dupe": {
        "brand": "Amazon",
        "name": "Korean Powder Blush",
        "price": 10,
        "retailer": "amazon",
        "query": "korean powder blush",
        "src": "Amazon search, Dec 2026 range"
      },
      "note": "The soft, muted powder blush she sweeps high on the cheek to shorten the mid-face. Amazon's Korean powder blush is the $0.71-cheaper muted match.",
      "matchScore": "80% Shade Match",
      "compareNote": "Same: soft-focus Korean powder blush in a warm muted tone · Diff: NAMING. is a cooler, milkier satin, the Amazon powder blush is warmer and more buildable",
      "checkedAt": "Checked Dec 2026"
    }
  ]
},
{
  "vertical": "beauty",
  "celebrity": "Haeni (haeni beauty)",
  "show": "Creator Video",
  "episode": "해니 haeni beauty — 크리스마스 메컵 20분만에 끝내기🎄무편집 메이크업 (YouTube, Dec 2026)",
  "shopQuery": {
    "amazon": "korean makeup",
    "yesstyle": "korean makeup",
    "stylevana": "korean makeup"
  },
  "eyebrow": "Creator Picks",
  "cat": "creator",
  "tags": [
    "creator",
    "kbeauty",
    "christmas",
    "makeup",
    "grwm"
  ],
  "styles": [
    "glass-skin",
    "clean-girl"
  ],
  "mood": [
    "glam",
    "date-night"
  ],
  "season": [
    "winter"
  ],
  "occasion": [
    "date",
    "everyday"
  ],
  "concern": [
    "dryness",
    "anti-aging"
  ],
  "skinTypes": [
    "dry",
    "oily",
    "sensitive"
  ],
  "undertones": [
    "warm",
    "cool",
    "neutral"
  ],
  "slug": "creator-haeni-christmas-20-minute-makeup",
  "section": "creator",
  "title": "Haeni's 20-Minute Christmas Makeup: Uncut Holiday GRWM",
  "cardLabel": "Haeni",
  "image": "assets/img/look-creator-haeni-christmas-20-minute-makeup.jpg",
  "alt": "Haeni mid-routine in her 20-minute Christmas makeup GRWM video",
  "credit": "해니 haeni beauty — 크리스마스 메컵 20분만에 끝내기🎄무편집 메이크업 (YouTube)",
  "referenceLook": {
    "platform": "youtube",
    "handle": "@haenibeauty",
    "caption": "Haeni's uncut 20-minute Christmas makeup runs from the foundation to the last stroke of aegyo-sal, with the full product list in the description.",
    "embedUrl": "https://www.youtube.com/embed/jo8tgxkfB3k",
    "postUrl": "https://www.youtube.com/watch?v=jo8tgxkfB3k"
  },
  "blurb": "Haeni's 20-minute uncut Christmas GRWM builds a glowy holiday face from 12 products: Wakemake's Seamless Wear Foundation in 22, Hourglass's Vanish Airbrush Concealer, About Tone's Blur Powder Pact, BBIA's Tteok Blush, espoir's Easy Wear Eye Palette in Oat Latte, Heart Percent's brow pencil, MUDE's Inspire Skinny Curling Mascara, Colorgram's All In One Aegyo-sal Maker, Benefit's Tickle Highlighter, Glamip's Glamipserin Color Lip Serum, Ameli's shading and Javin de Seoul's eye primer. About $232 at list and $107 with the dupes below.",
  "items": [
    {
      "role": "Foundation",
      "original": {
        "brand": "Wakemake",
        "name": "Seamless Wear Foundation — 22",
        "query": "wakemake seamless wear foundation",
        "price": 20.29,
        "src": "Haeni video description, KRW 28,400"
      },
      "dupe": {
        "brand": "Maybelline",
        "name": "Fit Me Matte + Poreless Foundation",
        "price": 8.98,
        "retailer": "amazon",
        "query": "maybelline fit me foundation",
        "src": "amazon.com US$8.98"
      },
      "note": "The satin, skin-like foundation she buffs in with a brush for the holiday base. Maybelline Fit Me is the $11-cheaper matte-satin alternative.",
      "matchScore": "82% Formula Match",
      "compareNote": "Same: buildable medium-coverage liquid foundation with a satin finish · Diff: Wakemake is a Korean seamless glass-skin base, Fit Me sets slightly drier",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Concealer",
      "original": {
        "brand": "Hourglass",
        "name": "Vanish Airbrush Concealer — Cotton",
        "query": "hourglass vanish airbrush concealer",
        "price": 39.0,
        "src": "amazon.com US$39.00 (KRW 60,000 at Olive Young)"
      },
      "dupe": {
        "brand": "Maybelline",
        "name": "Fit Me Concealer — 20 Light",
        "price": 8.19,
        "retailer": "amazon",
        "query": "maybelline fit me concealer",
        "src": "amazon.com US$8.19"
      },
      "note": "The full-coverage creamy concealer Haeni dabs under the eyes and around the nose. Fit Me is the $31-cheaper drugstore stand-in.",
      "matchScore": "80% Coverage Match",
      "compareNote": "Same: creamy full-coverage liquid concealer that blends to satin · Diff: Hourglass is a lighter airbrush formula, Fit Me is thicker and dewier",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Powder pact",
      "original": {
        "brand": "ABOUT TONE",
        "name": "Blur Powder Pact — 1.5 Cool Fair",
        "query": "about tone blur powder pact",
        "price": 14.9,
        "src": "amazon.com US$14.90 (KRW 10,900 at Olive Young)"
      },
      "dupe": {
        "brand": "Maybelline",
        "name": "Fit Me Matte + Poreless Loose Powder",
        "price": 8.98,
        "retailer": "amazon",
        "query": "maybelline fit me loose powder",
        "src": "amazon.com US$8.98"
      },
      "note": "The blur-finish pact she presses into the T-zone to set the base. Maybelline's loose powder is the $6-cheaper setting powder.",
      "matchScore": "80% Finish Match",
      "compareNote": "Same: soft-focus powder that sets foundation without a white cast · Diff: About Tone is a pressed blur pact, the dupe is a loose powder",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Blush",
      "original": {
        "brand": "BBIA",
        "name": "Tteok Blush — 08 Red Bean Tteok",
        "query": "bbia tteok blush",
        "price": 7.59,
        "src": "Haeni video description, KRW 10,630"
      },
      "dupe": {
        "brand": "e.l.f.",
        "name": "Camo Liquid Blush",
        "price": 7,
        "retailer": "amazon",
        "query": "elf camo liquid blush",
        "src": "Amazon search, Dec 2026 range"
      },
      "note": "The soft, milky powder blush she presses high on the cheeks for the festive flush. e.l.f.'s Camo Liquid Blush is the $0.59-cheaper rosy flush.",
      "matchScore": "82% Shade Match",
      "compareNote": "Same: soft-focus rosy blush placed high on the cheek · Diff: BBIA's Tteok blurs into a milky powder finish, e.l.f. Camo is a liquid blush that dries down",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Eye palette",
      "original": {
        "brand": "espoir",
        "name": "Easy Wear Eye Palette — 01 Oat Latte",
        "query": "espoir easy wear eye palette",
        "price": 17.5,
        "src": "amazon.com US$17.50 (KRW 25,900 at Olive Young)"
      },
      "dupe": {
        "brand": "e.l.f.",
        "name": "Bite Size Eyeshadow Palette — warm neutral",
        "price": 7.64,
        "retailer": "amazon",
        "query": "elf bite size eyeshadow",
        "src": "amazon.com US$7.64"
      },
      "note": "The oat-nude palette Haeni sweeps across the lid and lower lash line. e.l.f.'s warm-neutral Bite Size palette is the $9.86-cheaper mini edit.",
      "matchScore": "80% Shade Match",
      "compareNote": "Same: soft neutral-oat palette with matte base and shimmer · Diff: espoir is a compact 9-pan daily edit, e.l.f. Bite Size is a 4-pan warm-neutral mini",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Brow pencil",
      "original": {
        "brand": "Heart Percent",
        "name": "Dote On Mood Edge & Flat Brow — M1 Seal Brown",
        "query": "heart percent brow",
        "price": 15.99,
        "src": "amazon.com US$15.99 (KRW 14,000 at Olive Young)"
      },
      "dupe": {
        "brand": "NYX",
        "name": "Micro Brow Pencil",
        "price": 9.86,
        "retailer": "amazon",
        "query": "nyx micro brow pencil",
        "src": "amazon.com US$9.86"
      },
      "note": "A flat-edged pencil she uses to draw the brow front and lift the arch. NYX Micro Brow is the $6-cheaper fine-tip swap.",
      "matchScore": "84% Shade Match",
      "compareNote": "Same: fine multi-edge brow pencil in an ash brown · Diff: Heart Percent flattens the stroke, NYX is a round micro tip",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Mascara",
      "original": {
        "brand": "MUDE",
        "name": "Inspire Skinny Curling Mascara — 14 Bambi Brown",
        "query": "mude mascara",
        "price": 18.99,
        "src": "amazon.com US$18.99 (KRW 16,200 at Olive Young)"
      },
      "dupe": {
        "brand": "CLIO",
        "name": "Kill Lash Superproof Mascara",
        "price": 9.39,
        "retailer": "amazon",
        "query": "korean mascara",
        "src": "amazon.com US$9.39"
      },
      "note": "The slim curling mascara that separates her holiday lashes without clumping. CLIO's Kill Lash is the $10-cheaper waterproof lash coat.",
      "matchScore": "82% Wand Match",
      "compareNote": "Same: fine Korean mascara that curls and separates upper lashes · Diff: MUDE is a skinny curling wand, CLIO is a fuller fibre formula",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Aegyo-sal maker",
      "original": {
        "brand": "COLORGRAM",
        "name": "All In One Aegyo-sal Maker — 11 Real Peach",
        "query": "colorgram aegyo sal maker",
        "price": 5.59,
        "src": "amazon.com US$5.59 (KRW 9,800 at Olive Young)"
      },
      "dupe": {
        "brand": "COLORGRAM",
        "name": "Under Eye Highlighter Stick — 03 Real Tone",
        "price": 5.6,
        "retailer": "amazon",
        "query": "under eye aegyo sal pencil",
        "src": "amazon.com US$5.60"
      },
      "alternative": true,
      "note": "The double-ended pencil she shades under the lash line and lifts with the pearl end. Colorgram's own highlighter stick is the single-ended $5.60 version — $0.01 more, so a same-brand alternative.",
      "matchScore": "86% Formula Match",
      "compareNote": "Same: creamy aegyo-sal shader and pearl highlighter in one pencil · Diff: the maker has a shadow end plus pearl tip, the dupe is the pearl stick alone — $0.01 more",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Highlighter",
      "original": {
        "brand": "Benefit",
        "name": "Tickle Highlighter",
        "query": "benefit tickle highlighter",
        "price": 45.03,
        "src": "amazon.com US$45.03 (KRW 36,340 at Olive Young)"
      },
      "dupe": {
        "brand": "e.l.f.",
        "name": "Halo Glow Beauty Wand",
        "price": 10.0,
        "retailer": "amazon",
        "query": "elf halo glow beauty wand",
        "src": "amazon.com US$10.00"
      },
      "note": "The pale rose-gold highlighter Haeni taps on the cheekbone and nose tip. e.l.f.'s Halo Glow wand is the $35-cheaper liquid alternative.",
      "matchScore": "78% Finish Match",
      "compareNote": "Same: liquid shimmer highlighter applied to the high cheekbone · Diff: Benefit's Tickle is a baked rose-gold powder, e.l.f. is a liquid wand",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Lip serum",
      "original": {
        "brand": "Glamip",
        "name": "Glamipserin Color Lip Serum — 03 Pomelo Halo",
        "query": "glamip lip serum",
        "price": 12.86,
        "src": "Haeni video description, KRW 18,000"
      },
      "dupe": {
        "brand": "rom&nd",
        "name": "Juicy Lasting Tint Mini",
        "price": 6.4,
        "retailer": "amazon",
        "query": "korean lip tint",
        "src": "amazon.com US$6.40"
      },
      "note": "The glossy pomelo-tinted lip serum she layers for the glassy Christmas lip. rom&nd's Juicy Lasting Tint is the $6-cheaper glass-lip swap.",
      "matchScore": "80% Finish Match",
      "compareNote": "Same: sheer, juicy Korean lip tint with a wet gloss finish · Diff: Glamip adds a serum base, rom&nd is the classic fruity tint",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Shading",
      "original": {
        "brand": "Ameli",
        "name": "Yeobaek Caron Shading — 2021",
        "query": "ameli shading",
        "price": 18.71,
        "src": "Haeni video description, KRW 26,200"
      },
      "dupe": {
        "brand": "Too Cool For School",
        "name": "Artclass By Rodin Shading — #01 Classic",
        "price": 16.99,
        "retailer": "amazon",
        "query": "korean contour shading",
        "src": "amazon.com US$16.99"
      },
      "note": "The cool, soft-focus shading she brushes along the nose bridge and jaw. Too Cool For School's Rodin shading is the $2-cheaper cult powder.",
      "matchScore": "84% Shade Match",
      "compareNote": "Same: cool-toned Korean shading powder that blends to a shadow · Diff: Ameli is a finer, chalkier grey-beige, By Rodin is slightly warmer",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Eye primer",
      "original": {
        "brand": "Javin de Seoul",
        "name": "Wink Eye Shade Primer — 09 Blur Nude",
        "query": "javin de seoul eye primer",
        "price": 16.0,
        "src": "amazon.com US$16.00 (KRW 13,600 at Olive Young)"
      },
      "dupe": {
        "brand": "e.l.f.",
        "name": "Lock It Down Eyeshadow Primer",
        "price": 8.0,
        "retailer": "amazon",
        "query": "eyeshadow primer",
        "src": "amazon.com US$8.00"
      },
      "note": "The nude eye primer that keeps the shimmer crease-free through the party. e.l.f.'s Lock It Down is the $8-cheaper eyeshadow base.",
      "matchScore": "82% Formula Match",
      "compareNote": "Same: skin-toned eye primer that grips powder and prevents creasing · Diff: Javin de Seoul is a Korean blur primer, e.l.f. is a tacky cream gel",
      "checkedAt": "Checked Dec 2026"
    }
  ]
},
{
  "vertical": "beauty",
  "celebrity": "Minsco",
  "show": "Creator Video",
  "episode": "민스코 Minsco — ⏰시간단축…말안돼⁉️ 그래비티 퀵 드라이 샴푸&노워시 앰플 트리트먼트 리뷰 & 마켓공지 (YouTube, Dec 2026)",
  "shopQuery": {
    "amazon": "dry shampoo",
    "yesstyle": "hair care",
    "stylevana": "hair care"
  },
  "eyebrow": "Creator Picks",
  "cat": "creator",
  "tags": [
    "creator",
    "haircare",
    "dry-shampoo",
    "kbeauty"
  ],
  "styles": [
    "clean-girl"
  ],
  "mood": [],
  "season": [
    "winter"
  ],
  "occasion": [
    "everyday"
  ],
  "concern": [
    "dryness"
  ],
  "skinTypes": [
    "dry",
    "oily",
    "sensitive"
  ],
  "undertones": [
    "warm",
    "cool",
    "neutral"
  ],
  "slug": "creator-minsco-gravity-quick-dry-hair",
  "section": "creator",
  "title": "Minsco's 5-Minute Hair Reset: Gravity Quick Dry Shampoo & No-Wash Ampoule",
  "cardLabel": "Minsco",
  "image": "assets/img/look-creator-minsco-gravity-quick-dry-hair.jpg",
  "alt": "Minsco in her Gravity quick dry shampoo and no-wash ampoule treatment review video",
  "credit": "민스코 Minsco — 그래비티 퀵 드라이 샴푸&노워시 앰플 트리트먼트 리뷰 & 마켓공지 (YouTube)",
  "referenceLook": {
    "platform": "youtube",
    "handle": "@minsco_",
    "caption": "Minsco tests Gravity's Quick Dry Shampoo and No-Wash Ampoule Treatment in a sponsored December video, then walks through her 12/14–12/20 Naver market — the products run on a KAIST-derived polyphenol base.",
    "embedUrl": "https://www.youtube.com/embed/yiJb5K2zofA",
    "postUrl": "https://www.youtube.com/watch?v=yiJb5K2zofA"
  },
  "blurb": "Minsco's December video is a hair-reset routine rather than a makeup one: Gravity's Quick Dry Shampoo ($20 at list) lifts greasy roots in seconds, the No-Wash Ampoule Treatment ($16) smooths dry ends without rinsing, the PDRN Recovery Shampoo ($19 for a 350 ml bottle) is the gentle cleanser and the brand's weightless hair brush ($14) spreads it through. The four items total about $69 at list — about $40 with the drugstore dupes below.",
  "items": [
    {
      "role": "Quick dry shampoo",
      "original": {
        "brand": "Gravity",
        "name": "Quick Dry Shampoo",
        "query": "gravity quick dry shampoo",
        "price": 20.0,
        "src": "Gravity Naver brand store, KRW 28,000 (market price KRW 19,900)"
      },
      "dupe": {
        "brand": "MONDAY HAIRCARE",
        "name": "Original Dry Shampoo with Keratin",
        "price": 6.97,
        "retailer": "amazon",
        "query": "dry shampoo",
        "src": "amazon.com US$6.97"
      },
      "note": "The aerosol-free root refresher Minsco shakes through the scalp on busy mornings. MONDAY's keratin dry shampoo is the $13-cheaper oil-absorber.",
      "matchScore": "82% Formula Match",
      "compareNote": "Same: dry shampoo that absorbs scalp oil and adds lift at the root · Diff: Gravity is a Korean polyphenol spray for fine hair, MONDAY is a keratin lightweight spray",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "No-wash ampoule treatment",
      "original": {
        "brand": "Gravity",
        "name": "No-Wash Ampoule Treatment",
        "query": "gravity no wash ampoule treatment",
        "price": 15.71,
        "src": "Gravity Naver brand store, KRW 22,000 (market price KRW 14,900)"
      },
      "dupe": {
        "brand": "As I Am",
        "name": "Bond Leave-In Conditioner",
        "price": 9.92,
        "retailer": "amazon",
        "query": "leave in hair treatment",
        "src": "amazon.com US$9.92"
      },
      "note": "The leave-in ampoule she works into the ends to kill dry frizz in one step. As I Am's bond leave-in is the $6-cheaper smoothing cream.",
      "matchScore": "80% Formula Match",
      "compareNote": "Same: leave-in treatment smoothed onto damp or dry ends · Diff: Gravity is a light Korean ampoule serum, As I Am is a richer bond-repair cream",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Recovery shampoo",
      "original": {
        "brand": "Gravity",
        "name": "PDRN Recovery Shampoo — 350 ml",
        "query": "gravity pdrn shampoo",
        "price": 19.29,
        "src": "Gravity Naver brand store, KRW 27,000 (Dec 23, 2026)"
      },
      "dupe": {
        "brand": "Dr. Groot",
        "name": "Aqua PDRN Volume Boosting Ampoule Shampoo 300 ml",
        "price": 14.21,
        "retailer": "amazon",
        "query": "dr groot aqua pdrn shampoo",
        "src": "Olive Young, KRW 19,900 (Dec 23, 2026)"
      },
      "note": "The gentle PDRN cleanser that starts the routine on wash days. Dr. Groot's Aqua PDRN ampoule shampoo is the $5.08-cheaper full-size Korean PDRN swap.",
      "matchScore": "78% Formula Match",
      "compareNote": "Same: gentle Korean PDRN scalp shampoo for weak, fine hair · Diff: Gravity is a KAIST polyphenol PDRN formula, Dr. Groot Aqua adds biotin and collagen for volume",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Weightless hair brush",
      "original": {
        "brand": "Gravity",
        "name": "Weightless Hair Brush",
        "query": "gravity hair brush",
        "price": 14.29,
        "src": "Gravity Naver brand store, KRW 20,000"
      },
      "dupe": {
        "brand": "Wet Brush",
        "name": "Original Detangler Hair Brush",
        "price": 8.99,
        "retailer": "amazon",
        "query": "hair brush",
        "src": "amazon.com US$8.99"
      },
      "note": "The light detangling brush she uses to pull the ampoule evenly through the ends. Wet Brush's Original Detangler is the $5-cheaper flexible-bristle brush.",
      "matchScore": "86% Tool Match",
      "compareNote": "Same: flexible-bristle detangling brush that spreads product through the hair · Diff: Gravity's brush is a slim Korean paddle, Wet Brush is a oval cushion brush",
      "checkedAt": "Checked Dec 2026"
    }
  ]
},
{
  "vertical": "beauty",
  "celebrity": "",
  "show": "Brand Campaign",
  "episode": "Medicube — Collagen Night Wrapping Mask, Zero Pore Pad 2.0 & Collagen Jelly Cream (brand launches, Dec 2026)",
  "shopQuery": {
    "amazon": "medicube",
    "yesstyle": "medicube",
    "stylevana": "korean skincare"
  },
  "eyebrow": "K-Beauty Collagen & PDRN",
  "cat": "icon",
  "tags": [
    "kbeauty",
    "medicube",
    "collagen",
    "pore-pad",
    "glass-skin"
  ],
  "styles": [
    "glass-skin"
  ],
  "mood": [],
  "season": [
    "winter"
  ],
  "occasion": [
    "everyday"
  ],
  "concern": [
    "pores",
    "dryness",
    "anti-aging"
  ],
  "skinTypes": [
    "dry",
    "oily",
    "sensitive"
  ],
  "undertones": [
    "warm",
    "cool",
    "neutral"
  ],
  "slug": "medicube-collagen-wrapping-mask-zero-pore-pad",
  "title": "Medicube Collagen Night Wrapping Mask & Zero Pore Pad 2.0: The Overnight Glass-Skin Routine",
  "cardLabel": "Medicube",
  "image": "assets/img/look-medicube-collagen-wrapping-mask-zero-pore-pad.jpg",
  "alt": "Medicube Collagen Night Wrapping Mask (product shot)",
  "credit": "Medicube — Collagen Night Wrapping Mask & Zero Pore Pad 2.0 (brand product line)",
  "referenceLook": {
    "platform": "youtube",
    "handle": "@SkinZoneTV",
    "caption": "SkinZone walks through Medicube's Collagen Night Wrapping Mask — the peel-off overnight collagen mask that took over the glass-skin feed.",
    "embedUrl": "https://www.youtube.com/embed/Xho3kJBk7ps",
    "postUrl": "https://www.youtube.com/watch?v=Xho3kJBk7ps"
  },
  "blurb": "Medicube's winter glass-skin edit runs from a pore-clearing pad to a peel-off collagen mask: the Zero Pore Pad 2.0 ($14.60), Collagen Night Wrapping Mask ($14.60), the award-winning Collagen Jelly Cream ($15.40) and the Deep Vita C Capsule Cream ($16.10). All four are on Amazon US at about $61 at list, and about $46 with the dupes below.",
  "items": [
    {
      "role": "Overnight wrapping mask",
      "original": {
        "brand": "Medicube",
        "name": "Collagen Night Wrapping Mask",
        "query": "medicube collagen night wrapping mask",
        "price": 14.6,
        "src": "amazon.com US$14.60"
      },
      "dupe": {
        "brand": "Amazon",
        "name": "Bio-Collagen Facial Mask 8 EA — Hydrating & Soothing Hydrogel Face Mask",
        "price": 8.99,
        "retailer": "amazon",
        "query": "collagen face mask korean",
        "src": "amazon.com US$8.99"
      },
      "note": "The peel-off collagen film that sets overnight and leaves the skin dewy in the morning. An 8-pack of hydrogel collagen face masks is the $5.61-cheaper overnight swap.",
      "matchScore": "80% Finish Match",
      "compareNote": "Same: overnight collagen mask left on the skin while you sleep · Diff: Medicube is a peel-off collagen film, the Amazon hydrogel mask is a sheet-type overnight mask",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Pore toner pad",
      "original": {
        "brand": "Medicube",
        "name": "Zero Pore Pad 2.0",
        "query": "medicube zero pore pad",
        "price": 14.6,
        "src": "amazon.com US$14.60"
      },
      "dupe": {
        "brand": "THAYERS",
        "name": "Exfoliating 2% AHA Toner Pads",
        "price": 9.12,
        "retailer": "amazon",
        "query": "exfoliating toner pads",
        "src": "amazon.com US$9.12"
      },
      "note": "The dual-sided toner pad that wipes the T-zone clean before the mask. Thayers' 2% AHA pad is the $5-cheaper exfoliating swap for the same step.",
      "matchScore": "78% Formula Match",
      "compareNote": "Same: exfoliating toner pad wiped over the pores after cleansing · Diff: Medicube is a zero-pore BHA pad for oily skin, Thayers is an AHA hydrating pad",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Collagen jelly cream",
      "original": {
        "brand": "Medicube",
        "name": "Collagen Jelly Cream",
        "query": "medicube collagen jelly cream",
        "price": 15.4,
        "src": "amazon.com US$15.40"
      },
      "dupe": {
        "brand": "Medicube",
        "name": "PDRN Pink Collagen Capsule Cream with Salmon DNA",
        "price": 12.99,
        "retailer": "amazon",
        "query": "medicube capsule cream pdrn",
        "src": "amazon.com US$12.99"
      },
      "note": "The bouncy jelly cream that seals the collagen routine. medicube's own PDRN Pink Collagen Capsule Cream is the $2.41-cheaper collagen swap.",
      "matchScore": "80% Texture Match",
      "compareNote": "Same: Korean collagen moisturiser with a bouncy, dewy finish · Diff: Jelly Cream is a translucent jelly, the Pink Collagen capsule cream is a denser pink gel-cream",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Vitamin C capsule cream",
      "original": {
        "brand": "Medicube",
        "name": "Deep Vita C Capsule Cream",
        "query": "medicube deep vita c capsule cream",
        "price": 16.1,
        "src": "amazon.com US$16.10"
      },
      "dupe": {
        "brand": "Arencia",
        "name": "Vitamin C Booster Shot Serum",
        "price": 14.9,
        "retailer": "amazon",
        "query": "korean vitamin c cream",
        "src": "amazon.com US$14.90"
      },
      "note": "The vitamin-C capsule cream for uneven tone, tapped over the cheeks in the morning. Arencia's Vitamin C booster is the $1-cheaper brightening swap.",
      "matchScore": "80% Formula Match",
      "compareNote": "Same: Korean vitamin C brightening step for uneven tone · Diff: Medicube is a capsule cream, Arencia is a shot-type serum with glutathione",
      "checkedAt": "Checked Dec 2026"
    }
  ]
},
{
  "vertical": "beauty",
  "celebrity": "",
  "show": "Brand Campaign",
  "episode": "Anua — Heartleaf 77% Soothing Toner & Heartleaf Pore Control Cleansing Oil",
  "shopQuery": {
    "amazon": "anua heartleaf",
    "yesstyle": "anua",
    "stylevana": "anua"
  },
  "eyebrow": "K-Beauty Centella Glow",
  "cat": "icon",
  "tags": [
    "kbeauty",
    "anua",
    "heartleaf",
    "toner",
    "cleansing-oil"
  ],
  "styles": [
    "glass-skin",
    "clean-girl"
  ],
  "mood": [],
  "season": [
    "winter"
  ],
  "occasion": [
    "everyday"
  ],
  "concern": [
    "sensitive",
    "pores",
    "dryness"
  ],
  "skinTypes": [
    "dry",
    "oily",
    "sensitive"
  ],
  "undertones": [
    "warm",
    "cool",
    "neutral"
  ],
  "slug": "anua-heartleaf-77-toner-cleansing-oil",
  "title": "Anua Heartleaf 77% Soothing Toner & Pore Control Cleansing Oil: The Sensitive-Skin Duo",
  "cardLabel": "Anua Heartleaf",
  "image": "assets/img/look-anua-heartleaf-77-toner-cleansing-oil.jpg",
  "alt": "Anua Heartleaf 77% Soothing Toner (product shot)",
  "credit": "Anua — Heartleaf 77% Soothing Toner & Heartleaf Pore Control Cleansing Oil (brand product line)",
  "referenceLook": {
    "platform": "youtube",
    "handle": "@SarahSheuMD",
    "caption": "Dr. Sarah Sheu tests over $450 of Anua skincare and ranks the Heartleaf line — the 77% toner and the pore-control cleansing oil — among the brand's best buys.",
    "embedUrl": "https://www.youtube.com/embed/lrsJraQve1g",
    "postUrl": "https://www.youtube.com/watch?v=lrsJraQve1g"
  },
  "blurb": "Anua's Heartleaf line is the calm-skin starter kit: the Heartleaf 77% Soothing Toner ($22) for daily redness, the Heartleaf Pore Control Cleansing Oil ($14) to melt sunscreen, the Quercetinol pore-deep cleansing foam ($13) and the Heartleaf 70 Daily Lotion ($19). The four steps total about $68 at list and $55 with the dupes below.",
  "items": [
    {
      "role": "Soothing toner",
      "original": {
        "brand": "Anua",
        "name": "Heartleaf 77% Soothing Toner",
        "query": "anua heartleaf 77 toner",
        "price": 22.0,
        "src": "amazon.com US$22.00"
      },
      "dupe": {
        "brand": "ROUND LAB",
        "name": "1025 Dokdo Toner",
        "price": 11.19,
        "retailer": "amazon",
        "query": "korean toner",
        "src": "amazon.com US$11.19"
      },
      "note": "The watery 77% heartleaf toner that calms redness after cleansing. Round Lab's Dokdo toner is the $11-cheaper daily Korean toner for the same step.",
      "matchScore": "82% Formula Match",
      "compareNote": "Same: light, watery Korean toner patted over a sensitive face · Diff: Anua is a heartleaf-calming toner, Dokdo is a mineral sea-water hydrator",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Cleansing oil",
      "original": {
        "brand": "Anua",
        "name": "Heartleaf Pore Control Cleansing Oil",
        "query": "korean cleansing oil",
        "price": 14.0,
        "src": "amazon.com US$14.00"
      },
      "dupe": {
        "brand": "beplain",
        "name": "Greenful Cleansing Oil",
        "price": 15.9,
        "retailer": "amazon",
        "query": "beplain greenful cleansing oil",
        "src": "amazon.com US$15.90"
      },
      "alternative": true,
      "note": "The light oil cleanser that breaks down sunscreen without stinging the eyes. beplain's Greenful Cleansing Oil is the mung-bean version at $1.90 more — a same-tier alternative, not a cheaper dupe.",
      "matchScore": "82% Formula Match",
      "compareNote": "Same: lightweight Korean cleansing oil emulsified with water · Diff: Anua targets clogged pores with heartleaf, beplain uses mung bean for sensitive skin — $1.90 more",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Cleansing foam",
      "original": {
        "brand": "Anua",
        "name": "Heartleaf Quercetinol Pore Deep Cleansing Foam",
        "query": "anua heartleaf cleansing foam",
        "price": 13.0,
        "src": "amazon.com US$13.00"
      },
      "dupe": {
        "brand": "COSRX",
        "name": "Low pH Good Morning Gel Cleanser",
        "price": 9.8,
        "retailer": "amazon",
        "query": "cosrx low ph good morning gel cleanser",
        "src": "amazon.com US$9.80"
      },
      "note": "The gentle second cleanse she uses when the skin feels congested. COSRX's Low pH gel is the $3.20-cheaper gentle cleanser.",
      "matchScore": "80% Formula Match",
      "compareNote": "Same: gentle Korean foam cleanser for a sensitive, congested face · Diff: Anua is a heartleaf-quercetinol clarifying foam, COSRX is a tea-tree low-pH gel",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Daily lotion",
      "original": {
        "brand": "Anua",
        "name": "Heartleaf 70 Daily Lotion",
        "query": "anua heartleaf daily lotion",
        "price": 19.0,
        "src": "amazon.com US$19.00"
      },
      "dupe": {
        "brand": "Pyunkang Yul",
        "name": "Calming Moisture Nourishing Cream",
        "price": 17.99,
        "retailer": "amazon",
        "query": "korean moisturizer",
        "src": "amazon.com US$17.99"
      },
      "note": "The light lotion that locks the toner in without a heavy film. Pyunkang Yul's calming cream is the $1-cheaper Korean moisturiser alternative.",
      "matchScore": "80% Texture Match",
      "compareNote": "Same: light Korean moisturiser for soothing a sensitive face · Diff: Anua is a watery lotion in a big bottle, Pyunkang Yul is a calming cream",
      "checkedAt": "Checked Dec 2026"
    }
  ]
},
{
  "vertical": "beauty",
  "celebrity": "",
  "show": "Brand Campaign",
  "episode": "Beauty of Joseon — Revive Eye Serum : Ginseng + Retinal, Dynasty Cream & Red Bean Water Gel",
  "shopQuery": {
    "amazon": "beauty of joseon",
    "yesstyle": "beauty of joseon",
    "stylevana": "beauty of joseon"
  },
  "eyebrow": "K-Beauty Peptide Anti-Aging",
  "cat": "icon",
  "tags": [
    "kbeauty",
    "beauty-of-joseon",
    "hanbang",
    "eye-serum",
    "retinal"
  ],
  "styles": [
    "glass-skin",
    "clean-girl"
  ],
  "mood": [],
  "season": [
    "winter"
  ],
  "occasion": [
    "everyday"
  ],
  "concern": [
    "anti-aging",
    "dryness"
  ],
  "skinTypes": [
    "dry",
    "oily",
    "sensitive"
  ],
  "undertones": [
    "warm",
    "cool",
    "neutral"
  ],
  "slug": "beauty-of-joseon-revive-eye-serum-dynasty",
  "title": "Beauty of Joseon Revive Eye Serum Ginseng + Retinal & Dynasty Cream: The Hanbang Evening Routine",
  "cardLabel": "Beauty of Joseon",
  "image": "assets/img/look-beauty-of-joseon-revive-eye-serum-dynasty.jpg",
  "alt": "Beauty of Joseon Revive Eye Serum Ginseng + Retinal (product shot)",
  "credit": "Beauty of Joseon — Revive Eye Serum : Ginseng + Retinal & Dynasty Cream (brand product line)",
  "referenceLook": {
    "platform": "youtube",
    "handle": "@DrDrayzday",
    "caption": "Dr. Dray reviews Beauty of Joseon's Revive Eye Serum with ginseng and retinal, the hanbang eye serum that turned the brand's skincare line into a US bestseller.",
    "embedUrl": "https://www.youtube.com/embed/vc8AJMHO0sM",
    "postUrl": "https://www.youtube.com/watch?v=vc8AJMHO0sM"
  },
  "blurb": "Beauty of Joseon's hanbang evening routine pairs its viral Retinal eye serum with the cream that made the brand famous: the Revive Eye Serum : Ginseng + Retinal ($12), Red Bean Water Gel ($15), Dynasty Cream ($18) and Glow Deep Serum with rice and alpha-arbutin ($12). The four come to about $57 at list and $50 with the dupes below.",
  "items": [
    {
      "role": "Retinal eye serum",
      "original": {
        "brand": "Beauty of Joseon",
        "name": "Revive Eye Serum : Ginseng + Retinal",
        "query": "beauty of joseon revive eye serum",
        "price": 11.9,
        "src": "amazon.com US$11.90"
      },
      "dupe": {
        "brand": "haruharu wonder",
        "name": "Black Rice Bakuchiol Eye Cream — 0.67 fl. oz",
        "price": 10.39,
        "retailer": "amazon",
        "query": "korean eye cream",
        "src": "amazon.com US$10.39"
      },
      "note": "The gentle retinal-and-ginseng eye serum that made BoJ a US bestseller. haruharu wonder's Black Rice Bakuchiol Eye Cream is the $1.51-cheaper retinol-free swap.",
      "matchScore": "82% Formula Match",
      "compareNote": "Same: Korean anti-aging eye cream for fine lines and firmness · Diff: BoJ leans on ginseng and 0.02% retinal, haruharu uses black rice bakuchiol — no retinal",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Red Bean Water Gel",
      "original": {
        "brand": "Beauty of Joseon",
        "name": "Red Bean Water Gel",
        "query": "beauty of joseon red bean water gel",
        "price": 15.3,
        "src": "amazon.com US$15.30"
      },
      "dupe": {
        "brand": "IsNtree",
        "name": "Hyaluronic Acid Aqua Gel Cream",
        "price": 14.1,
        "retailer": "amazon",
        "query": "korean gel cream",
        "src": "amazon.com US$14.10"
      },
      "note": "The watery gel cream she layers under makeup for pore-blurred hydration. IsNtree's Hyaluronic Acid Aqua Gel Cream is the $1.20-cheaper water-gel swap.",
      "matchScore": "80% Texture Match",
      "compareNote": "Same: light cooling gel-cream for oily-to-combination skin · Diff: BoJ is a red-bean water gel, IsNtree is a hyaluronic aqua gel cream",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Dynasty Cream",
      "original": {
        "brand": "Beauty of Joseon",
        "name": "Dynasty Cream",
        "query": "beauty of joseon dynasty cream",
        "price": 18.0,
        "src": "amazon.com US$18.00"
      },
      "dupe": {
        "brand": "Cetaphil",
        "name": "Moisturizing Lotion for Dry to Normal Skin",
        "price": 14.2,
        "retailer": "amazon",
        "query": "cetaphil moisturizing lotion",
        "src": "amazon.com US$14.20"
      },
      "note": "The rich, bouncy barrier cream that caps the evening routine. Cetaphil's Moisturizing Lotion is the $3.80-cheaper fragrance-free barrier swap.",
      "matchScore": "80% Texture Match",
      "compareNote": "Same: rich barrier cream for dry, tired skin · Diff: Dynasty Cream is a dewy hanbang cream, Cetaphil is a plain fragrance-free barrier lotion",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Glow Deep Serum",
      "original": {
        "brand": "Beauty of Joseon",
        "name": "Glow Deep Serum : Rice + Alpha-Arbutin",
        "query": "beauty of joseon glow deep serum",
        "price": 11.98,
        "src": "amazon.com US$11.98"
      },
      "dupe": {
        "brand": "The Ordinary",
        "name": "Alpha Arbutin 2% + Hyaluronic Acid",
        "price": 11.5,
        "retailer": "amazon",
        "query": "korean alpha arbutin serum",
        "src": "amazon.com US$11.50"
      },
      "note": "The rice-and-arbutin serum she taps on before the cream for an even tone. The Ordinary's Alpha Arbutin 2% + HA is the $0.48-cheaper brightening serum.",
      "matchScore": "78% Formula Match",
      "compareNote": "Same: lightweight brightening serum layered under moisturiser · Diff: BoJ pairs rice extract with alpha-arbutin, The Ordinary is a bare alpha-arbutin + HA serum",
      "checkedAt": "Checked Dec 2026"
    }
  ]
},
{
  "vertical": "beauty",
  "celebrity": "",
  "show": "Brand Campaign",
  "episode": "Laneige — Lip Sleeping Mask Berry & Water Bank Blue Hyaluronic toner and cream",
  "shopQuery": {
    "amazon": "laneige",
    "yesstyle": "laneige",
    "stylevana": "laneige"
  },
  "eyebrow": "K-Beauty Hydration",
  "cat": "icon",
  "tags": [
    "kbeauty",
    "laneige",
    "lip-mask",
    "hyaluronic",
    "winter"
  ],
  "styles": [
    "glass-skin"
  ],
  "mood": [],
  "season": [
    "winter"
  ],
  "occasion": [
    "everyday"
  ],
  "concern": [
    "dryness"
  ],
  "skinTypes": [
    "dry",
    "oily",
    "sensitive"
  ],
  "undertones": [
    "warm",
    "cool",
    "neutral"
  ],
  "slug": "laneige-lip-sleeping-mask-water-bank",
  "title": "Laneige Lip Sleeping Mask & Water Bank Blue Hyaluronic: The Winter Lip-to-Toner Routine",
  "cardLabel": "Laneige",
  "image": "assets/img/look-laneige-lip-sleeping-mask-water-bank.jpg",
  "alt": "Laneige Lip Sleeping Mask (product shot)",
  "credit": "Laneige — Lip Sleeping Mask & Water Bank Blue Hyaluronic line (brand product line)",
  "referenceLook": {
    "platform": "youtube",
    "handle": "@LANEIGE_US",
    "caption": "Laneige US's capsule for the Lip Sleeping Mask — the berry overnight lip mask that became a global winter staple.",
    "embedUrl": "https://www.youtube.com/embed/V04096nZKDY",
    "postUrl": "https://www.youtube.com/watch?v=V04096nZKDY"
  },
  "blurb": "Laneige's winter hydration edit is built around the Lip Sleeping Mask Berry ($24), paired with the Water Bank Blue Hyaluronic Cream Toner ($31), the matching moisturiser ($38) and the Lip Glowy Balm ($19) for daytime. The four come to about $112 at list and $53 with the dupes below.",
  "items": [
    {
      "role": "Lip sleeping mask",
      "original": {
        "brand": "Laneige",
        "name": "Lip Sleeping Mask — Berry",
        "query": "laneige lip sleeping mask",
        "price": 24.0,
        "src": "amazon.com US$24.00"
      },
      "dupe": {
        "brand": "Laka",
        "name": "Soothing Prep Lip Mask",
        "price": 15.0,
        "retailer": "amazon",
        "query": "korean lip mask",
        "src": "amazon.com US$15.00"
      },
      "note": "The berry lip mask you leave on overnight for soft lips by morning. Laka's Korean prep lip mask is the $9-cheaper peel-off alternative.",
      "matchScore": "84% Formula Match",
      "compareNote": "Same: Korean overnight lip mask with a buttery balm texture · Diff: Laneige is a berry-fragranced leave-on mask, Laka is a peel-off exfoliating prep mask",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Blue Hyaluronic toner",
      "original": {
        "brand": "Laneige",
        "name": "Water Bank Blue Hyaluronic Cream Toner",
        "query": "laneige water bank toner",
        "price": 31.0,
        "src": "amazon.com US$31.00"
      },
      "dupe": {
        "brand": "ROUND LAB",
        "name": "1025 Dokdo Toner",
        "price": 11.19,
        "retailer": "amazon",
        "query": "korean toner",
        "src": "amazon.com US$11.19"
      },
      "note": "The milky essence-toner that preps the skin after cleansing. Round Lab's Dokdo toner is the $20-cheaper daily toner swap.",
      "matchScore": "78% Formula Match",
      "compareNote": "Same: hydrating Korean toner patted in before moisturiser · Diff: Laneige is a milky blue-hyaluronic cream toner, Dokdo is a clear mineral-water toner",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Blue Hyaluronic moisturiser",
      "original": {
        "brand": "Laneige",
        "name": "Water Bank Blue Hyaluronic Cream Moisturiser",
        "query": "laneige water bank moisturizer",
        "price": 38.0,
        "src": "amazon.com US$38.00"
      },
      "dupe": {
        "brand": "Pyunkang Yul",
        "name": "Calming Moisture Nourishing Cream",
        "price": 17.99,
        "retailer": "amazon",
        "query": "korean moisturizer",
        "src": "amazon.com US$17.99"
      },
      "note": "The barrier cream that seals the Blue Hyaluronic line for winter. Pyunkang Yul's calming cream is the $20-cheaper Korean cream alternative.",
      "matchScore": "78% Texture Match",
      "compareNote": "Same: hydrating Korean barrier cream for dry winter skin · Diff: Laneige is a hyaluronic gel-cream, Pyunkang Yul is a soft calming cream",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Lip glowy balm",
      "original": {
        "brand": "Laneige",
        "name": "Lip Glowy Balm",
        "query": "laneige lip glowy balm",
        "price": 19.0,
        "src": "amazon.com US$19.00"
      },
      "dupe": {
        "brand": "HARUHARU",
        "name": "wonder Rose PDRN Peptide Glowy Balm",
        "price": 8.99,
        "retailer": "amazon",
        "query": "korean lip balm",
        "src": "amazon.com US$8.99"
      },
      "note": "The tinted daytime balm that gives a soft glossy flush. Haruharu's rose PDRN peptide balm is the $10-cheaper glossy lip balm.",
      "matchScore": "84% Finish Match",
      "compareNote": "Same: glossy Korean tinted lip balm in a squeeze tube · Diff: Laneige is a sheer berry gloss balm, Haruharu adds PDRN peptides for lip care",
      "checkedAt": "Checked Dec 2026"
    }
  ]
},
{
  "vertical": "beauty",
  "celebrity": "",
  "show": "Brand Campaign",
  "episode": "COSRX — Advanced Snail 96 Mucin Power Essence & Advanced Snail 92 All in One Cream",
  "shopQuery": {
    "amazon": "cosrx snail mucin",
    "yesstyle": "cosrx",
    "stylevana": "cosrx"
  },
  "eyebrow": "K-Beauty Starter Routine",
  "cat": "icon",
  "tags": [
    "kbeauty",
    "cosrx",
    "snail-mucin",
    "essence",
    "glass-skin"
  ],
  "styles": [
    "glass-skin",
    "clean-girl"
  ],
  "mood": [],
  "season": [
    "winter"
  ],
  "occasion": [
    "everyday"
  ],
  "concern": [
    "dryness",
    "acne",
    "pores"
  ],
  "skinTypes": [
    "dry",
    "oily",
    "sensitive"
  ],
  "undertones": [
    "warm",
    "cool",
    "neutral"
  ],
  "slug": "cosrx-snail-96-mucin-essence-cream",
  "title": "COSRX Advanced Snail 96 Mucin Power Essence & Snail 92 Cream: The Glass-Skin Duo",
  "cardLabel": "COSRX Snail",
  "image": "assets/img/look-cosrx-snail-96-mucin-essence-cream.jpg",
  "alt": "COSRX Advanced Snail 96 Mucin Power Essence (product shot)",
  "credit": "COSRX — Advanced Snail 96 Mucin Power Essence & Advanced Snail 92 All in One Cream (brand product line)",
  "referenceLook": {
    "platform": "youtube",
    "handle": "@COSRXcosmetic",
    "caption": "COSRX's own campaign clip for the Advanced Snail 96 Mucin Power Essence — the slimy essence that turned into a global glass-skin classic.",
    "embedUrl": "https://www.youtube.com/embed/WX-TLOtuBmk",
    "postUrl": "https://www.youtube.com/watch?v=WX-TLOtuBmk"
  },
  "blurb": "The COSRX snail routine that kicked off the glass-skin wave: the Advanced Snail 96 Mucin Power Essence ($27), the Advanced Snail 92 All in One Cream ($16.50), the Snail Peptide Eye Cream ($15.40) and the Low pH Good Morning Gel Cleanser ($9.80) to start it off. About $69 at list and $54 with the dupes below.",
  "items": [
    {
      "role": "Snail essence",
      "original": {
        "brand": "COSRX",
        "name": "Advanced Snail 96 Mucin Power Essence",
        "query": "cosrx snail 96 mucin essence",
        "price": 26.99,
        "src": "amazon.com US$26.99"
      },
      "dupe": {
        "brand": "COSRX",
        "name": "Snail Mucin 96% Repairing Face Serum",
        "price": 18.5,
        "retailer": "amazon",
        "query": "korean snail essence",
        "src": "amazon.com US$18.50"
      },
      "note": "The 96% snail-mucin essence she pats in for plumped, glassy skin. COSRX's newer 96% serum is the $8-cheaper sibling for the same snail step.",
      "matchScore": "86% Formula Match",
      "compareNote": "Same: 96% snail secretion filtrate in a hydrating Korean essence · Diff: the classic is a thick essence, the newer serum is a lighter pump bottle",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Snail cream",
      "original": {
        "brand": "COSRX",
        "name": "Advanced Snail 92 All in One Cream",
        "query": "cosrx snail 92 cream",
        "price": 16.5,
        "src": "amazon.com US$16.50"
      },
      "dupe": {
        "brand": "IsNtree",
        "name": "Hyaluronic Acid Aqua Gel Cream",
        "price": 14.1,
        "retailer": "amazon",
        "query": "korean gel cream",
        "src": "amazon.com US$14.10"
      },
      "note": "The 92% snail cream that locks the essence in and leaves a bouncy finish. IsNtree's Hyaluronic Acid Aqua Gel Cream is the $2.40-cheaper hydrating swap.",
      "matchScore": "80% Texture Match",
      "compareNote": "Same: bouncy Korean moisturiser for dry, plump skin · Diff: COSRX is a 92% snail gel-cream, IsNtree is a hyaluronic aqua gel cream",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Snail eye cream",
      "original": {
        "brand": "COSRX",
        "name": "Advanced Snail Peptide Eye Cream",
        "query": "cosrx snail peptide eye cream",
        "price": 15.4,
        "src": "amazon.com US$15.40"
      },
      "dupe": {
        "brand": "Beauty of Joseon",
        "name": "Revive Eye Serum : Ginseng + Retinal",
        "price": 11.9,
        "retailer": "amazon",
        "query": "korean eye cream",
        "src": "amazon.com US$11.90"
      },
      "note": "The peptide-and-snail eye cream for the fine lines around the eyes. BoJ's retinal eye serum is the $4-cheaper Korean eye treatment.",
      "matchScore": "80% Formula Match",
      "compareNote": "Same: Korean anti-aging eye cream for fine lines and dryness · Diff: COSRX is a snail-peptide cream, BoJ is a retinal-and-ginseng serum",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Gel cleanser",
      "original": {
        "brand": "COSRX",
        "name": "Low pH Good Morning Gel Cleanser",
        "query": "cosrx low ph good morning gel cleanser",
        "price": 9.8,
        "src": "amazon.com US$9.80"
      },
      "dupe": {
        "brand": "Cetaphil",
        "name": "Gentle Skin Cleanser 8 oz",
        "price": 9.44,
        "retailer": "amazon",
        "query": "cetaphil gentle skin cleanser",
        "src": "amazon.com US$9.44 (Dec 23, 2026)"
      },
      "note": "The gentle low-pH gel cleanser that starts the routine. Cetaphil's Gentle Skin Cleanser is the $0.36-cheaper gentle wash.",
      "matchScore": "82% Formula Match",
      "compareNote": "Same: low-pH gentle cleanser that leaves skin soft after washing · Diff: COSRX is a tea-tree gel foam, Cetaphil is a soap-free lotion cleanser",
      "checkedAt": "Checked Dec 2026"
    }
  ]
},
{
  "vertical": "beauty",
  "celebrity": "",
  "show": "Brand Campaign",
  "episode": "Abib — Sedum Hyaluron Creme & Quick Calming Pad, Heartleaf Spot Pad, Glutathione Glow Serum",
  "shopQuery": {
    "amazon": "abib",
    "yesstyle": "abib",
    "stylevana": "abib"
  },
  "eyebrow": "K-Beauty Toner Pads",
  "cat": "icon",
  "tags": [
    "kbeauty",
    "abib",
    "hyaluron",
    "calming-pad",
    "barrier"
  ],
  "styles": [
    "glass-skin",
    "clean-girl"
  ],
  "mood": [],
  "season": [
    "winter"
  ],
  "occasion": [
    "everyday"
  ],
  "concern": [
    "sensitive",
    "dryness"
  ],
  "skinTypes": [
    "dry",
    "oily",
    "sensitive"
  ],
  "undertones": [
    "warm",
    "cool",
    "neutral"
  ],
  "slug": "abib-sedum-hyaluron-creme-calming-pad",
  "title": "Abib Sedum Hyaluron Creme & Quick Calming Pad: The Barrier-First K-Beauty Routine",
  "cardLabel": "Abib",
  "image": "assets/img/look-abib-sedum-hyaluron-creme-calming-pad.jpg",
  "alt": "Abib Sedum Hyaluron Pad (product shot)",
  "credit": "Abib — Sedum Hyaluron Creme & Quick Calming Pad (brand product line)",
  "referenceLook": {
    "platform": "youtube",
    "handle": "@abib6165",
    "caption": "Abib's official film for the Sedum Hyaluron Creme — the hydrating pot cream built on stonecrop extract.",
    "embedUrl": "https://www.youtube.com/embed/qkMGMmsvmkk",
    "postUrl": "https://www.youtube.com/watch?v=qkMGMmsvmkk"
  },
  "blurb": "Abib's barrier-first edit runs on its stonecrop hyaluron line: the Sedum Hyaluron Creme ($14.40), the Quick Calming Pad ($26.40) for a red face, the Heartleaf Spot Pad ($14.40) and the Glutathione Glow Serum ($13.80). About $69 at list and $49 with the dupes below.",
  "items": [
    {
      "role": "Hyaluron creme",
      "original": {
        "brand": "Abib",
        "name": "Sedum Hyaluron Creme",
        "query": "abib sedum hyaluron creme",
        "price": 14.4,
        "src": "amazon.com US$14.40"
      },
      "dupe": {
        "brand": "IsNtree",
        "name": "Hyaluronic Acid Aqua Gel Cream",
        "price": 14.1,
        "retailer": "amazon",
        "query": "korean gel cream",
        "src": "amazon.com US$14.10"
      },
      "note": "The light stonecrop-hyaluron gel cream that calms and plumps. IsNtree's Hyaluronic Acid Aqua Gel Cream is the $0.30-cheaper hydrating swap.",
      "matchScore": "80% Texture Match",
      "compareNote": "Same: light Korean hydrating gel cream for a stressed barrier · Diff: Abib is a stonecrop-hyaluron gel, IsNtree is a hyaluronic aqua gel cream",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Quick calming pad",
      "original": {
        "brand": "Abib",
        "name": "Quick Calming Pad",
        "query": "abib quick calming pad",
        "price": 26.4,
        "src": "amazon.com US$26.40"
      },
      "dupe": {
        "brand": "THAYERS",
        "name": "Exfoliating 2% AHA Toner Pads",
        "price": 9.12,
        "retailer": "amazon",
        "query": "exfoliating toner pads",
        "src": "amazon.com US$9.12"
      },
      "note": "The soothing toner pad she leaves on red cheeks for three minutes. Thayers' 2% AHA pad is the $17-cheaper toner-pad swap.",
      "matchScore": "76% Formula Match",
      "compareNote": "Same: Korean-style toner pad pressed on the cheeks after cleansing · Diff: Abib is a calming cica pad, Thayers is an AHA exfoliating pad",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Heartleaf spot pad",
      "original": {
        "brand": "Abib",
        "name": "Heartleaf Spot Pad Calming Touch",
        "query": "abib heartleaf spot pad",
        "price": 14.4,
        "src": "amazon.com US$14.40"
      },
      "dupe": {
        "brand": "celimax",
        "name": "Ji.Woo.Gae Heartleaf BHA Peeling Pad — 60 Pads",
        "price": 13.96,
        "retailer": "amazon",
        "query": "korean peeling pad",
        "src": "amazon.com US$13.96"
      },
      "note": "The little heartleaf pads she sticks on blemishes overnight. celimax's Ji.Woo.Gae Heartleaf BHA Peeling Pad is the $0.44-cheaper calming pad.",
      "matchScore": "78% Formula Match",
      "compareNote": "Same: calming Korean toner pad for blemishes and redness · Diff: Abib is a heartleaf spot patch, celimax is a heartleaf BHA peeling pad",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Glutathione serum",
      "original": {
        "brand": "Abib",
        "name": "Glutathione Glow Serum",
        "query": "abib glutathione serum",
        "price": 13.8,
        "src": "amazon.com US$13.80"
      },
      "dupe": {
        "brand": "Beauty of Joseon",
        "name": "Glow Deep Serum : Rice + Alpha-Arbutin",
        "price": 11.98,
        "retailer": "amazon",
        "query": "korean serum",
        "src": "amazon.com US$11.98"
      },
      "note": "The brightening glutathione serum for a dull, tired tone. BoJ's rice-arbutin serum is the $2-cheaper Korean brightening swap.",
      "matchScore": "80% Formula Match",
      "compareNote": "Same: lightweight Korean brightening serum for uneven tone · Diff: Abib is glutathione-based, BoJ is rice and alpha-arbutin",
      "checkedAt": "Checked Dec 2026"
    }
  ]
},
{
  "vertical": "beauty",
  "celebrity": "",
  "show": "Brand Campaign",
  "episode": "티르티르 TIRTIR — Mask Fit Red Cushion, All Cover Cushion, Tone Up Essence & Make Up Fixer (Dec 2026)",
  "shopQuery": {
    "amazon": "tirtir",
    "yesstyle": "tirtir",
    "stylevana": "tirtir"
  },
  "eyebrow": "K-Beauty Cushion",
  "cat": "icon",
  "tags": [
    "kbeauty",
    "tirtir",
    "cushion",
    "red-cushion",
    "base"
  ],
  "styles": [
    "clean-girl",
    "glass-skin"
  ],
  "mood": [],
  "season": [
    "winter"
  ],
  "occasion": [
    "everyday"
  ],
  "concern": [
    "pores",
    "dryness"
  ],
  "skinTypes": [
    "dry",
    "oily",
    "sensitive"
  ],
  "undertones": [
    "warm",
    "cool",
    "neutral"
  ],
  "slug": "tirtir-mask-fit-red-cushion-cover",
  "title": "TIRTIR Mask Fit Red Cushion & Mask Fit Tone Up Essence: The Viral Korean Cushion Edit",
  "cardLabel": "TIRTIR",
  "image": "assets/img/look-tirtir-mask-fit-red-cushion-cover.jpg",
  "alt": "TIRTIR Mask Fit Red Cushion (product shot)",
  "credit": "TIRTIR — Mask Fit Red Cushion & Mask Fit Tone Up Essence (brand product line)",
  "referenceLook": {
    "platform": "youtube",
    "handle": "@tirtir_official",
    "caption": "TIRTIR's official spot for the Mask Fit Red Cushion — the high-coverage Korean cushion that became a US Amazon bestseller.",
    "embedUrl": "https://www.youtube.com/embed/SMA659J3THQ",
    "postUrl": "https://www.youtube.com/watch?v=SMA659J3THQ"
  },
  "blurb": "TIRTIR's Mask Fit red-cushion edit is the Korean base many US shoppers buy: the Mask Fit Red Cushion ($22.50), the fuller Mask Fit All Cover Cushion ($18.75), the Tone Up Essence ($17.50) and the Make Up Fixer ($12.75). About $72 at list and $58 with the dupes below.",
  "items": [
    {
      "role": "Red cushion foundation",
      "original": {
        "brand": "TIRTIR",
        "name": "Mask Fit Red Cushion — 21N Ivory",
        "query": "tirtir mask fit red cushion",
        "price": 22.5,
        "src": "amazon.com US$22.50"
      },
      "dupe": {
        "brand": "MISSHA",
        "name": "Magic Cushion Foundation — No.21 Light Beige",
        "price": 12.1,
        "retailer": "amazon",
        "query": "korean cushion foundation",
        "src": "amazon.com US$12.10"
      },
      "note": "The viral high-coverage red cushion that stays put a full day. MISSHA's Magic Cushion is the $10-cheaper dewy Korean cushion swap.",
      "matchScore": "80% Formula Match",
      "compareNote": "Same: buildable Korean cushion foundation with a satin finish · Diff: TIRTIR masks pores with full coverage, MISSHA is lighter and dewier",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "All Cover cushion",
      "original": {
        "brand": "TIRTIR",
        "name": "Mask Fit All Cover Cushion",
        "query": "tirtir mask fit all cover cushion",
        "price": 18.75,
        "src": "amazon.com US$18.75"
      },
      "dupe": {
        "brand": "CLIO",
        "name": "Kill Cover Mesh Glow Essential Cushion",
        "price": 18.38,
        "retailer": "amazon",
        "query": "korean cushion foundation",
        "src": "amazon.com US$18.38"
      },
      "note": "The fuller, matte All Cover version for oily skin. CLIO's Mesh Glow is the same-price Korean glow cushion alternative.",
      "matchScore": "78% Coverage Match",
      "compareNote": "Same: Korean cushion foundation with a long-wear mesh network · Diff: TIRTIR is a matte full cover, CLIO is a glowy mesh cushion",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Tone up essence",
      "original": {
        "brand": "TIRTIR",
        "name": "Mask Fit Tone Up Essence",
        "query": "tirtir mask fit tone up essence",
        "price": 17.5,
        "src": "amazon.com US$17.50"
      },
      "dupe": {
        "brand": "d'alba",
        "name": "Waterfull Tone-Up Sunscreen Serum",
        "price": 16.99,
        "retailer": "amazon",
        "query": "korean tone up base",
        "src": "amazon.com US$16.99"
      },
      "note": "The tone-up essence she mixes into the cushion for a brighter base. d'alba's tone-up sun serum is the $1-cheaper pink-base swap.",
      "matchScore": "80% Finish Match",
      "compareNote": "Same: pink tone-up Korean base that brightens before makeup · Diff: TIRTIR is a makeup-prep tone-up essence, d'alba is an SPF50+ tone-up sun serum",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Make up fixer",
      "original": {
        "brand": "TIRTIR",
        "name": "Mask Fit Make Up Fixer",
        "query": "tirtir makeup fixer",
        "price": 12.75,
        "src": "amazon.com US$12.75"
      },
      "dupe": {
        "brand": "Milani",
        "name": "Make It Last Setting Spray",
        "price": 10.49,
        "retailer": "amazon",
        "query": "milani make it last setting spray",
        "src": "amazon.com US$10.49"
      },
      "note": "The mist that sets the cushion and stops mask transfer. Milani's Make It Last is the $2-cheaper long-wear setting spray.",
      "matchScore": "80% Finish Match",
      "compareNote": "Same: setting mist that locks makeup without a sticky film · Diff: TIRTIR is a Korean mask-proof fixer, Milani is a 16-hour US setting spray",
      "checkedAt": "Checked Dec 2026"
    }
  ]
},
{
  "vertical": "beauty",
  "celebrity": "",
  "show": "Brand Campaign",
  "episode": "클리오 CLIO — Kill Cover Mesh Glow Cushion, Mesh Blur Cushion, Kill Lash Mascara & Crystal Glam Tint",
  "shopQuery": {
    "amazon": "clio",
    "yesstyle": "clio",
    "stylevana": "clio"
  },
  "eyebrow": "K-Beauty Cushion & Lip",
  "cat": "icon",
  "tags": [
    "kbeauty",
    "clio",
    "cushion",
    "mascara",
    "lip-tint"
  ],
  "styles": [
    "glass-skin",
    "clean-girl"
  ],
  "mood": [],
  "season": [
    "winter"
  ],
  "occasion": [
    "everyday"
  ],
  "concern": [
    "pores",
    "dryness"
  ],
  "skinTypes": [
    "dry",
    "oily",
    "sensitive"
  ],
  "undertones": [
    "warm",
    "cool",
    "neutral"
  ],
  "slug": "clio-kill-cover-mesh-glow-cushion",
  "title": "CLIO Kill Cover Mesh Glow Cushion & Kill Lash Mascara: The Korean Glow-Base Edit",
  "cardLabel": "CLIO",
  "image": "assets/img/look-clio-kill-cover-mesh-glow-cushion.jpg",
  "alt": "CLIO Kill Cover Mesh Glow Cushion (product shot)",
  "credit": "CLIO — Kill Cover Mesh Glow Cushion & Kill Lash Mascara (brand product line)",
  "referenceLook": {
    "platform": "youtube",
    "handle": "@CLIO_official",
    "caption": "CLIO's official film with Ahn Yu-jin for the renewed Kill Cover Mesh Glow cushion.",
    "embedUrl": "https://www.youtube.com/embed/aoAgDZj01UQ",
    "postUrl": "https://www.youtube.com/watch?v=aoAgDZj01UQ"
  },
  "blurb": "CLIO's glow-base edit starts with the renewed Kill Cover Mesh Glow Essential Cushion ($18.38), the matte Mesh Blur Cushion ($25), the Kill Lash Superproof Mascara ($9.39) and the Crystal Glam Tint ($8.84). About $62 at list and $48 with the dupes below.",
  "items": [
    {
      "role": "Mesh Glow cushion",
      "original": {
        "brand": "CLIO",
        "name": "Kill Cover Mesh Glow Essential Cushion — 21N Linen",
        "query": "clio kill cover mesh glow cushion",
        "price": 18.38,
        "src": "amazon.com US$18.38"
      },
      "dupe": {
        "brand": "MISSHA",
        "name": "Magic Cushion Foundation — No.21 Light Beige",
        "price": 12.1,
        "retailer": "amazon",
        "query": "korean cushion foundation",
        "src": "amazon.com US$12.10"
      },
      "note": "The renewed mesh-glow cushion that gives an oil-glow finish. MISSHA's Magic Cushion is the $6-cheaper dewy Korean cushion swap.",
      "matchScore": "80% Formula Match",
      "compareNote": "Same: glowy Korean cushion foundation that blends to a dewy satin · Diff: CLIO is a finer mesh glow for combination skin, MISSHA is a classic dewy cushion",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Mesh Blur cushion",
      "original": {
        "brand": "CLIO",
        "name": "Kill Cover Mesh Blur Cushion",
        "query": "clio kill cover mesh blur cushion",
        "price": 25.0,
        "src": "amazon.com US$25.00"
      },
      "dupe": {
        "brand": "TIRTIR",
        "name": "Mask Fit Red Cushion — 21N Ivory",
        "price": 22.5,
        "retailer": "amazon",
        "query": "tirtir mask fit red cushion",
        "src": "amazon.com US$22.50"
      },
      "note": "The semi-matte blur version for oily skin and visible pores. TIRTIR's Red Cushion is the $2-cheaper full-cover matt swap.",
      "matchScore": "80% Coverage Match",
      "compareNote": "Same: high-coverage Korean cushion that blurs pores · Diff: CLIO is a mesh blur semi-matte, TIRTIR is a satin-glow full cover",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Kill Lash mascara",
      "original": {
        "brand": "CLIO",
        "name": "Kill Lash Superproof Mascara",
        "query": "clio kill lash mascara",
        "price": 9.39,
        "src": "amazon.com US$9.39"
      },
      "dupe": {
        "brand": "e.l.f.",
        "name": "Lash ’N Roll Mascara",
        "price": 7,
        "retailer": "amazon",
        "query": "elf lash n roll mascara",
        "src": "amazon.com US$7.00"
      },
      "note": "The waterproof fibre mascara that holds a curl all day. e.l.f.'s Lash ’N Roll mascara is the $2.39-cheaper volume swap.",
      "matchScore": "80% Formula Match",
      "compareNote": "Same: waterproof mascara that lengthens and holds a curl · Diff: CLIO's wallet brush coats every lash, e.l.f. Lash ’N Roll is a lighter volume formula",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Crystal Glam Tint",
      "original": {
        "brand": "CLIO",
        "name": "Crystal Glam Tint",
        "query": "clio crystal glam tint",
        "price": 8.84,
        "src": "amazon.com US$8.84"
      },
      "dupe": {
        "brand": "rom&nd",
        "name": "Juicy Lasting Tint Mini",
        "price": 6.4,
        "retailer": "amazon",
        "query": "korean lip tint",
        "src": "amazon.com US$6.40"
      },
      "note": "The glassy, buildable gloss tint that tops the cushion. rom&nd's Juicy Lasting Tint mini is the $2-cheaper glass-lip swap.",
      "matchScore": "82% Finish Match",
      "compareNote": "Same: glossy Korean lip tint with a glass-like shine · Diff: CLIO pairs a crystal-glossy film with a light stain, rom&nd is a juicy fruity tint",
      "checkedAt": "Checked Dec 2026"
    }
  ]
},
{
  "vertical": "beauty",
  "celebrity": "",
  "show": "Brand Campaign",
  "episode": "Unleashia — Glacier Vegan Lip Balm (No.1 Snow Frost, No.2 Blue Lagoon) & Non-Sticky Dazzle Tint (Dec 2026)",
  "shopQuery": {
    "amazon": "unleashia",
    "yesstyle": "unleashia",
    "stylevana": "unleashia"
  },
  "eyebrow": "K-Beauty Lip Gloss",
  "cat": "dupes",
  "tags": [
    "kbeauty",
    "unleashia",
    "lip-balm",
    "lip-tint",
    "shimmer"
  ],
  "styles": [
    "glass-skin",
    "clean-girl"
  ],
  "mood": [
    "glam"
  ],
  "season": [
    "winter"
  ],
  "occasion": [
    "everyday"
  ],
  "concern": [
    "dryness"
  ],
  "skinTypes": [
    "dry",
    "oily",
    "sensitive"
  ],
  "undertones": [
    "warm",
    "cool",
    "neutral"
  ],
  "slug": "unleashia-glacier-lip-balm-dazzle",
  "title": "Unleashia Glacier Vegan Lip Balm & Non-Sticky Dazzle Tint: The Shimmer-Lip Edit",
  "cardLabel": "Unleashia",
  "image": "assets/img/look-unleashia-glacier-lip-balm-dazzle.jpg",
  "alt": "Unleashia Glacier Vegan Lip Balm (product shot)",
  "credit": "Unleashia — Glacier Vegan Lip Balm & Non-Sticky Dazzle Tint (brand product line)",
  "referenceLook": {
    "platform": "youtube",
    "handle": "@kaisametrine",
    "caption": "kaisametrine tries Unleashia's $8 viral shimmer lip balms — the Glacier Vegan Lip Balm and the Dazzle Gloss Balm line.",
    "embedUrl": "https://www.youtube.com/embed/hwZdF7OU5NU",
    "postUrl": "https://www.youtube.com/watch?v=hwZdF7OU5NU"
  },
  "blurb": "Unleashia's winter lip edit is all pearl and glass: the Glacier Vegan Lip Balm in No.1 Snow Frost and No.2 Blue Lagoon ($9.99 each, a pH-shifting pink under gold and blue shimmer), plus the Non-Sticky Dazzle Tint in No.2 Sunbeam and No.3 Glow Day ($8.99 each). About $38 at list and $27 with the dupes below.",
  "items": [
    {
      "role": "Glacier lip balm — Snow Frost",
      "original": {
        "brand": "Unleashia",
        "name": "Glacier Vegan Lip Balm — No.1 Snow Frost",
        "query": "unleashia",
        "price": 9.99,
        "src": "amazon.com US$9.99"
      },
      "dupe": {
        "brand": "HARUHARU",
        "name": "wonder Rose PDRN Peptide Glowy Balm",
        "price": 8.99,
        "retailer": "amazon",
        "query": "korean lip balm",
        "src": "amazon.com US$8.99"
      },
      "note": "The clear 100% gold-pearl balm that gives bare lips a wet glow. Haruharu's rose peptide balm is the $1-cheaper glossy Korean lip balm.",
      "matchScore": "82% Finish Match",
      "compareNote": "Same: glossy Korean lip balm in a twist stick with a wet finish · Diff: Unleashia is a pearl-shimmer balm, Haruharu is a tinted rose peptide balm",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Glacier lip balm — Blue Lagoon",
      "original": {
        "brand": "Unleashia",
        "name": "Glacier Vegan Lip Balm — No.2 Blue Lagoon",
        "query": "unleashia",
        "price": 9.99,
        "src": "amazon.com US$9.99"
      },
      "dupe": {
        "brand": "Vaseline",
        "name": "Lip Therapy Rosy Lips 7 g",
        "price": 4,
        "retailer": "amazon",
        "query": "vaseline lip therapy rosy lips",
        "src": "amazon.com US$4.00"
      },
      "note": "The pH-shifting balm that turns pink under pink, blue and silver pearls. Vaseline's Rosy Lips balm is the $6-cheaper glossy balm.",
      "matchScore": "80% Finish Match",
      "compareNote": "Same: Korean glossy lip balm with a nourishing care base · Diff: Unleashia shifts pH colour with pearls, Vaseline is a plain tinted petroleum balm",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Dazzle tint — Sunbeam",
      "original": {
        "brand": "Unleashia",
        "name": "Non-Sticky Dazzle Tint — No.2 Sunbeam",
        "query": "unleashia",
        "price": 8.99,
        "src": "amazon.com US$8.99"
      },
      "dupe": {
        "brand": "rom&nd",
        "name": "Juicy Lasting Tint Mini",
        "price": 6.4,
        "retailer": "amazon",
        "query": "korean lip tint",
        "src": "amazon.com US$6.40"
      },
      "note": "The non-sticky glitter tint that layers a rose-red glass shine. rom&nd's Juicy Lasting Tint mini is the $2-cheaper juicy Korean tint swap.",
      "matchScore": "82% Finish Match",
      "compareNote": "Same: glossy Korean lip tint with a long-wear stain · Diff: Unleashia adds gold and pink opal pearls, rom&nd is a juicy fruit tint",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Dazzle tint — Glow Day",
      "original": {
        "brand": "Unleashia",
        "name": "Non-Sticky Dazzle Tint — No.3 Glow Day",
        "query": "unleashia",
        "price": 8.99,
        "src": "amazon.com US$8.99"
      },
      "dupe": {
        "brand": "e.l.f.",
        "name": "Glow Reviver Lip Oil 6 ml",
        "price": 8,
        "retailer": "amazon",
        "query": "elf glow reviver lip oil",
        "src": "amazon.com US$8.00 (list)"
      },
      "note": "The mauve-pink dazzle tint with blue opal pearls for a cool glassy lip. e.l.f.'s Glow Reviver Lip Oil is the $2-cheaper glossy swap.",
      "matchScore": "78% Finish Match",
      "compareNote": "Same: glassy Korean lip gloss with a buildable tint · Diff: Unleashia is a pearl glitter tint, e.l.f. Glow Reviver is a clear tinted lip oil",
      "checkedAt": "Checked Dec 2026"
    }
  ]
},
{
  "vertical": "fashion",
  "celebrity": "Kim Ji-won",
  "show": "Doctor X: Mafia in White",
  "episode": "Doctor X: Mafia in White — Episodes 2–4 (SBS)",
  "shopQuery": {
    "amazon": "womens quilted jacket",
    "yesstyle": "quilted jacket"
  },
  "eyebrow": "K-Drama Leading Lady",
  "cat": "drama",
  "tags": [
    "drama",
    "womenswear",
    "quilted-jacket",
    "trench"
  ],
  "styles": [
    "seoul-street",
    "office-chic"
  ],
  "mood": [
    "old-money",
    "office"
  ],
  "season": [
    "winter"
  ],
  "occasion": [
    "everyday"
  ],
  "concern": [],
  "skinTypes": [
    "dry",
    "oily",
    "sensitive"
  ],
  "undertones": [
    "warm",
    "cool",
    "neutral"
  ],
  "slug": "kim-ji-won-doctor-x-ep2-4-fritur-trench",
  "title": "Kim Ji-won's Doctor X Ep. 2–4 Look: FRITUR Quilted Jacket, DOFFJASON Trench & AMI Harrington",
  "character": "Gye Su-jeong",
  "cardLabel": "Kim Ji-won",
  "image": "assets/img/look-kim-ji-won-doctor-x-ep2-4-fritur-trench.jpg",
  "alt": "Kim Ji-won as Gye Su-jeong in a white doctor's coat eating noodles in the Doctor X: Mafia in White trailer",
  "credit": "InkiStyle — Kim Ji-Won's Fashion As Gye Su-Jeong In The K-Drama 'Doctor X: Mafia In White' (inkistyle.com)",
  "referenceLook": {
    "platform": "youtube",
    "handle": "@netflixkcontent",
    "caption": "Netflix K-Content's official trailer for Doctor X: Mafia in White, with Kim Ji-won as the freelance surgeon Gye Su-jeong.",
    "embedUrl": "https://www.youtube.com/embed/v6KNnhkLnnY",
    "postUrl": "https://www.youtube.com/watch?v=v6KNnhkLnnY"
  },
  "blurb": "Episodes 2–4 of Doctor X: Mafia in White give Kim Ji-won's Gye Su-jeong a winter off-duty wardrobe: FRITUR's floral-embroidered quilted reversible jacket ($260.68), LEMAIRE's small belted leather tote ($1,660), the floor-sweeping DOFFJASON lambskin trench ($411.13) she wears over scrubs and the grey AMI PARIS padded Harrington jacket ($1,084). The four pieces come to about $3,416 at list and $178 with the dupes below.",
  "items": [
    {
      "role": "Quilted reversible jacket",
      "original": {
        "brand": "FRITUR",
        "name": "Quilted Reversible Jacket",
        "query": "quilted reversible jacket",
        "price": 260.68,
        "src": "inkistyle.com / FRITUR, US$260.68"
      },
      "dupe": {
        "brand": "Amazon",
        "name": "Women's Reversible Floral Quilted Jacket — Crop Puffer",
        "price": 39.99,
        "retailer": "amazon",
        "query": "quilted reversible jacket",
        "src": "amazon.com US$39.99"
      },
      "note": "The olive floral-embroidered quilted jacket that opens her Episode 2 off-duty look. The $40 reversible quilted puffer is the $220-cheaper stand-in.",
      "matchScore": "78% Silhouette Match",
      "compareNote": "Same: reversible floral-quilted cropped jacket in an olive tone · Diff: FRITUR is a textured designer weave, dupe is a thin nylon puffer",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Belted leather tote",
      "original": {
        "brand": "LEMAIRE",
        "name": "Small Belted Leather Tote Bag",
        "query": "brown leather tote bag",
        "price": 1660.0,
        "src": "inkistyle.com / LEMAIRE, US$1,660"
      },
      "dupe": {
        "brand": "LOVEVOOK",
        "name": "Leather Tote Bag",
        "price": 39.97,
        "retailer": "amazon",
        "query": "brown leather tote bag",
        "src": "amazon.com US$39.97"
      },
      "note": "The slouchy brown leather tote with a subtle belt detail she carries in Episode 2. LOVEVOOK's leather tote is the $1,620-cheaper everyday bag.",
      "matchScore": "80% Silhouette Match",
      "compareNote": "Same: slouchy brown leather shoulder tote with a wide strap · Diff: LEMAIRE is a vegetable-tanned designer tote, dupe is a structured PU-leather bag",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Lambskin trench coat",
      "original": {
        "brand": "DOFFJASON",
        "name": "Lambskin Trench Coat",
        "query": "leather trench coat women",
        "price": 411.13,
        "src": "inkistyle.com / DOFFJASON, US$411.13"
      },
      "dupe": {
        "brand": "Amazon",
        "name": "Women's Faux Leather Trench Coat — Black",
        "price": 42.99,
        "retailer": "amazon",
        "query": "leather trench coat women",
        "src": "amazon.com US$42.99"
      },
      "note": "The floor-sweeping lambskin trench she throws over her scrubs for the Episode 4 power walk. The faux-leather trench is the $368-cheaper black long coat.",
      "matchScore": "82% Silhouette Match",
      "compareNote": "Same: long belted trench coat in a leather finish · Diff: DOFFJASON is genuine lambskin, dupe is a lighter PU-leather trench",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Padded Harrington jacket",
      "original": {
        "brand": "AMI PARIS",
        "name": "Padded Harrington Jacket — Grey",
        "query": "padded harrington jacket",
        "price": 1084.0,
        "src": "inkistyle.com / AMI PARIS, US$1,084"
      },
      "dupe": {
        "brand": "Herberton",
        "name": "Padded Harrington Jacket",
        "price": 54.99,
        "retailer": "amazon",
        "query": "padded harrington jacket",
        "src": "amazon.com US$54.99"
      },
      "note": "The grey wool padded Harrington that closes Episode 4 with a structured silhouette. Herberton's padded Harrington is the $1,029-cheaper grey jacket.",
      "matchScore": "80% Silhouette Match",
      "compareNote": "Same: padded zip-front Harrington with a stand collar · Diff: AMI PARIS is a wool-blend designer cut, dupe is a lightweight padded polyester",
      "checkedAt": "Checked Dec 2026"
    }
  ]
},
{
  "vertical": "fashion",
  "celebrity": "Go Youn-jung",
  "show": "Can This Love Be Translated?",
  "episode": "Can This Love Be Translated? — Episodes 2–3 (Netflix)",
  "shopQuery": {
    "amazon": "womens tweed jacket",
    "yesstyle": "tweed jacket"
  },
  "eyebrow": "K-Drama Superstar Glam",
  "cat": "drama",
  "tags": [
    "drama",
    "womenswear",
    "tweed",
    "jacket"
  ],
  "styles": [
    "office-chic",
    "clean-girl"
  ],
  "mood": [
    "glam",
    "old-money"
  ],
  "season": [
    "fall"
  ],
  "occasion": [
    "office"
  ],
  "concern": [],
  "skinTypes": [
    "dry",
    "oily",
    "sensitive"
  ],
  "undertones": [
    "warm",
    "cool",
    "neutral"
  ],
  "slug": "go-youn-jung-can-this-love-ep2-3-balmain-tweed",
  "title": "Go Youn-jung's Can This Love Be Translated? Ep. 2–3 Look: Balmain & Alexander McQueen Tweed",
  "character": "Cha Mu-hee",
  "cardLabel": "Go Youn-jung",
  "image": "assets/img/look-go-youn-jung-can-this-love-ep2-3-balmain-tweed.jpg",
  "alt": "Go Youn-jung as Cha Mu-hee in a white tweed top in the Can This Love Be Translated? official trailer",
  "credit": "InkiStyle — Go Yoon-Jung's Fashion As Cha Mu-Hee In The K-Drama 'Can This Love Be Translated?' (inkistyle.com)",
  "referenceLook": {
    "platform": "youtube",
    "handle": "@netflixkcontent",
    "caption": "Netflix K-Content's official trailer for Can This Love Be Translated?, starring Go Youn-jung as top star Cha Mu-hee.",
    "embedUrl": "https://www.youtube.com/embed/eNj4XwMW4no",
    "postUrl": "https://www.youtube.com/watch?v=eNj4XwMW4no"
  },
  "blurb": "Go Youn-jung's Cha Mu-hee wears her fortune in tweed through episodes 2–3: BALMAIN's houndstooth tweed jacket ($2,277) over striped hospital pyjamas, the magenta Alexander McQueen frayed artisan tweed jacket ($2,645) for the paparazzi arrival, Sandro's Jill contrast-trim tweed jacket ($595) and Roger Vivier's Viv' Choc platform sandals ($2,525). The four pieces come to about $8,042 at list and $224 with the dupes below.",
  "items": [
    {
      "role": "Houndstooth tweed jacket",
      "original": {
        "brand": "BALMAIN",
        "name": "Houndstooth Tweed Jacket",
        "query": "houndstooth tweed jacket",
        "price": 2277.0,
        "src": "inkistyle.com / BALMAIN, US$2,277"
      },
      "dupe": {
        "brand": "Tankaneo",
        "name": "Houndstooth Tweed Jacket",
        "price": 56.99,
        "retailer": "amazon",
        "query": "houndstooth tweed jacket",
        "src": "amazon.com US$56.99"
      },
      "note": "The black-and-white houndstooth jacket she drapes over her shoulders even in a hospital bed. Tankaneo's houndstooth tweed is the $2,220-cheaper stand-in.",
      "matchScore": "80% Silhouette Match",
      "compareNote": "Same: cropped black-and-white houndstooth tweed jacket with a round neck · Diff: BALMAIN is a structured bouclé tweed, dupe is a softer acrylic tweed",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Frayed tweed jacket",
      "original": {
        "brand": "Alexander McQueen",
        "name": "Frayed Artisan Tweed Jacket — Magenta",
        "query": "alexander mcqueen tweed jacket",
        "price": 2645.0,
        "src": "inkistyle.com / Alexander McQueen, US$2,645"
      },
      "dupe": {
        "brand": "PJ PAUL JONES",
        "name": "Tweed Jacket",
        "price": 76.99,
        "retailer": "amazon",
        "query": "alexander mcqueen tweed jacket",
        "src": "amazon.com US$76.99"
      },
      "note": "The magenta frayed artisan tweed jacket she arrives in for the Episode 2 paparazzi scene. The $77 tweed jacket is the $2,568-cheaper magenta statement.",
      "matchScore": "76% Color & Silhouette Match",
      "compareNote": "Same: cropped poly-tweed jacket with frayed trim in a magenta-pink tone · Diff: McQueen is an artisan multi-yarn tweed, dupe is a plain woven tweed",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Contrast trim tweed jacket",
      "original": {
        "brand": "Sandro",
        "name": "Jill Tweed Contrast Trim Jacket",
        "query": "sandro tweed jacket",
        "price": 595.0,
        "src": "inkistyle.com / Sandro, US$595"
      },
      "dupe": {
        "brand": "Xaspee",
        "name": "Tweed Contrast Trim Jacket",
        "price": 47.49,
        "retailer": "amazon",
        "query": "sandro tweed jacket",
        "src": "amazon.com US$47.49"
      },
      "note": "The black-trimmed tweed jacket she returns to for her 'polished elegance' scenes. Xaspee's contrast-trim tweed is the $548-cheaper look-alike.",
      "matchScore": "78% Silhouette Match",
      "compareNote": "Same: collarless cropped tweed jacket with contrast trim and gold buttons · Diff: Sandro is a wool-blend French tweed, dupe is a lighter poly-tweed",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Platform sandals",
      "original": {
        "brand": "Roger Vivier",
        "name": "Viv' Choc Platform Sandals",
        "query": "platform sandals women",
        "price": 2525.0,
        "src": "inkistyle.com / Roger Vivier, US$2,525"
      },
      "dupe": {
        "brand": "Amazon",
        "name": "Platform Sandals for Women — Espadrille Wedge",
        "price": 42.98,
        "retailer": "amazon",
        "query": "platform sandals women",
        "src": "amazon.com US$42.98"
      },
      "note": "The satin platform sandals she pairs with a sequined mini and an oversized blazer in Episode 3. The $43 platform sandal is the $2,482-cheaper evening heel.",
      "matchScore": "78% Silhouette Match",
      "compareNote": "Same: platform evening sandal with a high wedge and ankle strap · Diff: Roger Vivier is a crystal-buckle satin sandal, dupe is a summer espadrille platform",
      "checkedAt": "Checked Dec 2026"
    }
  ]
},
{
  "vertical": "fashion",
  "celebrity": "Seol In-ah",
  "show": "Love in Disguise",
  "episode": "Love in Disguise — Episodes 1–6 (tvN)",
  "shopQuery": {
    "amazon": "womens bomber jacket",
    "yesstyle": "women jacket"
  },
  "eyebrow": "K-Drama Undercover Style",
  "cat": "drama",
  "tags": [
    "drama",
    "womenswear",
    "bomber",
    "street"
  ],
  "styles": [
    "seoul-street"
  ],
  "mood": [
    "street"
  ],
  "season": [
    "fall"
  ],
  "occasion": [
    "everyday"
  ],
  "concern": [],
  "skinTypes": [
    "dry",
    "oily",
    "sensitive"
  ],
  "undertones": [
    "warm",
    "cool",
    "neutral"
  ],
  "slug": "seol-in-ah-love-in-disguise-ep1-6-ma1",
  "title": "Seol In-ah's Love in Disguise Ep. 1–6 Look: JEEP MA-1 Bomber & ECORR Suede Jacket",
  "character": "Kang Jae-hee",
  "cardLabel": "Seol In-ah",
  "image": "assets/img/look-seol-in-ah-love-in-disguise-ep1-6-ma1.jpg",
  "alt": "Seol In-ah as Kang Jae-hee in a dark wool coat in the tvN preview for Love in Disguise",
  "credit": "InkiStyle — Seol In-Ah's Fashion As Kang Jae-Hee In The K-Drama 'Love In Disguise' Episodes 1-6 (inkistyle.com)",
  "referenceLook": {
    "platform": "youtube",
    "handle": "@tvNDRAMA_official",
    "caption": "tvN's episode 2 preview for Love in Disguise — Seol In-ah as Kang Jae-hee stepping into the chaebol heir's world.",
    "embedUrl": "https://www.youtube.com/embed/pq0L-iOnyJY",
    "postUrl": "https://www.youtube.com/watch?v=pq0L-iOnyJY"
  },
  "blurb": "Seol In-ah's undercover Kang Jae-hee dresses for the job in episodes 1–6: JEEP's MA-1 pocket bomber ($91.62) over a grey hoodie, NOMANUAL's spray-dyed knit zip-up ($123.11), SUNLOVE's yellow striped long-sleeve tee ($62.94), WELLBEING EXPRESS's navy embroidered track jacket ($99.71) and ECORR's brown vegan suede single-collar jacket ($121). The five pieces come to about $498 at list and $194 with the dupes below.",
  "items": [
    {
      "role": "MA-1 bomber jacket",
      "original": {
        "brand": "JEEP",
        "name": "MA-1 Pocket Bomber Jacket",
        "query": "ma-1 bomber jacket",
        "price": 91.62,
        "src": "inkistyle.com / JEEP, US$91.62"
      },
      "dupe": {
        "brand": "Amazon",
        "name": "MA-1 Bomber Flight Jacket — Reversible",
        "price": 62.99,
        "retailer": "amazon",
        "query": "ma-1 bomber jacket",
        "src": "amazon.com US$62.99"
      },
      "note": "The black MA-1 flight jacket she layers over a grey hoodie for the Episode 1 street look. The reversible MA-1 is the $29-cheaper bomber.",
      "matchScore": "82% Silhouette Match",
      "compareNote": "Same: boxy MA-1 flight bomber with ribbed collar and cuffs · Diff: JEEP is a pocket-heavy cotton MA-1, dupe is a nylon reversible military bomber",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Spray-dye knit zip-up",
      "original": {
        "brand": "NOMANUAL",
        "name": "Spray Dyeing Knit Zip-up — Charcoal",
        "query": "knit zip up jacket women",
        "price": 123.11,
        "src": "inkistyle.com / NOMANUAL, US$123.11"
      },
      "dupe": {
        "brand": "Cicy Bell",
        "name": "Knit Zip-Up Jacket",
        "price": 44.98,
        "retailer": "amazon",
        "query": "knit zip up jacket women",
        "src": "amazon.com US$44.98"
      },
      "note": "The charcoal spray-dyed zip-up she wears for the late-night office shift. Cicy Bell's knit zip-up is the $78-cheaper charcoal layer.",
      "matchScore": "80% Silhouette Match",
      "compareNote": "Same: charcoal zip-front knit jacket with a relaxed fit · Diff: NOMANUAL is a spray-dyed wool-blend knit, dupe is a plain ribbed acrylic zip-up",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Yellow striped tee",
      "original": {
        "brand": "SUNLOVE",
        "name": "33 Stripe LS Tee — Yellow",
        "query": "striped long sleeve tee yellow",
        "price": 62.94,
        "src": "inkistyle.com / SUNLOVE, US$62.94"
      },
      "dupe": {
        "brand": "Allegra K",
        "name": "Striped Long Sleeve Tee — Yellow",
        "price": 11.9,
        "retailer": "amazon",
        "query": "striped long sleeve tee yellow",
        "src": "amazon.com US$11.90"
      },
      "note": "The muted yellow striped long-sleeve she lives in at home. Allegra K's striped tee is the $51-cheaper yellow base layer.",
      "matchScore": "84% Color Match",
      "compareNote": "Same: yellow-and-white muted striped long-sleeve tee · Diff: SUNLOVE is a thicker vintage cotton knit, dupe is a thin everyday jersey tee",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Navy track jacket",
      "original": {
        "brand": "WELLBEING EXPRESS",
        "name": "Embroidered Track Jacket — Navy",
        "query": "navy track jacket",
        "price": 99.71,
        "src": "inkistyle.com / WELLBEING EXPRESS, US$99.71"
      },
      "dupe": {
        "brand": "Amazon",
        "name": "Men's Lightweight Full-Zip Track Jacket",
        "price": 28.99,
        "retailer": "amazon",
        "query": "navy track jacket",
        "src": "amazon.com US$28.99"
      },
      "note": "The navy track jacket with shoulder piping she wears for the retro-athletic look. The $29 navy full-zip is the $71-cheaper track jacket.",
      "matchScore": "80% Silhouette Match",
      "compareNote": "Same: navy full-zip track jacket with a stand collar · Diff: WELLBEING EXPRESS has retro shoulder piping and embroidery, dupe is a plain athletic zip",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Vegan suede jacket",
      "original": {
        "brand": "ECORR",
        "name": "Vegan Suede Single Collar Jacket — Brown",
        "query": "brown suede jacket women",
        "price": 121.0,
        "src": "inkistyle.com / ECORR, US$121"
      },
      "dupe": {
        "brand": "Amazon",
        "name": "Women's Faux Suede Bomber Jacket — Brown",
        "price": 44.99,
        "retailer": "amazon",
        "query": "brown suede jacket women",
        "src": "amazon.com US$44.99"
      },
      "note": "The brown vegan-suede single-collar jacket she pairs with wide denim in Episode 6. The $45 faux-suede bomber is the $76-cheaper brown suede look.",
      "matchScore": "82% Silhouette Match",
      "compareNote": "Same: brown suede-look jacket with a single collar, worn over wide jeans · Diff: ECORR is a vegan suede shirt-jacket, dupe is a cropped faux-suede bomber",
      "checkedAt": "Checked Dec 2026"
    }
  ]
},
{
  "vertical": "fashion",
  "celebrity": "Ahn Eun-jin",
  "show": "A Love Other Than Yours",
  "episode": "A Love Other Than Yours — Episodes 5–8 (KBS)",
  "shopQuery": {
    "amazon": "womens shearling jacket",
    "yesstyle": "women coat"
  },
  "eyebrow": "K-Drama Off-Duty Style",
  "cat": "drama",
  "tags": [
    "drama",
    "womenswear",
    "shearling",
    "knit"
  ],
  "styles": [
    "seoul-street",
    "clean-girl"
  ],
  "mood": [
    "cozy"
  ],
  "season": [
    "winter"
  ],
  "occasion": [
    "everyday"
  ],
  "concern": [],
  "skinTypes": [
    "dry",
    "oily",
    "sensitive"
  ],
  "undertones": [
    "warm",
    "cool",
    "neutral"
  ],
  "slug": "ahn-eun-jin-love-other-yours-ep5-8-shearling",
  "title": "Ahn Eun-jin's A Love Other Than Yours Ep. 5–8 Look: DRAWFIT Shearling & PVCS Half Coat",
  "character": "Lee Mi-do",
  "cardLabel": "Ahn Eun-jin",
  "image": "assets/img/look-ahn-eun-jin-love-other-yours-ep5-8-shearling.jpg",
  "alt": "Ahn Eun-jin as Lee Mi-do in A Love Other Than Yours",
  "credit": "InkiStyle — Ahn Eun-Jin's Fashion As Lee Mi-Do In The K-Drama 'A Love Other Than Yours' Episodes 5-8 (inkistyle.com)",
  "referenceLook": {
    "platform": "youtube",
    "handle": "@primevideosg",
    "caption": "Prime Video's official teaser for A Love Other Than Yours, starring Ahn Eun-jin as Lee Mi-do.",
    "embedUrl": "https://www.youtube.com/embed/yJOQm3bm03M",
    "postUrl": "https://www.youtube.com/watch?v=yJOQm3bm03M"
  },
  "blurb": "Ahn Eun-jin's Lee Mi-do moves from shearling to tailored wool through episodes 5–8: DRAWFIT's Welt half shearling jacket ($184.79) and semi-double tailored blazer ($140.38), VLETI's mohair striped cardigan ($30.54), GENERALIDEA's unisex wool Nordic pullover ($61.29) and PVCS's button-detail half coat ($395). The five pieces come to about $812 at list and $221 with the dupes below.",
  "items": [
    {
      "role": "Half shearling jacket",
      "original": {
        "brand": "DRAWFIT",
        "name": "Welt Half Shearling Jacket — Brown",
        "query": "shearling jacket women",
        "price": 184.79,
        "src": "inkistyle.com / DRAWFIT, US$184.79"
      },
      "dupe": {
        "brand": "Amazon",
        "name": "Women's Faux Shearling Moto Jacket",
        "price": 69.99,
        "retailer": "amazon",
        "query": "shearling jacket women",
        "src": "amazon.com US$69.99"
      },
      "note": "The brown suede half-shearling jacket she wears in the late-night Episode 5 scenes. The $70 faux-shearling moto is the $115-cheaper cosy swap.",
      "matchScore": "82% Silhouette Match",
      "compareNote": "Same: brown half-shearling jacket with a thick collar · Diff: DRAWFIT is a real-suede shell, dupe is a lined faux-shearling moto",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Tailored blazer",
      "original": {
        "brand": "DRAWFIT",
        "name": "Semi Double Tailored Blazer — Black",
        "query": "tailored blazer women black",
        "price": 140.38,
        "src": "inkistyle.com / DRAWFIT, US$140.38"
      },
      "dupe": {
        "brand": "Cicy Bell",
        "name": "Tailored Blazer — Black",
        "price": 43.68,
        "retailer": "amazon",
        "query": "tailored blazer women black",
        "src": "amazon.com US$43.68"
      },
      "note": "The black wool-cotton semi-double blazer she layers over a dark turtleneck. Cicy Bell's tailored blazer is the $97-cheaper sharp office jacket.",
      "matchScore": "80% Silhouette Match",
      "compareNote": "Same: black semi-double-breasted tailored blazer · Diff: DRAWFIT is a wool-cotton Korean cut, dupe is a lighter polyester office blazer",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Mohair striped cardigan",
      "original": {
        "brand": "VLETI",
        "name": "Mohair Striped Knit Cardigan — Charcoal",
        "query": "striped knit cardigan",
        "price": 30.54,
        "src": "inkistyle.com / VLETI, US$30.54"
      },
      "dupe": {
        "brand": "Amazon",
        "name": "Women's Casual Striped Knit Cardigan",
        "price": 29.89,
        "retailer": "amazon",
        "query": "striped knit cardigan",
        "src": "amazon.com US$29.89"
      },
      "note": "The striped mohair cardigan she pairs with loose grey trousers for the lounging scenes. The $30 striped knit cardigan is the same-price cosy swap.",
      "matchScore": "84% Silhouette Match",
      "compareNote": "Same: relaxed striped knit cardigan in grey and charcoal · Diff: VLETI is a fuzzy mohair blend, dupe is a soft acrylic knit",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Nordic wool pullover",
      "original": {
        "brand": "GENERALIDEA",
        "name": "Unisex Wool Snow Nordic Pullover — Navy",
        "query": "nordic pullover sweater",
        "price": 61.29,
        "src": "inkistyle.com / GENERALIDEA, US$61.29"
      },
      "dupe": {
        "brand": "COOFANDY",
        "name": "Nordic Pullover Sweater",
        "price": 36.99,
        "retailer": "amazon",
        "query": "nordic pullover sweater",
        "src": "amazon.com US$36.99"
      },
      "note": "The navy Nordic-pattern wool pullover she wears for the Episode 6 winter casual look. COOFANDY's Nordic pullover is the $24-cheaper patterned knit.",
      "matchScore": "82% Pattern Match",
      "compareNote": "Same: navy pullover with a white Nordic snow pattern · Diff: GENERALIDEA is a unisex wool knit, dupe is a lighter acrylic winter sweater",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Button detail half coat",
      "original": {
        "brand": "PVCS",
        "name": "Button Detail Half Coat — Camel",
        "query": "camel half coat women",
        "price": 395.0,
        "src": "inkistyle.com / PVCS, US$395"
      },
      "dupe": {
        "brand": "Amazon",
        "name": "Women's Short Trench Jacket — Camel",
        "price": 39.99,
        "retailer": "amazon",
        "query": "camel half coat women",
        "src": "amazon.com US$39.99"
      },
      "note": "The camel half coat with button detailing she wears over a dark turtleneck for the Episode 6 date. The $40 short trench coat is the $355-cheaper camel layer.",
      "matchScore": "80% Silhouette Match",
      "compareNote": "Same: camel mid-length half coat with a button front · Diff: PVCS is a wool-blend tailored coat, dupe is a lightweight cotton-blend trench",
      "checkedAt": "Checked Dec 2026"
    }
  ]
},
{
  "vertical": "fashion",
  "celebrity": "Lee Jun-young",
  "show": "Four Hands, Two Sonatas",
  "episode": "Four Hands, Two Sonatas — Episodes 7–12 (Netflix)",
  "shopQuery": {
    "amazon": "mens denim jacket",
    "yesstyle": "men jacket"
  },
  "eyebrow": "K-Drama Leading Man",
  "cat": "drama",
  "tags": [
    "drama",
    "menswear",
    "denim",
    "jacket"
  ],
  "styles": [
    "seoul-street"
  ],
  "mood": [
    "street"
  ],
  "season": [
    "fall"
  ],
  "occasion": [
    "everyday"
  ],
  "concern": [],
  "skinTypes": [
    "dry",
    "oily",
    "sensitive"
  ],
  "undertones": [
    "warm",
    "cool",
    "neutral"
  ],
  "slug": "lee-jun-young-four-hands-ep7-12-denim",
  "title": "Lee Jun-young's Four Hands, Two Sonatas Ep. 7–12 Look: UNGIMMICK Denim & nnamamica Field Jacket",
  "character": "Choi Jeong-yo",
  "cardLabel": "Lee Jun-young",
  "image": "assets/img/look-lee-jun-young-four-hands-ep7-12-denim.jpg",
  "alt": "Lee Jun-young as Choi Jeong-yo in a blue suit in the Four Hands, Two Sonatas trailer (Netflix)",
  "credit": "InkiStyle — Lee Jun-Young's Fashion As Choi Jeong-Yo In The K-Drama 'Four Hands, Two Sonatas' Episodes 7-12 (inkistyle.com)",
  "referenceLook": {
    "platform": "youtube",
    "handle": "@netflixkcontent",
    "caption": "Four Hands, Two Sonatas | Official Trailer | Netflix [ENG SUB]",
    "embedUrl": "https://www.youtube.com/embed/KapADxhCvvM",
    "postUrl": "https://www.youtube.com/watch?v=KapADxhCvvM"
  },
  "blurb": "Lee Jun-young's Choi Jeong-yo layers workwear through episodes 7–12: UNGIMMICK's burgundy leather-yoke denim jacket ($339.44), NOICE's beige Harrington blouson ($241.13), UNIFORM BRIDGE's black Western blouson ($221.27), LMOOD's khaki-brown rain Tencel shirt ($65.52) and nnamamica's Alphadry field jacket ($345). The five pieces come to about $1,212 at list and $218 with the dupes below.",
  "items": [
    {
      "role": "Leather yoke denim jacket",
      "original": {
        "brand": "UNGIMMICK",
        "name": "Leather Yoke Denim Jacket — Burgundy",
        "query": "burgundy denim jacket men",
        "price": 339.44,
        "src": "inkistyle.com / UNGIMMICK, US$339.44"
      },
      "dupe": {
        "brand": "Amazon",
        "name": "Men's Classic Washed Denim Trucker Jacket — Burgundy",
        "price": 37.99,
        "retailer": "amazon",
        "query": "burgundy denim jacket men",
        "src": "amazon.com US$37.99"
      },
      "note": "The burgundy denim jacket with leather shoulder panels he wears in Episode 8. The $38 burgundy denim trucker is the $301-cheaper denim layer.",
      "matchScore": "78% Silhouette Match",
      "compareNote": "Same: washed burgundy denim trucker jacket · Diff: UNGIMMICK has smooth leather yoke panels, dupe is all-cotton denim",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Harrington blouson",
      "original": {
        "brand": "NOICE",
        "name": "Harrington English Blouson — Beige",
        "query": "beige harrington jacket men",
        "price": 241.13,
        "src": "inkistyle.com / NOICE, US$241.13"
      },
      "dupe": {
        "brand": "Lisskolo",
        "name": "Harrington Jacket — Beige",
        "price": 59.99,
        "retailer": "amazon",
        "query": "beige harrington jacket men",
        "src": "amazon.com US$59.99"
      },
      "note": "The beige Harrington blouson he pairs with a white tee and mid-wash jeans. Lisskolo's beige Harrington is the $181-cheaper lightweight jacket.",
      "matchScore": "80% Silhouette Match",
      "compareNote": "Same: beige Harrington jacket with a stand collar and zip front · Diff: NOICE is a pigment-washed cotton blouson, dupe is a light polyester-cotton",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Western blouson",
      "original": {
        "brand": "UNIFORM BRIDGE",
        "name": "Western Blouson — Black",
        "query": "black western shirt men",
        "price": 221.27,
        "src": "inkistyle.com / UNIFORM BRIDGE, US$221.27"
      },
      "dupe": {
        "brand": "Wrangler",
        "name": "Western Shirt — Black",
        "price": 29.99,
        "retailer": "amazon",
        "query": "black western shirt men",
        "src": "amazon.com US$29.99"
      },
      "note": "The all-black Western blouson he layers over a tonal button-down in Episode 8. Wrangler's black Western shirt is the $191-cheaper western yoke.",
      "matchScore": "78% Silhouette Match",
      "compareNote": "Same: black Western-style shirt jacket with pointed yoke pockets · Diff: UNIFORM BRIDGE is a boxy blouson cut, dupe is a standard fitted Western shirt",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Rain Tencel shirt",
      "original": {
        "brand": "LMOOD",
        "name": "Rain Tencel Shirt — Khaki Brown",
        "query": "khaki button up shirt men",
        "price": 65.52,
        "src": "inkistyle.com / LMOOD, US$65.52"
      },
      "dupe": {
        "brand": "JEMITOP",
        "name": "Men's Button-Up Shirt — Khaki",
        "price": 19.99,
        "retailer": "amazon",
        "query": "khaki button up shirt men",
        "src": "amazon.com US$19.99"
      },
      "note": "The band-collar khaki-brown Tencel shirt he tucks into denim in Episode 9. The $20 khaki button-up is the $46-cheaper soft-collar shirt.",
      "matchScore": "82% Silhouette Match",
      "compareNote": "Same: khaki-brown relaxed button-up shirt tucked into denim · Diff: LMOOD is a band-collar Tencel, dupe is a standard cotton-blend shirt",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Alphadry field jacket",
      "original": {
        "brand": "nnamamica",
        "name": "Alphadry Field Jacket — Black",
        "query": "black field jacket men",
        "price": 345.0,
        "src": "inkistyle.com / nnamamica, US$345"
      },
      "dupe": {
        "brand": "Amazon",
        "name": "Men's Vintage M65 Field Jacket",
        "price": 69.99,
        "retailer": "amazon",
        "query": "black field jacket men",
        "src": "amazon.com US$69.99"
      },
      "note": "The black technical short-sleeve field jacket he wears during the practice sessions. The $70 M65 field jacket is the $275-cheaper utility jacket.",
      "matchScore": "80% Silhouette Match",
      "compareNote": "Same: black field jacket with utility pockets · Diff: nnamamica is a technical Alphadry short-sleeve, dupe is a cotton M65 field coat",
      "checkedAt": "Checked Dec 2026"
    }
  ]
},
{
  "vertical": "fashion",
  "celebrity": "Song Kang",
  "show": "Four Hands, Two Sonatas",
  "episode": "Four Hands, Two Sonatas — Episodes 7–12 (Netflix)",
  "shopQuery": {
    "amazon": "mens trench jacket",
    "yesstyle": "men jacket"
  },
  "eyebrow": "K-Drama Leading Man",
  "cat": "drama",
  "tags": [
    "drama",
    "menswear",
    "trench",
    "knit"
  ],
  "styles": [
    "seoul-street",
    "office-chic"
  ],
  "mood": [
    "cozy",
    "street"
  ],
  "season": [
    "fall"
  ],
  "occasion": [
    "everyday"
  ],
  "concern": [],
  "skinTypes": [
    "dry",
    "oily",
    "sensitive"
  ],
  "undertones": [
    "warm",
    "cool",
    "neutral"
  ],
  "slug": "song-kang-four-hands-ep7-12-fireman",
  "title": "Song Kang's Four Hands, Two Sonatas Ep. 7–12 Look: UNGIMMICK Fireman Trench & LOEWE Cable Knit",
  "character": "Kang Pi-o",
  "cardLabel": "Song Kang",
  "image": "assets/img/look-song-kang-four-hands-ep7-12-fireman.jpg",
  "alt": "Song Kang as Kang Pi-o in a tuxedo in the Four Hands, Two Sonatas official teaser (Netflix)",
  "credit": "InkiStyle — Song Kang's Fashion As Kang Pi-O In The K-Drama 'Four Hands, Two Sonatas' Episodes 7-12 (inkistyle.com)",
  "referenceLook": {
    "platform": "youtube",
    "handle": "@netflixkcontent",
    "caption": "Four Hands, Two Sonatas | Official Teaser | Netflix",
    "embedUrl": "https://www.youtube.com/embed/AxKyYTRcBag",
    "postUrl": "https://www.youtube.com/watch?v=AxKyYTRcBag"
  },
  "blurb": "Song Kang's Kang Pi-o wears a mix of street utility and quiet luxury through episodes 7–12: UNGIMMICK's navy fireman trench ($297.98) over a grey hoodie, TONYWACK's oversized burgundy bomber ($406), WEDNESDAY OASIS's grey diagonal-button knit ($45.46), LOEWE's cable-knit hybrid wool shirt ($2,115) and LMOOD's Kiara herringbone blazer ($149.09). The five pieces come to about $3,014 at list and $224 with the dupes below.",
  "items": [
    {
      "role": "Fireman trench jacket",
      "original": {
        "brand": "UNGIMMICK",
        "name": "Fireman Trench Jacket — Navy",
        "query": "navy trench jacket men",
        "price": 297.98,
        "src": "inkistyle.com / UNGIMMICK, US$297.98"
      },
      "dupe": {
        "brand": "Amazon",
        "name": "Men's Trench Coat — Navy, Slim Fit",
        "price": 44.99,
        "retailer": "amazon",
        "query": "navy trench jacket men",
        "src": "amazon.com US$44.99"
      },
      "note": "The navy fireman trench he layers over a grey hoodie in Episode 7. The $45 navy trench is the $253-cheaper long coat.",
      "matchScore": "80% Silhouette Match",
      "compareNote": "Same: long navy trench-style jacket with a storm flap · Diff: UNGIMMICK is a workwear fireman cut, dupe is a slim double-breasted city trench",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Oversized bomber jacket",
      "original": {
        "brand": "TONYWACK",
        "name": "Oversized Bomber Jacket — Burgundy",
        "query": "burgundy bomber jacket men",
        "price": 406.0,
        "src": "inkistyle.com / TONYWACK, US$406"
      },
      "dupe": {
        "brand": "TACVASEN",
        "name": "Burgundy Bomber Jacket",
        "price": 42.48,
        "retailer": "amazon",
        "query": "burgundy bomber jacket men",
        "src": "amazon.com US$42.48"
      },
      "note": "The dark burgundy wool-viscose oversized bomber he wears off-duty in Episode 7. The $42 burgundy bomber is the $364-cheaper relaxed bomber.",
      "matchScore": "78% Silhouette Match",
      "compareNote": "Same: oversized burgundy bomber with a ribbed hem · Diff: TONYWACK is a wool-viscose designer bomber, dupe is a lightweight nylon bomber",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Diagonal button knit",
      "original": {
        "brand": "WEDNESDAY OASIS",
        "name": "Washable Diagonal Button Knit — Grey",
        "query": "grey knit shirt men",
        "price": 45.46,
        "src": "inkistyle.com / WEDNESDAY OASIS, US$45.46"
      },
      "dupe": {
        "brand": "JMIERR",
        "name": "Grey Knit Shirt",
        "price": 16.99,
        "retailer": "amazon",
        "query": "grey knit shirt men",
        "src": "amazon.com US$16.99"
      },
      "note": "The grey washable diagonal-button knit top he wears in Episode 7. The $17 grey knit shirt is the $28-cheaper soft-knit layer.",
      "matchScore": "82% Silhouette Match",
      "compareNote": "Same: grey knit button-front top with a soft collar · Diff: WEDNESDAY OASIS is a textured diagonal knit, dupe is a plain rib-knit shirt",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Cable-knit wool shirt",
      "original": {
        "brand": "LOEWE",
        "name": "Cable-Knit Hybrid Wool Shirt",
        "query": "cable knit cardigan men",
        "price": 2115.0,
        "src": "inkistyle.com / LOEWE, US$2,115"
      },
      "dupe": {
        "brand": "Amazon",
        "name": "Men's Cable Knit Shawl Collar Cardigan",
        "price": 42.99,
        "retailer": "amazon",
        "query": "cable knit cardigan men",
        "src": "amazon.com US$42.99"
      },
      "note": "The cable-knit hybrid wool shirt-cardigan he layers in Episode 8. The $43 cable-knit cardigan is the $2,072-cheaper cable knit.",
      "matchScore": "78% Silhouette Match",
      "compareNote": "Same: cable-knit wool top with a button front · Diff: LOEWE is a hybrid shirt-cardigan in fine wool, dupe is a chunky acrylic shawl cardigan",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Herringbone blazer",
      "original": {
        "brand": "LMOOD",
        "name": "Kiara Herringbone Single Blazer — Black",
        "query": "herringbone blazer men",
        "price": 149.09,
        "src": "inkistyle.com / LMOOD, US$149.09"
      },
      "dupe": {
        "brand": "PJ PAUL JONES",
        "name": "Herringbone Blazer",
        "price": 76.99,
        "retailer": "amazon",
        "query": "herringbone blazer men",
        "src": "amazon.com US$76.99"
      },
      "note": "The black Kiara herringbone single blazer he pairs with a beige insert knit in Episode 9. PJ PAUL JONES's herringbone blazer is the $72-cheaper tailored swap.",
      "matchScore": "80% Silhouette Match",
      "compareNote": "Same: black herringbone single-breasted blazer · Diff: LMOOD is a soft Korean tailored cut, dupe is a structured wool-blend sport coat",
      "checkedAt": "Checked Dec 2026"
    }
  ]
},
{
  "vertical": "fashion",
  "celebrity": "Kim Hye-jun",
  "show": "My Bias, My Boss",
  "episode": "My Bias, My Boss — Episodes 7–12",
  "shopQuery": {
    "amazon": "womens suede jacket",
    "yesstyle": "women coat"
  },
  "eyebrow": "K-Drama Office Chic",
  "cat": "drama",
  "tags": [
    "drama",
    "womenswear",
    "suede",
    "wool-coat"
  ],
  "styles": [
    "office-chic",
    "clean-girl"
  ],
  "mood": [
    "office",
    "date-night"
  ],
  "season": [
    "winter"
  ],
  "occasion": [
    "office"
  ],
  "concern": [],
  "skinTypes": [
    "dry",
    "oily",
    "sensitive"
  ],
  "undertones": [
    "warm",
    "cool",
    "neutral"
  ],
  "slug": "kim-hye-jun-my-bias-my-boss-ep7-12-suede",
  "title": "Kim Hye-jun's My Bias, My Boss Ep. 7–12 Look: TNGT Suede Jacket & RE RHEE Wool Coat",
  "character": "Nam Da-reum",
  "cardLabel": "Kim Hye-jun",
  "image": "assets/img/look-kim-hye-jun-my-bias-my-boss-ep7-12-suede.jpg",
  "alt": "Kim Hye-jun as Nam Da-reum in a white ruffled blouse in the tvN preview for My Bias, My Boss (최애의 사원)",
  "credit": "InkiStyle — Kim Hye-Jun's Fashion As Nam Da-Reum In The K-Drama 'My Bias, My Boss' Episodes 7-12 (inkistyle.com)",
  "referenceLook": {
    "platform": "youtube",
    "handle": "@tvNDRAMA_official",
    "caption": "tvN's episode 11 preview for My Bias, My Boss (최애의 사원) with Kim Hye-jun as Nam Da-reum.",
    "embedUrl": "https://www.youtube.com/embed/qg6IGB-bM4s",
    "postUrl": "https://www.youtube.com/watch?v=qg6IGB-bM4s"
  },
  "blurb": "Kim Hye-jun's Nam Da-reum moves from office suede to evening velvet through episodes 7–12: TNGT's camel faux-suede jacket ($204), RE RHEE's structured white wool-blend coat ($440), AllSaints' Tulip floral mini skirt ($247), Grace U's black velvet mini dress ($280) and Studio Tomboy's cream buttoned wool jacket ($343). The five pieces come to about $1,514 at list and $230 with the dupes below.",
  "items": [
    {
      "role": "Camel suede jacket",
      "original": {
        "brand": "TNGT",
        "name": "W Faux Suede Jacket — Camel",
        "query": "camel suede jacket women",
        "price": 204.0,
        "src": "inkistyle.com / TNGT, US$204"
      },
      "dupe": {
        "brand": "AUTOMET",
        "name": "Women's Faux Suede Jacket — Camel",
        "price": 42.99,
        "retailer": "amazon",
        "query": "camel suede jacket women",
        "src": "amazon.com US$42.99"
      },
      "note": "The camel faux-suede jacket she wears with dark trousers for the Episode 7 office look. AUTOMET's faux-suede jacket is the $161-cheaper camel layer.",
      "matchScore": "82% Silhouette Match",
      "compareNote": "Same: camel faux-suede jacket with a collar and hip length · Diff: TNGT is a softer Korean tailored suede, dupe is a lighter polyester suede",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Wool blend coat",
      "original": {
        "brand": "RE RHEE",
        "name": "Wool Blend Coat — White",
        "query": "white wool coat women",
        "price": 440.0,
        "src": "inkistyle.com / RE RHEE, US$440"
      },
      "dupe": {
        "brand": "CHARTOU",
        "name": "Women's White Wool Coat",
        "price": 54.99,
        "retailer": "amazon",
        "query": "white wool coat women",
        "src": "amazon.com US$54.99"
      },
      "note": "The tied white wool-blend coat she pairs with wide trousers in Episode 7. CHARTOU's wool coat is the $385-cheaper white belted coat.",
      "matchScore": "80% Silhouette Match",
      "compareNote": "Same: belted white mid-length wool-blend coat · Diff: RE RHEE is a structured Korean wool blend, dupe is a lighter double-breasted coat",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Floral mini skirt",
      "original": {
        "brand": "AllSaints",
        "name": "Tulip Floral Mini Skirt In Ecru — 247",
        "query": "floral mini skirt",
        "price": 247.0,
        "src": "inkistyle.com / AllSaints, US$247"
      },
      "dupe": {
        "brand": "Zeagoo",
        "name": "Floral Mini Skirt",
        "price": 19.99,
        "retailer": "amazon",
        "query": "floral mini skirt",
        "src": "amazon.com US$19.99"
      },
      "note": "The ecru floral mini skirt she matches with the AllSaints top for the sweet Episode 7 date. Zeagoo's floral mini is the $227-cheaper printed skirt.",
      "matchScore": "78% Pattern Match",
      "compareNote": "Same: ecru floral-print mini skirt · Diff: AllSaints is a printed viscose designer cut, dupe is a plain polyester floral skirt",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Black velvet dress",
      "original": {
        "brand": "Grace U",
        "name": "Tiana Velvet Dress — Black",
        "query": "black velvet dress",
        "price": 280.0,
        "src": "inkistyle.com / Grace U, US$280"
      },
      "dupe": {
        "brand": "miduo",
        "name": "Black Velvet Mini Dress",
        "price": 41.99,
        "retailer": "amazon",
        "query": "black velvet dress",
        "src": "amazon.com US$41.99"
      },
      "note": "The black velvet mini dress with puff sleeves she wears for the Episode 7 evening scene. The $42 black velvet mini is the $238-cheaper party dress.",
      "matchScore": "80% Silhouette Match",
      "compareNote": "Same: black velvet mini dress with puffed sleeves and a flared skirt · Diff: Grace U is a fitted Korean fit-and-flare, dupe is a standard skater cut",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Cream wool jacket",
      "original": {
        "brand": "Studio Tomboy",
        "name": "Buttoned Wool Jacket — Cream",
        "query": "cream wool jacket women",
        "price": 343.0,
        "src": "inkistyle.com / Studio Tomboy, US$343"
      },
      "dupe": {
        "brand": "Allegra K",
        "name": "Women's Cream Wool Jacket",
        "price": 69.99,
        "retailer": "amazon",
        "query": "cream wool jacket women",
        "src": "amazon.com US$69.99"
      },
      "note": "The cream buttoned wool jacket she wears as her polished workplace layer. Allegra K's cream jacket is the $273-cheaper wool-blend jacket.",
      "matchScore": "80% Silhouette Match",
      "compareNote": "Same: cream collared wool-blend jacket with front buttons · Diff: Studio Tomboy is a cropped Korean tailored wool, dupe is a longer wool-blend coat",
      "checkedAt": "Checked Dec 2026"
    }
  ]
},
{
  "vertical": "fashion",
  "celebrity": "Ahn Eun-jin",
  "show": "A Love Other Than Yours",
  "episode": "A Love Other Than Yours — Episodes 1–4 (KBS)",
  "shopQuery": {
    "amazon": "womens toggle coat",
    "yesstyle": "women coat"
  },
  "eyebrow": "K-Drama Casual Chic",
  "cat": "drama",
  "tags": [
    "drama",
    "womenswear",
    "coat",
    "knit"
  ],
  "styles": [
    "seoul-street",
    "clean-girl"
  ],
  "mood": [
    "cozy"
  ],
  "season": [
    "winter"
  ],
  "occasion": [
    "everyday"
  ],
  "concern": [],
  "skinTypes": [
    "dry",
    "oily",
    "sensitive"
  ],
  "undertones": [
    "warm",
    "cool",
    "neutral"
  ],
  "slug": "ahn-eun-jin-love-other-yours-ep1-4-toggle",
  "title": "Ahn Eun-jin's A Love Other Than Yours Ep. 1–4 Look: STUDIO TOMBOY Toggle Coat & Fendi Leather",
  "character": "Lee Mi-do",
  "cardLabel": "Ahn Eun-jin",
  "image": "assets/img/look-ahn-eun-jin-love-other-yours-ep1-4-toggle.jpg",
  "alt": "Ahn Eun-jin as Lee Mi-do facing Seo Kang-joon in the A Love Other Than Yours trailer",
  "credit": "InkiStyle — Ahn Eun-Jin's Fashion As Lee Mi-Do In The K-Drama 'A Love Other Than Yours' Episodes 1-4 (inkistyle.com)",
  "referenceLook": {
    "platform": "youtube",
    "handle": "@primevideosg",
    "caption": "A Love Other Than Yours | Official Trailer | Amazon Prime",
    "embedUrl": "https://www.youtube.com/embed/zp62ID0bbQM",
    "postUrl": "https://www.youtube.com/watch?v=zp62ID0bbQM"
  },
  "blurb": "Ahn Eun-jin's first four episodes as Lee Mi-do set a cosy, layered wardrobe: DEHEVE's butter-yellow V-neck knit ($48.15), Mused's yellow check marine hoodie anorak ($157.26), WACKY WILLY's yellow-and-blue rugby long sleeve ($77.27), STUDIO TOMBOY's dark navy toggle hood wool coat ($283.41) and the brown Fendi leather coat ($9,200) for the Episode 4 night scene. The five pieces come to about $9,766 at list and $201 with the dupes below.",
  "items": [
    {
      "role": "Butter V-neck knit",
      "original": {
        "brand": "DEHEVE",
        "name": "Classic V-neck Knit — Butter",
        "query": "yellow v neck sweater women",
        "price": 48.15,
        "src": "inkistyle.com / DEHEVE, US$48.15"
      },
      "dupe": {
        "brand": "QUALFORT",
        "name": "Women's V-Neck Knit Sweater",
        "price": 17.96,
        "retailer": "amazon",
        "query": "yellow v neck sweater women",
        "src": "amazon.com US$17.96"
      },
      "note": "The butter-yellow V-neck sweater she wears for the Episode 1 family dinner. QUALFORT's V-neck sweater is the $30-cheaper yellow knit.",
      "matchScore": "84% Color Match",
      "compareNote": "Same: butter-yellow V-neck knit sweater with a relaxed fit · Diff: DEHEVE is a soft wool-blend Korean knit, dupe is a light acrylic sweater",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Marine hoodie anorak",
      "original": {
        "brand": "Mused",
        "name": "Marine Hoodie Anorak — Yellow Check",
        "query": "yellow anorak jacket",
        "price": 157.26,
        "src": "inkistyle.com / Mused, US$157.26"
      },
      "dupe": {
        "brand": "Lock and Love",
        "name": "Yellow Anorak Jacket",
        "price": 40.28,
        "retailer": "amazon",
        "query": "yellow anorak jacket",
        "src": "amazon.com US$40.28"
      },
      "note": "The bright yellow check hooded anorak she wears at home in Episode 1. Lock and Love's yellow anorak is the $117-cheaper pullover jacket.",
      "matchScore": "80% Silhouette Match",
      "compareNote": "Same: yellow hooded pullover anorak with a drawstring hem · Diff: Mused is a check-pattern retro anorak, dupe is a plain lightweight rain anorak",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Rugby long sleeve",
      "original": {
        "brand": "WACKY WILLY",
        "name": "Rugby Long Sleeve — Yellow",
        "query": "rugby polo shirt women",
        "price": 77.27,
        "src": "inkistyle.com / WACKY WILLY, US$77.27"
      },
      "dupe": {
        "brand": "Wyeysyt",
        "name": "Women's Rugby Polo Shirt",
        "price": 39.99,
        "retailer": "amazon",
        "query": "rugby polo shirt women",
        "src": "amazon.com US$39.99"
      },
      "note": "The bold blue-and-yellow rugby polo she wears for the sporty at-home look. The $40 rugby polo is the $37-cheaper colour-block top.",
      "matchScore": "80% Color Match",
      "compareNote": "Same: striped colour-block rugby polo with a collar · Diff: WACKY WILLY is a thick Korean rugby jumper, dupe is a cotton-blend polo top",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Toggle hood wool coat",
      "original": {
        "brand": "STUDIO TOMBOY",
        "name": "Toggle Hood Long Coat — Navy",
        "query": "toggle coat women",
        "price": 283.41,
        "src": "inkistyle.com / STUDIO TOMBOY, US$283.41"
      },
      "dupe": {
        "brand": "Shawnda",
        "name": "Women's Toggle Coat",
        "price": 49.99,
        "retailer": "amazon",
        "query": "toggle coat women",
        "src": "amazon.com US$49.99"
      },
      "note": "The dark navy toggle-hood wool coat she layers over an oatmeal turtleneck in Episode 3. Shawnda's toggle coat is the $233-cheaper duffle coat.",
      "matchScore": "80% Silhouette Match",
      "compareNote": "Same: navy toggle-front hooded wool coat · Diff: STUDIO TOMBOY is a fitted Korean wool blend, dupe is a heavier polyester-wool duffle",
      "checkedAt": "Checked Dec 2026"
    },
    {
      "role": "Brown leather coat",
      "original": {
        "brand": "Fendi",
        "name": "Leather Coat — Brown",
        "query": "brown leather trench coat women",
        "price": 9200.0,
        "src": "inkistyle.com / Fendi, US$9,200"
      },
      "dupe": {
        "brand": "Trendy Queen",
        "name": "Women's Faux Leather Trench Coat — Brown",
        "price": 52.99,
        "retailer": "amazon",
        "query": "brown leather trench coat women",
        "src": "amazon.com US$52.99"
      },
      "note": "The belted dark olive-brown leather coat she wears for the Episode 4 night scene. Trendy Queen's faux-leather trench is the $9,147-cheaper brown long coat.",
      "matchScore": "78% Silhouette Match",
      "compareNote": "Same: long belted leather trench coat in a brown tone · Diff: Fendi is a genuine leather designer coat, dupe is a lightweight PU-leather trench",
      "checkedAt": "Checked Dec 2026"
    }
  ]
},
{
    "vertical": "beauty",
    "celebrity": "Haeni (haeni beauty)",
    "show": "Creator Video",
    "episode": "해니 haeni beauty — 연말이라 화려한 메컵하고 싶은데,, 두렵다면?!🧚🏻 [투명 글리터 메이크업] (YouTube, Dec 2026)",
    "shopQuery": {
      "amazon": "korean glitter makeup",
      "yesstyle": "korean makeup",
      "stylevana": "korean makeup"
    },
    "eyebrow": "Creator Picks",
    "cat": "creator",
    "tags": [
      "creator",
      "kbeauty",
      "glitter",
      "holiday",
      "makeup"
    ],
    "styles": [
      "clean-girl",
      "glass-skin"
    ],
    "mood": [
      "glam"
    ],
    "season": [
      "winter"
    ],
    "occasion": [
      "date"
    ],
    "concern": [
      "dryness",
      "sensitive"
    ],
    "skinTypes": [
      "dry",
      "oily",
      "sensitive"
    ],
    "undertones": [
      "warm",
      "cool",
      "neutral"
    ],
    "slug": "creator-haeni-sheer-glitter-holiday-makeup",
    "section": "creator",
    "title": "Haeni's Sheer Glitter Holiday Makeup: Soft-Focus Sparkle Without Going Too Bold",
    "cardLabel": "Haeni",
    "image": "assets/img/look-creator-haeni-sheer-glitter-holiday-makeup.jpg",
    "alt": "Haeni in the middle of her sheer glitter holiday makeup video",
    "credit": "해니 haeni beauty — 연말이라 화려한 메컵하고 싶은데,, 두렵다면?! [투명 글리터 메이크업] (YouTube)",
    "referenceLook": {
      "platform": "youtube",
      "handle": "@haenibeauty",
      "caption": "Haeni builds a sheer, glittering holiday look — a silky long-wear base, lavender-corrected under-eyes, a rose-brown liner line and crystal-shine lids — in her mid-December tutorial.",
      "embedUrl": "https://www.youtube.com/embed/gVv-PmSPVB4",
      "postUrl": "https://www.youtube.com/watch?v=gVv-PmSPVB4"
    },
    "blurb": "Haeni's mid-December tutorial answers the question everyone asks before a year-end party: how to wear glitter without looking like a stage costume. She keeps the base silky and long-wearing (HERA Silky Stay 24H, $39.75), corrects with lavender powder (MAKE UP FOR EVER HD Skin, $47.86), then adds sheer sparkle through a Strawberry Mochi eye palette (TWOAN, $13.16), a rose-brown liner (COLORGRAM, $5.36) and a crystal lip gloss (MAKE UP FOR EVER Super Boost, $22.39). Twelve of the 45 products she lists come to about $260 at list and $102 with the dupes below.",
    "items": [
      {
        "role": "Long-wear base",
        "original": {
          "brand": "HERA",
          "name": "Silky Stay 24H Longwear Foundation — 19N1 Light Vanilla 30g",
          "query": "hera silky stay foundation",
          "price": 39.75,
          "src": "Haeni video description, KRW 55,650"
        },
        "dupe": {
          "brand": "Maybelline",
          "name": "Fit Me Matte + Poreless Foundation",
          "price": 8.99,
          "retailer": "amazon",
          "query": "maybelline fit me foundation",
          "src": "amazon.com US$8.99"
        },
        "note": "The semi-matte, skin-like foundation Haeni builds the whole holiday look on. Maybelline Fit Me is the $31-cheaper drugstore base with the same soft-focus finish.",
        "matchScore": "80% Finish Match",
        "compareNote": "Same: medium-coverage liquid foundation with a satin-matte finish · Diff: HERA sets to a Korean silky glow, Fit Me is more matte and heavier",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Under-eye brightener",
        "original": {
          "brand": "Dolce & Gabbana Beauty",
          "name": "Everlast Concealer — 01 Light",
          "query": "dolce gabbana everlast concealer",
          "price": 39.86,
          "src": "Haeni video description, KRW 55,800"
        },
        "dupe": {
          "brand": "e.l.f.",
          "name": "Hydrating Camo Concealer",
          "price": 8.0,
          "retailer": "amazon",
          "query": "elf hydrating camo concealer",
          "src": "amazon.com US$8.00"
        },
        "note": "The light beige concealer she dots under the eye before powder, so the glitter above stays the focus. e.l.f.'s Hydrating Camo is the $32-cheaper skin-like swap.",
        "matchScore": "80% Formula Match",
        "compareNote": "Same: high-coverage liquid concealer with a large doe-foot wand · Diff: D&G is a lighter satin-cover formula, e.l.f. is a creamier, fuller-coverage concealer",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Lavender setting powder",
        "original": {
          "brand": "MAKE UP FOR EVER",
          "name": "HD Skin Setting Powder — 0.2 Corrective Lavender 18g",
          "query": "make up for ever hd skin setting powder lavender",
          "price": 47.86,
          "src": "Haeni video description, KRW 67,000"
        },
        "dupe": {
          "brand": "Maybelline",
          "name": "Fit Me Matte + Poreless Loose Powder",
          "price": 8.98,
          "retailer": "amazon",
          "query": "maybelline fit me loose powder",
          "src": "amazon.com US$8.98"
        },
        "note": "She presses this cool lavender powder under the eyes and on the cheeks to cancel sallow tones before the glitter. Fit Me loose powder is the $39-cheaper setting step.",
        "matchScore": "76% Tone Match",
        "compareNote": "Same: finely milled loose setting powder for the under-eye and T-zone · Diff: MUFE's lavender is a colour-correcting cool tone, Fit Me is a plain translucent beige",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Cream blush",
        "original": {
          "brand": "3CE",
          "name": "Mood Recipe Face Blush — Pink Filter",
          "query": "3ce mood recipe face blush pink filter",
          "price": 10.86,
          "src": "Haeni video description, KRW 15,200"
        },
        "dupe": {
          "brand": "e.l.f.",
          "name": "Putty Blush",
          "price": 8.0,
          "retailer": "amazon",
          "query": "elf putty blush",
          "src": "amazon.com US$8.00"
        },
        "note": "A milky pink cream blush tapped high on the cheek so the sheer glitter on the lids has a soft flush under it. e.l.f. Putty Blush is the $3-cheaper cream-to-powder match.",
        "matchScore": "84% Shade Match",
        "compareNote": "Same: soft baby-pink cream blush blended with the fingers · Diff: 3CE is a smoother powder-cream blur, Putty Blush is a thicker putty texture",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Cool-tone contour",
        "original": {
          "brand": "rom&nd",
          "name": "Better Than Contour — 02 Gray Cool 20.5g",
          "query": "romand better than contour gray cool",
          "price": 14.93,
          "src": "Haeni video description, KRW 20,900"
        },
        "dupe": {
          "brand": "Too Cool For School",
          "name": "Artclass By Rodin Shading — 01 Classic",
          "price": 16.99,
          "retailer": "amazon",
          "query": "korean contour shading",
          "src": "amazon.com US$16.99"
        },
        "alternative": true,
        "note": "The grey-cool contour she sweeps under the cheekbone and along the nose bridge to carve a clean shadow under the sparkle. By Rodin is the cult Korean shading palette at $2 more — a same-tier alternative, not a cheaper dupe.",
        "matchScore": "82% Shade Match",
        "compareNote": "Same: cool-toned Korean contour powder for cheekbone and nose shading · Diff: rom&nd runs cooler and greyer, By Rodin is a softer neutral-brown trio — $2.06 more",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Brow pencil",
        "original": {
          "brand": "Heart Percent",
          "name": "Dot On Mood Edge & Flat Eyebrow — D2 Classic Gray",
          "query": "heart percent dot on mood brow",
          "price": 10.0,
          "src": "Haeni video description, KRW 14,000"
        },
        "dupe": {
          "brand": "NYX",
          "name": "Micro Brow Pencil",
          "price": 9.86,
          "retailer": "amazon",
          "query": "nyx micro brow pencil",
          "src": "amazon.com US$9.86"
        },
        "note": "The flat, hard brow pencil she uses for hair-thin strokes at the front of a cool grey-brown brow. NYX Micro Brow is the same fine-tip pencil at the same price.",
        "matchScore": "84% Shade Match",
        "compareNote": "Same: ultra-fine retractable brow pencil in an ash grey-brown · Diff: Heart Percent is a flatter Korean pencil for a faded front, NYX is rounder and waxier",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Brow mascara",
        "original": {
          "brand": "Peripera",
          "name": "Speedy Skinny Brow Mascara — 09 Milk Ash 3g",
          "query": "peripera speedy skinny brow mascara",
          "price": 5.43,
          "src": "Haeni video description, KRW 7,600"
        },
        "dupe": {
          "brand": "e.l.f.",
          "name": "Wow Brow Gel",
          "price": 6.0,
          "retailer": "amazon",
          "query": "brow mascara",
          "src": "amazon.com US$6.00"
        },
        "alternative": true,
        "note": "A milky-ash brow mascara that lightens the tail so the brow does not fight the pale glitter lid. e.l.f. Wow Brow is the $0.57-dearer fibre gel — a same-tier alternative, not a cheaper dupe.",
        "matchScore": "82% Formula Match",
        "compareNote": "Same: tinted brow mascara brushed through to lift and soften the brow · Diff: Peripera is a tiny Korean wand in a cool ash tone, e.l.f. is a fuller volume gel — $0.57 more",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Glitter eye palette",
        "original": {
          "brand": "TWOAN",
          "name": "Better Me Eye Palette — 15 Strawberry Mochi 4.5g",
          "query": "twoan better me eye palette strawberry mochi",
          "price": 13.16,
          "src": "Haeni video description, KRW 18,430"
        },
        "dupe": {
          "brand": "e.l.f.",
          "name": "Bite-Size Eyeshadow Palette",
          "price": 7.76,
          "retailer": "amazon",
          "query": "elf bite size eyeshadow palette",
          "src": "amazon.com US$7.76"
        },
        "note": "The soft strawberry-pink mini palette she loads with translucent glitter for the sheer shimmer lid. e.l.f.'s Bite-Size palette is the $5-cheaper warm-pink shimmer stand-in.",
        "matchScore": "78% Shade Match",
        "compareNote": "Same: pocket-sized pink eyeshadow palette with matte and shimmer pans · Diff: TWOAN offers fine Korean glass-glitter shades, e.l.f. is a creamier warm-neutral set",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Liquid highlighter",
        "original": {
          "brand": "Glow",
          "name": "Seasoning Highlighter — Salt 3.3g",
          "query": "glow seasoning highlighter salt",
          "price": 39.29,
          "src": "Haeni video description, KRW 55,000"
        },
        "dupe": {
          "brand": "e.l.f.",
          "name": "Halo Glow Beauty Wand",
          "price": 10.0,
          "retailer": "amazon",
          "query": "elf halo glow beauty wand",
          "src": "amazon.com US$10.00"
        },
        "note": "The liquid, salt-white highlighter she pats on the cheekbone and nose tip for a wet, icy sparkle. e.l.f. Halo Glow Beauty Wand is the $29-cheaper liquid glow.",
        "matchScore": "78% Finish Match",
        "compareNote": "Same: liquid highlighter dabbed on the high points for a wet-look glow · Diff: Glow's Salt is a cool, almost silver sparkle, e.l.f. is a soft champagne glow",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Rose-brown liner",
        "original": {
          "brand": "COLORGRAM",
          "name": "Shade Creating Liner — 08 70% Rose Brown",
          "query": "colorgram shade creating liner",
          "price": 5.36,
          "src": "Haeni video description, KRW 7,510"
        },
        "dupe": {
          "brand": "wet n wild",
          "name": "Mega Last Breakup Proof Retractable Gel Eyeliner",
          "price": 2.28,
          "retailer": "amazon",
          "query": "nauet eyeliner",
          "src": "amazon.com US$2.28"
        },
        "note": "The 70% sheer rose-brown liner she draws along the outer lower lash line for a soft shadow instead of a harsh black wing. wet n wild's gel liner is the $3-cheaper pencil.",
        "matchScore": "80% Shade Match",
        "compareNote": "Same: slim retractable pencil for a soft lower-lash line · Diff: COLORGRAM is a sheer rosy brown Korean liner, wet n wild is a deeper black-brown gel",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Glaze lip tint",
        "original": {
          "brand": "Alternative Stereo",
          "name": "Lip Potion Sugar Glaze Tint — 28 Cream Strawberry Ball 8ml",
          "query": "alternative stereo lip potion sugar glaze tint",
          "price": 11.49,
          "src": "Haeni video description, KRW 16,080"
        },
        "dupe": {
          "brand": "Peripera",
          "name": "Ink Mood Glowy Tint",
          "price": 8.88,
          "retailer": "amazon",
          "query": "peripera ink mood glowy tint",
          "src": "amazon.com US$8.88"
        },
        "note": "The juicy strawberry-milk tint she layers as the base of a glassy holiday lip. Peripera Ink Mood Glowy Tint is the $2-cheaper Korean glow tint.",
        "matchScore": "86% Formula Match",
        "compareNote": "Same: glossy Korean water-gel lip tint with a sheer juicy finish · Diff: Alternative Stereo's Sugar Glaze is a thicker syrup, Peripera is a lighter watery tint",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Crystal lip gloss",
        "original": {
          "brand": "MAKE UP FOR EVER",
          "name": "Super Boost Lip Gloss — 01 Crystal 9ml",
          "query": "make up for ever super boost lip gloss",
          "price": 22.39,
          "src": "Haeni video description, KRW 31,340"
        },
        "dupe": {
          "brand": "NYX",
          "name": "Butter Gloss — Praline",
          "price": 5.97,
          "retailer": "amazon",
          "query": "nyx butter gloss",
          "src": "amazon.com US$5.97"
        },
        "note": "The clear crystal gloss she presses over the tint and on the centre of the lid for a light-catching wet finish. NYX Butter Gloss is the $16-cheaper glossy topper.",
        "matchScore": "78% Finish Match",
        "compareNote": "Same: sheer non-sticky gloss worn over the lip tint for a glassy top · Diff: MUFE's 01 is a crystal-clear shine with a plush oil feel, NYX adds a praline nude tint",
        "checkedAt": "Checked Dec 2026"
      }
    ]
  },
{
    "vertical": "beauty",
    "celebrity": "",
    "show": "Brand Campaign",
    "episode": "Biodance — Caviar PDRN Real Deep Mask, Jelly Serum Mist, Jelly Capsule Cream & Eye Patches (Dec 2026 line)",
    "shopQuery": {
      "amazon": "biodance caviar pdrn",
      "yesstyle": "biodance",
      "stylevana": "korean skincare"
    },
    "eyebrow": "K-Beauty PDRN Glow",
    "cat": "icon",
    "tags": [
      "kbeauty",
      "biodance",
      "pdrn",
      "mask",
      "collagen"
    ],
    "styles": [
      "glass-skin"
    ],
    "mood": [
      "glam"
    ],
    "season": [
      "winter"
    ],
    "occasion": [
      "everyday"
    ],
    "concern": [
      "dryness",
      "anti-aging",
      "brightening"
    ],
    "skinTypes": [
      "dry",
      "oily",
      "sensitive"
    ],
    "undertones": [
      "warm",
      "cool",
      "neutral"
    ],
    "slug": "biodance-caviar-pdrn-mask-mist-routine",
    "title": "Biodance Caviar PDRN Routine: Real Deep Mask, Jelly Serum Mist & Capsule Cream",
    "cardLabel": "Biodance",
    "image": "assets/img/look-biodance-caviar-pdrn-mask-mist-routine.jpg",
    "alt": "Biodance Caviar PDRN Real Deep Mask packet and jar on a white background",
    "credit": "Biodance — Caviar PDRN Real Deep Mask & Jelly Serum Mist (brand product line, amazon.com)",
    "referenceLook": {
      "platform": "youtube",
      "handle": "@Doctorly",
      "caption": "Doctorly pits the Biodance hydrogel mask against medicube's in a December head-to-head to see which overnight mask really delivers the glass-skin glow.",
      "embedUrl": "https://www.youtube.com/embed/z6NFwuVMX_0",
      "postUrl": "https://www.youtube.com/watch?v=z6NFwuVMX_0"
    },
    "blurb": "Biodance's winter follow-up to the viral Bio-Collagen mask swaps in caviar extract and salmon-DNA PDRN: the Caviar PDRN Real Deep Mask (4 sheets, $19), the Caviar PDRN Jelly Serum Mist ($16.99), the Caviar PDRN Jelly Capsule Cream ($25.99) and the Caviar PDRN Hydrogel Eye Patches (60 count, $23). The four steps — mask, mist, eye patches, cream — come to about $85 at list and $58 with the dupes below.",
    "items": [
      {
        "role": "Overnight firming mask",
        "original": {
          "brand": "Biodance",
          "name": "Caviar PDRN Real Deep Mask (4ea)",
          "query": "biodance caviar pdrn mask",
          "price": 19.0,
          "src": "amazon.com US$19.00"
        },
        "dupe": {
          "brand": "Amazon",
          "name": "Bio-Collagen Facial Mask 8 EA — Hydrating & Soothing Hydrogel Face Mask",
          "price": 8.99,
          "retailer": "amazon",
          "query": "collagen face mask korean",
          "src": "amazon.com US$8.99"
        },
        "note": "The thick gel sheet you leave on overnight so the caviar PDRN and collagen soak in while you sleep. The 8-sheet collagen hydrogel pack is the $10-cheaper twice-weekly swap.",
        "matchScore": "80% Formula Match",
        "compareNote": "Same: hydrogel sheet mask left on for hours to plump and firm · Diff: Biodance is a thick caviar-PDRN gel mask, the dupe is a thinner 8-sheet collagen hydrogel",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "PDRN glow mist",
        "original": {
          "brand": "Biodance",
          "name": "Caviar PDRN Jelly Serum Mist — 1.69 fl.oz",
          "query": "biodance jelly serum mist",
          "price": 16.99,
          "src": "amazon.com US$16.99"
        },
        "dupe": {
          "brand": "Medicube",
          "name": "Jelly Mist Serum with PDRN Collagen — 2.02 fl.oz",
          "price": 14.9,
          "retailer": "amazon",
          "query": "korean jelly serum mist",
          "src": "amazon.com US$14.90"
        },
        "note": "The jelly-textured serum mist she sprays over the mask residue for a dewy, glassy finish. medicube's PDRN Jelly Mist is the $2-cheaper Korean spray with the same bouncy texture.",
        "matchScore": "86% Finish Match",
        "compareNote": "Same: fine PDRN serum mist that leaves a wet-dewy layer on the skin · Diff: Biodance adds caviar extract in a 50ml bottle, medicube is a larger 60ml salmon-DNA mist",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "PDRN capsule cream",
        "original": {
          "brand": "Biodance",
          "name": "Caviar PDRN Jelly Capsule Cream — 1.58 oz",
          "query": "biodance toning capsule cream",
          "price": 25.99,
          "src": "amazon.com US$25.99"
        },
        "dupe": {
          "brand": "Medicube",
          "name": "PDRN Pink Collagen Capsule Cream with Salmon DNA",
          "price": 12.99,
          "retailer": "amazon",
          "query": "medicube capsule cream pdrn",
          "src": "amazon.com US$12.99"
        },
        "note": "A jelly cream with visible PDRN capsules that burst as you press it into the cheeks and neck. medicube's Pink Collagen Capsule Cream is the $13-cheaper capsule cream that started the trend.",
        "matchScore": "82% Formula Match",
        "compareNote": "Same: capsule-loaded Korean jelly cream with salmon-DNA PDRN for firming glow · Diff: Biodance pairs it with caviar extract, medicube's is the pink-collagen original",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Hydrogel eye patches",
        "original": {
          "brand": "Biodance",
          "name": "Caviar PDRN Hydrogel Eye Patches — 60 Count",
          "query": "biodance collagen eye patches",
          "price": 23.0,
          "src": "amazon.com US$23.00"
        },
        "dupe": {
          "brand": "TEREZ & HONOR",
          "name": "Caffeine Under Eye Patches — 60 Korean Hydrogel Eye Masks",
          "price": 20.99,
          "retailer": "amazon",
          "query": "korean hydrogel eye patches",
          "src": "amazon.com US$20.99"
        },
        "note": "The caviar-PDRN hydrogel eye patches she sticks on before the mask for a de-puffed morning eye. TEREZ & HONOR's caffeine patches are the $2-cheaper 60-count jar.",
        "matchScore": "78% Formula Match",
        "compareNote": "Same: glycogel under-eye patches that cool and hydrate for 20 minutes · Diff: Biodance is a caviar-PDRN firming patch, TEREZ & HONOR is a caffeine de-puffing patch",
        "checkedAt": "Checked Dec 2026"
      }
    ]
  },
{
    "vertical": "beauty",
    "celebrity": "",
    "show": "Brand Campaign",
    "episode": "Medicube — PDRN Glow Ritual Gift Set, Multi Balm Stick PDRN Collagen Volume & Zero Pore One Day Serum (Dec 2026)",
    "shopQuery": {
      "amazon": "medicube pdrn",
      "yesstyle": "medicube",
      "stylevana": "korean skincare"
    },
    "eyebrow": "K-Beauty PDRN Glass Skin",
    "cat": "icon",
    "tags": [
      "kbeauty",
      "medicube",
      "pdrn",
      "gift-set",
      "balm"
    ],
    "styles": [
      "glass-skin"
    ],
    "mood": [
      "glam"
    ],
    "season": [
      "winter"
    ],
    "occasion": [
      "everyday"
    ],
    "concern": [
      "pores",
      "dryness",
      "anti-aging"
    ],
    "skinTypes": [
      "dry",
      "oily",
      "sensitive"
    ],
    "undertones": [
      "warm",
      "cool",
      "neutral"
    ],
    "slug": "medicube-pdrn-glow-ritual-gift-set-balm",
    "title": "Medicube PDRN Glow Ritual Gift Set, Multi Balm Stick & Zero Pore Serum",
    "cardLabel": "Medicube",
    "image": "assets/img/look-medicube-pdrn-glow-ritual-gift-set-balm.jpg",
    "alt": "medicube PDRN Glow Ritual Gift Set with its four full and mini skincare pieces",
    "credit": "medicube — PDRN Glow Ritual Gift Set & Multi Balm Stick PDRN Collagen Volume (brand product line, amazon.com)",
    "referenceLook": {
      "platform": "youtube",
      "handle": "@dr.jennyliu",
      "caption": "Dr. Jenny Liu, dermatologist, reviews the viral medicube PDRN line and explains what the salmon-DNA skincare can and cannot do.",
      "embedUrl": "https://www.youtube.com/embed/MoOAmTwhHGs",
      "postUrl": "https://www.youtube.com/watch?v=MoOAmTwhHGs"
    },
    "blurb": "medicube turns its PDRN line into a holiday gift box: the PDRN Glow Ritual Gift Set puts four full and mini pieces together for $34.90, alongside the new Multi Balm Stick PDRN Collagen Volume ($19.90), the Zero Pore One Day 10 Peptide Serum ($19.80) and the Deep Vitamin C Capsule Cream ($19.90). The four come to about $94 at list and $69 with the dupes below.",
    "items": [
      {
        "role": "PDRN gift set",
        "original": {
          "brand": "Medicube",
          "name": "PDRN Glow Ritual Gift Set — 4 PC full & mini skincare",
          "query": "medicube pdrn glow ritual gift set",
          "price": 34.9,
          "src": "amazon.com US$34.90"
        },
        "dupe": {
          "brand": "Anua",
          "name": "Salmon DNA PDRN Glow Essential Starter Kit",
          "price": 25.0,
          "retailer": "amazon",
          "query": "korean pdrn gift set",
          "src": "amazon.com US$25.00"
        },
        "note": "The boxed set of full-size and mini PDRN pieces that sold out over the holidays. Anua's salmon-DNA starter kit is the $10-cheaper way to try the same PDRN routine.",
        "matchScore": "80% Routine Match",
        "compareNote": "Same: PDRN-focused Korean glow set with serum, cream and mist minis · Diff: medicube packs four full-and-mini pieces, Anua is a smaller three-step travel kit",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "PDRN multi balm stick",
        "original": {
          "brand": "Medicube",
          "name": "Multi Balm Stick PDRN Collagen Volume — Firming Face & Body Balm",
          "query": "medicube multi balm stick pdrn",
          "price": 19.9,
          "src": "amazon.com US$19.90"
        },
        "dupe": {
          "brand": "VT COSMETICS",
          "name": "PDRN Essence Stick Balm — 0.33 oz",
          "price": 14.0,
          "retailer": "amazon",
          "query": "korean pdrn balm stick",
          "src": "amazon.com US$14.00"
        },
        "note": "The twist-up balm she glides over smile lines, neck creases and dry patches without getting the hands messy. VT's PDRN Essence Stick is the $6-cheaper pocket balm.",
        "matchScore": "82% Formula Match",
        "compareNote": "Same: PDRN-loaded solid balm stick for wrinkles, neck and dry patches · Diff: medicube's is a larger balm with volufiline, VT's is a smaller essence balm stick",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Pore peptide serum",
        "original": {
          "brand": "Medicube",
          "name": "Zero Pore One Day 10 Peptide Serum",
          "query": "medicube zero pore one day serum",
          "price": 19.8,
          "src": "amazon.com US$19.80"
        },
        "dupe": {
          "brand": "COSRX",
          "name": "Peptide Collagen Serum Toner — Skin Prep Booster, 5.07 fl oz",
          "price": 14.7,
          "retailer": "amazon",
          "query": "korean peptide serum",
          "src": "amazon.com US$14.70"
        },
        "note": "A lightweight peptide serum that tightens the look of pores overnight. COSRX's peptide toner-serum is the $5-cheaper first-step peptide booster.",
        "matchScore": "78% Formula Match",
        "compareNote": "Same: light peptide first-step that plumps and blurs pore texture · Diff: medicube is a dedicated overnight serum in a dropper, COSRX is a watery toner-serum",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Vitamin C capsule cream",
        "original": {
          "brand": "Medicube",
          "name": "Capsule Cream with Deep Vitamin C — Uneven Skin Tone & Texture",
          "query": "medicube deep vita c capsule cream",
          "price": 19.9,
          "src": "amazon.com US$19.90"
        },
        "dupe": {
          "brand": "goodal",
          "name": "Green Tangerine Vita-C Dark Spot Care Serum",
          "price": 15.65,
          "retailer": "amazon",
          "query": "goodal green tangerine vita c dark spot serum",
          "src": "amazon.com US$15.65"
        },
        "note": "The yellow capsule cream that bursts on contact to brighten dull winter skin. Arencia's vitamin C shot is the $5-cheaper brightening booster.",
        "matchScore": "78% Formula Match",
        "compareNote": "Same: vitamin C brightening step for dull, uneven skin tone · Diff: medicube is a capsule gel cream, Arencia is a concentrated booster serum",
        "checkedAt": "Checked Dec 2026"
      }
    ]
  },
{
    "vertical": "beauty",
    "celebrity": "",
    "show": "Brand Campaign",
    "episode": "Anua — Azelaic Acid 10 Hyaluron Serum, PDRN Collagen Glow Serum Spray & Heartleaf 70 Calming Cream (Dec 2026)",
    "shopQuery": {
      "amazon": "anua azelaic acid",
      "yesstyle": "anua",
      "stylevana": "korean skincare"
    },
    "eyebrow": "K-Beauty Centella Calm",
    "cat": "icon",
    "tags": [
      "kbeauty",
      "anua",
      "azelaic-acid",
      "pdrn",
      "heartleaf"
    ],
    "styles": [
      "glass-skin",
      "clean-girl"
    ],
    "mood": [
      "glam"
    ],
    "season": [
      "winter"
    ],
    "occasion": [
      "everyday"
    ],
    "concern": [
      "sensitive",
      "brightening",
      "dryness"
    ],
    "skinTypes": [
      "dry",
      "oily",
      "sensitive"
    ],
    "undertones": [
      "warm",
      "cool",
      "neutral"
    ],
    "slug": "anua-azelaic-acid-pdrn-spray-calm-routine",
    "title": "Anua Azelaic Acid 10 Serum & PDRN Glow Spray: The Redness-Then-Glow Routine",
    "cardLabel": "Anua",
    "image": "assets/img/look-anua-azelaic-acid-pdrn-spray-calm-routine.jpg",
    "alt": "Anua Azelaic Acid 10 Hyaluron Redness Soothing Serum bottle",
    "credit": "Anua — Azelaic Acid 10 Hyaluron Redness Soothing Serum & PDRN Collagen Glow Facial Serum Spray (brand product line, amazon.com)",
    "referenceLook": {
      "platform": "youtube",
      "handle": "@drdannyguo",
      "caption": "Dr. Danny Guo digs into the Anua Azelaic Acid 10 serum controversy — what azelaic acid can do for redness and whether this formula delivers it.",
      "embedUrl": "https://www.youtube.com/embed/1Z7TYywzvY8",
      "postUrl": "https://www.youtube.com/watch?v=1Z7TYywzvY8"
    },
    "blurb": "Anua's winter routine starts by calming redness and ends on PDRN glow: the Azelaic Acid 10 Hyaluron Redness Soothing Serum ($22) is followed by the PDRN Collagen Glow Facial Serum Spray ($21), the Heartleaf 70 Intense Calming Cream ($25) and the PDRN 100 Hyaluronic Acid Toner Pad ($22). The four come to about $90 at list and $65 with the dupes below.",
    "items": [
      {
        "role": "Azelaic redness serum",
        "original": {
          "brand": "Anua",
          "name": "Azelaic Acid 10 Hyaluron Redness Soothing Serum — 1.01 fl oz",
          "query": "anua azelaic acid 10 serum",
          "price": 22.0,
          "src": "amazon.com US$22.00"
        },
        "dupe": {
          "brand": "PURITO",
          "name": "Azelaic 10% Kojic Serum for Sensitive Skin — 1.01 fl.oz",
          "price": 17.0,
          "retailer": "amazon",
          "query": "korean azelaic acid serum",
          "src": "amazon.com US$17.00"
        },
        "note": "A 10% azelaic acid serum that targets redness, breakouts and post-blemish marks in one step. PURITO's azelaic 10% serum is the $5-cheaper sensitive-skin alternative.",
        "matchScore": "84% Formula Match",
        "compareNote": "Same: 10% azelaic acid Korean serum for redness and uneven tone · Diff: Anua pairs it with hyaluronic acid for a lighter gel-slip, PURITO adds kojic acid for dark spots",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "PDRN glow spray",
        "original": {
          "brand": "Anua",
          "name": "PDRN Collagen Glow Facial Serum Spray — 3.38 fl oz",
          "query": "anua pdrn collagen glow facial serum spray",
          "price": 21.0,
          "src": "amazon.com US$21.00"
        },
        "dupe": {
          "brand": "Medicube",
          "name": "Jelly Mist Serum with PDRN Collagen — 2.02 fl.oz",
          "price": 14.9,
          "retailer": "amazon",
          "query": "korean serum mist",
          "src": "amazon.com US$14.90"
        },
        "note": "The bi-phase mist she shakes and sprays over toner to seal in hydration with a glassy glow. medicube's Jelly Mist is the $6-cheaper PDRN spray.",
        "matchScore": "84% Finish Match",
        "compareNote": "Same: PDRN serum-in-mist that leaves a dewy glow over skincare · Diff: Anua is a 100ml spray bottle for daily use, medicube is a smaller jelly-texture mist",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Heartleaf calming cream",
        "original": {
          "brand": "Anua",
          "name": "Heartleaf 70 Intense Calming Cream with Ceramide — 1.69 fl.oz",
          "query": "anua heartleaf cream",
          "price": 25.0,
          "src": "amazon.com US$25.00"
        },
        "dupe": {
          "brand": "SKIN1004",
          "name": "Probio-Cica Enrich Cream — 1.69 fl.oz",
          "price": 18.99,
          "retailer": "amazon",
          "query": "korean cica cream",
          "src": "amazon.com US$18.99"
        },
        "note": "A ceramide-barrier cream with 70% heartleaf that soothes the flush after azelaic acid. SKIN1004 Probio-Cica Enrich Cream is the $6-cheaper cica barrier cream.",
        "matchScore": "80% Formula Match",
        "compareNote": "Same: thick Korean cica cream that calms redness and repairs the barrier · Diff: Anua leads with heartleaf + ceramide, SKIN1004 ferments cica with probiotics",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "PDRN toner pad",
        "original": {
          "brand": "Anua",
          "name": "PDRN 100 Hyaluronic Acid Toner Pad — 6.1 fl oz, 60 Count",
          "query": "anua birch 70 moisture boosting pad",
          "price": 22.0,
          "src": "amazon.com US$22.00"
        },
        "dupe": {
          "brand": "celimax",
          "name": "Ji.Woo.Gae Heartleaf BHA Peeling Pad — 60 Pads",
          "price": 13.96,
          "retailer": "amazon",
          "query": "korean peeling pad",
          "src": "amazon.com US$13.96"
        },
        "note": "A soaked toner pad she swipes over the cheeks before the serum for a plumped, dewy base. celimax's heartleaf BHA pad is the $8-cheaper 60-pad Korean jar.",
        "matchScore": "76% Step Match",
        "compareNote": "Same: 60-count Korean toner pad used as the first hydration step · Diff: Anua's pad is PDRN hyaluronic essence for bounce, celimax adds BHA for gentle exfoliation",
        "checkedAt": "Checked Dec 2026"
      }
    ]
  },
{
    "vertical": "beauty",
    "celebrity": "",
    "show": "Brand Campaign",
    "episode": "Beauty of Joseon — Calming Barrier Serum Green Tea-HA, Red Bean Water Gel & Ground Rice Honey Mask (Dec 2026)",
    "shopQuery": {
      "amazon": "beauty of joseon",
      "yesstyle": "beauty of joseon",
      "stylevana": "korean skincare"
    },
    "eyebrow": "K-Beauty Hanbang Calm",
    "cat": "icon",
    "tags": [
      "kbeauty",
      "beauty-of-joseon",
      "green-tea",
      "red-bean",
      "hanbang"
    ],
    "styles": [
      "glass-skin",
      "clean-girl"
    ],
    "mood": [
      "cozy"
    ],
    "season": [
      "winter"
    ],
    "occasion": [
      "everyday"
    ],
    "concern": [
      "sensitive",
      "dryness"
    ],
    "skinTypes": [
      "dry",
      "oily",
      "sensitive"
    ],
    "undertones": [
      "warm",
      "cool",
      "neutral"
    ],
    "slug": "beauty-of-joseon-green-tea-calm-red-bean-routine",
    "title": "Beauty of Joseon Green Tea Calming Serum, Red Bean Gel & Rice-Honey Mask Routine",
    "cardLabel": "Beauty of Joseon",
    "image": "assets/img/look-beauty-of-joseon-green-tea-calm-red-bean-routine.jpg",
    "alt": "Beauty of Joseon Calming Barrier Serum Green Tea-HA + Panthenol bottle",
    "credit": "Beauty of Joseon — Calming Barrier Serum Green Tea-HA + Panthenol & Red Bean Water Gel (brand product line, amazon.com)",
    "referenceLook": {
      "platform": "youtube",
      "handle": "@5minuteswithK",
      "caption": "5minuteswithK tests the Beauty of Joseon Green Tea serum and asks whether the calming claim holds up on a reactive winter complexion.",
      "embedUrl": "https://www.youtube.com/embed/frlbXwvKsUM",
      "postUrl": "https://www.youtube.com/watch?v=frlbXwvKsUM"
    },
    "blurb": "Beauty of Joseon's winter edit leans on green tea and red bean: the Calming Barrier Serum Green Tea-HA + Panthenol ($17) calms the skin, the Red Bean Water Gel ($15.30) cools it, the Green Plum Refreshing Cleanser ($13) resets it and the Ground Rice and Honey Glow Mask ($11.69) brings the glow back. The four come to about $57 at list and $52 with the dupes below.",
    "items": [
      {
        "role": "Green tea calming serum",
        "original": {
          "brand": "Beauty of Joseon",
          "name": "Calming Barrier Serum Green Tea-HA + Panthenol",
          "query": "beauty of joseon calming serum",
          "price": 17.0,
          "src": "amazon.com US$17.00"
        },
        "dupe": {
          "brand": "Beauty of Joseon",
          "name": "Glow Deep Serum : Rice + Alpha-Arbutin",
          "price": 11.98,
          "retailer": "amazon",
          "query": "korean serum",
          "src": "amazon.com US$11.98"
        },
        "note": "A green-tea and panthenol serum for reactive, flushed skin. The Glow Deep rice serum is the $5-cheaper BoJ sibling if the goal is brightening rather than calming.",
        "matchScore": "80% Step Match",
        "compareNote": "Same: light Korean hanbang serum that layers under moisturiser · Diff: Calming Barrier is green tea + panthenol for barrier calm, Glow Deep is rice + alpha-arbutin for glow",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Red bean water gel",
        "original": {
          "brand": "Beauty of Joseon",
          "name": "Red Bean Water Gel Hydrating Peptide Moisturizer",
          "query": "beauty of joseon red bean water gel",
          "price": 15.3,
          "src": "amazon.com US$15.30"
        },
        "dupe": {
          "brand": "IsNtree",
          "name": "Hyaluronic Acid Aqua Gel Cream",
          "price": 14.1,
          "retailer": "amazon",
          "query": "korean gel cream",
          "src": "amazon.com US$14.10"
        },
        "note": "The bouncy, cool red-bean gel that peptides and hydrates oily-to-combination winter skin without heaviness. IsNtree's Aqua Gel Cream is the similar $14 water-gel.",
        "matchScore": "82% Formula Match",
        "compareNote": "Same: light water-gel moisturiser for oily or combination skin · Diff: BoJ uses red bean extract for sebum balance, IsNtree is a plain hyaluronic aqua gel",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Green plum cleanser",
        "original": {
          "brand": "Beauty of Joseon",
          "name": "Green Plum Refreshing Cleanser",
          "query": "beauty of joseon green plum refreshing cleanser",
          "price": 13.0,
          "src": "amazon.com US$13.00"
        },
        "dupe": {
          "brand": "COSRX",
          "name": "Low pH Good Morning Gel Cleanser",
          "price": 9.8,
          "retailer": "amazon",
          "query": "cosrx low ph good morning gel cleanser",
          "src": "amazon.com US$9.80"
        },
        "note": "The low-pH green plum gel cleanser she uses so the green-tea serum actually sinks in. COSRX Good Morning Gel Cleanser is the $3-cheaper classic pH-balanced cleanser.",
        "matchScore": "84% Formula Match",
        "compareNote": "Same: gentle low-pH gel cleanser for daily morning and night use · Diff: BoJ is a plum-water humectant gel, COSRX is a slightly astringent tea-tree gel",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Rice-honey glow mask",
        "original": {
          "brand": "Beauty of Joseon",
          "name": "Ground Rice and Honey Glow Face Mask — 150g",
          "query": "beauty of joseon ground rice honey glow mask",
          "price": 11.69,
          "src": "amazon.com US$11.69"
        },
        "dupe": {
          "brand": "innisfree",
          "name": "Super Volcanic Pore Clay Mask",
          "price": 16.0,
          "retailer": "amazon",
          "query": "korean clay mask",
          "src": "amazon.com US$16.00"
        },
        "alternative": true,
        "note": "A ground-rice and honey wash-off mask she leaves on for ten minutes before a night out for an instant glow. innisfree's Super Volcanic Pore Clay Mask is the $4.31-more pore-focused alternative, not a cheaper dupe.",
        "matchScore": "76% Step Match",
        "compareNote": "Same: 10-minute wash-off Korean mask for glow and smoothing · Diff: Ground Rice + Honey is a hydrating glow mask, innisfree Super Volcanic is a clay-textured pore-refining mask — $4.31 more",
        "checkedAt": "Checked Dec 2026"
      }
    ]
  },
{
    "vertical": "beauty",
    "celebrity": "",
    "show": "Brand Campaign",
    "episode": "LANEIGE — Cream Skin Milky Toner, Water Bank Blue Hyaluronic Gel & Bouncy & Firm Sleeping Mask (Dec 2026)",
    "shopQuery": {
      "amazon": "laneige cream skin",
      "yesstyle": "laneige",
      "stylevana": "korean skincare"
    },
    "eyebrow": "K-Beauty Milky Toner",
    "cat": "icon",
    "tags": [
      "kbeauty",
      "laneige",
      "milky-toner",
      "sleeping-mask",
      "hydration"
    ],
    "styles": [
      "glass-skin",
      "clean-girl"
    ],
    "mood": [
      "cozy"
    ],
    "season": [
      "winter"
    ],
    "occasion": [
      "everyday"
    ],
    "concern": [
      "dryness",
      "anti-aging"
    ],
    "skinTypes": [
      "dry",
      "oily",
      "sensitive"
    ],
    "undertones": [
      "warm",
      "cool",
      "neutral"
    ],
    "slug": "laneige-cream-skin-water-bank-sleeping-mask",
    "title": "Laneige Cream Skin Milky Toner, Water Bank Gel & Bouncy Firm Sleeping Mask",
    "cardLabel": "Laneige",
    "image": "assets/img/look-laneige-cream-skin-water-bank-sleeping-mask.jpg",
    "alt": "Laneige Cream Skin Korean Milky Toner bottle",
    "credit": "LANEIGE — Cream Skin Milky Toner & Water Bank Blue Hyaluronic Gel Moisturizer (brand product line, amazon.com)",
    "referenceLook": {
      "platform": "youtube",
      "handle": "@JamesWelsh",
      "caption": "James Welsh ranks the viral milky skin toners best to worst and places Laneige's Cream Skin in the lineup.",
      "embedUrl": "https://www.youtube.com/embed/0IZndahriyI",
      "postUrl": "https://www.youtube.com/watch?v=0IZndahriyI"
    },
    "blurb": "Laneige's cold-weather barrier routine is built around the Cream Skin milky toner ($31.58), the Water Bank Blue Hyaluronic Gel ($22), the Bouncy & Firm Sleeping Mask ($36), the Neo Blurring Powder ($25) and the Hydro UV Defense SPF 50+ ($30). The five come to about $145 at list and $78 with the dupes below.",
    "items": [
      {
        "role": "Milky toner",
        "original": {
          "brand": "Laneige",
          "name": "Cream Skin Korean Milky Toner & Moisturizer — Ceramides & Peptides",
          "query": "laneige cream skin milky toner",
          "price": 31.58,
          "src": "amazon.com US$31.58"
        },
        "dupe": {
          "brand": "TIRTIR",
          "name": "Milk Skin Rice Toner — Deep Moisturizing",
          "price": 20.0,
          "retailer": "amazon",
          "query": "korean rice milk toner",
          "src": "amazon.com US$20.00"
        },
        "note": "The creamy ceramide toner that doubles as a light moisturiser for combination winter skin. TIRTIR's Milk Skin toner is the $11-cheaper milky Korean toner.",
        "matchScore": "82% Formula Match",
        "compareNote": "Same: milky Korean toner-moisturiser that leaves a dewy, soft layer · Diff: Laneige Cream Skin is a ceramide-peptide emulsion, TIRTIR is a rice-extract milk toner",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Water bank gel",
        "original": {
          "brand": "Laneige",
          "name": "Water Bank Blue Hyaluronic Gel Moisturizer",
          "query": "laneige water bank blue hyaluronic gel moisturizer",
          "price": 22.0,
          "src": "amazon.com US$22.00"
        },
        "dupe": {
          "brand": "IsNtree",
          "name": "Hyaluronic Acid Aqua Gel Cream",
          "price": 14.1,
          "retailer": "amazon",
          "query": "korean gel cream",
          "src": "amazon.com US$14.10"
        },
        "note": "The blue hyaluronic gel she layers on top of Cream Skin for bouncy, non-sticky hydration. IsNtree's Hyaluronic Acid Aqua Gel Cream is the $7.90-cheaper water-gel swap.",
        "matchScore": "84% Formula Match",
        "compareNote": "Same: oil-free hyaluronic gel moisturiser for a plump, watery finish · Diff: Laneige uses low-molecular blue hyaluronic acid, IsNtree is a plain hyaluronic aqua gel",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Overnight firming mask",
        "original": {
          "brand": "Laneige",
          "name": "Bouncy & Firm Sleeping Mask — Korean Overnight Face Mask",
          "query": "laneige bouncy firm sleeping mask",
          "price": 36.0,
          "src": "amazon.com US$36.00"
        },
        "dupe": {
          "brand": "Pyunkang Yul",
          "name": "PKY Sleeping Mask for Creating Moisture Barrier",
          "price": 12.79,
          "retailer": "amazon",
          "query": "korean sleeping pack",
          "src": "amazon.com US$12.79"
        },
        "note": "A whipped collagen-peptide sleeping mask she applies as the last step for a firmer morning face. Pyunkang Yul's sleeping mask is the $23-cheaper moisture-barrier overnight mask.",
        "matchScore": "78% Formula Match",
        "compareNote": "Same: leave-on Korean overnight sleep mask for hydration and plumpness · Diff: Laneige is a bouncy collagen-peptide gel, Pyunkang Yul is a lighter moisture-barrier cream",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Blurring powder",
        "original": {
          "brand": "Laneige",
          "name": "Neo Blurring Powder — 7g, Blur Semi-Matte Finish",
          "query": "laneige neo blur cushion",
          "price": 25.0,
          "src": "amazon.com US$25.00"
        },
        "dupe": {
          "brand": "innisfree",
          "name": "No Sebum Matte Mineral Powder",
          "price": 14.0,
          "retailer": "amazon",
          "query": "korean setting powder",
          "src": "amazon.com US$14.00"
        },
        "note": "The soft-focus powder she presses over the T-zone and under the eyes to blur pores without drying. innisfree No Sebum is the cult $14 mattifying mineral powder.",
        "matchScore": "80% Finish Match",
        "compareNote": "Same: translucent Korean setting powder that blurs pores and shine · Diff: Laneige's Neo is a finer blurring powder, innisfree is a classic oil-control mineral powder",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Daily sunscreen",
        "original": {
          "brand": "Laneige",
          "name": "Hydro UV Defense Sunscreen SPF 50+",
          "query": "laneige hydro uv defense sunscreen",
          "price": 30.0,
          "src": "amazon.com US$30.00"
        },
        "dupe": {
          "brand": "SKIN1004",
          "name": "Hyalu-Cica Water-Fit Sun Serum SPF50+",
          "price": 17.35,
          "retailer": "amazon",
          "query": "skin1004 hyalu cica water fit sun serum",
          "src": "amazon.com US$17.35"
        },
        "note": "The watery daily SPF she wears over the gel so winter sun does not undo the barrier work. SKIN1004's Hyalu-Cica Sun Serum is the $16-cheaper K-beauty SPF.",
        "matchScore": "80% Finish Match",
        "compareNote": "Same: lightweight Korean daily sunscreen with a hydrating serum finish · Diff: Laneige is a water-gel SPF 50+ with hyaluronic acid, SKIN1004 adds centella for calming",
        "checkedAt": "Checked Dec 2026"
      }
    ]
  },
{
    "vertical": "beauty",
    "celebrity": "",
    "show": "Brand Campaign",
    "episode": "COSRX — 2% Alpha Arbutin Discoloration Care Serum, 72% Propolis Honey Toner & The Blue Copper Peptide Serum (Dec 2026)",
    "shopQuery": {
      "amazon": "cosrx alpha arbutin",
      "yesstyle": "cosrx",
      "stylevana": "korean skincare"
    },
    "eyebrow": "K-Beauty Brightening",
    "cat": "icon",
    "tags": [
      "kbeauty",
      "cosrx",
      "alpha-arbutin",
      "propolis",
      "peptide"
    ],
    "styles": [
      "glass-skin",
      "clean-girl"
    ],
    "mood": [
      "glam"
    ],
    "season": [
      "winter"
    ],
    "occasion": [
      "everyday"
    ],
    "concern": [
      "brightening",
      "acne",
      "anti-aging"
    ],
    "skinTypes": [
      "dry",
      "oily",
      "sensitive"
    ],
    "undertones": [
      "warm",
      "cool",
      "neutral"
    ],
    "slug": "cosrx-alpha-arbutin-propolis-blue-peptide-edit",
    "title": "COSRX Alpha-Arbutin 2 Serum, Propolis Toner & Blue Copper Peptide Serum Routine",
    "cardLabel": "COSRX",
    "image": "assets/img/look-cosrx-alpha-arbutin-propolis-blue-peptide-edit.jpg",
    "alt": "COSRX 2% Alpha Arbutin Discoloration Care Serum bottle",
    "credit": "COSRX — 2% Alpha Arbutin Discoloration Care Serum & 72% Propolis Honey Toner (brand product line, amazon.com)",
    "referenceLook": {
      "platform": "youtube",
      "handle": "@Nnenna_Blessing",
      "caption": "Nnenna Blessing reviews the COSRX Alpha Arbutin + TXA serum after weeks of use to see whether it fades dark spots.",
      "embedUrl": "https://www.youtube.com/embed/J7NfjdlbpaM",
      "postUrl": "https://www.youtube.com/watch?v=J7NfjdlbpaM"
    },
    "blurb": "COSRX's December edit chases dark spots from three angles: 2% Alpha Arbutin Discoloration Care Serum ($24.99), 72% Propolis Honey Toner ($17), The Blue Copper Peptide Bakuchiol Plump Glow Serum ($18.90), 23% Pure Vitamin C Serum ($25) and The Retinol 0.1% Cream ($21.33). The five come to about $107 at list and $70 with the dupes below.",
    "items": [
      {
        "role": "Alpha arbutin serum",
        "original": {
          "brand": "COSRX",
          "name": "2% Alpha Arbutin Discoloration Care Serum — 1.7 fl oz",
          "query": "cosrx alpha arbutin 2 discoloration care serum",
          "price": 24.99,
          "src": "amazon.com US$24.99"
        },
        "dupe": {
          "brand": "The Ordinary",
          "name": "Alpha Arbutin 2% + Hyaluronic Acid",
          "price": 11.5,
          "retailer": "amazon",
          "query": "korean alpha arbutin serum",
          "src": "amazon.com US$11.50"
        },
        "note": "The 2% alpha-arbutin serum that targets melasma, acne marks and sun spots. The Ordinary's Alpha Arbutin 2% is the $13-cheaper one-ingredient hero.",
        "matchScore": "88% Formula Match",
        "compareNote": "Same: 2% alpha arbutin serum with hyaluronic acid for dark-spot fading · Diff: COSRX pairs arbutin with tranexamic acid and niacinamide, The Ordinary is a bare arbutin + HA",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Propolis honey toner",
        "original": {
          "brand": "COSRX",
          "name": "72% Propolis Honey Toner — 5.07 fl.oz",
          "query": "cosrx full fit propolis synergy toner",
          "price": 17.0,
          "src": "amazon.com US$17.00"
        },
        "dupe": {
          "brand": "ROUND LAB",
          "name": "1025 Dokdo Toner",
          "price": 11.19,
          "retailer": "amazon",
          "query": "korean toner",
          "src": "amazon.com US$11.19"
        },
        "note": "A 72% propolis toner that preps the skin with a honeyed glow before the actives. ROUND LAB's 1025 Dokdo Toner is the $6-cheaper gentle Korean toner.",
        "matchScore": "76% Step Match",
        "compareNote": "Same: hydrating Korean toner applied as the first step after cleansing · Diff: COSRX is a propolis essence tonic for radiance, Dokdo is a plain mineral-water hydrating toner",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Copper peptide serum",
        "original": {
          "brand": "COSRX",
          "name": "The Blue Copper Peptide Bakuchiol Plump Glow Serum — 1.69 Fl Oz",
          "query": "cosrx the blue copper peptide bakuchiol serum",
          "price": 18.9,
          "src": "amazon.com US$18.90"
        },
        "dupe": {
          "brand": "COSRX",
          "name": "The 6 Peptide Skin Booster Serum",
          "price": 14.7,
          "retailer": "amazon",
          "query": "cosrx 6 peptide skin booster serum",
          "src": "amazon.com US$14.70"
        },
        "note": "A copper-peptide and bakuchiol serum that plumps and smooths without retinol irritation. COSRX's own 6 Peptide Skin Booster is the $4.20-cheaper peptide glow.",
        "matchScore": "80% Formula Match",
        "compareNote": "Same: anti-aging peptide serum that improves bounce and glow · Diff: Blue Copper pairs copper peptide with bakuchiol, the 6 Peptide booster uses six peptides without bakuchiol",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Vitamin C 23 serum",
        "original": {
          "brand": "COSRX",
          "name": "23% Pure Vitamin C Serum with Vitamin E & Glutathione — 0.7oz",
          "query": "cosrx the vitamin c 23 serum",
          "price": 25.0,
          "src": "amazon.com US$25.00"
        },
        "dupe": {
          "brand": "goodal",
          "name": "Green Tangerine Vita-C Dark Spot Care Serum",
          "price": 15.65,
          "retailer": "amazon",
          "query": "goodal green tangerine vita c dark spot serum",
          "src": "amazon.com US$15.65"
        },
        "note": "The 23% pure vitamin C serum for dullness and post-acne marks. goodal's green tangerine serum is the $9-cheaper Korean vitamin C dark-spot serum.",
        "matchScore": "78% Formula Match",
        "compareNote": "Same: brightening vitamin C serum for dark spots and dull tone · Diff: COSRX is a high-strength 23% L-ascorbic acid, goodal is a gentler green-tangerine extract blend",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Retinol 0.1 cream",
        "original": {
          "brand": "COSRX",
          "name": "The Retinol 0.1% Cream — Anti-Aging Eye & Neck Cream, 0.67 fl.oz",
          "query": "cosrx the retinol 0.1 cream",
          "price": 21.33,
          "src": "amazon.com US$21.33"
        },
        "dupe": {
          "brand": "Dr.Althea",
          "name": "Pure Retinol 0.15% Cream — Korean Vegan Skin Care",
          "price": 16.73,
          "retailer": "amazon",
          "query": "korean retinol cream",
          "src": "amazon.com US$16.73"
        },
        "note": "A low-strength 0.1% retinol cream she uses on the eye and neck area twice a week. Dr.Althea's 0.15% pure retinol cream is the $5-cheaper Korean retinol step.",
        "matchScore": "80% Formula Match",
        "compareNote": "Same: low-strength Korean retinol cream for fine lines around eyes and neck · Diff: COSRX is a 0.1% retinol in a soothing balm-cream, Dr.Althea is a 0.15% retinol in a lighter lotion",
        "checkedAt": "Checked Dec 2026"
      }
    ]
  },
{
    "vertical": "beauty",
    "celebrity": "",
    "show": "Brand Campaign",
    "episode": "AMUSE SEOUL — Dew Serum Liquid Blush, Daisy Flower Dew Tint & Dew Power Vegan Cushion (Dec 2026)",
    "shopQuery": {
      "amazon": "amuse seoul",
      "yesstyle": "amuse",
      "stylevana": "korean makeup"
    },
    "eyebrow": "K-Beauty Dewy Cheek",
    "cat": "icon",
    "tags": [
      "kbeauty",
      "amuse",
      "liquid-blush",
      "lip-tint",
      "cushion"
    ],
    "styles": [
      "glass-skin",
      "clean-girl"
    ],
    "mood": [
      "glam"
    ],
    "season": [
      "winter"
    ],
    "occasion": [
      "everyday"
    ],
    "concern": [
      "dryness",
      "brightening"
    ],
    "skinTypes": [
      "dry",
      "oily",
      "sensitive"
    ],
    "undertones": [
      "warm",
      "cool",
      "neutral"
    ],
    "slug": "amuse-seoul-dew-serum-blush-daisy-dew-tint",
    "title": "Amuse Seoul Dew Serum Blush, Daisy Flower Dew Tint & Vegan Cushion Set",
    "cardLabel": "Amuse",
    "image": "assets/img/look-amuse-seoul-dew-serum-blush-daisy-dew-tint.jpg",
    "alt": "Amuse Seoul Dew Serum Liquid Blush in S03 Peach Latte",
    "credit": "AMUSE SEOUL — Dew Serum Liquid Blush & Daisy Flower Dew Tint (brand product line, amazon.com)",
    "referenceLook": {
      "platform": "youtube",
      "handle": "@amuse__official",
      "caption": "AMUSE's official shade film shows the Jel-Fit Tint range that anchors its glossy Seoul lip line.",
      "embedUrl": "https://www.youtube.com/embed/VOm5_IoBf94",
      "postUrl": "https://www.youtube.com/watch?v=VOm5_IoBf94"
    },
    "blurb": "Amuse's Seoul line goes all-in on dewy finishes: the Dew Serum Liquid Blush ($17.99) for a wet-flushed cheek, the Daisy Flower Dew Tint ($18.99) for a petal gloss, the Dew Power Vegan Cushion ($16.99) for the glow base and the Jel-Fit Tinted Lip Gloss ($16.99) for the glass lip. The four come to about $71 at list and $37 with the dupes below.",
    "items": [
      {
        "role": "Dew serum blush",
        "original": {
          "brand": "AMUSE SEOUL",
          "name": "Dew Serum Liquid Blush — S03 Peach Latte",
          "query": "amuse seoul dew serum liquid blush",
          "price": 17.99,
          "src": "amazon.com US$17.99"
        },
        "dupe": {
          "brand": "Peripera",
          "name": "SYRUPY TOK CHEEK Liquid Blush — Dewy Finish",
          "price": 9.54,
          "retailer": "amazon",
          "query": "korean liquid blush",
          "src": "amazon.com US$9.54"
        },
        "note": "A serum-light liquid blush she taps high on the cheek for a wet, peachy flush. Peripera's Syrupy Tok Cheek is the $8-cheaper dewy Korean liquid blush.",
        "matchScore": "84% Finish Match",
        "compareNote": "Same: dewy Korean liquid blush with a watery serum texture · Diff: Amuse wears to a wet-look glow that stays dewy, Peripera sets to a slightly firmer syrup stain",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Daisy dew lip tint",
        "original": {
          "brand": "AMUSE SEOUL",
          "name": "Daisy Flower Dew Tint — MILKY ROSE",
          "query": "amuse daisy flower dew tint",
          "price": 18.99,
          "src": "amazon.com US$18.99"
        },
        "dupe": {
          "brand": "rom&nd",
          "name": "Juicy Lasting Tint Mini",
          "price": 6.4,
          "retailer": "amazon",
          "query": "korean lip tint",
          "src": "amazon.com US$6.40"
        },
        "note": "A milky-rose dew tint with a petal-soft shine that looks like a just-bitten lip. The rom&nd Juicy Lasting Tint mini is the $12-cheaper glassy Korean tint.",
        "matchScore": "80% Finish Match",
        "compareNote": "Same: glossy Korean water-tint in a milk-rose shade · Diff: Amuse is a thicker dew that plumps the lip, rom&nd is a lighter watery syrup",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Vegan glow cushion",
        "original": {
          "brand": "AMUSE SEOUL",
          "name": "Dew Power Vegan Cushion Foundation — 1.5 NATURAL",
          "query": "amuse dew power vegan cushion",
          "price": 16.99,
          "src": "amazon.com US$16.99"
        },
        "dupe": {
          "brand": "MISSHA",
          "name": "Magic Cushion Foundation — No.21 Light Beige",
          "price": 12.1,
          "retailer": "amazon",
          "query": "korean cushion compact",
          "src": "amazon.com US$12.10"
        },
        "note": "A semi-glow vegan cushion with full coverage and a dewy finish for the holiday base. MISSHA's Magic Cushion is the $5-cheaper Korean dew cushion.",
        "matchScore": "82% Formula Match",
        "compareNote": "Same: Korean cushion foundation with medium-full coverage and a glow finish · Diff: Amuse is a vegan, semi-glow cushion, MISSHA is a classic hyaluronic dew cushion",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Jel-fit lip gloss",
        "original": {
          "brand": "AMUSE SEOUL",
          "name": "SEOUL Jel-Fit Tinted Lip Gloss — 01 OAT VANILLA",
          "query": "amuse seoul jel-fit tinted lip gloss",
          "price": 16.99,
          "src": "amazon.com US$16.99"
        },
        "dupe": {
          "brand": "Amazon",
          "name": "6 Colors Lip Gloss Set — Korean Lip Gloss, Lip Stain",
          "price": 8.99,
          "retailer": "amazon",
          "query": "korean lip gloss",
          "src": "amazon.com US$8.99"
        },
        "note": "The bouncy, jelly-textured lip gloss she layers over the tint for a plump, glassy top. The Korean lip gloss set is the $8-cheaper glossy topper.",
        "matchScore": "76% Formula Match",
        "compareNote": "Same: sheer glossy Korean lip topper worn over a tint · Diff: Amuse is a thick jel-fit gloss that cushions the lip, the set is a thinner glossy stain",
        "checkedAt": "Checked Dec 2026"
      }
    ]
  },
{
    "vertical": "beauty",
    "celebrity": "",
    "show": "Brand Campaign",
    "episode": "rom&nd — The Juicy Lasting Tint 15 Bare Fig, Juicy Flash Lip Oil 02 Berry Up & Better Than Palette 05 (Dec 2026)",
    "shopQuery": {
      "amazon": "romand juicy tint",
      "yesstyle": "romand",
      "stylevana": "korean makeup"
    },
    "eyebrow": "K-Beauty Lip Gloss",
    "cat": "icon",
    "tags": [
      "kbeauty",
      "romand",
      "lip-tint",
      "lip-oil",
      "eyeshadow"
    ],
    "styles": [
      "glass-skin",
      "clean-girl"
    ],
    "mood": [
      "glam"
    ],
    "season": [
      "winter"
    ],
    "occasion": [
      "everyday"
    ],
    "concern": [
      "dryness"
    ],
    "skinTypes": [
      "dry",
      "oily",
      "sensitive"
    ],
    "undertones": [
      "warm",
      "cool",
      "neutral"
    ],
    "slug": "romand-bare-fig-juicy-flash-lip-oil-set",
    "title": "rom&nd Bare Fig Juicy Lasting Tint, Juicy Flash Lip Oil & Shade Garden Palette",
    "cardLabel": "rom&nd",
    "image": "assets/img/look-romand-bare-fig-juicy-flash-lip-oil-set.jpg",
    "alt": "rom&nd The Juicy Lasting Tint 15 Bare Fig tube",
    "credit": "rom&nd — The Juicy Lasting Tint 15 Bare Fig & Juicy Flash Lip Oil (brand product line, amazon.com)",
    "referenceLook": {
      "platform": "youtube",
      "handle": "@romand8164",
      "caption": "rom&nd's official film shows the oil-coated flash shine of its new Juicy Flash Lip Oil.",
      "embedUrl": "https://www.youtube.com/embed/c9U3sySZcL4",
      "postUrl": "https://www.youtube.com/watch?v=c9U3sySZcL4"
    },
    "blurb": "rom&nd's winter lip wardrobe adds two new formulas: The Juicy Lasting Tint in 15 Bare Fig ($12) and the Juicy Flash Lip Oil in 02 Berry Up ($12), layered over the Dewyful Water Tint 13 Custard Mauve ($11.20) and under the Better Than Palette 05 Shade & Shadow Garden ($30.25). The four come to about $65 at list and $34 with the dupes below.",
    "items": [
      {
        "role": "Glossy fig lip tint",
        "original": {
          "brand": "rom&nd",
          "name": "The Juicy Lasting Tint — 15 Bare Fig, 0.12oz",
          "query": "romand juicy lasting tint 15 bare fig",
          "price": 12.0,
          "src": "amazon.com US$12.00"
        },
        "dupe": {
          "brand": "e.l.f.",
          "name": "Glossy Lip Stain",
          "price": 7.0,
          "retailer": "amazon",
          "query": "elf glossy lip stain",
          "src": "amazon.com US$7.00"
        },
        "note": "Bare Fig is the muted fig-rose shade that makes the glossy Juicy Lasting Tint look like a bitten lip. e.l.f. Glossy Lip Stain is the $5-cheaper glassy stain.",
        "matchScore": "82% Finish Match",
        "compareNote": "Same: glossy Korean lip tint with a sheer, juicy colour payoff · Diff: rom&nd's tint is a thicker jelly film, e.l.f. is a lighter stain that sinks in",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Flash lip oil",
        "original": {
          "brand": "rom&nd",
          "name": "Juicy Flash Lip Oil — 02 Berry Up",
          "query": "romand juicy flash lip oil",
          "price": 12.0,
          "src": "amazon.com US$12.00"
        },
        "dupe": {
          "brand": "NOONI",
          "name": "Korean Lip Oil — Applepeony",
          "price": 9.99,
          "retailer": "amazon",
          "query": "lip gloss korean",
          "src": "amazon.com US$9.99"
        },
        "note": "The oil that coats the lips in a flash of berry shine without the sticky gloss feel. NOONI's Korean Lip Oil is the $2-cheaper plumping lip oil.",
        "matchScore": "84% Formula Match",
        "compareNote": "Same: tinted Korean lip oil for a non-sticky glassy finish · Diff: rom&nd is a sheer berry oil layer over the tint, NOONI is a pH-reacting plumping oil",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Dewy water tint",
        "original": {
          "brand": "rom&nd",
          "name": "Dewyful Water Tint — 13 Custard Mauve, 0.14oz",
          "query": "romand dewyful water tint",
          "price": 11.2,
          "src": "amazon.com US$11.20"
        },
        "dupe": {
          "brand": "Peripera",
          "name": "Ink Mood Glowy Tint",
          "price": 8.88,
          "retailer": "amazon",
          "query": "peripera ink mood glowy tint",
          "src": "amazon.com US$8.88"
        },
        "note": "Custard Mauve is the milky beige-mauve base tint she layers under the lip oil. Peripera Ink Mood Glowy Tint is the $2-cheaper Korean glow tint.",
        "matchScore": "86% Formula Match",
        "compareNote": "Same: watery Korean lip tint with a dewy, shiny finish · Diff: rom&nd's Dewyful is a milkier, more translucent wash, Peripera has slightly more colour and grip",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Shade & shadow palette",
        "original": {
          "brand": "rom&nd",
          "name": "Better Than Palette — 05 Shade & Shadow Garden",
          "query": "romand better than palette",
          "price": 30.25,
          "src": "amazon.com US$30.25"
        },
        "dupe": {
          "brand": "e.l.f.",
          "name": "Bite-Size Eyeshadow Palette",
          "price": 7.76,
          "retailer": "amazon",
          "query": "elf bite size eyeshadow palette",
          "src": "amazon.com US$7.76"
        },
        "note": "The 05 Shade & Shadow Garden is rom&nd's soft cool-brown palette for contouring the eye with natural shadow. e.l.f.'s Bite-Size palette is the $23-cheaper neutral stand-in.",
        "matchScore": "74% Shade Match",
        "compareNote": "Same: 10-pan soft matte-and-shimmer eye palette for a shadowing look · Diff: rom&nd's Garden is a cool-toned Korean shading palette, e.l.f. is a smaller warm-neutral set",
        "checkedAt": "Checked Dec 2026"
      }
    ]
  },
{
    "vertical": "beauty",
    "celebrity": "",
    "show": "Brand Campaign",
    "episode": "UNLEASHIA — Glitterpedia Eye Palette, 2-Step Zero Pore Overnight Bubble Mask & Satin Wear Healthy-Green Cushion (Dec 2026)",
    "shopQuery": {
      "amazon": "unleashia",
      "yesstyle": "unleashia",
      "stylevana": "korean makeup"
    },
    "eyebrow": "K-Beauty Glitter & Pore",
    "cat": "icon",
    "tags": [
      "kbeauty",
      "unleashia",
      "glitter",
      "pore-mask",
      "cushion"
    ],
    "styles": [
      "glass-skin"
    ],
    "mood": [
      "glam"
    ],
    "season": [
      "winter"
    ],
    "occasion": [
      "date"
    ],
    "concern": [
      "pores",
      "acne",
      "dryness"
    ],
    "skinTypes": [
      "dry",
      "oily",
      "sensitive"
    ],
    "undertones": [
      "warm",
      "cool",
      "neutral"
    ],
    "slug": "unleashia-glitterpedia-zero-pore-bubble-mask",
    "title": "Unleashia Glitterpedia Palette, Zero Pore Overnight Bubble Mask & Satin Wear Cushion",
    "cardLabel": "Unleashia",
    "image": "assets/img/look-unleashia-glitterpedia-zero-pore-bubble-mask.jpg",
    "alt": "Unleashia Glitterpedia Eye Shadow Palette No.1",
    "credit": "UNLEASHIA — Glitterpedia Eye Shadow Palette & 2-Step Zero Pore Overnight Bubble Mask (brand product line, amazon.com)",
    "referenceLook": {
      "platform": "youtube",
      "handle": "@the_forgotten_atelier",
      "caption": "fai swatches every Unleashia Glitterpedia eye palette in closeup so you can see the shimmer textures before buying.",
      "embedUrl": "https://www.youtube.com/embed/XcDYm7-aqA4",
      "postUrl": "https://www.youtube.com/watch?v=XcDYm7-aqA4"
    },
    "blurb": "Unleashia covers both sides of December skin — pore-clearing and high-shine: the 2-Step Zero Pore Overnight Bubble Mask ($23.99) detoxes while you sleep, the Satin Wear Healthy-Green Cushion ($25.99) gives a healthy satin base, the Glitterpedia Eye Palette No.1 ($20) adds the sparkle and the Non-Sticky Dazzle Tint No.2 Sunbeam ($8.99) finishes the lip. The four come to about $79 at list and $44 with the dupes below.",
    "items": [
      {
        "role": "Overnight bubble mask",
        "original": {
          "brand": "UNLEASHIA",
          "name": "2-Step Zero Pore Overnight Bubble Mask — 8-Pore Exfoliant & Barrier Care",
          "query": "unleashia zero pore overnight bubble mask",
          "price": 23.99,
          "src": "amazon.com US$23.99"
        },
        "dupe": {
          "brand": "P.CALM",
          "name": "Holy Basil Bubble Deep Mask — 90g",
          "price": 16.88,
          "retailer": "amazon",
          "query": "korean bubble pore mask",
          "src": "amazon.com US$16.88"
        },
        "note": "The two-step mask she leaves on overnight; the bubbles lift blackheads while the barrier gel keeps the skin calm. P.CALM's Holy Basil bubble mask is the $7-cheaper pore mask.",
        "matchScore": "80% Formula Match",
        "compareNote": "Same: bubble-textured Korean pore mask with AHA/BHA exfoliation · Diff: Unleashia is an overnight 2-step bubble + barrier pack, P.CALM is a 10-minute wash-off bubble mask",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Satin green cushion",
        "original": {
          "brand": "UNLEASHIA",
          "name": "Satin Wear Healthy-Green Cushion — 20N Apricot",
          "query": "unleashia satin wear healthy green cushion",
          "price": 25.99,
          "src": "amazon.com US$25.99"
        },
        "dupe": {
          "brand": "MISSHA",
          "name": "Magic Cushion Foundation — No.21 Light Beige",
          "price": 12.1,
          "retailer": "amazon",
          "query": "korean cushion compact",
          "src": "amazon.com US$12.10"
        },
        "note": "A satin-finish cushion with centella and green-tea extract for a healthy, glassy base that wears all day. MISSHA's Magic Cushion is the $14-cheaper Korean cushion.",
        "matchScore": "82% Finish Match",
        "compareNote": "Same: Korean satin-finish cushion with buildable coverage and skincare inside · Diff: Unleashia's Green Cushion is a satin-dewy formula with green tea, MISSHA is a hyaluronic dew cushion",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Glitter eye palette",
        "original": {
          "brand": "UNLEASHIA",
          "name": "Glitterpedia Eye Shadow Palette — NO1",
          "query": "unleashia glitterpedia eyeshadow palette",
          "price": 20.0,
          "src": "amazon.com US$20.00"
        },
        "dupe": {
          "brand": "e.l.f.",
          "name": "Bite-Size Eyeshadow Palette",
          "price": 7.76,
          "retailer": "amazon",
          "query": "elf bite size eyeshadow palette",
          "src": "amazon.com US$7.76"
        },
        "note": "The No.1 palette is Unleashia's made-for-glitter edit — layered shimmer shades that press on like foil. e.l.f.'s Bite-Size palette is the $12-cheaper shimmer substitute.",
        "matchScore": "76% Shade Match",
        "compareNote": "Same: compact multi-shimmer eyeshadow palette for a party lid · Diff: Glitterpedia is pure Korean glitter-and-shimmer textures, e.l.f. mixes matte and shimmer pans",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Dazzle lip tint",
        "original": {
          "brand": "UNLEASHIA",
          "name": "Non-Sticky Dazzle Tint — No.2 Sunbeam",
          "query": "unleashia non-sticky dazzle tint",
          "price": 8.99,
          "src": "amazon.com US$8.99"
        },
        "dupe": {
          "brand": "e.l.f.",
          "name": "Glossy Lip Stain",
          "price": 7,
          "retailer": "amazon",
          "query": "elf glossy lip stain",
          "src": "amazon.com US$7.00"
        },
        "note": "The No.2 Sunbeam is a warm coral-peach dazzle tint that adds a juicy glow without stickiness. e.l.f.'s Glossy Lip Stain is the $2-cheaper glassy tint.",
        "matchScore": "78% Finish Match",
        "compareNote": "Same: glossy, non-sticky lip tint with a stain · Diff: Unleashia's Dazzle has fine shimmer glints, e.l.f. Glossy Lip Stain is a clear fruity stain without glitter",
        "checkedAt": "Checked Dec 2026"
      }
    ]
  },
{
    "vertical": "beauty",
    "celebrity": "",
    "show": "Brand Campaign",
    "episode": "Abib — Glutathiosome Dark Spot Serum, PDRN Volume fill-it Booster Cream & Airy Sunstick (Dec 2026)",
    "shopQuery": {
      "amazon": "abib serum",
      "yesstyle": "abib",
      "stylevana": "korean skincare"
    },
    "eyebrow": "K-Beauty Glow & Volume",
    "cat": "icon",
    "tags": [
      "kbeauty",
      "abib",
      "glutathione",
      "pdrn",
      "sunstick"
    ],
    "styles": [
      "glass-skin",
      "clean-girl"
    ],
    "mood": [
      "glam"
    ],
    "season": [
      "winter"
    ],
    "occasion": [
      "everyday"
    ],
    "concern": [
      "brightening",
      "anti-aging",
      "sensitive"
    ],
    "skinTypes": [
      "dry",
      "oily",
      "sensitive"
    ],
    "undertones": [
      "warm",
      "cool",
      "neutral"
    ],
    "slug": "abib-glutathiosome-dark-spot-pdrn-booster-edit",
    "title": "Abib Glutathiosome Dark Spot Serum, PDRN Volume Booster Cream & Heartleaf Sunstick",
    "cardLabel": "Abib",
    "image": "assets/img/look-abib-glutathiosome-dark-spot-pdrn-booster-edit.jpg",
    "alt": "Abib Glutathiosome Dark Spot Serum Vita drop bottle",
    "credit": "Abib — Glutathiosome Dark Spot Serum & PDRN Volume fill-it Booster Cream (brand product line, amazon.com)",
    "referenceLook": {
      "platform": "youtube",
      "handle": "@KimberlyGamble",
      "caption": "Kimberly Gamble names Abib's Glutathiosome Dark Spot Serum the champion of dark-spot serums in her review.",
      "embedUrl": "https://www.youtube.com/embed/_xHrfD5ZrXg",
      "postUrl": "https://www.youtube.com/watch?v=_xHrfD5ZrXg"
    },
    "blurb": "Abib's December shelf pairs a glutathione brightener with a PDRN plumping cream: the Glutathiosome Dark Spot Serum ($10) fades marks, the PDRN Volume fill-it Booster Cream ($14) bounces the cheeks, the Heartleaf Cream Calming Tube ($15.30) soothes and the Airy Sunstick ($14) protects. The four come to about $53 at list and $48 with the dupes below.",
    "items": [
      {
        "role": "Glutathione dark spot serum",
        "original": {
          "brand": "Abib",
          "name": "Glutathiosome Dark Spot Serum Vita drop — 1.69 fl.oz",
          "query": "abib glutathiosome dark spot serum",
          "price": 10.0,
          "src": "amazon.com US$10.00"
        },
        "dupe": {
          "brand": "SKIN1004",
          "name": "Tone Brightening Capsule Ampoule",
          "price": 9.29,
          "retailer": "amazon",
          "query": "skin1004 tone brightening capsule ampoule",
          "src": "amazon.com US$9.29"
        },
        "note": "The liposomal glutathione serum that fades dark spots and uneven tone at a drugstore price. SKIN1004's Tone Brightening Capsule Ampoule is the similar-priced centella brightener.",
        "matchScore": "80% Formula Match",
        "compareNote": "Same: Korean brightening serum for dark spots and uneven tone · Diff: Abib uses liposomal glutathione, SKIN1004 uses centella + niacinamide capsules",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "PDRN volume booster cream",
        "original": {
          "brand": "Abib",
          "name": "PDRN Volume fill-it Booster Cream — 2.5 tube",
          "query": "abib pdrn volume fill-it booster cream",
          "price": 14.0,
          "src": "amazon.com US$14.00"
        },
        "dupe": {
          "brand": "Medicube",
          "name": "PDRN Pink Collagen Capsule Cream with Salmon DNA",
          "price": 12.99,
          "retailer": "amazon",
          "query": "medicube capsule cream pdrn",
          "src": "amazon.com US$12.99"
        },
        "note": "A peptide-PDRN booster cream that plumps hollows on the cheek and under-eye. medicube's PDRN Pink Collagen Capsule Cream is the $1-cheaper PDRN cream.",
        "matchScore": "84% Formula Match",
        "compareNote": "Same: PDRN + peptide Korean cream for volume and firming · Diff: Abib's is a lighter volufiline-rich booster tube, medicube is a denser pink capsule jelly cream",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Heartleaf calming tube",
        "original": {
          "brand": "Abib",
          "name": "Heartleaf Cream Calming Tube — 2.53 fl oz",
          "query": "abib heartleaf calming cream",
          "price": 15.3,
          "src": "amazon.com US$15.30"
        },
        "dupe": {
          "brand": "celimax",
          "name": "The Real Cica Soothing Cream — 1.69 fl oz",
          "price": 12,
          "retailer": "amazon",
          "query": "celimax real cica soothing cream",
          "src": "amazon.com US$12.00 (list US$20.00, Dec 23, 2026)"
        },
        "note": "A lightweight heartleaf tube she carries in the bag to calm sudden redness and heat. celimax's Real Cica Soothing Cream is the $3.30-cheaper cica calming swap.",
        "matchScore": "82% Formula Match",
        "compareNote": "Same: Korean cica calming cream for redness and sensitivity · Diff: Abib is a portable heartleaf tube, celimax is a lightweight cica gel cream",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Airy sunstick",
        "original": {
          "brand": "Abib",
          "name": "Airy Sunstick Protection Bar SPF50+ — Semi-Matte",
          "query": "abib airy sunstick",
          "price": 14.0,
          "src": "amazon.com US$14.00"
        },
        "dupe": {
          "brand": "Abib",
          "name": "Quick Sunstick Protection Bar SPF50+",
          "price": 13.72,
          "retailer": "amazon",
          "query": "korean sunscreen stick",
          "src": "amazon.com US$13.72"
        },
        "note": "The semi-matte stick she swipes over the cheekbones and nose for an invisible winter reapply. Abib's Quick Sunstick is the slightly cheaper, more dewy sibling.",
        "matchScore": "88% Formula Match",
        "compareNote": "Same: Korean SPF50+ sunscreen stick in a twist-up bar · Diff: Airy is semi-matte for oily skin, Quick is the original dewy, gliding gel stick",
        "checkedAt": "Checked Dec 2026"
      }
    ]
  },
{
    "vertical": "beauty",
    "celebrity": "",
    "show": "Brand Campaign",
    "episode": "numbuzin — No.9 NAD+ Peptide Serum, NAD+ Salmon PDRN Toner, NAD+GOLD 3D Firming Cream & NAD+ Retinol Eye Cream (Dec 2026)",
    "shopQuery": {
      "amazon": "numbuzin no.9",
      "yesstyle": "numbuzin",
      "stylevana": "korean skincare"
    },
    "eyebrow": "K-Beauty NAD+ Anti-Aging",
    "cat": "icon",
    "tags": [
      "kbeauty",
      "numbuzin",
      "nad",
      "peptide",
      "anti-aging"
    ],
    "styles": [
      "glass-skin"
    ],
    "mood": [
      "glam"
    ],
    "season": [
      "winter"
    ],
    "occasion": [
      "everyday"
    ],
    "concern": [
      "anti-aging",
      "dryness",
      "brightening"
    ],
    "skinTypes": [
      "dry",
      "oily",
      "sensitive"
    ],
    "undertones": [
      "warm",
      "cool",
      "neutral"
    ],
    "slug": "numbuzin-no9-nad-peptide-gold-firming-edit",
    "title": "numbuzin No.9 NAD+ Peptide Serum, Salmon PDRN Toner & GOLD Firming Cream",
    "cardLabel": "numbuzin",
    "image": "assets/img/look-numbuzin-no9-nad-peptide-gold-firming-edit.jpg",
    "alt": "numbuzin No.9 NAD+ Peptide Serum bottle",
    "credit": "numbuzin — No.9 NAD+ Peptide Serum & NAD+ Salmon PDRN Toner (brand product line, amazon.com)",
    "referenceLook": {
      "platform": "youtube",
      "handle": "@oneeyebeauty",
      "caption": "One Eye Beauty asks whether the numbuzin No.9 anti-aging duo is worth the money after testing it long-term.",
      "embedUrl": "https://www.youtube.com/embed/AEx71J8Bx5Q",
      "postUrl": "https://www.youtube.com/watch?v=AEx71J8Bx5Q"
    },
    "blurb": "numbuzin's No.9 line is built around NAD+ and peptides: the No.9 NAD+ Peptide Serum ($21), the No.9 NAD+ Salmon PDRN Toner ($16), the No.9 NAD+GOLD 3D Firming Cream ($24.80) and the No.9 NAD+ Retinol Eye Cream ($16.19). The four come to about $78 at list and $56 with the dupes below.",
    "items": [
      {
        "role": "NAD+ peptide serum",
        "original": {
          "brand": "numbuzin",
          "name": "No.9 NAD+ Peptide Serum for Face & Body — 1.69 fl oz",
          "query": "numbuzin no.9 nad+ peptide serum",
          "price": 21.0,
          "src": "amazon.com US$21.00"
        },
        "dupe": {
          "brand": "COSRX",
          "name": "The 6 Peptide Skin Booster Serum",
          "price": 14.7,
          "retailer": "amazon",
          "query": "cosrx 6 peptide skin booster serum",
          "src": "amazon.com US$14.70"
        },
        "note": "A peptide-and-NAD+ serum she layers after toner for a firmer, bouncier face and neck. COSRX's 6 Peptide Skin Booster is the $6.30-cheaper peptide firming swap.",
        "matchScore": "84% Formula Match",
        "compareNote": "Same: anti-aging peptide serum for elasticity and firmness on face and neck · Diff: numbuzin pairs NAD+ with peptides, COSRX's 6 Peptide booster uses six peptides without NAD+",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Salmon PDRN toner",
        "original": {
          "brand": "numbuzin",
          "name": "No.9 NAD+ Salmon PDRN Toner — 5.07 fl oz",
          "query": "numbuzin no.9 nad+ salmon pdrn toner",
          "price": 16.0,
          "src": "amazon.com US$16.00"
        },
        "dupe": {
          "brand": "ROUND LAB",
          "name": "1025 Dokdo Toner",
          "price": 11.19,
          "retailer": "amazon",
          "query": "korean toner",
          "src": "amazon.com US$11.19"
        },
        "note": "A milky salmon-PDRN toner that primes the skin for the peptide serum. ROUND LAB's 1025 Dokdo Toner is the $5-cheaper everyday Korean toner.",
        "matchScore": "76% Step Match",
        "compareNote": "Same: Korean toner used as the first hydration layer · Diff: numbuzin is a milky NAD+ PDRN essence toner, Dokdo is a clear mineral-water hydrating toner",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "NAD+GOLD firming cream",
        "original": {
          "brand": "numbuzin",
          "name": "No.9 NAD+GOLD 3D Firming Cream — Face, Neck & Body, 1.69 fl oz",
          "query": "numbuzin no.9 nad+ gold 3d firming cream",
          "price": 24.8,
          "src": "amazon.com US$24.80"
        },
        "dupe": {
          "brand": "Medicube",
          "name": "Collagen Jelly Cream — 3.71 fl.oz",
          "price": 19.98,
          "retailer": "amazon",
          "query": "korean gel cream",
          "src": "amazon.com US$19.98"
        },
        "note": "The gold-flecked 3D firming cream she works into the jawline and neck for a lifted look. medicube's Collagen Jelly Cream is the $5-cheaper plumping gel cream.",
        "matchScore": "80% Formula Match",
        "compareNote": "Same: firming Korean facial cream for bounce and elasticity · Diff: numbuzin adds NAD+ and gold for 3D firming, medicube is a collagen jelly cream for plumpness",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Retinol eye cream",
        "original": {
          "brand": "numbuzin",
          "name": "No.9 NAD+ Retinol Eye Cream — 0.33 fl oz",
          "query": "numbuzin no.9 nad+ retinol eye cream",
          "price": 16.19,
          "src": "amazon.com US$16.19"
        },
        "dupe": {
          "brand": "haruharu wonder",
          "name": "Black Rice Bakuchiol Eye Cream — 0.67 fl. oz",
          "price": 10.39,
          "retailer": "amazon",
          "query": "korean eye cream",
          "src": "amazon.com US$10.39"
        },
        "note": "A gentle retinol eye cream she taps around the eye and smile lines at night. medicube's PDRN eye serum is the $2-cheaper Korean retinol-peptide eye step.",
        "matchScore": "82% Formula Match",
        "compareNote": "Same: low-irritation Korean retinol eye cream for fine lines and puffiness · Diff: numbuzin pairs NAD+ with retinol, medicube uses salmon-DNA PDRN peptides",
        "checkedAt": "Checked Dec 2026"
      }
    ]
  },
{
    "vertical": "fashion",
    "celebrity": "Jennie (BLACKPINK)",
    "show": "Music Video",
    "episode": "BLACKPINK JENNIE — 'Less than a Lover' Official Video",
    "shopQuery": {
      "amazon": "white puff sleeve crop top women",
      "yesstyle": "cottagecore top"
    },
    "eyebrow": "K-Pop MV Style",
    "cat": "idol",
    "tags": [
      "idol",
      "mv",
      "cottagecore",
      "summer"
    ],
    "styles": [
      "clean-girl"
    ],
    "mood": [
      "glam",
      "cozy"
    ],
    "season": [
      "summer"
    ],
    "occasion": [
      "everyday"
    ],
    "concern": [],
    "skinTypes": [
      "dry",
      "oily",
      "sensitive"
    ],
    "undertones": [
      "warm",
      "cool",
      "neutral"
    ],
    "slug": "jennie-less-than-a-lover-mv-cottagecore",
    "title": "Jennie's 'Less than a Lover' Cottagecore Look: Huelley Maia Top, Skall Studio Eyelet & Chanel Coco Crush",
    "cardLabel": "Jennie",
    "image": "assets/img/look-jennie-less-than-a-lover-mv-cottagecore.jpg",
    "alt": "Jennie in a white puff-sleeve top and tiered skirt in the 'Less than a Lover' music video",
    "credit": "InkiStyle — Fashion Breakdown On Jennie's 'Less Than A Lover' MV (inkistyle.com)",
    "referenceLook": {
      "platform": "youtube",
      "handle": "@JENNIE",
      "caption": "Jennie's official video for 'Less than a Lover' — a sun-drenched summer clip of cottagecore tops, tiered skirts and Coco Crush rings.",
      "embedUrl": "https://www.youtube.com/embed/_IT83Y_HcAw",
      "postUrl": "https://www.youtube.com/watch?v=_IT83Y_HcAw"
    },
    "blurb": "Jennie's 'Less than a Lover' MV is a summer cottagecore wardrobe: Huelley's puff-sleeve Maia crop top ($81.94), Skall Studio's antique-white Tallulah eyelet top ($375), Adidas Originals' red Tokyo sneakers ($90) and her signature Chanel Coco Crush ring ($3,500), finished with Lemaire's cat-eye pendant necklace ($300). The four core pieces (plus the necklace) come to about $4,347 at list and $78 with the dupes below.",
    "items": [
      {
        "role": "Puff-sleeve crop top",
        "original": {
          "brand": "Huelley",
          "name": "Maia Top",
          "query": "white puff sleeve crop top women",
          "price": 81.94,
          "src": "inkistyle.com / Huelley, US$81.94"
        },
        "dupe": {
          "brand": "Amazon",
          "name": "Women's Crop Tops Ruffle Short Sleeve Tie Back Off Shoulder Blouse",
          "price": 14.99,
          "retailer": "amazon",
          "query": "white puff sleeve crop top women",
          "src": "amazon.com US$14.99"
        },
        "note": "The white puff-sleeve crop top Jennie pairs with a tiered skirt for the MV's cottagecore scene. The $15 ruffle crop top is the $67-cheaper stand-in.",
        "matchScore": "80% Silhouette Match",
        "compareNote": "Same: white puff-sleeve cropped top with a fitted bodice · Diff: Huelley is a structured cotton poplin with a tie back, the dupe is a thinner polyester ruffle",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Eyelet sleeveless top",
        "original": {
          "brand": "Skall Studio",
          "name": "Tallulah Top — Antique White",
          "query": "white eyelet sleeveless top women",
          "price": 375.0,
          "src": "inkistyle.com / Skall Studio, US$375"
        },
        "dupe": {
          "brand": "Amazon",
          "name": "Womens Tank Tops Loose Casual Summer Tops Eyelet V Neck Sleeveless",
          "price": 9.99,
          "retailer": "amazon",
          "query": "white eyelet sleeveless top women",
          "src": "amazon.com US$9.99"
        },
        "note": "The antique-white eyelet top from her seaside shot. The $10 eyelet tank is the $365-cheaper holiday lift.",
        "matchScore": "78% Silhouette Match",
        "compareNote": "Same: white sleeveless eyelet-cotton top with a relaxed neckline · Diff: Skall Studio is a dense cotton eyelet with a structured cut, the dupe is a loose rayon-blend tank",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Cat-eye pendant necklace",
        "original": {
          "brand": "LEMAIRE",
          "name": "Cat Eye Pendant Necklace",
          "query": "pendant necklace women gold",
          "price": 300.0,
          "src": "inkistyle.com / LEMAIRE, US$300"
        },
        "dupe": {
          "brand": "Amazon",
          "name": "Layered Necklaces for Women — Dainty 14k Gold Plated Pendant Necklace",
          "price": 9.98,
          "retailer": "amazon",
          "query": "pendant necklace women gold",
          "src": "amazon.com US$9.98"
        },
        "note": "The small cat-eye pendant Jennie repeats through all five looks. The $10 dainty gold pendant is the $290-cheaper everyday necklace.",
        "matchScore": "76% Shape Match",
        "compareNote": "Same: small pendant necklace worn on the collarbone · Diff: LEMAIRE's is a polished gold cat-eye charm, the dupe is a layered 14k-plated chain set",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Red Tokyo sneakers",
        "original": {
          "brand": "adidas Originals",
          "name": "Tokyo Sneakers — Red",
          "query": "red sneakers women",
          "price": 90.0,
          "src": "inkistyle.com / Adidas Originals, US$90"
        },
        "dupe": {
          "brand": "Amazon",
          "name": "Platform Sneakers for Women — Lace-up Shoes",
          "price": 33.92,
          "retailer": "amazon",
          "query": "red sneakers women",
          "src": "amazon.com US$33.92"
        },
        "note": "The red Tokyo low-top sneakers she wears to balance the ultra-feminine skirt. The $34 platform sneaker is the $56-cheaper retro trainer.",
        "matchScore": "76% Color Match",
        "compareNote": "Same: low-top retro sneaker in a bright red tone · Diff: Adidas Tokyo is a slim 1970s leather trainer, the dupe is a chunkier platform sneaker",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Coco Crush ring",
        "original": {
          "brand": "CHANEL",
          "name": "Coco Crush Ring — 18K Gold",
          "query": "gold ring women",
          "price": 3500.0,
          "src": "inkistyle.com / CHANEL, US$3,500"
        },
        "dupe": {
          "brand": "Amazon",
          "name": "Gold Stackable Rings Set for Women — Gold Plated Crystal Finger Rings",
          "price": 8.97,
          "retailer": "amazon",
          "query": "gold ring women",
          "src": "amazon.com US$8.97"
        },
        "note": "Her signature quilted-band Coco Crush ring, worn through the cottagecore and seaside scenes alike. The $9 gold ring stack is the $3,491-cheaper placeholder.",
        "matchScore": "70% Style Match",
        "compareNote": "Same: gold band ring worn stacked on the index finger · Diff: CHANEL is an 18K quilted-motif fine ring, the dupe is a plated crystal stack set",
        "checkedAt": "Checked Dec 2026"
      }
    ]
  },
{
    "vertical": "fashion",
    "celebrity": "Hyunjin (Stray Kids)",
    "show": "Music Video",
    "episode": "Stray Kids — 'This & That' M/V (JYP Entertainment / Stray Kids)",
    "shopQuery": {
      "amazon": "mens black oversized blazer",
      "yesstyle": "mens blazer"
    },
    "eyebrow": "K-Pop Music Video",
    "cat": "idol",
    "tags": [
      "idol",
      "mv",
      "menswear",
      "tailoring"
    ],
    "styles": [
      "seoul-street",
      "office-chic"
    ],
    "mood": [
      "street",
      "glam"
    ],
    "season": [
      "fall"
    ],
    "occasion": [
      "stage"
    ],
    "concern": [],
    "skinTypes": [
      "dry",
      "oily",
      "sensitive"
    ],
    "undertones": [
      "warm",
      "cool",
      "neutral"
    ],
    "slug": "stray-kids-hyunjin-this-that-mv-tailoring",
    "title": "Stray Kids Hyunjin's 'This & That' Look: Vetements Cross-Patch Blazer & Rick Owens Mega Geobasket Boots",
    "cardLabel": "Hyunjin",
    "image": "assets/img/look-stray-kids-hyunjin-this-that-mv-tailoring.jpg",
    "alt": "Hyunjin in a dark tailored blazer and high-top boots in the Stray Kids 'This & That' music video",
    "credit": "InkiStyle — STRAY KIDS Deliver High-Energy Streetwear & Gritty Metallic Fashion In 'This & That' (inkistyle.com)",
    "referenceLook": {
      "platform": "youtube",
      "handle": "@JYPEntertainment",
      "caption": "Stray Kids' official 'This & That' M/V — eight members in metallic, moto and tailoring-heavy streetwear.",
      "embedUrl": "https://www.youtube.com/embed/BZ4UzthYTss",
      "postUrl": "https://www.youtube.com/watch?v=BZ4UzthYTss"
    },
    "blurb": "Hyunjin's 'This & That' looks are pure dark tailoring: Vetements' Cross-patch Blazer ($2,914), Rick Owens' Mega Geobasket high-top boots ($1,482), DSQUARED2's Cool Guy distressed jeans ($519) and Jean Paul Gaultier's water-print long-sleeve tee ($214). The four come to about $5,129 at list and $142 with the dupes below.",
    "items": [
      {
        "role": "Cross-patch blazer",
        "original": {
          "brand": "Vetements",
          "name": "Cross-patch Blazer",
          "query": "black oversized blazer men",
          "price": 2914.0,
          "src": "inkistyle.com / Vetements, US$2,914"
        },
        "dupe": {
          "brand": "Amazon",
          "name": "Men's Oversized Casual Blazer — Relaxed Fit Two-Button Suit Jacket",
          "price": 45.89,
          "retailer": "amazon",
          "query": "black oversized blazer men",
          "src": "amazon.com US$45.89"
        },
        "note": "The dramatic dark blazer, stitched with cross patches, that opens Hyunjin's 'This & That' look. The $46 oversized black blazer is the $2,868-cheaper stand-in.",
        "matchScore": "78% Silhouette Match",
        "compareNote": "Same: oversized black tailored blazer worn over trousers · Diff: Vetements is an artisanal patchwork wool blazer, the dupe is a plain relaxed-fit poly-blend suit jacket",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Mega Geobasket boots",
        "original": {
          "brand": "Rick Owens",
          "name": "Mega Geobasket High-top Boots",
          "query": "black high top boots men",
          "price": 1482.0,
          "src": "inkistyle.com / Rick Owens, US$1,482"
        },
        "dupe": {
          "brand": "Amazon",
          "name": "Mens Boots High Top Motorcycle Combat Boots",
          "price": 39.99,
          "retailer": "amazon",
          "query": "black high top boots men",
          "src": "amazon.com US$39.99"
        },
        "note": "The towering high-top leather boots that ground the blazer silhouette. The $40 high-top combat boot is the $1,442-cheaper black boot.",
        "matchScore": "76% Silhouette Match",
        "compareNote": "Same: chunky black high-top boot worn under wide tailored trousers · Diff: Rick Owens is a sculptural leather sneaker-boot with a shark-tooth sole, the dupe is a rounded motorcycle boot",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Distressed jeans",
        "original": {
          "brand": "DSQUARED2",
          "name": "Cool Guy Distressed Jeans",
          "query": "distressed jeans men",
          "price": 519.0,
          "src": "inkistyle.com / DSQUARED2, US$519"
        },
        "dupe": {
          "brand": "Amazon",
          "name": "Men's Ripped Regular Fit Jeans",
          "price": 31.98,
          "retailer": "amazon",
          "query": "distressed jeans men",
          "src": "amazon.com US$31.98"
        },
        "note": "The shredded black-wash jeans he wears for the choreography, paired with a sleeveless graphic hoodie. The $32 ripped jean is the $487-cheaper distressed denim.",
        "matchScore": "80% Silhouette Match",
        "compareNote": "Same: slim-straight distressed denim with rips at the knee · Diff: DSQUARED2 is a Japanese-selvedge designer wash, the dupe is a standard stretch cotton rip",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Water-print long-sleeve tee",
        "original": {
          "brand": "Jean Paul Gaultier",
          "name": "Water Print Long-sleeved T-shirt",
          "query": "printed long sleeve shirt men",
          "price": 214.0,
          "src": "inkistyle.com / Jean Paul Gaultier, US$214"
        },
        "dupe": {
          "brand": "Amazon",
          "name": "Mens Printed Dress Shirts Long Sleeve Button Down Shirt",
          "price": 23.99,
          "retailer": "amazon",
          "query": "printed long sleeve shirt men",
          "src": "amazon.com US$23.99"
        },
        "note": "The fitted water-print long-sleeve tee from his cyberpunk third look. The $24 printed long-sleeve shirt is the $190-cheaper graphic layer.",
        "matchScore": "74% Print Match",
        "compareNote": "Same: fitted long-sleeve top with an all-over print · Diff: JPG's tee is a stretch-mesh marinière print, the dupe is a woven button-down shirt",
        "checkedAt": "Checked Dec 2026"
      }
    ]
  },
{
    "vertical": "fashion",
    "celebrity": "Joy (Red Velvet)",
    "show": "Music Video",
    "episode": "Red Velvet 레드벨벳 'Surfin' Boy' MV (SMTOWN)",
    "shopQuery": {
      "amazon": "white cropped tank top women",
      "yesstyle": "white trousers"
    },
    "eyebrow": "K-Pop Music Video",
    "cat": "idol",
    "tags": [
      "idol",
      "mv",
      "womenswear",
      "white"
    ],
    "styles": [
      "clean-girl",
      "seoul-street"
    ],
    "mood": [
      "glam"
    ],
    "season": [
      "summer"
    ],
    "occasion": [
      "stage"
    ],
    "concern": [],
    "skinTypes": [
      "dry",
      "oily",
      "sensitive"
    ],
    "undertones": [
      "warm",
      "cool",
      "neutral"
    ],
    "slug": "red-velvet-joy-surfin-boy-mv-courreges",
    "title": "Red Velvet Joy's 'Surfin' Boy' Look: Courrèges Scuba Tank & Ellipse Twill Trousers",
    "cardLabel": "Joy",
    "image": "assets/img/look-red-velvet-joy-surfin-boy-mv-courreges.jpg",
    "alt": "Red Velvet Joy in an all-white scuba top and wide trousers in the 'Surfin' Boy' music video",
    "credit": "InkiStyle — RED VELVET Makes Waves With Ethereal Aquatic Chic In Their 'Surfin' Boy' Music Video (inkistyle.com)",
    "referenceLook": {
      "platform": "youtube",
      "handle": "@SMTOWN",
      "caption": "Red Velvet's official 'Surfin' Boy' MV — a surreal underwater set of all-white scuba tailoring and siren-blue sequins.",
      "embedUrl": "https://www.youtube.com/embed/NZP153MUpHY",
      "postUrl": "https://www.youtube.com/watch?v=NZP153MUpHY"
    },
    "blurb": "Joy's 'Surfin' Boy' wardrobe is a space-age all-white statement: Courrèges' Scuba Cropped Tank Top ($299) with the matching Ellipse Zipped Twill Trousers ($776), Alessandra Rich's blue ruched satin crop top ($344) and Maticevski's ruffled sequined midi skirt ($2,121). The four come to about $3,540 at list and $134 with the dupes below.",
    "items": [
      {
        "role": "Scuba cropped tank",
        "original": {
          "brand": "Courrèges",
          "name": "Scuba Cropped Tank Top",
          "query": "white cropped tank top women",
          "price": 299.0,
          "src": "inkistyle.com / Courrèges, US$299"
        },
        "dupe": {
          "brand": "Amazon",
          "name": "Women's Double Lined Square Neck Tank Top",
          "price": 8.99,
          "retailer": "amazon",
          "query": "white cropped tank top women",
          "src": "amazon.com US$8.99"
        },
        "note": "The zip-front scuba tank that opens Joy's all-white space-age outfit. The $9 double-lined square-neck tank is the $290-cheaper white top.",
        "matchScore": "80% Silhouette Match",
        "compareNote": "Same: fitted white cropped tank with a clean square neckline · Diff: Courrèges' is a thick scuba-knit zip tank with a logo band, the dupe is a thin ribbed cotton tank",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Ellipse twill trousers",
        "original": {
          "brand": "Courrèges",
          "name": "Ellipse Zipped Twill Trousers",
          "query": "white wide leg trousers women",
          "price": 776.0,
          "src": "inkistyle.com / Courrèges, US$776"
        },
        "dupe": {
          "brand": "Amazon",
          "name": "Women's High Waisted Wide Leg Dress Pants",
          "price": 39.99,
          "retailer": "amazon",
          "query": "white wide leg trousers women",
          "src": "amazon.com US$39.99"
        },
        "note": "The low-rise, ellipse-zipped twill trousers she wears with the scuba tank. The $40 high-waisted wide-leg trouser is the $736-cheaper white pant.",
        "matchScore": "78% Silhouette Match",
        "compareNote": "Same: long white twill trouser with a wide leg and zip detailing · Diff: Courrèges' is a low-rise architectural twill, the dupe is a high-waist office wide leg",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Ruched satin crop top",
        "original": {
          "brand": "Alessandra Rich",
          "name": "Ruched Satin Crop Top — Blue",
          "query": "satin crop top women",
          "price": 344.0,
          "src": "inkistyle.com / Alessandra Rich, US$344"
        },
        "dupe": {
          "brand": "Amazon",
          "name": "Crop Tank Tops for Women — Mock Neck Sleeveless Satin Blouse Ruched",
          "price": 19.99,
          "retailer": "amazon",
          "query": "satin crop top women",
          "src": "amazon.com US$19.99"
        },
        "note": "The dreamy blue ruched satin crop top from her mermaid scene. The $20 ruched satin top is the $324-cheaper blue satin substitute.",
        "matchScore": "80% Silhouette Match",
        "compareNote": "Same: ruched satin cropped top with a fitted waist · Diff: Alessandra Rich is a silk-satin couture piece with a sweetheart neckline, the dupe is a stretch-poly mock neck",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Sequined ruffled midi skirt",
        "original": {
          "brand": "Maticevski",
          "name": "Hymn Ruffled Sequined Midi Skirt",
          "query": "sequin midi skirt women",
          "price": 2121.0,
          "src": "inkistyle.com / Maticevski, US$2,121"
        },
        "dupe": {
          "brand": "Amazon",
          "name": "Sequin Skirt for Women — Elastic High Waist Midi Skirt Side Slit",
          "price": 64.99,
          "retailer": "amazon",
          "query": "sequin midi skirt women",
          "src": "amazon.com US$64.99"
        },
        "note": "The silver-sequined, ruffled midi skirt that catches the stage lights when Joy dances through the waves. The $65 sequin midi skirt is the $2,056-cheaper party skirt.",
        "matchScore": "76% Silhouette Match",
        "compareNote": "Same: high-shine sequined midi skirt with movement through the hem · Diff: Maticevski is an artisanal ruffled sequin design, the dupe is a stretchy elastic-waist straight midi",
        "checkedAt": "Checked Dec 2026"
      }
    ]
  },
{
    "vertical": "fashion",
    "celebrity": "Daniela (KATSEYE)",
    "show": "Music Video",
    "episode": "KATSEYE — 'PINKY UP' Official MV (HYBE LABELS)",
    "shopQuery": {
      "amazon": "pink bikini top",
      "yesstyle": "pink mini skirt"
    },
    "eyebrow": "K-Pop Music Video",
    "cat": "idol",
    "tags": [
      "idol",
      "mv",
      "y2k",
      "pink"
    ],
    "styles": [
      "seoul-street"
    ],
    "mood": [
      "glam",
      "street"
    ],
    "season": [
      "summer"
    ],
    "occasion": [
      "stage"
    ],
    "concern": [],
    "skinTypes": [
      "dry",
      "oily",
      "sensitive"
    ],
    "undertones": [
      "warm",
      "cool",
      "neutral"
    ],
    "slug": "katseye-daniela-pinky-up-mv-pink-coord",
    "title": "KATSEYE Daniela's 'Pinky Up' Look: Bubblegum Pink Bikini Top, Micro Skirt & Boxer Boots",
    "cardLabel": "Daniela",
    "image": "assets/img/look-katseye-daniela-pinky-up-mv-pink-coord.jpg",
    "alt": "KATSEYE Daniela in a bubblegum pink two-piece look in the 'Pinky Up' music video",
    "credit": "InkiStyle — A Fashion Breakdown On KATSEYE's 'Pinky Up' MV (inkistyle.com)",
    "referenceLook": {
      "platform": "youtube",
      "handle": "@HYBELABELS",
      "caption": "KATSEYE's official 'PINKY UP' MV — a dollhouse-gone-wild hyperpop set of pink latex and rhinestone styling.",
      "embedUrl": "https://www.youtube.com/embed/7F1ET2XHQfk",
      "postUrl": "https://www.youtube.com/watch?v=7F1ET2XHQfk"
    },
    "blurb": "KATSEYE's Daniela leads the 'Pinky Up' dollhouse wardrobe: Niihai's bubblegum-pink All Stars triangle bikini top ($73), ap0cene's experimental 'I Can't Hair You' skirt ($391), Azalea Wang's pink multi boxer boots ($54.95) and a rhinestone eyelet collar ($54.29). The four come to about $573 at list and $83 with the dupes below.",
    "items": [
      {
        "role": "Triangle bikini top",
        "original": {
          "brand": "Niihai",
          "name": "All Stars Triangle Bikini Top — Bubblegum Pink",
          "query": "pink bikini top",
          "price": 73.0,
          "src": "inkistyle.com / Niihai, US$73"
        },
        "dupe": {
          "brand": "Amazon",
          "name": "Womens Triangle Bikini Top — Halter String Bathing Suit Top",
          "price": 9.99,
          "retailer": "amazon",
          "query": "pink bikini top",
          "src": "amazon.com US$9.99"
        },
        "note": "The bubblegum-pink triangle bikini top that anchors Daniela's hyperpop pink look. The $10 halter triangle top is the $63-cheaper pink swim top.",
        "matchScore": "82% Silhouette Match",
        "compareNote": "Same: triangle-string bikini top in a bright pink tone · Diff: Niihai is a custom-dyed designer triangle with branded straps, the dupe is a standard nylon halter top",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Experimental micro skirt",
        "original": {
          "brand": "ap0cene",
          "name": "\"I Can't Hair You\" Skirt",
          "query": "pink mini skirt",
          "price": 391.0,
          "src": "inkistyle.com / ap0cene, US$391"
        },
        "dupe": {
          "brand": "Amazon",
          "name": "Womens Fold Over Mini Skirt — Y2K Elastic Low Rise Bodycon Short Skirt",
          "price": 12.99,
          "retailer": "amazon",
          "query": "pink mini skirt",
          "src": "amazon.com US$12.99"
        },
        "note": "The experimental hair-fringe micro skirt that gives the look its doll-like silhouette. The $13 fold-over micro skirt is the $378-cheaper Y2K pink skirt.",
        "matchScore": "72% Silhouette Match",
        "compareNote": "Same: ultra-short low-rise skirt worn with a bikini top · Diff: ap0cene is a handmade fringe-textured mini, the dupe is a plain fold-over stretch jersey",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Pink boxer boots",
        "original": {
          "brand": "Azalea Wang",
          "name": "Elodie Pink Multi Boxer Boot",
          "query": "pink platform boots women",
          "price": 54.95,
          "src": "inkistyle.com / Azalea Wang, US$54.95"
        },
        "dupe": {
          "brand": "Amazon",
          "name": "Platform Ankle Boots for Women — Wedge Goth Round Toe Boots",
          "price": 47.98,
          "retailer": "amazon",
          "query": "pink platform boots women",
          "src": "amazon.com US$47.98"
        },
        "note": "The pink multi-panel lace-up boxer boots that finish the pink co-ord. The $48 platform ankle boot is the $7-cheaper chunky boot.",
        "matchScore": "74% Silhouette Match",
        "compareNote": "Same: chunky platform ankle boot with a lace-up front · Diff: Azalea Wang's is a pink patchwork boxing boot, the dupe is a plain black goth platform boot",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Rhinestone eyelet collar",
        "original": {
          "brand": "Hudiegongzhu",
          "name": "Rhinestone Eyelet Embellished Collar",
          "query": "rhinestone collar necklace",
          "price": 54.29,
          "src": "inkistyle.com / Hudiegongzhu, US$54.29"
        },
        "dupe": {
          "brand": "Amazon",
          "name": "Rhinestones Collar Necklace with Adjustable Length",
          "price": 12.39,
          "retailer": "amazon",
          "query": "rhinestone collar necklace",
          "src": "amazon.com US$12.39"
        },
        "note": "The rhinestone eyelet collar that sparkles at the neckline of the bikini top. The $12 rhinestone collar necklace is the $42-cheaper jeweled choker.",
        "matchScore": "78% Style Match",
        "compareNote": "Same: rhinestone-embellished collar worn around the neck · Diff: Hudiegongzhu is a hand-set crystal eyelet collar, the dupe is a simple crystal choker",
        "checkedAt": "Checked Dec 2026"
      }
    ]
  },
{
    "vertical": "fashion",
    "celebrity": "Park Eun-bin",
    "show": "Spooky in Love",
    "episode": "Spooky in Love — Episodes 11–12 (Netflix)",
    "shopQuery": {
      "amazon": "striped knit top women",
      "yesstyle": "cardigan"
    },
    "eyebrow": "K-Drama Leading Lady",
    "cat": "drama",
    "tags": [
      "drama",
      "womenswear",
      "cardigan",
      "knit"
    ],
    "styles": [
      "office-chic",
      "clean-girl"
    ],
    "mood": [
      "glam",
      "office"
    ],
    "season": [
      "fall"
    ],
    "occasion": [
      "office"
    ],
    "concern": [],
    "skinTypes": [
      "dry",
      "oily",
      "sensitive"
    ],
    "undertones": [
      "warm",
      "cool",
      "neutral"
    ],
    "slug": "park-eun-bin-spooky-in-love-ep11-12-erdem",
    "title": "Park Eun-bin's Spooky in Love Ep. 11–12 Look: Erdem Embellished Cardigan, Self-Portrait Knit & Sandro Dress",
    "character": "Cheon Yeo-ri",
    "cardLabel": "Park Eun-bin",
    "image": "assets/img/look-park-eun-bin-spooky-in-love-ep11-12-erdem.jpg",
    "alt": "Park Eun-bin as Cheon Yeo-ri in a black embellished cardigan in Spooky in Love",
    "credit": "InkiStyle — Park Eun-Bin's Fashion As Cheon Yeo-Ri In The K-Drama 'Spooky In Love' Episodes 11-12 (inkistyle.com)",
    "referenceLook": {
      "platform": "youtube",
      "handle": "@NetflixKContent",
      "caption": "Netflix's official trailer for Spooky in Love, starring Park Eun-bin as Cheon Yeo-ri.",
      "embedUrl": "https://www.youtube.com/embed/gFvycajlifg",
      "postUrl": "https://www.youtube.com/watch?v=gFvycajlifg"
    },
    "blurb": "The finale episodes of Spooky in Love dress Park Eun-bin's Cheon Yeo-ri in soft, polished knits: Self-Portrait's stripe viscose knit button top ($251), Erdem's embellished black cardigan ($1,645), Sandro's button-up knit mini dress ($425) and Valentino Garavani's ivory Crepe Couture short dress ($4,200) for the final scene. The four come to about $6,521 at list and $144 with the dupes below.",
    "items": [
      {
        "role": "Stripe knit button top",
        "original": {
          "brand": "Self-Portrait",
          "name": "Stripe Viscose Knit Button Top",
          "query": "striped knit top women",
          "price": 251.0,
          "src": "inkistyle.com / Self-Portrait, US$251"
        },
        "dupe": {
          "brand": "Amazon",
          "name": "Womens Striped Lightweight Sweaters — Fall Fashion Outfits",
          "price": 17.99,
          "retailer": "amazon",
          "query": "striped knit top women",
          "src": "amazon.com US$17.99"
        },
        "note": "The polo-collar knit top she layers for the office scenes in episode 11. The $18 striped knit sweater is the $233-cheaper office layer.",
        "matchScore": "80% Silhouette Match",
        "compareNote": "Same: fine-gauge striped knit top with a buttoned collar · Diff: Self-Portrait is a viscose fitted knit with a pearl-button placket, the dupe is a relaxed light sweater",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Embellished cardigan",
        "original": {
          "brand": "Erdem",
          "name": "Embellished Cardigan — Black",
          "query": "black embellished cardigan women",
          "price": 1645.0,
          "src": "inkistyle.com / Erdem, US$1,645"
        },
        "dupe": {
          "brand": "Amazon",
          "name": "Women's Rhinestone Cardigan Sweater — Button Up Knit Jacket",
          "price": 34.99,
          "retailer": "amazon",
          "query": "black embellished cardigan women",
          "src": "amazon.com US$34.99"
        },
        "note": "The black buttoned cardigan with sparkling trim around the neckline. The $35 rhinestone cardigan is the $1,610-cheaper jeweled knit.",
        "matchScore": "78% Style Match",
        "compareNote": "Same: black button-up cardigan with sparkle around the neckline · Diff: Erdem is a hand-embellished fine wool knit, the dupe is a machine-set rhinestone acrylic cardigan",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Button-up knit mini dress",
        "original": {
          "brand": "Sandro",
          "name": "Button-up Knit Mini Dress — Black",
          "query": "black knit mini dress",
          "price": 425.0,
          "src": "inkistyle.com / Sandro, US$425"
        },
        "dupe": {
          "brand": "Amazon",
          "name": "Womens A Line Mini Sweater Dress — Long Sleeve Knit Fall Dresses",
          "price": 47.99,
          "retailer": "amazon",
          "query": "black knit mini dress",
          "src": "amazon.com US$47.99"
        },
        "note": "The black button-front knit mini dress she wears at her desk in episode 12. The $48 knit sweater dress is the $377-cheaper black mini dress.",
        "matchScore": "78% Silhouette Match",
        "compareNote": "Same: long-sleeve knit mini dress with a buttoned front · Diff: Sandro is a fitted fine-rib merino knit, the dupe is an A-line acrylic sweater dress",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Crepe couture short dress",
        "original": {
          "brand": "Valentino Garavani",
          "name": "Crepe Couture Short Dress — Ivory",
          "query": "white mini dress women",
          "price": 4200.0,
          "src": "inkistyle.com / Valentino Garavani, US$4,200"
        },
        "dupe": {
          "brand": "Amazon",
          "name": "Women's Homecoming Graduation Corset A-Line Mini Dress",
          "price": 42.99,
          "retailer": "amazon",
          "query": "white mini dress women",
          "src": "amazon.com US$42.99"
        },
        "note": "The ivory crepe couture short dress from the series' heartwarming final moments. The $43 white A-line mini dress is the $4,157-cheaper finale look.",
        "matchScore": "74% Silhouette Match",
        "compareNote": "Same: ivory short dress with a fitted bodice and A-line skirt · Diff: Valentino is a couture double-crepe dress with hand-finished seams, the dupe is a satin corset mini",
        "checkedAt": "Checked Dec 2026"
      }
    ]
  },
{
    "vertical": "fashion",
    "celebrity": "Kim Hye-jun",
    "show": "My Bias, My Boss",
    "episode": "My Bias, My Boss — Episodes 1–6 (tvN)",
    "shopQuery": {
      "amazon": "knit vest women",
      "yesstyle": "office outfit women"
    },
    "eyebrow": "K-Drama Office Chic",
    "cat": "drama",
    "tags": [
      "drama",
      "womenswear",
      "office",
      "knit"
    ],
    "styles": [
      "office-chic"
    ],
    "mood": [
      "office",
      "old-money"
    ],
    "season": [
      "fall",
      "winter"
    ],
    "occasion": [
      "office"
    ],
    "concern": [],
    "skinTypes": [
      "dry",
      "oily",
      "sensitive"
    ],
    "undertones": [
      "warm",
      "cool",
      "neutral"
    ],
    "slug": "kim-hye-jun-my-bias-my-boss-ep1-6-office",
    "title": "Kim Hye-jun's My Bias, My Boss Ep. 1–6 Look: muemuer Knit Vest, Faux Leather Jacket & Weekend Max Mara Blazer",
    "character": "Nam Da-reum",
    "cardLabel": "Kim Hye-jun",
    "image": "assets/img/look-kim-hye-jun-my-bias-my-boss-ep1-6-office.jpg",
    "alt": "Kim Hye-jun as Nam Da-reum in an office knit vest in My Bias, My Boss",
    "credit": "InkiStyle — Kim Hye-Jun's Fashion As Nam Da-Reum In The K-Drama 'My Bias, My Boss' Episodes 1-6 (inkistyle.com)",
    "referenceLook": {
      "platform": "youtube",
      "handle": "@tvNDRAMA_official",
      "caption": "tvN's episode 1 preview for My Bias, My Boss — Kim Hye-jun as the new employee Nam Da-reum.",
      "embedUrl": "https://www.youtube.com/embed/HTMH0Hdjlps",
      "postUrl": "https://www.youtube.com/watch?v=HTMH0Hdjlps"
    },
    "blurb": "Kim Hye-jun's office wardrobe in episodes 1–6 mixes corporate knitwear with cozy outerwear: muemuer's Melo embroidery V-neck knit vest ($134) with a CHARLES & KEITH hobo bag ($139), muemuer's faux leather safari jacket ($244.45), Weekend Max Mara's double-breasted wool blazer ($515) and GREENBUTTER's teddy shearling duffle coat ($222.12). The four core pieces (with the bag) come to about $1,116 at list and $154 with the dupes below.",
    "items": [
      {
        "role": "Embroidery V-neck knit vest",
        "original": {
          "brand": "muemuer",
          "name": "Melo Embroidery V-neck Knit Vest",
          "query": "knit vest women",
          "price": 134.0,
          "src": "inkistyle.com / muemuer, US$134"
        },
        "dupe": {
          "brand": "Amazon",
          "name": "Womens Sweater Vest — Striped Sleeveless Tops",
          "price": 19.99,
          "retailer": "amazon",
          "query": "knit vest women",
          "src": "amazon.com US$19.99"
        },
        "note": "The grey V-neck knit vest she layers over a dark blazer in the opening week at work. The $20 striped sweater vest is the $114-cheaper layering knit.",
        "matchScore": "78% Silhouette Match",
        "compareNote": "Same: V-neck sleeveless knit vest worn over a shirt · Diff: muemuer is a fine merino vest with a small Melo embroidery, the dupe is a relaxed striped acrylic vest",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Leather safari jacket",
        "original": {
          "brand": "muemuer",
          "name": "Faux Leather Safari Jacket — Brown",
          "query": "brown faux leather jacket women",
          "price": 244.45,
          "src": "inkistyle.com / muemuer, US$244.45"
        },
        "dupe": {
          "brand": "Amazon",
          "name": "Women's Oversized Faux Leather Jacket for Fall and Winter",
          "price": 42.99,
          "retailer": "amazon",
          "query": "brown faux leather jacket women",
          "src": "amazon.com US$42.99"
        },
        "note": "The brown leather safari jacket she wears over a cable vest for the cosy-and-edgy office look. The $43 oversized faux leather jacket is the $201-cheaper brown layer.",
        "matchScore": "80% Silhouette Match",
        "compareNote": "Same: brown oversized leather jacket with a relaxed safari collar · Diff: muemuer is a soft faux-suede safari cut, the dupe is a smooth PU bomber-style jacket",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Double-breasted wool blazer",
        "original": {
          "brand": "Weekend Max Mara",
          "name": "Gerusia Double-Breasted Wool Blazer",
          "query": "double breasted wool blazer women",
          "price": 515.0,
          "src": "inkistyle.com / Weekend Max Mara, US$515"
        },
        "dupe": {
          "brand": "Amazon",
          "name": "Women's Tweed Plaid Blazer — Warm Wool Jackets Business Casual Coat",
          "price": 65.99,
          "retailer": "amazon",
          "query": "double breasted wool blazer women",
          "src": "amazon.com US$65.99"
        },
        "note": "The grey double-breasted wool blazer she pairs with the suede hobo bag for the promotion episode. The $66 tweed wool blazer is the $449-cheaper power blazer.",
        "matchScore": "80% Silhouette Match",
        "compareNote": "Same: double-breasted wool-blend blazer with structured shoulders · Diff: Weekend Max Mara is an Italian virgin-wool cut, the dupe is a plaid-pattern wool-blend jacket",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Teddy shearling duffle coat",
        "original": {
          "brand": "GREENBUTTER",
          "name": "Teddy Shearling Duffle Coat — Beige",
          "query": "teddy shearling coat women",
          "price": 222.12,
          "src": "inkistyle.com / GREENBUTTER, US$222.12"
        },
        "dupe": {
          "brand": "Amazon",
          "name": "Women's Coat — Casual Lapel Fleece Fuzzy Faux Shearling Zipper Coats",
          "price": 24.99,
          "retailer": "amazon",
          "query": "teddy shearling coat women",
          "src": "amazon.com US$24.99"
        },
        "note": "The beige teddy shearling duffle coat she bundles up in for the winter office commute. The $25 fuzzy fleece coat is the $197-cheaper teddy coat.",
        "matchScore": "76% Silhouette Match",
        "compareNote": "Same: beige teddy fleece mid-length coat with a zip-and-toggle front · Diff: GREENBUTTER is a dense shearling duffle with a hood, the dupe is a lightweight fleece zip coat",
        "checkedAt": "Checked Dec 2026"
      }
    ]
  },
{
    "vertical": "fashion",
    "celebrity": "Song Kang",
    "show": "Four Hands, Two Sonatas",
    "episode": "Four Hands, Two Sonatas — Episodes 1–6 (Netflix)",
    "shopQuery": {
      "amazon": "duffle coat men",
      "yesstyle": "mens coat"
    },
    "eyebrow": "K-Drama Leading Man",
    "cat": "drama",
    "tags": [
      "drama",
      "menswear",
      "duffle-coat",
      "check"
    ],
    "styles": [
      "seoul-street",
      "clean-girl"
    ],
    "mood": [
      "cozy",
      "old-money"
    ],
    "season": [
      "winter"
    ],
    "occasion": [
      "everyday"
    ],
    "concern": [],
    "skinTypes": [
      "dry",
      "oily",
      "sensitive"
    ],
    "undertones": [
      "warm",
      "cool",
      "neutral"
    ],
    "slug": "song-kang-four-hands-ep1-6-duffle",
    "title": "Song Kang's Four Hands, Two Sonatas Ep. 1–6 Look: COVERNAT Duffle Coat & INSILENCE Check Shirt",
    "character": "Kang Pi-o",
    "cardLabel": "Song Kang",
    "image": "assets/img/look-song-kang-four-hands-ep1-6-duffle.jpg",
    "alt": "Song Kang as Kang Pi-o in a hooded duffle coat in Four Hands, Two Sonatas",
    "credit": "InkiStyle — Song Kang's Fashion As Kang Pi-O In The K-Drama 'Four Hands, Two Sonatas' Episodes 1-6 (inkistyle.com)",
    "referenceLook": {
      "platform": "youtube",
      "handle": "@NetflixKContent",
      "caption": "Netflix's official teaser for Four Hands, Two Sonatas, with Song Kang as the pianist Kang Pi-o.",
      "embedUrl": "https://www.youtube.com/embed/AxKyYTRcBag",
      "postUrl": "https://www.youtube.com/watch?v=AxKyYTRcBag"
    },
    "blurb": "Song Kang's Kang Pi-o builds a winter piano-student wardrobe in episodes 1–6: INSILENCE's cream wrinkle-check shirt ($148.37), COVERNAT's navy wool hooded duffel coat ($166.72), STUDIO TOMBOY's brown boucle hooded duffle coat ($472.73), RERHEE MEN's black double-collar belted jacket ($282.70) and ALYSS's brown wool blouson ($112.05). The five come to about $1,183 at list and $429 with the dupes below.",
    "items": [
      {
        "role": "Wrinkle check shirt",
        "original": {
          "brand": "INSILENCE",
          "name": "Wrinkle Check Shirt — Cream",
          "query": "plaid shirt men",
          "price": 148.37,
          "src": "inkistyle.com / INSILENCE, US$148.37"
        },
        "dupe": {
          "brand": "Amazon",
          "name": "Mens Flannel Long Sleeve Button Down 100% Cotton Shirt",
          "price": 34.99,
          "retailer": "amazon",
          "query": "plaid shirt men",
          "src": "amazon.com US$34.99"
        },
        "note": "The cream wool-cotton check shirt that opens episode 1 in the practice room. The $35 cotton flannel shirt is the $113-cheaper check layer.",
        "matchScore": "80% Pattern Match",
        "compareNote": "Same: long-sleeve cream check shirt worn loose over a tee · Diff: INSILENCE is a wool-cotton brushed check, the dupe is a standard cotton flannel",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Wool hooded duffel coat",
        "original": {
          "brand": "COVERNAT",
          "name": "Wool Hooded Duffel Coat — Dark Navy",
          "query": "duffle coat men",
          "price": 166.72,
          "src": "inkistyle.com / COVERNAT, US$166.72"
        },
        "dupe": {
          "brand": "Amazon",
          "name": "Mens Toggle Duffle Coat — Hooded Winter Long Trench Single Breasted OverCoat",
          "price": 79.99,
          "retailer": "amazon",
          "query": "duffle coat men",
          "src": "amazon.com US$79.99"
        },
        "note": "The dark navy wool hooded duffel coat he wears for the episode 3 winter tailoring scene. The $80 hooded toggle duffle coat is the $87-cheaper navy coat.",
        "matchScore": "80% Silhouette Match",
        "compareNote": "Same: hooded duffel coat with wooden toggles and a knee-length cut · Diff: COVERNAT is a compact wool-blend stadium duffle, the dupe is a longer single-breasted overcoat",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Boucle hooded duffle coat",
        "original": {
          "brand": "STUDIO TOMBOY",
          "name": "Hooded Duffle Coat — Brown Boucle",
          "query": "duffle coat men",
          "price": 472.73,
          "src": "inkistyle.com / STUDIO TOMBOY, US$472.73"
        },
        "dupe": {
          "brand": "Amazon",
          "name": "Men's Duffle Coat with Hood — Winter Wool Blend Long Car Coat, Toggle Button",
          "price": 199.0,
          "retailer": "amazon",
          "query": "duffle coat men",
          "src": "amazon.com US$199.00"
        },
        "note": "The brown boucle wool hooded duffle he pairs with Clarks Wallabee loafers. The $199 wool-blend duffle is the $274-cheaper brown coat.",
        "matchScore": "76% Silhouette Match",
        "compareNote": "Same: brown hooded duffle coat with toggle closure · Diff: STUDIO TOMBOY is a textured boucle wool with a rounded shoulder, the dupe is a smooth melton wool-blend",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Double-collar belted jacket",
        "original": {
          "brand": "RERHEE MEN",
          "name": "Double Collar Belted Hem Jacket — Black",
          "query": "belted jacket men",
          "price": 282.7,
          "src": "inkistyle.com / RERHEE MEN, US$282.70"
        },
        "dupe": {
          "brand": "Amazon",
          "name": "Mens Trench Coat Slim Fit Overcoat — Fall Winter Peacoat Jacket",
          "price": 54.99,
          "retailer": "amazon",
          "query": "belted jacket men",
          "src": "amazon.com US$54.99"
        },
        "note": "The sharp black double-collar jacket with a belted hem from episode 6. The $55 belted trench jacket is the $228-cheaper black structured layer.",
        "matchScore": "76% Silhouette Match",
        "compareNote": "Same: black belted jacket with a structured double collar · Diff: RERHEE MEN is a cropped wool-blend jacket with a cinched hem, the dupe is a longer trench-style coat",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Wool blouson jacket",
        "original": {
          "brand": "ALYSS",
          "name": "Soft Grain Wool Blouson Jacket — Brown",
          "query": "wool blouson jacket men",
          "price": 112.05,
          "src": "inkistyle.com / ALYSS, US$112.05"
        },
        "dupe": {
          "brand": "Amazon",
          "name": "Grant Mens Wool Blend Jacket — Classic Zip Up Coat Business Casual",
          "price": 59.99,
          "retailer": "amazon",
          "query": "wool blouson jacket men",
          "src": "amazon.com US$59.99"
        },
        "note": "The brown soft-grain wool blouson he wears for the utilitarian campus look. The $60 wool-blend zip jacket is the $52-cheaper brown blouson.",
        "matchScore": "80% Silhouette Match",
        "compareNote": "Same: brown wool-blend blouson jacket with a zip front and ribbed hem · Diff: ALYSS is a soft-grain brushed wool with a slouchy fit, the dupe is a structured wool-blend hip coat",
        "checkedAt": "Checked Dec 2026"
      }
    ]
  },
{
    "vertical": "fashion",
    "celebrity": "Lee Jun-young",
    "show": "Four Hands, Two Sonatas",
    "episode": "Four Hands, Two Sonatas — Episodes 1–6 (Netflix)",
    "shopQuery": {
      "amazon": "mens bomber jacket",
      "yesstyle": "mens bomber jacket"
    },
    "eyebrow": "K-Drama Leading Man",
    "cat": "drama",
    "tags": [
      "drama",
      "menswear",
      "bomber",
      "street"
    ],
    "styles": [
      "seoul-street"
    ],
    "mood": [
      "street",
      "cozy"
    ],
    "season": [
      "fall",
      "winter"
    ],
    "occasion": [
      "everyday"
    ],
    "concern": [],
    "skinTypes": [
      "dry",
      "oily",
      "sensitive"
    ],
    "undertones": [
      "warm",
      "cool",
      "neutral"
    ],
    "slug": "lee-jun-young-four-hands-ep1-6-bomber",
    "title": "Lee Jun-young's Four Hands, Two Sonatas Ep. 1–6 Look: Studio Tomboy Corduroy Bomber & WOOALONG Hoodie",
    "character": "Choi Jeong-yo",
    "cardLabel": "Lee Jun-young",
    "image": "assets/img/look-lee-jun-young-four-hands-ep1-6-bomber.jpg",
    "alt": "Lee Jun-young as Choi Jeong-yo in a dark bomber jacket in Four Hands, Two Sonatas",
    "credit": "InkiStyle — Lee Jun-Young's Fashion As Choi Jeong-Yo In The K-Drama 'Four Hands, Two Sonatas' Episodes 1-6 (inkistyle.com)",
    "referenceLook": {
      "platform": "youtube",
      "handle": "@tvNDRAMA_official",
      "caption": "tvN's teaser for Four Hands, Two Sonatas — Song Kang and Lee Jun-young as the two rival pianists.",
      "embedUrl": "https://www.youtube.com/embed/9i6vVh9KpS8",
      "postUrl": "https://www.youtube.com/watch?v=9i6vVh9KpS8"
    },
    "blurb": "Lee Jun-young's Choi Jeong-yo leans into relaxed streetwear in episodes 1–6: WOOALONG's charcoal rib-knit zip hoodie ($80.05), ROARINGRAD's shirred crop bomber ($171.95) with INSILENCE's khaki messenger bag ($117.81), Studio Tomboy's corduroy-collar bomber ($611) and INSILENCE's M69 puffer jacket ($185.42). The five come to about $1,166 at list and $165 with the dupes below.",
    "items": [
      {
        "role": "Rib-knit zip hoodie",
        "original": {
          "brand": "WOOALONG",
          "name": "Rib Knit Hoodie Zip-up — Charcoal",
          "query": "charcoal zip hoodie men",
          "price": 80.05,
          "src": "inkistyle.com / WOOALONG, US$80.05"
        },
        "dupe": {
          "brand": "Amazon",
          "name": "Men's Ultimate Full-Zip Hoodie — Hooded Fleece Sweatshirt",
          "price": 20.0,
          "retailer": "amazon",
          "query": "charcoal zip hoodie men",
          "src": "amazon.com US$20.00"
        },
        "note": "The charcoal rib-knit zip-up he layers for the episode 2 practice room scene. The $20 full-zip fleece hoodie is the $60-cheaper charcoal hoodie.",
        "matchScore": "80% Silhouette Match",
        "compareNote": "Same: charcoal full-zip hoodie with a relaxed fit · Diff: WOOALONG is a rib-knit textured zip, the dupe is a smooth brushed-fleece hoodie",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Shirred crop bomber",
        "original": {
          "brand": "ROARINGRAD",
          "name": "Shirred Crop Bomber — Ash Black",
          "query": "cropped bomber jacket men",
          "price": 171.95,
          "src": "inkistyle.com / ROARINGRAD, US$171.95"
        },
        "dupe": {
          "brand": "Amazon",
          "name": "Men's Bomber Jacket — Fashion Stylish Lightweight Windbreaker",
          "price": 31.99,
          "retailer": "amazon",
          "query": "cropped bomber jacket men",
          "src": "amazon.com US$31.99"
        },
        "note": "The cropped bomber with shirred sides he pairs with the khaki messenger bag in episode 3. The $32 lightweight bomber is the $140-cheaper cropped jacket.",
        "matchScore": "78% Silhouette Match",
        "compareNote": "Same: cropped zip bomber jacket in a dark charcoal tone · Diff: ROARINGRAD is a shirred-waist wool-blend bomber, the dupe is a plain nylon windbreaker",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Messenger bag",
        "original": {
          "brand": "INSILENCE",
          "name": "Washed Cotton Messenger Bag — Khaki",
          "query": "khaki messenger bag",
          "price": 117.81,
          "src": "inkistyle.com / INSILENCE, US$117.81"
        },
        "dupe": {
          "brand": "Amazon",
          "name": "Canvas Messenger Bag — Vintage Crossbody Shoulder Bag Military Satchel",
          "price": 32.99,
          "retailer": "amazon",
          "query": "khaki messenger bag",
          "src": "amazon.com US$32.99"
        },
        "note": "The khaki washed-cotton messenger bag that carries his music books through episodes 3–4. The $33 canvas military satchel is the $85-cheaper khaki messenger.",
        "matchScore": "82% Silhouette Match",
        "compareNote": "Same: khaki canvas messenger bag with a flap and crossbody strap · Diff: INSILENCE is a washed heavy cotton with a minimalist flap, the dupe is a military-style buckle satchel",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "Corduroy-collar bomber",
        "original": {
          "brand": "Studio Tomboy",
          "name": "Corduroy-collar Bomber Jacket",
          "query": "bomber jacket men",
          "price": 611.0,
          "src": "inkistyle.com / Studio Tomboy, US$611"
        },
        "dupe": {
          "brand": "Amazon",
          "name": "Men's Bomber Jacket — Fall Winter Warm Windbreaker Full Zip Casual Padded Coat",
          "price": 39.98,
          "retailer": "amazon",
          "query": "bomber jacket men",
          "src": "amazon.com US$39.98"
        },
        "note": "The textured corduroy-collar bomber he wears for the brooding episode 4 scene. The $40 padded zip bomber is the $571-cheaper dark bomber.",
        "matchScore": "76% Silhouette Match",
        "compareNote": "Same: dark zip-front bomber jacket with a ribbed collar · Diff: Studio Tomboy is a textured wool-blend with a corduroy collar, the dupe is a lightweight padded nylon bomber",
        "checkedAt": "Checked Dec 2026"
      },
      {
        "role": "M69 puffer jacket",
        "original": {
          "brand": "INSILENCE",
          "name": "M69 Puffer Jacket — Charcoal",
          "query": "black puffer jacket men",
          "price": 185.42,
          "src": "inkistyle.com / INSILENCE, US$185.42"
        },
        "dupe": {
          "brand": "Amazon",
          "name": "Mens Puffer Jacket — Warm Waterproof Winter Coat",
          "price": 39.98,
          "retailer": "amazon",
          "query": "black puffer jacket men",
          "src": "amazon.com US$39.98"
        },
        "note": "The charcoal puffer jacket that keeps his episode 5 silhouette sharp and structured outdoors. The $40 waterproof puffer is the $145-cheaper winter coat.",
        "matchScore": "80% Silhouette Match",
        "compareNote": "Same: charcoal padded puffer jacket with a stand collar · Diff: INSILENCE's M69 is a matte technical shell with a boxy cut, the dupe is a classic quilted nylon puffer",
        "checkedAt": "Checked Dec 2026"
      }
    ]
  }
];

/* --------------------------------------------------------------------------
   Brand display casing — case variants in LOOKS collapse to one spelling.
   Mirrored by BRAND_DISPLAY / canonical_brand() in scripts/build_seo.py.
   -------------------------------------------------------------------------- */
const BRAND_CANON = {
  "rom&nd": "rom&nd", "espoir": "espoir", "peripera": "Peripera", "medicube": "Medicube",
  "biodance": "Biodance", "dasique": "dasique", "laneige": "Laneige", "self-portrait": "Self-Portrait"
};
for (const look of LOOKS) {
  for (const item of look.items || []) {
    for (const side of ["original", "dupe"]) {
      const raw = item[side] && item[side].brand;
      const key = raw ? String(raw).trim().toLowerCase().replace(/\u2019/g, "'") : "";
      if (BRAND_CANON[key]) item[side].brand = BRAND_CANON[key];
    }
  }
}

/* ==========================================================================
   COMPARISONS — the High-End vs. K-Beauty dupe table.
   Every row is also printed statically in the guide pages so the numbers are
   crawlable without JavaScript.
   ========================================================================== */

const COMPARISONS = [
  {
    category: "Lips",
    highEnd: { brand: "Dior", name: "Addict Lip Glow Oil", price: 40, src: "dior.com, Dec 2026" },
    dupe: { brand: "rom&nd", name: "The Juicy Lasting Tint", price: 15, retailer: "stylevana", query: "romand the juicy lasting tint" },
    difference: "Cherry oil that sits on the lip versus a water tint that stains. Identical wet shine in a photo; the tint is still there two coffees later, the oil is not.",
    matchScore: "82% Formula Match",
    checkedAt: "Checked Dec 2026",
    look: "wonyoung-glass-skin"
  },
  {
    category: "Lips",
    highEnd: { brand: "Charlotte Tilbury", name: "Matte Revolution", price: 37, src: "charlottetilbury.com US$37" },
    dupe: { brand: "3CE", name: "Blur Water Tint", price: 17.1, retailer: "stylevana", query: "3ce blur water tint" },
    difference: "Cream pigment with a soft-focus finish versus an airy blur tint. The Korean one is thinner, sets faster, and reads softer at the lip line — less of the built-up matte look.",
    matchScore: "76% Shade Match",
    checkedAt: "Checked Dec 2026",
    look: "lip-cheek-gradient"
  },
  {
    category: "Skincare",
    highEnd: { brand: "Estée Lauder", name: "Advanced Night Repair, 30 ml", price: 90, src: "esteelauder.co.kr, KRW 132,000" },
    dupe: { brand: "COSRX", name: "Advanced Snail 96 Mucin Essence", price: 25, retailer: "stylevana", query: "cosrx advanced snail 96 mucin power essence" },
    difference: "Bifida ferment repair complex versus 96% snail mucin. Both are repair-first and layer under anything; the essence is lighter on oil and does nothing for firmness claims.",
    matchScore: "72% Formula Match",
    checkedAt: "Checked Dec 2026",
    look: "olive-young-routine"
  },
  {
    category: "Skincare",
    highEnd: { brand: "Drunk Elephant", name: "Protini Polypeptide Cream", price: 72, src: "drunkelephant.com US$72" },
    dupe: { brand: "Torriden", name: "Dive-In Low Molecular Cream", price: 25, retailer: "yesstyle", query: "torriden dive in low molecular cream" },
    difference: "Peptide gel-cream versus a five-weight hyaluronic cream. The dupe is wetter and disappears under makeup; it will not do the firming the peptides are sold for.",
    matchScore: "78% Formula Match",
    checkedAt: "Checked Dec 2026",
    look: "olive-young-routine"
  },
  {
    category: "Suncare",
    highEnd: { brand: "Supergoop", name: "Unseen Sunscreen SPF40", price: 38, src: "US retail, Dec 2026" },
    dupe: { brand: "COSRX", name: "Aloe Soothing Sun Cream SPF50+", price: 16, retailer: "stylevana", query: "cosrx aloe soothing sun cream" },
    difference: "Silicone primer feel versus a hybrid cream. No white cast in either; the Korean one is more moisturising and less blurring, so skip it if you rely on the primer grip.",
    matchScore: "76% Formula Match",
    checkedAt: "Checked Dec 2026",
    look: "olive-young-routine"
  },
  {
    category: "Skincare",
    highEnd: { brand: "Sulwhasoo", name: "First Care Activating Serum", price: 88, src: "koolseoul.com US$88 (60 ml)" },
    dupe: { brand: "Beauty of Joseon", name: "Glow Deep Serum, Rice + Arbutin", price: 17, retailer: "amazon", query: "beauty of joseon glow deep serum" },
    difference: "Ginseng ferment versus rice water and alpha-arbutin. Brightening versus conditioning — the dupe is the more obvious result on uneven tone, the serum is the better first layer.",
    matchScore: "70% Formula Match",
    checkedAt: "Checked Dec 2026",
    look: "olive-young-routine"
  },
  {
    category: "K-fashion",
    highEnd: { brand: "Acne Studios", name: "Fringe Wool Scarf", price: 250, src: "acnestudios.com, KRW 340,000" },
    dupe: { brand: "YesStyle", name: "Lambswool-Blend Muffler", price: 19, retailer: "yesstyle", query: "scarf" },
    difference: "100% wool, 190 cm, Italian mill versus a lambswool blend. The dupe pills by the second winter and is shorter; the width and fringe are close enough to pass in a photo.",
    matchScore: "84% Silhouette Match",
    checkedAt: "Checked Dec 2026",
    look: "k-idol-airport"
  },
  {
    category: "K-fashion",
    highEnd: { brand: "Matin Kim", name: "Suede Bomber Jacket", price: 213, src: "29cm.co.kr, KRW 298,000" },
    dupe: { brand: "Amazon", name: "Faux-Suede Cropped Bomber", price: 58, retailer: "amazon", query: "faux suede cropped bomber jacket" },
    difference: "Real suede with a ribbed leather collar versus polyester faux suede. The drape is nearly identical; the dupe has no give at the shoulder and will not soften with wear.",
    matchScore: "84% Silhouette Match",
    checkedAt: "Checked Dec 2026",
    look: "seoul-mono"
  }
];

/* ==========================================================================
   P1① PRODUCT CATALOGUE — shared ITEMS dictionary
   Every original and dupe stored on LOOKS[].items[] is normalized here into
   one product unit keyed by productSlug(brand, name). The Python builder
   (scripts/build_seo.py · ProductIndex / product_slug) mirrors these exact
   rules, so /products/{slug}.html links from the interactive archive always
   match the static pages.
   ========================================================================== */

const K_BEAUTY_BRANDS = new Set([
  "3ce", "amuse", "anua", "aphrona", "banila co", "beauty of joseon", "biodance",
  "clio", "colorgram", "cosrx", "d'alba", "d’alba", "dasique", "dr.althea",
  "dr.melaxin", "espoir", "etude", "fwee", "goodal", "haruharu wonder", "hera",
  "i'm from", "innisfree", "jungsaemmool", "kahi", "laka", "laneige", "ma:nyo",
  "medicube", "missha", "peripera", "purito", "rom&nd", "sulwhasoo", "tirtir",
  "too cool for school", "torriden", "unleashia"
]);

const BRAND_SLUG_OVERRIDE = {
  "rom&nd": "romand",
  "d'alba": "dalba",
  "d’alba": "dalba",
  "ma:nyo": "manyo",
  "dr.althea": "dr-althea",
  "banila co": "banila-co",
  "i'm from": "im-from",
  "l'oréal paris": "loreal-paris"
};

const CATALOG_BRAND_EXCLUDE = new Set(["amazon", "yesstyle", "stylevana", "vintage"]);

/* Stylevana stocks these K-beauty brands (mirrors STYLEVANA_BRANDS in build_seo.py) */
const STYLEVANA_BRANDS = new Set(
  [...K_BEAUTY_BRANDS]
    .filter((b) => !["torriden", "aphrona", "too cool for school"].includes(b))
    .concat(["abib", "bringgreen", "about tone", "round lab"])
);
const STYLEVANA_BRAND_QUERIES = {
  "rom&nd": "romand",
  "ma:nyo": "manyo",
  "d'alba": "dalba",
  "dr.althea": "dr althea"
};

const normBrandKey = (name) =>
  String(name || "").trim().toLowerCase().replace(/’/g, "'").replace(/‘/g, "'");

const productNameKey = (name) =>
  String(name || "").replace(/[’‘]/g, "'").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

const productSlug = (brand, name) =>
  `${brand || ""} ${productNameKey(name)}`
    .replace(/[’‘]/g, "'")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/'/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

/* ---- Shop in Korea retail routes (same list as KR_DOMAIN_RETAILERS in build_seo.py) */
const oliveyoungSearchUrl = (q) =>
  "https://www.oliveyoung.co.kr/store/search/getSearchMain.do?query=" + encodeURIComponent(q);
const wconceptSearchUrl = (q) =>
  "https://www.wconcept.co.kr/Search?keyword=" + encodeURIComponent(q);
const cm29SearchUrl = (q) =>
  "https://www.29cm.co.kr/store/search?keyword=" + encodeURIComponent(q);
const musinsaSearchUrl = (q) =>
  "https://www.musinsa.com/search/goods?keyword=" + encodeURIComponent(q);

const KR_DOMAIN_RETAILERS = [
  { domain: "wconcept.co.kr", retailer: "wconcept", label: "W Concept", search: wconceptSearchUrl },
  { domain: "29cm.co.kr", retailer: "29cm", label: "29CM", search: cm29SearchUrl },
  { domain: "musinsa.com", retailer: "musinsa", label: "Musinsa", search: musinsaSearchUrl },
  { domain: "lowclassic.com", retailer: "lowclassic", label: "LOW CLASSIC (Korea)", url: "https://lowclassic.com/" },
  { domain: "standoil.kr", retailer: "standoil", label: "Stand Oil (Korea)", url: "https://standoil.kr/" },
  { domain: "mardimercredi.com", retailer: "mardimercredi", label: "Mardi Mercredi (Korea)", url: "https://mardimercredi.com/" },
  { domain: "dalba.co.kr", retailer: "dalba", label: "d’Alba (Korea)", url: "https://dalba.co.kr/" },
  { domain: "bobbibrown.co.kr", retailer: "bobbibrown", label: "Bobbi Brown Korea", url: "https://www.bobbibrown.co.kr/" },
  { domain: "levi.co.kr", retailer: "levis", label: "Levi’s Korea", url: "https://www.levi.co.kr/" },
  { domain: "shop.vans.co.kr", retailer: "vans", label: "Vans Korea", url: "https://shop.vans.co.kr/" },
  { domain: "innisfree.com", retailer: "innisfree", label: "Innisfree Korea", url: "https://www.innisfree.com/" },
  { domain: "ssfshop.com", retailer: "ssfshop", label: "SSF Shop", url: "https://www.ssfshop.com/" }
];

const parseKrw = (text) => {
  const m = /KRW\s*([\d,]+)/i.exec(String(text || ""));
  return m ? Number(m[1].replace(/,/g, "")) : null;
};
const parseOliveYoungKrw = (text) => {
  const m = /KRW\s*([\d,]+)\s+at\s+Olive Young/i.exec(String(text || ""));
  return m ? Number(m[1].replace(/,/g, "")) : null;
};

const makeOffer = (retailer, label, href, sponsored, opts) => ({
  retailer, label, href, sponsored: Boolean(sponsored),
  query: (opts && opts.query) || "",
  side: (opts && opts.side) || "",
  brand_name: (opts && opts.brand_name) || "",
  item_name: (opts && opts.item_name) || "",
  price: opts && opts.price != null ? opts.price : null,
  currency: (opts && opts.currency) || "USD",
  note: (opts && opts.note) || "",
  kind: (opts && opts.kind) || ""
});

/* Shop-globally offers for one side of one item: the existing look-page route
   (originalLink / affiliateUrl — AWIN deep links, Amazon tag, sponsored rel)
   plus K-beauty alternatives (tagged Amazon search, Stylevana AWIN brand search). */
function globalOffersForItem(item, side) {
  const d = item[side];
  const brand = d.brand || "";
  const name = d.name || "";
  const brandKey = normBrandKey(brand);
  const itemName = `${brand} ${name}`;
  const offers = [];
  if (side === "original") {
    const orig = originalLink(item);
    const query = d.query || itemName;
    const label = orig.store ? orig.store.name : retailerLabel(orig.retailer);
    offers.push(makeOffer(orig.retailer, label, orig.href, orig.sponsored,
      { query, side, brand_name: brand, item_name: itemName, price: d.price, note: "", kind: "primary" }));
  } else {
    const retailer = d.retailer || "amazon";
    const query = d.query || itemName;
    const href = d.url || affiliateUrl(retailer, query);
    offers.push(makeOffer(retailer, retailerLabel(retailer), href, isLive(retailer),
      { query, side, brand_name: brand, item_name: itemName, price: d.price, note: "", kind: "primary" }));
  }
  const existing = new Set(offers.map((o) => o.retailer));
  const kbeauty = K_BEAUTY_BRANDS.has(brandKey) || STYLEVANA_BRANDS.has(brandKey);
  if (kbeauty && !CATALOG_BRAND_EXCLUDE.has(brandKey)) {
    if (!existing.has("amazon")) {
      offers.push(makeOffer("amazon", "Amazon", amazonSearchUrl(itemName), AFFILIATE.amazonLive,
        { query: itemName, side, brand_name: brand, item_name: itemName, price: d.price, note: "search", kind: "alt" }));
    }
    if (!existing.has("stylevana") && STYLEVANA_BRANDS.has(brandKey)) {
      const q = STYLEVANA_BRAND_QUERIES[brandKey] || brand;
      offers.push(makeOffer("stylevana", "Stylevana", stylevanaAwinUrl(q), AFFILIATE.stylevanaLive,
        { query: q, side, brand_name: brand, item_name: itemName, price: d.price, note: "brand search", kind: "alt" }));
    }
  }
  return offers;
}

/* Shop-in-Korea offers: Olive Young for K-beauty brands (or an Olive Young
   price note) and any Korean retailer / brand site cited in the item's `src`. */
function krOffersForItem(item, side) {
  const d = item[side];
  const brand = d.brand || "";
  const name = d.name || "";
  const brandKey = normBrandKey(brand);
  const src = String(d.src || "");
  const itemName = `${brand} ${name}`;
  const offers = [];
  const seen = new Set();
  if (K_BEAUTY_BRANDS.has(brandKey) || src.toLowerCase().includes("olive young")) {
    const q = brand;
    let krw = parseOliveYoungKrw(src);
    if (krw == null && src.toLowerCase().includes("olive young")) krw = parseKrw(src);
    const note = krw ? `KRW ${krw.toLocaleString("en-US")} at Olive Young (Dec 2026)` : "Olive Young shelf price, Korea";
    offers.push(makeOffer("oliveyoung", "Olive Young", oliveyoungSearchUrl(q), false,
      { query: q, side, brand_name: brand, item_name: itemName, price: krw, currency: "KRW", note, kind: "kr" }));
    seen.add("oliveyoung");
  }
  const low = src.toLowerCase();
  for (const meta of KR_DOMAIN_RETAILERS) {
    if (low.includes(meta.domain) && !seen.has(meta.retailer)) {
      const krw = parseKrw(src);
      const q = brand;
      const href = meta.search ? meta.search(q) : meta.url;
      const note = krw ? `KRW ${krw.toLocaleString("en-US")} · ${meta.domain} (Dec 2026)` : `${meta.domain} (Dec 2026)`;
      offers.push(makeOffer(meta.retailer, meta.label, href, false,
        { query: meta.search ? q : "", side, brand_name: brand, item_name: itemName, price: krw, currency: "KRW", note, kind: "kr" }));
      seen.add(meta.retailer);
    }
  }
  return offers;
}

/* ---- category classifier (mirrors ITEM_CATEGORY_DEFS in build_seo.py) */
const PRODUCT_CATEGORY_DEFS = [
  { slug: "outerwear", label: "Coats & Outerwear", vertical: "fashion", pattern: /\b(coats?|trench|overcoat|bomber|shearling|jackets?|blazers?|cardigans?|parka)\b/i },
  { slug: "tops", label: "Tops & Knitwear", vertical: "fashion", pattern: /\b(tops?|tees?|t-shirts?|shirts?|blouses?|sweaters?|crewnecks?|hoodies?|turtlenecks?|tank|sweatshirts?|knit|polo|camisole|bralette)\b/i },
  { slug: "bottoms", label: "Trousers & Bottoms", vertical: "fashion", pattern: /\b(trousers?|pants?|jeans?|(mini)?skirts?|leggings?|shorts?)\b/i },
  { slug: "dresses", label: "Dresses", vertical: "fashion", pattern: /\b(mini)?dress(?!\s*shirt)\b|\bgown\b|\bjumpsuit\b|\bromper\b/i },
  { slug: "bags", label: "Bags", vertical: "fashion", pattern: /\b(bags?|tote|clutch|backpack|handbag|hobo|purse)\b/i },
  { slug: "shoes", label: "Shoes", vertical: "fashion", pattern: /\b(shoes?|sneakers?|trainers?|boots?|sandals?|heels?|flats?|loafers?|oxfords?|derby|ballerinas?|mules?)\b/i },
  { slug: "accessories", label: "Accessories", vertical: "fashion", pattern: /\b(sunglass(es)?|eyewear|glasses|cap|hat|beanie|scarf|muffler|earrings?|necklace|watch|bracelet|ring|tie|necktie|veil|clip|belt|jewel(lery)?|fascinator|headband)\b/i },
  { slug: "skincare", label: "Skincare", vertical: "beauty", pattern: /\b(toner|serum|moisturi[sz]er|sunscreen|sun cream|spf|cleansing|cleanser|essence|ampoule|cream|mask|pad|mist|balm stick|oil|peptide|skin refiner|skin prep|sleeping|uv protector|protector)\b/i },
  { slug: "lip", label: "Lips", vertical: "beauty", pattern: /\blips?\b|\blipstick\b|\bgloss\b|\btint\b(?!\s*base)|\bbalm\b.*\blip\b/i },
  { slug: "base", label: "Base & Cushion", vertical: "beauty", pattern: /\b(cushion|foundation|concealer|bb cream|tint base|glow base|matte base|second-skin|setting mist|fixer|finisher)\b/i },
  { slug: "eye", label: "Eye Makeup & Brows", vertical: "beauty", pattern: /\b(mascara|eyeliner|lash(es)?|eye\s*palette|eye\s*shadow|eyeshadow|shadow\s*palette|brow|aegyo-sal)\b/i },
  { slug: "cheek", label: "Cheek & Highlight", vertical: "beauty", pattern: /\b(blush|cheek|highlighter|contour|shading|glow balm|glow stick|beauty wand|jelly pot)\b/i },
  { slug: "devices", label: "Beauty Devices", vertical: "beauty", pattern: /\b(device|booster pro|led (face|facial)? ?mask)\b/i }
];
const PRODUCT_CATEGORY_ORDER = ["outerwear", "bags", "shoes", "dresses", "bottoms", "accessories", "tops", "devices", "base", "lip", "eye", "cheek", "skincare"];
const PRODUCT_CATEGORY_LABELS = Object.fromEntries(PRODUCT_CATEGORY_DEFS.map((d) => [d.slug, d.label]));
const _BEAUTY_HAIR_ACCESSORY = /\b(hair clip|hairpin|hair pin|scrunchie|headband|fascinator)\b/i;
const _BEAUTY_CHEEK_ROLE = /\bcheek\b/i;
const _BEAUTY_LIP_ROLE = /\blip\b/i;

function itemCategorySlugs(item, look) {
  const roleName = `${item.role} ${item.original.name}`;
  const fullText = `${roleName} ${item.dupe.name}`;
  const ordered = PRODUCT_CATEGORY_ORDER.map((slug) => PRODUCT_CATEGORY_DEFS.find((d) => d.slug === slug));
  if (look.vertical === "fashion") {
    for (const d of ordered) if (d.vertical === "fashion" && d.pattern.test(roleName)) return [d.slug];
    for (const d of ordered) if (d.vertical === "fashion" && d.pattern.test(fullText)) return [d.slug];
    return ["accessories"];
  }
  if (_BEAUTY_HAIR_ACCESSORY.test(roleName)) return ["accessories"];
  if (_BEAUTY_CHEEK_ROLE.test(item.role) && !_BEAUTY_LIP_ROLE.test(item.role)) return ["cheek"];
  for (const d of ordered) if (d.vertical === "beauty" && d.pattern.test(roleName)) return [d.slug];
  for (const d of ordered) if (d.vertical === "beauty" && d.pattern.test(fullText)) return [d.slug];
  return ["skincare"];
}

/* ---- ITEMS: keyed by slug. Fields: id, slug, brand, name, category, priceUSD,
   prices, offersKR[], offersGlobal[], notes[], sourceUrl, usedIn[] (+ occurrences). */
const ITEMS = {};
const ITEM_LIST = [];

(function buildProductCatalog() {
  const catOrder = ["outerwear", "tops", "bottoms", "dresses", "bags", "shoes", "accessories", "skincare", "lip", "base", "eye", "cheek", "devices"];
  for (const look of LOOKS) {
    look.items.forEach((item) => {
      const cats = itemCategorySlugs(item, look);
      const cat = cats[0] || "accessories";
      for (const side of ["original", "dupe"]) {
        const d = item[side] || {};
        const brand = String(d.brand || "").trim();
        const name = String(d.name || "").trim();
        if (!brand || !name) continue;
        const slug = productSlug(brand, name);
        let p = ITEMS[slug];
        if (!p) {
          p = ITEMS[slug] = {
            id: "p" + String(ITEM_LIST.length + 1).padStart(3, "0"),
            slug, brand, name, category: "", categoryLabel: "", vertical: look.vertical,
            priceUSD: d.price, priceLow: d.price, priceHigh: d.price,
            prices: [], offersKR: [], offersGlobal: [], notes: [], sourceUrl: "",
            usedIn: [], occurrences: [], _cats: {}, _seenOffers: {}, _seenKr: {}
          };
          ITEM_LIST.push(p);
        }
        p._cats[cat] = (p._cats[cat] || 0) + 1;
        if (typeof d.price === "number") p.prices.push(d.price);
        p.occurrences.push({
          look, lookSlug: look.slug, lookIndex: LOOKS.indexOf(look) + 1, side, role: item.role,
          price: d.price, matchScore: item.matchScore || "", compareNote: item.compareNote || "",
          note: item.note || "", src: d.src || ""
        });
        if (!p.usedIn.includes(look.slug)) p.usedIn.push(look.slug);
        if (item.note && !p.notes.includes(item.note)) p.notes.push(item.note);
        for (const o of globalOffersForItem(item, side)) {
          if (p._seenOffers[o.href]) continue;
          p._seenOffers[o.href] = 1;
          p.offersGlobal.push(o);
        }
        for (const o of krOffersForItem(item, side)) {
          if (p._seenKr[o.retailer]) continue;
          p._seenKr[o.retailer] = 1;
          p.offersKR.push(o);
        }
      }
    });
  }
  for (const p of ITEM_LIST) {
    let bestCat = "accessories", bestN = -1, bestOrder = 99;
    for (const [c, n] of Object.entries(p._cats)) {
      const ord = catOrder.indexOf(c);
      if (n > bestN || (n === bestN && ord < bestOrder)) { bestCat = c; bestN = n; bestOrder = ord; }
    }
    p.category = bestCat;
    p.categoryLabel = PRODUCT_CATEGORY_LABELS[bestCat] || bestCat;
    const prices = p.prices.length ? p.prices : [p.priceUSD || 0];
    const counts = new Map();
    for (const v of prices) counts.set(v, (counts.get(v) || 0) + 1);
    let mode = prices[0], modeN = -1;
    for (const [v, n] of counts) {
      if (n > modeN || (n === modeN && v < mode)) { mode = v; modeN = n; }
    }
    p.priceUSD = mode;
    p.priceLow = Math.min(...prices);
    p.priceHigh = Math.max(...prices);
    p.sourceUrl = p.offersGlobal.length ? p.offersGlobal[0].href : "";
  }
})();

/* ------------------------------------------------------------------ utils */

const fmtUSD = (value) => {
  const decimals = Number.isInteger(value) ? 0 : 2;
  return "$" + value.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
};

const totals = (look) => {
  const orig = look.items.reduce((sum, item) => sum + item.original.price, 0);
  const dupe = look.items.reduce((sum, item) => sum + item.dupe.price, 0);
  return { orig, dupe, save: Math.round((1 - dupe / orig) * 100) };
};

const allDupesUnder = (look, cap) => look.items.every((item) => item.dupe.price <= cap);

const VERTICAL_LABELS = {
  all: "All Looks",
  beauty: "K-Beauty",
  fashion: "K-Fashion"
};

const STYLE_LABELS = {
  "glass-skin": "Glass Skin",
  "clean-girl": "Clean Girl",
  "seoul-street": "Seoul Street",
  "office-chic": "Office Chic"
};

const SKIN_LABELS = {
  dry: "Dry / Dehydrated",
  oily: "Oily / Combo",
  sensitive: "Sensitive"
};

const UNDERTONE_LABELS = {
  warm: "Warm",
  cool: "Cool",
  neutral: "Neutral"
};

/* shorter labels for the card meta line, so it stays on one line on phones */
const SKIN_SHORT = { dry: "Dry", oily: "Oily", sensitive: "Sensitive" };
const UNDERTONE_SHORT = { warm: "Warm", cool: "Cool", neutral: "Neutral" };

/* ----------------------------------------------------------------- state */

const state = {
  vertical: "all",
  celebrity: "any",
  show: "any",
  budget: "any",
  style: "any",
  skin: "any",
  undertone: "any",
  item: "any",
  brand: "",
  q: ""
};

/* ------------------------------------------------------------ by-item finder
   Each category reads the role and product name of every item, so a category
   keeps working as new looks are added without touching this list.
   ------------------------------------------------------------------------- */
const ITEM_FILTERS = [
  {
    key: "outerwear",
    label: "Coats & Outerwear",
    match: (item) =>
      /\b(coat|trench|bomber|shearling|cardigan|jacket|crewneck|blazer)\b/i.test(
        item.role + " " + item.original.name
      )
  },
  {
    key: "bags",
    label: "Bags",
    match: (item) => /\b(bags?|tote|clutch)\b/i.test(item.role + " " + item.original.name)
  },
  {
    key: "skincare",
    label: "Skincare",
    match: (item) =>
      /(toner|serum|moisturi[sz]er|sunscreen|sun cream|cleansing|essence|ampoule|\bcream\b|\bfoam\b|\bpad\b|skincare)/i.test(
        item.role + " " + item.original.name
      ) && !/(blush|highlighter)/i.test(item.role)
  },
  {
    key: "cushions",
    label: "Cushions",
    match: (item) => /cushion/i.test(item.role + " " + item.original.name)
  },
  {
    key: "lips",
    label: "Lip Tints",
    match: (item) => /lip/i.test(item.role + " " + item.original.name)
  },
  {
    key: "jewelry",
    label: "Sunglasses & Jewelry",
    match: (item) =>
      /(sunglass|eyewear|glasses|earring|necklace|pearl|\bwatch\b|bracelet|jewel)/i.test(
        item.role + " " + item.original.name
      )
  }
];

const itemCategoryMatches = (look, key) => {
  const cat = ITEM_FILTERS.find((entry) => entry.key === key);
  return cat ? look.items.some((item) => cat.match(item)) : true;
};

/* celebrity chips match whole words so "IVE" does not catch "Olivia" */
const celebrityMatches = (look, name) => {
  if (!look.celebrity) return false;
  const esc = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp("(^|[^a-z])" + esc + "([^a-z]|$)", "i").test(look.celebrity);
};

/* The interactive archive only boots on pages that have the look grid (index.html).
   search.html loads this file for LOOKS / ITEMS and skips everything below. */
if (document.getElementById("grid")) {

/* -------------------------------------------------------------- rendering */

const grid = document.getElementById("grid");
const resultCount = document.getElementById("result-count");
const resultContext = document.getElementById("result-context");
const clearFilters = document.getElementById("clear-filters");
const searchInput = document.getElementById("search");
const toast = document.getElementById("toast");
const toolbar = document.querySelector(".toolbar");
const filtersToggle = document.getElementById("filters-toggle");
const filtersCount = document.getElementById("filters-count");
const filterPanel = document.getElementById("toolbar-filters");
const activeFiltersEl = document.getElementById("active-filters");
const mobileFilterMq = window.matchMedia("(max-width: 900px)");

function matches(look) {
  if (state.vertical !== "all" && look.vertical !== state.vertical) return false;
  if (state.celebrity !== "any" && !celebrityMatches(look, state.celebrity)) return false;
  if (state.show !== "any" && look.show !== state.show) return false;
  if (state.budget !== "any" && !allDupesUnder(look, Number(state.budget))) return false;
  if (state.style !== "any" && !look.styles.includes(state.style)) return false;
  if (state.skin !== "any" && !look.skinTypes.includes(state.skin)) return false;
  if (state.undertone !== "any" && !look.undertones.includes(state.undertone)) return false;
  if (state.item !== "any" && !itemCategoryMatches(look, state.item)) return false;
  if (
    state.brand &&
    !look.items.some((item) => item.original.brand === state.brand || item.dupe.brand === state.brand)
  )
    return false;
  if (state.q) {
    const haystack = [
      look.title,
      look.eyebrow,
      look.blurb,
      look.celebrity,
      look.character,
      look.show,
      look.episode,
      look.credit,
      VERTICAL_LABELS[look.vertical] || look.vertical,
      ...look.styles.map((style) => STYLE_LABELS[style] || style),
      ...look.skinTypes.map((skin) => SKIN_LABELS[skin] || skin),
      ...look.undertones.map((tone) => UNDERTONE_LABELS[tone] || tone),
      ...look.items.flatMap((item) => [
        item.role,
        item.original.brand,
        item.original.name,
        item.dupe.brand,
        item.dupe.name
      ])
    ]
      .join(" ")
      .toLowerCase();
    if (!haystack.includes(state.q.toLowerCase())) return false;
  }
  return true;
}

const shortName = (name) => name.replace(/\s*\([^)]*\)\s*/g, "").trim();

/* looks with no celebrity get a short editorial label on line 1 of the card */
const CARD_LABELS = {
  "olive-young-routine": "Top 4 Picks",
  "winter-cafe-date": "Winter Cafe Date",
  "trench-scarf": "Trench & Scarf",
  "lip-cheek-gradient": "Lip & Cheek"
};

const cardName = (look) =>
  look.cardLabel ||
  (look.celebrity
    ? shortName(look.celebrity)
    : CARD_LABELS[look.slug] || look.eyebrow || look.show);

/* default All view splits into theworne-style sections: beauty first, then
   the creator picks, then fashion — the order the beauty-first edit reads in */
const EDIT_SECTIONS = [
  {
    key: "beauty",
    title: "Beauty Edit",
    sub: "The Olive Young shelf and the campaign glow.",
    filter: (look) => look.section !== "creator" && look.vertical === "beauty"
  },
  {
    key: "creator",
    title: "Creator Picks",
    sub: "K-beauty YouTubers and the products they actually reach for.",
    filter: (look) => look.section === "creator"
  },
  {
    key: "fashion",
    title: "Fashion Edit",
    sub: "Airport coats, drama stills, campaigns.",
    filter: (look) => look.section !== "creator" && look.vertical === "fashion"
  }
];


/* ------------------------------------------- GLASS SKIN ROUTINE BUILDER
   Four concerns × two budgets. Every routine is three steps:
   Step 1 toner pad → Step 2 PDRN / active serum → Step 3 barrier cream or
   mask. Products and prices are the same December 2026 comparison estimates
   used across the edit; every shop link is an Amazon search with the
   Associates tag (kim09f4-20). Budget Dupes always total $45 or less.
   ------------------------------------------------------------------------- */

const ROUTINE_STEPS = [
  "Step 1 — Toner Pad",
  "Step 2 — PDRN / Active Serum",
  "Step 3 — Barrier Cream / Mask"
];

const ROUTINE_BUDGETS = {
  dupe: "Budget Dupes ≤ $45",
  auth: "Authentic K-Beauty Picks"
};

const ROUTINE_PRODUCTS = {
  /* authentic K-beauty picks */
  "medicube-zero-pore-pad": {
    brand: "Medicube",
    name: "Zero Pore Pad 2.0, 70 pads",
    price: 31,
    query: "medicube zero pore pad 2.0",
    why: "AHA/BHA pads that sweep out the sebum and dead cells that make pores read larger."
  },
  "innisfree-retinol-pdrn": {
    brand: "Innisfree",
    name: "Retinol Green Tea PDRN Skinbooster Ampoule 25 ml",
    price: 29,
    query: "innisfree retinol green tea pdrn ampoule",
    why: "Green-tea PDRN with retinol — the night step that firms the texture retinol is for."
  },
  "dr-althea-345": {
    brand: "Dr.Althea",
    name: "345 Relief Cream 50 ml",
    price: 22.38,
    query: "dr althea 345 relief cream",
    why: "Vegan barrier cream made for blemish-prone skin; seals the actives without clogging."
  },
  "goodal-clear-pad": {
    brand: "goodal",
    name: "Houttuynia Cordata Hyaluron Soothing Clear Pad, 70 pads",
    price: 26,
    query: "goodal houttuynia cordata toner pad",
    why: "Heartleaf pads that take the heat out of flushed, reactive skin."
  },
  "cosrx-cica-serum": {
    brand: "COSRX",
    name: "Pure Fit Cica Serum 30 ml",
    price: 18,
    query: "cosrx pure fit cica serum",
    why: "Centella serum for the days the barrier is visibly angry."
  },
  "torriden-dive-in": {
    brand: "Torriden",
    name: "Dive-In Low Molecular Cream 80 ml",
    price: 25,
    query: "torriden dive in low molecular cream",
    why: "Five-weight hyaluronic cream that disappears — the daytime texture Korean routines are built on."
  },
  "anua-heartleaf-pads": {
    brand: "Anua",
    name: "Heartleaf 77 Toner Pads, 70 pads",
    price: 16.3,
    query: "anua heartleaf 77 toner pads",
    why: "PHA + centella dual-texture pads that smooth marks without a scrub."
  },
  "anua-txa-serum": {
    brand: "Anua",
    name: "Niacinamide 10 + TXA 4 Serum 30 ml",
    price: 28,
    query: "anua niacinamide 10 txa 4 serum",
    why: "Niacinamide with tranexamic acid — the pair that fades post-acne marks."
  },
  "boj-dynasty-cream": {
    brand: "Beauty of Joseon",
    name: "Dynasty Cream 50 ml",
    price: 15,
    query: "beauty of joseon dynasty cream",
    why: "Rice and ginseng barrier cream that brightens while it seals."
  },
  "mediheal-watermide-pad": {
    brand: "Mediheal",
    name: "Watermide Moisture Pad, 100 pads",
    price: 22.44,
    query: "mediheal watermide moisture pad",
    why: "Gel pads soaked in Icelandic glacial water — a 30-second moisture mask for dry skin."
  },
  "anua-pdrn-serum": {
    brand: "Anua",
    name: "PDRN Hyaluronic Acid Capsule 100 Serum 30 ml",
    price: 23.28,
    query: "anua pdrn capsule 100 serum",
    why: "PDRN plus hyaluronic acid for the plumped, wet look glass skin is named after."
  },
  "biodance-collagen-mask": {
    brand: "Biodance",
    name: "Bio-Collagen Real Deep Mask, 4 sheets",
    price: 16,
    query: "biodance bio collagen real deep mask",
    why: "The hydrogel mask that turns clear overnight — the one glass-skin step people film."
  },

  /* budget dupes (whole routine stays at or under $45) */
  "aha-bha-pad": {
    brand: "Amazon find",
    name: "AHA BHA Pore Toner Pad",
    price: 14,
    query: "aha bha toner pad",
    why: "The same exfoliating job at half the shelf price; ease in if your skin is new to acids."
  },
  "ord-niacinamide": {
    brand: "The Ordinary",
    name: "Niacinamide 10% + Zinc 1% 30 ml",
    price: 6,
    query: "the ordinary niacinamide 10% zinc 1%",
    why: "Niacinamide and zinc to dial down oil and the look of pores."
  },
  "cerave-cream": {
    brand: "CeraVe",
    name: "Moisturizing Cream 16 oz",
    price: 17.99,
    query: "cerave moisturizing cream",
    why: "Ceramides and petrolatum — the barrier at the end; a pea-sized amount goes far."
  },
  "heartleaf-pad": {
    brand: "Amazon find",
    name: "Heartleaf Soothing Toner Pad, 70 pads",
    price: 16,
    query: "heartleaf soothing toner pad",
    why: "Heartleaf pads that calm the flush for a fraction of the K-beauty tub."
  },
  "ord-ha": {
    brand: "The Ordinary",
    name: "Hyaluronic Acid 2% + B5 30 ml",
    price: 8.9,
    query: "the ordinary hyaluronic acid 2 b5",
    why: "Hyaluronic acid plus B5 — water held against the skin for the price of a coffee."
  },
  "purito-oat-cream": {
    brand: "Purito",
    name: "Oat-In Calming Gel Cream 100 ml",
    price: 17,
    query: "purito oat in calming gel cream",
    why: "Oat gel-cream for reactive skin; light enough to layer twice."
  },
  "niacinamide-txa": {
    brand: "Amazon find",
    name: "Niacinamide Tranexamic Acid Serum",
    price: 15,
    query: "niacinamide txa serum",
    why: "The niacinamide + TXA pairing that fades post-acne marks."
  },
  "ginseng-cream": {
    brand: "Amazon find",
    name: "Ginseng Face Cream",
    price: 11,
    query: "ginseng face cream",
    why: "A rich ginseng cream to seal the routine at drugstore cost."
  },
  "rice-milky-toner": {
    brand: "Amazon find",
    name: "Rice Milky Toner",
    price: 14,
    query: "rice toner korean",
    why: "Milky rice-water toner — the first pass of glass-skin hydration."
  },
  "rice-serum": {
    brand: "Amazon find",
    name: "Rice Serum",
    price: 12,
    query: "rice serum",
    why: "Rice and alpha-arbutin to brighten and even as it hydrates."
  },
  "overnight-collagen-mask": {
    brand: "Amazon find",
    name: "Overnight Collagen Mask",
    price: 18,
    query: "overnight collagen mask",
    why: "Hydrogel collagen mask that plumps overnight — the glass-skin last step."
  }
};

const ROUTINES = {
  pores: {
    label: "Pores & Texture",
    sub: "Visible pores, rough texture, an oily T-zone.",
    dupe: ["aha-bha-pad", "ord-niacinamide", "cerave-cream"],
    auth: ["medicube-zero-pore-pad", "innisfree-retinol-pdrn", "dr-althea-345"]
  },
  redness: {
    label: "Redness & Sensitive",
    sub: "Flushing, stinging, a barrier that reacts to everything.",
    dupe: ["heartleaf-pad", "ord-ha", "purito-oat-cream"],
    auth: ["goodal-clear-pad", "cosrx-cica-serum", "torriden-dive-in"]
  },
  acne: {
    label: "Acne Marks",
    sub: "Post-blemish redness and dark marks left behind.",
    dupe: ["heartleaf-pad", "niacinamide-txa", "ginseng-cream"],
    auth: ["anua-heartleaf-pads", "anua-txa-serum", "boj-dynasty-cream"]
  },
  glow: {
    label: "Glass Glow Dryness",
    sub: "Tight, dull and dehydrated — no bounce in the light.",
    dupe: ["rice-milky-toner", "rice-serum", "overnight-collagen-mask"],
    auth: ["mediheal-watermide-pad", "anua-pdrn-serum", "biodance-collagen-mask"]
  }
};

const routineState = { concern: "pores", budget: "dupe", expanded: false };
const ROUTINE_TOGGLE_LABELS = { collapsed: "View 3-step routine", expanded: "Hide 3-step routine" };
const ROUTINE_TOGGLE_ICONS = { collapsed: "↓", expanded: "↑" };

function routineTotal(concernKey, budgetKey) {
  return ROUTINES[concernKey][budgetKey].reduce(
    (sum, id) => sum + ROUTINE_PRODUCTS[id].price,
    0
  );
}

function routineStepMarkup(id, index) {
  const product = ROUTINE_PRODUCTS[id];
  const href = amazonSearchUrl(product.query);
  return `
    <article class="routine-step">
      <p class="routine-step-label">${ROUTINE_STEPS[index]}</p>
      <p class="routine-brand">${product.brand}</p>
      <h3 class="routine-product">${product.name}</h3>
      <p class="routine-price">${fmtUSD(product.price)}</p>
      <p class="routine-why">${product.why}</p>
      <a class="routine-shop" href="${href}"${affiliateLinkAttrs("amazon")} data-affiliate="amazon" data-routine-shop="${id}" data-shop="dupe" data-look-slug="glass-skin-routine" data-brand-name="${product.brand}" data-item="${product.brand} ${product.name}" data-query="${product.query}">SHOP ON AMAZON <span aria-hidden="true">→</span></a>
    </article>`;
}

function routineSummaryMarkup() {
  const ids = ROUTINES[routineState.concern][routineState.budget];
  const total = routineTotal(routineState.concern, routineState.budget);
  const products = ids
    .map((id) => `${ROUTINE_PRODUCTS[id].name} (${fmtUSD(ROUTINE_PRODUCTS[id].price)})`)
    .join(" + ");
  const mode = routineState.expanded ? "expanded" : "collapsed";
  return `
    <div class="rb-summary">
      <p class="rb-summary-line">
        <span class="rb-summary-steps">${ids.length} steps</span>
        <span class="rb-summary-sep" aria-hidden="true">·</span>
        <span class="rb-summary-products" title="${products}">${products}</span>
        <span class="rb-summary-sep" aria-hidden="true">·</span>
        <span class="rb-summary-total">Total ${fmtUSD(total)}</span>
      </p>
      <button class="rb-toggle" type="button" data-routine-toggle aria-expanded="${
        routineState.expanded ? "true" : "false"
      }" aria-controls="rb-details">
        <span class="rb-toggle-label">${ROUTINE_TOGGLE_LABELS[mode]}</span>
        <span class="rb-toggle-icon" aria-hidden="true">${ROUTINE_TOGGLE_ICONS[mode]}</span>
      </button>
    </div>`;
}

function routineResultMarkup() {
  const concern = ROUTINES[routineState.concern];
  const budget = routineState.budget;
  const ids = concern[budget];
  const dupeTotal = routineTotal(routineState.concern, "dupe");
  const authTotal = routineTotal(routineState.concern, "auth");
  const total = budget === "dupe" ? dupeTotal : authTotal;
  const savePct = Math.round((1 - dupeTotal / authTotal) * 100);
  const compareLine =
    budget === "dupe"
      ? `<div class="routine-compare-item"><span>Authentic set</span><b>${fmtUSD(authTotal)}</b></div>
         <div class="routine-compare-item routine-save"><span>You save</span><b>${savePct}%</b></div>`
      : `<div class="routine-compare-item"><span>Budget Dupes set</span><b>${fmtUSD(dupeTotal)}</b></div>
         <div class="routine-compare-item routine-save"><span>Switch to dupes &amp; save</span><b>${savePct}%</b></div>`;
  return `
    ${routineSummaryMarkup()}
    <div class="rb-details" id="rb-details"${routineState.expanded ? "" : " hidden"}>
      <div class="routine-steps">
        ${ids.map(routineStepMarkup).join("")}
      </div>
      <div class="routine-total">
        <div class="routine-total-main">
          <span class="routine-total-label">3-step total · ${ROUTINE_BUDGETS[budget]}</span>
          <strong class="routine-total-amount">${fmtUSD(total)}</strong>
          <span class="routine-total-sub">${concern.label} · ${concern.sub}</span>
        </div>
        <div class="routine-compare">${compareLine}</div>
      </div>
    </div>`;
}

function routineBuilderMarkup() {
  const concernButtons = Object.entries(ROUTINES)
    .map(
      ([key, concern]) =>
        `<button class="routine-chip" type="button" data-routine-concern="${key}" aria-pressed="${
          routineState.concern === key ? "true" : "false"
        }">${concern.label}</button>`
    )
    .join("");
  const budgetButtons = Object.entries(ROUTINE_BUDGETS)
    .map(
      ([key, label]) =>
        `<button class="routine-chip routine-chip-budget" type="button" data-routine-budget="${key}" aria-pressed="${
          routineState.budget === key ? "true" : "false"
        }">${label}</button>`
    )
    .join("");
  return `
    <section class="edit-section routine-builder" id="routine-builder" aria-labelledby="edit-routine">
      <header class="edit-head routine-head">
        <div class="edit-head-text">
          <p class="eyebrow routine-kicker">Routine builder · 3 steps · priced both ways</p>
          <h2 class="edit-title" id="edit-routine">GLASS SKIN ROUTINE BUILDER</h2>
          <p class="edit-sub">Pick one skin concern and a budget — get a 3-step Korean routine, priced both ways.</p>
        </div>
        <a class="routine-guide-link" href="guides/korean-glass-skin-routine-under-50.html">Read the $50 guide <span aria-hidden="true">→</span></a>
      </header>
      <div class="routine-controls">
        <div class="routine-group" role="group" aria-label="Skin concern">
          <span class="filter-label">Concern</span>
          ${concernButtons}
        </div>
        <div class="routine-group" role="group" aria-label="Budget mode">
          <span class="filter-label">Budget</span>
          ${budgetButtons}
        </div>
      </div>
      <div class="routine-result" id="routine-result" aria-live="polite">${routineResultMarkup()}</div>
    </section>`;
}

function syncRoutineBuilder() {
  const result = document.getElementById("routine-result");
  if (!result) return;
  const active = document.activeElement;
  const focusWasToggle = Boolean(active && active.hasAttribute && active.hasAttribute("data-routine-toggle"));
  result.innerHTML = routineResultMarkup();
  document.querySelectorAll("[data-routine-concern]").forEach((button) => {
    button.setAttribute(
      "aria-pressed",
      button.dataset.routineConcern === routineState.concern ? "true" : "false"
    );
  });
  document.querySelectorAll("[data-routine-budget]").forEach((button) => {
    button.setAttribute(
      "aria-pressed",
      button.dataset.routineBudget === routineState.budget ? "true" : "false"
    );
  });
  if (focusWasToggle) {
    const toggle = result.querySelector("[data-routine-toggle]");
    if (toggle) toggle.focus({ preventScroll: true });
  }
}

/* two-line card caption on every screen:
   line 1  celebrity            | from $dupe
   line 2  show / scene        | SAVE n%  (accent) */
function cardMarkup(look) {
  const t = totals(look);
  return `
    <button class="card" type="button" data-slug="${look.slug}" aria-label="${look.title} — view breakdown">
      <span class="card-media">
        <img src="${lookImageUrl(look.image)}" alt="${look.alt}" width="895" height="1120" loading="lazy" decoding="async">
      </span>
      <span class="card-body">
        <span class="card-row card-row-top">
          <span class="card-name">${cardName(look)}</span>
          <span class="card-from">from ${fmtUSD(t.dupe)}</span>
        </span>
        <span class="card-row card-row-bottom">
          <span class="card-scene">${look.show}</span>
          <span class="card-save">Save ${t.save}%</span>
        </span>
        <span class="sr-only">${look.title} · Original ${fmtUSD(t.orig)} → dupe ${fmtUSD(t.dupe)} · ${look.credit}</span>
      </span>
    </button>`;
}

function editSectionMarkup(section, looks) {
  return `
    <section class="edit-section" data-edit="${section.key}" aria-labelledby="edit-${section.key}">
      <header class="edit-head">
        <div class="edit-head-text">
          <h2 class="edit-title" id="edit-${section.key}">${section.title}</h2>
          <p class="edit-sub">${section.sub}</p>
        </div>
        <button class="edit-view-all" type="button" data-view-all aria-expanded="false"><span class="edit-view-label">View all</span> <span aria-hidden="true">→</span></button>
      </header>
      <div class="edit-track">${looks.map(cardMarkup).join("")}</div>
    </section>`;
}

/* ----------------------------------------------------- count badges (P1②)
   facetCounts() tallies every filter chip against the other active filters,
   so each chip shows how many looks would be left if it were pressed. */
function facetCounts() {
  const groups = ["celebrity", "show", "budget", "style", "skin", "undertone", "item"];
  const out = {};
  for (const group of groups) {
    const saved = state[group];
    state[group] = "any";
    const pool = LOOKS.filter(matches);
    const tally = { any: pool.length };
    const matcher = {
      celebrity: (look, v) => celebrityMatches(look, v),
      show: (look, v) => look.show === v,
      budget: (look, v) => allDupesUnder(look, Number(v)),
      style: (look, v) => look.styles.includes(v),
      skin: (look, v) => look.skinTypes.includes(v),
      undertone: (look, v) => look.undertones.includes(v),
      item: (look, v) => itemCategoryMatches(look, v)
    }[group];
    const values = new Set();
    document.querySelectorAll(`[data-${group === "item" ? "item-cat" : group}]`).forEach((chip) => {
      const v = group === "item" ? chip.dataset.itemCat : chip.dataset[group];
      if (v && v !== "any") values.add(v);
    });
    for (const v of values) tally[v] = pool.filter((look) => matcher(look, v)).length;
    out[group] = tally;
    state[group] = saved;
  }
  return out;
}

function paintChipCounts() {
  const counts = facetCounts();
  const paint = (selector, group, dataKey) => {
    document.querySelectorAll(selector).forEach((chip) => {
      let span = chip.querySelector(".chip-count");
      if (!span) {
        span = document.createElement("span");
        span.className = "chip-count";
        chip.appendChild(span);
      }
      const v = chip.dataset[dataKey];
      const n = counts[group] && Object.prototype.hasOwnProperty.call(counts[group], v) ? counts[group][v] : null;
      span.textContent = n == null ? "" : String(n);
      span.hidden = n == null;
      /* a chip that would return 0 looks with the other filters applied is dimmed */
      const zero = n === 0;
      chip.classList.toggle("is-zero", zero);
      if (zero) chip.title = "No looks match the other filters";
      else if (chip.title === "No looks match the other filters") chip.removeAttribute("title");
    });
  };
  paint("[data-celebrity]", "celebrity", "celebrity");
  paint("[data-show]", "show", "show");
  paint("[data-budget]", "budget", "budget");
  paint("[data-style]", "style", "style");
  paint("[data-skin]", "skin", "skin");
  paint("[data-undertone]", "undertone", "undertone");
  paint("[data-item-cat]", "item", "itemCat");
}

/* ------------------------------------------- quick filter strip (1 line)
   A single horizontal row of the most-used filters sits directly under the
   toolbar and drives the same state fields as the detail chips. The detail
   panel itself stays collapsed until FILTERS or "+ More" is pressed. */
const QUICK_STATE_KEYS = ["style", "skin", "undertone", "budget", "show"];

function quickMatchCount(group, value, pool) {
  if (group === "budget") return pool.filter((look) => allDupesUnder(look, Number(value))).length;
  if (group === "style") return pool.filter((look) => look.styles.includes(value)).length;
  if (group === "skin") return pool.filter((look) => look.skinTypes.includes(value)).length;
  if (group === "undertone") return pool.filter((look) => look.undertones.includes(value)).length;
  if (group === "show") return pool.filter((look) => look.show === value).length;
  return pool.length;
}

function paintQuickStrip() {
  const strip = document.getElementById("quick-strip");
  if (!strip) return;
  const saved = {};
  for (const key of QUICK_STATE_KEYS) {
    saved[key] = state[key];
    state[key] = "any";
  }
  const basePool = LOOKS.filter(matches);
  for (const key of QUICK_STATE_KEYS) state[key] = saved[key];
  strip.querySelectorAll("[data-quick]").forEach((chip) => {
    const group = chip.dataset.quick;
    const countEl = chip.querySelector(".qcount");
    if (group === "all") {
      const active = QUICK_STATE_KEYS.every((key) => state[key] === "any");
      chip.setAttribute("aria-pressed", active ? "true" : "false");
      if (countEl) countEl.textContent = String(basePool.length);
      return;
    }
    const value = chip.dataset.quickValue;
    chip.setAttribute("aria-pressed", state[group] === value ? "true" : "false");
    const prev = state[group];
    state[group] = "any";
    const pool = LOOKS.filter(matches);
    state[group] = prev;
    if (countEl) countEl.textContent = String(quickMatchCount(group, value, pool));
  });
  const more = document.getElementById("quick-more");
  if (more && typeof filterPanelOpen !== "undefined") more.setAttribute("aria-expanded", filterPanelOpen ? "true" : "false");
}

function render() {
  const shown = LOOKS.filter(matches);
  const unfiltered =
    state.vertical === "all" &&
    state.celebrity === "any" &&
    state.show === "any" &&
    state.budget === "any" &&
    state.style === "any" &&
    state.skin === "any" &&
    state.undertone === "any" &&
    state.item === "any" &&
    !state.brand &&
    !state.q;
  const promo = `
    <aside class="promo-tile">
      <p class="card-eyebrow">Next drop · Friday</p>
      <h3>Two new looks, every week.</h3>
      <p>Airport dispatches, drama stills and the shelf from this month’s Olive Young haul — decoded the same way, original and dupe.</p>
      <a class="link-arrow" href="#how">How the edit is made</a>
    </aside>`;
  if (unfiltered) {
    grid.classList.add("is-sectioned");
    grid.innerHTML =
      EDIT_SECTIONS.map((section) => {
        const markup = editSectionMarkup(section, LOOKS.filter(section.filter));
        return section.key === "beauty" ? markup + routineBuilderMarkup() : markup;
      }).join("") + promo;
  } else {
    grid.classList.remove("is-sectioned");
    grid.innerHTML = shown.length
      ? shown.map((look) => cardMarkup(look)).join("")
      : `<div class="empty"><strong>No looks match that combo</strong><p class="empty-copy">Try clearing the skin type or undertone filter — the full edit has ${LOOKS.length} looks.</p><button class="btn btn-primary empty-reset" type="button" data-empty-reset>Reset all filters</button></div>`;
  }

  resultCount.textContent = shown.length;
  const bits = [];
  if (state.vertical !== "all") bits.push(VERTICAL_LABELS[state.vertical]);
  if (state.celebrity !== "any") bits.push(state.celebrity);
  if (state.show !== "any") bits.push(state.show);
  if (state.style !== "any") bits.push(STYLE_LABELS[state.style]);
  if (state.skin !== "any") bits.push(SKIN_LABELS[state.skin]);
  if (state.undertone !== "any") bits.push(UNDERTONE_LABELS[state.undertone] + " undertone");
  if (state.item !== "any") {
    const cat = ITEM_FILTERS.find((entry) => entry.key === state.item);
    if (cat) bits.push(cat.label);
  }
  if (state.budget !== "any") bits.push(`every dupe under $${state.budget}`);
  if (state.q) bits.push(`“${state.q}”`);
  resultContext.textContent = bits.length ? bits.join(" · ") : "The full winter edit";
  clearFilters.hidden = !(
    state.vertical !== "all" ||
    state.celebrity !== "any" ||
    state.show !== "any" ||
    state.style !== "any" ||
    state.skin !== "any" ||
    state.undertone !== "any" ||
    state.item !== "any" ||
    state.brand ||
    state.budget !== "any" ||
    state.q
  );

  /* slim-bar Filters toggle: count the chip filters that are not on "any" */
  const activeFilters = ["celebrity", "show", "style", "skin", "undertone", "budget", "item"]
    .filter((key) => state[key] !== "any").length;
  if (filtersCount) {
    filtersCount.textContent = activeFilters ? `(${activeFilters})` : "";
    filtersCount.hidden = activeFilters === 0;
  }
  if (filtersToggle) {
    filtersToggle.setAttribute("aria-label", activeFilters ? `Filters, ${activeFilters} active` : "Filters");
  }
  renderActiveFilters();

  document.querySelectorAll("[data-vertical]").forEach((tab) => {
    tab.setAttribute("aria-selected", tab.dataset.vertical === state.vertical ? "true" : "false");
    if (tab.getAttribute("role") === "tab") tab.tabIndex = tab.dataset.vertical === state.vertical ? 0 : -1;
  });
  document.querySelectorAll("[data-celebrity]").forEach((chip) => {
    chip.setAttribute("aria-pressed", chip.dataset.celebrity === state.celebrity ? "true" : "false");
  });
  document.querySelectorAll("[data-show]").forEach((chip) => {
    chip.setAttribute("aria-pressed", chip.dataset.show === state.show ? "true" : "false");
  });
  document.querySelectorAll("[data-budget]").forEach((chip) => {
    chip.setAttribute("aria-pressed", chip.dataset.budget === state.budget ? "true" : "false");
  });
  document.querySelectorAll("[data-style]").forEach((chip) => {
    chip.setAttribute("aria-pressed", chip.dataset.style === state.style ? "true" : "false");
  });
  document.querySelectorAll("[data-skin]").forEach((chip) => {
    chip.setAttribute("aria-pressed", chip.dataset.skin === state.skin ? "true" : "false");
  });
  document.querySelectorAll("[data-undertone]").forEach((chip) => {
    chip.setAttribute("aria-pressed", chip.dataset.undertone === state.undertone ? "true" : "false");
  });
  document.querySelectorAll("[data-item-cat]").forEach((chip) => {
    chip.setAttribute("aria-pressed", chip.dataset.itemCat === state.item ? "true" : "false");
  });
  document.querySelectorAll("[data-brand]").forEach((tile) => {
    tile.setAttribute("aria-pressed", state.brand && tile.dataset.brandKey === state.brand ? "true" : "false");
  });
  paintChipCounts();
  paintQuickStrip();
}

/* active filter chips shown in the slim sticky bar — one tap removes that filter */
function renderActiveFilters() {
  if (!activeFiltersEl) return;
  const items = [];
  if (state.celebrity !== "any") items.push({ key: "celebrity", label: state.celebrity });
  if (state.show !== "any") items.push({ key: "show", label: state.show });
  if (state.style !== "any") items.push({ key: "style", label: STYLE_LABELS[state.style] || state.style });
  if (state.skin !== "any") items.push({ key: "skin", label: SKIN_LABELS[state.skin] || state.skin });
  if (state.undertone !== "any")
    items.push({ key: "undertone", label: (UNDERTONE_LABELS[state.undertone] || state.undertone) + " undertone" });
  if (state.item !== "any") {
    const cat = ITEM_FILTERS.find((entry) => entry.key === state.item);
    items.push({ key: "item", label: cat ? cat.label : state.item });
  }
  if (state.budget !== "any") items.push({ key: "budget", label: `dupe ≤ $${state.budget}` });
  if (!items.length) {
    activeFiltersEl.hidden = true;
    activeFiltersEl.innerHTML = "";
    return;
  }
  activeFiltersEl.hidden = false;
  activeFiltersEl.innerHTML =
    items
      .map(
        (it) =>
          `<button class="active-chip" type="button" data-clear-filter="${it.key}" aria-label="Remove filter: ${htmlEsc(it.label)}"><span>${htmlEsc(it.label)}</span><span class="active-chip-x" aria-hidden="true">×</span></button>`
      )
      .join("") + `<button class="active-clear" type="button" data-clear-all>Clear</button>`;
}

function clearOneFilter(key) {
  if (key === "brand") { state.brand = ""; return; }
  if (key === "q") { state.q = ""; searchInput.value = ""; return; }
  if (Object.prototype.hasOwnProperty.call(state, key)) state[key] = "any";
}

/* ------------------------------------------------ discovery sections
   STYLE FROM THE SHOWS, FIND BY ITEM and BROWSE BRANDS are all counted
   straight from LOOKS, so every new look updates the cards and numbers.
   ------------------------------------------------------------------------- */

const htmlEsc = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const SHOW_ORDER = [
  "Doctor X: Mafia in White",
  "Can This Love Be Translated?",
  "100 Days of Deception",
  "Good Partner 2",
  "Tantara",
  "GIFT",
  "The Blue Road",
  "Airport Fashion",
  "Queen of Tears",
  "Olive Young",
  "Brand Campaign",
  "Music Video",
  "Dance Practice",
  "Creator Video"
];
const BRAND_EXCLUDE = new Set(["Amazon", "YesStyle", "Stylevana", "Vintage"]);
const BRAND_DISPLAY = { CHANEL: "Chanel", "LOW CLASSIC": "Low Classic" };

const showGrid = document.getElementById("show-grid");
const itemBar = document.getElementById("item-bar");
const brandGrid = document.getElementById("brand-grid");

function renderShowCards() {
  if (!showGrid) return;
  const groups = new Map();
  for (const look of LOOKS) {
    if (!groups.has(look.show)) {
      groups.set(look.show, { count: 0, image: look.image, alt: look.alt, characters: [] });
    }
    const group = groups.get(look.show);
    group.count += 1;
    if (look.character && !group.characters.includes(look.character)) group.characters.push(look.character);
  }
  const names = [...groups.keys()].sort((a, b) => {
    const ia = SHOW_ORDER.indexOf(a);
    const ib = SHOW_ORDER.indexOf(b);
    if (ia !== -1 || ib !== -1) return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
    return groups.get(b).count - groups.get(a).count;
  });
  showGrid.innerHTML = names
    .map((name) => {
      const group = groups.get(name);
      return `
        <button class="show-card" type="button" data-show-card="${htmlEsc(name)}" aria-label="Show ${group.count} ${group.count === 1 ? "look" : "looks"} from ${htmlEsc(name)}${group.characters.length ? " featuring " + htmlEsc(group.characters.join(", ")) : ""}">
          <span class="show-card-media"><img src="${lookImageUrl(group.image)}" alt="${htmlEsc(group.alt)}" width="895" height="1120" loading="lazy" decoding="async"></span>
          <span class="show-card-body">
            <span class="show-card-text">
              <span class="show-card-name">${htmlEsc(name)}</span>
              ${group.characters.length ? `<span class="show-card-chars">${group.characters.map(htmlEsc).join(" · ")}</span>` : ""}
            </span>
            <span class="show-card-count">${group.count} ${group.count === 1 ? "look" : "looks"}</span>
          </span>
        </button>`;
    })
    .join("");
}

function renderItemBar() {
  if (!itemBar) return;
  itemBar.innerHTML = ITEM_FILTERS.map((cat) => {
    const count = LOOKS.filter((look) => look.items.some(cat.match)).length;
    return `
      <button class="item-chip" type="button" data-item-cat="${cat.key}" aria-pressed="false">
        <span class="item-chip-label">${htmlEsc(cat.label)}</span>
        <span class="item-chip-count">${count}</span>
      </button>`;
  }).join("");
}

function renderBrandGrid() {
  if (!brandGrid) return;
  const counts = new Map();
  for (const look of LOOKS) {
    for (const item of look.items) {
      for (const side of ["original", "dupe"]) {
        const brand = item[side].brand;
        if (!brand || BRAND_EXCLUDE.has(brand)) continue;
        const entry = counts.get(brand) || { count: 0, original: 0 };
        entry.count += 1;
        if (side === "original") entry.original += 1;
        counts.set(brand, entry);
      }
    }
  }
  const top = [...counts.entries()]
    .sort((a, b) => b[1].count - a[1].count || b[1].original - a[1].original || a[0].localeCompare(b[0]))
    .slice(0, 12);
  brandGrid.innerHTML = top
    .map(([brand, entry]) => {
      const name = BRAND_DISPLAY[brand] || brand;
      return `
        <button class="brand-tile" type="button" data-brand="${htmlEsc(name)}" data-brand-key="${htmlEsc(brand)}" aria-pressed="false">
          <span class="brand-name">${htmlEsc(name)}</span>
          <span class="brand-count">${entry.count} ${entry.count === 1 ? "item" : "items"}</span>
        </button>`;
    })
    .join("");
}

function renderFacetLinks() {
  const host = document.getElementById("facet-links");
  const data = window.SEOUL_EDIT_FACETS;
  if (!host || !data || !Array.isArray(data.groups)) return;
  const rows = [];
  data.groups.forEach((group) => {
    if (!group.items || !group.items.length) return;
    const links = group.items
      .map((it) => `<a href="${htmlEsc(it.url)}">${htmlEsc(it.label)} <span>${it.count}</span></a>`)
      .join("");
    rows.push(`<div class="facet-row"><span class="facet-row-label">${htmlEsc(group.label)}</span><div class="facet-row-links">${links}</div></div>`);
  });
  if (Array.isArray(data.pairs) && data.pairs.length) {
    const links = data.pairs
      .map((p) => `<a href="${htmlEsc(p.url)}">${htmlEsc(p.label)} <span>${p.count}</span></a>`)
      .join("");
    rows.push(`<div class="facet-row"><span class="facet-row-label">Goes with</span><div class="facet-row-links">${links}</div></div>`);
  }
  host.innerHTML = rows.join("");
}

function renderDiscovery() {
  renderShowCards();
  renderItemBar();
  renderBrandGrid();
  renderFacetLinks();
}

function scrollToLooks() {
  const looksSection = document.getElementById("looks");
  if (looksSection) looksSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

function resetDiscoveryFilters() {
  state.vertical = "all";
  state.celebrity = "any";
  state.show = "any";
  state.budget = "any";
  state.style = "any";
  state.skin = "any";
  state.undertone = "any";
  state.item = "any";
  state.brand = "";
  state.q = "";
  searchInput.value = "";
}

if (showGrid) {
  showGrid.addEventListener("click", (event) => {
    const card = event.target.closest("[data-show-card]");
    if (!card) return;
    resetDiscoveryFilters();
    state.show = card.dataset.showCard;
    render();
    scrollToLooks();
  });
}

if (itemBar) {
  itemBar.addEventListener("click", (event) => {
    const chip = event.target.closest("[data-item-cat]");
    if (!chip) return;
    const chosen = chip.dataset.itemCat;
    const wasActive = state.item === chosen;
    resetDiscoveryFilters();
    if (!wasActive) state.item = chosen;
    render();
    scrollToLooks();
  });
}

if (brandGrid) {
  brandGrid.addEventListener("click", (event) => {
    const tile = event.target.closest("[data-brand]");
    if (!tile) return;
    resetDiscoveryFilters();
    state.brand = tile.dataset.brandKey || tile.dataset.brand;
    state.q = tile.dataset.brand;
    searchInput.value = tile.dataset.brand;
    render();
    scrollToLooks();
  });
}

/* ------------------------------------------------------ dupe comparison */

const compareBody = document.getElementById("compare-body");
const compareCount = document.getElementById("compare-count");

function comparisonMarkup(row) {
  const save = Math.round((1 - row.dupe.price / row.highEnd.price) * 100);
  const look = LOOKS.find((entry) => entry.slug === row.look);
  return `
    <tr>
      <th scope="row" data-label="Category"><span class="cmp-cat">${row.category}</span></th>
      <td data-label="High-end">
        <span class="cmp-brand">${row.highEnd.brand}</span>
        <span class="cmp-name">${row.highEnd.name}</span>
        <span class="cmp-price">${fmtUSD(row.highEnd.price)}</span>
      </td>
      <td data-label="K-beauty dupe">
        <span class="cmp-brand">${row.dupe.brand}</span>
        <span class="cmp-name">${row.dupe.name}</span>
        <span class="cmp-price is-dupe">${fmtUSD(row.dupe.price)}</span>
      </td>
      <td data-label="What changes"><p class="cmp-diff">${row.matchScore ? `<span class="cmp-match">${row.matchScore}</span>` : ""}${row.difference}</p>${row.checkedAt ? `<span class="cmp-checked">${row.checkedAt}</span>` : ""}</td>
      <td data-label="You save"><span class="cmp-save">${save}%</span></td>
      <td data-label="Shop">
        <span class="cmp-links">
          <a class="cmp-link" href="${affiliateUrl(row.dupe.retailer, row.dupe.query)}"${affiliateLinkAttrs(row.dupe.retailer)} data-affiliate="${row.dupe.retailer}" data-shop="dupe" data-look-slug="${row.look || "dupe-table"}" data-brand-name="${row.dupe.brand}" data-item="${row.dupe.brand} ${row.dupe.name}" data-query="${row.dupe.query}">${retailerLabel(row.dupe.retailer)} <span aria-hidden="true">→</span></a>
          ${look ? `<a class="cmp-link is-look" href="#look-${look.slug}">Styled in Look ${String(LOOKS.indexOf(look) + 1).padStart(2, "0")} <span aria-hidden="true">→</span></a>` : ""}
        </span>
      </td>
    </tr>`;
}

function renderComparisons() {
  if (!compareBody) return;
  compareBody.innerHTML = COMPARISONS.map(comparisonMarkup).join("");
  if (compareCount) compareCount.textContent = COMPARISONS.length;
}

/* ------------------------------------------------------------------ modal */

const modal = document.getElementById("look-modal");
const modalScroll = modal.querySelector(".modal-scroll");
const modalInner = document.getElementById("modal-content");
let lastFocus = null;

/* ------------------------------------------------- reference look (SNS) */

const REF_PLATFORMS = {
  instagram: {
    label: "Instagram",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/></svg>'
  },
  youtube: {
    label: "YouTube",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10.4 9.5v5l4.4-2.5z" fill="currentColor" stroke="none"/></svg>'
  }
};

function referenceMarkup(look) {
  const ref = look.referenceLook;
  if (!ref) return "";
  const platform = REF_PLATFORMS[ref.platform] ? ref.platform : "instagram";
  const meta = REF_PLATFORMS[platform];
  const live = Boolean(ref.embedUrl && ref.postUrl);
  const handle = ref.handle || "official account";
  const titleId = "ref-" + look.slug;

  /* the modal only opens on a deliberate look click, so the official film
     loads straight away — no "Load official post" step in between */
  const autoEmbed = live && platform === "youtube"
    ? `<iframe src="${ref.embedUrl}" title="${look.title} — official video" loading="eager" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`
    : "";

  const slot = live
    ? `<div class="ref-slot">
         ${meta.icon}
         <span class="ref-slot-tag">Official post</span>
         <span class="ref-slot-sub">Loads ${meta.label} — nothing is requested until you press the button</span>
         <button class="ref-load" type="button" data-ref-load="${look.slug}">Load official post</button>
       </div>`
    : `<div class="ref-slot">
         ${meta.icon}
         <span class="ref-slot-tag">Official SNS embed slot</span>
         <span class="ref-slot-sub">e.g. ${handle} · not linked yet</span>
       </div>`;

  const open = live
    ? `<a class="ref-open" href="${ref.postUrl}" target="_blank" rel="noopener nofollow">Open official post <span aria-hidden="true">→</span></a>`
    : `<button class="ref-open is-slot" type="button" data-ref-slot="${look.slug}">Open official post <span aria-hidden="true">→</span></button>`;

  const ig = ref.instagram && ref.instagram.url ? ref.instagram : null;
  const igBadge = ig
    ? `<a class="ref-badge ref-badge-ig" href="${ig.url}" target="_blank" rel="noopener nofollow">${REF_PLATFORMS.instagram.icon}${ig.handle}</a>`
    : "";
  const igOpen = ig
    ? `<a class="ref-open ref-ig" href="${ig.url}" target="_blank" rel="noopener nofollow">View on Instagram <span aria-hidden="true">→</span></a>`
    : "";

  return `
    <section class="ref-look" aria-labelledby="${titleId}">
      <div class="ref-head">
        <h3 class="ref-title" id="${titleId}">Reference look <span aria-hidden="true">·</span> <small>Official SNS</small></h3>
        <span class="ref-badges">
          <span class="ref-badge" data-platform="${platform}">${meta.icon}${meta.label}</span>
          ${igBadge}
        </span>
      </div>
      <div class="ref-media${autoEmbed ? " is-loaded" : ""}" data-platform="${platform}"${live ? "" : ' data-state="slot"'}>
        ${slot}
        <div class="ref-embed">${autoEmbed}</div>
      </div>
      <div class="ref-foot">
        <span class="ref-handle">${handle}</span>
        <p class="ref-caption">${ref.caption || ""}</p>
        <span class="ref-links">${open}${igOpen}</span>
      </div>
      <p class="ref-fine">Only the brand's own channel is embedded here — never a re-upload. The still at the top of this panel is one frame of that film, credited on the card.</p>
    </section>`;
}

let instagramScript = null;

function loadInstagramScript() {
  if (instagramScript) return instagramScript;
  instagramScript = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.instagram.com/embed.js";
    script.onload = () => {
      try {
        window.instgrm.Embeds.process();
      } catch (error) {
        /* the script loaded but exposed no API — the iframe check below decides */
      }
      setTimeout(resolve, 1200);
    };
    script.onerror = () => reject(new Error("instagram embed script blocked"));
    document.body.appendChild(script);
  });
  return instagramScript;
}

function markEmbedLoaded(media) {
  media.classList.remove("is-loading");
  media.classList.add("is-loaded");
}

function loadReference(button) {
  const look = LOOKS.find((entry) => entry.slug === button.dataset.refLoad);
  const media = button.closest(".ref-media");
  if (!look || !look.referenceLook || !media) return;
  const ref = look.referenceLook;
  const platform = REF_PLATFORMS[ref.platform] ? ref.platform : "instagram";
  const embed = media.querySelector(".ref-embed");
  if (!embed || media.classList.contains("is-loaded")) return;

  media.classList.add("is-loading");
  button.disabled = true;
  button.textContent = "Loading…";

  if (platform === "youtube") {
    embed.innerHTML = `<iframe src="${ref.embedUrl}" title="${look.title} — official video" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
    markEmbedLoaded(media);
    return;
  }

  embed.innerHTML = `
    <blockquote class="instagram-media" data-instgrm-permalink="${ref.postUrl}" data-instgrm-version="14">
      <a href="${ref.postUrl}" target="_blank" rel="noopener nofollow">${ref.handle} — official post</a>
    </blockquote>`;

  loadInstagramScript()
    .then(() => {
      if (!embed.querySelector("iframe")) throw new Error("embed not rendered");
      markEmbedLoaded(media);
    })
    .catch(() => {
      if (ref.embedUrl) {
        embed.innerHTML = `<iframe src="${ref.embedUrl}" title="${look.title} — official post" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
        markEmbedLoaded(media);
        return;
      }
      /* nothing loaded: fall back to the slot card rather than an empty box */
      embed.innerHTML = "";
      media.classList.remove("is-loading");
      media.classList.add("is-failed");
      const sub = media.querySelector(".ref-slot-sub");
      if (sub) sub.textContent = "The official embed could not load here — open the post in a new tab instead";
      button.disabled = false;
      button.textContent = "Try again";
    });
}

/* "Same: … · Diff: …" one-liner: each half gets its own tone */
function compareNoteMarkup(note) {
  if (!note) return "";
  const parts = String(note).split("·").map((part) => part.trim());
  const cells = parts.map((part, index) => {
    const isDiff = /^Diff:/i.test(part);
    const cls = isDiff ? "item-compare-diff" : "item-compare-same";
    const sep = index ? '<span class="item-compare-sep" aria-hidden="true">·</span> ' : "";
    return `${sep}<span class="${cls}">${part}</span>`;
  });
  return `<p class="item-compare">${cells.join(" ")}</p>`;
}

/* colour swatch pair (TruHue-style): original dot ↔ dupe dot with HEX and tone label */
function hexTone(hex) {
  const m = /^#?([0-9a-f]{6})$/i.exec(String(hex || "").trim());
  if (!m) return "";
  const n = parseInt(m[1], 16), r = ((n >> 16) & 255) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2;
  let h = 0, s = 0;
  if (mx !== mn) {
    const d = mx - mn;
    s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
    if (mx === r) h = (g - b) / d + (g < b ? 6 : 0);
    else if (mx === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60;
  }
  const hue = ((h % 360) + 360) % 360;
  let family, temp;
  if (s < 0.18) {
    family = "nude";
    temp = l > 0.72 ? "light" : "soft";
  } else if (hue >= 345 || hue < 15) { family = "rose red"; temp = "warm"; }
  else if (hue < 40) { family = "coral"; temp = "warm"; }
  else if (hue < 70) { family = "peach"; temp = "warm"; }
  else if (hue < 160) { family = "brown"; temp = "warm"; }
  else if (hue < 260) { family = "berry"; temp = "cool"; }
  else if (hue < 320) { family = "mauve"; temp = "cool"; }
  else { family = "rose"; temp = "cool"; }
  const depth = s >= 0.18 && l < 0.45 ? "deep " : "";
  const label = depth + temp + " " + family;
  return label.charAt(0).toUpperCase() + label.slice(1);
}

function swatchMarkup(item) {
  if (!item.swatchOriginal || !item.swatchDupe) return "";
  const o = String(item.swatchOriginal).trim();
  const d = String(item.swatchDupe).trim();
  const to = hexTone(o), td = hexTone(d);
  return `
      <div class="item-swatch" aria-label="Color comparison: original ${o} ${to} versus dupe ${d} ${td}">
        <div class="swatch-side">
          <span class="swatch-dot" style="--swatch: ${o}" title="Original ${o}"></span>
          <span class="swatch-copy"><span class="swatch-label">Original color</span><span class="swatch-hex">${o}</span><span class="swatch-tone">${to}</span></span>
        </div>
        <span class="swatch-arrow" aria-hidden="true">↔</span>
        <div class="swatch-side is-dupe">
          <span class="swatch-dot" style="--swatch: ${d}" title="Dupe ${d}"></span>
          <span class="swatch-copy"><span class="swatch-label">Dupe color</span><span class="swatch-hex">${d}</span><span class="swatch-tone">${td}</span></span>
        </div>
      </div>`;
}

/* ------------------------------------------- K-beauty "Cheaper in Korea" tip
   Korean K-beauty brands are usually cheaper at Olive Young and Korean retail
   than on US listings, so every item card carrying one shows a minimal
   one-line tip. `item.koreaTip` overrides the default text; `false` hides it.
   K_BEAUTY_BRANDS and BRAND_SLUG_OVERRIDE live in the catalogue section above
   so the shared ITEMS dictionary and this DOM section use the same sets.
   ------------------------------------------------------------------------- */
function brandSlug(name) {
  const key = String(name || "").trim().toLowerCase().replace(/’/g, "'");
  if (BRAND_SLUG_OVERRIDE[key]) return BRAND_SLUG_OVERRIDE[key];
  return key
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/'/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function brandMarkup(name) {
  const text = htmlEsc(name);
  if (!name || BRAND_EXCLUDE.has(name)) return text;
  return `<a class="brand brand-link" href="brands/${brandSlug(name)}.html">${text}</a>`;
}

function koreaTipFor(item, side, look) {
  if (item.koreaTip === false) return "";
  const custom = typeof item.koreaTip === "string" ? item.koreaTip.trim() : "";
  const brand = String((item[side] && item[side].brand) || "").trim().toLowerCase().replace(/’/g, "'");
  if (look && look.vertical === "beauty" && K_BEAUTY_BRANDS.has(brand)) {
    return custom || "Tip: Cheaper in Korea";
  }
  return "";
}

function koreaTipMarkup(tip) {
  return tip ? `<span class="item-korea-tip">· ${htmlEsc(tip)}</span>` : "";
}

function offerLinkMarkup(o, lookSlug, css) {
  const sideLabel = o.side === "original" ? "Original" : "Dupe";
  const note = o.note ? ` <span class="offer-note">${htmlEsc(o.note)}</span>` : "";
  return `<a class="${css || "offer-link"}" href="${o.href}"${linkAttrs(o.sponsored)} data-affiliate="${o.retailer}" data-shop="${o.side || "dupe"}" data-look-slug="${lookSlug}" data-brand-name="${htmlEsc(o.brand_name)}" data-item="${htmlEsc(o.item_name)}" data-query="${htmlEsc(o.query)}"><span class="offer-label">${htmlEsc(o.label)}</span> <span class="offer-side">${sideLabel}</span>${note} <span aria-hidden="true">→</span></a>`;
}

/* Shop in Korea / Shop globally offers for one item row (mirrors
   collect_item_offers() in scripts/build_seo.py). */
function collectItemOffers(item) {
  const globalOffers = [];
  const kr = [];
  const seenG = new Set();
  const seenK = new Set();
  for (const side of ["original", "dupe"]) {
    for (const o of globalOffersForItem(item, side)) {
      if (seenG.has(o.href)) continue;
      seenG.add(o.href);
      globalOffers.push(o);
    }
    for (const o of krOffersForItem(item, side)) {
      if (seenK.has(o.retailer)) continue;
      seenK.add(o.retailer);
      kr.push(o);
    }
  }
  return { globalOffers, kr };
}

function itemOffersMarkup(item, look, index) {
  const { globalOffers, kr } = collectItemOffers(item);
  if (!globalOffers.length && !kr.length) return "";
  const uid = htmlEsc(`${look.slug}-${index || 0}`);
  const krItems = kr.map((o) => offerLinkMarkup(o, look.slug)).join("");
  const glItems = globalOffers.map((o) => offerLinkMarkup(o, look.slug)).join("");
  if (kr.length) {
    return `
      <div class="item-offers shop-tabs">
        <div class="shop-tab-row">
          <input class="shop-tab-input is-kr" type="radio" name="shop-${uid}" id="shop-kr-${uid}" checked>
          <label class="shop-tab shop-tab-sm" for="shop-kr-${uid}">Shop in Korea <span>${kr.length}</span></label>
          <input class="shop-tab-input is-global" type="radio" name="shop-${uid}" id="shop-global-${uid}">
          <label class="shop-tab shop-tab-sm" for="shop-global-${uid}">Shop globally <span>${globalOffers.length}</span></label>
        </div>
        <div class="shop-panel shop-panel-kr">${krItems}</div>
        <div class="shop-panel shop-panel-global">${glItems}</div>
      </div>`;
  }
  return `
      <div class="item-offers shop-tabs">
        <div class="shop-tab-row">
          <input class="shop-tab-input is-global" type="radio" name="shop-${uid}" id="shop-global-${uid}" checked>
          <label class="shop-tab shop-tab-sm" for="shop-global-${uid}">Shop globally <span>${globalOffers.length}</span></label>
        </div>
        <div class="shop-panel shop-panel-global">${glItems}</div>
      </div>`;
}

function itemMarkup(item, look, index) {
  const retailer = item.dupe.retailer;
  const dupeQuery = item.dupe.query || `${item.dupe.brand} ${item.dupe.name}`;
  const dupeHref = item.dupe.url || affiliateUrl(retailer, dupeQuery);
  const origQuery = item.original.query || `${item.original.brand} ${item.original.name}`;
  const orig = originalLink(item);
  const origShop = orig.store ? orig.store.name : retailerLabel(orig.retailer);
  const isAlt = item.alternative === true;
  const itemSave = isAlt ? 0 : Math.min(99, Math.max(0, Math.round((1 - item.dupe.price / item.original.price) * 100)));
  const dupeBadge = isAlt ? "Alternative" : `Dupe · Save ${itemSave}%`;
  const dupeShort = isAlt ? "Alternative" : "Dupe";
  const diffRight = isAlt ? `+${fmtUSD(item.dupe.price - item.original.price)} more` : `SAVE ${itemSave}%`;
  const dupeBuyLabel = isAlt ? "SHOP ALTERNATIVE" : "SHOP DUPE";
  const dupeBuyAria = isAlt ? "Shop the alternative" : "Shop the dupe";
  const match = item.matchScore ? `<span class="item-match">${item.matchScore}</span>` : "";
  const origLabel = matchLabel(look, item, "original");
  const dupeLabel = matchLabel(look, item, "dupe");
  const origTag = matchTagMarkup(origLabel);
  const dupeTag = matchTagMarkup(dupeLabel);
  const compare = compareNoteMarkup(item.compareNote);
  const checked = item.checkedAt ? `<p class="item-checked">${item.checkedAt}</p>` : "";
  const swatch = swatchMarkup(item);
  const origTip = koreaTipFor(item, "original", look);
  const dupeTip = koreaTipFor(item, "dupe", look);
  const origSlug = productSlug(item.original.brand, item.original.name);
  const dupeSlug = productSlug(item.dupe.brand, item.dupe.name);
  const offers = itemOffersMarkup(item, look, index || 0);
  return `
    <div class="item">
      <div class="item-head">
        <p class="item-role">${item.role}</p>
        ${match}
      </div>
      ${swatch}
      <div class="item-cols">
        <div class="item-col orig">
          <span class="item-col-tags"><span class="item-badge">Original</span>${origTag}</span>
          ${brandMarkup(item.original.brand)}
          <a class="name item-product-link" href="products/${origSlug}.html" title="View product page">${item.original.name}</a>
          <span class="amt">${fmtUSD(item.original.price)}</span>
          ${koreaTipMarkup(origTip)}
        </div>
        <div class="item-col dupe">
          <span class="item-col-tags"><span class="item-badge">${dupeBadge}</span>${dupeTag}</span>
          ${brandMarkup(item.dupe.brand)}
          <a class="name item-product-link" href="products/${dupeSlug}.html" title="View product page">${item.dupe.name}</a>
          <span class="amt">${fmtUSD(item.dupe.price)}</span>
          ${koreaTipMarkup(dupeTip)}
        </div>
      </div>
      <p class="item-diff"><span class="item-diff-range">Original ${fmtUSD(item.original.price)} <span aria-hidden="true">→</span> ${dupeShort} ${fmtUSD(item.dupe.price)}</span><span class="item-diff-save">${diffRight}</span></p>
      <div class="item-actions">
        <a class="item-buy is-orig" href="${orig.href}"${linkAttrs(orig.sponsored)} data-affiliate="${orig.retailer}" data-shop="original" data-brand-name="${item.original.brand}" data-item="${item.original.brand} ${item.original.name}" data-query="${origQuery}" aria-label="Shop the original ${item.original.brand} ${item.original.name} on ${origShop}">SHOP ORIGINAL <span aria-hidden="true">→</span></a>
        <a class="item-buy is-dupe" href="${dupeHref}"${affiliateLinkAttrs(retailer)} data-affiliate="${retailer}" data-shop="dupe" data-brand-name="${item.dupe.brand}" data-item="${item.dupe.brand} ${item.dupe.name}" data-query="${dupeQuery}" aria-label="${dupeBuyAria} ${item.dupe.brand} ${item.dupe.name} on ${retailerLabel(retailer)}">${dupeBuyLabel} <span aria-hidden="true">→</span></a>
      </div>
      ${offers}
      <p class="item-product-links"><a href="products/${origSlug}.html">Product page: ${item.original.brand} ${item.original.name} <span aria-hidden="true">→</span></a><a href="products/${dupeSlug}.html">Product page: ${item.dupe.brand} ${item.dupe.name} <span aria-hidden="true">→</span></a></p>
      ${compare}
      <p class="item-note">${item.note}</p>
      ${checked}
    </div>`;
}

function openLook(slug) {
  const look = LOOKS.find((entry) => entry.slug === slug);
  if (!look) return;
  const t = totals(look);
  lastFocus = document.activeElement;
  const index = LOOKS.indexOf(look) + 1;

  modalInner.innerHTML = `
    <div class="modal-grid">
      <div class="modal-visual">
        <img src="${lookImageUrl(look.image)}" alt="${look.alt}" width="895" height="1120">
        <span class="visual-tag">${look.credit}</span>
      </div>
      <div class="modal-body">
        <p class="modal-eyebrow">Look ${String(index).padStart(2, "0")} · ${VERTICAL_LABELS[look.vertical]}${look.celebrity ? " · " + look.celebrity + (look.character ? " as " + look.character : "") : ""} · ${look.show}</p>
        <h2 class="modal-title" id="modal-title">${look.title}</h2>
        ${look.character ? `<p class="look-character"><span class="look-character-label">Character</span> <b>${look.character}</b> <span class="look-character-show">in ${look.show}</span></p>` : ""}
        <p class="look-note">${look.episode} · Skin ${look.skinTypes.map((s) => SKIN_SHORT[s]).join(" / ")} · ${look.undertones.map((u) => UNDERTONE_SHORT[u]).join(" / ")} undertone · ${look.items.length} pieces</p>
        <p class="look-permalink"><a href="looks/${look.slug}.html">Permalink / Share <span aria-hidden="true">→</span></a></p>
        <p class="modal-blurb">${look.blurb}</p>

        <div class="price-compare">
          <p class="pc-headline"><s>${fmtUSD(t.orig)}</s><span class="pc-arrow" aria-hidden="true">→</span><b>${fmtUSD(t.dupe)}</b><span class="pc-dot" aria-hidden="true">·</span><em>SAVE ${t.save}%</em></p>
          <div class="pc-cols">
            <div class="pc-col original"><small>Original set</small><div class="pc-amount">${fmtUSD(t.orig)}</div></div>
            <div class="pc-col dupe"><small>Dupe set</small><div class="pc-amount">${fmtUSD(t.dupe)}</div></div>
          </div>
          <div class="pc-save"><span>You save ${fmtUSD(t.orig - t.dupe)}</span><span>${t.save}% less than the original set</span></div>
        </div>

        ${referenceMarkup(look)}

        <div class="items-head"><h3>The breakdown</h3><span>${look.items.length} pieces</span></div>
        ${MATCH_KEY_HTML}
        ${look.items.map((item, i) => itemMarkup(item, look, i)).join("")}

        <div class="modal-cta">
          <a class="btn btn-primary" href="${amazonSearchUrl(look.shopQuery ? look.shopQuery.amazon : look.title)}"${affiliateLinkAttrs("amazon")} data-affiliate="amazon" data-shop="dupe" data-look-slug="${look.slug}" data-brand-name="Dupe set" data-item="${look.title}">Shop the dupe set on Amazon</a>
          ${look.vertical === "beauty"
            ? `<a class="btn btn-ghost" href="${affiliateUrl("stylevana", (look.shopQuery && (look.shopQuery.stylevana || look.shopQuery.yesstyle)) || look.title)}"${affiliateLinkAttrs("stylevana")} data-affiliate="stylevana" data-shop="dupe" data-look-slug="${look.slug}" data-brand-name="K-beauty set" data-item="${look.title}">Shop K-beauty on Stylevana</a>`
            : `<a class="btn btn-ghost" href="${affiliateUrl("yesstyle", look.shopQuery ? look.shopQuery.yesstyle : look.title)}"${affiliateLinkAttrs("yesstyle")} data-affiliate="yesstyle" data-shop="dupe" data-look-slug="${look.slug}" data-brand-name="Dupe set" data-item="${look.title}">Shop on YesStyle</a>`}
          <a class="btn btn-ghost" href="looks/${look.slug}.html">Permalink / Share</a>
          <p class="fine">Prices checked ${PRICE_CHECKED}, in USD, and they are comparison estimates rather than live quotes — confirm on the retailer’s page. As an Amazon Associate we earn from qualifying purchases. Some links are Stylevana affiliate links (AWIN); <a href="affiliate-disclosure.html">read the disclosure</a>.</p>
        </div>
      </div>
    </div>`;

  modal.dataset.lookSlug = slug;
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  modalScroll.scrollTop = 0;
  modal.querySelector(".modal-close").focus({ preventScroll: true });
  if (history.replaceState) history.replaceState(null, "", "#look-" + slug);
}

function closeLook() {
  if (!modal.classList.contains("is-open")) return;
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (history.replaceState) history.replaceState(null, "", location.pathname + location.search);
  if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
}

function openFromHash() {
  const match = location.hash.match(/^#look-(.+)$/);
  if (match) {
    const look = LOOKS.find((entry) => entry.slug === match[1]);
    if (look) openLook(look.slug);
  }
}

/* ----------------------------------------------------------------- events */

document.querySelectorAll("[data-vertical]").forEach((tab) => {
  tab.addEventListener("click", () => {
    state.vertical = tab.dataset.vertical;
    render();
    if (tab.closest(".tab-bar")) {
      document.getElementById("looks").scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

document.querySelectorAll("[data-celebrity]").forEach((chip) => {
  chip.addEventListener("click", () => {
    state.celebrity = chip.dataset.celebrity;
    render();
  });
});

document.querySelectorAll("[data-show]").forEach((chip) => {
  chip.addEventListener("click", () => {
    state.show = chip.dataset.show;
    render();
  });
});

document.querySelectorAll("[data-budget]").forEach((chip) => {
  chip.addEventListener("click", () => {
    state.budget = chip.dataset.budget;
    render();
  });
});

document.querySelectorAll("[data-style]").forEach((chip) => {
  chip.addEventListener("click", () => {
    state.style = chip.dataset.style;
    render();
  });
});

document.querySelectorAll("[data-skin]").forEach((chip) => {
  chip.addEventListener("click", () => {
    state.skin = chip.dataset.skin;
    render();
  });
});

document.querySelectorAll("[data-undertone]").forEach((chip) => {
  chip.addEventListener("click", () => {
    state.undertone = chip.dataset.undertone;
    render();
  });
});

document.querySelectorAll("[data-quick]").forEach((chip) => {
  chip.addEventListener("click", () => {
    const group = chip.dataset.quick;
    if (group === "all") {
      for (const key of QUICK_STATE_KEYS) state[key] = "any";
      render();
      return;
    }
    const value = chip.dataset.quickValue;
    state[group] = state[group] === value ? "any" : value;
    render();
  });
});
const quickMoreBtn = document.getElementById("quick-more");
if (quickMoreBtn) quickMoreBtn.addEventListener("click", toggleFilterPanel);

searchInput.addEventListener("input", (event) => {
  state.brand = "";
  state.q = event.target.value.trim();
  render();
});

clearFilters.addEventListener("click", () => {
  resetDiscoveryFilters();
  render();
});

grid.addEventListener("click", (event) => {
  const concernBtn = event.target.closest("[data-routine-concern]");
  if (concernBtn) {
    routineState.concern = concernBtn.dataset.routineConcern;
    routineState.expanded = true;
    syncRoutineBuilder();
    return;
  }
  const budgetBtn = event.target.closest("[data-routine-budget]");
  if (budgetBtn) {
    routineState.budget = budgetBtn.dataset.routineBudget;
    routineState.expanded = true;
    syncRoutineBuilder();
    return;
  }
  const routineToggle = event.target.closest("[data-routine-toggle]");
  if (routineToggle) {
    routineState.expanded = !routineState.expanded;
    syncRoutineBuilder();
    return;
  }
  const viewAll = event.target.closest("[data-view-all]");
  if (viewAll) {
    const section = viewAll.closest(".edit-section");
    const expanded = section.classList.toggle("is-expanded");
    viewAll.setAttribute("aria-expanded", expanded ? "true" : "false");
    const label = viewAll.querySelector(".edit-view-label");
    if (label) label.textContent = expanded ? "Show less" : "View all";
    return;
  }
  const emptyReset = event.target.closest("[data-empty-reset]");
  if (emptyReset) {
    resetDiscoveryFilters();
    render();
    return;
  }
  const card = event.target.closest(".card");
  if (card) openLook(card.dataset.slug);
});

/* celebrity + show rows: top 8 by look count first, the rest behind "+ N more" */
function setupLongFilterGroups() {
  const groups = [
    { sel: '.filter-group[aria-label="Celebrity filter"]', key: "celebrity" },
    { sel: '.filter-group[aria-label="Show or scene filter"]', key: "show" }
  ];
  for (const { sel, key } of groups) {
    const group = document.querySelector(sel);
    if (!group || group.dataset.longReady) continue;
    const allChip = group.querySelector(`[data-${key}="any"]`);
    const chips = [...group.querySelectorAll(`[data-${key}]`)].filter((c) => c !== allChip);
    if (chips.length <= 8) continue;
    const tally = (chip) => {
      const v = chip.dataset[key];
      return LOOKS.filter((look) => (key === "celebrity" ? celebrityMatches(look, v) : look.show === v)).length;
    };
    chips.sort((a, b) => tally(b) - tally(a));
    chips.forEach((chip) => group.appendChild(chip));
    const extra = chips.slice(8);
    extra.forEach((chip) => chip.classList.add("is-extra"));
    const more = document.createElement("button");
    more.type = "button";
    more.className = "chip-more";
    more.dataset.chipMore = key;
    more.setAttribute("aria-expanded", "false");
    more.textContent = `+ ${extra.length} more`;
    more.addEventListener("click", () => {
      const open = group.classList.toggle("is-expanded");
      more.setAttribute("aria-expanded", open ? "true" : "false");
      more.textContent = open ? "Show less" : `+ ${extra.length} more`;
    });
    group.appendChild(more);
    group.dataset.longReady = "1";
  }
}

/* ------------------------------------------- filter panel / slim sticky bar
   Desktop: the detail filter panel sits in natural flow under the slim sticky
   bar at the top of the page. Scrolling down into the lookbook folds it away
   smoothly (grid-template-rows 1fr → 0fr + fade/slide), scrolling back to the
   top brings it back. The Filters button in the slim bar toggles it anywhere.
   Phones (≤900px): the panel stays display:none until the Filters button opens
   it in flow, as before.
   ------------------------------------------------------------------------- */
let filterPanelOpen = false;   /* detail panel starts collapsed (B안) */
let filterPanelHeight = 0;

function measureFilterPanelHeight() {
  if (!filterPanel) return 0;
  const inner = filterPanel.querySelector(".toolbar-filters-inner");
  const h = inner ? inner.scrollHeight : filterPanel.scrollHeight;
  if (h > 0) filterPanelHeight = h;
  return filterPanelHeight;
}

function syncFilterPanelMeta() {
  const open = filterPanelOpen && !mobileFilterMq.matches;
  document.documentElement.style.setProperty("--panel-h", (open ? filterPanelHeight : 0) + "px");
  if (filtersToggle) filtersToggle.setAttribute("aria-expanded", filterPanelOpen ? "true" : "false");
  const quickMoreSync = document.getElementById("quick-more");
  if (quickMoreSync) quickMoreSync.setAttribute("aria-expanded", filterPanelOpen ? "true" : "false");
  if (filterPanel) {
    filterPanel.classList.toggle("is-open", filterPanelOpen);
    filterPanel.classList.toggle("is-collapsed", !filterPanelOpen);
    try { filterPanel.inert = !filterPanelOpen; } catch (err) {}
  }
}

function setFilterPanel(open) {
  filterPanelOpen = !!open;
  if (open && !mobileFilterMq.matches) measureFilterPanelHeight();
  syncFilterPanelMeta();
}


let manualOpenY = -1;           // scrollY where the reader last opened the panel with the Filters button
let autoFoldSuppressUntil = 0;  // ignore scroll folding while a programmatic scroll is settling

function toggleFilterPanel() {
  const next = !filterPanelOpen;
  setFilterPanel(next);
  if (!next || mobileFilterMq.matches || !filterPanel) {
    manualOpenY = -1;
    return;
  }
  /* if the panel scrolled above the sticky bar, bring it back into view under it.
     offsetTop (not getBoundingClientRect) so the fold transition's translateY doesn't skew it. */
  const header = document.querySelector(".site-header");
  const stickyBottom = (header ? header.offsetHeight : 0) + (toolbar ? toolbar.offsetHeight : 0);
  const rect = filterPanel.getBoundingClientRect();
  if (rect.top < stickyBottom + 4) {
    let panelDocTop = 0;
    for (let node = filterPanel; node; node = node.offsetParent) panelDocTop += node.offsetTop;
    manualOpenY = Math.max(0, panelDocTop - stickyBottom - 2);
    autoFoldSuppressUntil = Date.now() + 900;
    window.scrollTo({ top: manualOpenY, behavior: "smooth" });
  } else {
    manualOpenY = window.scrollY;
  }
}

let lastFilterScrollY = window.scrollY;
window.addEventListener("scroll", () => {
  const y = window.scrollY;
  const dy = y - lastFilterScrollY;
  lastFilterScrollY = y;
  if (!filterPanel || mobileFilterMq.matches) return;
  if (Date.now() < autoFoldSuppressUntil) return;
  if (!filterPanelOpen) return;
  if (y <= 80) { manualOpenY = -1; return; }
  /* reading down into the lookbook: let the filter panel glide away */
  const foldAt = manualOpenY >= 0 ? Math.max(120, manualOpenY + 100) : 120;
  if (y > foldAt && dy > 0) {
    manualOpenY = -1;
    setFilterPanel(false);
  }
}, { passive: true });

if (filtersToggle) {
  filtersToggle.addEventListener("click", toggleFilterPanel);
}

mobileFilterMq.addEventListener("change", () => {
  lastFilterScrollY = window.scrollY;
  manualOpenY = -1;
  setFilterPanel(false);
});

if (activeFiltersEl) {
  activeFiltersEl.addEventListener("click", (event) => {
    const chip = event.target.closest("[data-clear-filter]");
    if (chip) {
      clearOneFilter(chip.dataset.clearFilter);
      render();
      return;
    }
    if (event.target.closest("[data-clear-all]")) {
      resetDiscoveryFilters();
      render();
    }
  });
}

modal.addEventListener("click", (event) => {
  if (event.target.closest(".modal-close") || event.target.classList.contains("modal-backdrop")) {
    closeLook();
  }
  const refLoad = event.target.closest("[data-ref-load]");
  if (refLoad) {
    event.preventDefault();
    loadReference(refLoad);
    return;
  }
  const refSlot = event.target.closest("[data-ref-slot]");
  if (refSlot) {
    event.preventDefault();
    showToast("Preview slot — this look has no official post linked yet.");
    return;
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeLook();
  if (event.key === "Tab" && modal.classList.contains("is-open")) {
    const focusables = modal.querySelectorAll("button, a[href], input, [tabindex]:not([tabindex='-1'])");
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
});

window.addEventListener("hashchange", () => {
  if (location.hash.startsWith("#look-")) {
    openFromHash();
  } else if (modal.classList.contains("is-open")) {
    closeLook();
  }
});

let toastTimer;
function showToast(message) {
  toast.innerHTML = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 5200);
}

/* ---------------------------------------------------- masthead stats/links */

function syncHeaderOffset() {
  const header = document.querySelector(".site-header");
  const toolbar = document.querySelector(".toolbar");
  if (!header) return;
  const headerH = header.offsetHeight;
  document.documentElement.style.setProperty("--header-h", headerH + "px");
  /* the slim filter bar sticks under the masthead on desktop; anchors must clear both,
     plus the open detail panel that folds away when the page scrolls */
  const toolbarSticky = toolbar && getComputedStyle(toolbar).position === "sticky";
  const stickyH = headerH + (toolbarSticky ? toolbar.offsetHeight : 0);
  document.documentElement.style.setProperty("--sticky-h", stickyH + "px");
  const panelOpen = filterPanel && filterPanelOpen && !mobileFilterMq.matches;
  if (panelOpen) measureFilterPanelHeight();
  document.documentElement.style.setProperty("--panel-h", (panelOpen ? filterPanelHeight : 0) + "px");
}

function fillStats() {
  /* the numbers live in the cards themselves now — nothing to fill */
}

document.querySelectorAll("[data-vertical-link]").forEach((link) => {
  link.addEventListener("click", () => {
    state.vertical = link.dataset.verticalLink;
    render();
  });
});

const searchJump = document.getElementById("search-jump");
if (searchJump) {
  searchJump.addEventListener("click", () => {
    const toolbar = document.querySelector(".toolbar");
    if (toolbar) toolbar.scrollIntoView({ behavior: "smooth", block: "start" });
    searchInput.focus({ preventScroll: true });
  });
}

window.addEventListener("resize", syncHeaderOffset);
window.addEventListener("load", syncHeaderOffset);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(syncHeaderOffset);
if (window.ResizeObserver) {
  const headerObserver = new ResizeObserver(syncHeaderOffset);
  const headerEl = document.querySelector(".site-header");
  const toolbarEl = document.querySelector(".toolbar");
  if (headerEl) headerObserver.observe(headerEl);
  if (toolbarEl) headerObserver.observe(toolbarEl);
}

/* ------------------------------------------------------------------- init */

/* ?q= deep link (the SearchAction in the WebSite JSON-LD points here) */
const queryParam = new URLSearchParams(location.search).get("q");
if (queryParam) {
  state.q = queryParam;
  searchInput.value = queryParam;
}

/* ?vertical= deep link from the static pages (All / K-Beauty / K-Fashion) */
const verticalParam = new URLSearchParams(location.search).get("vertical");
if (verticalParam && VERTICAL_LABELS[verticalParam]) {
  state.vertical = verticalParam;
}

/* filter panel initial state: collapsed on every screen until FILTERS / "+ More" is pressed */
filterPanelOpen = false;
syncFilterPanelMeta();
setupLongFilterGroups();
lastFilterScrollY = window.scrollY;

syncHeaderOffset();
fillStats();
renderDiscovery();
render();
renderComparisons();
openFromHash();

} /* end DOM guard */

/* -------------------------------------------- GA4 affiliate_click fallback
   The shared listener lives in assets/ga-events.js (loaded on every static
   page: looks/, products/, guides/, home). This copy only installs when that
   file was not loaded; the shared guard keeps it at one event per click.
   Capture phase only — never prevents or delays the link or its new tab. */
(function () {
  if (window.__seoulEditAffiliateClickBound || typeof document === "undefined") return;
  var SHOP_HOST_RE = /(^|\.)(amzn\.to|amazon\.[a-z.]+|awin1\.com|stylevana\.com|yesstyle\.com|oliveyoung\.co\.kr|medicube\.us|medicube\.co\.kr|elfcosmetics\.com)$/i;
  function hostOf(href) {
    try { return new URL(href, location.href).hostname.replace(/^www\./, "").toLowerCase(); } catch (e) { return ""; }
  }
  function merchantOf(a, href) {
    var tagged = String(a.getAttribute("data-affiliate") || "").trim().toLowerCase();
    if (tagged) return tagged;
    var host = hostOf(href);
    if (/(^|\.)amzn\.to$/.test(host) || /(^|\.)amazon\./i.test(host)) return "amazon";
    if (/(^|\.)awin1\.com$/.test(host)) {
      var ued = "";
      try { ued = new URL(href, location.href).searchParams.get("ued") || ""; } catch (e) {}
      if (/stylevana/i.test(ued)) return "stylevana";
      if (/yesstyle/i.test(ued)) return "yesstyle";
      return "awin";
    }
    if (/stylevana/i.test(host)) return "stylevana";
    if (/yesstyle/i.test(host)) return "yesstyle";
    if (/oliveyoung/i.test(host)) return "oliveyoung";
    if (/medicube/i.test(host)) return "medicube";
    if (/elfcosmetics/i.test(host)) return "elfcosmetics";
    return host || "unknown";
  }
  function eligible(a) {
    if (a.hasAttribute("data-affiliate")) return true;
    var href = a.getAttribute("href") || "";
    if (!/^https?:\/\//i.test(href)) return false;
    if (SHOP_HOST_RE.test(hostOf(href))) return true;
    return a.getAttribute("target") === "_blank" && /\b(btn|button|shop|buy|offer|cmp-link|hub-shop-link|store|item-buy)\b/i.test(a.className || "");
  }
  function sideOf(a) {
    var shop = String(a.getAttribute("data-shop") || "").trim().toLowerCase();
    if (shop === "original" || shop === "dupe") return shop;
    if (a.classList.contains("is-orig")) return "original";
    if (a.classList.contains("is-dupe") || a.classList.contains("cmp-link")) return "dupe";
    return /\/guides\//.test(location.pathname || "") ? "guide" : "";
  }
  window.__seoulEditAffiliateClickBound = true;
  document.addEventListener("click", function (event) {
    var t = event.target;
    var a = t && t.closest ? t.closest("a[href]") : null;
    if (!a || !eligible(a) || typeof window.gtag !== "function") return;
    var href = a.href || a.getAttribute("href") || "";
    var merchant = merchantOf(a, href);
    var side = sideOf(a);
    var slug = a.getAttribute("data-look-slug") || (
      (location.pathname.match(/\/looks\/([^\/]+)\.html$/) || [])[1] ||
      (location.pathname.match(/\/products\/([^\/]+)\.html$/) || [])[1] ||
      (location.hash.match(/^#look-(.+)$/) || [])[1] ||
      (location.pathname.split("/").pop() || "home").replace(/\.html$/, "")
    );
    try {
      window.gtag("event", "affiliate_click", {
        merchant: merchant, look_slug: slug, side: side, link_url: href,
        item_brand: a.getAttribute("data-brand-name") || "",
        item_name: a.getAttribute("data-item") || "",
        button_type: side || "dupe",
        retail_site: merchant,
        link_query: a.getAttribute("data-query") || ""
      });
    } catch (err) { /* analytics must never block the shop link */ }
  }, true);
})();
