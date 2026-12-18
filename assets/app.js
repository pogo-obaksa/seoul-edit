/* ==========================================================================
   SEOUL EDIT lookbook data + rendering
   Affiliate links: Amazon carries the live Associates tag (kim09f4-20) and
   opens in a new tab; YesStyle (AWIN) ids are not issued yet, so those buttons
   open a plain YesStyle search with no tracking parameters.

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

   Dupes sold on Amazon / YesStyle are typical listing prices for that exact
   product family; marketplace prices move daily, so they are labelled as
   comparison estimates on the site. Prices marked `src: "... range"` were
   taken from the marketplace's own search results, not a single product page.
   ========================================================================== */

const PRICE_CHECKED = "18 December 2026";

/* cache-busting version for look photographs (bump when an image changes) */
const ASSET_V = "20261218f";
const lookImageUrl = (path) => `${path}?v=${ASSET_V}`;

/* ----------------------------------------------------- affiliate plumbing
   Amazon: standard search deep link + Associates tag (live, tag kim09f4-20).
   YesStyle: AWIN deep link (cread.php) wrapping a real YesStyle search URL —
   that is the only form YesStyle's programme accepts. The mid/affid are not
   issued yet, so `yesstyleLive` stays false and the button opens a plain
   YesStyle search instead of a cread.php link carrying placeholder ids.
   ------------------------------------------------------------------------- */
const AFFILIATE = {
  amazonLive: true,
  amazonTag: "kim09f4-20",
  yesstyleLive: false,
  awinMid: "YOUR_AWIN_MID",
  awinAffid: "YOUR_AWIN_AFFID"
};

/* a link only carries the sponsored attribute when a tracking id is attached */
const isLive = (retailer) =>
  retailer === "amazon" ? AFFILIATE.amazonLive : AFFILIATE.yesstyleLive;

const amazonSearchUrl = (query) =>
  "https://www.amazon.com/s?k=" + encodeURIComponent(query) + "&tag=" + AFFILIATE.amazonTag;

const yesstyleSearchUrl = (query) =>
  "https://www.yesstyle.com/en/list.html?q=" + encodeURIComponent(query);

const yesstyleAwinUrl = (query) =>
  "https://www.awin1.com/cread.php?awinmid=" + AFFILIATE.awinMid +
  "&awinaffid=" + AFFILIATE.awinAffid +
  "&ued=" + encodeURIComponent(yesstyleSearchUrl(query));

const affiliateUrl = (retailer, query) => {
  if (retailer === "amazon") return amazonSearchUrl(query);
  return AFFILIATE.yesstyleLive ? yesstyleAwinUrl(query) : yesstyleSearchUrl(query);
};

const affiliateLinkAttrs = (retailer) =>
  isLive(retailer)
    ? ' target="_blank" rel="noopener noreferrer sponsored"'
    : ' target="_blank" rel="noopener noreferrer"';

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
    shopQuery: { amazon: "oversized wool coat women", yesstyle: "wool coat" },
    eyebrow: "K-Idol Airport & Stage",
    cat: "idol",
    tags: ["idol", "airport"],
    styles: ["seoul-street"],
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
          query: "wool coat",
          src: "YesStyle search, Dec 2026 range"
        },
        note: "Look for a dropped shoulder and a hem that hits mid-calf. The blend is lighter than real wool, so size up one for the same slouch."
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
        note: "A long, narrow muffler wraps twice without bulk. Anything over 200 cm gives you the looped, undone finish."
      },
      {
        role: "Mini shoulder bag",
        original: {
          brand: "Stand Oil",
          name: "Chubby Bag",
          query: "stand oil chubby bag",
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
        note: "The Chubby Bag is the K-street bag of the last two winters. Small enough to sit under the elbow, structured enough to hold its shape when the coat is open."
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
          query: "wide leg pants",
          src: "YesStyle search, Dec 2026 range"
        },
        note: "Cream or oatmeal, with a crease. They read expensive even when they are not."
      }
    ]
  },
  {
    slug: "wonyoung-glass-skin",
    vertical: "beauty",
    title: "Glass Skin & Dewy Lip, Idol Edition",
    shopQuery: { amazon: "korean skincare glass skin", yesstyle: "lip tint" },
    eyebrow: "K-Idol Airport & Stage",
    cat: "idol",
    tags: ["idol", "dupes"],
    styles: ["glass-skin"],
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
        note: "Press two layers in with your palms while skin is still damp. That is the whole glass-skin trick, not the bottle."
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
        note: "Mix a drop into your base instead of layering it on top — you get the sheen without the slip. The CLIO set ships with a refill, so the per-gram price is closer than the tag suggests."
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
        note: "Apply to the centre of the lip and blur outward with a fingertip for the gradient. Both are oils; the serum has the stronger tint."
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
        note: "Tap onto the highest point of the cheekbone only. Below that line it starts looking like stage makeup."
      }
    ]
  },
  {
    slug: "seoul-mono",
    vertical: "fashion",
    title: "Seoul Street Minimalist Monochrome",
    shopQuery: { amazon: "wide leg jeans women", yesstyle: "wide leg pants" },
    eyebrow: "K-Idol Airport & Stage",
    cat: "idol",
    tags: ["idol", "street"],
    styles: ["seoul-street"],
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
        note: "The crop is what makes wide denim look deliberate. If it hits the hip, the whole proportion collapses."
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
        note: "White or cream, high neck, thin strap. It should look like an afterthought."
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
        note: "Light wash with a full leg. Check the inseam — you want the hem to pool on the sneaker."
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
        note: "Gentle Monster is the one K-accessory people fly for. The softened square frame is what does the work; UV400 on the dupe is the only spec worth checking."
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
        note: "Grey and white reads closest to the original. Skip the all-white running shape."
      }
    ]
  },
  {
    slug: "drama-cardigan-pearl",
    vertical: "fashion",
    title: "K-Drama Lead Romantic Cardigan & Pearl",
    shopQuery: { amazon: "cable knit cardigan women", yesstyle: "cardigan" },
    eyebrow: "K-Drama Glow",
    cat: "drama",
    tags: ["drama"],
    styles: ["clean-girl"],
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
        note: "Cream, not white. The yellow undertone is what makes it feel warm on camera."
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
        note: "Bias cut, mid-calf, no visible hardware. It has to look like it was already hanging in the closet."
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
        note: "Small and slightly irregular beats large and uniform. Real freshwater pearls at this price are common."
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
        note: "The Mikimoto pair is Akoya set in 18K gold; the dupe is costume. Match the necklace scale, not the price — a tiny drop is more believable than a full set."
      }
    ]
  },
  {
    slug: "olive-young-routine",
    vertical: "beauty",
    title: "Olive Young Top 4 Glass Skin Routine",
    shopQuery: { amazon: "korean skincare routine", yesstyle: "korean skincare" },
    eyebrow: "Olive Young Must-Haves",
    cat: "oliveyoung",
    tags: ["oliveyoung", "dupes"],
    styles: ["glass-skin"],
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
        note: "Same job: calm redness and prep skin. If your skin is very dry, layer it twice instead of switching products."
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
        note: "Arbutin and niacinamide both go at uneven tone. Start the niacinamide every other night; it can sting on a broken barrier."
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
        note: "The Korean cream is lighter for daytime and comes in 80 ml. The dupe is a 16 oz tub — use less than you think."
      },
      {
        role: "Step 4 — Sunscreen",
        original: {
          brand: "COSRX",
          name: "Aloe Soothing Sun Cream SPF50+",
          query: "cosrx aloe soothing sun cream",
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
        note: "No white cast is the requirement here, not the brand. Two fingers, every morning."
      }
    ]
  },
  {
    slug: "winter-cafe-date",
    vertical: "fashion",
    title: "Winter Seoul Cafe Date Outfit",
    shopQuery: { amazon: "faux shearling jacket women", yesstyle: "knit sweater" },
    eyebrow: "K-Drama Glow",
    cat: "drama",
    tags: ["drama"],
    styles: ["clean-girl"],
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
        note: "Cream or ecru. The cropped hem is what keeps the skirt from looking heavy."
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
          query: "knit sweater",
          src: "YesStyle search, Dec 2026 range"
        },
        note: "Grey, crew neck, slightly cropped so it tucks without bulking at the waist."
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
        note: "Charcoal, knife pleat, mid-thigh. Thermal tights are non-negotiable and nobody can tell."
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
        note: "A low block heel grips ice better than a stiletto, and the shaft should clear the knee by two fingers."
      }
    ]
  },
  {
    slug: "clean-girl-makeup",
    vertical: "beauty",
    title: "Clean Girl Everyday Makeup Set",
    shopQuery: { amazon: "clean girl makeup", yesstyle: "makeup" },
    eyebrow: "Olive Young Must-Haves",
    cat: "oliveyoung",
    tags: ["oliveyoung", "dupes"],
    styles: ["clean-girl"],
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
        note: "Sheer coverage with a skin-like finish. Apply with fingers, not the puff, for the clean-girl version."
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
        note: "Use it on the sparse spots only, then brush up with clear gel. Full brows read older."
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
        note: "Peach or rose, never red. Same product goes on the cheeks — that is why the tones always match."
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
        note: "One dot on each cheekbone, blended up and out. Stop before the temple."
      }
    ]
  },
  {
    slug: "dance-practice",
    vertical: "fashion",
    title: "K-Pop Dance Practice Athleisure Look",
    shopQuery: { amazon: "wide leg track pants", yesstyle: "wide leg pants" },
    eyebrow: "K-Idol Airport & Stage",
    cat: "idol",
    tags: ["idol", "street"],
    styles: ["seoul-street"],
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
        note: "Heather grey, dropped shoulder, no print. The plainness is the point."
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
          query: "wide leg pants",
          src: "YesStyle search, Dec 2026 range"
        },
        note: "Black, elastic waist, a full leg that breaks over the shoe. Check the length if you are under 165 cm."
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
        note: "Court shape, not running shape. Cushioning matters more than the logo if you are actually dancing."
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
        note: "Navy or black, curved brim, worn low. It hides the practice-room hair, which is half its job."
      }
    ]
  },
  {
    slug: "trench-scarf",
    vertical: "fashion",
    title: "Classic Trench & Scarf, Seoul Autumn",
    shopQuery: { amazon: "double breasted trench coat women", yesstyle: "trench coat" },
    eyebrow: "K-Drama Glow",
    cat: "drama",
    tags: ["drama"],
    styles: ["office-chic"],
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
        note: "Check the shoulder width before the length. A trench that fits the shoulder can be hemmed; the reverse cannot."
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
          query: "turtleneck",
          src: "YesStyle search, Dec 2026 range"
        },
        note: "Cream, thin enough to layer. A chunky knit under a trench adds bulk at the collar."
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
        note: "Camel-and-cream check, fringed ends. Drape it open rather than looping it — the coat needs to show."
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
        note: "Structured, black, no logo. It has to stand up on its own when you put it down."
      }
    ]
  },
  {
    slug: "lip-cheek-gradient",
    vertical: "beauty",
    title: "Viral Lip & Cheek Gradient Set",
    shopQuery: { amazon: "lip tint blush", yesstyle: "lip tint" },
    eyebrow: "Budget Dupes Under $25",
    cat: "dupes",
    tags: ["dupes", "oliveyoung"],
    styles: ["glass-skin", "clean-girl"],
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
        note: "Dab the centre, press your lips together, then blur the edge with a finger. Do not line the whole lip."
      },
      {
        role: "Lip liner",
        original: {
          brand: "Dasique",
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
        note: "Nude-rose, one shade deeper than your lip. Only the outer corners need it."
      },
      {
        role: "Cream blush",
        original: {
          brand: "Dasique",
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
        note: "Use the same undertone as the tint. Mixing a cool lip with a warm cheek is what makes it look off."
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
        note: "Tap over the tint for the wet finish, and a little on the cheekbone for the dewy highlight."
      }
    ]
  }
];

/* ==========================================================================
   COMPARISONS — the High-End vs. K-Beauty dupe table.
   Every row is also printed statically in the guide pages so the numbers are
   crawlable without JavaScript.
   ========================================================================== */

const COMPARISONS = [
  {
    category: "Lips",
    highEnd: { brand: "Dior", name: "Addict Lip Glow Oil", price: 40, src: "dior.com, Dec 2026" },
    dupe: { brand: "Rom&nd", name: "The Juicy Lasting Tint", price: 15, retailer: "yesstyle", query: "romand the juicy lasting tint" },
    difference: "Cherry oil that sits on the lip versus a water tint that stains. Identical wet shine in a photo; the tint is still there two coffees later, the oil is not.",
    look: "wonyoung-glass-skin"
  },
  {
    category: "Lips",
    highEnd: { brand: "Charlotte Tilbury", name: "Matte Revolution", price: 37, src: "charlottetilbury.com US$37" },
    dupe: { brand: "3CE", name: "Blur Water Tint", price: 17.1, retailer: "yesstyle", query: "3ce blur water tint" },
    difference: "Cream pigment with a soft-focus finish versus an airy blur tint. The Korean one is thinner, sets faster, and reads softer at the lip line — less of the built-up matte look.",
    look: "lip-cheek-gradient"
  },
  {
    category: "Skincare",
    highEnd: { brand: "Estée Lauder", name: "Advanced Night Repair, 30 ml", price: 90, src: "esteelauder.co.kr, KRW 132,000" },
    dupe: { brand: "COSRX", name: "Advanced Snail 96 Mucin Essence", price: 25, retailer: "yesstyle", query: "cosrx advanced snail 96 mucin power essence" },
    difference: "Bifida ferment repair complex versus 96% snail mucin. Both are repair-first and layer under anything; the essence is lighter on oil and does nothing for firmness claims.",
    look: "olive-young-routine"
  },
  {
    category: "Skincare",
    highEnd: { brand: "Drunk Elephant", name: "Protini Polypeptide Cream", price: 72, src: "drunkelephant.com US$72" },
    dupe: { brand: "Torriden", name: "Dive-In Low Molecular Cream", price: 25, retailer: "yesstyle", query: "torriden dive in low molecular cream" },
    difference: "Peptide gel-cream versus a five-weight hyaluronic cream. The dupe is wetter and disappears under makeup; it will not do the firming the peptides are sold for.",
    look: "olive-young-routine"
  },
  {
    category: "Suncare",
    highEnd: { brand: "Supergoop", name: "Unseen Sunscreen SPF40", price: 38, src: "US retail, Dec 2026" },
    dupe: { brand: "COSRX", name: "Aloe Soothing Sun Cream SPF50+", price: 16, retailer: "yesstyle", query: "cosrx sun cream" },
    difference: "Silicone primer feel versus a hybrid cream. No white cast in either; the Korean one is more moisturising and less blurring, so skip it if you rely on the primer grip.",
    look: "olive-young-routine"
  },
  {
    category: "Skincare",
    highEnd: { brand: "Sulwhasoo", name: "First Care Activating Serum", price: 88, src: "koolseoul.com US$88 (60 ml)" },
    dupe: { brand: "Beauty of Joseon", name: "Glow Deep Serum, Rice + Arbutin", price: 17, retailer: "amazon", query: "beauty of joseon glow deep serum" },
    difference: "Ginseng ferment versus rice water and alpha-arbutin. Brightening versus conditioning — the dupe is the more obvious result on uneven tone, the serum is the better first layer.",
    look: "olive-young-routine"
  },
  {
    category: "K-fashion",
    highEnd: { brand: "Acne Studios", name: "Fringe Wool Scarf", price: 250, src: "acnestudios.com, KRW 340,000" },
    dupe: { brand: "YesStyle", name: "Lambswool-Blend Muffler", price: 19, retailer: "yesstyle", query: "scarf" },
    difference: "100% wool, 190 cm, Italian mill versus a lambswool blend. The dupe pills by the second winter and is shorter; the width and fringe are close enough to pass in a photo.",
    look: "k-idol-airport"
  },
  {
    category: "K-fashion",
    highEnd: { brand: "Matin Kim", name: "Suede Bomber Jacket", price: 213, src: "29cm.co.kr, KRW 298,000" },
    dupe: { brand: "Amazon", name: "Faux-Suede Cropped Bomber", price: 58, retailer: "amazon", query: "faux suede cropped bomber jacket" },
    difference: "Real suede with a ribbed leather collar versus polyester faux suede. The drape is nearly identical; the dupe has no give at the shoulder and will not soften with wear.",
    look: "seoul-mono"
  }
];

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
  budget: "any",
  style: "any",
  skin: "any",
  undertone: "any",
  q: ""
};

/* -------------------------------------------------------------- rendering */

const grid = document.getElementById("grid");
const resultCount = document.getElementById("result-count");
const resultContext = document.getElementById("result-context");
const clearFilters = document.getElementById("clear-filters");
const searchInput = document.getElementById("search");
const toast = document.getElementById("toast");

function matches(look) {
  if (state.vertical !== "all" && look.vertical !== state.vertical) return false;
  if (state.budget !== "any" && !allDupesUnder(look, Number(state.budget))) return false;
  if (state.style !== "any" && !look.styles.includes(state.style)) return false;
  if (state.skin !== "any" && !look.skinTypes.includes(state.skin)) return false;
  if (state.undertone !== "any" && !look.undertones.includes(state.undertone)) return false;
  if (state.q) {
    const haystack = [
      look.title,
      look.eyebrow,
      look.blurb,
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

function cardMarkup(look, index) {
  const t = totals(look);
  const kicker = [
    "Look " + String(index + 1).padStart(2, "0"),
    VERTICAL_LABELS[look.vertical] || look.eyebrow,
    look.items.length + " pieces"
  ].join(" · ");
  return `
    <button class="card" type="button" data-slug="${look.slug}" aria-label="${look.title} — view breakdown">
      <figure class="card-media">
        <img src="${lookImageUrl(look.image)}" alt="${look.alt}" width="895" height="1120" ${index > 2 ? 'loading="lazy"' : ""} decoding="async">
      </figure>
      <div class="card-body">
        <p class="card-kicker">${kicker}</p>
        <h3 class="card-title">${look.title}</h3>
        <p class="card-price"><s>${fmtUSD(t.orig)}</s><span class="to" aria-hidden="true">→</span><b>${fmtUSD(t.dupe)}</b></p>
        <p class="card-credit">Still: ${look.credit}</p>
      </div>
    </button>`;
}

function render() {
  const shown = LOOKS.filter(matches);
  const unfiltered =
    state.vertical === "all" &&
    state.budget === "any" &&
    state.style === "any" &&
    state.skin === "any" &&
    state.undertone === "any" &&
    !state.q;
  const promo = `
    <aside class="promo-tile">
      <p class="card-eyebrow">Next drop · Friday</p>
      <h3>Two new looks, every week.</h3>
      <p>Airport dispatches, drama stills and the shelf from this month’s Olive Young haul — decoded the same way, original and dupe.</p>
      <a class="link-arrow" href="#how">How the edit is made</a>
    </aside>`;
  grid.innerHTML = shown.length
    ? shown.map((look, i) => cardMarkup(look, i)).join("") + (unfiltered ? promo : "")
    : `<div class="empty"><strong>No looks match that combo</strong>Try clearing the skin type or undertone filter — the full edit has ${LOOKS.length} looks.</div>`;

  resultCount.textContent = shown.length;
  const bits = [];
  if (state.vertical !== "all") bits.push(VERTICAL_LABELS[state.vertical]);
  if (state.style !== "any") bits.push(STYLE_LABELS[state.style]);
  if (state.skin !== "any") bits.push(SKIN_LABELS[state.skin]);
  if (state.undertone !== "any") bits.push(UNDERTONE_LABELS[state.undertone] + " undertone");
  if (state.budget !== "any") bits.push(`every dupe under $${state.budget}`);
  if (state.q) bits.push(`“${state.q}”`);
  resultContext.textContent = bits.length ? bits.join(" · ") : "The full winter edit";
  clearFilters.hidden = !(
    state.vertical !== "all" ||
    state.style !== "any" ||
    state.skin !== "any" ||
    state.undertone !== "any" ||
    state.budget !== "any" ||
    state.q
  );

  document.querySelectorAll("[data-vertical]").forEach((tab) => {
    tab.setAttribute("aria-selected", tab.dataset.vertical === state.vertical ? "true" : "false");
    if (tab.getAttribute("role") === "tab") tab.tabIndex = tab.dataset.vertical === state.vertical ? 0 : -1;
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
      <td data-label="What changes"><p class="cmp-diff">${row.difference}</p></td>
      <td data-label="You save"><span class="cmp-save">${save}%</span></td>
      <td data-label="Shop">
        <span class="cmp-links">
          <a class="cmp-link" href="${affiliateUrl(row.dupe.retailer, row.dupe.query)}"${affiliateLinkAttrs(row.dupe.retailer)} data-affiliate="${row.dupe.retailer}" data-item="${row.dupe.brand} ${row.dupe.name}" data-query="${row.dupe.query}">${row.dupe.retailer === "amazon" ? "Amazon" : "YesStyle"} <span aria-hidden="true">→</span></a>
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

function itemMarkup(item) {
  const retailer = item.dupe.retailer;
  const dupeQuery = item.dupe.query || `${item.dupe.brand} ${item.dupe.name}`;
  const dupeHref = affiliateUrl(retailer, dupeQuery);
  const origQuery = item.original.query || `${item.original.brand} ${item.original.name}`;
  const origHref = amazonSearchUrl(origQuery);
  return `
    <div class="item">
      <p class="item-role">${item.role}</p>
      <div class="item-lines">
        <div class="item-line orig">
          <span class="tag">Original</span>
          <span class="brand">${item.original.brand}</span>
          <span class="name">${item.original.name}</span>
          <span class="amt">${fmtUSD(item.original.price)}</span>
        </div>
        <div class="item-line dupe">
          <span class="tag">Dupe</span>
          <span class="brand">${item.dupe.brand}</span>
          <span class="name">${item.dupe.name}</span>
          <span class="amt">${fmtUSD(item.dupe.price)}</span>
        </div>
      </div>
      <div class="item-actions">
        <a class="item-buy is-orig" href="${origHref}"${affiliateLinkAttrs("amazon")} data-affiliate="amazon" data-shop="original" data-item="${item.original.brand} ${item.original.name}" data-query="${origQuery}" aria-label="Shop the original ${item.original.brand} ${item.original.name} on Amazon">SHOP ORIGINAL <span aria-hidden="true">→</span></a>
        <a class="item-buy is-dupe" href="${dupeHref}"${affiliateLinkAttrs(retailer)} data-affiliate="${retailer}" data-shop="dupe" data-item="${item.dupe.brand} ${item.dupe.name}" data-query="${dupeQuery}" aria-label="Shop the dupe ${item.dupe.brand} ${item.dupe.name} on ${retailer === "amazon" ? "Amazon" : "YesStyle"}">SHOP DUPE <span aria-hidden="true">→</span></a>
      </div>
      <p class="item-note">${item.note}</p>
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
        <p class="modal-eyebrow">Look ${String(index).padStart(2, "0")} · ${VERTICAL_LABELS[look.vertical]} · ${look.eyebrow}</p>
        <h2 class="modal-title" id="modal-title">${look.title}</h2>
        <p class="look-note">Skin ${look.skinTypes.map((s) => SKIN_SHORT[s]).join(" / ")} · ${look.undertones.map((u) => UNDERTONE_SHORT[u]).join(" / ")} undertone · ${look.items.length} pieces</p>
        <p class="modal-blurb">${look.blurb}</p>

        <div class="price-compare">
          <div class="pc-col original"><small>Original set</small><div class="pc-amount">${fmtUSD(t.orig)}</div></div>
          <div class="pc-arrow" aria-hidden="true">→</div>
          <div class="pc-col dupe"><small>Budget dupe set</small><div class="pc-amount">${fmtUSD(t.dupe)}</div></div>
          <div class="pc-save"><span>You save ${fmtUSD(t.orig - t.dupe)}</span><span>${t.save}% less</span></div>
        </div>

        ${referenceMarkup(look)}

        <div class="items-head"><h3>The breakdown</h3><span>${look.items.length} pieces</span></div>
        ${look.items.map(itemMarkup).join("")}

        <div class="modal-cta">
          <a class="btn btn-primary" href="${amazonSearchUrl(look.shopQuery ? look.shopQuery.amazon : look.title)}"${affiliateLinkAttrs("amazon")} data-affiliate="amazon" data-item="${look.title}">Shop the dupe set on Amazon</a>
          <a class="btn btn-ghost" href="${affiliateUrl("yesstyle", look.shopQuery ? look.shopQuery.yesstyle : look.title)}"${affiliateLinkAttrs("yesstyle")} data-affiliate="yesstyle" data-item="${look.title}">Shop on YesStyle</a>
          <p class="fine">Prices checked ${PRICE_CHECKED}, in USD, and they are comparison estimates rather than live quotes — confirm on the retailer’s page. As an Amazon Associate we earn from qualifying purchases.</p>
        </div>
      </div>
    </div>`;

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

searchInput.addEventListener("input", (event) => {
  state.q = event.target.value.trim();
  render();
});

clearFilters.addEventListener("click", () => {
  state.vertical = "all";
  state.budget = "any";
  state.style = "any";
  state.skin = "any";
  state.undertone = "any";
  state.q = "";
  searchInput.value = "";
  render();
});

grid.addEventListener("click", (event) => {
  const card = event.target.closest(".card");
  if (card) openLook(card.dataset.slug);
});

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
  /* the filter bar sticks under the masthead on desktop; anchors must clear both */
  const toolbarSticky = toolbar && getComputedStyle(toolbar).position === "sticky";
  const stickyH = headerH + (toolbarSticky ? toolbar.offsetHeight : 0);
  document.documentElement.style.setProperty("--sticky-h", stickyH + "px");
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

syncHeaderOffset();
fillStats();
render();
renderComparisons();
openFromHash();
