/* ============================================================
   KEEP YOUR FACE — script.js
   ============================================================ */

/* -----------------------------------------------------------
   1) CHECKOUT URL — single source of truth.
   Replace the placeholder with your real checkout link.
   Every CTA on the page points here, and UTM / query params
   from the ad click are preserved and appended automatically.
   ----------------------------------------------------------- */
const CHECKOUT_URL = "https://pay.kiwify.com/Rd5pMa7";

/* Selling price (kept here so tracking events stay in sync with the page). */
const PRICE = 17.00;

/* -----------------------------------------------------------
   2) SOCIAL PROOF CONFIG (Block 2 + hero rating)
   Honest only. Leave REVIEW_COUNT as "—" until you have a real,
   verifiable number. RATING drives every star/number on the page.
   ----------------------------------------------------------- */
const RATING = "4.8";
const REVIEW_COUNT = "—"; // e.g. "1,240" once you have a real, verifiable count

/* -----------------------------------------------------------
   3) URGENCY CONFIG
   ⚠️ ONLY USE REAL URGENCY. DO NOT FAKE SCARCITY.
   Default: NO countdown — an honest "reason-why" (founding-reader
   launch price) is shown instead.
   To use a countdown, you MUST have a real deadline:
     set SHOW_COUNTDOWN = true and OFFER_DEADLINE to a real date/time.
   Never ship a fake resetting timer.
   ----------------------------------------------------------- */
const SHOW_COUNTDOWN = false;                  // true ONLY with a real deadline
const OFFER_DEADLINE = "2026-12-31T23:59:59";  // real end date/time when SHOW_COUNTDOWN is true

/* ===========================================================
   CTA WIRING — point every CTA at CHECKOUT_URL, preserve UTMs,
   and fire a conversion event on click.
   =========================================================== */
(function wireCTAs() {
  const incoming = window.location.search; // e.g. ?utm_source=meta&utm_campaign=...

  function buildCheckoutHref(base) {
    if (!base || base.indexOf("CHECKOUT-URL-HERE") !== -1) return base; // placeholder untouched
    if (!incoming) return base;
    // Append incoming query params without stripping any already on the base URL.
    const sep = base.indexOf("?") === -1 ? "?" : "&";
    return base + sep + incoming.substring(1);
  }

  const ctas = document.querySelectorAll("[data-cta]");
  ctas.forEach(function (el) {
    const href = el.getAttribute("href") || "";
    // Anchor links (#offer) stay as-is for smooth scroll; real checkout links get UTMs.
    if (href.charAt(0) !== "#") {
      el.setAttribute("href", buildCheckoutHref(CHECKOUT_URL));
    }
    el.setAttribute("data-checkout", CHECKOUT_URL);

    el.addEventListener("click", function () {
      /* ---- CONVERSION TRACKING PLACEHOLDER ----
         Fires a standard InitiateCheckout / conversion event.
         Uncomment once your pixels are installed (see <head>). */
      // if (window.fbq) { fbq('track', 'InitiateCheckout', { value: PRICE, currency: 'USD' }); }
      // if (window.gtag) { gtag('event', 'begin_checkout', { value: PRICE, currency: 'USD' }); }
      // if (window.dataLayer) { window.dataLayer.push({ event: 'initiate_checkout', value: PRICE, currency: 'USD' }); }
    });
  });
})();

/* ===========================================================
   SMOOTH SCROLL for in-page anchor CTAs (#offer, etc.)
   =========================================================== */
(function smoothAnchors() {
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      const id = a.getAttribute("href");
      if (id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    });
  });
})();

/* ===========================================================
   STICKY MOBILE CTA BAR — appears after the hero scrolls out.
   =========================================================== */
(function stickyBar() {
  const bar = document.getElementById("stickybar");
  const hero = document.querySelector(".hero");
  if (!bar || !hero) return;

  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        // Show bar once the hero is no longer intersecting (scrolled past).
        if (entry.isIntersecting) {
          bar.classList.remove("is-visible");
          bar.setAttribute("aria-hidden", "true");
        } else {
          bar.classList.add("is-visible");
          bar.setAttribute("aria-hidden", "false");
        }
      });
    }, { threshold: 0, rootMargin: "-80px 0px 0px 0px" });
    obs.observe(hero);
  } else {
    // Fallback: simple scroll check.
    window.addEventListener("scroll", function () {
      if (window.scrollY > hero.offsetHeight) {
        bar.classList.add("is-visible");
        bar.setAttribute("aria-hidden", "false");
      } else {
        bar.classList.remove("is-visible");
        bar.setAttribute("aria-hidden", "true");
      }
    }, { passive: true });
  }
})();

/* ===========================================================
   SCROLL REVEAL — fade + 12px rise on section entry.
   Respects prefers-reduced-motion (handled in CSS too).
   =========================================================== */
(function scrollReveal() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Tag sections for reveal.
  const targets = document.querySelectorAll(".section, .hero__frame, .offer-card");
  targets.forEach(function (el) { el.classList.add("reveal"); });

  if (reduce || !("IntersectionObserver" in window)) {
    targets.forEach(function (el) { el.classList.add("is-in"); });
    return;
  }

  const obs = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-in");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  targets.forEach(function (el) { obs.observe(el); });
})();

/* ===========================================================
   SOCIAL PROOF — populate rating + review count from config.
   =========================================================== */
(function socialProof() {
  document.querySelectorAll("[data-rating]").forEach(function (el) { el.textContent = RATING; });
  document.querySelectorAll("[data-review-count]").forEach(function (el) { el.textContent = REVIEW_COUNT; });
})();

/* ===========================================================
   URGENCY — honest only.
   Default: reason-why note stays; countdown stays hidden.
   Countdown runs ONLY when SHOW_COUNTDOWN is true AND OFFER_DEADLINE
   is a valid future date. Never a fake resetting timer.
   =========================================================== */
(function urgency() {
  const root = document.getElementById("countdown");
  const reason = document.getElementById("reasonwhy");
  if (!root) return;

  const end = new Date(OFFER_DEADLINE).getTime();
  const valid = SHOW_COUNTDOWN && !isNaN(end);

  if (!valid) {
    // keep honest reason-why; ensure countdown stays hidden
    root.hidden = true;
    return;
  }

  // real deadline → show countdown, hide the reason-why line
  root.hidden = false;
  if (reason) reason.hidden = true;

  const dEl = root.querySelector("[data-d]");
  const hEl = root.querySelector("[data-h]");
  const mEl = root.querySelector("[data-m]");
  const sEl = root.querySelector("[data-s]");
  if (!hEl || !mEl || !sEl) return;

  function pad(n) { return String(n).padStart(2, "0"); }

  function tick() {
    let diff = end - Date.now();
    if (diff < 0) diff = 0;
    const total = Math.floor(diff / 1000);
    const d = Math.floor(total / 86400);
    const h = Math.floor((total % 86400) / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    if (dEl) dEl.textContent = d;
    hEl.textContent = pad(h);
    mEl.textContent = pad(m);
    sEl.textContent = pad(s);
    if (diff === 0) { clearInterval(timer); }
  }

  tick();
  const timer = setInterval(tick, 1000);
})();

/* ===========================================================
   FOOTER YEAR
   =========================================================== */
(function footerYear() {
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
