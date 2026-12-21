/* SEOUL EDIT — GA4 affiliate click tracking (G-4TM4RSFZNZ)
   Sends one `affiliate_click` event whenever a shopper taps an ORIGINAL or DUPE
   retail button, so Pinterest / Reddit / Google traffic can be followed all the
   way to the outbound click. Loaded on every page (defer); the gtag.js snippet
   itself is in each page's <head>. */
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

  function retailSite(el) {
    return clean(el.getAttribute("data-affiliate"), 20).toLowerCase() || "unknown";
  }

  function brandOf(el, itemName) {
    var brand = clean(el.getAttribute("data-brand-name"), 60);
    if (brand) return brand;
    // Fallback: the brand is the first word(s) before the product name.
    return itemName ? itemName.split(" ")[0] : "";
  }

  function trackAffiliateClick(el) {
    if (typeof window.gtag !== "function") return;
    var itemName = clean(el.getAttribute("data-item"), 100);
    var lookSlug = clean(el.getAttribute("data-look-slug"), 120) ||
      clean(closestAttr(el.parentNode, "data-look-slug"), 120) ||
      clean(pageSlug(), 120);
    var retailer = retailSite(el);
    var params = {
      look_slug: lookSlug,
      item_brand: brandOf(el, itemName),
      item_name: itemName,
      button_type: buttonType(el),
      retail_site: retailer,
      link_query: clean(el.getAttribute("data-query"), 100)
    };
    try {
      window.gtag("event", "affiliate_click", params);
    } catch (err) {
      /* analytics must never block the shop link */
    }
  }

  document.addEventListener(
    "click",
    function (event) {
      var target = event.target;
      if (!target || !target.closest) return;
      var el = target.closest("a[data-affiliate]");
      if (!el) return;
      trackAffiliateClick(el);
    },
    true
  );

  // Expose for diagnostics / tests only.
  window.__seoulEditTrackAffiliate = trackAffiliateClick;
})();
