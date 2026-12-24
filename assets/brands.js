/* ==========================================================================
   SEOUL EDIT — /brands/ directory: instant search + sticky A–Z jump bar.
   The full 419-brand A–Z list is already in the static HTML (crawlable and
   usable with JavaScript off); this file only filters what is on the page,
   counts the matches and dims letters that have no results.
   ========================================================================== */
(function () {
  "use strict";

  var input = document.getElementById("brand-search");
  var clearBtn = document.getElementById("brand-search-clear");
  var resultEl = document.getElementById("brand-result");
  var emptyEl = document.getElementById("brand-empty");
  var emptyTerm = document.getElementById("brand-empty-term");
  var emptyReset = document.getElementById("brand-empty-reset");
  var topSection = document.getElementById("brand-top");
  var azLinks = Array.prototype.slice.call(document.querySelectorAll("#brand-az a[data-letter]"));
  var sections = Array.prototype.slice.call(document.querySelectorAll(".brand-letter[data-letter]"));
  if (!input || !sections.length) return;

  var TOTAL = 0;

  // Normalise for matching: fold accents (L'Oréal → l'oreal), lower-case, collapse spaces.
  function fold(value) {
    return String(value == null ? "" : value)
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .toLowerCase().replace(/\s+/g, " ").trim();
  }

  // Punctuation-free form so "mac" finds M.A.C, "elf" finds e.l.f.,
  // "manyo" finds ma:nyo and "loreal" finds L'Oréal Paris.
  function compact(value) {
    return fold(value).replace(/[^a-z0-9]+/g, "");
  }

  // Cache each brand's searchable name once.
  sections.forEach(function (section) {
    var links = section.querySelectorAll(".brand-letter-grid a");
    section._links = Array.prototype.slice.call(links);
    section._links.forEach(function (a) {
      var name = a.getAttribute("data-name") || a.textContent;
      a._search = fold(name);
      a._compact = compact(name);
    });
    TOTAL += section._links.length;
  });

  function apply() {
    var raw = input.value;
    var tokens = fold(raw).split(" ").filter(Boolean);
    var filtering = tokens.length > 0;
    var shown = 0;
    var letterHas = {};

    sections.forEach(function (section) {
      var letter = section.getAttribute("data-letter");
      var original = Number(section.getAttribute("data-count")) || section._links.length;
      var sectionShown = 0;

      section._links.forEach(function (a) {
        var hit = !filtering || tokens.every(function (t) {
          var c = t.replace(/[^a-z0-9]+/g, "");
          return a._search.indexOf(t) !== -1 || (c && a._compact.indexOf(c) !== -1);
        });
        a.hidden = !hit;
        if (hit) sectionShown += 1;
      });

      section.hidden = sectionShown === 0;
      letterHas[letter] = sectionShown > 0;

      var countEl = section.querySelector(".brand-letter-count");
      if (countEl) {
        if (!filtering || sectionShown === original) {
          countEl.textContent = original + (original === 1 ? " brand" : " brands");
        } else {
          countEl.textContent = sectionShown + " of " + original;
        }
      }
      shown += sectionShown;
    });

    azLinks.forEach(function (a) {
      var has = !!letterHas[a.getAttribute("data-letter")];
      a.classList.toggle("is-empty", !has);
      if (has) {
        a.removeAttribute("aria-disabled");
        a.removeAttribute("tabindex");
      } else {
        a.setAttribute("aria-disabled", "true");
        a.setAttribute("tabindex", "-1");
      }
    });

    if (topSection) topSection.hidden = filtering;

    if (resultEl) {
      resultEl.textContent = filtering
        ? shown + " of " + TOTAL + (TOTAL === 1 ? " brand" : " brands") + " for \u201C" + raw.trim() + "\u201D"
        : TOTAL + " brands \u00B7 A\u2013Z";
    }

    if (emptyEl) {
      emptyEl.hidden = shown !== 0;
      if (emptyTerm) emptyTerm.textContent = raw.trim();
    }
    if (clearBtn) clearBtn.hidden = !raw;

    // Inline (non-JS) anchors point at #letter-*; when filtering they still jump
    // to the visible section, so hrefs stay as rendered.
  }

  function reset() {
    input.value = "";
    apply();
    input.focus();
  }

  input.addEventListener("input", apply);
  input.addEventListener("search", apply);
  input.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && input.value) {
      input.value = "";
      apply();
    }
  });
  if (clearBtn) clearBtn.addEventListener("click", reset);
  if (emptyReset) emptyReset.addEventListener("click", reset);

  // Empty letters should not swallow a jump click.
  azLinks.forEach(function (a) {
    a.addEventListener("click", function (event) {
      if (a.classList.contains("is-empty")) event.preventDefault();
    });
  });

  // Keep the sticky A–Z bar directly under the sticky masthead and lets
  // letter sections scroll clear of both bars. Other pages set --header-h from
  // assets/app.js; hub pages do not load it, so measure here.
  var header = document.querySelector(".site-header");
  var az = document.getElementById("brand-az");
  function measure() {
    if (header) document.documentElement.style.setProperty("--header-h", header.offsetHeight + "px");
    if (az) document.documentElement.style.setProperty("--brand-az-h", az.offsetHeight + "px");
  }
  measure();
  window.addEventListener("resize", measure);
  window.addEventListener("load", measure);

  // Deep link: /brands/?q=cos
  try {
    var q = new URLSearchParams(window.location.search).get("q");
    if (q) input.value = q;
  } catch (err) { /* very old browsers: ignore */ }

  apply();
})();
