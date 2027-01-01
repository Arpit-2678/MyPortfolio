// Single source of truth for the site's copy and facts.
//
// Rules (docs/superpowers/specs/2027-01-01-portfolio-repositioning-design.md):
// - Every number here is backed by Arpit's own records. Never add one that isn't.
// - Name Ajaib, describe work at the level a user would see it. No internal
//   ticket IDs, class names, colleague names, crash counts or company KPIs.
// - Commercial details (availability, rates) appear only in CONTACT.
// `npm run check:content` enforces the banned list.

export const PROFILE = {
  name: "Arpit Dwivedi",
  role: "Senior iOS Engineer",
  location: "India",
  timezone: "IST (UTC+5:30)",
  email: "arpitdwivedi2611@gmail.com",
  linkedin: "https://www.linkedin.com/in/arpit-dwivedi2678/",
  github: "https://github.com/Arpit-2678",
  handbook: "https://github.com/Arpit-2678/TCA-Handbook",
} as const;

/** Flip to true once public/resume.pdf is replaced with a cleaned version
 *  (no phone number, no employer KPIs, Bobble AI from 2023). */
export const SHOW_RESUME = false;

export type Metric = { value: string; label: string };

export const HERO = {
  eyebrow: "Senior iOS Engineer",
  headline: "I build and fix the hard parts of iOS apps.",
  sub:
    "At Ajaib, an Indonesian investment app for stocks, crypto and mutual funds, I led the iOS " +
    "architecture of the new Home and moved live prices onto a new real-time layer. Before that, " +
    "I brought on-device prediction and autocorrection models into an AI keyboard at Bobble AI.",
  proof: [
    { value: "4.3 → 1.1", label: "SwiftUI re-renders per second on a live-price list" },
    { value: "0 in 1,500", label: "failures in stress runs after fixing a launch crash" },
    { value: "4% → 85%", label: "unit-test coverage on a revamped feature" },
  ] satisfies Metric[],
};

export type Service = {
  id: string;
  title: string;
  body: string;
  proofs: string[];
  caseIds: string[];
};

export const SERVICES: Service[] = [
  {
    id: "own",
    title: "Own a feature end to end",
    body:
      "Hand me a feature and I'll take it from API contract to shipped screens: architecture, " +
      "implementation, tests, and a safe rollout behind a flag.",
    proofs: [
      "Designed and built a new Home screen from prototype to QA sign-off",
      "Built a personalised navigation editor and its sync logic end to end",
    ],
    caseIds: ["home-rebuild"],
  },
  {
    id: "stabilise",
    title: "Stabilise and speed up an app",
    body:
      "Crashes, hangs, janky scrolling, modules nobody dares to touch. I find the root cause, prove " +
      "it, fix it, and leave tests behind so it stays fixed.",
    proofs: [
      "Reproduced and fixed a launch crash, then 0 failures in 1,500 runs",
      "Crash-free users from 68% to 93% at Bobble AI",
    ],
    caseIds: ["launch-crash"],
  },
  {
    id: "realtime",
    title: "Real-time and data-heavy screens",
    body:
      "Live prices, WebSockets and long lists that stay smooth and correct under load, without " +
      "wasting the connection.",
    proofs: [
      "New rows already show live prices before they scroll into view",
      "0 dropped messages at 43 messages per second",
    ],
    caseIds: ["live-prices"],
  },
];

export const ML_NOTE =
  "I also bring on-device ML to iOS: prediction and autocorrection models running on Apple's Neural Engine.";

export type CaseStudy = {
  id: string;
  company: "Ajaib" | "Bobble AI";
  title: string;
  summary: string;
  metrics: Metric[];
  problem: string;
  role: string;
  decisions: string[];
  outcome: string[];
  tags: string[];
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "live-prices",
    company: "Ajaib",
    title: "Live prices that stay smooth while you scroll",
    summary:
      "The new Home's watchlist stuttered under live price updates and needed more live " +
      "subscriptions than the real-time service allows. I made it cheap to render and cheap on the socket.",
    metrics: [
      { value: "−75%", label: "SwiftUI re-renders (4.3 → 1.1 per second)" },
      { value: "Instant", label: "live prices on new rows (was 430–520 ms late)" },
      { value: "0", label: "dropped messages at 43 per second" },
    ],
    problem:
      "The redesigned Home puts a live watchlist inside a collapsing header. Scrolling it was janky, " +
      "and the old way of subscribing to prices (open everything, tear it all down on any change) " +
      "would have needed more live subscriptions than the real-time service allows on one connection.",
    role:
      "I led the iOS side: profiling, rendering, subscription logic and viewport tracking. The shared " +
      "socket layer was hardened together with a platform engineer.",
    decisions: [
      "Profiled before guessing. The first suspect was GPU drawing; Instruments showed about 85% of " +
        "hitches were CPU work, mostly SwiftUI recomputing views on every price tick.",
      "Gave each row only the state it actually draws, so an unchanged price no longer re-renders the list.",
      "Wrote one pure diffing function: given what is subscribed and what is wanted, it sends only the " +
        "additions and removals. Nothing else talks to the socket.",
      "Subscribed only to rows that are really visible (not hidden behind the header or tab bar), plus " +
        "one row of look-ahead so new rows are live before they appear.",
      "Added a short grace period so a quick fling down and back sends nothing, and tracked rows by id " +
        "rather than position so a late event can't drop a row the user is looking at.",
    ],
    outcome: [
      "SwiftUI re-renders dropped from 4.3 to 1.1 per second (−75%).",
      "Subscriptions held mid-scroll fell from 18 to 14–15, and to zero when the list is off screen.",
      "New rows show live prices before they scroll into view, instead of 430–520 ms after.",
      "No dropped messages at 43 messages per second in a stress test.",
      "Live prices across Home, watchlists and asset pages moved to Centrifugo one screen at a time, " +
        "each behind its own switch with the old path as a fallback.",
      "Before this, I owned the watchlist revamp itself and raised its unit-test coverage from 4% to above 85%.",
    ],
    tags: ["SwiftUI", "Instruments", "WebSockets", "Centrifugo", "TCA"],
  },
  {
    id: "home-rebuild",
    company: "Ajaib",
    title: "Rebuilding the most important screen without risking it",
    summary:
      "Ajaib's Home had outgrown its code. I designed a new one and shipped it behind an experiment, " +
      "with the old Home kept as a zero-risk fallback.",
    metrics: [
      { value: "84%", label: "of fast drags now scroll (from almost none)" },
      { value: "3", label: "“prices stop updating” bugs caught before release" },
    ],
    problem:
      "The old Home was one very large screen with two dozen sections tightly coupled to it and reloaded " +
      "by position. Every change risked breaking something else, and the redesign needed a collapsing " +
      "header, a market bar that pins on scroll, and swipeable pages.",
    role: "I designed and built the new Home from prototype to QA sign-off.",
    decisions: [
      "A new screen instead of a refactor, released behind an experiment so the old Home stays available.",
      "The new Home only decides where things go; each section comes from the team that owns the feature, " +
        "which rules out whole classes of coupling bugs.",
      "Reused the in-house collapsing-header engine instead of adding a library, and kept per-frame scroll " +
        "work in UIKit so app state only changes at meaningful moments.",
      "Gave cached pages explicit activate and deactivate events, so live updates start and stop on time.",
      "Found and fixed two defects in the shared scroll engine, behind a switch other screens can turn on.",
    ],
    outcome: [
      "Fast drags that failed almost every time now scroll 84% of the time.",
      "Three bugs that would have surfaced as “prices randomly stop updating” were fixed before release.",
      "Also built the personalised bottom-navigation editor: people rearrange tabs on a preview, the real " +
        "tab bar changes only when they confirm, and the server's order wins across devices.",
    ],
    tags: ["UIKit", "SwiftUI", "TCA", "Feature flags"],
  },
  {
    id: "on-device-ml",
    company: "Bobble AI",
    title: "Word prediction that runs on the phone's Neural Engine",
    summary:
      "Bobble's keyboard predicts words and fixes typos as you type. Its model couldn't use Apple's " +
      "ML hardware, so I moved it to Core ML, which unlocked the Neural Engine and on-device learning.",
    metrics: [
      { value: "Neural Engine", label: "prediction now runs on Apple's ML hardware" },
      { value: "68% → 93%", label: "crash-free users on the keyboard app" },
    ],
    problem:
      "Prediction and autocorrection have to feel instant inside a keyboard. The model was built in " +
      "TensorFlow Lite, but some of its layers didn't meet Apple's requirements, so on iPhone it couldn't " +
      "run on the Neural Engine, the chip designed for exactly this kind of work.",
    role: "I integrated the word-prediction and autocorrection models into the iOS keyboard.",
    decisions: [
      "Moved the model from TensorFlow Lite to Core ML, so it could run on the Neural Engine.",
      "Kept prediction and autocorrection on the device, inside the keyboard itself.",
      "Used the move to Core ML to enable on-device learning as well.",
    ],
    outcome: [
      "The model now runs on the Neural Engine, which the TensorFlow Lite version couldn't use.",
      "The keyboard gained on-device learning alongside Neural Engine inference.",
      "Alongside this, I built the iOS keyboard SDK solo: enterprise clients embed Bobble's keyboard in " +
        "their own apps and add custom views, distributed with Swift Package Manager to 5+ client apps.",
      "I also raised crash-free users from 68% to 93% (sessions 92% to 99.5%) by migrating legacy " +
        "Objective-C to Swift, fixing threading issues and redesigning layouts.",
    ],
    tags: ["Core ML", "TensorFlow Lite", "Keyboard extension", "Swift", "SPM"],
  },
  {
    id: "launch-crash",
    company: "Ajaib",
    title: "A launch crash nobody could reproduce",
    summary:
      "After a release, some people crashed as the app opened. I proved the cause before touching code, " +
      "then made sure it can't come back.",
    metrics: [
      { value: "30 / 30", label: "reproduced on demand before the fix" },
      { value: "0 / 1,500", label: "failures in regression runs after it" },
    ],
    problem:
      "A crash at cold launch was reaching real users after a release. Nobody could reproduce it locally, " +
      "and the stack trace only pointed at shared setup code.",
    role: "I owned the investigation and the fix.",
    decisions: [
      "Traced it to a data race: a background callback read the app's shared dependency setup while the " +
        "main thread was still writing to it.",
      "Reproduced it with Thread Sanitizer, then with a stress test that failed 30 times out of 30, " +
        "before changing any code.",
      "Fixed it with a lock and kept both reproductions as regression tests.",
    ],
    outcome: [
      "0 failures in 1,500 trial runs after the fix.",
      "The fix shipped in the next release, with a written root-cause analysis for the team.",
    ],
    tags: ["Concurrency", "Thread Sanitizer", "XCTest"],
  },
  {
    id: "hide-balance",
    company: "Ajaib",
    title: "One tap to hide balances across the app",
    summary:
      "People wanted to hide their balances in public. Dozens of screens across two apps showed amounts " +
      "their own way, so I built one system they all share.",
    metrics: [
      { value: "1 tap", label: "to mask amounts across both apps" },
      { value: "~15", label: "small, separately reviewed changes" },
    ],
    problem:
      "Investors check their portfolio on trains and in offices. Hiding balances sounds simple, but " +
      "amounts appear on dozens of screens across two apps, old and new, each formatting numbers its own way.",
    role: "I designed and built it across both apps.",
    decisions: [
      "One source of truth for hidden or visible, saved between launches and reset on logout.",
      "One masking rule: keep the currency symbol, the sign and percentages, hide only the amount.",
      "Shared components, so a screen adopts masking by using a component instead of re-implementing it.",
      "It fails closed: if a screen isn't wired up correctly, amounts stay hidden rather than leak.",
      "Amounts are masked in session-replay tooling too, not only on screen.",
    ],
    outcome: [
      "Designed to cover Home, Portfolio, trading and account screens in both apps, old and new.",
      "Built as about 15 small changes on one foundation, each reviewed and tested on its own.",
    ],
    tags: ["SwiftUI", "UIKit", "Architecture", "Privacy"],
  },
];

export const PRINCIPLES = [
  {
    title: "Root cause before code",
    body:
      "I reproduce a problem with sanitizers, stress tests or instrumentation before changing anything, " +
      "so the fix addresses the cause, not the symptom.",
  },
  {
    title: "Ship behind a switch",
    body:
      "Big changes go out behind flags or experiments with a working fallback, so a release is never a gamble.",
  },
  {
    title: "Measure before and after",
    body:
      "Performance and stability work comes with numbers from the same test, before and after. " +
      "Not “seems fine on my device”.",
  },
  {
    title: "Leave it documented",
    body:
      "Root-cause notes, architecture notes and tests, so the next engineer doesn't rediscover the same problem.",
  },
];

export const WORKING_STYLE =
  "Working with me: clear written updates, async-friendly hours, and early warning if an estimate changes.";

export type Role = {
  company: string;
  title: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  tags: string[];
};

export const ROLES: Role[] = [
  {
    company: "Ajaib",
    title: "Senior iOS Developer",
    period: "Oct 2025 – Present",
    location: "Remote, Indonesia",
    summary: "Investment app for Indonesian and US stocks, crypto and mutual funds, across two app variants.",
    highlights: [
      "Led the iOS architecture of the new Home, shipped behind an experiment with the old Home as fallback.",
      "Moved live prices across Home, watchlists and asset pages to Centrifugo, one screen at a time.",
      "Owned the watchlist revamp end to end and raised its unit-test coverage from 4% to above 85%.",
      "Designed app-wide balance hiding, and built a multi-asset buy flow shared across both apps.",
      "Migrated the financial glossary and Portfolio from UIKit to SwiftUI and TCA.",
    ],
    tags: ["Swift", "SwiftUI", "UIKit", "TCA", "RxSwift", "WebSockets"],
  },
  {
    company: "Bobble AI",
    title: "iOS Developer",
    period: "2023 – Sep 2025",
    location: "Gurugram, India",
    summary: "AI keyboard app for consumers, and a keyboard SDK for enterprise clients.",
    highlights: [
      "Integrated on-device word-prediction and autocorrection models into the keyboard, converting them " +
        "from TensorFlow Lite to Core ML so they run on Apple's Neural Engine and support on-device learning.",
      "Built the iOS keyboard SDK solo: clients embed Bobble's keyboard in their own apps and add custom " +
        "views. Distributed with Swift Package Manager to 5+ enterprise client apps.",
      "Improved crash-free users from 68% to 93% and sessions from 92% to 99.5% by migrating legacy " +
        "Objective-C to Swift, fixing threading issues and redesigning layouts.",
      "Rebuilt the flagship app in SwiftUI with Combine, and built an in-app LLM chatbot.",
    ],
    tags: ["Swift", "UIKit", "SwiftUI", "Core ML", "Combine", "SPM"],
  },
];

export const EDUCATION = {
  degree: "B.Tech, Computer Science Engineering",
  school: "Lovely Professional University",
  period: "2019 – 2023",
};

export const CONTACT = {
  headline: "Let's work together",
  sub:
    "Bring me in to build a feature, strengthen an existing iOS codebase, or track down a reliability " +
    "problem. Tell me a little about your product and I'll reply with questions and next steps.",
  facts: [
    { label: "Remote, worldwide", detail: "Async-friendly, overlapping European and Asia-Pacific hours" },
    { label: "Part-time, 20+ hours a week", detail: "Ongoing work or a defined project" },
    { label: "Rates on request", detail: "Depends on scope and length of the engagement" },
  ],
  ask: [
    "What you're building and who it's for",
    "Where the iOS app is today",
    "What you need help with",
    "Your timeline",
  ],
  mailSubject: "iOS project enquiry",
};

export const mailtoHref = () =>
  `mailto:${PROFILE.email}?subject=${encodeURIComponent(CONTACT.mailSubject)}`;
