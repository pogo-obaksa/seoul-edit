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
        self.brand_stores = self._json_object_const(app_src, "BRAND_STORES")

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

    def yesstyle_awin_url(self, query: str) -> str:
        return ("https://www.awin1.com/cread.php?awinmid=" + self.awin_mid
                + "&awinaffid=" + self.awin_affid
                + "&ued=" + quote(self.yesstyle_search_url(query), safe="-_.!~*'()"))

    def affiliate_url(self, retailer: str, query: str) -> str:
        if retailer == "amazon":
            return self.amazon_search_url(query)
        return self.yesstyle_awin_url(query) if self.yesstyle_live else self.yesstyle_search_url(query)

    def is_live(self, retailer: str) -> bool:
        return self.amazon_live if retailer == "amazon" else self.yesstyle_live

    def affiliate_attrs(self, retailer: str) -> str:
        return self.link_attrs(self.is_live(retailer))

    @staticmethod
    def link_attrs(sponsored: bool) -> str:
        if sponsored:
            return ' target="_blank" rel="noopener noreferrer sponsored"'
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
        <a href="{prefix}guides/{REPORT_SLUG}.html">2026 brand report</a>
        <a href="{prefix}#look-k-idol-airport">Airport coat look</a>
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
      SEOUL EDIT also participates in the YesStyle affiliate programme. Prices are approximate comparison estimates,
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


def item_markup(site: Site, item) -> str:
    retailer = item["dupe"].get("retailer", "amazon")
    dupe_query = item["dupe"].get("query") or f"{item['dupe']['brand']} {item['dupe']['name']}"
    orig_query = item["original"].get("query") or f"{item['original']['brand']} {item['original']['name']}"
    dupe_href = item["dupe"].get("url") or site.affiliate_url(retailer, dupe_query)
    orig = site.original_link(item)
    orig_href = orig["href"]
    orig_shop = orig["store"]["name"] if orig["store"] else "Amazon"
    save = item_save_pct(item)
    orig_name = f"{item['original']['brand']} {item['original']['name']}"
    dupe_name = f"{item['dupe']['brand']} {item['dupe']['name']}"
    dupe_shop = "Amazon" if retailer == "amazon" else "YesStyle"
    match = (f'<span class="item-match">{esc(item["matchScore"])}</span>'
             if item.get("matchScore") else "")
    compare = compare_note_html(item.get("compareNote"))
    checked = (f'<p class="item-checked">{esc(item["checkedAt"])}</p>'
               if item.get("checkedAt") else "")
    swatch = swatch_html(item)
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
              <span class="brand">{esc(item["original"]["brand"])}</span>
              <span class="name">{esc(item["original"]["name"])}</span>
              <span class="amt">{fmt_usd(item["original"]["price"])}</span>
            </div>
            <div class="item-col dupe">
              <span class="item-badge">Dupe · Save {save}%</span>
              <span class="brand">{esc(item["dupe"]["brand"])}</span>
              <span class="name">{esc(item["dupe"]["name"])}</span>
              <span class="amt">{fmt_usd(item["dupe"]["price"])}</span>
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
    for it in look["items"]:
        ol = site.original_link(it)
        if ol["retailer"] == "official" and ol["store"]:
            if ol["store"]["name"] not in official_names:
                official_names.append(ol["store"]["name"])
        elif ol["retailer"] == "amazon":
            amazon_orig += 1
    dupe_amazon = sum(1 for it in look["items"] if it["dupe"].get("retailer", "amazon") == "amazon")
    dupe_yesstyle = n - dupe_amazon
    if not official_names and dupe_yesstyle == 0:
        buy_sentence = f"{all_word} originals and their affordable dupes link to Amazon."
    else:
        if official_names:
            rest = ("" if amazon_orig == 0 else
                    ", with the other piece on Amazon" if amazon_orig == 1 else
                    f", with the other {amazon_orig} pieces on Amazon")
            orig_sentence = f"Shop the originals at the official stores for {join_and(official_names)}{rest}."
        else:
            orig_sentence = f"{all_word} originals link to Amazon."
        if dupe_yesstyle == 0:
            dupe_sentence = f"Affordable dupes for {'both' if n == 2 else 'all ' + str(n)} pieces are on Amazon."
        elif dupe_amazon == 0:
            dupe_sentence = f"Affordable dupes for {'both' if n == 2 else 'all ' + str(n)} pieces are on YesStyle."
        else:
            dupe_sentence = f"Affordable dupes are split between Amazon ({dupe_amazon}) and YesStyle ({dupe_yesstyle})."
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
    set_amazon_href = site.amazon_search_url(set_amazon_q)
    set_yesstyle_href = site.affiliate_url("yesstyle", set_yesstyle_q)

    items_markup = "".join(item_markup(site, item) for item in look["items"])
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
            <a class="btn btn-ghost" href="{attr(set_yesstyle_href)}"{site.affiliate_attrs("yesstyle")} data-affiliate="yesstyle" data-shop="dupe" data-look-slug="{slug}" data-brand-name="Dupe set" data-item="{attr(look["title"])}">Shop on YesStyle</a>
            <a class="btn btn-ghost" href="../#look-{slug}">Open Interactive Archive</a>
            <p class="fine">Prices checked {esc(site.price_checked)}, in USD, and they are comparison estimates rather than live quotes — confirm on the retailer’s page. As an Amazon Associate we earn from qualifying purchases. Some links on this page are affiliate links — <a href="../affiliate-disclosure.html">read the disclosure</a>.</p>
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


def build_sitemap(site: Site, today: str) -> str:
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

    return ('<?xml version="1.0" encoding="UTF-8"?>\n'
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
            + "\n".join(entries) + "\n</urlset>\n")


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
        r"(<!-- SEO:LOOKS-NOSCRIPT:START -->).*?(<!-- SEO:LOOKS-NOSCRIPT:END -->)", re.S)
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

    (root / "sitemap.xml").write_text(build_sitemap(site, today), encoding="utf-8")

    changed_index = update_index_noscript(root / "index.html", site)

    print(f"looks: {written} pages -> {looks_dir}")
    print(f"report: {report_path.relative_to(root)}")
    print(f"sitemap: {len(site.looks) + 1 + 1 + 1 + len(GUIDE_SLUGS) + len(LEGAL_SLUGS)} URLs")
    print(f"index noscript: {'updated' if changed_index else 'unchanged'}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
