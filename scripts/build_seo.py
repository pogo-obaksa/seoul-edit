#!/usr/bin/env python3
"""SEOUL EDIT — static SEO page builder.

Reads the LOOKS data straight out of assets/app.js (single source of truth) and
regenerates every crawler-facing page from it:

  looks/{slug}.html                              one static page per look
  guides/most-worn-k-drama-beauty-brands.html    data report (2026)
  sitemap.xml                                    main + guides + legal + looks
  index.html <noscript> look links               between the SEO:LINK markers

The script is idempotent and needs no arguments: re-run it after the 14:00
routine adds looks to app.js.

    python3 scripts/build_seo.py
    python3 scripts/build_seo.py --date 2026-12-19   # override lastmod/dateModified
"""

from __future__ import annotations

import argparse
import datetime as _dt
import html
import json
import re
import sys
import unicodedata
from collections import defaultdict
from pathlib import Path
from urllib.parse import quote

SITE = "https://seouleditmag.com"
GA_ID = "G-4TM4RSFZNZ"
GA_EVENTS_FILE = "assets/ga-events.js"


def ga_head(prefix: str, asset_v: str) -> str:
    """GA4 gtag.js snippet + shared affiliate-click listener for every generated page."""
    return f'''<!-- Google tag (gtag.js) — GA4 SEOUL EDIT (seouleditmag.com) -->
<script async src="https://www.googletagmanager.com/gtag/js?id={GA_ID}"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){{dataLayer.push(arguments);}}
  gtag('js', new Date());
  gtag('config', '{GA_ID}');
</script>
<script src="{prefix}{GA_EVENTS_FILE}?v={asset_v}" defer></script>'''
REPORT_SLUG = "most-worn-k-drama-beauty-brands"
REPORT_URL = f"{SITE}/guides/{REPORT_SLUG}.html"

VERTICAL_LABELS = {"all": "All Looks", "beauty": "K-Beauty", "fashion": "K-Fashion"}
STYLE_LABELS = {
    "glass-skin": "Glass Skin",
    "clean-girl": "Clean Girl",
    "seoul-street": "Seoul Street",
    "office-chic": "Office Chic",
}
SKIN_SHORT = {"dry": "Dry", "oily": "Oily", "sensitive": "Sensitive"}
UNDERTONE_SHORT = {"warm": "Warm", "cool": "Cool", "neutral": "Neutral"}
CARD_LABELS = {
    "olive-young-routine": "Top 4 Picks",
    "winter-cafe-date": "Winter Cafe Date",
    "trench-scarf": "Trench & Scarf",
    "lip-cheek-gradient": "Lip & Cheek",
}


# --------------------------------------------------------------------------
# K-beauty "Cheaper in Korea" tip · brand / celeb / show / item hub indexes
# --------------------------------------------------------------------------

# Korean K-beauty brands sold at Olive Young and Korean retail for less than
# their US listings. Mirrored in assets/app.js (K_BEAUTY_BRANDS).
K_BEAUTY_BRANDS = {
    "3ce", "amuse", "amuse seoul", "anua", "aphrona", "banila co", "beauty of joseon", "biodance",
    "clio", "colorgram", "cosrx", "d'alba", "d’alba", "dasique", "dr.althea",
    "dr.melaxin", "espoir", "etude", "fwee", "goodal", "haruharu wonder", "hera",
    "i'm from", "innisfree", "jungsaemmool", "jung saem mool", "kahi", "laka", "laneige", "ma:nyo",
    "medicube", "missha", "peripera", "purito", "purito seoul", "rom&nd", "sulwhasoo", "tirtir",
    "too cool for school", "torriden", "unleashia",
}

# K-beauty brands confirmed to have products on Stylevana (US store). Used to
# add a tracked Stylevana button on the brand hub and as the search query for it.
STYLEVANA_BRANDS = (K_BEAUTY_BRANDS | {"abib", "bringgreen", "about tone", "round lab"}) - {"torriden", "aphrona", "too cool for school"}
STYLEVANA_BRAND_QUERIES = {
    "rom&nd": "romand",
    "ma:nyo": "manyo",
    "d'alba": "dalba",
    "dr.althea": "dr althea",
}

BRAND_SLUG_OVERRIDE = {
    "rom&nd": "romand",
    "d'alba": "dalba",
    "ma:nyo": "manyo",
    "dr.althea": "dr-althea",
    "banila co": "banila-co",
    "i'm from": "im-from",
    "l'oréal paris": "loreal-paris",
    # Merged spelling variants keep the slug of the older, larger page.
    "jung saem mool": "jungsaemmool",
    "m.a.c": "mac",
    "amuse seoul": "amuse",
    "purito seoul": "purito",
}
BRAND_CANON = {
    "rom&nd": "rom&nd",
    "espoir": "espoir",
    "peripera": "Peripera",
    "medicube": "Medicube",
    "biodance": "Biodance",
    "dasique": "dasique",
    "laneige": "Laneige",
    "self-portrait": "Self-Portrait",
    # Punctuation / spacing / short-name variants of the same brand → one official spelling.
    "a.h.c": "AHC", "ahc": "AHC",
    "fanci club": "Fanciclub", "fanciclub": "Fanciclub",
    "jung saem mool": "JUNG SAEM MOOL", "jungsaemmool": "JUNG SAEM MOOL",
    "m.a.c": "M.A.C", "mac": "M.A.C",
    "haruharu": "Haruharu Wonder", "haruharu wonder": "Haruharu Wonder",
    "amuse seoul": "Amuse Seoul", "amuse": "Amuse Seoul",
    "purito seoul": "Purito Seoul", "purito": "Purito Seoul",
    "benefit": "Benefit Cosmetics", "benefit cosmetics": "Benefit Cosmetics",
    "sea": "Sea NY", "sea ny": "Sea NY",
    "sunlove": "SUNLOVE", "sunlovetour": "SUNLOVE",
}
BRAND_DISPLAY = {"chanel": "Chanel", "low classic": "Low Classic", **BRAND_CANON}
BRAND_EXCLUDE = {"amazon", "yesstyle", "stylevana", "vintage"}

# Thin hub rule: a brand / celebrity / show hub that links to only one look is
# kept crawlable via internal links (follow) but kept out of the index and the
# sitemap, so the index budget stays on pages with real depth. /products/ is
# deliberately NOT covered — long-tail product pages are intended assets.
THIN_HUB_MAX_LOOKS = 1


def is_thin_hub(look_count: int) -> bool:
    return look_count <= THIN_HUB_MAX_LOOKS

SHOW_ORDER = [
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
    "Creator Video",
]

# Item categories for /items/{slug}.html. Each category reads the role and
# product name of every item (the same way assets/app.js ITEM_FILTERS does).
ITEM_CATEGORY_DEFS = [
    {
        "slug": "outerwear",
        "label": "Coats & Outerwear",
        "vertical": "fashion",
        "pattern": r"\b(coats?|trench|overcoat|bomber|shearling|jackets?|blazers?|cardigans?|parka)\b",
        "blurb": "Trench coats, shearling, bombers, blazers and cardigans from airport departures, drama stills and brand campaigns.",
    },
    {
        "slug": "tops",
        "label": "Tops & Knitwear",
        "vertical": "fashion",
        "pattern": r"\b(tops?|tees?|t-shirts?|shirts?|blouses?|sweaters?|crewnecks?|hoodies?|turtlenecks?|tank|sweatshirts?|knit|polo|camisole|bralette)\b",
        "blurb": "Turtlenecks, cable knits, poplin shirts, hoodies and ribbed tanks worn in the archive.",
    },
    {
        "slug": "bottoms",
        "label": "Trousers & Bottoms",
        "vertical": "fashion",
        "pattern": r"\b(trousers?|pants?|jeans?|(mini)?skirts?|leggings?|shorts?)\b",
        "blurb": "Wide-leg tailored trousers, baggy jeans, pleated mini skirts, track pants and leggings.",
    },
    {
        "slug": "dresses",
        "label": "Dresses",
        "vertical": "fashion",
        "pattern": r"\b(mini)?dress(?!\s*shirt)\b|\bgown\b|\bjumpsuit\b|\bromper\b",
        "blurb": "Satin midi slips, bow-front minis, floral midi dresses and sequin knits.",
    },
    {
        "slug": "bags",
        "label": "Bags",
        "vertical": "fashion",
        "pattern": r"\b(bags?|tote|clutch|backpack|handbag|hobo|purse)\b",
        "blurb": "Mini shoulder bags, totes, hobo bags, quilted minis and backpacks from the shows.",
    },
    {
        "slug": "shoes",
        "label": "Shoes",
        "vertical": "fashion",
        "pattern": r"\b(shoes?|sneakers?|trainers?|boots?|sandals?|heels?|flats?|loafers?|oxfords?|derby|ballerinas?|mules?)\b",
        "blurb": "Chunky sneakers, knee-high boots, ballet flats, loafers and strappy heeled sandals.",
    },
    {
        "slug": "accessories",
        "label": "Accessories",
        "vertical": "fashion",
        "pattern": r"\b(sunglass(es)?|eyewear|glasses|cap|hat|beanie|scarf|muffler|earrings?|necklace|watch|bracelet|ring|tie|necktie|veil|clip|belt|jewel(lery)?|fascinator|headband)\b",
        "blurb": "Sunglasses, scarves, beanies, pearl earrings, watches, ties, veils and hair clips.",
    },
    {
        "slug": "skincare",
        "label": "Skincare",
        "vertical": "beauty",
        "pattern": r"\b(toner|serum|moisturi[sz]er|sunscreen|sun cream|spf|cleansing|cleanser|essence|ampoule|cream|mask|pad|mist|balm stick|oil|peptide|skin refiner|skin prep|sleeping|uv protector|protector)\b",
        "blurb": "Toners, serums, creams, sunscreens, masks and cleansing steps, original vs. dupe.",
    },
    {
        "slug": "lip",
        "label": "Lips",
        "vertical": "beauty",
        "pattern": r"\blips?\b|\blipstick\b|\bgloss\b|\btint\b(?!\s*base)|\bbalm\b.*\blip\b",
        "blurb": "Lip tints, glosses, liners, serums and balms from K-beauty shelves and idol campaigns.",
    },
    {
        "slug": "base",
        "label": "Base & Cushion",
        "vertical": "beauty",
        "pattern": r"\b(cushion|foundation|concealer|bb cream|tint base|glow base|matte base|second-skin|setting mist|fixer|finisher)\b",
        "blurb": "Cushions, foundations, concealers, tinted bases and setting mists.",
    },
    {
        "slug": "eye",
        "label": "Eye Makeup & Brows",
        "vertical": "beauty",
        "pattern": r"\b(mascara|eyeliner|lash(es)?|eye\s*palette|eye\s*shadow|eyeshadow|shadow\s*palette|brow|aegyo-sal)\b",
        "blurb": "Mascara, eyeliner, eye palettes, aegyo-sal pencils and brow pencils.",
    },
    {
        "slug": "cheek",
        "label": "Cheek & Highlight",
        "vertical": "beauty",
        "pattern": r"\b(blush|cheek|highlighter|contour|shading|glow balm|glow stick|beauty wand|jelly pot)\b",
        "blurb": "Blushes, highlighters, shading sticks and glow balms for the glass-skin cheek.",
    },
    {
        "slug": "devices",
        "label": "Beauty Devices",
        "vertical": "beauty",
        "pattern": r"\b(device|booster pro|led (face|facial)? ?mask)\b",
        "blurb": "At-home LED masks and microcurrent boosters, plus the cheaper tools that do part of the job.",
    },
]
ITEM_LABELS = {d["slug"]: d["label"] for d in ITEM_CATEGORY_DEFS}
# matching order matters — accessories before tops (so "Knit beanie" is not a top)
# and beauty checks devices → base → lips → eyes → cheek → skincare.
FASHION_CATEGORY_ORDER = ["outerwear", "bags", "shoes", "dresses", "bottoms", "accessories", "tops"]
BEAUTY_CATEGORY_ORDER = ["devices", "base", "lip", "eye", "cheek", "skincare"]
_CATEGORY_DEF_BY_SLUG = {d["slug"]: d for d in ITEM_CATEGORY_DEFS}
ITEM_CATEGORY_COMPILED = [
    (slug, _CATEGORY_DEF_BY_SLUG[slug]["vertical"], re.compile(_CATEGORY_DEF_BY_SLUG[slug]["pattern"], re.I))
    for slug in FASHION_CATEGORY_ORDER + BEAUTY_CATEGORY_ORDER
]
_BEAUTY_HAIR_ACCESSORY = re.compile(r"\b(hair clip|hairpin|hair pin|scrunchie|headband|fascinator)\b", re.I)
_BEAUTY_CHEEK_ROLE = re.compile(r"\bcheek\b", re.I)
_BEAUTY_LIP_ROLE = re.compile(r"\blip\b", re.I)


def norm_brand_key(name) -> str:
    return str(name or "").strip().lower().replace("’", "'").replace("‘", "'")


def slugify(text) -> str:
    s = str(text or "").replace("’", "'").replace("‘", "'")
    s = unicodedata.normalize("NFKD", s)
    s = "".join(ch for ch in s if not unicodedata.combining(ch))
    s = s.replace("'", "").lower()
    return re.sub(r"[^a-z0-9]+", "-", s).strip("-")


def brand_slug(name) -> str:
    key = norm_brand_key(name)
    return BRAND_SLUG_OVERRIDE.get(key) or slugify(name)


def brand_display(name) -> str:
    key = norm_brand_key(name)
    return BRAND_DISPLAY.get(key, str(name).strip())


def celeb_slug(name) -> str:
    base = re.sub(r"\s*\([^)]*\)\s*", "", str(name or "")).strip()
    return slugify(base)


def show_slug(name) -> str:
    return slugify(name)


def korea_tip_for(item, side, look):
    """"Tip: Cheaper in Korea" for K-beauty brands; item.koreaTip overrides."""
    if item.get("koreaTip") is False:
        return ""
    custom = item.get("koreaTip").strip() if isinstance(item.get("koreaTip"), str) else ""
    brand = norm_brand_key(item[side].get("brand"))
    if look and look.get("vertical") == "beauty" and brand in K_BEAUTY_BRANDS:
        return custom or "Tip: Cheaper in Korea"
    return ""


def korea_tip_span(tip) -> str:
    return f'<span class="item-korea-tip">· {esc(tip)}</span>' if tip else ""


def item_category_slugs(look, item) -> list:
    """Return the item-category slug(s) for one item (usually exactly one)."""
    role_name = f"{item['role']} {item['original']['name']}"
    full_text = f"{role_name} {item['dupe']['name']}"
    if look.get("vertical") == "fashion":
        for slug, vertical, rx in ITEM_CATEGORY_COMPILED:
            if vertical == "fashion" and rx.search(role_name):
                return [slug]
        for slug, vertical, rx in ITEM_CATEGORY_COMPILED:
            if vertical == "fashion" and rx.search(full_text):
                return [slug]
        return ["accessories"]
    if _BEAUTY_HAIR_ACCESSORY.search(role_name):
        return ["accessories"]
    role_only = item["role"]
    if _BEAUTY_CHEEK_ROLE.search(role_only) and not _BEAUTY_LIP_ROLE.search(role_only):
        return ["cheek"]
    for slug, vertical, rx in ITEM_CATEGORY_COMPILED:
        if vertical == "beauty" and rx.search(role_name):
            return [slug]
    for slug, vertical, rx in ITEM_CATEGORY_COMPILED:
        if vertical == "beauty" and rx.search(full_text):
            return [slug]
    return ["skincare"]


# --------------------------------------------------------------------------
# P1② Multi-dimensional facets: mood · season · occasion · concern
#
# The tags are stored on every LOOK in assets/app.js (mood/season/occasion/
# concern); derive_facets() below is the rule set that wrote them and acts as
# the fallback for any look that arrives without the fields (the Tue/Fri
# update routine appends looks to LOOKS).
# --------------------------------------------------------------------------

LUXURY_BRANDS = {
    "chanel", "dior", "prada", "miu miu", "celine", "bvlgari", "ysl", "khaite", "lemaire",
    "acne studios", "low classic", "theory", "maje", "self-portrait", "coach", "longines",
    "mikimoto", "swarovski", "bode", "eenk", "nothing written", "matin kim", "stand oil",
    "gentle monster",
}

FACET_LABELS = {
    "mood": {
        "old-money": "Old Money",
        "office": "Office",
        "date-night": "Date Night",
        "glam": "Stage & Red Carpet",
        "street": "Seoul Street",
        "cozy": "Cozy Winter",
    },
    "season": {
        "winter": "Winter",
        "fall": "Fall",
        "spring": "Spring",
        "summer": "Summer",
    },
    "concern": {
        "dryness": "Dryness & Hydration",
        "sensitive": "Redness & Sensitivity",
        "brightening": "Dark Spots & Brightening",
        "anti-aging": "Firming & Anti-Aging",
        "pores": "Pores & Texture",
        "acne": "Blemishes & Acne",
    },
    "occasion": {
        "airport": "Airport",
        "office": "Office",
        "date": "Date",
        "stage": "Stage & Red Carpet",
        "wedding": "Wedding Guest",
        "everyday": "Everyday",
    },
}

MOOD_ORDER = ["old-money", "office", "date-night", "glam", "street", "cozy"]
SEASON_ORDER = ["winter", "fall", "spring", "summer"]
CONCERN_ORDER = ["dryness", "sensitive", "brightening", "anti-aging", "pores", "acne"]

FACET_BLURBS = {
    "mood": {
        "old-money": "Tailored coats, cashmere, pearls and monochrome — the quiet-luxury wardrobe K-drama heiresses and brand ambassadors keep wearing, priced twice.",
        "office": "Blazers, tailored trousers, poplin shirts and the understated beauty that goes with a 9-to-6 desk.",
        "date-night": "Velvet, sequins, satin and soft-glow makeup for dinner dates, weddings, parties and year-end nights.",
        "glam": "Stage-cam makeup, sculpted cat-eyes, sequins, crystal earrings and the hero looks from music videos and award stages.",
        "street": "Oversized hoodies, track jackets, baggy jeans, chunky sneakers and Y2K layers straight from Seoul's streets and dance practices.",
        "cozy": "Shearling, cashmere, knit beanies, UGG boots and the layered airport looks that survive a Seoul December.",
    },
    "season": {
        "winter": "Shearling, wool coats, cashmere knits, beanie-and-boot layers and the winter skincare that keeps glass skin through a Seoul December.",
        "fall": "Trench coats, suede, cardigans, blazers and the transitional layered looks between warm and cold.",
        "spring": "Pastel knits, light dresses and fresh, dewy makeup for the first warm weeks of the year.",
        "summer": "Tank tops, tees, mini dresses and the light layers that work when the temperature climbs.",
    },
    "concern": {
        "dryness": "Hyaluronic acid, barrier creams, essences and overnight masks for tight, dull, dehydrated skin.",
        "sensitive": "Cica, heartleaf, madecassoside and oat — calming K-beauty for flushing, stinging, reactive skin.",
        "brightening": "Niacinamide, tranexamic acid, vitamin C, rice and arbutin for dark spots and uneven tone.",
        "anti-aging": "PDRN, retinol, peptides and collagen for firmness, fine lines and tired eyes.",
        "pores": "Toner pads, AHA/BHA and pore-tightening serums for visible pores and rough texture.",
        "acne": "Tea tree, cica and blemish pads for breakouts, spots and excess sebum.",
    },
}


def _facet_text(look, fields=("title", "blurb", "eyebrow", "episode")) -> str:
    return " ".join(str(look.get(f) or "") for f in fields).lower()


def _facet_items_text(look) -> str:
    return " ".join(
        f"{it['role']} {it['original']['name']} {it['dupe']['name']}" for it in look["items"]
    ).lower()


def _facet_brands(look):
    return {norm_brand_key(it[s]["brand"]) for it in look["items"] for s in ("original", "dupe")}


def derive_facets(look) -> dict:
    """Rule-based facet tags (mood/season/occasion/concern) for one look."""
    txt = _facet_text(look)
    title = str(look.get("title") or "").lower()
    it = _facet_items_text(look)
    brands = _facet_brands(look)
    styles = set(look.get("styles") or [])
    tags = set(look.get("tags") or [])
    fashion = look.get("vertical") == "fashion"
    beauty = look.get("vertical") == "beauty"

    mood, season, occasion, concern = set(), set(), set(), set()

    # ---- mood
    if tags & {"glam", "mv", "awards"} or re.search(
            r"\bred carpet\b|\bspotlight\b|sequin|\bcrystal\b|feather|hero look|comic-book|glitter|\bstage\b", txt):
        mood.add("glam")
    if fashion and ("seoul-street" in styles or tags & {"street", "y2k"}):
        mood.add("street")
    if "date-night" in tags or re.search(r"\bdate\b|romantic|wedding|holiday|evening|valentine|anniversary", txt):
        mood.add("date-night")
    if ("office" in tags or re.search(r"office|nine to six|good partner|undercover|power suit", title)
            or (fashion and "office-chic" in styles and "drama" in tags)):
        mood.add("office")
    if (fashion and (brands & LUXURY_BRANDS) and styles & {"office-chic", "clean-girl"}
            and tags & {"drama", "glam", "office", "icon", "idol"}
            and not ("street" in mood and not mood & {"office", "glam", "date-night"})):
        mood.add("old-money")
    if fashion and (
            "airport" in tags
            or re.search(r"\bwinter\b(?![\'’]s)|\bcozy\b|\bcafe\b|\bautumn\b|\bfall\b", txt)
            or re.search(r"shearling|cashmere|beanie|\bugg\b|\bfur\b|muffler|turtleneck|wool coat|overcoat|\btrench\b|\bscarf\b|\bcardigan\b|\bknit\b", it)):
        mood.add("cozy")

    # ---- season
    if (re.search(r"\bwinter\b(?![\'’]s)|christmas|\bdecember\b|\bholiday\b|\bsnow\b", txt)
            or (fashion and re.search(r"shearling|cashmere|beanie|turtleneck|wool coat|wool-blend coat|overcoat|\bugg\b|\bfur\b|muffler|puffer|down jacket|gloves|parka", it))):
        season.add("winter")
    if (re.search(r"\bspring\b|\bprintemps\b|\bapril\b|floral|pastel", txt)
            or (fashion and not season and re.search(r"pastel|floral|pointelle|pistachio", it))):
        season.add("spring")
    if (re.search(r"\bsummer\b|\bjune\b|\bjuly\b|\baugust\b|\bbeach\b|\bvacation\b", txt)
            or (fashion and not season and re.search(r"\btank\b|sleeveless|\bshorts\b|\bsandals\b|mini ?dress|\bsundress\b", it))):
        season.add("summer")
    if (re.search(r"\bautumn\b|\bfall\b|\btrench\b|september|october|november", txt)
            or (fashion and not season and re.search(r"trench|suede|bomber|denim jacket|blazer|cardigan|ankle boots|loafer|argyle|plaid", it))):
        season.add("fall")

    # ---- occasion
    if "airport" in tags or "airport" in title:
        occasion.add("airport")
    if "office" in mood:
        occasion.add("office")
    if "date-night" in mood:
        occasion.add("date")
    if "glam" in mood:
        occasion.add("stage")
    if re.search(r"wedding", txt):
        occasion.add("wedding")
    if ("casual" in tags or "off-duty" in title or "everyday" in title
            or (beauty and "clean-girl" in styles and "glam" not in mood)):
        occasion.add("everyday")

    # ---- concern (beauty looks only)
    if beauty:
        full = f"{txt} {it} {' '.join(tags)}"
        if re.search(r"hyaluron|hydrat|moistur|\bdive.in\b|barrier|atobarrier|\bessence\b|skin refiner|water bank|\baqua\b|\bb5\b|snail|ceramide|squalane|\boat\b|panthenol|\bmoisture\b", full):
            concern.add("dryness")
        if re.search(r"cica|centella|heartleaf|houttuynia|madecassoside|calming|soothing|\brelief\b|tea tree|mugwort|\boat\b|\bb5\b|purito|cicaplast|panthenol|zinc|trouble", full):
            concern.add("sensitive")
        if re.search(r"niacinamide|\btxa\b|tranexamic|vitamin c|vita c|arbutin|\brice\b|glutathione|tone.up|brighten|glow deep|peach|dark spot|tone brightening", full):
            concern.add("brightening")
        if re.search(r"pdrn|retinol|retinal|peptide|collagen|firm|bouncy|wrinkle|lift|booster|age.r|eye patch|eye cream|gua sha|skinbooster|spicule|reedle|bakuchiol|exosome|\bnad\b", full):
            concern.add("anti-aging")
        if re.search(r"\bpore\b|\bpores\b|\bpad\b|\baha\b|\bbha\b|salicylic|peel|tightening|sebum|softener|blackhead|tomato", full):
            concern.add("pores")
        if re.search(r"acne|trouble|tea tree|blemish|\bspot\b|breakout", full):
            concern.add("acne")

    def _order(values, order):
        return [v for v in order if v in values]

    return {
        "mood": _order(mood, MOOD_ORDER),
        "season": _order(season, SEASON_ORDER),
        "occasion": _order(occasion, list(FACET_LABELS["occasion"].keys())),
        "concern": _order(concern, CONCERN_ORDER),
    }


def look_facets(look) -> dict:
    """Facet tags stored on the LOOK literal, falling back to derive_facets()."""
    derived = derive_facets(look)
    out = {}
    for key in ("mood", "season", "occasion", "concern"):
        stored = look.get(key)
        if isinstance(stored, list):
            valid = {v for v in stored if v in FACET_LABELS[key]}
            out[key] = [v for v in FACET_LABELS[key] if v in valid]
        else:
            out[key] = derived[key]
    return out


# --------------------------------------------------------------------------
# P1① Product unit DB — every original/dupe in LOOKS normalized into one
# shared catalogue (mirrors productSlug()/ITEMS in assets/app.js).
# --------------------------------------------------------------------------

OLIVEYOUNG_SEARCH_URL = "https://www.oliveyoung.co.kr/store/search/getSearchMain.do?query={q}"
WCONCEPT_SEARCH_URL = "https://www.wconcept.co.kr/Search?keyword={q}"
CM29_SEARCH_URL = "https://www.29cm.co.kr/store/search?keyword={q}"
MUSINSA_SEARCH_URL = "https://www.musinsa.com/search/goods?keyword={q}"

# Korean retailer domains cited in each item's `src` price note, and where the
# Shop in Korea tab should send a reader for that retailer. Search URLs were
# checked on 2026-12-22 (W Concept, 29CM and Musinsa resolve to live results;
# the brand sites are the domains quoted in `src`).
KR_DOMAIN_RETAILERS = {
    "wconcept.co.kr": {"retailer": "wconcept", "label": "W Concept", "search": WCONCEPT_SEARCH_URL},
    "29cm.co.kr": {"retailer": "29cm", "label": "29CM", "search": CM29_SEARCH_URL},
    "musinsa.com": {"retailer": "musinsa", "label": "Musinsa", "search": MUSINSA_SEARCH_URL},
    "lowclassic.com": {"retailer": "lowclassic", "label": "LOW CLASSIC (Korea)", "url": "https://lowclassic.com/"},
    "standoil.kr": {"retailer": "standoil", "label": "Stand Oil (Korea)", "url": "https://standoil.kr/"},
    "mardimercredi.com": {"retailer": "mardimercredi", "label": "Mardi Mercredi (Korea)", "url": "https://mardimercredi.com/"},
    "dalba.co.kr": {"retailer": "dalba", "label": "d’Alba (Korea)", "url": "https://dalba.co.kr/"},
    "bobbibrown.co.kr": {"retailer": "bobbibrown", "label": "Bobbi Brown Korea", "url": "https://www.bobbibrown.co.kr/"},
    "levi.co.kr": {"retailer": "levis", "label": "Levi’s Korea", "url": "https://www.levi.co.kr/"},
    "shop.vans.co.kr": {"retailer": "vans", "label": "Vans Korea", "url": "https://shop.vans.co.kr/"},
    "innisfree.com": {"retailer": "innisfree", "label": "Innisfree Korea", "url": "https://www.innisfree.com/"},
    "ssfshop.com": {"retailer": "ssfshop", "label": "SSF Shop", "url": "https://www.ssfshop.com/"},
}


def product_name_key(name) -> str:
    """Lower-case, punctuation-free key so 'Gold Serum, 30 ml' == 'Gold Serum 30 ml'."""
    s = str(name or "").replace("’", "'").replace("‘", "'")
    s = re.sub(r"[^a-z0-9]+", " ", s.lower())
    return re.sub(r"\s+", " ", s).strip()


def product_slug(brand, name) -> str:
    return slugify(f"{brand} {product_name_key(name)}")


def parse_krw(text):
    m = re.search(r"KRW\s*([\d,]+)", str(text or ""), re.I)
    return int(m.group(1).replace(",", "")) if m else None


def parse_oliveyoung_krw(text):
    m = re.search(r"KRW\s*([\d,]+)\s+at\s+Olive Young", str(text or ""), re.I)
    return int(m.group(1).replace(",", "")) if m else None


def _offer(retailer, label, href, sponsored, *, query="", side="", brand_name="", item_name="",
           price=None, currency="USD", note="", kind=""):
    return {
        "retailer": retailer, "label": label, "href": href, "sponsored": bool(sponsored),
        "query": query, "side": side, "brand_name": brand_name, "item_name": item_name,
        "price": price, "currency": currency, "note": note, "kind": kind,
    }


def global_offers_for_item(site: "Site", item, side: str) -> list:
    """Shop-globally offers for one side of one item: the existing look-page route
    (originalLink / affiliateUrl, with its AWIN deep link and sponsored flag) plus
    K-beauty alternatives (tagged Amazon search, Stylevana AWIN brand search)."""
    d = item[side]
    brand = d.get("brand", "")
    name = d.get("name", "")
    brand_key = norm_brand_key(brand)
    item_name = f"{brand} {name}"
    offers = []
    if side == "original":
        orig = site.original_link(item)
        query = d.get("query") or item_name
        label = orig["store"]["name"] if orig["store"] else site.retailer_label(orig["retailer"])
        offers.append(_offer(orig["retailer"], label, orig["href"], orig["sponsored"],
                             query=query, side=side, brand_name=brand, item_name=item_name,
                             price=d.get("price"), note="", kind="primary"))
    else:
        retailer = d.get("retailer", "amazon")
        query = d.get("query") or item_name
        href = d.get("url") or site.affiliate_url(retailer, query)
        offers.append(_offer(retailer, site.retailer_label(retailer), href, site.is_live(retailer),
                             query=query, side=side, brand_name=brand, item_name=item_name,
                             price=d.get("price"), note="", kind="primary"))
    existing = {o["retailer"] for o in offers}
    kbeauty = brand_key in K_BEAUTY_BRANDS or brand_key in STYLEVANA_BRANDS
    if kbeauty and brand_key not in BRAND_EXCLUDE:
        if "amazon" not in existing:
            offers.append(_offer("amazon", "Amazon", site.amazon_search_url(item_name), site.amazon_live,
                                 query=item_name, side=side, brand_name=brand, item_name=item_name,
                                 price=d.get("price"), note="search", kind="alt"))
        if "stylevana" not in existing and brand_key in STYLEVANA_BRANDS:
            q = STYLEVANA_BRAND_QUERIES.get(brand_key, brand_display(brand))
            offers.append(_offer("stylevana", "Stylevana", site.stylevana_awin_url(q), site.stylevana_live,
                                 query=q, side=side, brand_name=brand, item_name=item_name,
                                 price=d.get("price"), note="brand search", kind="alt"))
    return offers


def kr_offers_for_item(site: "Site", item, side: str) -> list:
    """Shop-in-Korea offers: Olive Young (K-beauty brands / Olive Young price notes)
    and any Korean retailer or brand site cited in the item's `src` price note."""
    d = item[side]
    brand = d.get("brand", "")
    name = d.get("name", "")
    brand_key = norm_brand_key(brand)
    src = str(d.get("src") or "")
    item_name = f"{brand} {name}"
    offers = []
    seen = set()
    if brand_key in K_BEAUTY_BRANDS or "olive young" in src.lower():
        q = brand_display(brand)
        krw = parse_oliveyoung_krw(src)
        if krw is None and "olive young" in src.lower():
            krw = parse_krw(src)
        note = f"KRW {krw:,} at Olive Young (Dec 2026)" if krw else "Olive Young shelf price, Korea"
        offers.append(_offer("oliveyoung", "Olive Young", OLIVEYOUNG_SEARCH_URL.format(q=quote(q)), False,
                             query=q, side=side, brand_name=brand, item_name=item_name,
                             price=krw, currency="KRW", note=note, kind="kr"))
        seen.add("oliveyoung")
    low = src.lower()
    for domain, meta in KR_DOMAIN_RETAILERS.items():
        if domain in low and meta["retailer"] not in seen:
            krw = parse_krw(src)
            q = brand_display(brand)
            href = meta["search"].format(q=quote(q)) if meta.get("search") else meta["url"]
            note = f"KRW {krw:,} · {domain} (Dec 2026)" if krw else f"{domain} (Dec 2026)"
            offers.append(_offer(meta["retailer"], meta["label"], href, False,
                                 query=q if meta.get("search") else "", side=side, brand_name=brand,
                                 item_name=item_name, price=krw, currency="KRW", note=note, kind="kr"))
            seen.add(meta["retailer"])
    return offers


# --------------------------------------------------------------------------
# JS object-literal reader (no Node needed in the sandbox)
# --------------------------------------------------------------------------

def js_literal_to_py(src: str):
    i, n = 0, len(src)

    def skip():
        nonlocal i
        while i < n:
            c = src[i]
            if c in " \t\r\n":
                i += 1
            elif src.startswith("//", i):
                j = src.find("\n", i)
                i = n if j < 0 else j + 1
            elif src.startswith("/*", i):
                j = src.find("*/", i + 2)
                i = n if j < 0 else j + 2
            else:
                break

    def string():
        nonlocal i
        q = src[i]
        i += 1
        out = []
        while i < n:
            c = src[i]
            if c == "\\":
                nx = src[i + 1]
                if nx == "n":
                    out.append("\n"); i += 2
                elif nx == "t":
                    out.append("\t"); i += 2
                elif nx == "r":
                    out.append("\r"); i += 2
                elif nx == "u":
                    out.append(chr(int(src[i + 2:i + 6], 16))); i += 6
                elif nx == "x":
                    out.append(chr(int(src[i + 2:i + 4], 16))); i += 4
                elif nx == "\n":
                    i += 2
                else:
                    out.append(nx); i += 2
            elif c == q:
                i += 1
                return "".join(out)
            else:
                out.append(c); i += 1
        raise ValueError("unterminated string in JS literal")

    def value():
        nonlocal i
        skip()
        c = src[i]
        if c == "{":
            i += 1
            obj = {}
            while True:
                skip()
                if src[i] == "}":
                    i += 1
                    return obj
                if src[i] in "\"'":
                    key = string()
                else:
                    m = re.match(r"[A-Za-z_$][\w$]*", src[i:])
                    if not m:
                        raise ValueError("bad key at %d: %r" % (i, src[i:i + 40]))
                    key = m.group(0); i += len(key)
                skip()
                if src[i] != ":":
                    raise ValueError("expected : at %d" % i)
                i += 1
                obj[key] = value()
                skip()
                if src[i] == ",":
                    i += 1
                elif src[i] == "}":
                    i += 1
                    return obj
                else:
                    raise ValueError("expected , or } at %d: %r" % (i, src[i:i + 40]))
        if c == "[":
            i += 1
            arr = []
            while True:
                skip()
                if src[i] == "]":
                    i += 1
                    return arr
                arr.append(value())
                skip()
                if src[i] == ",":
                    i += 1
                elif src[i] == "]":
                    i += 1
                    return arr
                else:
                    raise ValueError("expected , or ] at %d: %r" % (i, src[i:i + 40]))
        if c in "\"'":
            return string()
        m = re.match(r"-?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?", src[i:])
        if m:
            i += len(m.group(0))
            t = m.group(0)
            return float(t) if ("." in t or "e" in t.lower()) else int(t)
        m = re.match(r"[A-Za-z_$][\w$]*", src[i:])
        if m:
            w = m.group(0); i += len(w)
            if w == "true":
                return True
            if w == "false":
                return False
            if w in ("null", "undefined"):
                return None
            raise ValueError("bare identifier %r at %d" % (w, i))
        raise ValueError("unexpected char at %d: %r" % (i, src[i:i + 40]))

    v = value()
    skip()
    if i != n:
        raise ValueError("trailing content at %d: %r" % (i, src[i:i + 40]))
    return v


def extract_array(src: str, var_name: str):
    m = re.search(r"const\s+%s\s*=\s*\[" % re.escape(var_name), src)
    if not m:
        raise ValueError("const %s = [ not found in app.js" % var_name)
    start = m.end() - 1
    depth, i, n, instr = 0, start, len(src), None
    while i < n:
        c = src[i]
        if instr:
            if c == "\\":
                i += 2
                continue
            if c == instr:
                instr = None
        elif c in "\"'`":
            instr = c
        elif src.startswith("//", i):
            j = src.find("\n", i)
            i = n if j < 0 else j + 1
            continue
        elif src.startswith("/*", i):
            j = src.find("*/", i + 2)
            i = n if j < 0 else j + 2
            continue
        elif c in "[{(":
            depth += 1
        elif c in "]})":
            depth -= 1
            if depth == 0:
                return js_literal_to_py(src[start:i + 1])
        i += 1
    raise ValueError("could not find end of %s" % var_name)


# --------------------------------------------------------------------------
# Data helpers
# --------------------------------------------------------------------------

def esc(value) -> str:
    return html.escape(str(value), quote=False)


def attr(value) -> str:
    return html.escape(str(value), quote=True)


def js_round(x: float) -> int:
    """Math.round for positive numbers."""
    return int(x + 0.5) if x >= 0 else -int(-x + 0.5)


def fmt_usd(value: float) -> str:
    if float(value).is_integer():
        return "$" + f"{int(round(value)):,}"
    return "$" + f"{value:,.2f}"


def totals(look):
    orig = sum(it["original"]["price"] for it in look["items"])
    dupe = sum(it["dupe"]["price"] for it in look["items"])
    save = js_round((1 - dupe / orig) * 100)
    return {"orig": orig, "dupe": dupe, "save": save}


def item_save_pct(item):
    """Savings % for a dupe item, or None when the item is a same-tier
    `alternative` (no savings claim — see audit_price_inversions)."""
    if item.get("alternative") is True:
        return None
    pct = js_round((1 - item["dupe"]["price"] / item["original"]["price"]) * 100)
    return min(99, max(0, pct))


def audit_price_inversions(looks) -> int:
    """Warn (never fail the build) when a dupe is not cheaper than its original.

    Any item with dupe.price >= original.price would make the "Dupe · Save %"
    badge and table row false. Items flagged `alternative: true` are listed
    separately because they intentionally make no savings claim.
    """
    unflagged, flagged = [], []
    for look in looks:
        for idx, item in enumerate(look.get("items", []), 1):
            try:
                orig_p = float(item["original"]["price"])
                dupe_p = float(item["dupe"]["price"])
            except (KeyError, TypeError, ValueError):
                continue
            if dupe_p >= orig_p:
                row = (look.get("slug", "?"), idx, item.get("role", ""),
                       item["original"]["brand"], item["original"]["name"], orig_p,
                       item["dupe"]["brand"], item["dupe"]["name"], dupe_p)
                (flagged if item.get("alternative") is True else unflagged).append(row)
    total = len(unflagged) + len(flagged)
    if not total:
        print("price audit: OK — no dupe priced at or above its original")
        return 0
    print(f"[price-audit] WARNING: {total} item(s) with dupe.price >= original.price "
          f"({len(unflagged)} unflagged, {len(flagged)} flagged alternative) — build continues",
          file=sys.stderr)
    for tag, rows in (("UNFLAGGED", unflagged), ("alternative", flagged)):
        for slug, idx, role, ob, on, op, db, dn, dp in rows:
            print(f"[price-audit] {tag}: {slug} #{idx} {role} — "
                  f"{ob} {on} ${op:g} -> {db} {dn} ${dp:g}", file=sys.stderr)
    return total


def short_name(name: str) -> str:
    return re.sub(r"\s*\([^)]*\)\s*", "", name).strip()


def card_name(look) -> str:
    return look.get("cardLabel") or (
        short_name(look["celebrity"]) if look.get("celebrity")
        else CARD_LABELS.get(look["slug"]) or look.get("eyebrow") or look["show"]
    )


def truncate(text: str, limit: int) -> str:
    text = " ".join(str(text).split())
    if len(text) <= limit:
        return text
    cut = text[:limit].rsplit(" ", 1)[0].rstrip(",;:—-")
    return cut + "…"


def jsonld_block(obj) -> str:
    payload = json.dumps(obj, ensure_ascii=False, indent=2).replace("</", "<\\/")
    return '<script type="application/ld+json">\n' + payload + "\n</script>"


class Site:
    def __init__(self, app_src: str):
        self.looks = extract_array(app_src, "LOOKS")
        for look in self.looks:
            for item in look.get("items", []):
                for side in ("original", "dupe"):
                    d = item.get(side) or {}
                    key = norm_brand_key(d.get("brand"))
                    if key in BRAND_CANON:
                        d["brand"] = BRAND_CANON[key]
        try:
            self.comparisons = extract_array(app_src, "COMPARISONS")
        except ValueError:
            self.comparisons = []
        self.asset_v = self._string_const(app_src, "ASSET_V") or "20261218k"
        self.price_checked = self._string_const(app_src, "PRICE_CHECKED") or "18 December 2026"
        self.amazon_tag = self._string_const(app_src, "amazonTag") or "kim09f4-20"
        self.amazon_live = self._bool_const(app_src, "amazonLive", True)
        self.yesstyle_live = self._bool_const(app_src, "yesstyleLive", False)
        self.awin_mid = self._string_const(app_src, "awinMid") or "YOUR_AWIN_MID"
        self.awin_affid = self._string_const(app_src, "awinAffid") or "YOUR_AWIN_AFFID"
        self.stylevana_live = self._bool_const(app_src, "stylevanaLive", False)
        self.stylevana_mid = self._string_const(app_src, "stylevanaMid") or "90791"
        self.brand_stores = self._json_object_const(app_src, "BRAND_STORES")
        self.brand_slug_map = {}
        self.celeb_slug_map = {}
        self.show_slug_map = {}
        self._build_hub_slugs()

    def _build_hub_slugs(self):
        celeb_owner, show_owner, brand_owner = {}, {}, {}
        for look in self.looks:
            if look.get("celebrity") and look["celebrity"] not in self.celeb_slug_map:
                slug = celeb_slug(look["celebrity"])
                if slug in celeb_owner and celeb_owner[slug] != look["celebrity"]:
                    raise ValueError(f"celebrity slug collision: {slug}")
                celeb_owner[slug] = look["celebrity"]
                self.celeb_slug_map[look["celebrity"]] = slug
            if look["show"] not in self.show_slug_map:
                slug = show_slug(look["show"])
                if slug in show_owner and show_owner[slug] != look["show"]:
                    raise ValueError(f"show slug collision: {slug}")
                show_owner[slug] = look["show"]
                self.show_slug_map[look["show"]] = slug
            for item in look["items"]:
                for side in ("original", "dupe"):
                    brand = item[side].get("brand")
                    key = norm_brand_key(brand)
                    if not key or key in BRAND_EXCLUDE:
                        continue
                    slug = brand_slug(brand)
                    if key in self.brand_slug_map:
                        continue
                    if slug in brand_owner and brand_owner[slug] != key:
                        raise ValueError(f"brand slug collision: {slug}")
                    brand_owner[slug] = key
                    self.brand_slug_map[key] = slug

    def brand_slug_for(self, brand):
        return self.brand_slug_map.get(norm_brand_key(brand))

    def brand_link(self, brand, prefix="../"):
        text = esc(brand_display(brand))
        slug = self.brand_slug_for(brand)
        if not slug:
            return text
        return f'<a class="brand brand-link" href="{prefix}brands/{slug}.html">{text}</a>'


    @staticmethod
    def _string_const(src, name):
        m = re.search(r"const\s+%s\s*=\s*\"((?:[^\"\\]|\\.)*)\"" % re.escape(name), src)
        if m:
            return m.group(1)
        m = re.search(r"%s:\s*\"((?:[^\"\\]|\\.)*)\"" % re.escape(name), src)
        return m.group(1) if m else None

    @staticmethod
    def _bool_const(src, name, default):
        m = re.search(r"%s:\s*(true|false)" % re.escape(name), src)
        return (m.group(1) == "true") if m else default

    @staticmethod
    def _json_object_const(src, name):
        """Read a JSON-shaped object literal such as BRAND_STORES from app.js."""
        m = re.search(r"const\s+%s\s*=\s*\{" % re.escape(name), src)
        if not m:
            return {}
        start = src.index("{", m.start())
        depth = 0
        in_str = False
        escape = False
        for i in range(start, len(src)):
            ch = src[i]
            if in_str:
                if escape:
                    escape = False
                elif ch == "\\":
                    escape = True
                elif ch == '"':
                    in_str = False
                continue
            if ch == '"':
                in_str = True
            elif ch == "{":
                depth += 1
            elif ch == "}":
                depth -= 1
                if depth == 0:
                    body = src[start:i + 1]
                    try:
                        return json.loads(body)
                    except ValueError:
                        return {}
        return {}

    # ---- affiliate plumbing (mirrors assets/app.js) ----

    def amazon_search_url(self, query: str) -> str:
        return ("https://www.amazon.com/s?k=" + quote(str(query), safe="-_.!~*'()")
                + "&tag=" + self.amazon_tag)

    @staticmethod
    def yesstyle_search_url(query: str) -> str:
        return "https://www.yesstyle.com/en/list.html?q=" + quote(str(query), safe="-_.!~*'()")

    @staticmethod
    def stylevana_search_url(query: str) -> str:
        return "https://www.stylevana.com/en_US/catalogsearch/result/?q=" + quote(str(query), safe="-_.!~*'()")

    def stylevana_awin_url(self, query: str) -> str:
        return ("https://www.awin1.com/cread.php?awinmid=" + self.stylevana_mid
                + "&awinaffid=" + self.awin_affid
                + "&ued=" + quote(self.stylevana_search_url(query), safe="-_.!~*'()"))

    def yesstyle_awin_url(self, query: str) -> str:
        return ("https://www.awin1.com/cread.php?awinmid=" + self.awin_mid
                + "&awinaffid=" + self.awin_affid
                + "&ued=" + quote(self.yesstyle_search_url(query), safe="-_.!~*'()"))

    def affiliate_url(self, retailer: str, query: str) -> str:
        if retailer == "amazon":
            return self.amazon_search_url(query)
        if retailer == "stylevana":
            return self.stylevana_awin_url(query) if self.stylevana_live else self.stylevana_search_url(query)
        return self.yesstyle_awin_url(query) if self.yesstyle_live else self.yesstyle_search_url(query)

    def is_live(self, retailer: str) -> bool:
        if retailer == "amazon":
            return self.amazon_live
        if retailer == "stylevana":
            return self.stylevana_live
        return self.yesstyle_live

    @staticmethod
    def retailer_label(retailer: str) -> str:
        return "Amazon" if retailer == "amazon" else ("Stylevana" if retailer == "stylevana" else "YesStyle")

    def stylevana_brand_query(self, brand_key: str, brand_name: str):
        if brand_key not in STYLEVANA_BRANDS:
            return None
        return STYLEVANA_BRAND_QUERIES.get(brand_key, brand_name)

    def affiliate_attrs(self, retailer: str) -> str:
        return self.link_attrs(self.is_live(retailer))

    @staticmethod
    def link_attrs(sponsored: bool) -> str:
        if sponsored:
            return ' target="_blank" rel="noopener noreferrer nofollow sponsored"'
        return ' target="_blank" rel="noopener noreferrer"'

    # ---- first-party brand stores (mirrors BRAND_STORES / originalLink in app.js) ----

    def brand_store(self, brand):
        return self.brand_stores.get(str(brand or "").strip().lower())

    def original_link(self, item):
        orig = item["original"]
        if orig.get("url"):
            return {"href": orig["url"], "retailer": "amazon", "store": None, "sponsored": True}
        store = self.brand_store(orig.get("brand"))
        if store:
            return {
                "href": orig.get("officialUrl") or store["url"],
                "retailer": "official",
                "store": store,
                "sponsored": bool(store.get("sponsored")),
            }
        query = orig.get("query") or f"{orig['brand']} {orig['name']}"
        if orig.get("retailer") == "stylevana" and self.stylevana_live:
            return {"href": self.stylevana_awin_url(query), "retailer": "stylevana", "store": None,
                    "sponsored": True}
        return {"href": self.amazon_search_url(query), "retailer": "amazon", "store": None,
                "sponsored": self.amazon_live}

    def image_url(self, look, prefix=""):
        return f"{prefix}{look['image']}?v={self.asset_v}"

    def abs_image(self, look):
        return f"{SITE}/{look['image'].lstrip('/')}"

    def by_slug(self, slug):
        for look in self.looks:
            if look["slug"] == slug:
                return look
        return None


# --------------------------------------------------------------------------
# Shared chrome
# --------------------------------------------------------------------------

def header_html(prefix: str) -> str:
    return f'''<a class="skip" href="#main">Skip to content</a>

<header class="site-header">
  <div class="wrap header-top">
    <div class="header-meta"><span>Seoul</span><span class="dot" aria-hidden="true"></span><span>Winter 2026</span></div>
    <a class="masthead" href="{prefix}" aria-label="SEOUL EDIT home"><strong>SEOUL EDIT</strong><span>K-Beauty &amp; Fashion Archive</span></a>
    <div class="header-right">
      <a class="header-link" href="{prefix}search.html">Search</a>
      <a class="header-link" href="{prefix}#compare">Dupe table</a>
      <a class="header-link" href="{prefix}guides/">Guides</a>
      <a class="header-link" href="{prefix}personal-color.html">Color quiz</a>
      <a class="header-link" href="{prefix}#looks">← Lookbooks</a>
    </div>
  </div>
</header>'''


def footer_html(prefix: str) -> str:
    return f'''<footer class="site-footer">
  <div class="wrap">
    <div class="footer-news" id="newsletter">
      <div class="footer-news-copy">
        <span class="footer-news-kicker">Newsletter</span>
        <h4>The SEOUL EDIT Letter</h4>
        <p>Get the free K-Beauty shopping guide — straight to your inbox. New celebrity looks, dupes and Seoul price checks, a few times a month.</p>
      </div>
      <div class="footer-news-form">
        <script async data-uid="c23c2c2f56" src="https://seoul-edit.kit.com/c23c2c2f56/index.js"></script>
        <p class="footer-news-note">Free guide · No spam · Unsubscribe anytime</p>
      </div>
    </div>
    <div class="footer-top">
      <div class="footer-brand">
        <strong>SEOUL EDIT</strong>
        <p>K-beauty and K-fashion looks, decoded into the original pieces and the dupes that look the same.</p>
      </div>
      <div class="footer-col">
        <h5>Explore</h5>
        <a href="{prefix}#looks">All Looks</a>
        <a href="{prefix}personal-color.html">Personal Color Quiz</a>
        <a href="{prefix}#compare">High-end vs. dupe table</a>
        <a href="{prefix}celebs/">Celebrities</a>
        <a href="{prefix}shows/">Shows &amp; scenes</a>
        <a href="{prefix}brands/">Brands</a>
        <a href="{prefix}items/">Shop by item</a>
        <a href="{prefix}products/">Products A–Z</a>
        <a href="{prefix}style/">Style edits</a>
        <a href="{prefix}beauty/concern/">Skin concerns</a>
        <a href="{prefix}search.html">Search</a>
        <a href="{prefix}guides/">Editorial Guides</a>
      </div>
      <div class="footer-col">
        <h5>Information</h5>
        <a href="{prefix}guides/">Editorial Guides</a>
        <a href="{prefix}affiliate-disclosure.html">Affiliate Disclosure</a>
        <a href="{prefix}privacy.html">Privacy Policy</a>
        <a href="{prefix}copyright/">Image Rights</a>
        <a href="{prefix}contact.html">Contact</a>
      </div>
    </div>
    <p class="amazon-note">
      <strong>As an Amazon Associate, we earn from qualifying purchases.</strong>
      SEOUL EDIT also participates in the Stylevana (AWIN) and YesStyle affiliate programmes. Prices are approximate comparison estimates,
      not live quotes, and change with sales, currencies and shipping — confirm the current price on the retailer’s page.
    </p>
    <div class="footer-bottom">
      <span>© 2026 SEOUL EDIT · seouleditmag.com</span>
      <span>Seoul, Korea · English edition</span>
    </div>
  </div>
</footer>'''


# --------------------------------------------------------------------------
# Look page
# --------------------------------------------------------------------------

LOOK_TITLE_COLLISIONS = set()


def seo_title(look, save_pct: int) -> str:
    if look.get("celebrity") and look.get("slug") not in LOOK_TITLE_COLLISIONS:
        if look.get("character"):
            return (f"{look['celebrity']} as {look['character']} ({look['show']}) "
                    f"Outfit & Makeup Dupes — Save {save_pct}% | SEOUL EDIT")
        return f"{look['celebrity']} {look['show']} Outfit & Makeup Dupes — Save {save_pct}% | SEOUL EDIT"
    return f"{look['title']} — Dupes & Prices, Save {save_pct}% | SEOUL EDIT"


def mark_look_title_collisions(site: "Site") -> list:
    """Celebrity-template titles collide when two looks share celebrity, show and save%.

    Those looks fall back to their own (unique) look title — the same shape the
    non-celebrity looks already use — so no two look pages ship the same <title>.
    Returns the collided slugs for the build log.
    """
    LOOK_TITLE_COLLISIONS.clear()
    buckets = {}
    for look in site.looks:
        base = seo_title(look, totals(look)["save"])
        buckets.setdefault(base, []).append(look)
    for base, group in buckets.items():
        if len(group) > 1:
            for look in group:
                LOOK_TITLE_COLLISIONS.add(look["slug"])
    return sorted(LOOK_TITLE_COLLISIONS)


def meta_description(look, t) -> str:
    if look.get("character"):
        who = f"{look['character']} in {look['show']}, played by {look['celebrity']}"
    elif look.get("celebrity"):
        who = f"{look['celebrity']} {look['show']}"
    else:
        who = f"{LOOKS_TITLES.get(look['slug'], look['title'])} ({look['show']})"
    first = look["items"][0]
    first_name = f"{first['original']['brand']} {first['original']['name']}"
    desc = (f"{who} look decoded: {first_name} + {len(look['items']) - 1} more, "
            f"{fmt_usd(t['orig'])} original vs {fmt_usd(t['dupe'])} dupe set — save {t['save']}%.")
    if len(desc) > 158:
        desc = (f"{who} look: {fmt_usd(t['orig'])} original vs {fmt_usd(t['dupe'])} dupe set — "
                f"save {t['save']}% with {len(look['items'])} K-beauty and fashion dupes.")
    if len(desc) > 158:
        desc = desc[:155].rsplit(" ", 1)[0] + "…"
    return desc


LOOKS_TITLES = {}


def reference_section(site: Site, look) -> str:
    ref = look.get("referenceLook")
    if not ref:
        return ""
    platform = ref.get("platform") if ref.get("platform") in ("youtube", "instagram") else "instagram"
    live = bool(ref.get("embedUrl") and ref.get("postUrl"))
    handle = ref.get("handle") or "official account"
    title_id = "ref-" + look["slug"]
    icons = {
        "instagram": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/></svg>',
        "youtube": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10.4 9.5v5l4.4-2.5z" fill="currentColor" stroke="none"/></svg>',
    }
    label = "YouTube" if platform == "youtube" else "Instagram"
    icon = icons[platform]

    embed = ""
    if live:
        embed = (f'<div class="ref-embed"><iframe src="{attr(ref["embedUrl"])}" '
                 f'title="{attr(look["title"])} — official video" loading="lazy" '
                 'allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" '
                 'referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>')
        media_cls = "ref-media is-loaded"
    else:
        embed = (f'<div class="ref-slot">{icon}<span class="ref-slot-tag">Official SNS embed slot</span>'
                 f'<span class="ref-slot-sub">e.g. {esc(handle)} · not linked yet</span></div>')
        media_cls = "ref-media"

    ig = ref.get("instagram") if isinstance(ref.get("instagram"), dict) and ref["instagram"].get("url") else None
    ig_badge = (f'<a class="ref-badge ref-badge-ig" href="{attr(ig["url"])}" target="_blank" rel="noopener nofollow">'
                f'{icons["instagram"]}{esc(ig.get("handle", ""))}</a>') if ig else ""
    ig_open = (f'<a class="ref-open ref-ig" href="{attr(ig["url"])}" target="_blank" rel="noopener nofollow">'
               'View on Instagram <span aria-hidden="true">→</span></a>') if ig else ""

    if live:
        open_link = (f'<a class="ref-open" href="{attr(ref["postUrl"])}" target="_blank" rel="noopener nofollow">'
                     'Open official post <span aria-hidden="true">→</span></a>')
    else:
        open_link = ('<button class="ref-open is-slot" type="button">Open official post '
                     '<span aria-hidden="true">→</span></button>')

    return f'''
        <section class="ref-look" aria-labelledby="{title_id}">
          <div class="ref-head">
            <h2 class="ref-title" id="{title_id}">Reference look <span aria-hidden="true">·</span> <small>Official SNS</small></h2>
            <span class="ref-badges">
              <span class="ref-badge" data-platform="{platform}">{icon}{label}</span>
              {ig_badge}
            </span>
          </div>
          <div class="{media_cls}" data-platform="{platform}">
            {embed}
          </div>
          <div class="ref-foot">
            <span class="ref-handle">{esc(handle)}</span>
            <p class="ref-caption">{esc(ref.get("caption", ""))}</p>
            <span class="ref-links">{open_link}{ig_open}</span>
          </div>
          <p class="ref-fine">Only the brand’s own channel is embedded here — never a re-upload. The still at the top of this page is one frame of that film, credited above.</p>
        </section>'''


def hex_tone(hex_color) -> str:
    """Map a HEX colour to a short tone label (mirrors assets/app.js hexTone)."""
    m = re.match(r"^#?([0-9a-fA-F]{6})$", str(hex_color or "").strip())
    if not m:
        return ""
    n = int(m.group(1), 16)
    r, g, b = ((n >> 16) & 255) / 255.0, ((n >> 8) & 255) / 255.0, (n & 255) / 255.0
    mx, mn = max(r, g, b), min(r, g, b)
    l = (mx + mn) / 2
    h = s = 0.0
    if mx != mn:
        d = mx - mn
        s = d / (2 - mx - mn) if l > 0.5 else d / (mx + mn)
        if mx == r:
            h = (g - b) / d + (6 if g < b else 0)
        elif mx == g:
            h = (b - r) / d + 2
        else:
            h = (r - g) / d + 4
        h *= 60
    hue = ((h % 360) + 360) % 360
    if s < 0.18:
        family, temp = "nude", ("light" if l > 0.72 else "soft")
    elif hue >= 345 or hue < 15:
        family, temp = "rose red", "warm"
    elif hue < 40:
        family, temp = "coral", "warm"
    elif hue < 70:
        family, temp = "peach", "warm"
    elif hue < 160:
        family, temp = "brown", "warm"
    elif hue < 260:
        family, temp = "berry", "cool"
    elif hue < 320:
        family, temp = "mauve", "cool"
    else:
        family, temp = "rose", "cool"
    depth = "deep " if (s >= 0.18 and l < 0.45) else ""
    label = depth + temp + " " + family
    return label[0].upper() + label[1:]


def swatch_html(item) -> str:
    """TruHue-style colour compare strip: original dot ↔ dupe dot with HEX + tone."""
    o = str(item.get("swatchOriginal") or "").strip()
    d = str(item.get("swatchDupe") or "").strip()
    if not o or not d:
        return ""
    to, td = hex_tone(o), hex_tone(d)
    return f'''
          <div class="item-swatch" aria-label="Color comparison: original {attr(o)} {attr(to)} versus dupe {attr(d)} {attr(td)}">
            <div class="swatch-side">
              <span class="swatch-dot" style="--swatch: {attr(o)}" title="Original {attr(o)}"></span>
              <span class="swatch-copy"><span class="swatch-label">Original color</span><span class="swatch-hex">{esc(o)}</span><span class="swatch-tone">{esc(to)}</span></span>
            </div>
            <span class="swatch-arrow" aria-hidden="true">↔</span>
            <div class="swatch-side is-dupe">
              <span class="swatch-dot" style="--swatch: {attr(d)}" title="Dupe {attr(d)}"></span>
              <span class="swatch-copy"><span class="swatch-label">Dupe color</span><span class="swatch-hex">{esc(d)}</span><span class="swatch-tone">{esc(td)}</span></span>
            </div>
          </div>'''


# --------------------------------------------------------------------------
# Match confidence labels — EXACT / SIMILAR / INSPIRED (mirrors assets/app.js)
# --------------------------------------------------------------------------

MATCH_TEXT = {"EXACT": "Exact match", "SIMILAR": "Similar", "INSPIRED": "Inspired"}
_MATCH_RETAILERS = {"amazon", "yesstyle", "stylevana"}
_MATCH_STOP = set(
    "for the and with ml oz gr spf set pack count sheets ea amazon listing official version "
    "women men unisex korean k beauty skincare face facial care size refill new free plus".split()
)


def _match_words(value) -> str:
    return " " + " ".join(re.sub(r"[^a-z0-9]+", " ", str(value or "").lower()).split()) + " "


def _match_tokens(value) -> set:
    return {t for t in re.findall(r"[a-z0-9]+", str(value or "").lower())
            if len(t) >= 2 and t not in _MATCH_STOP}


def match_label(look, item, side) -> str:
    """EXACT / SIMILAR / INSPIRED for one side of one item, derived from the data.

    EXACT     brand is named in the look's own title, credit or episode (the
              credited campaign brand). A dupe side is EXACT only when the same
              brand is credited AND its product name is spelled out in the
              reference (4+ distinctive name words).
    SIMILAR   the original side when its brand is not credited (a look-alike
              reference piece, not a confirmed ID); or a dupe rated 80%+.
    INSPIRED  a dupe rated under 80% (same role, formula/shade changed).
    Optional per-side override: item[side]['match'] = EXACT | SIMILAR | INSPIRED.
    """
    d = item.get(side) or {}
    explicit = str(d.get("match") or "").strip().upper()
    if explicit in MATCH_TEXT:
        return explicit
    ref_raw = " ".join(str(look.get(k) or "") for k in ("title", "credit", "episode"))
    ref = _match_words(ref_raw)
    brand = _match_words(d.get("brand")).strip()
    if brand and brand not in _MATCH_RETAILERS and f" {brand} " in ref:
        if side == "original":
            return "EXACT"
        if len(_match_tokens(d.get("name")) & _match_tokens(ref_raw)) >= 4:
            return "EXACT"
    if side == "original":
        return "SIMILAR"
    m = re.search(r"(\d+)\s*%", str(item.get("matchScore") or ""))
    score = int(m.group(1)) if m else 80
    return "SIMILAR" if score >= 80 else "INSPIRED"


def match_tag_html(label: str) -> str:
    text = MATCH_TEXT.get(label, label)
    return f'<span class="match-tag match-{esc(str(label).lower())}">{esc(text)}</span>'


def match_key_html() -> str:
    return (
        '<p class="match-key"><b>Match key</b> '
        f'{match_tag_html("EXACT")} brand named in the look’s credited film or campaign · '
        f'{match_tag_html("SIMILAR")} different piece, same silhouette or formula (80%+ match) · '
        f'{match_tag_html("INSPIRED")} same role, but formula, shade or finish changed.</p>'
    )


def compare_note_html(note) -> str:
    """"Same: … · Diff: …" one-liner, each half toned separately."""
    if not note:
        return ""
    parts = [p.strip() for p in str(note).split("·")]
    cells = []
    for i, part in enumerate(parts):
        cls = "item-compare-diff" if part.lower().startswith("diff:") else "item-compare-same"
        sep = '<span class="item-compare-sep" aria-hidden="true">·</span> ' if i else ""
        cells.append(f'{sep}<span class="{cls}">{esc(part)}</span>')
    return f'<p class="item-compare">{" ".join(cells)}</p>'


def offer_link_html(site: Site, o, look_slug, css="offer-link"):
    side_label = "Original" if o["side"] == "original" else "Dupe"
    note = f' <span class="offer-note">{esc(o["note"])}</span>' if o.get("note") else ""
    return (
        f'<a class="{css}" href="{attr(o["href"])}"{site.link_attrs(o["sponsored"])} '
        f'data-affiliate="{attr(o["retailer"])}" data-shop="{attr(o["side"] or "dupe")}" '
        f'data-look-slug="{attr(look_slug)}" data-brand-name="{attr(o["brand_name"])}" '
        f'data-item="{attr(o["item_name"])}" data-query="{attr(o["query"])}">'
        f'<span class="offer-label">{esc(o["label"])}</span> '
        f'<span class="offer-side">{side_label}</span>{note}'
        f' <span aria-hidden="true">→</span></a>'
    )


def collect_item_offers(site: Site, item):
    """(global_offers, kr_offers) for both sides of one item, de-duplicated."""
    global_offers, kr = [], []
    seen_g, seen_k = set(), set()
    for side in ("original", "dupe"):
        for o in global_offers_for_item(site, item, side):
            if o["href"] in seen_g:
                continue
            seen_g.add(o["href"])
            global_offers.append(o)
        for o in kr_offers_for_item(site, item, side):
            if o["retailer"] in seen_k:
                continue
            seen_k.add(o["retailer"])
            kr.append(o)
    return global_offers, kr


def item_offers_html(site: Site, item, look, uid: str) -> str:
    """Shop in Korea / Shop globally tabs for one item row (CSS-only radio tabs,
    so they work on static look pages without JavaScript)."""
    global_offers, kr = collect_item_offers(site, item)
    if not global_offers and not kr:
        return ""
    look_slug = look["slug"]
    kr_items = "".join(offer_link_html(site, o, look_slug) for o in kr)
    gl_items = "".join(offer_link_html(site, o, look_slug) for o in global_offers)
    if kr:
        return f'''
      <div class="item-offers shop-tabs">
        <div class="shop-tab-row">
          <input class="shop-tab-input is-kr" type="radio" name="shop-{attr(uid)}" id="shop-kr-{attr(uid)}" checked>
          <label class="shop-tab shop-tab-sm" for="shop-kr-{attr(uid)}">Shop in Korea <span>{len(kr)}</span></label>
          <input class="shop-tab-input is-global" type="radio" name="shop-{attr(uid)}" id="shop-global-{attr(uid)}">
          <label class="shop-tab shop-tab-sm" for="shop-global-{attr(uid)}">Shop globally <span>{len(global_offers)}</span></label>
        </div>
        <div class="shop-panel shop-panel-kr">{kr_items}</div>
        <div class="shop-panel shop-panel-global">{gl_items}</div>
      </div>'''
    return f'''
      <div class="item-offers shop-tabs">
        <div class="shop-tab-row">
          <input class="shop-tab-input is-global" type="radio" name="shop-{attr(uid)}" id="shop-global-{attr(uid)}" checked>
          <label class="shop-tab shop-tab-sm" for="shop-global-{attr(uid)}">Shop globally <span>{len(global_offers)}</span></label>
        </div>
        <div class="shop-panel shop-panel-global">{gl_items}</div>
      </div>'''


def item_markup(site: Site, item, look, index: int = 0, prefix: str = "../") -> str:
    retailer = item["dupe"].get("retailer", "amazon")
    dupe_query = item["dupe"].get("query") or f"{item['dupe']['brand']} {item['dupe']['name']}"
    orig_query = item["original"].get("query") or f"{item['original']['brand']} {item['original']['name']}"
    dupe_href = item["dupe"].get("url") or site.affiliate_url(retailer, dupe_query)
    orig = site.original_link(item)
    orig_href = orig["href"]
    orig_shop = orig["store"]["name"] if orig["store"] else site.retailer_label(orig["retailer"])
    save = item_save_pct(item)
    is_alt = save is None
    orig_name = f"{item['original']['brand']} {item['original']['name']}"
    dupe_name = f"{item['dupe']['brand']} {item['dupe']['name']}"
    dupe_shop = site.retailer_label(retailer)
    orig_slug = product_slug(item["original"]["brand"], item["original"]["name"])
    dupe_slug = product_slug(item["dupe"]["brand"], item["dupe"]["name"])
    match = (f'<span class="item-match">{esc(item["matchScore"])}</span>'
             if item.get("matchScore") else "")
    orig_tag = match_tag_html(match_label(look, item, "original"))
    dupe_tag = match_tag_html(match_label(look, item, "dupe"))
    compare = compare_note_html(item.get("compareNote"))
    checked = (f'<p class="item-checked">{esc(item["checkedAt"])}</p>'
               if item.get("checkedAt") else "")
    swatch = swatch_html(item)
    orig_tip = korea_tip_span(korea_tip_for(item, "original", look))
    dupe_tip = korea_tip_span(korea_tip_for(item, "dupe", look))
    dupe_badge = "Alternative" if is_alt else f"Dupe · Save {save}%"
    dupe_word = "Alternative" if is_alt else "Dupe"
    diff_right = (f"+{fmt_usd(item['dupe']['price'] - item['original']['price'])} more" if is_alt
                  else f"SAVE {save}%")
    dupe_buy_label = "SHOP ALTERNATIVE" if is_alt else "SHOP DUPE"
    dupe_buy_aria = "Shop the alternative" if is_alt else "Shop the dupe"
    offers = item_offers_html(site, item, look, f"{look['slug']}-{index}")
    return f'''
        <div class="item">
          <div class="item-head">
            <p class="item-role">{esc(item["role"])}</p>
            {match}
          </div>
          {swatch}
          <div class="item-cols">
            <div class="item-col orig">
              <span class="item-col-tags"><span class="item-badge">Original</span>{orig_tag}</span>
              {site.brand_link(item["original"]["brand"])}
              <a class="name item-product-link" href="{prefix}products/{orig_slug}.html" title="View product page">{esc(item["original"]["name"])}</a>
              <span class="amt">{fmt_usd(item["original"]["price"])}</span>
              {orig_tip}
            </div>
            <div class="item-col dupe">
              <span class="item-col-tags"><span class="item-badge">{dupe_badge}</span>{dupe_tag}</span>
              {site.brand_link(item["dupe"]["brand"])}
              <a class="name item-product-link" href="{prefix}products/{dupe_slug}.html" title="View product page">{esc(item["dupe"]["name"])}</a>
              <span class="amt">{fmt_usd(item["dupe"]["price"])}</span>
              {dupe_tip}
            </div>
          </div>
          <p class="item-diff"><span class="item-diff-range">Original {fmt_usd(item["original"]["price"])} <span aria-hidden="true">→</span> {dupe_word} {fmt_usd(item["dupe"]["price"])}</span><span class="item-diff-save">{diff_right}</span></p>
          <div class="item-actions">
            <a class="item-buy is-orig" href="{attr(orig_href)}"{site.link_attrs(orig["sponsored"])} data-affiliate="{attr(orig["retailer"])}" data-shop="original" data-brand-name="{attr(item["original"]["brand"])}" data-item="{attr(orig_name)}" data-query="{attr(orig_query)}" aria-label="Shop the original {attr(orig_name)} on {attr(orig_shop)}">SHOP ORIGINAL <span aria-hidden="true">→</span></a>
            <a class="item-buy is-dupe" href="{attr(dupe_href)}"{site.affiliate_attrs(retailer)} data-affiliate="{attr(retailer)}" data-shop="dupe" data-brand-name="{attr(item["dupe"]["brand"])}" data-item="{attr(dupe_name)}" data-query="{attr(dupe_query)}" aria-label="{dupe_buy_aria} {attr(dupe_name)} on {attr(dupe_shop)}">{dupe_buy_label} <span aria-hidden="true">→</span></a>
          </div>
          {offers}
          <p class="item-product-links"><a href="{prefix}products/{orig_slug}.html">Product page: {esc(orig_name)} <span aria-hidden="true">→</span></a><a href="{prefix}products/{dupe_slug}.html">Product page: {esc(dupe_name)} <span aria-hidden="true">→</span></a></p>
          {compare}
          <p class="item-note">{esc(item["note"])}</p>
          {checked}
        </div>'''


def comparison_table(look, t) -> str:
    rows = []
    for item in look["items"]:
        save = item_save_pct(item)
        orig_tag = match_tag_html(match_label(look, item, "original"))
        dupe_tag = match_tag_html(match_label(look, item, "dupe"))
        match_score = esc(item.get("matchScore", ""))
        compare = esc(item.get("compareNote", ""))
        checked = esc(item.get("checkedAt", ""))
        match_cell = ""
        if item.get("swatchOriginal") and item.get("swatchDupe"):
            match_cell += (f'<span class="tbl-swatch" aria-label="Original {attr(item["swatchOriginal"])} vs dupe {attr(item["swatchDupe"])}">'
                           f'<span class="swatch-dot swatch-dot-sm" style="--swatch: {attr(item["swatchOriginal"])}"></span>'
                           f'<span class="swatch-arrow" aria-hidden="true">↔</span>'
                           f'<span class="swatch-dot swatch-dot-sm" style="--swatch: {attr(item["swatchDupe"])}"></span></span>')
        if match_score:
            match_cell += f'<span class="tbl-match">{match_score}</span>'
        if compare:
            match_cell += f'<span class="tbl-compare">{compare}</span>'
        if checked:
            match_cell += f'<span class="tbl-checked">{checked}</span>'
        save_cell = "—" if save is None else f"{save}%"
        rows.append(
            "          <tr>"
            f"<td>{esc(item['role'])}</td>"
            f"<td class=\"tbl-match-cell\">{match_cell}</td>"
            f"<td><b>{esc(item['original']['brand'])}</b> {esc(item['original']['name'])} {orig_tag}</td>"
            f"<td>{fmt_usd(item['original']['price'])}</td>"
            f"<td><b>{esc(item['dupe']['brand'])}</b> {esc(item['dupe']['name'])} {dupe_tag}</td>"
            f"<td>{fmt_usd(item['dupe']['price'])}</td>"
            f"<td class=\"save\">{save_cell}</td>"
            "</tr>"
        )
    rows.append(
        "          <tr class=\"look-table-total\">"
        "<td><b>Full set</b></td>"
        "<td></td>"
        f"<td colspan=\"2\"><b>{fmt_usd(t['orig'])}</b> original set</td>"
        f"<td colspan=\"2\"><b>{fmt_usd(t['dupe'])}</b> dupe set</td>"
        f"<td class=\"save\">Save {t['save']}%</td>"
        "</tr>"
    )
    return f'''
          <div class="guide-table-wrap">
            <table class="guide-table look-compare-table">
              <caption class="sr-only">{esc(look["title"])} — original vs. dupe price and match comparison for {len(look["items"])} pieces</caption>
              <thead>
                <tr><th scope="col">Item</th><th scope="col">Match</th><th scope="col">Original</th><th scope="col">Original price</th><th scope="col">Dupe</th><th scope="col">Dupe price</th><th scope="col">Save</th></tr>
              </thead>
              <tbody>
{chr(10).join(rows)}
              </tbody>
            </table>
          </div>'''


def related_looks(look, looks, limit=4):
    others = [o for o in looks if o["slug"] != look["slug"]]

    def score(o):
        s = 0
        if look.get("celebrity") and o.get("celebrity") and short_name(o["celebrity"]) == short_name(look["celebrity"]):
            s += 100
        if o.get("show") == look.get("show"):
            s += 40
        if o.get("vertical") == look.get("vertical"):
            s += 20
        if set(look.get("styles", [])) & set(o.get("styles", [])):
            s += 10
        if set(look.get("tags", [])) & set(o.get("tags", [])):
            s += 5
        return s

    order = {o["slug"]: idx for idx, o in enumerate(looks)}
    ranked = sorted(others, key=lambda o: (-score(o), order[o["slug"]]))
    picked = ranked[:limit]
    # guarantee the full archive is reachable from every page
    if len(picked) < limit:
        for o in others:
            if o not in picked:
                picked.append(o)
            if len(picked) == limit:
                break
    return picked


def related_cards_html(look, looks) -> str:
    cards = []
    for o in related_looks(look, looks, 4):
        t = totals(o)
        idx = looks.index(o) + 1
        cards.append(
            f'\n        <a class="guide-card" href="{o["slug"]}.html">'
            f'\n          <span class="guide-num">Look {idx:02d} · {VERTICAL_LABELS[o["vertical"]]}</span>'
            f'\n          <h3>{esc(o["title"])}</h3>'
            f'\n          <p>{esc(truncate(o.get("blurb", ""), 130))}</p>'
            f'\n          <span class="guide-meta">{esc(card_name(o))} · {esc(o["show"])} · {fmt_usd(t["dupe"])} dupe set · Save {t["save"]}%</span>'
            f'\n        </a>'
        )
    return "".join(cards)


# --------------------------------------------------------------------------
# Per-look FAQ (visible accordion + FAQPage JSON-LD)
# --------------------------------------------------------------------------

def join_and(parts) -> str:
    parts = list(parts)
    if len(parts) == 1:
        return parts[0]
    return ", ".join(parts[:-1]) + " and " + parts[-1]


def original_display_name(item) -> str:
    brand, name = item["original"]["brand"], item["original"]["name"]
    if name.lower().startswith(brand.lower()):
        return name
    return f"{brand} {name}"


def celebrity_in_title(look) -> bool:
    """True when the look title already repeats the celebrity's first name."""
    celeb = (look.get("celebrity") or "").strip()
    if not celeb:
        return False
    first = re.split(r"[\s(]", celeb)[0]
    if len(first) < 1:
        return False
    return re.search(r"\b%s\b" % re.escape(first), look["title"], re.I) is not None


def possessive(name: str) -> str:
    return name + ("'" if name.endswith("s") else "'s")


def look_faq(site: Site, look, t) -> list:
    """Three plain-text Q/A pairs derived from the look data (page + JSON-LD share them)."""
    title = look["title"]
    celeb = (look.get("celebrity") or "").strip()
    celeb_short = short_name(celeb) if celeb else ""
    character = (look.get("character") or "").strip()
    show = look["show"].rstrip().rstrip("?").rstrip()
    beauty = look["vertical"] == "beauty"
    verb = "use" if beauty else "wear"
    noun = "product" if beauty else "piece"
    n = len(look["items"])
    in_title = celebrity_in_title(look)
    all_word = "Both" if n == 2 else f"All {n}"

    # Q1 — what is in the look
    if character and celeb:
        q1 = f"What did {celeb} {verb} as {character} in {show}?"
    elif celeb and in_title:
        q1 = f"What did {celeb} {verb} in this look?"
    elif celeb:
        q1 = f"What did {celeb} {verb} in the {title}?"
    elif beauty:
        q1 = f"What products are in {title}?"
    else:
        q1 = f"What pieces make up the {title} look?"

    listing = join_and(
        f"{original_display_name(it)} ({fmt_usd(it['original']['price'])})" for it in look["items"]
    )
    plural = f"{noun}s" if n != 1 else noun
    if beauty:
        a1 = (f"{title} is built around {n} {plural}: {listing}. "
              "Each one is paired with an affordable dupe that does the same job in the routine.")
    else:
        a1 = (f"{title} is built around {n} {plural}: {listing}. "
              "Each piece is matched with a cheaper dupe chosen for the same silhouette and finish.")

    # Q2 — where to buy originals and dupes
    if celeb and not in_title:
        q2 = f"Where can I buy {possessive(celeb_short)} look or affordable dupes?"
    elif "'s" in title or "’s" in title:
        q2 = f"Where can I buy {title} pieces or affordable dupes?"
    else:
        q2 = f"Where can I buy the {title} pieces or affordable dupes?"

    official_names = []
    amazon_orig = 0
    stylevana_orig = 0
    for it in look["items"]:
        ol = site.original_link(it)
        if ol["retailer"] == "official" and ol["store"]:
            if ol["store"]["name"] not in official_names:
                official_names.append(ol["store"]["name"])
        elif ol["retailer"] == "amazon":
            amazon_orig += 1
        elif ol["retailer"] == "stylevana":
            stylevana_orig += 1
    dupe_amazon = sum(1 for it in look["items"] if it["dupe"].get("retailer", "amazon") == "amazon")
    dupe_stylevana = sum(1 for it in look["items"] if it["dupe"].get("retailer", "amazon") == "stylevana")
    dupe_yesstyle = n - dupe_amazon - dupe_stylevana
    all_pieces = 'both' if n == 2 else 'all ' + str(n)
    orig_places = []
    if official_names:
        orig_places.append("official stores for " + join_and(official_names))
    if stylevana_orig:
        orig_places.append("Stylevana")
    if amazon_orig:
        orig_places.append("Amazon")
    if len(orig_places) == 1 and not official_names:
        orig_sentence = f"{all_word} originals link to {orig_places[0]}."
    else:
        orig_sentence = f"Shop the originals at {join_and(orig_places)}."
    dupe_places = []
    if dupe_amazon:
        dupe_places.append(f"Amazon ({dupe_amazon})" if dupe_stylevana or dupe_yesstyle else "Amazon")
    if dupe_stylevana:
        dupe_places.append(f"Stylevana ({dupe_stylevana})" if dupe_amazon or dupe_yesstyle else "Stylevana")
    if dupe_yesstyle:
        dupe_places.append(f"YesStyle ({dupe_yesstyle})" if dupe_amazon or dupe_stylevana else "YesStyle")
    if len(dupe_places) == 1:
        dupe_sentence = f"Affordable dupes for {all_pieces} pieces are on {dupe_places[0]}."
    else:
        dupe_sentence = f"Affordable dupes are split between {join_and(dupe_places)}."
    buy_sentence = f"{orig_sentence} {dupe_sentence}"
    a2 = (f"{buy_sentence} The SHOP ORIGINAL and SHOP DUPE buttons on this page "
          "open the matching store, product or search page; some links are affiliate links.")

    # Q3 — original total vs. dupe set
    dupe_label = "Amazon dupe set" if dupe_amazon == n else "dupe set"
    if celeb and not in_title:
        q3 = f"How much does {possessive(celeb_short)} look cost vs. the {dupe_label}?"
    else:
        q3 = f"How much does {title} cost vs. the {dupe_label}?"
    save_usd = fmt_usd(round(t["orig"] - t["dupe"], 2))
    dupe_phrase = "the Amazon dupe set" if dupe_amazon == n else "the dupe set"
    a3 = (f"The original set totals {fmt_usd(t['orig'])} and {dupe_phrase} comes to {fmt_usd(t['dupe'])}, "
          f"so swapping every piece saves {save_usd} ({t['save']}%). Prices are comparison estimates in USD "
          f"checked on {site.price_checked}, not live quotes, so confirm the current price on the retailer’s page.")

    return [{"q": q1, "a": a1}, {"q": q2, "a": a2}, {"q": q3, "a": a3}]


def faq_jsonld(faq) -> dict:
    return {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": entry["q"],
                "acceptedAnswer": {"@type": "Answer", "text": entry["a"]},
            }
            for entry in faq
        ],
    }


def faq_section(faq) -> str:
    rows = []
    for i, entry in enumerate(faq, 1):
        rows.append(f'''        <details class="faq-item" open>
          <summary><span class="faq-num" aria-hidden="true">{i:02d}</span><span class="faq-q">{esc(entry["q"])}</span></summary>
          <p class="faq-a">{esc(entry["a"])}</p>
        </details>''')
    return f'''
    <section class="look-faq" aria-labelledby="look-faq-title">
      <div class="look-faq-head">
        <p class="look-faq-kicker">FAQ</p>
        <h2 id="look-faq-title">Frequently asked</h2>
        <p class="look-faq-note">Quick answers on the pieces, where to buy them, and what the dupe swap saves.</p>
      </div>
      <div class="look-faq-list">
{chr(10).join(rows)}
      </div>
    </section>'''


def look_jsonld(site: Site, look, t, canonical, desc, faq=None) -> str:
    product = {
        "@context": "https://schema.org",
        "@type": "Product",
        "name": (f"{look['title']} — {look['celebrity']} as {look['character']} ({look['show']})"
                 if look.get("celebrity") and look.get("character") else
                 f"{look['title']} — {look.get('celebrity') or look['show']}"),
        "description": truncate(look.get("blurb", ""), 300),
        "image": site.abs_image(look),
        "brand": {"@type": "Brand", "name": "SEOUL EDIT"},
        "category": VERTICAL_LABELS[look["vertical"]],
        "url": canonical,
        "offers": {
            "@type": "AggregateOffer",
            "priceCurrency": "USD",
            "lowPrice": f"{t['dupe']:.2f}",
            "highPrice": f"{t['orig']:.2f}",
            "offerCount": len(look["items"]) * 2,
            "url": canonical,
        },
    }
    list_items = []
    for pos, item in enumerate(look["items"], 1):
        retailer = item["dupe"].get("retailer", "amazon")
        dupe_query = item["dupe"].get("query") or f"{item['dupe']['brand']} {item['dupe']['name']}"
        orig_query = item["original"].get("query") or f"{item['original']['brand']} {item['original']['name']}"
        list_items.append({
            "@type": "ListItem",
            "position": pos,
            "name": item["role"],
            "item": {
                "@type": "Product",
                "name": f"{item['original']['brand']} {item['original']['name']}",
                "brand": {"@type": "Brand", "name": item["original"]["brand"]},
                "image": site.abs_image(look),
                "offers": [
                    {
                        "@type": "Offer",
                        "name": "Original",
                        "price": f"{item['original']['price']:.2f}",
                        "priceCurrency": "USD",
                        "url": site.original_link(item)["href"],
                        "availability": "https://schema.org/InStock",
                    },
                    {
                        "@type": "Offer",
                        "name": f"Dupe — {item['dupe']['brand']} {item['dupe']['name']}",
                        "price": f"{item['dupe']['price']:.2f}",
                        "priceCurrency": "USD",
                        "url": item["dupe"].get("url") or site.affiliate_url(retailer, dupe_query),
                        "availability": "https://schema.org/InStock",
                    },
                ],
            },
        })
    item_list = {
        "@context": "https://schema.org",
        "@type": "ItemList",
        "name": f"{look['title']} — original vs. dupe shopping list",
        "numberOfItems": len(look["items"]),
        "itemListElement": list_items,
    }
    breadcrumb = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "SEOUL EDIT", "item": f"{SITE}/"},
            {"@type": "ListItem", "position": 2, "name": "Looks", "item": f"{SITE}/#looks"},
            {"@type": "ListItem", "position": 3, "name": look["title"], "item": canonical},
        ],
    }
    blocks = [jsonld_block(product), jsonld_block(item_list), jsonld_block(breadcrumb)]
    if faq:
        blocks.append(jsonld_block(faq_jsonld(faq)))
    return "\n".join(blocks)


def look_hub_links(site: Site, look) -> str:
    """Crawlable links from a look page to its celebrity, show, brand and item hubs."""
    links = []
    if look.get("celebrity"):
        cslug = site.celeb_slug_map.get(look["celebrity"])
        if cslug:
            links.append(f'<a href="../celebs/{cslug}.html">{esc(look["celebrity"])}</a>')
    sslug = site.show_slug_map.get(look["show"])
    if sslug:
        links.append(f'<a href="../shows/{sslug}.html">{esc(look["show"])}</a>')
    seen_brands = []
    for item in look["items"]:
        for side in ("original", "dupe"):
            brand = item[side].get("brand")
            key = norm_brand_key(brand)
            if key in seen_brands or key in BRAND_EXCLUDE:
                continue
            slug = site.brand_slug_for(brand)
            if slug:
                seen_brands.append(key)
                links.append(f'<a href="../brands/{slug}.html">{esc(brand)}</a>')
    seen_cats = []
    for item in look["items"]:
        for cslug in item_category_slugs(look, item):
            if cslug not in seen_cats:
                seen_cats.append(cslug)
                links.append(f'<a href="../items/{cslug}.html">{esc(ITEM_LABELS[cslug])}</a>')
    if not links:
        return ""
    sep = '<span class="sep" aria-hidden="true">·</span>'
    joined = f"\n            {sep}\n            ".join(links)
    return f'''
          <nav class="hub-links" aria-label="Browse by celebrity, show, brand and item">
            <span class="hub-links-label">Browse</span>
            {joined}
          </nav>'''


def build_look_page(site: Site, look, idx, looks) -> str:
    t = totals(look)
    slug = look["slug"]
    canonical = f"{SITE}/looks/{slug}.html"
    title_tag = seo_title(look, t["save"])
    desc = meta_description(look, t)
    abs_img = site.abs_image(look)
    vertical = VERTICAL_LABELS[look["vertical"]]
    look_note = (f"{look.get('episode', '')} · Skin "
                 f"{' / '.join(SKIN_SHORT.get(s, s) for s in look.get('skinTypes', []))} · "
                 f"{' / '.join(UNDERTONE_SHORT.get(u, u) for u in look.get('undertones', []))} undertone · "
                 f"{len(look['items'])} pieces")
    eyebrow = (f"Look {idx:02d} · {vertical}"
               + (f" · {look['celebrity']}" if look.get("celebrity") else "")
               + (f" as {look['character']}" if look.get("character") else "")
               + f" · {look['show']}")
    character_html = (f'<p class="look-character"><span class="look-character-label">Character</span> '
                      f'<b>{esc(look["character"])}</b> <span class="look-character-show">in {esc(look["show"])}</span></p>'
                      if look.get("character") else "")

    set_amazon_q = look.get("shopQuery", {}).get("amazon") or look["title"]
    set_yesstyle_q = look.get("shopQuery", {}).get("yesstyle") or look["title"]
    set_stylevana_q = look.get("shopQuery", {}).get("stylevana") or set_yesstyle_q
    set_amazon_href = site.amazon_search_url(set_amazon_q)
    set_yesstyle_href = site.affiliate_url("yesstyle", set_yesstyle_q)
    set_stylevana_href = site.affiliate_url("stylevana", set_stylevana_q)
    if look["vertical"] == "beauty":
        set_second_btn = (
            f'<a class="btn btn-ghost" href="{attr(set_stylevana_href)}"{site.affiliate_attrs("stylevana")} '
            f'data-affiliate="stylevana" data-shop="dupe" data-look-slug="{slug}" data-brand-name="K-beauty set" '
            f'data-item="{attr(look["title"])}">Shop K-beauty on Stylevana</a>'
        )
    else:
        set_second_btn = (
            f'<a class="btn btn-ghost" href="{attr(set_yesstyle_href)}"{site.affiliate_attrs("yesstyle")} '
            f'data-affiliate="yesstyle" data-shop="dupe" data-look-slug="{slug}" data-brand-name="Dupe set" '
            f'data-item="{attr(look["title"])}">Shop on YesStyle</a>'
        )

    items_markup = "".join(item_markup(site, item, look, idx) for idx, item in enumerate(look["items"]))
    ref_html = reference_section(site, look)
    faq = look_faq(site, look, t)
    jsonld = look_jsonld(site, look, t, canonical, desc, faq)

    return f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(title_tag)}</title>
<meta name="description" content="{attr(desc)}">
<link rel="canonical" href="{canonical}">
<meta name="theme-color" content="#faf7f2">
{ga_head("../", site.asset_v)}
<meta property="og:type" content="article">
<meta property="og:site_name" content="SEOUL EDIT">
<meta property="og:title" content="{attr(title_tag)}">
<meta property="og:description" content="{attr(desc)}">
<meta property="og:url" content="{canonical}">
<meta property="og:image" content="{abs_img}">
<meta property="og:image:alt" content="{attr(look["alt"])}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{attr(title_tag)}">
<meta name="twitter:description" content="{attr(desc)}">
<meta name="twitter:image" content="{abs_img}">
<link rel="icon" href="../assets/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="../assets/fonts.css?v={site.asset_v}">
<link rel="stylesheet" href="../assets/style.css?v={site.asset_v}">
{jsonld}
</head>
<body>
{header_html("../")}

<main class="look-main" id="main">
  <div class="wrap">
    <p class="crumbs"><a href="../">SEOUL EDIT</a><span>/</span><a href="../#looks">Looks</a><span>/</span>{esc(look["title"])}</p>

    <article class="look-page" itemscope itemtype="https://schema.org/Article">
      <div class="modal-grid">
        <div class="modal-visual">
          <img src="{site.image_url(look, "../")}" alt="{attr(look["alt"])}" width="895" height="1120" decoding="async">
          <span class="visual-tag">{esc(look["credit"])}</span>
        </div>
        <div class="modal-body">
          <p class="modal-eyebrow">{esc(eyebrow)}</p>
          <h1 class="modal-title">{esc(look["title"])}</h1>
          {character_html}
          <p class="look-note">{esc(look_note)}</p>
          <p class="modal-blurb">{esc(look["blurb"])}</p>
          {look_hub_links(site, look)}

          <div class="price-compare">
            <p class="pc-headline"><s>{fmt_usd(t["orig"])}</s><span class="pc-arrow" aria-hidden="true">→</span><b>{fmt_usd(t["dupe"])}</b><span class="pc-dot" aria-hidden="true">·</span><em>SAVE {t["save"]}%</em></p>
            <div class="pc-cols">
              <div class="pc-col original"><small>Original set</small><div class="pc-amount">{fmt_usd(t["orig"])}</div></div>
              <div class="pc-col dupe"><small>Dupe set</small><div class="pc-amount">{fmt_usd(t["dupe"])}</div></div>
            </div>
            <div class="pc-save"><span>You save {fmt_usd(t["orig"] - t["dupe"])}</span><span>{t["save"]}% less than the original set</span></div>
          </div>
{ref_html}

          <div class="items-head"><h3>Original vs. dupe comparison</h3><span>{len(look["items"])} pieces</span></div>
          {match_key_html()}
{comparison_table(look, t)}

          <h2 class="look-subhead">The breakdown, piece by piece</h2>
{items_markup}

          <div class="modal-cta">
            <a class="btn btn-primary" href="{attr(set_amazon_href)}"{site.affiliate_attrs("amazon")} data-affiliate="amazon" data-shop="dupe" data-look-slug="{slug}" data-brand-name="Dupe set" data-item="{attr(look["title"])}">Shop the dupe set on Amazon</a>
            {set_second_btn}
            <a class="btn btn-ghost" href="../#look-{slug}">Open Interactive Archive</a>
            <p class="fine">Prices checked {esc(site.price_checked)}, in USD, and they are comparison estimates rather than live quotes — confirm on the retailer’s page. As an Amazon Associate we earn from qualifying purchases. Some links on this page are affiliate links (Amazon, Stylevana via AWIN) — <a href="../affiliate-disclosure.html">read the disclosure</a>.</p>
          </div>
        </div>
      </div>
    </article>
{faq_section(faq)}

    <section class="look-related" aria-labelledby="related-title">
      <h2 id="related-title">Related looks</h2>
      <div class="guide-grid">{related_cards_html(look, looks)}</div>
    </section>

    <p class="guide-footnote">
      See the full ranking of brands in this archive in the
      <a href="../guides/{REPORT_SLUG}.html">Most-Worn Luxury &amp; K-Beauty Brands 2026 Report</a>, or
      <a href="../#look-{slug}">open this look in the interactive archive</a>. Prices are comparison estimates in USD
      checked on {esc(site.price_checked)}; they move with sales and shipping. Photographs are credited stills from the
      brands’ own campaign films.
    </p>
  </div>
</main>

{footer_html("../")}
</body>
</html>
'''


# --------------------------------------------------------------------------
# Report page: /guides/most-worn-k-drama-beauty-brands.html
# --------------------------------------------------------------------------

def build_report_page(site: Site, today: str) -> str:
    looks = site.looks
    total_looks = len(looks)
    total_pieces = sum(len(l["items"]) for l in looks)
    all_t = [totals(l) for l in looks]
    total_orig = sum(t["orig"] for t in all_t)
    total_dupe = sum(t["dupe"] for t in all_t)
    overall_save = js_round((1 - total_dupe / total_orig) * 100)
    avg_save = js_round(sum(t["save"] for t in all_t) / total_looks)
    fashion_looks = [l for l in looks if l["vertical"] == "fashion"]
    beauty_looks = [l for l in looks if l["vertical"] == "beauty"]
    max_save = max(t["save"] for t in all_t)
    min_save = min(t["save"] for t in all_t)

    # brand counts (originals) per vertical
    def collect(side, vertical=None):
        stats = {}
        for l in looks:
            if vertical and l["vertical"] != vertical:
                continue
            for it in l["items"]:
                b = it[side]["brand"]
                key = norm_brand_key(b)  # merge case variants such as "Dasique" / "dasique"
                st = stats.setdefault(key, {"pieces": 0, "looks": [], "brand": brand_display(b)})
                st["pieces"] += 1
                if l["slug"] not in [x["slug"] for x in st["looks"]]:
                    st["looks"].append(l)
        return sorted(stats.values(), key=lambda s: (-s["pieces"], s["brand"].lower()))

    fashion_brands = collect("original", "fashion")
    beauty_brands = collect("original", "beauty")
    dupe_brands = collect("dupe")

    def seen_in(stat, max_links=3):
        links = []
        for l in stat["looks"][:max_links]:
            links.append(f'<a href="../looks/{l["slug"]}.html">{esc(l["title"])}</a>')
        extra = len(stat["looks"]) - max_links
        out = " · ".join(links)
        if extra > 0:
            out += f" · +{extra} more"
        return out

    def brand_shop_cell(st):
        """Tracked shop links for one report brand row (official / Stylevana / Amazon)."""
        name = st["brand"]
        key = norm_brand_key(name)
        if key in BRAND_EXCLUDE:
            return '<a class="hub-shop-link" href="where-to-buy-k-beauty.html">Where to buy →</a>'
        bits = []
        store = site.brand_store(name) or site.brand_store(key)
        if store:
            bits.append(
                f'<a class="hub-shop-link" href="{attr(store["url"])}"{site.link_attrs(bool(store.get("sponsored")))} '
                f'data-affiliate="official" data-shop="original" data-brand-name="{attr(name)}">{esc(store["name"])} →</a>'
            )
        sv_query = site.stylevana_brand_query(key, name)
        if sv_query:
            bits.append(
                f'<a class="hub-shop-link" href="{attr(site.stylevana_awin_url(sv_query))}"{site.affiliate_attrs("stylevana")} '
                f'data-affiliate="stylevana" data-shop="original" data-brand-name="{attr(name)}" data-query="{attr(sv_query)}">Stylevana →</a>'
            )
        bits.append(
            f'<a class="hub-shop-link" href="{attr(site.amazon_search_url(name))}"{site.affiliate_attrs("amazon")} '
            f'data-affiliate="amazon" data-shop="original" data-brand-name="{attr(name)}" data-query="{attr(name)}">Amazon →</a>'
        )
        return '<span class="hub-shop-cell">' + '<span class="sep">·</span>'.join(bits) + '</span>'

    def brand_table(stats, limit=12):
        rows = []
        for i, st in enumerate(stats[:limit], 1):
            rows.append(
                "            <tr>"
                f"<td>{i}</td>"
                f"<td><b>{esc(st['brand'])}</b></td>"
                f"<td>{st['pieces']}</td>"
                f"<td>{len(st['looks'])}</td>"
                f"<td>{seen_in(st)}</td>"
                f"<td>{brand_shop_cell(st)}</td>"
                "</tr>"
            )
        return "\n".join(rows)

    # celebrity / show tallies
    celeb_counts = defaultdict(list)
    for l in looks:
        if l.get("celebrity"):
            celeb_counts[l["celebrity"]].append(l)
    celebs = sorted(celeb_counts.items(), key=lambda kv: (-len(kv[1]), kv[0].lower()))
    show_counts = defaultdict(list)
    for l in looks:
        show_counts[l["show"]].append(l)
    shows = sorted(show_counts.items(), key=lambda kv: (-len(kv[1]), kv[0].lower()))

    def look_anchor(l):
        return '<a href="../looks/' + l["slug"] + '.html">' + esc(l["title"]) + "</a>"

    def tally_rows(items):
        out = []
        for name, ls in items:
            links = " · ".join(look_anchor(l) for l in ls)
            out.append(
                "            <tr><td><b>" + esc(name) + "</b></td><td>" + str(len(ls))
                + "</td><td>" + links + "</td></tr>"
            )
        return "\n".join(out)

    celeb_rows = tally_rows(celebs)
    show_rows = tally_rows(shows)

    def big_row(l):
        t = totals(l)
        return ("            <tr><td><b>" + look_anchor(l) + "</b></td><td>"
                + esc(l.get("celebrity") or card_name(l)) + "</td><td>" + fmt_usd(t["orig"])
                + "</td><td>" + fmt_usd(t["dupe"]) + '</td><td class="save">Save '
                + str(t["save"]) + "%</td></tr>")

    def all_row(l):
        t = totals(l)
        return ("            <tr><td><b>" + look_anchor(l) + "</b></td><td>"
                + esc(l.get("celebrity") or "—") + "</td><td>" + esc(l["show"])
                + "</td><td>" + VERTICAL_LABELS[l["vertical"]] + "</td><td>" + fmt_usd(t["orig"])
                + "</td><td>" + fmt_usd(t["dupe"]) + '</td><td class="save">Save '
                + str(t["save"]) + "%</td></tr>")

    ranked_looks = sorted(looks, key=lambda l: (-totals(l)["save"], looks.index(l)))
    biggest_rows = "\n".join(big_row(l) for l in ranked_looks[:8])
    all_rows = "\n".join(all_row(l) for l in looks)

    top_fashion = fashion_brands[0] if fashion_brands else None
    top_beauty = beauty_brands[0] if beauty_brands else None
    top_dupe = dupe_brands[0] if dupe_brands else None

    headline = "Most-Worn Luxury & K-Beauty Brands in Korean Celebrities & Dramas (2026 Report)"
    page_title = f"{headline} | SEOUL EDIT"
    desc = (f"From CHANEL and Miu Miu to Laneige and Innisfree: the 2026 SEOUL EDIT report ranks the luxury and "
            f"K-beauty brands worn most across {total_looks} Korean celebrity, K-drama and creator looks — and what "
            f"the dupes save.")
    if len(desc) > 158:
        desc = (f"The 2026 SEOUL EDIT report: the luxury and K-beauty brands worn most in Korean celebrity and K-drama "
                f"looks across {total_looks} looks, plus what the dupes save (up to {max_save}%).")
    canonical = REPORT_URL
    hero = site.by_slug("kim-jiwon-queen-of-tears-glam") or looks[0]

    article_ld = {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": headline,
        "description": desc,
        "image": site.abs_image(hero),
        "datePublished": today,
        "dateModified": today,
        "inLanguage": "en",
        "author": {"@type": "Organization", "name": "SEOUL EDIT", "url": f"{SITE}/"},
        "publisher": {"@type": "Organization", "name": "SEOUL EDIT", "url": f"{SITE}/"},
        "mainEntityOfPage": {"@type": "WebPage", "@id": canonical},
        "about": [
            {"@type": "Thing", "name": "Korean celebrity fashion"},
            {"@type": "Thing", "name": "K-beauty dupes"},
            {"@type": "Thing", "name": "K-drama outfit finder"},
        ],
    }
    breadcrumb_ld = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "SEOUL EDIT", "item": f"{SITE}/"},
            {"@type": "ListItem", "position": 2, "name": "Guides", "item": f"{SITE}/guides/"},
            {"@type": "ListItem", "position": 3, "name": headline, "item": canonical},
        ],
    }

    top_fashion_line = (f"<strong>{esc(top_fashion['brand'])}</strong> leads the fashion side with "
                        f"{top_fashion['pieces']} pieces across {len(top_fashion['looks'])} looks") if top_fashion else ""
    top_beauty_line = (f"<strong>{esc(top_beauty['brand'])}</strong> leads the beauty looks with "
                       f"{top_beauty['pieces']} pieces across {len(top_beauty['looks'])} looks") if top_beauty else ""
    top_dupe_line = (f"<strong>{esc(top_dupe['brand'])}</strong> is the most-used dupe source "
                     f"({top_dupe['pieces']} pieces)") if top_dupe else ""

    return f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(page_title)}</title>
<meta name="description" content="{attr(desc)}">
<link rel="canonical" href="{canonical}">
<meta name="theme-color" content="#faf7f2">
{ga_head("../", site.asset_v)}
<meta property="og:type" content="article">
<meta property="og:site_name" content="SEOUL EDIT">
<meta property="og:title" content="{attr(headline)}">
<meta property="og:description" content="{attr(desc)}">
<meta property="og:url" content="{canonical}">
<meta property="og:image" content="{site.abs_image(hero)}">
<meta property="og:image:alt" content="{attr(hero["alt"])}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{attr(headline)}">
<meta name="twitter:description" content="{attr(desc)}">
<meta name="twitter:image" content="{site.abs_image(hero)}">
<link rel="icon" href="../assets/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="../assets/fonts.css?v={site.asset_v}">
<link rel="stylesheet" href="../assets/style.css?v={site.asset_v}">
{jsonld_block(article_ld)}
{jsonld_block(breadcrumb_ld)}
</head>
<body>
{header_html("../")}

<main class="page-main" id="main">
  <div class="wrap">
    <p class="crumbs"><a href="../">SEOUL EDIT</a><span>/</span><a href="./">Guides</a><span>/</span>2026 brand report</p>
    <p class="eyebrow">Data report · 2026 · 8 min read</p>
    <h1>Most-Worn Luxury &amp; K-Beauty Brands in Korean Celebrities &amp; Dramas</h1>
    <p class="guide-lede">
      We counted every piece in the {total_looks} looks of the SEOUL EDIT archive — {total_pieces} items across
      K-drama stills, airport dispatches, brand campaigns, the Olive Young shelf and Korea’s beauty creators — and
      ranked the luxury houses and K-beauty brands that show up most. The original set would cost
      <strong>{fmt_usd(total_orig)}</strong>; the dupe set costs <strong>{fmt_usd(total_dupe)}</strong> — a
      <strong>{overall_save}%</strong> saving across the whole archive, look by look.
    </p>

    <div class="guide-body">
      <article class="guide-prose">
        <figure class="guide-figure">
          <img src="{site.image_url(hero, "../")}" alt="{attr(hero["alt"])}" width="895" height="1120">
          <figcaption>{esc(hero["credit"])}</figcaption>
        </figure>

        <h2 id="counted">What we counted</h2>
        <p>
          Every look in the SEOUL EDIT archive is built the same way: one original piece that started the trend and one
          cheaper dupe that photographs the same, with both prices checked on a brand or retailer page. This report reads
          the whole archive the way a shopper would — who wears what, which brands repeat, and how much the dupe swap
          actually saves. It is the same dataset behind our <a href="../#looks">K-drama outfit finder and K-beauty dupes
          lookbook</a>.
        </p>
        <div class="guide-table-wrap">
          <table class="guide-table">
            <caption class="sr-only">SEOUL EDIT 2026 archive key numbers</caption>
            <thead><tr><th scope="col">Measure</th><th scope="col">Number</th></tr></thead>
            <tbody>
              <tr><td>Looks in the archive</td><td><b>{total_looks}</b> ({len(fashion_looks)} K-fashion, {len(beauty_looks)} K-beauty)</td></tr>
              <tr><td>Pieces compared (original vs. dupe)</td><td><b>{total_pieces}</b></td></tr>
              <tr><td>Total original set value</td><td><b>{fmt_usd(total_orig)}</b></td></tr>
              <tr><td>Total dupe set value</td><td><b>{fmt_usd(total_dupe)}</b></td></tr>
              <tr><td>Overall saving across the archive</td><td class="save"><b>{overall_save}%</b></td></tr>
              <tr><td>Average saving per look</td><td><b>{avg_save}%</b> (range {min_save}%–{max_save}%)</td></tr>
              <tr><td>Prices checked</td><td>{esc(site.price_checked)} (USD, comparison estimates)</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="brands">The most-worn luxury &amp; K-fashion houses</h2>
        <p>
          On the fashion side, the archive is dominated by Seoul labels and a handful of global houses: {top_fashion_line}.
          These are the brands that appear as the <em>original</em> piece in the most looks — the coat, the bag, the
          cardigan that the look is named after. Each brand links back to the look pages where it appears.
        </p>
        <div class="guide-table-wrap">
          <table class="guide-table">
            <caption class="sr-only">Most-worn luxury and K-fashion brands in the archive</caption>
            <thead><tr><th scope="col">Rank</th><th scope="col">Brand</th><th scope="col">Pieces (original)</th><th scope="col">Looks</th><th scope="col">Seen in</th><th scope="col">Shop</th></tr></thead>
            <tbody>
{brand_table(fashion_brands, 12)}
            </tbody>
          </table>
        </div>

        <h2 id="kbeauty">The most-worn beauty brands: K-beauty &amp; luxury makeup</h2>
        <p>
          Beauty looks are spread across cushions, serums, lip tints and SPF — the Korean names people search for after
          an Olive Young haul video, alongside the luxury beauty houses (CHANEL, YSL, Dior) that anchor a few campaigns.
          {top_beauty_line}. The table counts only original products: the bottle or compact a look is rebuilt around,
          before the dupe swap.
        </p>
        <div class="guide-table-wrap">
          <table class="guide-table">
            <caption class="sr-only">Most-worn K-beauty brands in the archive</caption>
            <thead><tr><th scope="col">Rank</th><th scope="col">Brand</th><th scope="col">Pieces (original)</th><th scope="col">Looks</th><th scope="col">Seen in</th><th scope="col">Shop</th></tr></thead>
            <tbody>
{brand_table(beauty_brands, 12)}
            </tbody>
          </table>
        </div>

        <h2 id="dupes">The dupe houses that replace them</h2>
        <p>
          On the other side of the ledger are the retailers and affordable brands that supply the dupes —
          <strong>YesStyle</strong>, <strong>Amazon</strong> and Western pharmacy names like The Ordinary and e.l.f.
          {top_dupe_line}. Where a Korean brand sells a cushion at $38, the dupe line is what keeps the whole look under
          $50; our <a href="high-end-vs-k-beauty-dupes.html">dupe-worth-it guide</a> explains where the swap stops
          working.
        </p>
        <div class="guide-table-wrap">
          <table class="guide-table">
            <caption class="sr-only">Most-used dupe sources in the archive</caption>
            <thead><tr><th scope="col">Rank</th><th scope="col">Dupe brand / retailer</th><th scope="col">Pieces (dupe)</th><th scope="col">Looks</th><th scope="col">Seen in</th><th scope="col">Shop</th></tr></thead>
            <tbody>
{brand_table(dupe_brands, 12)}
            </tbody>
          </table>
        </div>

        <h2 id="biggest">The biggest savings in the archive</h2>
        <p>
          The fashion looks carry the largest gaps — a CHANEL, Miu Miu or Prada piece paired with a two-figure dupe can
          save up to {max_save}% — while skincare looks sit lower because the Korean bottles themselves are already
          affordable. These are the {min(8, total_looks)} looks with the highest saving percentage.
        </p>
        <div class="guide-table-wrap">
          <table class="guide-table">
            <caption class="sr-only">Looks with the highest saving percentage</caption>
            <thead><tr><th scope="col">Look</th><th scope="col">Celebrity / scene</th><th scope="col">Original</th><th scope="col">Dupe</th><th scope="col">Save</th></tr></thead>
            <tbody>
{biggest_rows}
            </tbody>
          </table>
        </div>

        <h2 id="people">Celebrities and shows the archive covers most</h2>
        <p>
          The archive is indexed by celebrity and by show or scene, the two ways people search for Korean celebrity
          fashion. These are the names with the most looks in the 2026 edit.
        </p>
        <div class="guide-table-wrap">
          <table class="guide-table">
            <caption class="sr-only">Celebrities with the most looks in the archive</caption>
            <thead><tr><th scope="col">Celebrity</th><th scope="col">Looks</th><th scope="col">Look pages</th></tr></thead>
            <tbody>
{celeb_rows}
            </tbody>
          </table>
        </div>
        <div class="guide-table-wrap">
          <table class="guide-table">
            <caption class="sr-only">Shows and scenes with the most looks in the archive</caption>
            <thead><tr><th scope="col">Show / scene</th><th scope="col">Looks</th><th scope="col">Look pages</th></tr></thead>
            <tbody>
{show_rows}
            </tbody>
          </table>
        </div>

        <h2 id="all-looks">Every look in the 2026 archive</h2>
        <p>All {total_looks} look pages, with the original set total, dupe set total and saving for each.</p>
        <div class="guide-table-wrap">
          <table class="guide-table">
            <caption class="sr-only">Every look page in the SEOUL EDIT archive</caption>
            <thead><tr><th scope="col">Look</th><th scope="col">Celebrity</th><th scope="col">Show / scene</th><th scope="col">Edit</th><th scope="col">Original</th><th scope="col">Dupe</th><th scope="col">Save</th></tr></thead>
            <tbody>
{all_rows}
            </tbody>
          </table>
        </div>

        <h2>How to read the numbers</h2>
        <ul>
          <li><strong>“Most-worn” counts appearances in the archive</strong> — the number of looks in which a brand is the original piece, not sales figures.</li>
          <li><strong>Prices are comparison estimates in USD</strong>, checked on brand and retailer pages on {esc(site.price_checked)}; they move with sales and shipping.</li>
          <li><strong>“Dupe” means the same finish or job at a lower price</strong> — never a claim that two products share a factory.</li>
          <li>Some links on this site are affiliate links; they never change which pieces make the edit. <a href="../affiliate-disclosure.html">Read the disclosure</a>.</li>
        </ul>

        <div class="callout">
          <strong>The short version.</strong> {top_fashion_line}; {top_beauty_line}; {top_dupe_line}. Across all
          {total_looks} looks the dupe set saves <strong>{fmt_usd(total_orig - total_dupe)}</strong> — {overall_save}% of
          the original total.
        </div>

        <div class="guide-cta">
          <p>Every price above is expanded piece by piece — with the official film and the shop links — on its own look page.</p>
          <a class="btn btn-primary" href="../#looks">Open the interactive archive</a>
          <a class="btn btn-ghost" href="../#compare">Compare dupes</a>
        </div>

        <p class="guide-footnote">
          Prices are comparison estimates in USD checked on {esc(site.price_checked)}. Some links on this site are
          affiliate links — <a href="../affiliate-disclosure.html">read the disclosure</a>. Photographs are credited
          stills from the brands’ own campaign films. Report generated from the SEOUL EDIT archive of {total_looks} looks.
        </p>
      </article>

      <aside class="guide-aside">
        <h4>In this report</h4>
        <a href="#counted">What we counted</a>
        <a href="#brands">Most-worn luxury &amp; K-fashion</a>
        <a href="#kbeauty">Most-worn beauty brands</a>
        <a href="#dupes">The dupe houses</a>
        <a href="#biggest">Biggest savings</a>
        <a href="#people">Celebrities &amp; shows</a>
        <a href="#all-looks">Every look ({total_looks})</a>
        <a href="../#looks">Open the archive</a>
        <p class="aside-note">
          New to the site? Read <a href="high-end-vs-k-beauty-dupes.html">when a dupe is worth it</a> and
          <a href="where-to-buy-k-beauty.html">where to buy K-beauty</a>.
        </p>
      </aside>
    </div>
  </div>
</main>

{footer_html("../")}
</body>
</html>
'''


# --------------------------------------------------------------------------
# Hub pages: /celebs/, /shows/, /brands/, /items/
# --------------------------------------------------------------------------

class HubIndex:
    """Groupings of LOOKS for the static celebrity / show / brand / item hubs."""

    def __init__(self, site: Site):
        self.site = site
        self.looks = site.looks
        self.brand_entries = []
        self.brand_by_key = {}
        self.celeb_entries = []
        self.show_entries = []
        self.item_entries = []
        self._build()

    def _build(self):
        site = self.site
        # ---- brands (merged across case variants, retailers excluded)
        brand_stats = {}
        for look in self.looks:
            for item in look["items"]:
                for side in ("original", "dupe"):
                    raw = item[side].get("brand") or ""
                    key = norm_brand_key(raw)
                    if not key or key in BRAND_EXCLUDE:
                        continue
                    st = brand_stats.get(key)
                    if st is None:
                        st = brand_stats[key] = {
                            "key": key, "slug": site.brand_slug_map[key], "names": defaultdict(int),
                            "entries": [], "looks": [], "look_slugs": set(), "original": 0, "dupe": 0,
                        }
                    st["names"][raw] += 1
                    st["entries"].append({"look": look, "item": item, "side": side})
                    if look["slug"] not in st["look_slugs"]:
                        st["look_slugs"].add(look["slug"])
                        st["looks"].append(look)
                    st["original" if side == "original" else "dupe"] += 1
        for key, st in brand_stats.items():
            top_raw = sorted(st["names"].items(), key=lambda kv: (-kv[1], kv[0]))[0][0]
            st["name"] = brand_display(top_raw)
            st["kbeauty"] = key in K_BEAUTY_BRANDS
            st["store"] = site.brand_store(top_raw) or site.brand_store(key)
            st["count"] = st["original"] + st["dupe"]
        self.brand_by_key = brand_stats
        self.brand_entries = sorted(brand_stats.values(), key=lambda s: (-s["count"], s["name"].lower()))

        def tally_group(group, look):
            for item in look["items"]:
                for side in ("original", "dupe"):
                    key = norm_brand_key(item[side].get("brand"))
                    if key not in brand_stats:
                        continue
                    st = group["brands"].setdefault(
                        key, {"name": brand_stats[key]["name"], "count": 0, "original": 0, "dupe": 0})
                    st["count"] += 1
                    st["original" if side == "original" else "dupe"] += 1
                for cslug in item_category_slugs(look, item):
                    group["categories"][cslug] = group["categories"].get(cslug, 0) + 1

        # ---- celebrities
        celeb_groups = {}
        for look in self.looks:
            celeb = look.get("celebrity")
            if not celeb:
                continue
            slug = site.celeb_slug_map[celeb]
            g = celeb_groups.get(slug)
            if g is None:
                g = celeb_groups[slug] = {"slug": slug, "name": celeb, "looks": [], "brands": {}, "categories": {}}
            g["looks"].append(look)
            tally_group(g, look)
        self.celeb_entries = sorted(celeb_groups.values(), key=lambda g: (-len(g["looks"]), g["name"].lower()))

        # ---- shows & scenes
        show_groups = {}
        for look in self.looks:
            show = look["show"]
            slug = site.show_slug_map[show]
            g = show_groups.get(slug)
            if g is None:
                g = show_groups[slug] = {"slug": slug, "name": show, "looks": [], "brands": {}, "categories": {}}
            g["looks"].append(look)
            tally_group(g, look)
        order = {name: i for i, name in enumerate(SHOW_ORDER)}
        self.show_entries = sorted(
            show_groups.values(),
            key=lambda g: (order.get(g["name"], 99), -len(g["looks"]), g["name"].lower()),
        )

        # ---- item categories
        item_groups = {}
        for d in ITEM_CATEGORY_DEFS:
            item_groups[d["slug"]] = {
                "slug": d["slug"], "label": d["label"], "vertical": d["vertical"], "blurb": d["blurb"],
                "pairs": [], "looks": [], "_look_slugs": set(),
            }
        for look in self.looks:
            for item in look["items"]:
                for cslug in item_category_slugs(look, item):
                    g = item_groups.get(cslug)
                    if g is None:
                        continue
                    g["pairs"].append((look, item))
                    if look["slug"] not in g["_look_slugs"]:
                        g["_look_slugs"].add(look["slug"])
                        g["looks"].append(look)
        self.item_entries = [item_groups[d["slug"]] for d in ITEM_CATEGORY_DEFS if item_groups[d["slug"]]["pairs"]]


class ProductIndex:
    """Normalized product catalogue (P1①): one entry per brand + product name.

    Every original and dupe across LOOKS becomes a product with a stable slug,
    its category, prices, retail offers (Shop in Korea / Shop globally) and the
    looks it appears in. Mirrors productSlug()/ITEMS in assets/app.js.
    """

    def __init__(self, site: Site):
        self.site = site
        self.products = []
        self.by_slug = {}
        self._build()

    def _build(self):
        site = self.site
        for li, look in enumerate(site.looks):
            for ii, item in enumerate(look["items"]):
                cats = item_category_slugs(look, item)
                cat = cats[0] if cats else "accessories"
                for side in ("original", "dupe"):
                    d = item.get(side) or {}
                    brand = str(d.get("brand") or "").strip()
                    name = str(d.get("name") or "").strip()
                    if not brand or not name:
                        continue
                    slug = product_slug(brand, name)
                    p = self.by_slug.get(slug)
                    if p is None:
                        p = {
                            "id": f"p{len(self.products) + 1:03d}",
                            "slug": slug, "brand": brand, "brand_key": norm_brand_key(brand),
                            "name": name, "vertical": look["vertical"],
                            "categories": defaultdict(int), "prices": [],
                            "usedIn": [], "usedInSet": set(), "occurrences": [],
                            "notes": [], "matchScores": [], "compareNotes": [],
                            "offersKR": [], "offersGlobal": [],
                        }
                        self.by_slug[slug] = p
                        self.products.append(p)
                    p["categories"][cat] += 1
                    price = d.get("price")
                    if isinstance(price, (int, float)):
                        p["prices"].append(float(price))
                    p["occurrences"].append({
                        "look": look, "look_slug": look["slug"], "look_index": li + 1, "item_index": ii,
                        "side": side, "role": item["role"], "price": price,
                        "matchScore": item.get("matchScore", ""), "compareNote": item.get("compareNote", ""),
                        "match": match_label(look, item, side),
                        "note": item.get("note", ""), "checkedAt": item.get("checkedAt", ""),
                        "src": d.get("src", ""), "retailer": d.get("retailer") or ("amazon" if side == "original" else ""),
                    })
                    if look["slug"] not in p["usedInSet"]:
                        p["usedInSet"].add(look["slug"])
                        p["usedIn"].append(look["slug"])
                    if item.get("note") and item["note"] not in p["notes"]:
                        p["notes"].append(item["note"])
                    if item.get("matchScore") and item["matchScore"] not in p["matchScores"]:
                        p["matchScores"].append(item["matchScore"])
                    if item.get("compareNote") and item["compareNote"] not in p["compareNotes"]:
                        p["compareNotes"].append(item["compareNote"])

        for p in self.products:
            self._finalize(p)

    def _finalize(self, p):
        site = self.site
        # category = most frequent slot category across appearances (tie → earlier category)
        cat_order = {d["slug"]: i for i, d in enumerate(ITEM_CATEGORY_DEFS)}
        cat = max(p["categories"].items(), key=lambda kv: (kv[1], -cat_order.get(kv[0], 99)))[0]
        p["category"] = cat
        p["category_label"] = ITEM_LABELS.get(cat, cat)
        p["category_vertical"] = _CATEGORY_DEF_BY_SLUG.get(cat, {}).get("vertical", p["vertical"])
        prices = p["prices"] or [0.0]
        counts = defaultdict(int)
        for v in prices:
            counts[v] += 1
        p["priceUSD"] = max(counts.items(), key=lambda kv: (kv[1], -kv[0]))[0]
        p["priceLow"] = min(prices)
        p["priceHigh"] = max(prices)
        p["priceCount"] = len(prices)

        seen_global, seen_kr = set(), set()
        for occ in p["occurrences"]:
            item = occ["look"]["items"][occ["item_index"]]
            for o in global_offers_for_item(site, item, occ["side"]):
                if o["href"] in seen_global:
                    continue
                seen_global.add(o["href"])
                p["offersGlobal"].append(o)
            for o in kr_offers_for_item(site, item, occ["side"]):
                key = o["retailer"]
                if key in seen_kr:
                    continue
                seen_kr.add(key)
                p["offersKR"].append(o)

        first = p["occurrences"][0]
        p["look"] = first["look"]
        p["image"] = first["look"]["image"]
        p["image_alt"] = first["look"]["alt"]
        p["image_credit"] = first["look"]["credit"]
        p["sourceUrl"] = p["offersGlobal"][0]["href"] if p["offersGlobal"] else ""
        p["priceSource"] = next((o["src"] for o in p["occurrences"] if o["src"]), "")
        p["usedInDetail"] = [
            {
                "look_slug": occ["look_slug"], "look_title": occ["look"]["title"],
                "look_index": occ["look_index"], "side": occ["side"], "role": occ["role"],
                "price": occ["price"], "matchScore": occ["matchScore"], "match": occ["match"],
                "compareNote": occ["compareNote"], "note": occ["note"],
            }
            for occ in p["occurrences"]
        ]

    def for_category(self, category_slug, exclude_slug=None, limit=None):
        out = [p for p in self.products if p["category"] == category_slug and p["slug"] != exclude_slug]
        out.sort(key=lambda p: (-len(p["usedIn"]), p["priceUSD"], p["name"].lower()))
        return out[:limit] if limit else out

    def related(self, product, limit=8):
        used = set(product["usedIn"])
        scored = []
        for p in self.products:
            if p["slug"] == product["slug"]:
                continue
            s = 0
            if p["category"] == product["category"]:
                s += 4
            if p["brand_key"] == product["brand_key"]:
                s += 6
            shared = used & set(p["usedIn"])
            s += 5 * len(shared)
            if s:
                scored.append((s, p))
        scored.sort(key=lambda t: (-t[0], -len(t[1]["usedIn"]), t[1]["priceUSD"], t[1]["name"].lower()))
        return [p for _, p in scored[:limit]]


class FacetIndex:
    """Multi-dimensional facet pages (P1②): moods, seasons, skin concerns and
    celebrity × mood combinations, with a 2-look threshold so only combinations
    with enough looks become a static landing page."""

    THRESHOLD = 2
    CONCERN_LIMIT = 4
    CELEB_MOOD_LIMIT = 5

    def __init__(self, site: Site, hub: "HubIndex"):
        self.site = site
        self.hub = hub
        self.by_group = {g: {} for g in ("mood", "season", "concern", "occasion")}
        self.look_tags = {}
        for look in site.looks:
            f = look_facets(look)
            self.look_tags[look["slug"]] = f
            for g, vals in f.items():
                for v in vals:
                    self.by_group[g].setdefault(v, []).append(look)

        # celebrity × mood combos with at least 2 looks
        cm = {}
        for look in site.looks:
            celeb = look.get("celebrity")
            if not celeb or celeb not in site.celeb_slug_map:
                continue
            for m in self.look_tags[look["slug"]]["mood"]:
                cm.setdefault((celeb, m), []).append(look)
        self.celeb_mood_all = [
            {"celebrity": celeb, "celeb_slug": site.celeb_slug_map[celeb], "mood": m, "looks": looks,
             "count": len(looks),
             "url": f"celebs/{site.celeb_slug_map[celeb]}/{m}.html",
             "key": f"{site.celeb_slug_map[celeb]}/{m}"}
            for (celeb, m), looks in cm.items() if len(looks) >= self.THRESHOLD
        ]
        celeb_looks = {e["name"]: len(e["looks"]) for e in hub.celeb_entries}
        # one combo per celebrity so the 5 celeb × mood hubs cover 5 names
        best_by_celeb = {}
        for e in self.celeb_mood_all:
            cur = best_by_celeb.get(e["celebrity"])
            if cur is None or (e["count"], -MOOD_ORDER.index(e["mood"])) > (cur["count"], -MOOD_ORDER.index(cur["mood"])):
                best_by_celeb[e["celebrity"]] = e
        self.celeb_mood_all.sort(
            key=lambda e: (-e["count"], -celeb_looks.get(e["celebrity"], 0), e["celebrity"], MOOD_ORDER.index(e["mood"]))
        )
        self.celeb_mood = sorted(
            best_by_celeb.values(),
            key=lambda e: (-e["count"], -celeb_looks.get(e["celebrity"], 0), e["celebrity"], MOOD_ORDER.index(e["mood"])),
        )[: self.CELEB_MOOD_LIMIT]

        self.mood_keys = [m for m in MOOD_ORDER if len(self.by_group["mood"].get(m, [])) >= self.THRESHOLD]
        self.season_keys = [s for s in SEASON_ORDER if len(self.by_group["season"].get(s, [])) >= self.THRESHOLD]
        concerns = [(c, len(self.by_group["concern"].get(c, []))) for c in CONCERN_ORDER]
        concerns = [c for c, n in sorted(concerns, key=lambda t: (-t[1], CONCERN_ORDER.index(t[0])))
                    if n >= self.THRESHOLD][: self.CONCERN_LIMIT]
        self.concern_keys = [c for c in CONCERN_ORDER if c in concerns]

        # mood pairs ("what goes with what") with >= 3 shared looks
        pair_counts = defaultdict(int)
        for look in site.looks:
            moods = [m for m in self.look_tags[look["slug"]]["mood"] if m in self.mood_keys]
            for i in range(len(moods)):
                for j in range(i + 1, len(moods)):
                    pair_counts[(moods[i], moods[j])] += 1
        self.pairs = sorted(
            [{"a": a, "b": b, "count": n} for (a, b), n in pair_counts.items() if n >= 3],
            key=lambda e: (-e["count"], MOOD_ORDER.index(e["a"]), MOOD_ORDER.index(e["b"])),
        )

    def looks_for(self, group, key):
        return self.by_group[group].get(key, [])

    def url_for_mood(self, key):
        return f"style/{key}.html"

    def url_for_concern(self, key):
        return f"beauty/concern/{key}.html"


def hub_collection_jsonld(name, desc, canonical, items):
    return {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "name": name,
        "description": desc,
        "url": canonical,
        "inLanguage": "en",
        "isPartOf": {"@type": "WebSite", "name": "SEOUL EDIT", "url": f"{SITE}/"},
        "mainEntity": {
            "@type": "ItemList",
            "numberOfItems": len(items),
            "itemListElement": [
                {"@type": "ListItem", "position": i, "name": nm, "url": url}
                for i, (nm, url) in enumerate(items, 1)
            ],
        },
    }


def breadcrumb_jsonld(crumbs):
    return {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            {"@type": "ListItem", "position": i, "name": name, "item": url}
            for i, (name, url) in enumerate(crumbs, 1)
        ],
    }


def render_hub_page(site: Site, *, title_tag, desc, canonical, abs_img, abs_img_alt, blocks, crumbs, eyebrow, h1, lede, body, prefix="../", noindex=False, scripts=""):
    jsonld = "\n".join(jsonld_block(b) for b in blocks)
    robots = '\n<meta name="robots" content="noindex, follow">' if noindex else ""
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(title_tag)}</title>
<meta name="description" content="{attr(desc)}">
<link rel="canonical" href="{canonical}">{robots}
<meta name="theme-color" content="#faf7f2">
{ga_head(prefix, site.asset_v)}
<meta property="og:type" content="website">
<meta property="og:site_name" content="SEOUL EDIT">
<meta property="og:title" content="{attr(title_tag)}">
<meta property="og:description" content="{attr(desc)}">
<meta property="og:url" content="{canonical}">
<meta property="og:image" content="{abs_img}">
<meta property="og:image:alt" content="{attr(abs_img_alt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{attr(title_tag)}">
<meta name="twitter:description" content="{attr(desc)}">
<meta name="twitter:image" content="{abs_img}">
<link rel="icon" href="{prefix}assets/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="{prefix}assets/fonts.css?v={site.asset_v}">
<link rel="stylesheet" href="{prefix}assets/style.css?v={site.asset_v}">
{jsonld}
</head>
<body>
{header_html(prefix)}

<main class="page-main hub-main" id="main">
  <div class="wrap">
    <p class="crumbs">{crumbs}</p>
    <p class="eyebrow">{eyebrow}</p>
    <h1>{h1}</h1>
    <p class="guide-lede">{lede}</p>
{body}
    <p class="guide-footnote">
      Prices are comparison estimates in USD checked on {esc(site.price_checked)}, not live quotes. Some links on this
      page are affiliate links — <a href="{prefix}affiliate-disclosure.html">read the disclosure</a>. Photographs are
      credited stills from the brands’ own campaign films. <a href="{prefix}#looks">Open the interactive archive</a> or
      <a href="{prefix}guides/{REPORT_SLUG}.html">read the 2026 brand report</a>.
    </p>
  </div>
</main>

{footer_html(prefix)}
{scripts}</body>
</html>
'''


def hub_stats_html(stats):
    cells = "".join(
        f'<div class="hub-stat"><dt>{esc(label)}</dt><dd>{value}</dd></div>' for label, value in stats
    )
    return f'    <dl class="hub-stats">{cells}</dl>'


def hub_look_cards(site: Site, looks, prefix="../") -> str:
    cards = []
    for look in looks:
        t = totals(look)
        cards.append(f'''      <a class="card" href="{prefix}looks/{look['slug']}.html" aria-label="{attr(look['title'])} — open look page">
        <span class="card-media"><img src="{site.image_url(look, prefix)}" alt="{attr(look['alt'])}" width="895" height="1120" loading="lazy" decoding="async"></span>
        <span class="card-body">
          <span class="card-row card-row-top"><span class="card-name">{esc(card_name(look))}</span><span class="card-from">from {fmt_usd(t["dupe"])}</span></span>
          <span class="card-row card-row-bottom"><span class="card-scene">{esc(look["show"])}</span><span class="card-save">Save {t["save"]}%</span></span>
          <span class="sr-only">{esc(look["title"])} · Original {fmt_usd(t["orig"])} → dupe {fmt_usd(t["dupe"])} · {esc(look["credit"])}</span>
        </span>
      </a>''')
    return '<div class="grid hub-grid">\n' + "\n".join(cards) + "\n    </div>"


def hub_brand_directory(site: Site, brands, limit=None, prefix="../") -> str:
    items = sorted(brands.items(), key=lambda kv: (-kv[1]["count"], kv[1]["name"].lower()))
    if limit:
        items = items[:limit]
    cells = []
    for key, st in items:
        slug = site.brand_slug_map.get(key)
        if not slug:
            continue
        n = st["count"]
        cells.append(
            f'<a href="{prefix}brands/{slug}.html"><b>{esc(st["name"])}</b>'
            f'<span>{n} piece{"s" if n != 1 else ""} · original {st["original"]} · dupe {st["dupe"]}</span></a>'
        )
    return '<div class="hub-directory">' + "".join(cells) + "</div>"


def hub_category_links(categories, prefix="../") -> str:
    cells = []
    for d in ITEM_CATEGORY_DEFS:
        slug = d["slug"]
        if slug in categories:
            cells.append(
                f'<a href="{prefix}items/{slug}.html">{esc(d["label"])} <span>{categories[slug]}</span></a>'
            )
    return '<div class="hub-index-links hub-index-links-page">' + "".join(cells) + "</div>"


def item_shop_links(site: Site, look, item):
    """(orig_anchor, dupe_anchor) — affiliate links with GA4 data attributes."""
    orig = site.original_link(item)
    orig_label = orig["store"]["name"] if orig["store"] else site.retailer_label(orig["retailer"])
    orig_query = item["original"].get("query") or f"{item['original']['brand']} {item['original']['name']}"
    orig_name = f"{item['original']['brand']} {item['original']['name']}"
    orig_a = (
        f'<a class="hub-shop-link" href="{attr(orig["href"])}"{site.link_attrs(orig["sponsored"])} '
        f'data-affiliate="{attr(orig["retailer"])}" data-shop="original" data-look-slug="{attr(look["slug"])}" '
        f'data-brand-name="{attr(item["original"]["brand"])}" data-item="{attr(orig_name)}" '
        f'data-query="{attr(orig_query)}">ORIG · {esc(orig_label)} →</a>'
    )
    retailer = item["dupe"].get("retailer", "amazon")
    dupe_query = item["dupe"].get("query") or f"{item['dupe']['brand']} {item['dupe']['name']}"
    dupe_href = item["dupe"].get("url") or site.affiliate_url(retailer, dupe_query)
    dupe_label = site.retailer_label(retailer)
    dupe_name = f"{item['dupe']['brand']} {item['dupe']['name']}"
    dupe_a = (
        f'<a class="hub-shop-link" href="{attr(dupe_href)}"{site.affiliate_attrs(retailer)} '
        f'data-affiliate="{attr(retailer)}" data-shop="dupe" data-look-slug="{attr(look["slug"])}" '
        f'data-brand-name="{attr(item["dupe"]["brand"])}" data-item="{attr(dupe_name)}" '
        f'data-query="{attr(dupe_query)}">DUPE · {esc(dupe_label)} →</a>'
    )
    return orig_a, dupe_a


# ---- /celebs/{slug}.html --------------------------------------------------

def build_celeb_page(site: Site, hub: HubIndex, entry, today: str) -> str:
    name = entry["name"]
    slug = entry["slug"]
    looks = entry["looks"]
    n = len(looks)
    canonical = f"{SITE}/celebs/{slug}.html"
    pieces = sum(len(l["items"]) for l in looks)
    ts = [totals(l) for l in looks]
    orig = sum(t["orig"] for t in ts)
    dupe = sum(t["dupe"] for t in ts)
    save = js_round((1 - dupe / orig) * 100) if orig else 0
    max_save = max(t["save"] for t in ts)
    pl = "s" if n != 1 else ""
    shows = []
    for l in looks:
        if l["show"] not in shows:
            shows.append(l["show"])
    show_links = " · ".join(f'<a href="../shows/{site.show_slug_map[s]}.html">{esc(s)}</a>' for s in shows)
    char_bits = []
    seen_char = set()
    for l in looks:
        if l.get("character") and l["character"] not in seen_char:
            seen_char.add(l["character"])
            char_bits.append(f"{esc(l['character'])} in {esc(l['show'])}")
    title_tag = f"{name} Looks, Outfits & Beauty Dupes — {n} look{pl} | SEOUL EDIT"
    desc = (f"Every {name} look in the SEOUL EDIT archive: {n} look{pl}, {pieces} pieces — outfits, makeup and "
            f"the cheaper dupes, original vs. dupe prices, save up to {max_save}%.")
    if len(desc) > 158:
        desc = (f"{name} in the SEOUL EDIT archive: {n} look{pl} and {pieces} pieces, original vs. dupe priced — "
                f"save up to {max_save}%.")
    if len(desc) > 158:
        desc = desc[:155].rsplit(" ", 1)[0] + "…"
    if char_bits:
        lede = (f"{esc(name)} appears in {n} look{pl} in the SEOUL EDIT archive, including as "
                f"{join_and(char_bits)}. Across {pieces} pieces the original set totals "
                f"<strong>{fmt_usd(orig)}</strong> and the dupe set <strong>{fmt_usd(dupe)}</strong> — "
                f"a <strong>{save}%</strong> saving, look by look.")
    else:
        lede = (f"Every {esc(name)} look in the SEOUL EDIT archive — {n} look{pl} across {show_links}, "
                f"{pieces} pieces priced twice: the original piece and the cheaper dupe that looks the same. "
                f"The original set totals <strong>{fmt_usd(orig)}</strong> against <strong>{fmt_usd(dupe)}</strong> "
                f"with dupes — a <strong>{save}%</strong> saving.")
    stats = hub_stats_html([
        ("Looks", f"{n}"),
        ("Pieces", f"{pieces}"),
        ("Original set", fmt_usd(orig)),
        ("Dupe set", f"{fmt_usd(dupe)} <small>save {save}%</small>"),
    ])
    brands_html = hub_brand_directory(site, entry["brands"], limit=18)
    more_brands = ('<p class="hub-more"><a href="../brands/">All brands in the archive →</a></p>'
                   if len(entry["brands"]) > 18 else "")
    cats_html = hub_category_links(entry["categories"])
    show_row = ('<div class="hub-index-links hub-index-links-page">'
                + "".join(f'<a href="../shows/{site.show_slug_map[s]}.html">{esc(s)}</a>' for s in shows)
                + "</div>")
    body = f'''
    {stats}
    <section class="hub-section" aria-labelledby="celeb-looks-title">
      <h2 id="celeb-looks-title">{esc(name)} looks</h2>
      <p class="hub-section-note">Open any look for the full piece-by-piece breakdown, the official film and the SHOP ORIGINAL / SHOP DUPE links.</p>
      {hub_look_cards(site, looks)}
    </section>
    <section class="hub-section" aria-labelledby="celeb-brands-title">
      <h2 id="celeb-brands-title">Brands in {esc(name)}’s looks</h2>
      <p class="hub-section-note">Every original and dupe brand across these looks, counted from the archive — open a brand for its pieces and shop links.</p>
      {brands_html}
      {more_brands}
    </section>
    <section class="hub-section" aria-labelledby="celeb-items-title">
      <h2 id="celeb-items-title">Shop by item</h2>
      <p class="hub-section-note">The categories these looks fall into.</p>
      {cats_html}
    </section>
    <section class="hub-section" aria-labelledby="celeb-shows-title">
      <h2 id="celeb-shows-title">Shows &amp; scenes</h2>
      {show_row}
    </section>
    <p class="hub-more"><a href="./">← All celebrities</a> · <a href="../#looks">Open the interactive archive</a></p>'''
    blocks = [
        hub_collection_jsonld(title_tag, desc, canonical,
                              [(l["title"], f"{SITE}/looks/{l['slug']}.html") for l in looks]),
        breadcrumb_jsonld([("SEOUL EDIT", f"{SITE}/"), ("Celebrities", f"{SITE}/celebs/"), (name, canonical)]),
    ]
    crumbs = f'<a href="../">SEOUL EDIT</a><span>/</span><a href="./">Celebrities</a><span>/</span>{esc(name)}'
    return render_hub_page(
        site, title_tag=title_tag, desc=desc, canonical=canonical, abs_img=site.abs_image(looks[0]), abs_img_alt=looks[0]["alt"],
        blocks=blocks, crumbs=crumbs, eyebrow=f"Celebrity edit · {n} look{pl} · {pieces} pieces",
        h1=esc(f"{name} looks, outfits & beauty dupes"), lede=lede, body=body,
        noindex=is_thin_hub(n),
    )


# ---- /shows/{slug}.html ---------------------------------------------------

def build_show_page(site: Site, hub: HubIndex, entry, today: str) -> str:
    show = entry["name"]
    slug = entry["slug"]
    looks = entry["looks"]
    n = len(looks)
    canonical = f"{SITE}/shows/{slug}.html"
    pieces = sum(len(l["items"]) for l in looks)
    ts = [totals(l) for l in looks]
    orig = sum(t["orig"] for t in ts)
    dupe = sum(t["dupe"] for t in ts)
    save = js_round((1 - dupe / orig) * 100) if orig else 0
    max_save = max(t["save"] for t in ts)
    pl = "s" if n != 1 else ""
    char_rows = [(l["character"], l.get("celebrity"), l) for l in looks if l.get("character")]
    cast = []
    for l in looks:
        if l.get("celebrity") and l["celebrity"] not in cast:
            cast.append(l["celebrity"])
    title_tag = f"{show} — Outfits, Beauty & Dupes ({n} look{pl}) | SEOUL EDIT"
    desc = (f"Every look from {show} in the SEOUL EDIT archive: {n} look{pl}, {pieces} pieces — "
            f"outfits, makeup and cheaper dupes, original vs. dupe priced, save up to {max_save}%.")
    if len(desc) > 158:
        desc = (f"{show} in the SEOUL EDIT archive: {n} look{pl} and {pieces} pieces, original vs. dupe priced — "
                f"save up to {max_save}%.")
    if len(desc) > 158:
        desc = desc[:155].rsplit(" ", 1)[0] + "…"
    if char_rows:
        char_bits = []
        seen_char_bits = set()
        for ch, cel, _ in char_rows:
            key = (ch, cel)
            if key in seen_char_bits:
                continue
            seen_char_bits.add(key)
            char_bits.append(f"{esc(cel or 'the cast')} as {esc(ch)}")
        lede = (f"Every look from {esc(show)} in the SEOUL EDIT archive — {n} look{pl} and {pieces} pieces, "
                f"featuring {join_and(char_bits)}. The original set totals <strong>{fmt_usd(orig)}</strong> against "
                f"<strong>{fmt_usd(dupe)}</strong> with dupes — a <strong>{save}%</strong> saving.")
    elif cast:
        cast_links = join_and([
            f'<a href="../celebs/{site.celeb_slug_map[c]}.html">{esc(c)}</a>' for c in cast
        ])
        lede = (f"Every look from {esc(show)} in the SEOUL EDIT archive — {n} look{pl} and {pieces} pieces from "
                f"{cast_links}. The original set totals <strong>{fmt_usd(orig)}</strong> against "
                f"<strong>{fmt_usd(dupe)}</strong> with dupes — a <strong>{save}%</strong> saving.")
    else:
        lede = (f"Every look from {esc(show)} in the SEOUL EDIT archive — {n} look{pl} and {pieces} pieces. "
                f"The original set totals <strong>{fmt_usd(orig)}</strong> against <strong>{fmt_usd(dupe)}</strong> "
                f"with dupes — a <strong>{save}%</strong> saving.")
    if char_rows:
        third_stat = ("Characters", f"{len(char_rows)}")
    elif cast:
        third_stat = ("Celebrities", f"{len(cast)}")
    else:
        third_stat = ("Looks", f"{n}")
    stats = hub_stats_html([
        ("Looks", f"{n}"),
        ("Pieces", f"{pieces}"),
        third_stat,
        ("Dupe set", f"{fmt_usd(dupe)} <small>save {save}%</small>"),
    ])
    cast_section = ""
    if char_rows:
        cast_rows_html = []
        for ch, cel, l in char_rows:
            t = totals(l)
            cel_cell = (f'<a href="../celebs/{site.celeb_slug_map[cel]}.html">{esc(cel)}</a>'
                        if cel and cel in site.celeb_slug_map else esc(cel or "—"))
            cast_rows_html.append(
                f'            <tr><td><b>{esc(ch)}</b></td><td>{cel_cell}</td>'
                f'<td><a href="../looks/{l["slug"]}.html">{esc(l["title"])}</a></td>'
                f'<td>{len(l["items"])}</td><td class="save">Save {t["save"]}%</td></tr>'
            )
        cast_section = f'''
    <section class="hub-section" aria-labelledby="show-cast-title">
      <h2 id="show-cast-title">Characters &amp; cast</h2>
      <div class="guide-table-wrap">
        <table class="guide-table">
          <thead><tr><th scope="col">Character</th><th scope="col">Played by</th><th scope="col">Look</th><th scope="col">Pieces</th><th scope="col">Save</th></tr></thead>
          <tbody>
{chr(10).join(cast_rows_html)}
          </tbody>
        </table>
      </div>
    </section>'''
    cast_row = ""
    if cast:
        cast_row = f'''
    <section class="hub-section" aria-labelledby="show-people-title">
      <h2 id="show-people-title">Celebrities &amp; creators</h2>
      <div class="hub-index-links hub-index-links-page">{"".join(f'<a href="../celebs/{site.celeb_slug_map[c]}.html">{esc(c)}</a>' for c in cast)}</div>
    </section>'''
    brands_html = hub_brand_directory(site, entry["brands"], limit=18)
    more_brands = ('<p class="hub-more"><a href="../brands/">All brands in the archive →</a></p>'
                   if len(entry["brands"]) > 18 else "")
    cats_html = hub_category_links(entry["categories"])
    body = f'''
    {stats}
    <section class="hub-section" aria-labelledby="show-looks-title">
      <h2 id="show-looks-title">Looks from {esc(show)}</h2>
      <p class="hub-section-note">Open any look for the full piece-by-piece breakdown, the official film and the SHOP ORIGINAL / SHOP DUPE links.</p>
      {hub_look_cards(site, looks)}
    </section>{cast_section}
    <section class="hub-section" aria-labelledby="show-brands-title">
      <h2 id="show-brands-title">Brands in {esc(show)}</h2>
      <p class="hub-section-note">Every original and dupe brand across these looks, counted from the archive.</p>
      {brands_html}
      {more_brands}
    </section>
    <section class="hub-section" aria-labelledby="show-items-title">
      <h2 id="show-items-title">Shop by item</h2>
      <p class="hub-section-note">The categories these looks fall into.</p>
      {cats_html}
    </section>{cast_row}
    <p class="hub-more"><a href="./">← All shows &amp; scenes</a> · <a href="../#looks">Open the interactive archive</a></p>'''
    blocks = [
        hub_collection_jsonld(title_tag, desc, canonical,
                              [(l["title"], f"{SITE}/looks/{l['slug']}.html") for l in looks]),
        breadcrumb_jsonld([("SEOUL EDIT", f"{SITE}/"), ("Shows & scenes", f"{SITE}/shows/"), (show, canonical)]),
    ]
    crumbs = f'<a href="../">SEOUL EDIT</a><span>/</span><a href="./">Shows &amp; scenes</a><span>/</span>{esc(show)}'
    return render_hub_page(
        site, title_tag=title_tag, desc=desc, canonical=canonical, abs_img=site.abs_image(looks[0]), abs_img_alt=looks[0]["alt"],
        blocks=blocks, crumbs=crumbs, eyebrow=f"Show & scene · {n} look{pl} · {pieces} pieces",
        h1=esc(f"{show} looks, outfits & beauty dupes"), lede=lede, body=body,
        noindex=is_thin_hub(n),
    )


# ---- /brands/{slug}.html --------------------------------------------------

def build_brand_page(site: Site, hub: HubIndex, entry, today: str) -> str:
    name = entry["name"]
    slug = entry["slug"]
    looks = entry["looks"]
    n_looks = len(looks)
    orig_n = entry["original"]
    dupe_n = entry["dupe"]
    total = entry["count"]
    canonical = f"{SITE}/brands/{slug}.html"
    pl_l = "s" if n_looks != 1 else ""
    pl_o = "s" if orig_n != 1 else ""
    pl_d = "s" if dupe_n != 1 else ""
    title_tag = f"{name} Looks & Dupes — Where to Buy ({n_looks} look{pl_l}) | SEOUL EDIT"
    desc = (f"{name} in the SEOUL EDIT archive: {orig_n} original piece{pl_o} and {dupe_n} dupe pick{pl_d} "
            f"across {n_looks} look{pl_l} — official store, Amazon dupes and every look breakdown.")
    if len(desc) > 158:
        desc = (f"{name} in the SEOUL EDIT archive: {orig_n} original and {dupe_n} dupe pieces across "
                f"{n_looks} look{pl_l} — official store, Amazon dupes and look breakdowns.")
    if len(desc) > 158:
        desc = desc[:155].rsplit(" ", 1)[0] + "…"
    lede = (f"{esc(name)} appears in {n_looks} look{pl_l} in the SEOUL EDIT archive — {orig_n} original "
            f"piece{pl_o} and {dupe_n} dupe pick{pl_d}. Compare it with the piece it replaces, check the current "
            f"price, and open any look for the full original vs. dupe table.")
    korea_note = (f'\n    <p class="hub-korea-note"><span class="item-korea-tip-inline">· Tip: Cheaper in Korea</span> '
                  f'{esc(name)} is a Korean K-beauty brand — Olive Young and Korean retail prices are usually '
                  f'lower than US listings.</p>') if entry["kbeauty"] else ""
    store = entry["store"]
    sv_query = site.stylevana_brand_query(entry["key"], name)
    shop_bits = []
    if store:
        shop_bits.append(
            f'<a class="btn btn-primary" href="{attr(store["url"])}"{site.link_attrs(bool(store.get("sponsored")))} '
            f'data-affiliate="official" data-shop="original" data-brand-name="{attr(name)}">Visit {esc(store["name"])} →</a>'
        )
    if sv_query:
        shop_bits.append(
            f'<a class="btn {"btn-ghost" if store else "btn-primary"}" href="{attr(site.stylevana_awin_url(sv_query))}"{site.affiliate_attrs("stylevana")} '
            f'data-affiliate="stylevana" data-shop="original" data-brand-name="{attr(name)}" data-query="{attr(sv_query)}">'
            f'Shop {esc(name)} on Stylevana →</a>'
        )
    shop_bits.append(
        f'<a class="btn btn-ghost" href="{attr(site.amazon_search_url(name))}"{site.affiliate_attrs("amazon")} '
        f'data-affiliate="amazon" data-shop="original" data-brand-name="{attr(name)}" data-query="{attr(name)}">'
        f'Search {esc(name)} on Amazon →</a>'
    )
    store_sentence = (f'{esc(store["name"])} is the official store linked from this edit'
                      if store else 'No first-party US storefront is listed for this brand in the edit')
    sv_sentence = (' The Stylevana button opens a tagged Stylevana search (AWIN).' if sv_query else '')
    shop_box = f'''
    <div class="hub-shop-box">
      <p><strong>Where to shop {esc(name)}.</strong> {store_sentence} — the Amazon button opens a tagged search ({esc(site.amazon_tag)}).{sv_sentence} Every look below also pairs the piece with a cheaper dupe; open the look for the full original vs. dupe table.</p>
      {"".join(shop_bits)}
    </div>'''
    rows = []
    for e in entry["entries"]:
        look = e["look"]
        item = e["item"]
        side = e["side"]
        other = "dupe" if side == "original" else "original"
        side_label = "Original" if side == "original" else "Dupe"
        other_cell = (f'<a href="../looks/{look["slug"]}.html">{esc(item[other]["brand"])} '
                      f'{esc(item[other]["name"])}</a> · {fmt_usd(item[other]["price"])}')
        orig_a, dupe_a = item_shop_links(site, look, item)
        shop_a = orig_a if side == "original" else dupe_a
        rows.append(
            f'            <tr>'
            f'<td><a href="../looks/{look["slug"]}.html">{esc(look["title"])}</a></td>'
            f'<td>{esc(item["role"])}</td>'
            f'<td>{side_label}</td>'
            f'<td><b>{esc(item[side]["brand"])}</b> {esc(item[side]["name"])}</td>'
            f'<td>{fmt_usd(item[side]["price"])}</td>'
            f'<td>{other_cell}</td>'
            f'<td>{shop_a}</td>'
            f'</tr>'
        )
    stats = hub_stats_html([
        ("Looks", f"{n_looks}"),
        ("As original", f"{orig_n}"),
        ("As dupe", f"{dupe_n}"),
        ("Pieces total", f"{total}"),
    ])
    body = f'''
    {stats}{korea_note}{shop_box}
    <section class="hub-section" aria-labelledby="brand-looks-title">
      <h2 id="brand-looks-title">Looks with {esc(name)}</h2>
      <p class="hub-section-note">Open any look for the full piece-by-piece breakdown, the official film and the SHOP ORIGINAL / SHOP DUPE links.</p>
      {hub_look_cards(site, looks)}
    </section>
    <section class="hub-section" aria-labelledby="brand-pieces-title">
      <h2 id="brand-pieces-title">Every {esc(name)} piece in the archive</h2>
      <p class="hub-section-note">Original and dupe pieces from this brand, with the piece they are paired with in the same look.</p>
      <div class="guide-table-wrap">
        <table class="guide-table">
          <thead><tr><th scope="col">Look</th><th scope="col">Role</th><th scope="col">Side</th><th scope="col">Product</th><th scope="col">Price</th><th scope="col">Paired with</th><th scope="col">Shop</th></tr></thead>
          <tbody>
{chr(10).join(rows)}
          </tbody>
        </table>
      </div>
    </section>
    <p class="hub-more"><a href="./">← All brands</a> · <a href="../items/">Shop by item</a> · <a href="../#looks">Open the interactive archive</a></p>'''
    blocks = [
        hub_collection_jsonld(title_tag, desc, canonical,
                              [(l["title"], f"{SITE}/looks/{l['slug']}.html") for l in looks]),
        breadcrumb_jsonld([("SEOUL EDIT", f"{SITE}/"), ("Brands", f"{SITE}/brands/"), (name, canonical)]),
    ]
    crumbs = f'<a href="../">SEOUL EDIT</a><span>/</span><a href="./">Brands</a><span>/</span>{esc(name)}'
    return render_hub_page(
        site, title_tag=title_tag, desc=desc, canonical=canonical, abs_img=site.abs_image(looks[0]), abs_img_alt=looks[0]["alt"],
        blocks=blocks, crumbs=crumbs,
        eyebrow=f"Brand edit · {total} piece{"s" if total != 1 else ""} · {n_looks} look{pl_l}",
        h1=esc(f"{name} looks, dupes & where to buy"), lede=lede, body=body,
        noindex=is_thin_hub(n_looks),
    )


# ---- /items/{slug}.html ---------------------------------------------------

def build_item_page(site: Site, hub: HubIndex, entry, today: str) -> str:
    label = entry["label"]
    slug = entry["slug"]
    vertical = entry["vertical"]
    pairs = entry["pairs"]
    looks = entry["looks"]
    n = len(pairs)
    n_looks = len(looks)
    canonical = f"{SITE}/items/{slug}.html"
    orig = sum(it["original"]["price"] for _, it in pairs)
    dupe = sum(it["dupe"]["price"] for _, it in pairs)
    save = js_round((1 - dupe / orig) * 100) if orig else 0
    max_save = max((item_save_pct(it) or 0) for _, it in pairs)
    vlabel = "K-Fashion" if vertical == "fashion" else "K-Beauty"
    pl_i = "s" if n != 1 else ""
    pl_l = "s" if n_looks != 1 else ""
    title_tag = f"{label} — {vlabel} Picks, Original vs. Dupe ({n} piece{pl_i}) | SEOUL EDIT"
    desc = (f"{label} in the SEOUL EDIT archive: {n} piece{pl_i} across {n_looks} look{pl_l}, each original paired "
            f"with a cheaper dupe — save up to {max_save}%.")
    if len(desc) > 158:
        desc = (f"{label}: {n} piece{pl_i} across {n_looks} look{pl_l}, original vs. dupe priced — "
                f"save up to {max_save}%.")
    if len(desc) > 158:
        desc = desc[:155].rsplit(" ", 1)[0] + "…"
    lede = (f"{esc(entry['blurb'])} Across {n} piece{pl_i} in {n_looks} look{pl_l}, the original total is "
            f"<strong>{fmt_usd(orig)}</strong> and the dupe total <strong>{fmt_usd(dupe)}</strong> — "
            f"<strong>{save}%</strong> less.")
    rows = []
    for look, item in pairs:
        orig_a, dupe_a = item_shop_links(site, look, item)
        rows.append(
            f'            <tr>'
            f'<td><a href="../looks/{look["slug"]}.html">{esc(look["title"])}</a></td>'
            f'<td>{esc(item["role"])}</td>'
            f'<td>{site.brand_link(item["original"]["brand"])} {esc(item["original"]["name"])}</td>'
            f'<td>{fmt_usd(item["original"]["price"])}</td>'
            f'<td>{site.brand_link(item["dupe"]["brand"])} {esc(item["dupe"]["name"])}</td>'
            f'<td>{fmt_usd(item["dupe"]["price"])}</td>'
            f'<td class="save">{("—" if item_save_pct(item) is None else str(item_save_pct(item)) + "%")}</td>'
            f'<td><span class="hub-shop-cell">{orig_a} <span class="sep" aria-hidden="true">·</span> {dupe_a}</span></td>'
            f'</tr>'
        )
    korea_note = (f'\n    <p class="hub-korea-note"><span class="item-korea-tip-inline">· Tip: Cheaper in Korea</span> '
                  f'Korean-brand products in this category are usually cheaper at Olive Young in Korea than on US listings.</p>'
                  if vertical == "beauty" else "")
    stats = hub_stats_html([
        ("Looks", f"{n_looks}"),
        ("Pieces", f"{n}"),
        ("Original total", fmt_usd(orig)),
        ("Dupe total", f"{fmt_usd(dupe)} <small>save {save}%</small>"),
    ])
    others = [d for d in ITEM_CATEGORY_DEFS if d["slug"] != slug]
    other_links = "".join(
        f'<a href="../items/{d["slug"]}.html">{esc(d["label"])}</a>' for d in others
    )
    body = f'''
    {stats}{korea_note}
    <section class="hub-section" aria-labelledby="item-looks-title">
      <h2 id="item-looks-title">Looks with {esc(label)}</h2>
      <p class="hub-section-note">Open any look for the full piece-by-piece breakdown, the official film and the SHOP ORIGINAL / SHOP DUPE links.</p>
      {hub_look_cards(site, looks)}
    </section>
    <section class="hub-section" aria-labelledby="item-pieces-title">
      <h2 id="item-pieces-title">Every {esc(label)} piece in the archive</h2>
      <p class="hub-section-note">Original pieces and their dupes, with prices in USD checked on {esc(site.price_checked)}.</p>
      <div class="guide-table-wrap">
        <table class="guide-table">
          <thead><tr><th scope="col">Look</th><th scope="col">Role</th><th scope="col">Original</th><th scope="col">Orig. price</th><th scope="col">Dupe</th><th scope="col">Dupe price</th><th scope="col">Save</th><th scope="col">Shop</th></tr></thead>
          <tbody>
{chr(10).join(rows)}
          </tbody>
        </table>
      </div>
    </section>
    <section class="hub-section" aria-labelledby="item-more-title">
      <h2 id="item-more-title">Other items</h2>
      <div class="hub-index-links hub-index-links-page">{other_links}</div>
    </section>
    <p class="hub-more"><a href="./">← All item categories</a> · <a href="../#looks">Open the interactive archive</a></p>'''
    blocks = [
        hub_collection_jsonld(title_tag, desc, canonical,
                              [(l["title"], f"{SITE}/looks/{l['slug']}.html") for l in looks]),
        breadcrumb_jsonld([("SEOUL EDIT", f"{SITE}/"), ("Shop by item", f"{SITE}/items/"), (label, canonical)]),
    ]
    crumbs = f'<a href="../">SEOUL EDIT</a><span>/</span><a href="./">Shop by item</a><span>/</span>{esc(label)}'
    return render_hub_page(
        site, title_tag=title_tag, desc=desc, canonical=canonical, abs_img=site.abs_image(looks[0]), abs_img_alt=looks[0]["alt"],
        blocks=blocks, crumbs=crumbs,
        eyebrow=f"Shop by item · {vlabel} · {n} piece{pl_i} · {n_looks} look{pl_l}",
        h1=esc(label), lede=lede, body=body,
    )


# ---- hub directory index pages: /celebs/ /shows/ /brands/ /items/ ----------

def build_celeb_index_page(site: Site, hub: HubIndex, today: str) -> str:
    entries = hub.celeb_entries
    canonical = f"{SITE}/celebs/"
    title_tag = "K-Drama, K-Pop & Creator Looks by Celebrity | SEOUL EDIT"
    desc = (f"Every celebrity, actor, idol group and beauty creator in the SEOUL EDIT archive — {len(entries)} "
            f"names linked to their outfits, makeup, prices and dupes.")
    cells = []
    for e in entries:
        n = len(e["looks"])
        pieces = sum(len(l["items"]) for l in e["looks"])
        cells.append(
            f'<a href="./{e["slug"]}.html"><b>{esc(e["name"])}</b>'
            f'<span>{n} look{"s" if n != 1 else ""} · {pieces} pieces</span></a>'
        )
    directory = '<div class="hub-directory">' + "".join(cells) + "</div>"
    body = f'''
    {directory}
    <p class="hub-more"><a href="../#looks">Open the interactive archive</a> · <a href="../shows/">Browse by show</a> · <a href="../brands/">Browse by brand</a> · <a href="../items/">Shop by item</a></p>'''
    blocks = [
        hub_collection_jsonld(title_tag, desc, canonical,
                              [(e["name"], f"{SITE}/celebs/{e['slug']}.html") for e in entries]),
        breadcrumb_jsonld([("SEOUL EDIT", f"{SITE}/"), ("Celebrities", canonical)]),
    ]
    crumbs = '<a href="../">SEOUL EDIT</a><span>/</span>Celebrities'
    return render_hub_page(
        site, title_tag=title_tag, desc=desc, canonical=canonical, abs_img=site.abs_image(site.looks[0]), abs_img_alt=site.looks[0]["alt"],
        blocks=blocks, crumbs=crumbs, eyebrow=f"Directory · {len(entries)} celebrities",
        h1="Browse by celebrity",
        lede=("Every celebrity, actor, idol group and beauty creator in the archive — open a name for their looks, "
              "brands and item count, or start from a show, a brand or an item."),
        body=body,
    )


def build_show_index_page(site: Site, hub: HubIndex, today: str) -> str:
    entries = hub.show_entries
    canonical = f"{SITE}/shows/"
    title_tag = "K-Drama, Airport & Campaign Looks by Show | SEOUL EDIT"
    desc = (f"Every drama, airport departure, music video, brand campaign and Olive Young shelf in the SEOUL EDIT "
            f"archive — {len(entries)} shows and scenes linked to their looks and dupes.")
    cells = []
    for e in entries:
        n = len(e["looks"])
        chars = []
        for l in e["looks"]:
            if l.get("character") and l["character"] not in chars:
                chars.append(l["character"])
        sub = f"{n} look{"s" if n != 1 else ""}"
        if chars:
            sub += " · " + " · ".join(chars[:3])
        cells.append(
            f'<a href="./{e["slug"]}.html"><b>{esc(e["name"])}</b><span>{esc(sub)}</span></a>'
        )
    directory = '<div class="hub-directory">' + "".join(cells) + "</div>"
    body = f'''
    {directory}
    <p class="hub-more"><a href="../#looks">Open the interactive archive</a> · <a href="../celebs/">Browse by celebrity</a> · <a href="../brands/">Browse by brand</a> · <a href="../items/">Shop by item</a></p>'''
    blocks = [
        hub_collection_jsonld(title_tag, desc, canonical,
                              [(e["name"], f"{SITE}/shows/{e['slug']}.html") for e in entries]),
        breadcrumb_jsonld([("SEOUL EDIT", f"{SITE}/"), ("Shows & scenes", canonical)]),
    ]
    crumbs = '<a href="../">SEOUL EDIT</a><span>/</span>Shows &amp; scenes'
    return render_hub_page(
        site, title_tag=title_tag, desc=desc, canonical=canonical, abs_img=site.abs_image(site.looks[0]), abs_img_alt=site.looks[0]["alt"],
        blocks=blocks, crumbs=crumbs, eyebrow=f"Directory · {len(entries)} shows & scenes",
        h1="Browse by show & scene",
        lede=("K-dramas, airport departures, music videos, brand campaigns and the Olive Young shelf — pick a show "
              "or scene for its looks, cast and dupes."),
        body=body,
    )


BRAND_TOP_N = 16


def brand_letter(name: str) -> str:
    """A–Z bucket for a brand: first letter/digit of the accent-folded name."""
    folded = unicodedata.normalize("NFKD", name)
    folded = "".join(ch for ch in folded if not unicodedata.combining(ch))
    for ch in folded:
        if ch.isalnum():
            return "0-9" if ch.isdigit() else ch.upper()
    return "0-9"


def brand_alpha_key(e):
    """Case- and accent-insensitive key; numeric names (2aN, 3CE, 14th Addiction) sort by value."""
    folded = unicodedata.normalize("NFKD", e["name"])
    folded = "".join(ch for ch in folded if not unicodedata.combining(ch))
    m = re.match(r"\s*(\d+)", folded)
    if m:
        return (0, int(m.group(1)), folded.lower(), e["name"].lower())
    return (1, 0, folded.lower(), e["name"].lower())


def build_brand_index_page(site: Site, hub: HubIndex, today: str) -> str:
    """Searchable, alphabetical brand directory (Feelway-style A–Z index).

    The full 419-brand list stays in the static HTML (crawlable, works without
    JavaScript); assets/brands.js only filters it live and drives the sticky
    A–Z bar. Individual /brands/{slug}.html URLs and their noindex rules are
    unchanged.
    """
    entries = hub.brand_entries
    total = len(entries)
    canonical = f"{SITE}/brands/"
    title_tag = "Every K-Beauty & K-Fashion Brand in the Archive | SEOUL EDIT"
    desc = (f"Every original and dupe brand in the SEOUL EDIT archive — {total} labels counted from the "
            f"lookbook, searchable A–Z with pieces, looks, shop links and Amazon dupes.")

    # ---- top brands (ranked by pieces, as on the home page)
    top_cells = []
    for i, e in enumerate(entries[:BRAND_TOP_N], 1):
        n = len(e["looks"])
        top_cells.append(
            f'<a href="./{attr(e["slug"])}.html">'
            f'<span class="brand-rank">{i:02d}</span>'
            f'<b>{esc(e["name"])}</b>'
            f'<span class="brand-top-meta">{e["count"]} piece{"s" if e["count"] != 1 else ""} · '
            f'{n} look{"s" if n != 1 else ""}</span></a>'
        )
    top_grid = '<div class="hub-directory brand-top-grid">' + "".join(top_cells) + "</div>"

    # ---- A–Z groups
    groups = defaultdict(list)
    for e in entries:
        groups[brand_letter(e["name"])].append(e)
    letters = [l for l in (["0-9"] + [chr(c) for c in range(ord("A"), ord("Z") + 1)]) if groups.get(l)]

    letter_nav = []
    letter_sections = []
    for letter in letters:
        items = sorted(groups[letter], key=brand_alpha_key)
        label = "0–9" if letter == "0-9" else letter
        anchors = [
            f'<a href="./{attr(e["slug"])}.html" data-name="{attr(e["name"])}">'
            f'<b>{esc(e["name"])}</b><span>{e["count"]}</span></a>'
            for e in items
        ]
        n = len(items)
        letter_nav.append(f'<a href="#letter-{letter}" data-letter="{letter}">{label}</a>')
        letter_sections.append(
            f'''    <section class="brand-letter" id="letter-{letter}" data-letter="{letter}" data-count="{n}">
      <header class="brand-letter-head">
        <h2 class="brand-letter-title">{label}</h2>
        <span class="brand-letter-count">{n} brand{"s" if n != 1 else ""}</span>
      </header>
      <div class="brand-letter-grid">
        {"".join(anchors)}
      </div>
    </section>'''
        )

    body = f'''
    <div class="brand-tools">
      <div class="brand-search">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><line x1="16.5" y1="16.5" x2="21" y2="21"></line></svg>
        <label class="sr-only" for="brand-search">Search brands</label>
        <input id="brand-search" type="search" placeholder="Search {total} brands…" autocomplete="off" autocapitalize="off" spellcheck="false">
        <button type="button" class="brand-search-clear" id="brand-search-clear" hidden>Clear</button>
      </div>
      <p class="brand-result" id="brand-result" aria-live="polite">{total} brands · A–Z</p>
    </div>

    <nav class="brand-az" id="brand-az" aria-label="Jump to brands by letter">
      {"".join(letter_nav)}
    </nav>

    <p class="brand-empty" id="brand-empty" hidden>No brands match “<b id="brand-empty-term"></b>”. Try a shorter spelling or <button type="button" class="brand-empty-reset" id="brand-empty-reset">clear the search</button>.</p>

    <section class="brand-top" id="brand-top" aria-labelledby="brand-top-title">
      <header class="brand-block-head">
        <h2 class="brand-block-title" id="brand-top-title">Top brands</h2>
        <p class="brand-block-note">The {min(BRAND_TOP_N, total)} most-stocked labels in the archive, ranked by pieces.</p>
      </header>
      {top_grid}
    </section>

    <div id="brand-sections">
{"".join(s + chr(10) for s in letter_sections)}    </div>

    <p class="hub-more"><a href="../#looks">Open the interactive archive</a> · <a href="../celebs/">Browse by celebrity</a> · <a href="../shows/">Browse by show</a> · <a href="../items/">Shop by item</a></p>'''
    blocks = [
        hub_collection_jsonld(title_tag, desc, canonical,
                              [(e["name"], f"{SITE}/brands/{e['slug']}.html") for e in entries]),
        breadcrumb_jsonld([("SEOUL EDIT", f"{SITE}/"), ("Brands", canonical)]),
    ]
    crumbs = '<a href="../">SEOUL EDIT</a><span>/</span>Brands'
    scripts = f'<script src="../assets/brands.js?v={site.asset_v}" defer></script>\n'
    return render_hub_page(
        site, title_tag=title_tag, desc=desc, canonical=canonical, abs_img=site.abs_image(site.looks[0]), abs_img_alt=site.looks[0]["alt"],
        blocks=blocks, crumbs=crumbs, eyebrow=f"Directory · {len(entries)} brands",
        h1="Browse by brand",
        lede=("Every original and dupe brand in the archive, counted straight from the lookbook — search by "
              "name, jump by letter, or open a brand for its pieces, looks, official store and Amazon dupes."),
        body=body, scripts=scripts,
    )


def build_item_index_page(site: Site, hub: HubIndex, today: str) -> str:
    entries = hub.item_entries
    canonical = f"{SITE}/items/"
    title_tag = "Shop by Item — Coats, Bags, Lips, Skincare & More | SEOUL EDIT"
    desc = (f"Shop the SEOUL EDIT archive by item — {len(entries)} K-beauty and K-fashion categories, each piece "
            f"priced as the original and the cheaper dupe.")
    cards = []
    for i, e in enumerate(entries, 1):
        n = len(e["pairs"])
        nl = len(e["looks"])
        vlabel = "K-Fashion" if e["vertical"] == "fashion" else "K-Beauty"
        cards.append(f'''      <a class="guide-card" href="./{e["slug"]}.html">
        <span class="guide-num">{i:02d} · {vlabel}</span>
        <h3>{esc(e["label"])}</h3>
        <p>{esc(e["blurb"])}</p>
        <span class="guide-meta">{n} piece{"s" if n != 1 else ""} · {nl} look{"s" if nl != 1 else ""}</span>
      </a>''')
    grid = '<div class="guide-grid">\n' + "\n".join(cards) + "\n    </div>"
    body = f'''
    {grid}
    <p class="hub-more"><a href="../#looks">Open the interactive archive</a> · <a href="../celebs/">Browse by celebrity</a> · <a href="../shows/">Browse by show</a> · <a href="../brands/">Browse by brand</a></p>'''
    blocks = [
        hub_collection_jsonld(title_tag, desc, canonical,
                              [(e["label"], f"{SITE}/items/{e['slug']}.html") for e in entries]),
        breadcrumb_jsonld([("SEOUL EDIT", f"{SITE}/"), ("Shop by item", canonical)]),
    ]
    crumbs = '<a href="../">SEOUL EDIT</a><span>/</span>Shop by item'
    return render_hub_page(
        site, title_tag=title_tag, desc=desc, canonical=canonical, abs_img=site.abs_image(site.looks[0]), abs_img_alt=site.looks[0]["alt"],
        blocks=blocks, crumbs=crumbs, eyebrow=f"Directory · {len(entries)} item categories",
        h1="Shop by item",
        lede=("Start from the piece you are actually shopping for — a coat, a bag, a cushion, a lip tint — and see "
              "every look it appears in, priced as the original and the cheaper dupe."),
        body=body,
    )


# --------------------------------------------------------------------------
# P1① Product pages: /products/{slug}.html + /products/ index
# --------------------------------------------------------------------------

def product_vertical_label(p):
    return "K-Fashion" if p.get("category_vertical") == "fashion" else "K-Beauty"


def product_side_summary(p):
    sides = {o["side"] for o in p["occurrences"]}
    if sides == {"original"}:
        return "original piece"
    if sides == {"dupe"}:
        return "dupe pick"
    return "original and dupe"


def product_desc(site: Site, p, limit=None) -> str:
    n = len(p["usedIn"])
    pl = "s" if n != 1 else ""
    roles = []
    for o in p["occurrences"]:
        if o["role"] and o["role"] not in roles:
            roles.append(o["role"])
    price_line = (fmt_usd(p["priceUSD"]) if p["priceLow"] == p["priceHigh"]
                  else f"{fmt_usd(p['priceLow'])}–{fmt_usd(p['priceHigh'])}")
    text = (f"{p['brand']} {p['name']} — {p['category_label']} ({product_vertical_label(p)}). "
            f"{price_line} in the SEOUL EDIT archive, checked {site.price_checked}. "
            f"It appears in {n} look{pl} as {join_and(roles[:4])}.")
    if p["notes"]:
        text += f" Editor note: {' '.join(str(p['notes'][0]).split())}"
    text = " ".join(text.split())
    if limit:
        return truncate(text, limit)
    return text


def product_title_tag(site: Site, p) -> str:
    base = f"{p['brand']} {p['name']}"
    title = f"{base} — Price, Where to Buy & Looks | SEOUL EDIT"
    if len(title) > 78:
        title = f"{base} | SEOUL EDIT"
    if len(title) > 78:
        title = truncate(base, 58) + " | SEOUL EDIT"
    return title


def disambiguate_product_titles(site: Site, products: "ProductIndex") -> list:
    """Give every product page a unique <title>.

    product_title_tag() clamps long brand+name strings to 58 chars, which makes
    two size/colour variants collapse onto the same title. For those groups the
    words that differ are put back after the clamped stem (still <= 78 chars).
    Sets p["title_tag"] on every product and returns the fixed slugs.
    """
    fixed = []
    groups = {}
    for p in products.products:
        groups.setdefault(product_title_tag(site, p), []).append(p)
    for title, group in groups.items():
        if len(group) == 1:
            group[0]["title_tag"] = title
            continue
        word_lists = [f"{p['brand']} {p['name']}".split() for p in group]
        common = []
        for words in zip(*word_lists):
            if len(set(words)) == 1:
                common.append(words[0])
            else:
                break
        for p, words in zip(group, word_lists):
            base = " ".join(words)
            tail = " ".join(w for w in words[len(common):] if w not in "—–-").strip()
            if not tail:
                p["title_tag"] = title
                continue
            tail_words = tail.split()
            while len(tail_words) > 1 and len(" ".join(tail_words)) > 26:
                tail_words = tail_words[1:]
            tail = " ".join(tail_words)
            room = max(12, 78 - len(" | SEOUL EDIT") - len(tail) - 4)
            stem = truncate(base, room)
            stem_words = stem.rstrip("…").split()
            if stem_words and tail_words and (
                    stem_words[-1].lower() == tail_words[0].lower()
                    or tail_words[0].lower().startswith(stem_words[-1].lower() + "-")):
                stem = truncate(base, max(12, room - len(stem_words[-1]) - 2))
            p["title_tag"] = stem + " " + tail + " | SEOUL EDIT"
            fixed.append(p["slug"])
    return sorted(fixed)


def product_offer_rows(offers, prefix_look=True):
    rows = []
    for o in offers:
        side_label = "Original" if o["side"] == "original" else "Dupe"
        note = f'<span class="offer-note">{esc(o["note"])}</span>' if o.get("note") else ""
        price_bit = ""
        if o.get("price") and o.get("currency") != "KRW":
            price_bit = f'<span class="offer-price">{fmt_usd(o["price"])}</span>'
        rows.append(
            f'<li class="offer-item"><a class="offer-link is-lg" href="{attr(o["href"])}"'
            f'{link_attrs_static(o["sponsored"])} data-affiliate="{attr(o["retailer"])}" '
            f'data-shop="{attr(o["side"] or "dupe")}" data-brand-name="{attr(o["brand_name"])}" '
            f'data-item="{attr(o["item_name"])}" data-query="{attr(o["query"])}">'
            f'<span class="offer-label">{esc(o["label"])}</span> '
            f'<span class="offer-side">{side_label}</span> {price_bit} {note}'
            f' <span aria-hidden="true">→</span></a></li>'
        )
    return "\n            ".join(rows)


def link_attrs_static(sponsored: bool) -> str:
    if sponsored:
        return ' target="_blank" rel="noopener noreferrer nofollow sponsored"'
    return ' target="_blank" rel="noopener noreferrer"'


def product_offers_block(site: Site, p) -> str:
    kr = p["offersKR"]
    gl = p["offersGlobal"]
    uid = f"p-{p['slug']}"
    kr_rows = product_offer_rows(kr)
    gl_rows = product_offer_rows(gl)
    if kr:
        tabs = f'''      <div class="shop-tab-row">
        <input class="shop-tab-input is-kr" type="radio" name="shop-{attr(uid)}" id="shop-kr-{attr(uid)}" checked>
        <label class="shop-tab" for="shop-kr-{attr(uid)}">Shop in Korea <span>{len(kr)}</span></label>
        <input class="shop-tab-input is-global" type="radio" name="shop-{attr(uid)}" id="shop-global-{attr(uid)}">
        <label class="shop-tab" for="shop-global-{attr(uid)}">Shop globally <span>{len(gl)}</span></label>
      </div>
      <div class="shop-panel shop-panel-kr">
        <ul class="offer-list">
            {kr_rows}
        </ul>
        <p class="shop-panel-note">Korean shelf prices are in KRW and were checked in December 2026 where noted. Olive Young ships within Korea; the brand and department-store sites are Korean-language.</p>
      </div>
      <div class="shop-panel shop-panel-global">
        <ul class="offer-list">
            {gl_rows}
        </ul>
        <p class="shop-panel-note">Amazon links carry our Associates tag; Stylevana links are AWIN deep links. YesStyle opens a plain search while the programme is pending.</p>
      </div>'''
    else:
        tabs = f'''      <div class="shop-tab-row">
        <input class="shop-tab-input is-global" type="radio" name="shop-{attr(uid)}" id="shop-global-{attr(uid)}" checked>
        <label class="shop-tab" for="shop-global-{attr(uid)}">Shop globally <span>{len(gl)}</span></label>
      </div>
      <div class="shop-panel shop-panel-global">
        <ul class="offer-list">
            {gl_rows}
        </ul>
        <p class="shop-panel-note">No Korean retailer is tracked for this piece yet. See <a href="../guides/where-to-buy-k-beauty.html">where to buy K-beauty</a> for the Korea-to-US routes.</p>
      </div>'''
    return f'''    <div class="shop-tabs product-shop-tabs">
{tabs}
    </div>'''


def product_looks_block(site: Site, p) -> str:
    rows = []
    for d in p["usedInDetail"]:
        side_label = "Original" if d["side"] == "original" else "Dupe"
        match = f' <span class="offer-note">{esc(d["matchScore"])}</span>' if d.get("matchScore") else ""
        label = match_tag_html(d["match"]) if d.get("match") else ""
        note = f'<p class="product-used-note">{esc(d["note"])}</p>' if d.get("note") else ""
        label_bit = f' · <span class="product-used-label">{label}</span>' if label else ""
        rows.append(
            f'''        <li class="product-used-item">
          <a class="product-used-look" href="../looks/{d['look_slug']}.html"><strong>{esc(d["look_title"])}</strong> <span aria-hidden="true">→</span></a>
          <span class="product-used-meta">Look {d['look_index']:02d} · {side_label} · {esc(d["role"])} · {fmt_usd(d["price"])}{match}{label_bit}</span>
          {note}
        </li>'''
        )
    return "\n".join(rows)


def product_related_block(site: Site, products: "ProductIndex", p) -> str:
    related = products.related(p, limit=8)
    if not related:
        return ""
    cells = []
    for r in related:
        cells.append(
            f'<a href="./{r["slug"]}.html"><b>{esc(r["name"])}</b>'
            f'<span>{esc(r["brand"])} · {fmt_usd(r["priceUSD"])}</span></a>'
        )
    return ('<div class="hub-directory product-related-grid">' + "".join(cells) + "</div>")


def product_jsonld(site: Site, p, canonical, desc) -> dict:
    offers = []
    for o in p["offersGlobal"]:
        if not o.get("price"):
            continue
        offers.append({
            "@type": "Offer",
            "name": f"{o['label']} — {('Original' if o['side'] == 'original' else 'Dupe')}",
            "price": f"{float(o['price']):.2f}",
            "priceCurrency": "USD",
            "url": o["href"],
            "availability": "https://schema.org/InStock",
            "itemCondition": "https://schema.org/NewCondition",
        })
    low, high = p["priceLow"], p["priceHigh"]
    agg = {
        "@type": "AggregateOffer",
        "priceCurrency": "USD",
        "lowPrice": f"{float(low):.2f}",
        "highPrice": f"{float(high):.2f}",
        "offerCount": len(offers),
        "url": canonical,
    }
    if offers:
        agg["offers"] = offers
    product = {
        "@context": "https://schema.org",
        "@type": "Product",
        "name": f"{p['brand']} {p['name']}",
        "description": desc,
        "image": f"{SITE}/{p['image'].lstrip('/')}",
        "brand": {"@type": "Brand", "name": p["brand"]},
        "category": p["category_label"],
        "sku": p["slug"],
        "url": canonical,
        "offers": agg,
    }
    return product


def build_product_page(site: Site, products: "ProductIndex", p, today: str) -> str:
    canonical = f"{SITE}/products/{p['slug']}.html"
    title_tag = p.get("title_tag") or product_title_tag(site, p)
    full_desc = product_desc(site, p)
    meta_desc = product_desc(site, p, limit=156)
    image = site.image_url(p["look"], "../")
    abs_img = f"{SITE}/{p['image'].lstrip('/')}"
    brand_link = site.brand_link(p["brand"], prefix="../")
    category_url = f"../items/{p['category']}.html"
    n_looks = len(p["usedIn"])
    pieces = len(p["occurrences"])
    price_line = (fmt_usd(p["priceUSD"]) if p["priceLow"] == p["priceHigh"]
                  else f"{fmt_usd(p['priceLow'])}–{fmt_usd(p['priceHigh'])}")
    occ_roles = []
    for o in p["occurrences"]:
        if o["role"] and o["role"] not in occ_roles:
            occ_roles.append(o["role"])
    jsonld_product = jsonld_block(product_jsonld(site, p, canonical, full_desc))
    crumb_trail = [("SEOUL EDIT", f"{SITE}/"), ("Products", f"{SITE}/products/")]
    bslug = site.brand_slug_for(p["brand"])
    if bslug:
        crumb_trail.append((p["brand"], f"{SITE}/brands/{bslug}.html"))
    crumb_trail.append((f"{p['brand']} {p['name']}", canonical))
    jsonld_crumbs = jsonld_block(breadcrumb_jsonld(crumb_trail))
    crumbs_html = f'<a href="../">SEOUL EDIT</a><span>/</span><a href="./">Products</a><span>/</span>'
    if bslug:
        crumbs_html += f'<a href="../brands/{bslug}.html">{esc(p["brand"])}</a><span>/</span>'
    crumbs_html += esc(p["name"])

    notes = ""
    if p["notes"]:
        notes = "\n            ".join(f"<p>{esc(n)}</p>" for n in p["notes"][:3])
    match_line = ""
    if p["matchScores"] or p["compareNotes"]:
        bits = []
        occ_labels = [o["match"] for o in p["occurrences"] if o.get("match")]
        if occ_labels:
            dominant = max(sorted(set(occ_labels)), key=occ_labels.count)
            bits.append(match_tag_html(dominant))
        if p["matchScores"]:
            bits.append(f'<span class="item-match">{esc(" / ".join(p["matchScores"][:2]))}</span>')
        if p["compareNotes"]:
            bits.append(f'<span class="product-compare">{" · ".join(esc(c) for c in p["compareNotes"][:2])}</span>')
        match_line = f'<div class="product-match">{" ".join(bits)}</div>'
        match_line += "\n        " + match_key_html()

    facts = hub_stats_html([
        ("Price", fmt_usd(p["priceUSD"]) if p["priceLow"] == p["priceHigh"] else price_line),
        ("Appears in", f"{n_looks} look{'s' if n_looks != 1 else ''}"),
        ("Listed as", f"{pieces} piece{'s' if pieces != 1 else ''}"),
        ("Category", f'<a href="{category_url}">{esc(p["category_label"])}</a>'),
    ])

    body = f'''  <article class="product-page" itemscope itemtype="https://schema.org/Product">
    <div class="modal-grid product-grid">
      <div class="modal-visual product-visual">
        <img src="{image}" alt="{attr(p["image_alt"])}" width="895" height="1120" decoding="async">
        <span class="visual-tag">{esc(p["image_credit"])}</span>
        <p class="product-visual-cap">Shown in <a href="../looks/{p["look"]["slug"]}.html">{esc(p["look"]["title"])}</a></p>
      </div>
      <div class="modal-body product-body">
        <p class="modal-eyebrow">Product · {esc(product_vertical_label(p))} · {esc(p["category_label"])}</p>
        <p class="product-brand">{brand_link}</p>
        <h1 class="modal-title product-title">{esc(p["name"])}</h1>
        <p class="product-price"><b>{esc(price_line)}</b> <span>· checked {esc(site.price_checked)} · USD comparison estimate</span></p>
        <p class="modal-blurb">{esc(full_desc)}</p>
        {match_line}
        {facts}
        <section class="product-shop" aria-labelledby="product-shop-title">
          <h2 class="product-subhead" id="product-shop-title">Where to buy</h2>
{product_offers_block(site, p)}
          <p class="fine">Prices are comparison estimates checked {esc(site.price_checked)}, not live quotes — confirm on the retailer’s page. As an Amazon Associate we earn from qualifying purchases; Stylevana links are AWIN affiliate links. <a href="../affiliate-disclosure.html">Read the disclosure</a>.</p>
        </section>
        <section class="product-looks" aria-labelledby="product-looks-title">
          <h2 class="product-subhead" id="product-looks-title">Also worn / used in</h2>
          <p class="hub-section-note">The {n_looks} look{'s' if n_looks != 1 else ''} in the archive that list {esc(p["brand"])} {esc(p["name"])} — open a look for the full breakdown, official film and dupe swap. The label beside each look is the match confidence for that side of the swap.</p>
          <ul class="product-used-list">
{product_looks_block(site, p)}
          </ul>
        </section>
        {f'<section class="product-notes" aria-labelledby="product-notes-title"><h2 class="product-subhead" id="product-notes-title">Editor note</h2><div class="product-notes-body">{notes}</div></section>' if notes else ''}
        <section class="product-related" aria-labelledby="product-related-title">
          <h2 class="product-subhead" id="product-related-title">More like this</h2>
          {product_related_block(site, products, p)}
        </section>
        <p class="hub-more"><a href="./">← All products A–Z</a> · <a href="{category_url}">Shop by item: {esc(p["category_label"])}</a> · <a href="../#looks">Open the interactive archive</a></p>
      </div>
    </div>
  </article>
  <p class="guide-footnote">
    Product pages group every look that lists the same piece. Prices are comparison estimates in USD checked on {esc(site.price_checked)}.
    Photographs are credited stills from the brands’ own campaign films. <a href="../guides/{REPORT_SLUG}.html">Read the 2026 brand report</a>.
  </p>'''

    html_text = f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(title_tag)}</title>
<meta name="description" content="{attr(meta_desc)}">
<link rel="canonical" href="{canonical}">
<meta name="theme-color" content="#faf7f2">
{ga_head("../", site.asset_v)}
<meta property="og:type" content="product">
<meta property="og:site_name" content="SEOUL EDIT">
<meta property="og:title" content="{attr(title_tag)}">
<meta property="og:description" content="{attr(meta_desc)}">
<meta property="og:url" content="{canonical}">
<meta property="og:image" content="{abs_img}">
<meta property="og:image:alt" content="{attr(p["image_alt"])}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{attr(title_tag)}">
<meta name="twitter:description" content="{attr(meta_desc)}">
<meta name="twitter:image" content="{abs_img}">
<link rel="icon" href="../assets/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="../assets/fonts.css?v={site.asset_v}">
<link rel="stylesheet" href="../assets/style.css?v={site.asset_v}">
{jsonld_product}
{jsonld_crumbs}
</head>
<body>
{header_html("../")}

<main class="look-main product-main" id="main">
  <div class="wrap">
    <p class="crumbs">{crumbs_html}</p>
{body}
  </div>
</main>

{footer_html("../")}
</body>
</html>
'''
    return html_text


def render_product_page(site: Site, products: "ProductIndex", p, today: str) -> str:
    """Render one /products/{slug}.html page (build_product_page alias)."""
    return build_product_page(site, products, p, today)


def build_products_index_page(site: Site, products: "ProductIndex", today: str) -> str:
    canonical = f"{SITE}/products/"
    title_tag = "All Products A–Z — K-Beauty & K-Fashion Originals and Dupes | SEOUL EDIT"
    n = len(products.products)
    desc = (f"Every product in the SEOUL EDIT archive — {n} K-beauty and K-fashion originals and dupes, "
            f"each with price, where to buy in Korea or globally, and the looks it appears in.")
    groups = []
    for d in ITEM_CATEGORY_DEFS:
        items = products.for_category(d["slug"])
        if not items:
            continue
        cells = "".join(
            f'<a href="./{p["slug"]}.html"><b>{esc(p["name"])}</b>'
            f'<span>{esc(p["brand"])} · {fmt_usd(p["priceUSD"])} · {len(p["usedIn"])} look{"s" if len(p["usedIn"]) != 1 else ""}</span></a>'
            for p in items
        )
        groups.append(f'''    <section class="hub-section" aria-labelledby="prod-cat-{d["slug"]}">
      <h2 id="prod-cat-{d["slug"]}"><a href="../items/{d["slug"]}.html">{esc(d["label"])}</a> <small>{len(items)} product{"s" if len(items) != 1 else ""}</small></h2>
      <p class="hub-section-note">{esc(d["blurb"])}</p>
      <div class="hub-directory">{cells}</div>
    </section>''')
    body = "\n".join(groups) + '''
    <p class="hub-more"><a href="../#looks">Open the interactive archive</a> · <a href="../items/">Shop by item</a> · <a href="../brands/">Browse by brand</a> · <a href="../style/">Style edits</a></p>'''
    blocks = [
        hub_collection_jsonld(title_tag, desc, canonical,
                              [(f"{p['brand']} {p['name']}", f"{SITE}/products/{p['slug']}.html") for p in products.products]),
        breadcrumb_jsonld([("SEOUL EDIT", f"{SITE}/"), ("Products", canonical)]),
    ]
    crumbs = '<a href="../">SEOUL EDIT</a><span>/</span>Products'
    return render_hub_page(
        site, title_tag=title_tag, desc=desc, canonical=canonical, abs_img=site.abs_image(site.looks[0]), abs_img_alt=site.looks[0]["alt"],
        blocks=blocks, crumbs=crumbs, eyebrow=f"Directory · {n} products",
        h1="All products A–Z",
        lede=("Every product that appears in the SEOUL EDIT archive, grouped by the piece it is — each page lists "
              "the price, the Korean and global retailers to buy it from, and every look it is worn or used in."),
        body=body,
    )


# --------------------------------------------------------------------------
# P1② Facet hubs: /style/{mood}.html · /style/{season}.html ·
#                  /beauty/concern/{concern}.html · /celebs/{celeb}/{mood}.html
# --------------------------------------------------------------------------

def facet_stats_html(looks) -> str:
    ts = [totals(l) for l in looks]
    orig = sum(t["orig"] for t in ts)
    dupe = sum(t["dupe"] for t in ts)
    save = js_round((1 - dupe / orig) * 100) if orig else 0
    pieces = sum(len(l["items"]) for l in looks)
    return hub_stats_html([
        ("Looks", f"{len(looks)}"),
        ("Pieces", f"{pieces}"),
        ("Original set", fmt_usd(orig)),
        ("Dupe set", f"{fmt_usd(dupe)} <small>save {save}%</small>"),
    ])


def facet_brands(looks):
    brands = {}
    for look in looks:
        for item in look["items"]:
            for side in ("original", "dupe"):
                raw = item[side].get("brand") or ""
                key = norm_brand_key(raw)
                if not key or key in BRAND_EXCLUDE:
                    continue
                st = brands.setdefault(key, {"name": brand_display(raw), "count": 0, "original": 0, "dupe": 0})
                st["count"] += 1
                st["original" if side == "original" else "dupe"] += 1
    return brands


def facet_categories(looks):
    cats = {}
    for look in looks:
        for item in look["items"]:
            for cslug in item_category_slugs(look, item):
                cats[cslug] = cats.get(cslug, 0) + 1
    return cats


def facet_celebs(site: Site, looks, prefix="../"):
    counts = {}
    order = {}
    for look in looks:
        celeb = look.get("celebrity")
        if not celeb:
            continue
        if celeb not in counts:
            counts[celeb] = 0
            order[celeb] = len(order)
        counts[celeb] += 1
    ranked = sorted(counts.items(), key=lambda kv: (-kv[1], order[kv[0]]))
    cells = []
    for celeb, n in ranked:
        slug = site.celeb_slug_map.get(celeb)
        if slug:
            cells.append(f'<a href="{prefix}celebs/{slug}.html">{esc(celeb)} <span>{n}</span></a>')
        else:
            cells.append(f'{esc(celeb)} <span>{n}</span>')
    return '<div class="hub-index-links hub-index-links-page">' + "".join(cells) + "</div>"


def facet_chip_links(items) -> str:
    """items: [(label, href, count)]"""
    if not items:
        return ""
    cells = "".join(
        f'<a class="facet-chip" href="{attr(href)}">{esc(label)} <span>{count}</span></a>'
        for label, href, count in items
    )
    return f'<div class="facet-chips">{cells}</div>'


def facet_itemlist_jsonld(name, items) -> dict:
    return {
        "@context": "https://schema.org",
        "@type": "ItemList",
        "name": name,
        "numberOfItems": len(items),
        "itemListElement": [
            {"@type": "ListItem", "position": i, "name": nm, "url": url}
            for i, (nm, url) in enumerate(items, 1)
        ],
    }


def _related_mood_links(facets: "FacetIndex", current=None, prefix=""):
    out = []
    for m in facets.mood_keys:
        if m == current:
            continue
        looks = facets.looks_for("mood", m)
        out.append((FACET_LABELS["mood"][m], f"{prefix}{m}.html", len(looks)))
    return out


def _related_season_links(facets: "FacetIndex", current=None, prefix=""):
    out = []
    for s in facets.season_keys:
        if s == current:
            continue
        looks = facets.looks_for("season", s)
        out.append((FACET_LABELS["season"][s], f"{prefix}{s}.html", len(looks)))
    return out


def _related_concern_links(facets: "FacetIndex", prefix="../beauty/concern/", current=None):
    out = []
    for c in facets.concern_keys:
        if c == current:
            continue
        looks = facets.looks_for("concern", c)
        out.append((FACET_LABELS["concern"][c], f"{prefix}{c}.html", len(looks)))
    return out


def _facet_pair_links(facets: "FacetIndex", mood_key, href_prefix=""):
    out = []
    for pair in facets.pairs:
        if mood_key == pair["a"]:
            other = pair["b"]
        elif mood_key == pair["b"]:
            other = pair["a"]
        else:
            continue
        out.append((f'{FACET_LABELS["mood"][mood_key]} × {FACET_LABELS["mood"][other]}',
                    f'{href_prefix}{other}.html', pair["count"]))
    return out


def _facet_faq_footer(site, looks, label, faq):
    return faq_section(faq)


def _top_names(counts, limit=4):
    return [name for name, _ in sorted(counts.items(), key=lambda kv: (-kv[1], kv[0]))[:limit]]


def build_mood_page(site: Site, facets: "FacetIndex", key: str, today: str) -> str:
    looks = facets.looks_for("mood", key)
    label = FACET_LABELS["mood"][key]
    blurb = FACET_BLURBS["mood"][key]
    canonical = f"{SITE}/style/{key}.html"
    n = len(looks)
    ts = [totals(l) for l in looks]
    orig = sum(t["orig"] for t in ts)
    dupe = sum(t["dupe"] for t in ts)
    save = js_round((1 - dupe / orig) * 100) if orig else 0
    categories = facet_categories(looks)
    brands = facet_brands(looks)
    cat_names = [ITEM_LABELS[c] for c in ordered_categories(categories)]
    top_brands = _top_names({k: v["count"] for k, v in brands.items()}, 4)
    celeb_counts = {}
    for l in looks:
        if l.get("celebrity"):
            celeb_counts[l["celebrity"]] = celeb_counts.get(l["celebrity"], 0) + 1
    top_celebs = list(celeb_counts.keys())[:6]
    title_tag = f"{label} Style — {n} K-Fashion & K-Beauty Looks, Original vs. Dupe | SEOUL EDIT"
    if len(title_tag) > 78:
        title_tag = f"{label} Style — {n} Looks, Original vs. Dupe | SEOUL EDIT"
    desc = f"{blurb} {n} looks in the SEOUL EDIT archive, priced original vs. dupe — save up to {max((t['save'] for t in ts), default=0)}%."
    if len(desc) > 158:
        desc = truncate(desc, 156)
    lede = f"{esc(blurb)} {n} look{'s' if n != 1 else ''} across {join_and(esc(c) for c in cat_names[:3])}. The original total is <strong>{fmt_usd(orig)}</strong> and the dupe total <strong>{fmt_usd(dupe)}</strong> — <strong>{save}%</strong> less."
    faq = [
        {"q": f"What is the {label} look?",
         "a": f"{blurb} In the SEOUL EDIT archive {n} looks carry this mood — from {join_and(esc(c) for c in top_celebs[:3]) if top_celebs else 'brand campaigns and creator videos'} and more."},
        {"q": f"Which items and brands define {label}?",
         "a": f"The {label} edit leans on {join_and(cat_names[:3]) if cat_names else 'tailored pieces'} and brands such as {join_and(top_brands[:3]) if top_brands else 'the labels in the archive'}."},
        {"q": f"How much does it cost to copy a {label} look?",
         "a": f"Across these {n} looks the original pieces total {fmt_usd(orig)} and the dupe picks {fmt_usd(dupe)} — a saving of {save}%. Prices are comparison estimates in USD checked {site.price_checked}."},
        {"q": f"Who wears {label} in the archive?",
         "a": (f"Celebrities in this mood include {join_and(top_celebs[:5])}." if top_celebs else "Brand ambassadors, idols and beauty creators feature across this mood.")},
    ]
    body = f'''
    {facet_stats_html(looks)}
    <section class="hub-section" aria-labelledby="facet-looks-title">
      <h2 id="facet-looks-title">{esc(label)} looks</h2>
      <p class="hub-section-note">Open any look for the full piece-by-piece breakdown, the official film and the SHOP ORIGINAL / SHOP DUPE links.</p>
      {hub_look_cards(site, looks, prefix="../")}
    </section>
    <section class="hub-section" aria-labelledby="facet-cats-title">
      <h2 id="facet-cats-title">Shop {esc(label)} by item</h2>
      <p class="hub-section-note">The item categories that make up these looks.</p>
      {hub_category_links(categories, prefix="../")}
    </section>
    <section class="hub-section" aria-labelledby="facet-celebs-title">
      <h2 id="facet-celebs-title">Celebrities in {esc(label)}</h2>
      {facet_celebs(site, looks, prefix="../")}
    </section>
    <section class="hub-section" aria-labelledby="facet-brands-title">
      <h2 id="facet-brands-title">Brands in {esc(label)}</h2>
      {hub_brand_directory(site, brands, limit=18, prefix="../")}
      <p class="hub-more"><a href="../brands/">All brands in the archive →</a></p>
    </section>
    <section class="hub-section" aria-labelledby="facet-near-title">
      <h2 id="facet-near-title">Explore nearby</h2>
      <p class="hub-section-note">Other moods, seasons and skin concerns that overlap with {esc(label)}.</p>
      <p class="facet-row-label">Other moods</p>
      {facet_chip_links(_related_mood_links(facets, key, prefix=""))}
      <p class="facet-row-label">Season</p>
      {facet_chip_links(_related_season_links(facets, None, prefix=""))}
      <p class="facet-row-label">Goes with</p>
      {facet_chip_links(_facet_pair_links(facets, key))}
      <p class="facet-row-label">Skin concerns</p>
      {facet_chip_links(_related_concern_links(facets, prefix="../beauty/concern/"))}
    </section>
{faq_section(faq)}
    <p class="hub-more"><a href="./">← All style edits</a> · <a href="../#looks">Open the interactive archive</a> · <a href="../products/">All products A–Z</a></p>'''
    blocks = [
        hub_collection_jsonld(title_tag, desc, canonical, [(l["title"], f"{SITE}/looks/{l['slug']}.html") for l in looks]),
        facet_itemlist_jsonld(f"{label} looks", [(l["title"], f"{SITE}/looks/{l['slug']}.html") for l in looks]),
        breadcrumb_jsonld([("SEOUL EDIT", f"{SITE}/"), ("Style edits", f"{SITE}/style/"), (label, canonical)]),
        faq_jsonld(faq),
    ]
    crumbs = f'<a href="../">SEOUL EDIT</a><span>/</span><a href="./">Style edits</a><span>/</span>{esc(label)}'
    return render_hub_page(
        site, title_tag=title_tag, desc=desc, canonical=canonical, abs_img=site.abs_image(looks[0]), abs_img_alt=looks[0]["alt"],
        blocks=blocks, crumbs=crumbs,
        eyebrow=f"Style edit · Mood · {n} look{'s' if n != 1 else ''}",
        h1=esc(f"{label} style"), lede=lede, body=body,
    )


def ordered_categories(categories):
    return [d["slug"] for d in ITEM_CATEGORY_DEFS if d["slug"] in categories]


def build_season_page(site: Site, facets: "FacetIndex", key: str, today: str) -> str:
    looks = facets.looks_for("season", key)
    label = FACET_LABELS["season"][key]
    blurb = FACET_BLURBS["season"][key]
    canonical = f"{SITE}/style/{key}.html"
    n = len(looks)
    ts = [totals(l) for l in looks]
    orig = sum(t["orig"] for t in ts)
    dupe = sum(t["dupe"] for t in ts)
    save = js_round((1 - dupe / orig) * 100) if orig else 0
    categories = facet_categories(looks)
    brands = facet_brands(looks)
    cat_names = [ITEM_LABELS[c] for c in ordered_categories(categories)]
    top_brands = _top_names({k: v["count"] for k, v in brands.items()}, 4)
    celeb_counts = {}
    for l in looks:
        if l.get("celebrity"):
            celeb_counts[l["celebrity"]] = celeb_counts.get(l["celebrity"], 0) + 1
    top_celebs = list(celeb_counts.keys())[:6]
    title_tag = f"{label} Looks — {n} K-Fashion & K-Beauty Picks, Original vs. Dupe | SEOUL EDIT"
    if len(title_tag) > 78:
        title_tag = f"{label} Looks — {n} Picks, Original vs. Dupe | SEOUL EDIT"
    desc = f"{blurb} {n} looks in the SEOUL EDIT archive, priced original vs. dupe — save up to {max((t['save'] for t in ts), default=0)}%."
    if len(desc) > 158:
        desc = truncate(desc, 156)
    lede = f"{esc(blurb)} {n} look{'s' if n != 1 else ''} for {label.lower()} across {join_and(esc(c) for c in cat_names[:3])}. Original pieces total <strong>{fmt_usd(orig)}</strong> against <strong>{fmt_usd(dupe)}</strong> in dupes — <strong>{save}%</strong> less."
    faq = [
        {"q": f"What should I wear in {label.lower()}?",
         "a": f"{blurb} The {n} looks below lean on {join_and(cat_names[:3]) if cat_names else 'layered pieces'} and labels such as {join_and(top_brands[:3]) if top_brands else 'the brands in the archive'}."},
        {"q": f"Who wears the {label.lower()} looks in the archive?",
         "a": (f"Celebrities in this edit include {join_and(top_celebs[:5])}." if top_celebs else "Idols, drama leads and beauty creators feature across this edit.")},
        {"q": f"How much do {label.lower()} looks cost with dupes?",
         "a": f"The original pieces total {fmt_usd(orig)} and the dupe picks {fmt_usd(dupe)} — a saving of {save}%. Prices are comparison estimates in USD checked {site.price_checked}."},
    ]
    body = f'''
    {facet_stats_html(looks)}
    <section class="hub-section" aria-labelledby="facet-looks-title">
      <h2 id="facet-looks-title">{esc(label)} looks</h2>
      <p class="hub-section-note">Open any look for the full piece-by-piece breakdown, the official film and the SHOP ORIGINAL / SHOP DUPE links.</p>
      {hub_look_cards(site, looks, prefix="../")}
    </section>
    <section class="hub-section" aria-labelledby="facet-cats-title">
      <h2 id="facet-cats-title">Shop {esc(label)} by item</h2>
      {hub_category_links(categories, prefix="../")}
    </section>
    <section class="hub-section" aria-labelledby="facet-celebs-title">
      <h2 id="facet-celebs-title">Celebrities in {esc(label)}</h2>
      {facet_celebs(site, looks, prefix="../")}
    </section>
    <section class="hub-section" aria-labelledby="facet-brands-title">
      <h2 id="facet-brands-title">Brands in {esc(label)}</h2>
      {hub_brand_directory(site, brands, limit=18, prefix="../")}
      <p class="hub-more"><a href="../brands/">All brands in the archive →</a></p>
    </section>
    <section class="hub-section" aria-labelledby="facet-near-title">
      <h2 id="facet-near-title">Explore nearby</h2>
      <p class="facet-row-label">Other seasons</p>
      {facet_chip_links(_related_season_links(facets, key, prefix=""))}
      <p class="facet-row-label">Moods</p>
      {facet_chip_links(_related_mood_links(facets, None, prefix=""))}
      <p class="facet-row-label">Skin concerns</p>
      {facet_chip_links(_related_concern_links(facets, prefix="../beauty/concern/"))}
    </section>
{faq_section(faq)}
    <p class="hub-more"><a href="./">← All style edits</a> · <a href="../#looks">Open the interactive archive</a> · <a href="../products/">All products A–Z</a></p>'''
    blocks = [
        hub_collection_jsonld(title_tag, desc, canonical, [(l["title"], f"{SITE}/looks/{l['slug']}.html") for l in looks]),
        facet_itemlist_jsonld(f"{label} looks", [(l["title"], f"{SITE}/looks/{l['slug']}.html") for l in looks]),
        breadcrumb_jsonld([("SEOUL EDIT", f"{SITE}/"), ("Style edits", f"{SITE}/style/"), (label, canonical)]),
        faq_jsonld(faq),
    ]
    crumbs = f'<a href="../">SEOUL EDIT</a><span>/</span><a href="./">Style edits</a><span>/</span>{esc(label)}'
    return render_hub_page(
        site, title_tag=title_tag, desc=desc, canonical=canonical, abs_img=site.abs_image(looks[0]), abs_img_alt=looks[0]["alt"],
        blocks=blocks, crumbs=crumbs,
        eyebrow=f"Style edit · Season · {n} look{'s' if n != 1 else ''}",
        h1=esc(f"{label} looks"), lede=lede, body=body,
    )


def build_concern_page(site: Site, facets: "FacetIndex", key: str, today: str) -> str:
    looks = facets.looks_for("concern", key)
    label = FACET_LABELS["concern"][key]
    blurb = FACET_BLURBS["concern"][key]
    canonical = f"{SITE}/beauty/concern/{key}.html"
    n = len(looks)
    ts = [totals(l) for l in looks]
    orig = sum(t["orig"] for t in ts)
    dupe = sum(t["dupe"] for t in ts)
    save = js_round((1 - dupe / orig) * 100) if orig else 0
    categories = facet_categories(looks)
    brands = facet_brands(looks)
    cat_names = [ITEM_LABELS[c] for c in ordered_categories(categories)]
    top_brands = _top_names({k: v["count"] for k, v in brands.items()}, 4)
    celeb_counts = {}
    for l in looks:
        if l.get("celebrity"):
            celeb_counts[l["celebrity"]] = celeb_counts.get(l["celebrity"], 0) + 1
    top_celebs = list(celeb_counts.keys())[:6]
    title_tag = f"{label} — K-Beauty Routine Picks & Dupes ({n} looks) | SEOUL EDIT"
    desc = f"{blurb} {n} K-beauty looks in the SEOUL EDIT archive, original vs. dupe — save up to {max((t['save'] for t in ts), default=0)}%."
    if len(desc) > 158:
        desc = truncate(desc, 156)
    lede = f"{esc(blurb)} {n} K-beauty look{'s' if n != 1 else ''} built around {join_and(esc(c) for c in cat_names[:3])}. Original total <strong>{fmt_usd(orig)}</strong> vs. dupe total <strong>{fmt_usd(dupe)}</strong> — <strong>{save}%</strong> less."
    faq = [
        {"q": f"What K-beauty products help with {label.lower()}?",
         "a": f"{blurb} The {n} looks below cover it with {join_and(cat_names[:3]) if cat_names else 'serums, creams and masks'} from brands such as {join_and(top_brands[:3]) if top_brands else 'the archive'}."},
        {"q": f"Which celebrity looks cover {label.lower()}?",
         "a": (f"Looks in this edit include {join_and(top_celebs[:5])}." if top_celebs else "This edit collects idol, creator and Olive Young looks from the archive.")},
        {"q": f"How much does a {label.lower()} routine cost?",
         "a": f"Across these looks the original products total {fmt_usd(orig)} and the dupe picks {fmt_usd(dupe)} — a saving of {save}%. Prices are comparison estimates in USD checked {site.price_checked}."},
    ]
    body = f'''
    {facet_stats_html(looks)}
    <section class="hub-section" aria-labelledby="facet-looks-title">
      <h2 id="facet-looks-title">{esc(label)} looks</h2>
      <p class="hub-section-note">Open any look for the full product-by-product breakdown, the official film and the SHOP ORIGINAL / SHOP DUPE links.</p>
      {hub_look_cards(site, looks, prefix="../../")}
    </section>
    <section class="hub-section" aria-labelledby="facet-cats-title">
      <h2 id="facet-cats-title">Shop by product type</h2>
      {hub_category_links(categories, prefix="../../")}
    </section>
    <section class="hub-section" aria-labelledby="facet-brands-title">
      <h2 id="facet-brands-title">K-beauty brands for {esc(label.lower())}</h2>
      {hub_brand_directory(site, brands, limit=18, prefix="../../")}
      <p class="hub-more"><a href="../../brands/">All brands in the archive →</a></p>
    </section>
    <section class="hub-section" aria-labelledby="facet-near-title">
      <h2 id="facet-near-title">Other skin concerns</h2>
      {facet_chip_links(_related_concern_links(facets, prefix="", current=key))}
      <p class="facet-row-label">Style edits</p>
      {facet_chip_links([(FACET_LABELS["mood"][m], f"../../style/{m}.html", len(facets.looks_for("mood", m))) for m in facets.mood_keys])}
    </section>
{faq_section(faq)}
    <p class="hub-more"><a href="./">← All skin concerns</a> · <a href="../../#looks">Open the interactive archive</a> · <a href="../../products/">All products A–Z</a> · <a href="../../guides/korean-glass-skin-routine-under-50.html">The $50 glass skin guide</a></p>'''
    blocks = [
        hub_collection_jsonld(title_tag, desc, canonical, [(l["title"], f"{SITE}/looks/{l['slug']}.html") for l in looks]),
        facet_itemlist_jsonld(f"{label} looks", [(l["title"], f"{SITE}/looks/{l['slug']}.html") for l in looks]),
        breadcrumb_jsonld([("SEOUL EDIT", f"{SITE}/"), ("Skin concerns", f"{SITE}/beauty/concern/"), (label, canonical)]),
        faq_jsonld(faq),
    ]
    crumbs = f'<a href="../../">SEOUL EDIT</a><span>/</span><a href="./">Skin concerns</a><span>/</span>{esc(label)}'
    return render_hub_page(
        site, title_tag=title_tag, desc=desc, canonical=canonical, abs_img=site.abs_image(looks[0]), abs_img_alt=looks[0]["alt"],
        blocks=blocks, crumbs=crumbs, prefix="../../",
        eyebrow=f"Beauty concern · {n} look{'s' if n != 1 else ''}",
        h1=esc(f"{label} K-beauty"), lede=lede, body=body,
    )


def build_celeb_mood_page(site: Site, facets: "FacetIndex", entry, today: str) -> str:
    looks = entry["looks"]
    name = entry["celebrity"]
    mood = entry["mood"]
    label = FACET_LABELS["mood"][mood]
    blurb = FACET_BLURBS["mood"][mood]
    canonical = f"{SITE}/{entry['url']}"
    n = len(looks)
    ts = [totals(l) for l in looks]
    orig = sum(t["orig"] for t in ts)
    dupe = sum(t["dupe"] for t in ts)
    save = js_round((1 - dupe / orig) * 100) if orig else 0
    categories = facet_categories(looks)
    brands = facet_brands(looks)
    cat_names = [ITEM_LABELS[c] for c in ordered_categories(categories)]
    top_brands = _top_names({k: v["count"] for k, v in brands.items()}, 4)
    title_tag = f"{name} {label} Looks & Outfits ({n}) — Original vs. Dupe | SEOUL EDIT"
    if len(title_tag) > 80:
        title_tag = f"{name} {label} Looks ({n}) | SEOUL EDIT"
    desc = f"{name} in the {label.lower()} mood: {n} looks in the SEOUL EDIT archive, priced original vs. dupe — save up to {max((t['save'] for t in ts), default=0)}%."
    if len(desc) > 158:
        desc = truncate(desc, 156)
    lede = f"{esc(name)} in the <strong>{esc(label.lower())}</strong> mood — {n} look{'s' if n != 1 else ''} from the SEOUL EDIT archive. {esc(blurb)} Original total <strong>{fmt_usd(orig)}</strong>, dupe total <strong>{fmt_usd(dupe)}</strong> ({save}% less)."
    faq = [
        {"q": f"What does {name} wear in the {label.lower()} looks?",
         "a": f"{name} has {n} looks in the {label.lower()} mood in this archive, including {join_and(esc(l['title']) for l in looks[:3])}. Each look is split into the original piece and a cheaper dupe."},
        {"q": f"Which pieces and brands make up {name}’s {label.lower()} looks?",
         "a": f"The looks lean on {join_and(cat_names[:3]) if cat_names else 'tailored pieces'} from {join_and(top_brands[:3]) if top_brands else 'the brands in the archive'}."},
        {"q": f"How much does {name}’s {label.lower()} look cost to copy?",
         "a": f"The original pieces total {fmt_usd(orig)} and the dupe picks {fmt_usd(dupe)} — a saving of {save}%. Prices are comparison estimates in USD checked {site.price_checked}."},
    ]
    other_moods = [
        (FACET_LABELS["mood"][e["mood"]], f"{e['mood']}.html", e["count"])
        for e in facets.celeb_mood if e["celebrity"] == name and e["mood"] != mood
    ]
    other_celebs = [
        (e["celebrity"], f"../{e['celeb_slug']}/{e['mood']}.html", e["count"])
        for e in facets.celeb_mood if e["mood"] == mood and e["celebrity"] != name
    ]
    body = f'''
    {facet_stats_html(looks)}
    <section class="hub-section" aria-labelledby="facet-looks-title">
      <h2 id="facet-looks-title">{esc(name)} {esc(label)} looks</h2>
      <p class="hub-section-note">Open any look for the full piece-by-piece breakdown, the official film and the SHOP ORIGINAL / SHOP DUPE links.</p>
      {hub_look_cards(site, looks, prefix="../../")}
    </section>
    <section class="hub-section" aria-labelledby="facet-cats-title">
      <h2 id="facet-cats-title">Shop the look by item</h2>
      {hub_category_links(categories, prefix="../../")}
    </section>
    <section class="hub-section" aria-labelledby="facet-brands-title">
      <h2 id="facet-brands-title">Brands in these looks</h2>
      {hub_brand_directory(site, brands, limit=18, prefix="../../")}
    </section>
    <section class="hub-section" aria-labelledby="facet-near-title">
      <h2 id="facet-near-title">Explore nearby</h2>
      {f'<p class="facet-row-label">{esc(name)} in other moods</p>' + facet_chip_links(other_moods) if other_moods else ''}
      {f'<p class="facet-row-label">More {esc(label)} looks</p>' + facet_chip_links(other_celebs) if other_celebs else ''}
      <p class="facet-row-label">Mood</p>
      {facet_chip_links([(label, f"../../style/{mood}.html", len(facets.looks_for("mood", mood)))])}
    </section>
{faq_section(faq)}
    <p class="hub-more"><a href="../{entry['celeb_slug']}.html">← All {esc(name)} looks</a> · <a href="../../style/{mood}.html">All {esc(label)} looks</a> · <a href="../../#looks">Open the interactive archive</a></p>'''
    blocks = [
        hub_collection_jsonld(title_tag, desc, canonical, [(l["title"], f"{SITE}/looks/{l['slug']}.html") for l in looks]),
        facet_itemlist_jsonld(f"{name} {label} looks", [(l["title"], f"{SITE}/looks/{l['slug']}.html") for l in looks]),
        breadcrumb_jsonld([("SEOUL EDIT", f"{SITE}/"), ("Celebrities", f"{SITE}/celebs/"),
                           (name, f"{SITE}/celebs/{entry['celeb_slug']}.html"), (label, canonical)]),
        faq_jsonld(faq),
    ]
    crumbs = f'<a href="../../">SEOUL EDIT</a><span>/</span><a href="../">{esc(name)}</a><span>/</span>{esc(label)}'
    return render_hub_page(
        site, title_tag=title_tag, desc=desc, canonical=canonical, abs_img=site.abs_image(looks[0]), abs_img_alt=looks[0]["alt"],
        blocks=blocks, crumbs=crumbs, prefix="../../",
        eyebrow=f"Celebrity edit · {name} · {label} · {n} look{'s' if n != 1 else ''}",
        h1=esc(f"{name} in {label}"), lede=lede, body=body,
    )


def build_style_index_page(site: Site, facets: "FacetIndex", today: str) -> str:
    canonical = f"{SITE}/style/"
    title_tag = "Style Edits — K-Fashion Moods & Seasons, Original vs. Dupe | SEOUL EDIT"
    n_mood = len(facets.mood_keys)
    n_season = len(facets.season_keys)
    desc = (f"Browse SEOUL EDIT by mood and season — {n_mood} style moods and {n_season} seasons of K-fashion and "
            f"K-beauty looks, each priced as the original and the cheaper dupe.")
    cards = []
    for m in facets.mood_keys:
        looks = facets.looks_for("mood", m)
        cards.append(f'''      <a class="guide-card" href="./{m}.html">
        <span class="guide-num">Mood · {len(looks)} looks</span>
        <h3>{esc(FACET_LABELS["mood"][m])}</h3>
        <p>{esc(FACET_BLURBS["mood"][m])}</p>
        <span class="guide-meta">{len(looks)} look{"s" if len(looks) != 1 else ""} · original vs. dupe</span>
      </a>''')
    for s in facets.season_keys:
        looks = facets.looks_for("season", s)
        cards.append(f'''      <a class="guide-card" href="./{s}.html">
        <span class="guide-num">Season · {len(looks)} looks</span>
        <h3>{esc(FACET_LABELS["season"][s])}</h3>
        <p>{esc(FACET_BLURBS["season"][s])}</p>
        <span class="guide-meta">{len(looks)} look{"s" if len(looks) != 1 else ""} · original vs. dupe</span>
      </a>''')
    grid = '<div class="guide-grid">\n' + "\n".join(cards) + "\n    </div>"
    body = f'''
    {grid}
    <section class="hub-section" aria-labelledby="style-index-near">
      <h2 id="style-index-near">Explore nearby</h2>
      <p class="facet-row-label">Skin concerns</p>
      {facet_chip_links([(FACET_LABELS["concern"][c], f"../beauty/concern/{c}.html", len(facets.looks_for("concern", c))) for c in facets.concern_keys])}
      <p class="facet-row-label">Celebrity × mood</p>
      {facet_chip_links([(f"{e['celebrity']} · {FACET_LABELS['mood'][e['mood']]}", f"../{e['url']}", e["count"]) for e in facets.celeb_mood])}
    </section>
    <p class="hub-more"><a href="../#looks">Open the interactive archive</a> · <a href="../beauty/concern/">Skin concerns</a> · <a href="../products/">All products A–Z</a> · <a href="../items/">Shop by item</a></p>'''
    items = [(FACET_LABELS["mood"][m], f"{SITE}/style/{m}.html") for m in facets.mood_keys]
    items += [(FACET_LABELS["season"][s], f"{SITE}/style/{s}.html") for s in facets.season_keys]
    blocks = [
        hub_collection_jsonld(title_tag, desc, canonical, items),
        breadcrumb_jsonld([("SEOUL EDIT", f"{SITE}/"), ("Style edits", canonical)]),
    ]
    crumbs = '<a href="../">SEOUL EDIT</a><span>/</span>Style edits'
    return render_hub_page(
        site, title_tag=title_tag, desc=desc, canonical=canonical, abs_img=site.abs_image(site.looks[0]), abs_img_alt=site.looks[0]["alt"],
        blocks=blocks, crumbs=crumbs, eyebrow=f"Directory · {n_mood} moods · {n_season} seasons",
        h1="Style edits", lede=("Pick a mood or a season — every look in it is split into the original piece and the "
                               "cheaper dupe that photographs the same."), body=body,
    )


def build_concern_index_page(site: Site, facets: "FacetIndex", today: str) -> str:
    canonical = f"{SITE}/beauty/concern/"
    title_tag = "Skin Concerns — K-Beauty Routines for Dryness, Redness & Glow | SEOUL EDIT"
    n = len(facets.concern_keys)
    desc = (f"K-beauty by skin concern — {n} concerns, each linked to the looks, products, brands and cheap dupes "
            f"that target it.")
    cards = []
    for i, c in enumerate(facets.concern_keys, 1):
        looks = facets.looks_for("concern", c)
        cards.append(f'''      <a class="guide-card" href="./{c}.html">
        <span class="guide-num">{i:02d} · {len(looks)} looks</span>
        <h3>{esc(FACET_LABELS["concern"][c])}</h3>
        <p>{esc(FACET_BLURBS["concern"][c])}</p>
        <span class="guide-meta">{len(looks)} look{"s" if len(looks) != 1 else ""} · original vs. dupe</span>
      </a>''')
    grid = '<div class="guide-grid">\n' + "\n".join(cards) + "\n    </div>"
    body = f'''
    {grid}
    <p class="hub-more"><a href="../../#looks">Open the interactive archive</a> · <a href="../../style/">Style edits</a> · <a href="../../items/">Shop by item</a> · <a href="../../products/">All products A–Z</a> · <a href="../../guides/korean-glass-skin-routine-under-50.html">The $50 glass skin guide</a></p>'''
    items = [(FACET_LABELS["concern"][c], f"{SITE}/beauty/concern/{c}.html") for c in facets.concern_keys]
    blocks = [
        hub_collection_jsonld(title_tag, desc, canonical, items),
        breadcrumb_jsonld([("SEOUL EDIT", f"{SITE}/"), ("Skin concerns", canonical)]),
    ]
    crumbs = '<a href="../../">SEOUL EDIT</a><span>/</span>Skin concerns'
    return render_hub_page(
        site, title_tag=title_tag, desc=desc, canonical=canonical, abs_img=site.abs_image(site.looks[0]), abs_img_alt=site.looks[0]["alt"],
        blocks=blocks, crumbs=crumbs, prefix="../../", eyebrow=f"Directory · {n} skin concerns",
        h1="K-beauty by skin concern", lede=("Start from what your skin is doing — dryness, redness, dark spots, "
                                              "firmness — and see the K-beauty looks and dupes that target it."),
        body=body,
    )


def build_facet_pages(site: Site, facets: "FacetIndex", today: str) -> dict:
    """All P1② facet hub pages as {relative path: html}.

    style/{mood,season}.html · beauty/concern/{concern}.html ·
    celebs/{celeb}/{mood}.html · style/index.html · beauty/concern/index.html
    Only combinations above FacetIndex.THRESHOLD (2 looks) are generated.
    """
    pages = {}
    for m in facets.mood_keys:
        pages[f"style/{m}.html"] = build_mood_page(site, facets, m, today)
    for s in facets.season_keys:
        pages[f"style/{s}.html"] = build_season_page(site, facets, s, today)
    pages["style/index.html"] = build_style_index_page(site, facets, today)
    for c in facets.concern_keys:
        pages[f"beauty/concern/{c}.html"] = build_concern_page(site, facets, c, today)
    pages["beauty/concern/index.html"] = build_concern_index_page(site, facets, today)
    for e in facets.celeb_mood:
        pages[e["url"]] = build_celeb_mood_page(site, facets, e, today)
    return pages


# --------------------------------------------------------------------------
# P1③ Search page: /search.html (noindex, follow) + assets/search.js
# --------------------------------------------------------------------------

def build_search_page(site: Site, today: str) -> str:
    title_tag = "Search — SEOUL EDIT"
    desc = "Search the SEOUL EDIT archive for celebrity looks, K-dramas, brands, styles and K-beauty or K-fashion products."
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, follow">
<title>{esc(title_tag)}</title>
<meta name="description" content="{attr(desc)}">
<meta name="theme-color" content="#faf7f2">
{ga_head("", site.asset_v)}
<meta property="og:type" content="website">
<meta property="og:site_name" content="SEOUL EDIT">
<meta property="og:title" content="{attr(title_tag)}">
<meta property="og:description" content="{attr(desc)}">
<meta property="og:url" content="{SITE}/search.html">
<meta property="og:image" content="{SITE}/assets/img/og-seoul-edit-20261219.jpg">
<meta property="og:image:alt" content="SEOUL EDIT editorial card: Wonyoung for Amuse, Jennie for Chanel and Karina for Chanel beside the masthead SEOUL EDIT — K-Beauty Dupes &amp; Korean Celebrity Style">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{attr(title_tag)}">
<meta name="twitter:description" content="{attr(desc)}">
<meta name="twitter:image" content="{SITE}/assets/img/og-seoul-edit-20261219.jpg">
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="assets/fonts.css?v={site.asset_v}">
<link rel="stylesheet" href="assets/style.css?v={site.asset_v}">
</head>
<body>
{header_html("./")}

<main class="page-main search-main" id="main">
  <div class="wrap">
    <p class="crumbs"><a href="./">SEOUL EDIT</a><span>/</span>Search</p>
    <p class="eyebrow">Search the archive</p>
    <h1 id="search-title">Search</h1>
    <p class="guide-lede">Find a celebrity, a drama, a brand, a style, a skin concern or a product — the whole SEOUL EDIT archive, priced original vs. dupe.</p>
    <form class="search-page-form" action="search.html" method="get" role="search">
      <label class="sr-only" for="search-page-input">Search the SEOUL EDIT archive</label>
      <input id="search-page-input" name="q" type="search" placeholder="Search a look, celebrity, brand, show or product…" autocomplete="off">
      <button class="btn btn-primary" type="submit">Search</button>
    </form>
    <div class="search-popular" id="search-popular" aria-label="Popular searches"></div>
    <p class="search-status" id="search-status" aria-live="polite"></p>
    <div id="search-results" class="search-results"></div>
    <noscript>
      <div class="search-noscript">
        <p>Search needs JavaScript. Browse instead:</p>
        <ul>
          <li><a href="looks/wonyoung-innisfree-glow.html">Wonyoung's Innisfree Tone-Up Glow</a> — a look page</li>
          <li><a href="celebs/">All celebrities</a></li>
          <li><a href="shows/">Shows &amp; scenes</a></li>
          <li><a href="brands/">Brands</a></li>
          <li><a href="items/">Shop by item</a></li>
          <li><a href="products/">All products A–Z</a></li>
          <li><a href="style/">Style edits</a></li>
          <li><a href="beauty/concern/">Skin concerns</a></li>
        </ul>
      </div>
    </noscript>
    <p class="hub-more"><a href="./#looks">← Back to the lookbook</a> · <a href="products/">All products A–Z</a> · <a href="style/">Style edits</a></p>
  </div>
</main>

{footer_html("./")}
<script src="assets/app.js?v={site.asset_v}" defer></script>
<script src="assets/facets.js?v={site.asset_v}" defer></script>
<script src="assets/search.js?v={site.asset_v}" defer></script>
</body>
</html>
'''


# --------------------------------------------------------------------------
# assets/facets.js — generated data for the home cross-explore block + search
# --------------------------------------------------------------------------

def build_facets_js(site: Site, facets: "FacetIndex", today: str) -> str:
    groups = []

    def items_for(keys, group, url_fn, label_fn):
        return [{"key": k, "label": label_fn(k), "url": url_fn(k),
                 "count": len(facets.looks_for(group, k))} for k in keys]

    groups.append({
        "key": "mood", "label": "Mood",
        "items": items_for(facets.mood_keys, "mood", facets.url_for_mood, lambda k: FACET_LABELS["mood"][k]),
    })
    groups.append({
        "key": "season", "label": "Season",
        "items": items_for(facets.season_keys, "season", facets.url_for_mood, lambda k: FACET_LABELS["season"][k]),
    })
    groups.append({
        "key": "concern", "label": "Skin concern",
        "items": items_for(facets.concern_keys, "concern", facets.url_for_concern, lambda k: FACET_LABELS["concern"][k]),
    })
    groups.append({
        "key": "celeb-mood", "label": "Celebrity × mood",
        "items": [{"key": e["key"], "label": f"{e['celebrity']} · {FACET_LABELS['mood'][e['mood']]}",
                   "url": e["url"], "count": e["count"]} for e in facets.celeb_mood],
    })
    pairs = [{"a": p["a"], "b": p["b"], "count": p["count"],
              "label": f"{FACET_LABELS['mood'][p['a']]} × {FACET_LABELS['mood'][p['b']]}",
              "url": facets.url_for_mood(p["a"])} for p in facets.pairs[:8]]
    payload = {"generated": today, "groups": groups, "pairs": pairs,
               "labels": {"mood": FACET_LABELS["mood"], "season": FACET_LABELS["season"],
                          "concern": FACET_LABELS["concern"]}}
    return ("/* generated by scripts/build_seo.py — do not edit by hand */\n"
            "window.SEOUL_EDIT_FACETS = " + json.dumps(payload, ensure_ascii=False, indent=2) + ";\n")


# --------------------------------------------------------------------------
# sitemap.xml & index noscript
# --------------------------------------------------------------------------

GUIDE_SLUGS = [
    ("korean-glass-skin-routine-under-50.html", "0.9"),
    ("warm-vs-cool-undertone-korean-lip-tints.html", "0.9"),
    ("where-to-buy-k-beauty.html", "0.9"),
    ("high-end-vs-k-beauty-dupes.html", "0.8"),
    (f"{REPORT_SLUG}.html", "0.8"),
]
LEGAL_SLUGS = [
    ("affiliate-disclosure.html", "0.4"),
    ("privacy.html", "0.3"),
    ("contact.html", "0.3"),
    ("copyright/", "0.3"),
]


def build_sitemap(site: Site, hub: HubIndex, today: str, products: "ProductIndex" = None, facets: "FacetIndex" = None) -> str:
    entries = []

    def add(loc, changefreq, priority):
        entries.append(
            "  <url>\n"
            f"    <loc>{loc}</loc>\n"
            f"    <lastmod>{today}</lastmod>\n"
            f"    <changefreq>{changefreq}</changefreq>\n"
            f"    <priority>{priority}</priority>\n"
            "  </url>"
        )

    add(f"{SITE}/", "weekly", "1.0")
    add(f"{SITE}/personal-color.html", "monthly", "0.9")
    add(f"{SITE}/guides/", "monthly", "0.8")
    for slug, pr in GUIDE_SLUGS:
        add(f"{SITE}/guides/{slug}", "monthly", pr)
    for slug, pr in LEGAL_SLUGS:
        add(f"{SITE}/{slug}", "yearly", pr)
    for look in site.looks:
        add(f"{SITE}/looks/{look['slug']}.html", "monthly", "0.8")
    add(f"{SITE}/celebs/", "weekly", "0.7")
    for e in hub.celeb_entries:
        if is_thin_hub(len(e["looks"])):
            continue
        add(f"{SITE}/celebs/{e['slug']}.html", "monthly", "0.7")
    add(f"{SITE}/shows/", "weekly", "0.7")
    for e in hub.show_entries:
        if is_thin_hub(len(e["looks"])):
            continue
        add(f"{SITE}/shows/{e['slug']}.html", "monthly", "0.7")
    add(f"{SITE}/brands/", "weekly", "0.7")
    for e in hub.brand_entries:
        if is_thin_hub(len(e["looks"])):
            continue
        add(f"{SITE}/brands/{e['slug']}.html", "monthly", "0.6")
    add(f"{SITE}/items/", "weekly", "0.7")
    for e in hub.item_entries:
        add(f"{SITE}/items/{e['slug']}.html", "monthly", "0.7")

    # P1① products: one page per original/dupe + the A–Z index
    if products is not None:
        add(f"{SITE}/products/", "weekly", "0.7")
        for p in products.products:
            add(f"{SITE}/products/{p['slug']}.html", "monthly", "0.6")

    # P1② facet hubs: style moods/seasons, skin concerns, celebrity × mood
    if facets is not None:
        add(f"{SITE}/style/", "weekly", "0.7")
        for m in facets.mood_keys:
            add(f"{SITE}/style/{m}.html", "weekly", "0.7")
        for s in facets.season_keys:
            add(f"{SITE}/style/{s}.html", "monthly", "0.7")
        add(f"{SITE}/beauty/concern/", "weekly", "0.6")
        for c in facets.concern_keys:
            add(f"{SITE}/beauty/concern/{c}.html", "monthly", "0.7")
        for e in facets.celeb_mood:
            add(f"{SITE}/{e['url']}", "monthly", "0.6")

    # search.html is deliberately noindex + absent from the sitemap
    return ('<?xml version="1.0" encoding="UTF-8"?>\n'
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
            + "\n".join(entries) + "\n</urlset>\n")


def _write_pages(dir_path: Path, pages: dict):
    """Write/refresh a page dict and remove stale .html files in that folder."""
    dir_path.mkdir(parents=True, exist_ok=True)
    for name, content in pages.items():
        p = dir_path / name
        if not p.exists() or p.read_text(encoding="utf-8") != content:
            p.write_text(content, encoding="utf-8")
    valid = set(pages)
    removed = []
    for stale in dir_path.glob("*.html"):
        if stale.name not in valid:
            stale.unlink()
            removed.append(stale.name)
    return removed


CANONICAL_RE = re.compile(r'<link rel="canonical" href="([^"]+)"')
NOINDEX_RE = re.compile(r'<meta\s+name="robots"\s+content="[^"]*noindex', re.I)
# Root files that are exempt from the self-canonical check: the GitHub Pages
# 404 page (noindex), the Search page (noindex, follow — search results are not
# indexable), the Google Search Console HTML verification file, and the legacy
# /copyright.html redirect stub that points crawlers to /copyright/.
NO_CANONICAL_FILES = {"404.html", "84c19c8cc1fe5c46d777db0081ccabe9.html", "search.html", "copyright.html"}


def expected_canonical(root: Path, page: Path) -> str:
    rel = page.relative_to(root).as_posix()
    if rel == "index.html":
        return f"{SITE}/"
    if rel.endswith("/index.html"):
        return f"{SITE}/{rel[:-len('index.html')]}"
    return f"{SITE}/{rel}"


def audit_canonicals(root: Path) -> list:
    """Every live page must have exactly one self-referencing canonical.

    Duplicate URLs without a user-selected canonical (Search Console 2026-12-21:
    the legacy /test/harutest-cream-bun from the pre-relaunch site) come from
    pages that were crawled without a canonical. This keeps the static site from
    shipping another one; the legacy URL itself now hits 404.html (noindex).
    """
    problems: list = []
    seen: dict = {}
    noindex_rels: set = set()
    for page in sorted(root.rglob("*.html")):
        rel = page.relative_to(root).as_posix()
        if rel.startswith(".git/") or rel in NO_CANONICAL_FILES:
            continue
        html_text = page.read_text(encoding="utf-8")
        if NOINDEX_RE.search(html_text):
            noindex_rels.add(rel)
        found = CANONICAL_RE.findall(html_text)
        expected = expected_canonical(root, page)
        if len(found) != 1:
            problems.append(f"{rel}: {len(found)} canonical tags (expected 1)")
            continue
        if found[0] != expected:
            problems.append(f"{rel}: canonical {found[0]} != {expected}")
        if found[0] in seen:
            problems.append(f"{rel}: canonical {found[0]} also used by {seen[found[0]]}")
        seen[found[0]] = rel
    sitemap = root / "sitemap.xml"
    if sitemap.exists():
        locs = set(re.findall(r"<loc>([^<]+)</loc>", sitemap.read_text(encoding="utf-8")))
        for url, rel in seen.items():
            if rel == "404.html" or rel in noindex_rels:
                continue
            if url not in locs:
                problems.append(f"{rel}: canonical {url} missing from sitemap.xml")
    return problems


HOME_HUB_TOP_N = 24


def update_index_hub_links(index_path: Path, hub: HubIndex, facets: "FacetIndex" = None):
    """Refresh the crawlable static <a href> directory blocks in index.html.

    Long directories (brands, celebrities, shows) are trimmed on the home page
    to a leaderboard of the top 24 plus a clear "All N … →" button that opens
    the full alphabetical hub — the long brand wall is gone. Every link is
    still a static crawlable <a>; the complete lists live on /brands/, /celebs/
    and /shows/. Short blocks (items, facets) stay as they were.
    """
    original = index_path.read_text(encoding="utf-8")
    text = original
    updated, missing = [], []

    def block_replace(marker, lead, anchors):
        nonlocal text
        pattern = re.compile(
            r"(<!-- SEO:HUB:%s:START -->).*?(<!-- SEO:HUB:%s:END -->)" % (marker, marker), re.S)
        if not pattern.search(text):
            missing.append(marker)
            return
        block = ('      <p class="hub-index-lead">' + lead + '</p>\n'
                 '      <div class="hub-index-links">\n        '
                 + '\n        '.join(anchors) + '\n      </div>\n      ')
        new_text = pattern.sub(lambda m: m.group(1) + "\n" + block + m.group(2), text, count=1)
        if new_text != text:
            text = new_text
            updated.append(marker)

    def top_block(marker, href, label, measure, total, anchors, all_label):
        """Top-N leaderboard + "All N … →" button for a long directory block."""
        nonlocal text
        pattern = re.compile(
            r"(<!-- SEO:HUB:%s:START -->).*?(<!-- SEO:HUB:%s:END -->)" % (marker, marker), re.S)
        if not pattern.search(text):
            missing.append(marker)
            return
        block = (
            f'      <p class="hub-index-lead">Top {len(anchors)} of {total} {label} — by {measure}</p>\n'
            '      <div class="hub-index-links hub-index-links-top">\n        '
            + '\n        '.join(anchors) + '\n      </div>\n'
            '      <p class="hub-index-all"><a class="hub-all-btn" href="' + href + '" '
            'aria-label="' + all_label.replace(' →', '') + '">' + all_label + '</a></p>\n      '
        )
        new_text = pattern.sub(lambda m: m.group(1) + "\n" + block + m.group(2), text, count=1)
        if new_text != text:
            text = new_text
            updated.append(marker)

    shows_top = sorted(hub.show_entries, key=lambda e: (-len(e["looks"]), e["name"].lower()))
    top_block(
        "SHOWS", "shows/", "shows &amp; scenes", "looks", len(hub.show_entries),
        [f'<a href="shows/{e["slug"]}.html">{esc(e["name"])} <span>{len(e["looks"])}</span></a>'
         for e in shows_top[:HOME_HUB_TOP_N]],
        f'All {len(hub.show_entries)} shows &amp; scenes →',
    )
    top_block(
        "CELEBS", "celebs/", "celebrities", "looks", len(hub.celeb_entries),
        [f'<a href="celebs/{e["slug"]}.html">{esc(e["name"])} <span>{len(e["looks"])}</span></a>'
         for e in hub.celeb_entries[:HOME_HUB_TOP_N]],
        f'All {len(hub.celeb_entries)} celebrities →',
    )
    top_block(
        "BRANDS", "brands/", "brands", "pieces", len(hub.brand_entries),
        [f'<a href="brands/{e["slug"]}.html">{esc(e["name"])} <span>{e["count"]}</span></a>'
         for e in hub.brand_entries[:HOME_HUB_TOP_N]],
        f'All {len(hub.brand_entries)} brands →',
    )
    block_replace(
        "ITEMS",
        f'<a href="items/">All {len(hub.item_entries)} item categories →</a>',
        [f'<a href="items/{e["slug"]}.html">{esc(e["label"])} <span>{len(e["pairs"])}</span></a>'
         for e in hub.item_entries],
    )
    if facets is not None:
        facet_anchors = []
        for m in facets.mood_keys:
            facet_anchors.append(f'<a href="style/{m}.html">{esc(FACET_LABELS["mood"][m])} <span>{len(facets.looks_for("mood", m))}</span></a>')
        for s in facets.season_keys:
            facet_anchors.append(f'<a href="style/{s}.html">{esc(FACET_LABELS["season"][s])} <span>{len(facets.looks_for("season", s))}</span></a>')
        for c in facets.concern_keys:
            facet_anchors.append(f'<a href="beauty/concern/{c}.html">{esc(FACET_LABELS["concern"][c])} <span>{len(facets.looks_for("concern", c))}</span></a>')
        for e in facets.celeb_mood:
            facet_anchors.append(f'<a href="{e["url"]}">{esc(e["celebrity"])} · {esc(FACET_LABELS["mood"][e["mood"]])} <span>{e["count"]}</span></a>')
        block_replace(
            "FACETS",
            f'<a href="style/">All {len(facets.mood_keys) + len(facets.season_keys)} style edits →</a> · <a href="beauty/concern/">All {len(facets.concern_keys)} skin concerns →</a>'.replace('→', '&rarr;'),
            facet_anchors,
        )
    if text != original:
        index_path.write_text(text, encoding="utf-8")
    return updated, missing


COMPARE_MARK_START = "<!-- SEO:COMPARE:START -->"
COMPARE_MARK_END = "<!-- SEO:COMPARE:END -->"

HOME_LOOKS_COUNT = 16
HOME_LOOKS_MARK_START = "<!-- SEO:HOME:LOOKS:START -->"
HOME_LOOKS_MARK_END = "<!-- SEO:HOME:LOOKS:END -->"

# Default All view on the home page opens on the Beauty Edit section
# (EDIT_SECTIONS[0] in assets/app.js), in LOOKS array order. Printing its
# first HOME_LOOKS_COUNT cards keeps the pre-boot paint identical to the JS
# render (same section shell, same cards, same order) while giving crawlers
# and no-JS readers real <a href="looks/..."> cards inside #grid.
HOME_BEAUTY_SECTION = {
    "key": "beauty",
    "title": "Beauty Edit",
    "sub": "The Olive Young shelf and the campaign glow.",
}


def home_default_beauty_looks(site: "Site") -> list:
    """Looks EDIT_SECTIONS[0] (beauty) shows, in the same order as app.js."""
    return [l for l in site.looks if l.get("section") != "creator" and l.get("vertical") == "beauty"]


def home_static_card(site: "Site", look, eager: bool) -> str:
    """Static <a class="card"> mirroring cardMarkup() in assets/app.js."""
    t = totals(look)
    loading = 'loading="eager" fetchpriority="high"' if eager else 'loading="lazy"'
    label = (f'{look["title"]} — original {fmt_usd(t["orig"])} vs dupe {fmt_usd(t["dupe"])}, '
             f'save {t["save"]}% · open look page')
    return "\n".join([
        f'          <a class="card" href="looks/{attr(look["slug"])}.html" aria-label="{attr(label)}">',
        f'            <span class="card-media"><img src="{attr(site.image_url(look))}" alt="{attr(look["alt"])}" width="895" height="1120" {loading} decoding="async"></span>',
        '            <span class="card-body">',
        f'              <span class="card-row card-row-top"><span class="card-name">{esc(card_name(look))}</span><span class="card-from">from {fmt_usd(t["dupe"])}</span></span>',
        f'              <span class="card-row card-row-bottom"><span class="card-scene">{esc(look.get("show", ""))}</span><span class="card-save">Save {t["save"]}%</span></span>',
        f'              <span class="card-prices">Original <s>{fmt_usd(t["orig"])}</s> &rarr; dupe {fmt_usd(t["dupe"])}</span>',
        f'              <span class="sr-only">{esc(look["title"])} · Original {fmt_usd(t["orig"])} → dupe {fmt_usd(t["dupe"])} · {esc(look.get("credit", ""))}</span>',
        '            </span>',
        '          </a>',
    ])


def home_static_looks_block(site: "Site") -> str:
    sec = HOME_BEAUTY_SECTION
    picks = home_default_beauty_looks(site)[:HOME_LOOKS_COUNT]
    cards = "\n".join(home_static_card(site, look, i < 3) for i, look in enumerate(picks))
    return "\n".join([
        '        ' + HOME_LOOKS_MARK_START,
        f'        <section class="edit-section" data-edit="{sec["key"]}" aria-labelledby="edit-{sec["key"]}">',
        '          <header class="edit-head">',
        '            <div class="edit-head-text">',
        f'              <h2 class="edit-title" id="edit-{sec["key"]}">{esc(sec["title"])}</h2>',
        f'              <p class="edit-sub">{esc(sec["sub"])}</p>',
        '            </div>',
        '          </header>',
        '          <div class="edit-track">',
        cards,
        '          </div>',
        '        </section>',
        '        ' + HOME_LOOKS_MARK_END,
    ])


def update_index_home_looks(index_path: Path, site: "Site") -> int:
    """Print the home's first Beauty Edit cards inside #grid (crawlers / no-JS).

    app.js render() replaces #grid.innerHTML on boot with the full sectioned
    archive, so the static copy is swapped out (same shell + same cards -> no
    duplicate cards, minimal layout shift). Returns the card count, 0 when
    unchanged, -1 when the markers are missing.
    """
    text = index_path.read_text(encoding="utf-8")
    pattern = re.compile(
        r"[ \t]*<!-- SEO:HOME:LOOKS:START -->.*?<!-- SEO:HOME:LOOKS:END -->", re.S)
    if not pattern.search(text):
        print(f"[warn] home looks markers not found in {index_path.name}; static look cards skipped", file=sys.stderr)
        return -1
    block = home_static_looks_block(site)
    new_text = pattern.sub(lambda m: block, text, count=1)
    if new_text != text:
        index_path.write_text(new_text, encoding="utf-8")
        return min(HOME_LOOKS_COUNT, len(home_default_beauty_looks(site)))
    return 0


def comparison_static_rows(site: Site) -> str:
    """Print the home dupe ledger (COMPARISONS) as crawlable static <tr> rows.

    Mirrors comparisonMarkup() in assets/app.js. When JS boots, renderComparisons()
    replaces the tbody with the same rows (plus the #look modal anchors), so the
    static copy is what crawlers see and the interactive copy stays as before.
    """
    if not site.comparisons:
        return ""
    index_by_slug = {l["slug"]: i for i, l in enumerate(site.looks, 1)}
    rows = []
    for row in site.comparisons:
        hi = row.get("highEnd") or {}
        du = row.get("dupe") or {}
        if not hi or not du:
            continue
        save = js_round((1 - float(du["price"]) / float(hi["price"])) * 100)
        look_slug = row.get("look") or ""
        look_idx = index_by_slug.get(look_slug)
        retailer = du.get("retailer", "amazon")
        item_name = f'{du.get("brand", "")} {du.get("name", "")}'
        query = du.get("query") or item_name
        href = du.get("url") or site.affiliate_url(retailer, query)
        attrs = site.link_attrs(site.is_live(retailer))
        look_link = ""
        if look_slug and look_idx:
            look_link = (f'<a class="cmp-link is-look" href="looks/{attr(look_slug)}.html">'
                         f'Styled in Look {look_idx:02d} <span aria-hidden="true">→</span></a>')
        match = f'<span class="cmp-match">{esc(row["matchScore"])}</span>' if row.get("matchScore") else ""
        checked = f'<span class="cmp-checked">{esc(row["checkedAt"])}</span>' if row.get("checkedAt") else ""
        rows.append("\n".join([
            '            <tr>',
            f'              <th scope="row" data-label="Category"><span class="cmp-cat">{esc(row.get("category", ""))}</span></th>',
            '              <td data-label="High-end">',
            f'                <span class="cmp-brand">{esc(hi.get("brand", ""))}</span>',
            f'                <span class="cmp-name">{esc(hi.get("name", ""))}</span>',
            f'                <span class="cmp-price">{fmt_usd(hi["price"])}</span>',
            '              </td>',
            '              <td data-label="K-beauty dupe">',
            f'                <span class="cmp-brand">{esc(du.get("brand", ""))}</span>',
            f'                <span class="cmp-name">{esc(du.get("name", ""))}</span>',
            f'                <span class="cmp-price is-dupe">{fmt_usd(du["price"])}</span>',
            '              </td>',
            f'              <td data-label="What changes"><p class="cmp-diff">{match}{esc(row.get("difference", ""))}</p>{checked}</td>',
            f'              <td data-label="You save"><span class="cmp-save">{save}%</span></td>',
            '              <td data-label="Shop">',
            '                <span class="cmp-links">',
            f'                  <a class="cmp-link" href="{attr(href)}"{attrs} data-affiliate="{attr(retailer)}" data-shop="dupe" data-look-slug="{attr(look_slug or "dupe-table")}" data-brand-name="{attr(du.get("brand", ""))}" data-item="{attr(item_name)}" data-query="{attr(query)}">{esc(site.retailer_label(retailer))} <span aria-hidden="true">→</span></a>',
            f'                  {look_link}',
            '                </span>',
            '              </td>',
            '            </tr>',
        ]))
    return "\n".join(rows)


def update_index_compare(index_path: Path, site: Site) -> bool:
    """Keep static COMPARISONS rows inside index.html's #compare-body tbody."""
    if not site.comparisons:
        return False
    text = index_path.read_text(encoding="utf-8")
    block = (f"{COMPARE_MARK_START}\n" + comparison_static_rows(site) + f"\n            {COMPARE_MARK_END}")
    pattern = re.compile(r"<!-- SEO:COMPARE:START -->.*?<!-- SEO:COMPARE:END -->", re.S)
    if pattern.search(text):
        new_text = pattern.sub(lambda m: block, text, count=1)
    else:
        tbody = re.compile(r'(<tbody id="compare-body">)(.*?)(</tbody>)', re.S)
        if not tbody.search(text):
            print("[warn] compare-body tbody not found in index.html; static ledger skipped", file=sys.stderr)
            return False
        new_text = tbody.sub(lambda m: m.group(1) + "\n            " + block + "\n          " + m.group(3), text, count=1)
    if new_text != text:
        index_path.write_text(new_text, encoding="utf-8")
        return True
    return False


def noscript_block(site: Site) -> str:
    # match the interactive ALL view order: BEAUTY EDIT -> CREATOR PICKS -> FASHION EDIT
    def _section_rank(look):
        if look.get("section") == "creator":
            return 1
        if look.get("vertical") == "beauty":
            return 0
        if look.get("vertical") == "fashion":
            return 2
        return 3

    ordered = sorted(site.looks, key=_section_rank)
    lines = []
    for look in ordered:
        t = totals(look)
        summary = ", ".join(it["original"]["name"] for it in look["items"])
        lines.append(
            f'      <li><a href="looks/{look["slug"]}.html"><strong>{esc(look["title"])}</strong></a> — '
            f'{esc(summary)}. {fmt_usd(t["orig"])} → {fmt_usd(t["dupe"])}, save {t["save"]}%.</li>'
        )
    return (
        "  <!-- SEO:LOOKS-NOSCRIPT:START -->\n"
        '  <div class="wrap" style="padding:40px 24px 70px">\n'
        '    <h2 style="font-family:Georgia,serif">The winter edit</h2>\n'
        '    <ul>\n'
        + "\n".join(lines) + "\n"
        "    </ul>\n"
        '    <p>Enable JavaScript to open the full item-by-item breakdown, the skin-type filters and the dupe comparison '
        'table — or open a look page directly: <a href="looks/' + ordered[0]["slug"] + '.html">' + esc(ordered[0]["title"]) + '</a>, '
        'or read the <a href="guides/' + REPORT_SLUG + '.html">Most-Worn Luxury &amp; K-Beauty Brands 2026 Report</a>.</p>\n'
        "  </div>\n"
        "  <!-- SEO:LOOKS-NOSCRIPT:END -->"
    )


def update_index_noscript(index_path: Path, site: Site) -> bool:
    text = index_path.read_text(encoding="utf-8")
    pattern = re.compile(
        r"[ \t]*(<!-- SEO:LOOKS-NOSCRIPT:START -->).*?(<!-- SEO:LOOKS-NOSCRIPT:END -->)", re.S)
    if not pattern.search(text):
        print(f"[warn] nosecript markers not found in {index_path.name}; skipped", file=sys.stderr)
        return False
    block = noscript_block(site)
    new_text = pattern.sub(lambda m: block, text, count=1)
    if new_text != text:
        index_path.write_text(new_text, encoding="utf-8")
        return True
    return False


LOOK_COUNT_INLINE_RE = re.compile(
    r"(<(?:span|b)\b[^>]*\bdata-look-count\b[^>]*>)\s*\d+\s*(</(?:span|b)>)")
LOOK_COUNT_META_RE = re.compile(
    r'(<meta\b[^>]*\bdata-look-count\b[^>]*\bcontent="[^"]*?)\b\d+( Seoul looks)')


def update_look_count(page_paths, n: int) -> list:
    """Sync hard-coded archive totals in hand-maintained pages with len(LOOKS).

    Marked elements only:
      <span data-look-count>129</span>  /  <b id="result-count" data-look-count>129</b>
      <meta ... data-look-count content="... 129 Seoul looks ...">
    """
    updated = []
    for path in page_paths:
        if not path.exists():
            continue
        text = path.read_text(encoding="utf-8")
        new_text = LOOK_COUNT_INLINE_RE.sub(lambda m: f"{m.group(1)}{n}{m.group(2)}", text)
        new_text = LOOK_COUNT_META_RE.sub(lambda m: f"{m.group(1)}{n}{m.group(2)}", new_text)
        if new_text != text:
            path.write_text(new_text, encoding="utf-8")
            updated.append(path.name)
    return updated


# --------------------------------------------------------------------------
# main
# --------------------------------------------------------------------------

def main() -> int:
    ap = argparse.ArgumentParser(description="Build SEOUL EDIT static look pages, report and sitemap")
    ap.add_argument("--root", default=None, help="repo root (default: parent of scripts/)")
    ap.add_argument("--date", default=None, help="lastmod / dateModified (YYYY-MM-DD, default: today Asia/Seoul)")
    args = ap.parse_args()

    root = Path(args.root).resolve() if args.root else Path(__file__).resolve().parent.parent
    app_js = root / "assets" / "app.js"
    if not app_js.exists():
        print(f"app.js not found at {app_js}", file=sys.stderr)
        return 1

    if args.date:
        today = args.date
    else:
        try:
            from zoneinfo import ZoneInfo
            today = _dt.datetime.now(ZoneInfo("Asia/Seoul")).strftime("%Y-%m-%d")
        except Exception:
            today = _dt.date.today().strftime("%Y-%m-%d")

    site = Site(app_js.read_text(encoding="utf-8"))
    audit_price_inversions(site.looks)
    hub = HubIndex(site)
    products = ProductIndex(site)
    facets = FacetIndex(site, hub)
    LOOKS_TITLES.clear()
    LOOKS_TITLES.update({l["slug"]: l["title"] for l in site.looks})
    look_title_fixes = mark_look_title_collisions(site)
    product_title_fixes = disambiguate_product_titles(site, products)

    looks_dir = root / "looks"
    looks_dir.mkdir(exist_ok=True)

    written = 0
    for idx, look in enumerate(site.looks, 1):
        page = build_look_page(site, look, idx, site.looks)
        path = looks_dir / f"{look['slug']}.html"
        if not path.exists() or path.read_text(encoding="utf-8") != page:
            path.write_text(page, encoding="utf-8")
        written += 1

    # remove stale look pages whose slug is no longer in LOOKS
    valid = {f"{l['slug']}.html" for l in site.looks}
    for stale in looks_dir.glob("*.html"):
        if stale.name not in valid:
            stale.unlink()
            print(f"[clean] removed stale looks/{stale.name}")

    report_path = root / "guides" / f"{REPORT_SLUG}.html"
    report_path.write_text(build_report_page(site, today), encoding="utf-8")

    # hub pages: /celebs/, /shows/, /brands/, /items/ (index + one page per entity)
    hub_pages = {
        "celebs": {f"{e['slug']}.html": build_celeb_page(site, hub, e, today) for e in hub.celeb_entries},
        "shows": {f"{e['slug']}.html": build_show_page(site, hub, e, today) for e in hub.show_entries},
        "brands": {f"{e['slug']}.html": build_brand_page(site, hub, e, today) for e in hub.brand_entries},
        "items": {f"{e['slug']}.html": build_item_page(site, hub, e, today) for e in hub.item_entries},
    }
    hub_pages["celebs"]["index.html"] = build_celeb_index_page(site, hub, today)
    hub_pages["shows"]["index.html"] = build_show_index_page(site, hub, today)
    hub_pages["brands"]["index.html"] = build_brand_index_page(site, hub, today)
    hub_pages["items"]["index.html"] = build_item_index_page(site, hub, today)
    for dirname, pages in hub_pages.items():
        for removed in _write_pages(root / dirname, pages):
            print(f"[clean] removed stale {dirname}/{removed}")

    # P1① product pages: /products/{slug}.html + /products/ index
    product_pages = {f"{p['slug']}.html": build_product_page(site, products, p, today) for p in products.products}
    product_pages["index.html"] = build_products_index_page(site, products, today)
    for removed in _write_pages(root / "products", product_pages):
        print(f"[clean] removed stale products/{removed}")

    # P1② facet hubs: /style/{mood,season}.html, /beauty/concern/{concern}.html,
    #                   /celebs/{celeb}/{mood}.html (+ two small index pages)
    facet_pages = build_facet_pages(site, facets, today)
    style_pages = {k.split("/", 1)[1]: v for k, v in facet_pages.items() if k.startswith("style/")}
    for removed in _write_pages(root / "style", style_pages):
        print(f"[clean] removed stale style/{removed}")

    concern_pages = {k[len("beauty/concern/"):]: v for k, v in facet_pages.items() if k.startswith("beauty/concern/")}
    for removed in _write_pages(root / "beauty" / "concern", concern_pages):
        print(f"[clean] removed stale beauty/concern/{removed}")

    valid_cm = set()
    for rel, page in facet_pages.items():
        if not rel.startswith("celebs/"):
            continue
        target = root / rel
        target.parent.mkdir(parents=True, exist_ok=True)
        valid_cm.add(rel[len("celebs/"):])
        if not target.exists() or target.read_text(encoding="utf-8") != page:
            target.write_text(page, encoding="utf-8")
    # remove stale celebrity × mood pages / empty subfolders
    for sub in (root / "celebs").iterdir():
        if not sub.is_dir():
            continue
        for page in sub.glob("*.html"):
            rel = page.relative_to(root / "celebs").as_posix()
            if rel not in valid_cm:
                page.unlink()
                print(f"[clean] removed stale celebs/{rel}")
        if not any(sub.iterdir()):
            sub.rmdir()

    # P1③ search page (noindex, follow) + generated facets data for the home page
    (root / "search.html").write_text(build_search_page(site, today), encoding="utf-8")
    (root / "assets" / "facets.js").write_text(build_facets_js(site, facets, today), encoding="utf-8")

    sitemap_text = build_sitemap(site, hub, today, products=products, facets=facets)
    (root / "sitemap.xml").write_text(sitemap_text, encoding="utf-8")

    changed_index = update_index_noscript(root / "index.html", site)
    hub_updated, hub_missing = update_index_hub_links(root / "index.html", hub, facets=facets)
    compare_updated = update_index_compare(root / "index.html", site)
    home_looks_updated = update_index_home_looks(root / "index.html", site)
    count_updated = update_look_count(
        [root / "index.html", root / "guides" / "index.html"], len(site.looks))

    canon_problems = audit_canonicals(root)
    for problem in canon_problems:
        print(f"[canonical] {problem}", file=sys.stderr)

    print(f"looks: {written} pages -> {looks_dir}")
    print(f"report: {report_path.relative_to(root)}")
    print(f"celebs: {len(hub.celeb_entries)} pages + index")
    print(f"shows: {len(hub.show_entries)} pages + index")
    print(f"brands: {len(hub.brand_entries)} pages + index")
    print(f"items: {len(hub.item_entries)} pages + index")
    print(f"products: {len(products.products)} pages + index")
    print(f"facets: style {len(style_pages) - 1} + concerns {len(concern_pages) - 1} + celeb-mood {len(facets.celeb_mood)} + 2 indexes")
    print(f"search: search.html + assets/facets.js")
    print(f"sitemap: {sitemap_text.count('<url>')} URLs")
    print(f"index noscript: {'updated' if changed_index else 'unchanged'}")
    print(f"index hub links: {', '.join(hub_updated) if hub_updated else 'unchanged'}"
          + (f" (missing markers: {', '.join(hub_missing)})" if hub_missing else ""))
    print(f"index dupe ledger: {'updated' if compare_updated else 'unchanged'} ({len(site.comparisons)} static rows)")
    if home_looks_updated < 0:
        print("index home looks: skipped (markers missing)")
    elif home_looks_updated:
        print(f"index home looks: updated ({home_looks_updated} static cards)")
    else:
        print("index home looks: unchanged")
    print(f"look count ({len(site.looks)}): {', '.join(count_updated) if count_updated else 'unchanged'}")
    print(f"look titles: {'all unique' if not look_title_fixes else 'collision fallback — ' + ', '.join(look_title_fixes)}")
    print(f"product titles: {'all unique' if not product_title_fixes else 'disambiguated — ' + ', '.join(product_title_fixes)}")
    print(f"canonical audit: {'OK' if not canon_problems else str(len(canon_problems)) + ' problem(s)'}")
    return 1 if canon_problems else 0


if __name__ == "__main__":
    raise SystemExit(main())
