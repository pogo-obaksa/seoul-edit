/* ==========================================================================
   SEOUL EDIT — dedicated search page (/search.html?q=)
   Reads LOOKS and the shared ITEMS catalogue from assets/app.js (loaded before
   this file) and facets from assets/facets.js, then groups matches into
   Looks · Products · Celebrities · Shows · Brands · Style edits & concerns.
   search.html is noindex, follow and deliberately absent from sitemap.xml.
   ========================================================================== */
(function () {
  "use strict";

  var input = document.getElementById("search-page-input");
  var statusEl = document.getElementById("search-status");
  var resultsEl = document.getElementById("search-results");
  var popularEl = document.getElementById("search-popular");
  var titleEl = document.getElementById("search-title");
  if (!input || !resultsEl) return;

  var POPULAR = [
    "lip", "wonyoung", "chanel", "glass skin", "olive young", "cushion",
    "airport", "old money", "pdrn", "office", "winter", "dupe"
  ];

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function slugify(text) {
    return String(text || "")
      .replace(/[’‘]/g, "'")
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/'/g, "").toLowerCase()
      .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  }
  function celebSlug(name) {
    return slugify(String(name || "").replace(/\s*\([^)]*\)\s*/g, "").trim());
  }
  var BRAND_SLUG_OVERRIDE = {
    "rom&nd": "romand", "d'alba": "dalba", "d’alba": "dalba", "ma:nyo": "manyo",
    "dr.althea": "dr-althea", "banila co": "banila-co", "i'm from": "im-from", "l'oréal paris": "loreal-paris"
  };
  function brandSlug(name) {
    var key = String(name || "").trim().toLowerCase().replace(/’/g, "'");
    if (BRAND_SLUG_OVERRIDE[key]) return BRAND_SLUG_OVERRIDE[key];
    return slugify(name);
  }

  var STYLE_LABELS = { "glass-skin": "Glass Skin", "clean-girl": "Clean Girl", "seoul-street": "Seoul Street", "office-chic": "Office Chic" };
  var VERTICAL_LABELS = { all: "All Looks", beauty: "K-Beauty", fashion: "K-Fashion" };
  var SKIN_LABELS = { dry: "Dry / Dehydrated", oily: "Oily / Combo", sensitive: "Sensitive" };
  var UNDERTONE_LABELS = { warm: "Warm", cool: "Cool", neutral: "Neutral" };
  var EXCLUDE_BRANDS = { amazon: 1, yesstyle: 1, stylevana: 1, vintage: 1 };

  var FACETS = (window.SEOUL_EDIT_FACETS && window.SEOUL_EDIT_FACETS.groups) || [];
  var allItems = (typeof ITEM_LIST !== "undefined" && ITEM_LIST) || [];

  function lookHaystack(look) {
    var bits = [
      look.title, look.eyebrow, look.blurb, look.celebrity, look.character, look.show,
      look.episode, look.credit, look.cardLabel || "", look.vertical || "",
      VERTICAL_LABELS[look.vertical] || "",
      (look.styles || []).map(function (s) { return STYLE_LABELS[s] || s; }).join(" "),
      (look.skinTypes || []).map(function (s) { return SKIN_LABELS[s] || s; }).join(" "),
      (look.undertones || []).map(function (s) { return UNDERTONE_LABELS[s] || s; }).join(" "),
      (look.tags || []).join(" ")
    ];
    (look.items || []).forEach(function (item) {
      bits.push(item.role, item.original.brand, item.original.name, item.dupe.brand, item.dupe.name, item.note || "");
    });
    return bits.join(" ").toLowerCase();
  }

  function productHaystack(p) {
    return [p.brand, p.name, p.categoryLabel || "", p.category || "", p.vertical || ""].join(" ").toLowerCase();
  }

  function tokensOf(q) {
    return String(q || "").toLowerCase().split(/\s+/).filter(Boolean);
  }
  function hit(haystack, tokens) {
    for (var i = 0; i < tokens.length; i++) {
      if (haystack.indexOf(tokens[i]) === -1) return false;
    }
    return true;
  }

  function totalsOf(look) {
    var orig = 0, dupe = 0;
    (look.items || []).forEach(function (item) { orig += item.original.price; dupe += item.dupe.price; });
    return { orig: orig, dupe: dupe, save: Math.round((1 - dupe / orig) * 100) };
  }
  function fmtUSD(v) {
    var decimals = Number.isInteger(v) ? 0 : 2;
    return "$" + Number(v).toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  }
  function shortName(name) { return String(name || "").replace(/\s*\([^)]*\)\s*/g, "").trim(); }
  function cardName(look) {
    return look.celebrity ? shortName(look.celebrity) : (look.eyebrow || look.show || "Look");
  }

  function lookCardHtml(look) {
    var t = totalsOf(look);
    var img = typeof lookImageUrl === "function" ? lookImageUrl(look.image) : look.image;
    return '<a class="card" href="looks/' + esc(look.slug) + '.html" aria-label="' + esc(look.title) + ' — open look page">' +
      '<span class="card-media"><img src="' + esc(img) + '" alt="' + esc(look.alt) + '" width="895" height="1120" loading="lazy" decoding="async"></span>' +
      '<span class="card-body">' +
      '<span class="card-row card-row-top"><span class="card-name">' + esc(cardName(look)) + '</span><span class="card-from">from ' + fmtUSD(t.dupe) + '</span></span>' +
      '<span class="card-row card-row-bottom"><span class="card-scene">' + esc(look.show) + '</span><span class="card-save">Save ' + t.save + '%</span></span>' +
      '<span class="sr-only">' + esc(look.title) + ' · Original ' + fmtUSD(t.orig) + ' → dupe ' + fmtUSD(t.dupe) + '</span>' +
      '</span></a>';
  }

  function groupHtml(id, title, count, inner, note) {
    if (!count) return "";
    return '<section class="search-group" aria-labelledby="' + id + '">' +
      '<h2 class="search-group-title" id="' + id + '">' + esc(title) + ' <span>' + count + '</span></h2>' +
      (note ? '<p class="search-group-note">' + esc(note) + '</p>' : "") +
      inner + '</section>';
  }

  function linkList(items) {
    if (!items.length) return "";
    return '<div class="search-link-list">' + items.map(function (it) {
      return '<a href="' + esc(it.url) + '"><b>' + esc(it.label) + '</b>' +
        (it.meta ? '<span>' + esc(it.meta) + '</span>' : "") + '</a>';
    }).join("") + '</div>';
  }

  function renderPopular() {
    if (!popularEl) return;
    popularEl.innerHTML = '<span class="facet-row-label">Popular searches</span>' +
      POPULAR.map(function (q) {
        return '<a class="facet-chip" href="search.html?q=' + encodeURIComponent(q) + '">' + esc(q) + '</a>';
      }).join("");
  }

  function search(q) {
    var tokens = tokensOf(q);
    if (!tokens.length) return null;

    var looks = (typeof LOOKS !== "undefined" ? LOOKS : []).filter(function (look) {
      return hit(lookHaystack(look), tokens);
    });

    var products = allItems.filter(function (p) { return hit(productHaystack(p), tokens); });

    var celebCounts = {}, showCounts = {};
    (typeof LOOKS !== "undefined" ? LOOKS : []).forEach(function (look) {
      if (look.celebrity) celebCounts[look.celebrity] = (celebCounts[look.celebrity] || 0) + 1;
      if (look.show) showCounts[look.show] = (showCounts[look.show] || 0) + 1;
    });
    var celebs = Object.keys(celebCounts).filter(function (name) {
      return hit((name + " " + (LOOKS.filter(function (l) { return l.celebrity === name; }).map(function (l) { return l.show + " " + (l.character || "") + " " + l.title; }).join(" "))).toLowerCase(), tokens);
    }).sort(function (a, b) { return celebCounts[b] - celebCounts[a]; })
      .map(function (name) {
        return { label: name, meta: celebCounts[name] + (celebCounts[name] === 1 ? " look" : " looks"), url: "celebs/" + celebSlug(name) + ".html" };
      });

    var shows = Object.keys(showCounts).filter(function (name) {
      return hit(name.toLowerCase(), tokens);
    }).sort(function (a, b) { return showCounts[b] - showCounts[a]; })
      .map(function (name) {
        return { label: name, meta: showCounts[name] + (showCounts[name] === 1 ? " look" : " looks"), url: "shows/" + slugify(name) + ".html" };
      });

    var brandCounts = {};
    allItems.forEach(function (p) {
      var key = String(p.brand || "").trim().toLowerCase().replace(/’/g, "'");
      if (!key || EXCLUDE_BRANDS[key]) return;
      if (!brandCounts[p.brand]) brandCounts[p.brand] = { looks: {}, items: 0 };
      p.usedIn.forEach(function (s) { brandCounts[p.brand].looks[s] = 1; });
      brandCounts[p.brand].items += 1;
    });
    var brands = Object.keys(brandCounts).filter(function (name) {
      return hit(name.toLowerCase(), tokens);
    }).sort(function (a, b) { return brandCounts[b].items - brandCounts[a].items; })
      .map(function (name) {
        var n = Object.keys(brandCounts[name].looks).length;
        var slug = brandSlug(name);
        return { label: name, meta: n + (n === 1 ? " look" : " looks") + " · " + brandCounts[name].items + " products", url: "brands/" + slug + ".html" };
      });

    var facetHits = [];
    FACETS.forEach(function (group) {
      (group.items || []).forEach(function (it) {
        var hay = (it.label + " " + it.key + " " + group.label + " " + group.key).toLowerCase();
        if (hit(hay, tokens)) {
          facetHits.push({ label: it.label, meta: group.label + " · " + it.count + " looks", url: it.url });
        }
      });
    });

    return { looks: looks, products: products, celebs: celebs, shows: shows, brands: brands, facets: facetHits };
  }

  function render(q) {
    var query = String(q || "").trim();
    if (!query) {
      if (statusEl) statusEl.textContent = "Type a celebrity, brand, show, style or product — or start from a popular search.";
      var lookTotal = (typeof LOOKS !== "undefined" && LOOKS.length) ? LOOKS.length : 0;
      var browse = [
        { label: lookTotal ? "The lookbook — all " + lookTotal + " looks" : "The lookbook", url: "#looks" },
        { label: "Celebrities", url: "celebs/" },
        { label: "Shows & scenes", url: "shows/" },
        { label: "Brands", url: "brands/" },
        { label: "Shop by item", url: "items/" },
        { label: "All products A–Z", url: "products/" },
        { label: "Style edits — moods & seasons", url: "style/" },
        { label: "Skin concerns", url: "beauty/concern/" }
      ];
      resultsEl.innerHTML = groupHtml("sg-browse", "Browse the archive", browse.length, linkList(browse));
      document.title = "Search — SEOUL EDIT";
      return;
    }
    var res = search(query);
    document.title = "\u201C" + query + "\u201D — Search | SEOUL EDIT";
    if (titleEl) titleEl.textContent = "Search: " + query;
    var total = res.looks.length + res.products.length + res.celebs.length + res.shows.length + res.brands.length + res.facets.length;
    if (statusEl) {
      statusEl.textContent = total
        ? res.looks.length + " looks · " + res.products.length + " products · " + res.celebs.length + " celebrities · " + res.shows.length + " shows · " + res.brands.length + " brands for \u201C" + query + "\u201D"
        : "No matches for \u201C" + query + "\u201D — try a brand, a celebrity or a shorter word.";
    }
    if (!total) {
      resultsEl.innerHTML = '<div class="empty search-empty"><strong>Nothing matches that search yet</strong>Try a celebrity (Wonyoung, Jennie), a brand (Anua, COS), a show (Queen of Tears) or a product (lip tint, cushion, coat).</div>';
      return;
    }
    var parts = [];
    if (res.looks.length) {
      parts.push(groupHtml("sg-looks", "Looks", res.looks.length,
        '<div class="grid search-grid">' + res.looks.map(lookCardHtml).join("") + '</div>'));
    }
    if (res.products.length) {
      var prodItems = res.products.slice(0, 24).map(function (p) {
        return { label: p.brand + " " + p.name, meta: fmtUSD(p.priceUSD) + " · " + p.categoryLabel + " · " + p.usedIn.length + (p.usedIn.length === 1 ? " look" : " looks"), url: "products/" + p.slug + ".html" };
      });
      var prodNote = res.products.length > 24 ? "Showing 24 of " + res.products.length + " products — add a word to narrow the list." : "";
      parts.push(groupHtml("sg-products", "Products", res.products.length, linkList(prodItems), prodNote) +
        '<p class="hub-more"><a href="products/">All products A–Z →</a></p>');
    }
    if (res.celebs.length) parts.push(groupHtml("sg-celebs", "Celebrities", res.celebs.length, linkList(res.celebs)));
    if (res.shows.length) parts.push(groupHtml("sg-shows", "Shows & scenes", res.shows.length, linkList(res.shows)));
    if (res.brands.length) parts.push(groupHtml("sg-brands", "Brands", res.brands.length, linkList(res.brands)));
    if (res.facets.length) parts.push(groupHtml("sg-facets", "Style edits & concerns", res.facets.length, linkList(res.facets)));
    resultsEl.innerHTML = parts.join("");
  }

  function readQuery() {
    try {
      return new URLSearchParams(window.location.search).get("q") || "";
    } catch (e) {
      var m = /[?&]q=([^&]*)/.exec(window.location.search);
      return m ? decodeURIComponent(m[1].replace(/\+/g, " ")) : "";
    }
  }

  function syncUrl(q) {
    if (!window.history || !window.history.replaceState) return;
    var url = "search.html" + (q ? "?q=" + encodeURIComponent(q) : "");
    window.history.replaceState(null, "", url);
  }

  var initial = readQuery();
  input.value = initial;
  renderPopular();
  render(initial);

  var timer = null;
  input.addEventListener("input", function () {
    clearTimeout(timer);
    timer = setTimeout(function () {
      var q = input.value.trim();
      syncUrl(q);
      render(q);
    }, 120);
  });
})();
