# Portfolio repositioning: design

Date: 2027-01-01 · Owner: Arpit Dwivedi · Status: approved direction, pending doc review

## 1. Intent and the why

The site exists to win **remote, part-time iOS contract work** (20+ h/week) from international
startups, SaaS companies, founders and agencies. Nearly every visitor arrives from a **cold email,
a LinkedIn message, or a referral link**, and gives the page 30–60 seconds.

Success = that visitor concludes: *"This developer has worked on real products, understands complex
iOS engineering, can take ownership, and could be a reliable addition to our team"* — and clicks
**Discuss your project**.

The current site (already dark/glass, refreshed in PR #1) looks fine but persuades weakly: it leads
with a tech-stack line, its hero metrics undersell or over-attribute, "Selected work" is a list of
topics rather than projects, and a skills badge wall duplicates the About section. Arpit's real
evidence (contributions PDF, watchlist deck, RCAs) is far stronger and barely used.

## 2. Goals, non-goals, anti-goals

**Goals**
- Lead with *what I fix / build* and proof, not technologies.
- 3–4 case studies in **Problem → My role → Approach → Outcome** form, with real, measured numbers.
- Build credibility *before* the ask; single, clear primary CTA repeated at natural points.
- Premium Apple-inspired dark design; excellent on mobile (most cold-email clicks are on phones).
- Keep accessibility, SEO, and performance at least as good as today.

**Non-goals**
- No blog, CMS, dark/light toggle, contact form backend, or analytics vendor.
- No separate case-study routes (see Approaches).
- No rebuild of the stack (Vite + React + TS + Tailwind + shadcn stays).

**Anti-goals (failure even if it "works")**
- Reads like a freelancer-marketplace profile on the homepage (rates/availability above Contact).
- Any invented metric, responsibility, or technology.
- Any **Ajaib-internal detail**: ticket IDs, class/module names, colleague names, experiment keys,
  crash counts, server/infra limits, internal business KPIs.
- A badge wall of technologies.
- Internship presented as experience (there was none: Bobble AI was the first full-time role).

## 3. Constraints

- **Confidentiality rule (Arpit, 2027-01-01):** name Ajaib; describe work at the level a user would
  see it plus the engineering decision; engineering metrics allowed; no internal names.
- **Hosting:** GitHub Pages at `/MyPortfolio/`, `BrowserRouter` with `basename` (`src/App.tsx:16`),
  no SPA 404 fallback. Deploy via `.github/workflows/deploy.yml` (Node 24, `npm ci`, `vite build`).
- **No new runtime dependencies.** Use existing Tailwind, `tailwindcss-animate`, Radix primitives
  already in `package.json` (Collapsible/Accordion), `lucide-react`.
- Respect `prefers-reduced-motion` for every animation.
- Contact email stays `arpitdwivedi2611@gmail.com` (as on the current site and résumé).

## 4. Approaches considered (implementation)

| Approach | Trade-off | Decision |
|---|---|---|
| **A. Single page, inline expandable case studies** | One scroll keeps the cold visitor in flow; summary visible, depth on demand; no routing risk on GitHub Pages | **Chosen** (builder's call, stated to Arpit) |
| B. Homepage + `/work/:slug` routes | Better SEO/shareability per case study, but deep links 404 on GitHub Pages refresh without a `404.html` redirect hack | Rejected for now; revisit if case studies get long |
| C. Case studies hosted externally (Medium/GitHub) | Zero build effort but sends the visitor away at the moment of judgement | Rejected |

Content approach decided with Arpit: **Option 1 — name Ajaib, user-level detail, no internal names.**

## 5. Page structure (decided)

Order follows the visitor's questions: *who → what can you do for me → prove it → how do you work →
background → how do I hire you.*

### 5.1 Navigation
Sticky pill nav (keep current form). Items: **Work · Services · Approach · Experience · Contact**.
Right side: primary button **Let's talk** (scrolls to Contact) replacing the Resume button; Résumé
moves into Experience and Contact as a secondary link.

### 5.2 Hero — who, and what I fix
- Eyebrow: `Senior iOS Engineer · Independent contractor` (title wording pending Q2 in §8).
- Headline direction: **"I build and fix the hard parts of iOS apps."** (builder may refine; must stay
  outcome-led, ≤ 9 words.)
- Subline: currently building the iOS app at **Ajaib**, Indonesia's multi-asset investment platform —
  live prices, portfolio, app architecture; previously on-device ML keyboards at **Bobble AI**.
- CTAs: primary **Discuss your project** → Contact; secondary **See the work** → Work.
- Proof strip (3 items, all owned by Arpit, replaces the current 93% / 99.5% / 100% card):
  1. **4.3 → 1.1** SwiftUI recomputations/s on a live-price list (−75%)
  2. **0 failures in 1,500 runs** after fixing a cold-launch crash
  3. **4% → 85%** unit-test coverage on a feature module
- Small line: `Remote · India (IST) · overlaps EU mornings / US evenings` — builder to keep factual.

### 5.3 Services — "How I can help"
Three engagement types, each mapped to client pain and linked to a case study:
1. **Own a feature end to end** — from API contract to shipped UI, behind flags, with tests.
   → Home rebuild, personalised navigation.
2. **Stabilise and speed up an existing app** — crashes, hangs, janky scrolling, test coverage.
   → Launch-crash RCA, live-list performance.
3. **Real-time and data-heavy screens** — live prices, WebSockets, lists that stay smooth under load.
   → Live prices case study.
Optional fourth line (not a card): **On-device ML** — prediction/autocorrection models on iOS (Bobble).

### 5.4 Work — case studies (the core)
Each card shows collapsed: title, one-line problem, 2–3 outcome numbers, tags.
Expanded: **The problem · My role · What I did (decisions) · Outcome**.
Facts below are the only allowed source material (from the contributions PDF, watchlist deck and
viewport report); wording is the builder's.

**CS1 — Live prices that stay smooth (Ajaib, Home watchlist)**
- Problem: the new Home's watchlist stuttered while scrolling live prices; the real-time service
  allows a limited number of live subscriptions per connection and the old "subscribe to everything"
  approach would have needed roughly double.
- Role: led the iOS side; socket-layer hardening done together with the platform engineer (unnamed).
- Decisions: profiled before guessing (Instruments showed ~85% of hitches were CPU, mostly SwiftUI
  re-computation, not GPU drawing); gave the view only the state it draws; one pure diffing function
  so screens send only added/removed subscriptions; subscribe only to rows on screen plus one row of
  look-ahead; a short grace period so a fling down and back costs nothing; identify rows by id, not
  position, so late events can't drop a row the user is looking at.
- Outcomes: 4.3 → 1.1 body recomputations/s (−75%); subscriptions held mid-scroll 18 → 14–15;
  0 when the list is off screen; new rows live *before* they appear (was 430–520 ms late);
  0 dropped messages at 43 msgs/s in a stress test.
- Also: moved live prices across Home, watchlists and asset screens to a new real-time service one
  screen at a time, each behind its own switch with the old path as fallback.

**CS2 — Rebuilding a core screen without risking it (Ajaib, new Home)**
- Problem: the old Home was one very large screen with two dozen tightly coupled sections reloaded
  by position; changing it was risky.
- Role: designed and built the new Home from prototype to QA sign-off.
- Decisions: a new screen instead of a refactor, shipped behind an experiment so the old Home stays
  as a zero-risk fallback; each section owned by the team that owns the feature; reused the in-house
  collapsing-header engine instead of adding a library; explicit page activate/deactivate so cached
  pages stop live updates; fixed two defects in the shared scroll engine behind a switch other screens
  can opt into.
- Outcomes: fast drags that failed almost every time now succeed 84% of the time; three
  "prices stop updating" bugs caught before release.
- Also (same area): personalised bottom navigation editor + sync design (server order wins, edits
  never reshuffle the live bar mid-session).

**CS3 — A crash nobody could reproduce (Ajaib, cold launch)**
- Problem: a crash at app launch affecting real users after a release; not reproducible locally.
- Decisions: traced it to a data race (a background callback reading shared app setup while the main
  thread was still writing it); reproduced deterministically with Thread Sanitizer and a stress test
  (30/30) before changing code; fixed with a lock; kept both as regression tests.
- Outcome: **0 failures in 1,500 trial runs**; fix shipped in the next release. (No crash counts.)

**CS4 — One tap hides every balance (Ajaib, app-wide privacy)**
- Problem: users wanted to hide balances in public; dozens of screens across two apps each showed
  amounts their own way.
- Decisions: one source of truth for the hidden/visible state; one masking rule (keeps currency
  symbol, sign and percentages, hides only the amount); shared components so a screen adopts it by
  using a component; **fails closed** (if wiring is missing, amounts stay hidden); amounts also
  masked in session-replay tooling; shipped as ~15 small reviewable changes on one foundation.
- Outcome: covers Home, Portfolio, trading and account screens across both apps (in QA at time of
  writing — builder must phrase status truthfully, see §8 Q4).

**Bobble AI (compact, in Experience rather than a full case study unless Arpit adds detail):**
on-device word prediction and autocorrection model integrated into the custom keyboard
(TensorFlow Lite → Core ML, no server round-trip); custom keyboard SDK distributed via Swift
Package Manager to 5+ enterprise client apps; crash-free users 68% → 93% and sessions 92% → 99.5%;
in-app LLM chatbot over REST.

**Also listed (small link row, not a card):** TCA Handbook on GitHub.

### 5.5 Approach — "How I work"
Four short principles, each with its proof in one line:
- **Root cause before code** — reproduce with sanitizers, stress tests or instrumentation first.
- **Ship safely** — big changes behind flags/experiments with a working fallback.
- **Measure before and after** — numbers, not "seems fine on my device".
- **Leave it documented** — written root-cause notes and tests so fixes stay fixed.
Plus a client-facing line on working style: written updates, async-friendly, clear estimates.

### 5.6 Experience
Compact timeline:
- **Ajaib** — title per §8 Q2 · Oct 2025 – Present · Remote (Indonesia). 3–4 user-level bullets.
- **Bobble AI** — iOS Developer · start per §8 Q1 – Sep 2025 · Gurugram. Bullets above.
- Education line: B.Tech CSE, Lovely Professional University.
- Links: Résumé (PDF), LinkedIn, GitHub.

### 5.7 Contact / Hire me (only place for commercial details)
- Headline: **Let's work together.** / supporting line about bringing Arpit onto a feature, an
  existing codebase, or a reliability problem.
- Engagement facts: remote worldwide · part-time, 20+ h/week · project or ongoing · time-zone overlap.
- Rate: **$20–30/hour** shown as Arpit requested (see §8 Q3 — recommendation to reconsider).
- "What to send me": product, current stage, what you need help with, timeline.
- Primary **Email me** (mailto with prefilled subject), copy-email button (keep), LinkedIn.

### 5.8 Footer
Name, one-line positioning, icons, © year. Remove "Built with React…" filler.

## 6. Visual design direction (decided at direction level)

- Keep dark premium surfaces; refine rather than replace the current tokens in `src/index.css`.
- Typography-led hierarchy: large tight-tracked headings, generous line height, restrained colour
  (slate scale + one blue→violet accent gradient for emphasis only).
- Ambient lighting: soft radial gradients / subtle noise or grid pattern in the hero and section
  transitions; restrained glass (blur only on nav and cards).
- Motion: fade/slide-in on scroll via IntersectionObserver + CSS (no animation library),
  collapsible transitions, hover lift; all disabled under `prefers-reduced-motion`.
- Case-study outcome numbers set large as the visual anchor of each card.
- Fix existing class bugs: `bg-slate-900/70/5`, `bg-slate-900/70/90` (invalid double opacity),
  light `divide-slate-100` / `bg-slate-200` on dark surfaces, `theme-color #ffffff`.

## 7. SEO, accessibility, performance

- Update `<title>`, meta description, OG/Twitter text to the new positioning; add `og:image`
  (static 1200×630 PNG in `public/`) and JSON-LD `Person` schema.
- Semantic landmarks (`header`, `main`, `section` with `aria-labelledby`), one `h1`, visible focus
  rings, keyboard-operable collapsibles, AA contrast on all text (current `text-slate-500` body copy
  on near-black is borderline — raise it).
- Remove unused `src/App.css`, unused `hero-bg.jpg` import if unreferenced; no new heavy assets.
- Fix `NotFound` link to respect the base path.
- Verify with `npm run build`, `npm run lint`, and a manual check at 375 / 768 / 1280 widths.

## 8. Owner decisions (Arpit, 2027-01-01)

1. **Bobble AI: 2023 – Sep 2025**, full-time after graduating. No "4+ years" claim anywhere on the
   site (≈3.5 years); prefer no years-of-experience number at all.
2. **Ajaib title: Senior iOS Developer** (official). Hero eyebrow "Senior iOS Engineer" is consistent.
3. **Contact does not mention the full-time role.** Ajaib shows as "Present" in Experience only;
   Contact lists availability (remote, part-time, 20+ h/week) without commentary.
4. **Rate: "Rates on request."** No number on the page. (Overrides the original brief's $20–30.)
5. Hide-balance status and résumé handling: see §8a defaults.

## 8a. Resolved after doc review (builder's calls unless marked)

- **Tags = public technologies and techniques** (SwiftUI, TCA, RxSwift, Instruments, Thread
  Sanitizer, WebSockets, Centrifugo, Core ML, SPM). Public open-source tools are not "internal
  names". Internal module/class names, tickets and experiment keys remain banned.
- **Existing Ajaib claims kept** (from Arpit's own résumé): unified multi-asset buy drawer,
  financial-glossary and Portfolio migration UIKit → SwiftUI/TCA, move to a Centrifugo real-time
  layer, fuzzy search. **Dropped:** "83.90% vs 81.30% conversion" and "MTU/MAU 41%" (employer KPIs).
- **4% → 85% coverage** = Ajaib Watchlist revamp module (contributions PDF p.4). Add a compact
  **CS5 "Watchlist revamp"** line inside CS1's "Also" block *and* as an Experience bullet, so the
  hero number is backed on the page.
- **Bobble crash-free numbers** (68% → 93% users, 92% → 99.5% sessions) shown *with* baseline, as
  "improved", matching the résumé. **"100% DAU growth" and "20% retention" dropped** (shared
  outcome, can't be attributed).
- **Hide-balance status:** phrase as "designed and built … across both apps" with no claim of full
  rollout, unless Arpit confirms it shipped.
- **Time-zone line:** state only `India · IST (UTC+5:30)` plus "async-friendly, overlap with
  European and Asia-Pacific working hours". No "US evenings" claim unless Arpit confirms.
- **Résumé link:** hidden by default until Arpit supplies a cleaned PDF (no phone number, no employer
  KPIs); `public/resume.pdf` is then replaced. One constant toggles the link.

## 9. Left to the builder

Exact copy wording within the facts above; component breakdown; spacing/colour fine-tuning within
§6; animation details; whether Services and Approach share one section on mobile; og:image design.
