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

SITE = "https://unsegol.com"
GA_ID = "G-4TM4RSFZNZ"
GA_EVENTS_FILE = "assets/ga-events.js"


def ga_head(prefix: str, asset_v: str) -> str:
    """GA4 gtag.js snippet + shared affiliate-click listener for every generated page."""
    return f'''<!-- Google tag (gtag.js) — GA4 SEOUL EDIT (unsegol.com) -->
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
    "3ce", "amuse", "anua", "aphrona", "banila co", "beauty of joseon", "biodance",
    "clio", "colorgram", "cosrx", "d'alba", "d’alba", "dasique", "dr.althea",
    "dr.melaxin", "espoir", "etude", "fwee", "goodal", "haruharu wonder", "hera",
    "i'm from", "innisfree", "jungsaemmool", "kahi", "laka", "laneige", "ma:nyo",
    "medicube", "missha", "peripera", "purito", "rom&nd", "sulwhasoo", "tirtir",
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
}
BRAND_DISPLAY = {"chanel": "Chanel", "low classic": "Low Classic"}
BRAND_EXCLUDE = {"amazon", "yesstyle", "stylevana", "vintage"}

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


def item_save_pct(item) -> int:
    pct = js_round((1 - item["dupe"]["price"] / item["original"]["price"]) * 100)
    return min(99, max(0, pct))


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
        text = esc(brand)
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
        <a href="{prefix}guides/">Editorial Guides</a>
      </div>
      <div class="footer-col">
        <h5>Information</h5>
        <a href="{prefix}guides/">Editorial Guides</a>
        <a href="{prefix}affiliate-disclosure.html">Affiliate Disclosure</a>
        <a href="{prefix}privacy.html">Privacy Policy</a>
        <a href="{prefix}copyright.html">Image Rights</a>
        <a href="{prefix}contact.html">Contact</a>
      </div>
    </div>
    <p class="amazon-note">
      <strong>As an Amazon Associate, we earn from qualifying purchases.</strong>
      SEOUL EDIT also participates in the Stylevana (AWIN) and YesStyle affiliate programmes. Prices are approximate comparison estimates,
      not live quotes, and change with sales, currencies and shipping — confirm the current price on the retailer’s page.
    </p>
    <div class="footer-bottom">
      <span>© 2026 SEOUL EDIT · unsegol.com</span>
      <span>Seoul, Korea · English edition</span>
    </div>
  </div>
</footer>'''


# --------------------------------------------------------------------------
# Look page
# --------------------------------------------------------------------------

def seo_title(look, save_pct: int) -> str:
    if look.get("celebrity"):
        if look.get("character"):
            return (f"{look['celebrity']} as {look['character']} ({look['show']}) "
                    f"Outfit & Makeup Dupes — Save {save_pct}% | SEOUL EDIT")
        return f"{look['celebrity']} {look['show']} Outfit & Makeup Dupes — Save {save_pct}% | SEOUL EDIT"
    return f"{look['title']} — Dupes & Prices, Save {save_pct}% | SEOUL EDIT"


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


def item_markup(site: Site, item, look) -> str:
    retailer = item["dupe"].get("retailer", "amazon")
    dupe_query = item["dupe"].get("query") or f"{item['dupe']['brand']} {item['dupe']['name']}"
    orig_query = item["original"].get("query") or f"{item['original']['brand']} {item['original']['name']}"
    dupe_href = item["dupe"].get("url") or site.affiliate_url(retailer, dupe_query)
    orig = site.original_link(item)
    orig_href = orig["href"]
    orig_shop = orig["store"]["name"] if orig["store"] else site.retailer_label(orig["retailer"])
    save = item_save_pct(item)
    orig_name = f"{item['original']['brand']} {item['original']['name']}"
    dupe_name = f"{item['dupe']['brand']} {item['dupe']['name']}"
    dupe_shop = site.retailer_label(retailer)
    match = (f'<span class="item-match">{esc(item["matchScore"])}</span>'
             if item.get("matchScore") else "")
    compare = compare_note_html(item.get("compareNote"))
    checked = (f'<p class="item-checked">{esc(item["checkedAt"])}</p>'
               if item.get("checkedAt") else "")
    swatch = swatch_html(item)
    orig_tip = korea_tip_span(korea_tip_for(item, "original", look))
    dupe_tip = korea_tip_span(korea_tip_for(item, "dupe", look))
    return f'''
        <div class="item">
          <div class="item-head">
            <p class="item-role">{esc(item["role"])}</p>
            {match}
          </div>
          {swatch}
          <div class="item-cols">
            <div class="item-col orig">
              <span class="item-badge">Original</span>
              {site.brand_link(item["original"]["brand"])}
              <span class="name">{esc(item["original"]["name"])}</span>
              <span class="amt">{fmt_usd(item["original"]["price"])}</span>
              {orig_tip}
            </div>
            <div class="item-col dupe">
              <span class="item-badge">Dupe · Save {save}%</span>
              {site.brand_link(item["dupe"]["brand"])}
              <span class="name">{esc(item["dupe"]["name"])}</span>
              <span class="amt">{fmt_usd(item["dupe"]["price"])}</span>
              {dupe_tip}
            </div>
          </div>
          <p class="item-diff"><span class="item-diff-range">Original {fmt_usd(item["original"]["price"])} <span aria-hidden="true">→</span> Dupe {fmt_usd(item["dupe"]["price"])}</span><span class="item-diff-save">SAVE {save}%</span></p>
          <div class="item-actions">
            <a class="item-buy is-orig" href="{attr(orig_href)}"{site.link_attrs(orig["sponsored"])} data-affiliate="{attr(orig["retailer"])}" data-shop="original" data-brand-name="{attr(item["original"]["brand"])}" data-item="{attr(orig_name)}" data-query="{attr(orig_query)}" aria-label="Shop the original {attr(orig_name)} on {attr(orig_shop)}">SHOP ORIGINAL <span aria-hidden="true">→</span></a>
            <a class="item-buy is-dupe" href="{attr(dupe_href)}"{site.affiliate_attrs(retailer)} data-affiliate="{attr(retailer)}" data-shop="dupe" data-brand-name="{attr(item["dupe"]["brand"])}" data-item="{attr(dupe_name)}" data-query="{attr(dupe_query)}" aria-label="Shop the dupe {attr(dupe_name)} on {dupe_shop}">SHOP DUPE <span aria-hidden="true">→</span></a>
          </div>
          {compare}
          <p class="item-note">{esc(item["note"])}</p>
          {checked}
        </div>'''


def comparison_table(look, t) -> str:
    rows = []
    for item in look["items"]:
        save = item_save_pct(item)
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
        rows.append(
            "          <tr>"
            f"<td>{esc(item['role'])}</td>"
            f"<td class=\"tbl-match-cell\">{match_cell}</td>"
            f"<td><b>{esc(item['original']['brand'])}</b> {esc(item['original']['name'])}</td>"
            f"<td>{fmt_usd(item['original']['price'])}</td>"
            f"<td><b>{esc(item['dupe']['brand'])}</b> {esc(item['dupe']['name'])}</td>"
            f"<td>{fmt_usd(item['dupe']['price'])}</td>"
            f"<td class=\"save\">{save}%</td>"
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

    items_markup = "".join(item_markup(site, item, look) for item in look["items"])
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
                key = b.lower()  # merge case variants such as "Dasique" / "dasique"
                st = stats.setdefault(key, {"pieces": 0, "looks": [], "brand": b})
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
            <thead><tr><th scope="col">Rank</th><th scope="col">Brand</th><th scope="col">Pieces (original)</th><th scope="col">Looks</th><th scope="col">Seen in</th></tr></thead>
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
            <thead><tr><th scope="col">Rank</th><th scope="col">Brand</th><th scope="col">Pieces (original)</th><th scope="col">Looks</th><th scope="col">Seen in</th></tr></thead>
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
            <thead><tr><th scope="col">Rank</th><th scope="col">Dupe brand / retailer</th><th scope="col">Pieces (dupe)</th><th scope="col">Looks</th><th scope="col">Seen in</th></tr></thead>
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


def render_hub_page(site: Site, *, title_tag, desc, canonical, abs_img, blocks, crumbs, eyebrow, h1, lede, body):
    jsonld = "\n".join(jsonld_block(b) for b in blocks)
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
<meta property="og:type" content="website">
<meta property="og:site_name" content="SEOUL EDIT">
<meta property="og:title" content="{attr(title_tag)}">
<meta property="og:description" content="{attr(desc)}">
<meta property="og:url" content="{canonical}">
<meta property="og:image" content="{abs_img}">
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

<main class="page-main hub-main" id="main">
  <div class="wrap">
    <p class="crumbs">{crumbs}</p>
    <p class="eyebrow">{eyebrow}</p>
    <h1>{h1}</h1>
    <p class="guide-lede">{lede}</p>
{body}
    <p class="guide-footnote">
      Prices are comparison estimates in USD checked on {esc(site.price_checked)}, not live quotes. Some links on this
      page are affiliate links — <a href="../affiliate-disclosure.html">read the disclosure</a>. Photographs are
      credited stills from the brands’ own campaign films. <a href="../#looks">Open the interactive archive</a> or
      <a href="../guides/{REPORT_SLUG}.html">read the 2026 brand report</a>.
    </p>
  </div>
</main>

{footer_html("../")}
</body>
</html>
'''


def hub_stats_html(stats):
    cells = "".join(
        f'<div class="hub-stat"><dt>{esc(label)}</dt><dd>{value}</dd></div>' for label, value in stats
    )
    return f'    <dl class="hub-stats">{cells}</dl>'


def hub_look_cards(site: Site, looks) -> str:
    cards = []
    for look in looks:
        t = totals(look)
        cards.append(f'''      <a class="card" href="../looks/{look['slug']}.html" aria-label="{attr(look['title'])} — open look page">
        <span class="card-media"><img src="{site.image_url(look, "../")}" alt="{attr(look['alt'])}" width="895" height="1120" loading="lazy" decoding="async"></span>
        <span class="card-body">
          <span class="card-row card-row-top"><span class="card-name">{esc(card_name(look))}</span><span class="card-from">from {fmt_usd(t["dupe"])}</span></span>
          <span class="card-row card-row-bottom"><span class="card-scene">{esc(look["show"])}</span><span class="card-save">Save {t["save"]}%</span></span>
          <span class="sr-only">{esc(look["title"])} · Original {fmt_usd(t["orig"])} → dupe {fmt_usd(t["dupe"])} · {esc(look["credit"])}</span>
        </span>
      </a>''')
    return '<div class="grid hub-grid">\n' + "\n".join(cards) + "\n    </div>"


def hub_brand_directory(site: Site, brands, limit=None) -> str:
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
            f'<a href="../brands/{slug}.html"><b>{esc(st["name"])}</b>'
            f'<span>{n} piece{"s" if n != 1 else ""} · original {st["original"]} · dupe {st["dupe"]}</span></a>'
        )
    return '<div class="hub-directory">' + "".join(cells) + "</div>"


def hub_category_links(categories) -> str:
    cells = []
    for d in ITEM_CATEGORY_DEFS:
        slug = d["slug"]
        if slug in categories:
            cells.append(
                f'<a href="../items/{slug}.html">{esc(d["label"])} <span>{categories[slug]}</span></a>'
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
        site, title_tag=title_tag, desc=desc, canonical=canonical, abs_img=site.abs_image(looks[0]),
        blocks=blocks, crumbs=crumbs, eyebrow=f"Celebrity edit · {n} look{pl} · {pieces} pieces",
        h1=esc(f"{name} looks, outfits & beauty dupes"), lede=lede, body=body,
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
        site, title_tag=title_tag, desc=desc, canonical=canonical, abs_img=site.abs_image(looks[0]),
        blocks=blocks, crumbs=crumbs, eyebrow=f"Show & scene · {n} look{pl} · {pieces} pieces",
        h1=esc(f"{show} looks, outfits & beauty dupes"), lede=lede, body=body,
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
        site, title_tag=title_tag, desc=desc, canonical=canonical, abs_img=site.abs_image(looks[0]),
        blocks=blocks, crumbs=crumbs,
        eyebrow=f"Brand edit · {total} piece{"s" if total != 1 else ""} · {n_looks} look{pl_l}",
        h1=esc(f"{name} looks, dupes & where to buy"), lede=lede, body=body,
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
    max_save = max(item_save_pct(it) for _, it in pairs)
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
            f'<td class="save">{item_save_pct(item)}%</td>'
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
        site, title_tag=title_tag, desc=desc, canonical=canonical, abs_img=site.abs_image(looks[0]),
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
        site, title_tag=title_tag, desc=desc, canonical=canonical, abs_img=site.abs_image(site.looks[0]),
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
        site, title_tag=title_tag, desc=desc, canonical=canonical, abs_img=site.abs_image(site.looks[0]),
        blocks=blocks, crumbs=crumbs, eyebrow=f"Directory · {len(entries)} shows & scenes",
        h1="Browse by show & scene",
        lede=("K-dramas, airport departures, music videos, brand campaigns and the Olive Young shelf — pick a show "
              "or scene for its looks, cast and dupes."),
        body=body,
    )


def build_brand_index_page(site: Site, hub: HubIndex, today: str) -> str:
    entries = hub.brand_entries
    canonical = f"{SITE}/brands/"
    title_tag = "Every K-Beauty & K-Fashion Brand in the Archive | SEOUL EDIT"
    desc = (f"Every original and dupe brand in the SEOUL EDIT archive — {len(entries)} labels counted from the "
            f"lookbook, each linked to its pieces, looks, shop links and Amazon dupes.")
    cells = []
    for e in entries:
        cells.append(
            f'<a href="./{e["slug"]}.html"><b>{esc(e["name"])}</b>'
            f'<span>{e["count"]} piece{"s" if e["count"] != 1 else ""} · {len(e["looks"])} looks</span></a>'
        )
    directory = '<div class="hub-directory">' + "".join(cells) + "</div>"
    body = f'''
    {directory}
    <p class="hub-more"><a href="../#looks">Open the interactive archive</a> · <a href="../celebs/">Browse by celebrity</a> · <a href="../shows/">Browse by show</a> · <a href="../items/">Shop by item</a></p>'''
    blocks = [
        hub_collection_jsonld(title_tag, desc, canonical,
                              [(e["name"], f"{SITE}/brands/{e['slug']}.html") for e in entries]),
        breadcrumb_jsonld([("SEOUL EDIT", f"{SITE}/"), ("Brands", canonical)]),
    ]
    crumbs = '<a href="../">SEOUL EDIT</a><span>/</span>Brands'
    return render_hub_page(
        site, title_tag=title_tag, desc=desc, canonical=canonical, abs_img=site.abs_image(site.looks[0]),
        blocks=blocks, crumbs=crumbs, eyebrow=f"Directory · {len(entries)} brands",
        h1="Browse by brand",
        lede=("Every original and dupe brand in the archive, counted straight from the lookbook — open a name for "
              "its pieces, looks, official store and Amazon dupes."),
        body=body,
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
        site, title_tag=title_tag, desc=desc, canonical=canonical, abs_img=site.abs_image(site.looks[0]),
        blocks=blocks, crumbs=crumbs, eyebrow=f"Directory · {len(entries)} item categories",
        h1="Shop by item",
        lede=("Start from the piece you are actually shopping for — a coat, a bag, a cushion, a lip tint — and see "
              "every look it appears in, priced as the original and the cheaper dupe."),
        body=body,
    )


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
    ("copyright.html", "0.3"),
]


def build_sitemap(site: Site, hub: HubIndex, today: str) -> str:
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
        add(f"{SITE}/celebs/{e['slug']}.html", "monthly", "0.7")
    add(f"{SITE}/shows/", "weekly", "0.7")
    for e in hub.show_entries:
        add(f"{SITE}/shows/{e['slug']}.html", "monthly", "0.7")
    add(f"{SITE}/brands/", "weekly", "0.7")
    for e in hub.brand_entries:
        add(f"{SITE}/brands/{e['slug']}.html", "monthly", "0.6")
    add(f"{SITE}/items/", "weekly", "0.7")
    for e in hub.item_entries:
        add(f"{SITE}/items/{e['slug']}.html", "monthly", "0.7")

    return ('<?xml version="1.0" encoding="UTF-8"?>\n'
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
            + "\n".join(entries) + "\n</urlset>\n")


def _write_pages(dir_path: Path, pages: dict):
    """Write/refresh a page dict and remove stale .html files in that folder."""
    dir_path.mkdir(exist_ok=True)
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
# Root files that intentionally carry no canonical: the GitHub Pages 404 page
# (noindex) and the Google Search Console HTML verification file.
NO_CANONICAL_FILES = {"404.html", "84c19c8cc1fe5c46d777db0081ccabe9.html"}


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
    for page in sorted(root.rglob("*.html")):
        rel = page.relative_to(root).as_posix()
        if rel.startswith(".git/") or rel in NO_CANONICAL_FILES:
            continue
        html_text = page.read_text(encoding="utf-8")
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
            if rel == "404.html":
                continue
            if url not in locs:
                problems.append(f"{rel}: canonical {url} missing from sitemap.xml")
    return problems


def update_index_hub_links(index_path: Path, hub: HubIndex):
    """Refresh the crawlable static <a href> directory blocks in index.html."""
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

    block_replace(
        "SHOWS",
        f'<a href="shows/">All {len(hub.show_entries)} shows &amp; scenes →</a>',
        [f'<a href="shows/{e["slug"]}.html">{esc(e["name"])} <span>{len(e["looks"])}</span></a>'
         for e in hub.show_entries],
    )
    block_replace(
        "CELEBS",
        f'<a href="celebs/">All {len(hub.celeb_entries)} celebrities →</a>',
        [f'<a href="celebs/{e["slug"]}.html">{esc(e["name"])} <span>{len(e["looks"])}</span></a>'
         for e in hub.celeb_entries],
    )
    block_replace(
        "BRANDS",
        f'<a href="brands/">All {len(hub.brand_entries)} brands →</a>',
        [f'<a href="brands/{e["slug"]}.html">{esc(e["name"])} <span>{e["count"]}</span></a>'
         for e in hub.brand_entries],
    )
    block_replace(
        "ITEMS",
        f'<a href="items/">All {len(hub.item_entries)} item categories →</a>',
        [f'<a href="items/{e["slug"]}.html">{esc(e["label"])} <span>{len(e["pairs"])}</span></a>'
         for e in hub.item_entries],
    )
    if text != original:
        index_path.write_text(text, encoding="utf-8")
    return updated, missing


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
    hub = HubIndex(site)
    LOOKS_TITLES.clear()
    LOOKS_TITLES.update({l["slug"]: l["title"] for l in site.looks})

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

    sitemap_text = build_sitemap(site, hub, today)
    (root / "sitemap.xml").write_text(sitemap_text, encoding="utf-8")

    changed_index = update_index_noscript(root / "index.html", site)
    hub_updated, hub_missing = update_index_hub_links(root / "index.html", hub)

    canon_problems = audit_canonicals(root)
    for problem in canon_problems:
        print(f"[canonical] {problem}", file=sys.stderr)

    print(f"looks: {written} pages -> {looks_dir}")
    print(f"report: {report_path.relative_to(root)}")
    print(f"celebs: {len(hub.celeb_entries)} pages + index")
    print(f"shows: {len(hub.show_entries)} pages + index")
    print(f"brands: {len(hub.brand_entries)} pages + index")
    print(f"items: {len(hub.item_entries)} pages + index")
    print(f"sitemap: {sitemap_text.count('<url>')} URLs")
    print(f"index noscript: {'updated' if changed_index else 'unchanged'}")
    print(f"index hub links: {', '.join(hub_updated) if hub_updated else 'unchanged'}"
          + (f" (missing markers: {', '.join(hub_missing)})" if hub_missing else ""))
    print(f"canonical audit: {'OK' if not canon_problems else str(len(canon_problems)) + ' problem(s)'}")
    return 1 if canon_problems else 0


if __name__ == "__main__":
    raise SystemExit(main())
