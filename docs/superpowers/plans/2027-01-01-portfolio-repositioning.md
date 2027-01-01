# Portfolio Repositioning Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the portfolio's content and layout into a conversion-focused, single-page site for international iOS contract clients, per the approved spec.

**Architecture:** All copy and facts move into one typed content module (`src/content/site.ts`) that section components render. Sections are re-ordered to Hero → Services → Work → Approach → Experience → Contact. Motion uses one IntersectionObserver hook plus CSS, gated by `prefers-reduced-motion`.

**Tech Stack:** Vite 5, React 18, TypeScript, Tailwind 3, shadcn/ui (Radix Collapsible), lucide-react. No new dependencies.

**Spec:** `docs/superpowers/specs/2027-01-01-portfolio-repositioning-design.md`

## Global Constraints

- No new runtime or dev dependencies in `package.json`.
- Name Ajaib; no ticket IDs (`SHS-`, `SPC-`, `SS-`), internal class/module names, colleague names (William, Gilang, Rifqi, Vincentius), experiment keys, crash counts, server limits, or employer KPIs (`83.90`, `81.30`, `41.0%`, `MTU`).
- No "100% DAU", no "20% retention", no "4+ years", no dollar rate. Contact shows **"Rates on request"**.
- Bobble AI: **2023 – Sep 2025**. Ajaib: **Senior iOS Developer · Oct 2025 – Present**.
- Contact never mentions the full-time role.
- Email: `arpitdwivedi2611@gmail.com`. LinkedIn `https://www.linkedin.com/in/arpit-dwivedi2678/`, GitHub `https://github.com/Arpit-2678`.
- Résumé link hidden behind `SHOW_RESUME = false` until a cleaned PDF exists.
- Every animation disabled under `prefers-reduced-motion: reduce`. Motion is subtle: opacity + ≤16px translate, ≤700ms.
- Time zone line: `India · IST (UTC+5:30)`; no US-hours claim.

## Review Focus

1. **Reduced motion:** with OS "reduce motion" on, all content must be visible immediately (no element stuck at `opacity:0`). → Task 2 guard: `.reveal` CSS must have a reduced-motion override; hook must mark visible immediately when reduced motion or no IntersectionObserver.
2. **Mobile 375px:** hero headline, proof strip and case-study numbers must not overflow horizontally. → Task 6 verification at 375px.
3. **Keyboard users:** case-study expand/collapse reachable by Tab, toggled by Enter/Space, with `aria-expanded`. → Radix Collapsible trigger as a `<button>`; Task 4 verification.
4. **Deep link / refresh on GitHub Pages:** nav uses in-page anchors (`#work`), never router paths; NotFound "home" link respects base path. → Task 5.
5. **Leaked internals creeping back via copy edits:** → content guard runs in `npm run check` and CI build step.

---

### Task 1: Content guard (the failing test)

**Files:**
- Create: `scripts/check-content.mjs`
- Modify: `package.json` (add `"check:content": "node scripts/check-content.mjs"` and `"check": "npm run check:content && npm run lint && npm run build"`)
- Modify: `.github/workflows/deploy.yml` (run `npm run check:content` before Build)

**Interfaces:** Produces: exit code 0 = pass, 1 = fail, with each violation printed as `file: message`.

- [ ] **Step 1:** Write the script. It reads every `*.ts/*.tsx` under `src/` (excluding `src/components/ui/`) plus `index.html`, concatenated as `corpus`.
  - `BANNED` (regex, case-insensitive where sensible): `/\b(SHS|SPC|SS)-\d+/`, `/William|Gilang|Rifqi|Vincentius/`, `/83\.90|81\.30|MTU\/MAU/`, `/100% DAU/i`, `/20% (higher )?retention/i`, `/4\+ years/i`, `/\$\s?\d+\s?[–-]\s?\d+\s?\/\s?h/i`, `/CompoundVC|HomeVC|AmountVisibility|NavbarSyncEngine|diffAndSubscribe|homepage_layout/`, `/630 crashes|500 users/i`, `/20 channels/i`.
  - `REQUIRED` (substring in corpus): `"Rates on request"`, `"Senior iOS Developer"`, `"2023"`, `"Sep 2025"`, `"Discuss your project"`, `"Ajaib"`, `"Bobble AI"`, `"prefers-reduced-motion"` (in `src/index.css`).
- [ ] **Step 2:** Run `npm run check:content`. Expected: **FAIL** listing at least `$20–30/hour`, `83.90`, `100% DAU`, missing `Rates on request`.
- [ ] **Step 3:** Commit is Arpit's; list files for him.

### Task 2: Design tokens, patterns, reveal motion

**Files:**
- Modify: `src/index.css`, `tailwind.config.ts`
- Create: `src/hooks/use-reveal.ts`, `src/components/Reveal.tsx`

**Interfaces:**
- Produces: `useReveal<T extends HTMLElement>(): { ref: React.RefObject<T>; visible: boolean }`; `<Reveal as?="div"|"section"|"li" delay?: number className?: string>` adds `reveal` + `is-visible` classes and `style={{ transitionDelay }}`.
- Produces CSS utilities: `.bg-grid` (masked 48px line grid), `.ambient` (radial glow layer), `.glass-card` (refined), `.text-gradient`, `.reveal` / `.reveal.is-visible`, `.section-*` (existing names kept).

- [ ] **Step 1:** Hook: one `IntersectionObserver` per element, `threshold: 0.15`, `rootMargin: "0px 0px -10% 0px"`, unobserve after first hit. If `matchMedia('(prefers-reduced-motion: reduce)').matches` or `!('IntersectionObserver' in window)` → `visible = true` immediately.
- [ ] **Step 2:** CSS: `.reveal{opacity:0;transform:translateY(14px);transition:opacity .7s ease, transform .7s cubic-bezier(.2,.8,.2,1)}` `.reveal.is-visible{opacity:1;transform:none}` and `@media (prefers-reduced-motion: reduce){.reveal{opacity:1;transform:none;transition:none} *{animation:none!important;scroll-behavior:auto!important}}`.
- [ ] **Step 3:** Raise body/secondary text contrast: section copy uses `text-slate-400` minimum on dark.
- [ ] **Step 4:** `npm run build` → succeeds.

### Task 3: Content module

**Files:** Create: `src/content/site.ts`

**Interfaces (Produces):**
```ts
export const PROFILE: { name: string; role: string; location: string; email: string; linkedin: string; github: string; handbook: string };
export const SHOW_RESUME = false;
export type Metric = { value: string; label: string };
export const HERO: { eyebrow: string; headline: string; headlineMuted: string; sub: string; proof: Metric[] };
export type Service = { id: string; title: string; body: string; proofs: string[]; caseIds: string[] };
export const SERVICES: Service[];
export type CaseStudy = { id: string; company: "Ajaib" | "Bobble AI"; title: string; summary: string; metrics: Metric[];
  problem: string; role: string; decisions: string[]; outcome: string[]; tags: string[] };
export const CASE_STUDIES: CaseStudy[];       // order: live-prices, home-rebuild, launch-crash, hide-balance
export const PRINCIPLES: { title: string; body: string }[];   // 4 items, spec §5.5
export type Role = { company: string; title: string; period: string; location: string; summary: string; highlights: string[]; tags: string[] };
export const ROLES: Role[];                   // Ajaib then Bobble AI
export const EDUCATION: { degree: string; school: string };
export const CONTACT: { headline: string; sub: string; facts: { label: string; detail: string }[]; rate: "Rates on request"; ask: string[]; mailSubject: string };
```
- [ ] **Step 1:** Fill every value from spec §5.2–5.7 and §8/§8a only. Hero proof = `4.3 → 1.1`, `0 / 1,500`, `4% → 85%`. Case study facts exactly as spec §5.4 (wording free, numbers fixed). Bobble facts per §5.4 + §8a.
- [ ] **Step 2:** `npx tsc -p tsconfig.app.json --noEmit` → no errors.

### Task 4: Section components

**Files:**
- Rewrite: `src/components/Hero.tsx`, `src/components/Experience.tsx`, `src/components/Contact.tsx`
- Create: `src/components/Services.tsx`, `src/components/Work.tsx`, `src/components/CaseStudyCard.tsx`, `src/components/Approach.tsx`
- Modify: `src/pages/Index.tsx` (order: Navigation, `<main>` Hero, Services, Work, Approach, Experience, Contact, Footer)

**Interfaces:** Consumes Task 3 exports and Task 2 `Reveal`. Section ids: `top`, `services`, `work`, `approach`, `experience`, `contact`; each `<section aria-labelledby="<id>-title">`.

- [ ] **Step 1:** Hero: single `<h1>`; CTAs "Discuss your project" → `#contact`, "See the work" → `#work`; proof strip as `<dl>`.
- [ ] **Step 2:** CaseStudyCard: Radix `Collapsible`; collapsed shows company, title, summary, metrics, tags; trigger `<button>` "Read the case study"/"Show less" with chevron rotation; expanded shows Problem / My role / What I did / Outcome.
- [ ] **Step 3:** Services: 3 cards; each links to its case studies by anchor `#case-<id>`.
- [ ] **Step 4:** Contact: mailto with `?subject=` from `CONTACT.mailSubject`; keep copy-email button with `aria-live="polite"` status.
- [ ] **Step 5:** `npm run check:content` → **PASS**; `npm run build` → succeeds.

### Task 5: Chrome, SEO, fixes

**Files:** Modify: `src/components/Navigation.tsx`, `src/components/Footer.tsx`, `index.html`, `src/pages/NotFound.tsx`

- [ ] **Step 1:** Nav items Work · Services · Approach · Experience · Contact (anchor buttons) + primary "Let's talk"; scroll listener `{ passive: true }`; fix invalid `bg-slate-900/70/90` classes; mobile menu `aria-expanded`.
- [ ] **Step 2:** `index.html`: theme-color `#05070f`; new title "Arpit Dwivedi — Senior iOS Engineer for hire · Remote contractor"; description/OG/Twitter from spec positioning; JSON-LD `Person` (name, jobTitle, url, sameAs LinkedIn/GitHub, knowsAbout).
- [ ] **Step 3:** NotFound: dark styling, link `href={import.meta.env.BASE_URL}`.
- [ ] **Step 4:** Footer: drop filler line.
- [ ] **Step 5:** `npm run check` → all pass.

### Task 6: Verify in the browser

- [ ] **Step 1:** `npm run dev`; check 375 / 768 / 1280 widths: no horizontal overflow, all sections render, collapsibles keyboard-operable, reduced-motion shows everything.
- [ ] **Step 2:** `npm run build && npm run preview`; page loads under `/MyPortfolio/`.
- [ ] **Step 3:** List unused files for Arpit to delete: `src/components/About.tsx`, `Skills.tsx`, `Projects.tsx`, `src/App.css`, `src/assets/hero-bg.jpg` (if unreferenced).
