/* SEOUL EDIT — GA4 affiliate click tracking (G-4TM4RSFZNZ)
   Sends one `affiliate_click` event whenever a shopper taps a shopping link
   (data-affiliate buttons plus outbound links to Amazon / AWIN Stylevana /
   YesStyle / Olive Young / brand stores), so Pinterest / Reddit / Google
   traffic can be followed all the way to the outbound click. Loaded on every
   static page (defer); the gtag.js snippet itself is in each page's <head>.
   Capture phase only: the link's own navigation and new-tab behaviour are
   never prevented or delayed. assets/app.js carries the same delegation as a
   fallback for pages where this file is missing (shared install guard). */
(function () {
  "use strict";

  function clean(value, max) {
    return String(value == null ? "" : value)
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, max || 100);
  }

  function closestAttr(node, attr) {
    while (node && node.nodeType === 1) {
      if (node.getAttribute && node.getAttribute(attr)) return node.getAttribute(attr);
      node = node.parentNode;
    }
    return "";
  }

  function pageSlug() {
    var path = location.pathname || "";
    var m = path.match(/\/looks\/([^\/]+)\.html$/);
    if (m) return m[1];
    var pm = path.match(/\/products\/([^\/]+)\.html$/);
    if (pm && pm[1] !== "index") return "product-" + pm[1];
    var h = (location.hash || "").match(/^#look-(.+)$/);
    if (h) return h[1];
    if (/personal-color\.html$/.test(path)) return "personal-color";
    if (/\/guides\/?/.test(path)) {
      var file = path.split("/").pop() || "index";
      return "guide-" + file.replace(/\.html$/, "").replace(/^index$/, "index");
    }
    if (/\/$/.test(path)) return "home";
    return (path.split("/").pop() || "home").replace(/\.html$/, "");
  }

  function buttonType(el) {
    var shop = clean(el.getAttribute("data-shop"), 20).toLowerCase();
    if (shop === "original" || shop === "dupe") return shop;
    if (el.classList && el.classList.contains("is-orig")) return "original";
    return "dupe";
  }

  function sideOf(el) {
    var shop = clean(el.getAttribute("data-shop"), 20).toLowerCase();
    if (shop === "original" || shop === "dupe") return shop;
    if (el.classList && el.classList.contains("is-orig")) return "original";
    if (el.classList && (el.classList.contains("is-dupe") || el.classList.contains("cmp-link"))) return "dupe";
    if (/\/guides\//.test(location.pathname || "")) return "guide";
    return "";
  }

  function retailSite(el) {
    return clean(el.getAttribute("data-affiliate"), 20).toLowerCase() || "unknown";
  }

  function hostOf(href) {
    try {
      return new URL(href, location.href).hostname.replace(/^www\./, "").toLowerCase();
    } catch (err) {
      return "";
    }
  }

  var SHOP_HOST_RE = /(^|\.)(amzn\.to|amazon\.[a-z.]+|awin1\.com|stylevana\.com|yesstyle\.com|oliveyoung\.co\.kr|medicube\.us|medicube\.co\.kr|elfcosmetics\.com)$/i;

  function isShoppingLink(el) {
    if (el.hasAttribute("data-affiliate")) return true;
    var href = el.getAttribute("href") || "";
    if (!/^https?:\/\//i.test(href)) return false;
    var host = hostOf(href);
    if (SHOP_HOST_RE.test(host)) return true;
    if (el.getAttribute("target") === "_blank" &&
        /\b(btn|button|shop|buy|offer|cmp-link|hub-shop-link|store|item-buy)\b/i.test(el.className || "")) return true;
    return false;
  }

  function inferMerchant(el, href) {
    var tagged = retailSite(el);
    if (tagged !== "unknown") return tagged;
    var host = hostOf(href);
    if (/(^|\.)amzn\.to$/.test(host) || /(^|\.)amazon\./i.test(host)) return "amazon";
    if (/(^|\.)awin1\.com$/.test(host)) {
      try {
        var ued = new URL(href, location.href).searchParams.get("ued") || "";
        if (/stylevana/i.test(ued)) return "stylevana";
        if (/yesstyle/i.test(ued)) return "yesstyle";
      } catch (err) { /* ignore */ }
      return "awin";
    }
    if (/stylevana/i.test(host)) return "stylevana";
    if (/yesstyle/i.test(host)) return "yesstyle";
    if (/oliveyoung/i.test(host)) return "oliveyoung";
    if (/medicube/i.test(host)) return "medicube";
    if (/elfcosmetics/i.test(host)) return "elfcosmetics";
    return host || "unknown";
  }

  function brandOf(el, itemName) {
    var brand = clean(el.getAttribute("data-brand-name"), 60);
    if (brand) return brand;
    // Fallback: the brand is the first word(s) before the product name.
    return itemName ? itemName.split(" ")[0] : "";
  }

  function trackAffiliateClick(el) {
    if (typeof window.gtag !== "function") return;
    var href = el.href || el.getAttribute("href") || "";
    var itemName = clean(el.getAttribute("data-item"), 100);
    var lookSlug = clean(el.getAttribute("data-look-slug"), 120) ||
      clean(closestAttr(el.parentNode, "data-look-slug"), 120) ||
      clean(pageSlug(), 120);
    var retailer = retailSite(el);
    var merchant = inferMerchant(el, href);
    var side = sideOf(el);
    var params = {
      merchant: merchant,
      look_slug: lookSlug,
      side: side,
      link_url: href,
      item_brand: brandOf(el, itemName),
      item_name: itemName,
      button_type: buttonType(el),
      retail_site: retailer === "unknown" ? merchant : retailer,
      link_query: clean(el.getAttribute("data-query"), 100)
    };
    try {
      window.gtag("event", "affiliate_click", params);
    } catch (err) {
      /* analytics must never block the shop link */
    }
  }

  function onAffiliateClick(event) {
    var target = event.target;
    if (!target || !target.closest) return;
    var el = target.closest("a[href]");
    if (!el || !isShoppingLink(el)) return;
    trackAffiliateClick(el);
  }

  if (!window.__seoulEditAffiliateClickBound) {
    window.__seoulEditAffiliateClickBound = true;
    document.addEventListener("click", onAffiliateClick, true);
  }

  // Expose for diagnostics / tests only.
  window.__seoulEditTrackAffiliate = trackAffiliateClick;
})();
