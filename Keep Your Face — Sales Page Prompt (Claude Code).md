# CLAUDE CODE PROMPT — "Keep Your Face" Direct-Response Sales Page

> Paste everything below this line into Claude Code as your build instructions.
> The page must be written **in English (US)**. All UI text, comments, and copy in English.

---

## 0) YOUR ROLE & THE MISSION

You are a senior direct-response conversion designer + front-end engineer. Build a **single, long-form, mobile-first sales page** for a $12 digital ebook called **"Keep Your Face."** The page must be able to **sell on its own** (cold traffic from Meta/TikTok ads lands here) and follow a strict **14-block direct-response structure** (defined in §6).

The two emotional levers that must dominate the entire page:
1. **MENTAL RUMINATION** — the obsessive, daily, can't-stop-thinking-about-it loop of someone catching their reflection and fixating: *"Is my face aging? Do I look gaunt, hollow, tired, older? Is everyone noticing?"* Agitate this loop hard and often. Make the reader feel *seen*.
2. **THE RESULT** — the relief and the outcome: keeping the face they recognize, looking like *themselves* (rested, full, healthy — not "unwell"), and the quiet of finally **doing something** instead of just worrying. Future-pace this payoff repeatedly.

Use proven mental triggers throughout (§7). Keep it **honest and compliant** (§9) — this protects the business from refunds, chargebacks, ad-account bans, and legal risk. Honesty is also higher-converting for this audience.

---

## 1) PRODUCT, OFFER & FUNNEL CONTEXT

**Product:** *Keep Your Face* — a premium DIY ebook (PDF, ~19 pages) that teaches the **5-Layer Face-Saver Protocol** to protect facial appearance during fast weight loss on GLP-1 medications (the "Ozempic face" problem). The 5 layers: **Pace · Protein · Muscle · Plump · Protect.**

**Core promise:** Keep the weight off your *body* without losing the face you recognize — without fillers, clinics, or guesswork.

**Audience:** Primarily women 40–64 who are losing weight on a GLP-1 (Ozempic®, Wegovy®, Mounjaro®, Zepbound®). Many have never used cosmetic medicine. They are happy about the weight loss but increasingly **anxious about their face** — and they ruminate on it daily in the mirror, in photos, in video calls.

**The offer:**
- **Main product:** Keep Your Face — **$12** (anchored down from a "$27 value").
- **Order bump (on the checkout, not this page):** *The Face-Saver Toolkit* — +$11.
- **Upsell (post-purchase):** *STAY LEAN — The Muscle & Maintenance Method* — $27.
This page sells ONLY the $12 front-end. The bump/upsell happen on the checkout platform. The page's single job: get the click to checkout.

**Tone:** Warm, intelligent, reassuring, "smart friend who's a step ahead" — never shaming, never clinical-cold, never hype-scammy. Premium and calm, with urgency that feels real, not desperate.

---

## 2) THE BRAND DESIGN SYSTEM (match the ebook exactly)

This page must look like it came from the same premium brand as the ebook ("longevity-lab" aesthetic). Use these tokens.

**Color tokens (CSS variables):**
```
--ink:#212A20;        /* near-black green, body text */
--ink-soft:#5C6457;   /* muted captions */
--pine:#173A2E;       /* deep forest green, primary brand */
--pine-deep:#0E2A20;  /* darkest green, hero/footer bg */
--pine-soft:#2E5544;
--paper:#F0EEE5;      /* warm off-white page bg */
--bone:#F7F5ED;       /* lighter card bg */
--sage:#DCE6DA;       /* soft green accent */
--brass:#B5862F;      /* metallic gold — CTAs, accents, rules */
--brass-soft:#D7B873;
--clay:#A9573B;       /* warm terracotta, sparing accent */
--clay-tint:#F2E6DD;
--line:#D9D6C8;       /* hairline borders */
```
Primary CTA button = **brass (#B5862F)** background, white text, subtle gold glow on hover. Page background = `--paper`. Dark sections (hero, footer, "serious talk") = `--pine-deep` with bone/brass text.

**Typography (Google Fonts):**
- Headings / display: **Spectral** (serif), weights 300/400/600, use italics for emotional lines.
- Body / UI: **Hanken Grotesk** (sans), 400/500/600.
- Labels / eyebrows / price / mono accents: **IBM Plex Mono**, uppercase, letter-spacing ~0.14em.
Load via `<link>` from Google Fonts. Set `font-display:swap`.

**Visual language to reuse:**
- Thin **brass keyline frames** insetting dark panels (like the ebook covers).
- Faint concentric **contour-ring SVG** motif in dark sections (decorative, low opacity gold).
- Small mono "eyebrow" labels above headlines (e.g., `THE MIRROR PROBLEM`).
- Brass tick/short-rule accents before captions.
- Generous whitespace; calm, editorial rhythm; rounded-2px corners (subtle, not bubbly).

**Motion:** Tasteful scroll-reveal (fade + 12px rise) on section entry; never janky. Respect `prefers-reduced-motion`. Smooth-scroll anchor links.

---

## 3) TECH STACK & FILE STRUCTURE

- **Single self-contained, dependency-light build.** No framework/build step required.
- Files:
  - `index.html` — semantic, accessible, all sections.
  - `styles.css` — custom CSS using the tokens above (mobile-first, responsive).
  - `script.js` — sticky CTA bar, countdown timer, FAQ accordion, scroll-reveal, smooth scroll.
  - `/assets/` — images (see §10).
- **Mobile-first and fully responsive** (test 360px → 1280px). Most traffic is mobile.
- **Fast:** lazy-load below-the-fold images, compress, no heavy libraries. Target Lighthouse mobile performance ≥ 90.
- **Accessible:** real heading hierarchy, alt text, focus states, color contrast AA, buttons are `<a>`/`<button>` with aria-labels.
- One **`CHECKOUT_URL` constant** at the top of `script.js` (and as a data-attr) so every CTA points to the same configurable link. Default placeholder: `https://CHECKOUT-URL-HERE`.
- Insert clearly-commented **tracking placeholders**: Meta Pixel, Google Tag Manager / GA4, and a generic conversion event on CTA click. Do not invent IDs — leave `PASTE-PIXEL-ID`.
- SEO/meta: title, description, Open Graph + Twitter card tags, favicon slot.

---

## 4) CONVERSION ARCHITECTURE (apply across the whole page)

- **CTA repetition:** the buy button appears at least **5 times** down the page (after hero, after step-by-step, after the offer stack, after "serious talk", after FAQ) — every CTA identical in label, price, and destination.
- **Sticky mobile CTA bar:** a slim bottom bar appears after the user scrolls past the hero — shows price + "Get Instant Access" button. Dismissible-proof (stays).
- **One offer, one action.** No navigation menu that lets people leave. No external links except checkout, legal, and anchor jumps.
- **Friction-killers near every CTA:** "Instant download · Read today · 30-day money-back guarantee · Secure checkout."
- **Trust badges:** secure-checkout lock, guarantee seal, payment icons (placeholders ok).
- **Readability:** short paragraphs (1–3 lines), frequent subheads, bolded key phrases, lots of air. This is read on phones.

---

## 5) THE RUMINATION + RESULT MOTIF (the spine — use everywhere)

Weave a recurring **"the thought that won't leave you alone"** motif:
- Open multiple sections by voicing the intrusive thought in italics, e.g. *"You see it again in the elevator mirror…"*
- Use a repeated visual device: short italic, first-person rumination lines set apart (a styled `<blockquote class="rumination">` — pine italic, brass left-rule).
- Always pair the pain with the **result/relief** soon after (never leave them in the pain): the calm of looking like themselves, the end of the daily mental loop.
- Name the feeling precisely (not "ugly" — that's shaming and off-brand): *looking tired/hollow/older than you feel, not like yourself, like the weight loss "shows on your face."*

---

## 6) THE 14 BLOCKS (build in this exact order)

For each block: follow the **goal**, deploy the **triggers**, and use the **example copy** as the quality bar (rewrite/expand freely, keep it English, keep it honest).

### BLOCK 1 — "Sells On Its Own" (Hero)
**Goal:** If someone reads only this, they buy. Promise + rumination hook + CTA, above the fold.
**Triggers:** specificity, identification, curiosity, future-result.
**Layout:** dark `--pine-deep` hero with brass keyline frame + faint contour rings; eyebrow, big Spectral headline, subhead, 3 benefit ticks, primary CTA, trust strip, hero image (woman ~55 looking at her reflection / by window — use `assets/portrait.jpg`).
**Example copy:**
- Eyebrow: `FOR ANYONE LOSING WEIGHT ON A GLP-1`
- H1: **"You Didn't Lose the Weight Just to Watch It Show Up On Your Face."**
- Subhead: *"If you keep catching your reflection and thinking 'is it just me, or is my face looking older, thinner, more tired?' — you're not imagining it, and you're not being vain. It has a name, a cause… and a simple at-home protocol to stop it."*
- Ticks: ✓ Keep the face you recognize ✓ No fillers, clinics, or guesswork ✓ Read it today, start tonight
- CTA: **Get *Keep Your Face* — $12 →**
- Trust strip: `INSTANT DOWNLOAD · 30-DAY GUARANTEE · SECURE CHECKOUT`

### BLOCK 2 — Testimonials (social proof, early)
**Goal:** Borrow belief immediately after the promise.
**Triggers:** social proof, identification.
**Layout:** 3–4 testimonial cards (avatar, name, line). Star row.
**⚠️ COMPLIANCE:** Build the block with **clearly-marked placeholder testimonials** (e.g. label them `SAMPLE — REPLACE WITH REAL, VERIFIABLE CUSTOMER TESTIMONIAL`). **Do NOT publish fabricated reviews as if real** — that's an FTC violation and ad-policy violation. Leave a code comment instructing the owner to swap in real testimonials and add a "results vary" microcopy line. Use neutral avatar placeholders.
**Example placeholder copy (mark as sample):** *"I finally stopped obsessing over my reflection. Within a few weeks my face looked rested again — like me."* — *[Name], [age] · SAMPLE*

### BLOCK 3 — Main Latent Pain (agitate the rumination)
**Goal:** Make the reader feel deeply understood; agitate the daily mental loop.
**Triggers:** pain agitation, identification, "you're not alone."
**Layout:** light section, a `rumination` blockquote, then empathic prose, then a checklist "you know this feeling if…".
**Example copy:**
- *"It usually starts quietly. A photo someone tags you in. A video call where you don't recognize the person on the screen. The bathroom mirror at the wrong angle."*
- "And then the thought moves in and won't leave: **'My body's getting smaller… but my face is paying for it.'** You touch your cheeks. You tilt your chin up to see if it helps. You start avoiding the front-facing camera."
- "You're thrilled about the weight. But no one warned you that you might **grieve your own face** for it — and that the worrying would follow you all day."
- Checklist "This is for you if you've caught yourself…": studying your jawline in photos · feeling like you look *tired or older than you feel* · being told you look 'gaunt' or 'sick' (and hating it) · wondering if it's permanent · googling 'Ozempic face' at midnight.

### BLOCK 4 — Transition: Pain → Solution
**Goal:** Relief + reframe. It's not your fault, it's not vanity, and it's fixable.
**Triggers:** mechanism/"aha", hope, authority-by-logic.
**Example copy:**
- "Here's what no one told you: this isn't aging, and it isn't in your head. When weight comes off fast, you lose it everywhere — including the **fat, muscle, and collagen that hold your face up.** Same loss, just on your cheeks instead of your waist."
- "Which means the fix isn't a $900 syringe or 'just live with it.' It's **giving your face the same support you're giving your body** — on purpose, at home, starting now."
- "That's exactly what *Keep Your Face* is: a calm, 5-step protocol to mitigate the damage while you keep losing — so you can stop ruminating and start **doing something about it tonight.**"

### BLOCK 5 — Step-by-Step of the Solution
**Goal:** Show the mechanism — the 5-Layer Face-Saver Protocol — so it feels real, simple, doable.
**Triggers:** clarity, "easy", logic, future-pacing each layer's payoff.
**Layout:** 5 numbered layer cards (Pace · Protein · Muscle · Plump · Protect), each: short what + why + the result it buys.
**Example copy (per layer, 1–2 lines each):**
1. **Pace** — control how fast you lose (with your prescriber) so your face can keep up. *The single highest-leverage move.*
2. **Protein** — feed the scaffolding your face is built on, so it stays full, not hollow.
3. **Muscle** — short strength work that tells your body to hold the support structure, not burn it.
4. **Plump** — hydrate and rebuild from the inside so skin looks fuller, not deflated.
5. **Protect** — the few proven actives (and the one non-negotiable) that defend the skin itself.
- Close: "Five layers. Done at home. No clinic, no needles, no guesswork — and you'll know exactly what to do by the last page."

### BLOCK 6 — Everything You Receive + Bonuses
**Goal:** Stack the value; make $12 feel like a steal.
**Triggers:** value stacking, specificity, bonus/reciprocity.
**Layout:** product mockup image + itemized deliverables with mini-descriptions; then a "and you also get" bonus list.
**Example items:** The full 5-Layer protocol · the face-zone map · the 7-day quick-start · the daily checklist · the buy-it-once shopping list · the "what to ask your prescriber" script. **Bonuses:** the printable 5-layer cards, the AM/PM skincare card. (Keep honest to what the ebook contains.)

### BLOCK 7 — Who It's For (and not for)
**Goal:** Qualify + deepen identification; gentle exclusion increases desire.
**Triggers:** identification, exclusivity.
**Layout:** two columns — "This is for you if…" / "This isn't for you if…".
**For you if:** you're on (or starting) a GLP-1 · you've noticed facial changes · you want a DIY plan before spending on clinics · you'd rather prevent than repair.
**Not for you if:** you want a magic overnight cure · you expect to skip the simple daily steps · you're looking for medical/dosing advice (this isn't that).

### BLOCK 8 — Price Anchoring
**Goal:** Crush the price by comparison BEFORE revealing it.
**Triggers:** anchoring, loss aversion, contrast.
**Example copy:** "One dermatology consult: $200–$400. A single round of filler: $600–$1,200, redone twice a year. Doing nothing: you keep ruminating — and keep losing the support while you wait." → "*Keep Your Face* gives you the prevention playbook for less than a tube of eye cream."

### BLOCK 9 — Value + Buy Button (primary offer reveal)
**Goal:** Reveal price, stack guarantee + urgency, drive the click.
**Triggers:** anchoring (was/now), risk reversal, urgency, command.
**Layout:** offer card — crossed-out "$27 value", big **$12** in mono, CTA button, guarantee seal, urgency line, payment/trust icons.
**Example copy:** "Normally $27. **Today: $12.** Instant download. **30-Day 'Love Your Face' Guarantee** — read it, use it, and if it's not for you, email us for a full refund, no questions. You risk nothing but the worrying." Urgency: honest launch/limited-time framing (see §8). CTA: **Yes — I Want *Keep Your Face* ($12) →**

### BLOCK 10 — Serious Talk (heart-to-heart close)
**Goal:** Emotional, honest, direct future-pacing of both paths.
**Triggers:** future pacing (cost of inaction vs relief of action), identity, empathy.
**Layout:** dark `--pine-deep` section, intimate tone, a final rumination line resolved.
**Example copy:**
- "Let's be honest with each other for a second. Nothing changes if you close this tab. Tomorrow you'll catch your reflection again, and the same thought will be waiting: *'Is it getting worse?'*"
- "Or — for the price of lunch — you decide tonight to actually **do something.** You follow five simple steps. And in a few weeks you look in that same mirror and see someone rested, full, and unmistakably **you.** The thought finally goes quiet."
- "You worked too hard for this body to feel worse about the face in the mirror. Keep both."

### BLOCK 11 — Authority / Why Trust This
**Goal:** Justify belief without fake credentials.
**Triggers:** authority, honesty, evidence.
**⚠️ COMPLIANCE:** Do **not** invent a doctor, fake MD, or fabricated credentials. Build authority on the **method**: grounded in published science on rapid-weight-loss body composition and skin; honest ("mitigation, not a miracle"); aligned with what dermatologists and dietitians actually recommend; clear about its limits and when to see a board-certified pro. Imprint: **"Stay Lean Press."**
**Example copy:** "This isn't hype or a hack. It's the boring, evidence-based fundamentals — protein, muscle, hydration, skin protection, sensible pacing — organized into a protocol you'll actually follow. We're honest about what it can and can't do, and we'll always tell you when something belongs with your doctor."

### BLOCK 12 — Value + Buy Button (repeat the offer)
**Goal:** Second full offer block for the now-convinced reader.
Identical offer card + CTA as Block 9, with a one-line recap of what they get and the guarantee.

### BLOCK 13 — FAQ (objection handling)
**Goal:** Remove every last doubt.
**Triggers:** objection handling, risk reversal.
**Layout:** accordion. Cover: *Is this medical advice?* (no — educational; consult your prescriber) · *Will it work for me?* · *Do I have to stop or change my medication?* (no — never adjust meds on your own; pacing is a conversation with your prescriber) · *Is it safe / is it just skincare?* · *How do I get it?* (instant download) · *What if I don't like it?* (30-day refund) · *Is checkout secure?* · *I've never used skincare — is it complicated?* (no).

### BLOCK 14 — Footer
**Goal:** Compliance + close.
**Contents:** required disclaimers (§9), Terms / Privacy / Refund links (placeholders), trademark disclaimer, "results vary" line, copyright **© Stay Lean Press**. Muted, small, dark or paper footer.

---

## 7) MENTAL TRIGGERS TO WEAVE THROUGHOUT
Identification ("that's me") · Pain agitation (the rumination loop) · Future pacing (relief + result) · Loss aversion (keep losing support while you wait) · Anchoring & contrast (clinics/fillers vs $12) · Social proof (testimonials — real only) · Authority (method + honesty) · Risk reversal (guarantee) · Urgency/scarcity (honest only) · Specificity (numbers, exact steps) · Reciprocity (bonuses) · Curiosity (open loops into the next section) · Identity ("look like yourself again") · Command/CTA clarity ("Yes — I want…").

## 8) OFFER / PRICE / GUARANTEE / URGENCY
- Price: **$12** (anchor "$27 value", show strike-through).
- Guarantee: **30-Day money-back**, friendly name ("Love Your Face Guarantee").
- Urgency: keep it **honest** — use a launch/limited-time price framing and an optional **countdown timer** (config constant for end time). Add a code comment: *"Only use real urgency. Do not fake scarcity."* If owner has no real deadline, the timer can be a recurring daily-reset 'today's price' device — comment that this must reflect a genuine policy.
- Single CTA destination: `CHECKOUT_URL`.

## 9) COMPLIANCE & SAFETY GUARDRAILS (NON-NEGOTIABLE)
Bake these in; they protect the business:
- **Educational, not medical advice.** Add a visible disclaimer near first CTA and in footer. "Consult your prescriber/physician." Nothing here treats, cures, or prevents disease.
- **No medication dosing/taper instructions.** "Pace" = lifestyle + *talk to your prescriber*; never tell users to change meds.
- **No miracle/cure/guaranteed-result claims.** Frame as *mitigation/support*, "results vary."
- **No fabricated testimonials, no fake before/afters, no fake authority/MD.** Placeholders only, clearly labeled for the owner to replace with real, verifiable proof + disclosures.
- **Trademarks:** reference GLP-1 brands factually with ® (Ozempic®, Wegovy®, Mounjaro®, Zepbound®) and include a footer line: *"Not affiliated with, endorsed by, or sponsored by the makers of these medications."* Don't use them in a way implying endorsement; prefer "GLP-1 medications" in headlines.
- **Health-positive, no body-shaming, no disordered-eating cues.** Frame as "look like yourself / not unwell," never "ugly/fat." No calorie-restriction prescriptions.
- **Honest urgency only.** No deceptive countdowns or fake stock counts.
- Keep all of the above as **visible microcopy + a footer disclaimer block**, and as code comments where relevant.

## 10) ASSETS
- Use the brand photo `assets/portrait.jpg` (woman ~55 by a window, muted earthy/forest palette) for hero + a mid-page band. *(I will provide brand images; if absent, use tasteful placeholders with the same mood and leave clearly-named slots.)*
- Generate/placeholder: product **mockup** (ebook cover on a device/3D), **guarantee seal** (brass circular badge), **payment/security icons**, neutral **testimonial avatars**. Name them clearly in `/assets/` and comment where to replace.
- Match all imagery to the palette (deep greens, warm beige, brass). No stocky/cheesy photos.

## 11) TRACKING & INTEGRATION
- `CHECKOUT_URL` constant (top of `script.js` + `data-checkout` on buttons).
- Commented **Meta Pixel** + **GA4/GTM** snippets in `<head>` with `PASTE-PIXEL-ID` placeholders.
- Fire a standard **`InitiateCheckout`/conversion** event on every CTA click.
- UTM-safe: don't strip query params when redirecting to checkout (append them).

## 12) ACCEPTANCE CRITERIA (QA before done)
- [ ] All **14 blocks** present, in order, labeled with HTML comments `<!-- BLOCK 1: ... -->`.
- [ ] Rumination motif appears in Blocks 1, 3, 10 (min) via styled `rumination` quotes.
- [ ] ≥ 5 identical CTAs + working **sticky mobile CTA bar**.
- [ ] Fully responsive 360→1280px; no overflow; tap targets ≥ 44px.
- [ ] Brand tokens + 3 fonts applied; looks like the ebook brand.
- [ ] FAQ accordion, countdown, scroll-reveal, smooth-scroll all work; `prefers-reduced-motion` respected.
- [ ] All compliance disclaimers + trademark line + "results vary" present; testimonials clearly marked as samples.
- [ ] `CHECKOUT_URL` + pixel placeholders in place; CTAs point to it and preserve UTMs.
- [ ] Lighthouse mobile: performance ≥ 90, accessibility ≥ 95.
- [ ] No console errors. Images lazy-loaded + alt text.

## 13) OUTPUT
Build the files, then give me: (1) a one-paragraph summary of choices, (2) the list of every placeholder I must replace before launch (CHECKOUT_URL, pixel IDs, real testimonials, mockup/seal images, legal links, urgency policy), and (3) how to preview locally.

**Now build the complete page.**
