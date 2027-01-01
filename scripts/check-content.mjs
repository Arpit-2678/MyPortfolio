#!/usr/bin/env node
// Content guard for the portfolio.
// Fails the build if copy leaks employer-internal details or drifts from the
// facts Arpit confirmed (see docs/superpowers/specs/2027-01-01-portfolio-repositioning-design.md).
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));

// Only files reachable from the entry point ship, so only those are checked.
// (Unimported legacy components are ignored; shadcn primitives in ui/ hold no copy.)
function resolveImport(fromFile, spec) {
  const base = spec.startsWith("@/") ? join(root, "src", spec.slice(2)) : join(dirname(fromFile), spec);
  const candidates = [base, `${base}.ts`, `${base}.tsx`, join(base, "index.ts"), join(base, "index.tsx")];
  return candidates.find((c) => existsSync(c) && statSync(c).isFile());
}

function reachable(entry) {
  const seen = new Set();
  const stack = [entry];
  while (stack.length) {
    const file = stack.pop();
    if (seen.has(file)) continue;
    seen.add(file);
    if (!/\.(tsx?|css)$/.test(file) || file.includes(join("src", "components", "ui"))) continue;
    const text = readFileSync(file, "utf8");
    for (const [, spec] of text.matchAll(/(?:from|import)\s+["']((?:@\/|\.{1,2}\/)[^"']+)["']/g)) {
      const resolved = resolveImport(file, spec);
      if (resolved) stack.push(resolved);
    }
  }
  return [...seen].filter((f) => /\.(tsx?|css)$/.test(f) && !f.includes(join("src", "components", "ui")));
}

const files = [...reachable(join(root, "src", "main.tsx")), join(root, "index.html")];
const sources = files.map((path) => ({ path: relative(root, path), text: readFileSync(path, "utf8") }));

// Anything matching these must never reach the public site.
const BANNED = [
  [/\b(SHS|SPC|SS)-\d+/, "internal ticket ID"],
  [/\b(William|Gilang|Rifqi|Vincentius)\b/, "colleague name"],
  [/83\.90|81\.30|MTU\/MAU/, "employer KPI"],
  [/100% DAU/i, "unattributable DAU claim"],
  [/20% (higher )?retention/i, "unattributable retention claim"],
  [/4\+ years/i, "years-of-experience claim (about 3.5 years)"],
  [
    /(?:\$|USD|€|£)\s?[\d,.]+\s?k?(?:\s?[–-]\s?\$?[\d,.]+\s?k?)?\s?(?:\/|per|an?)\s?(?:hour|hr|h|day|week|month|mo)\b|\d+\s?(?:\/|per)\s?(?:hour|hr|h)\b/i,
    "rate figure (use 'Rates on request')",
  ],
  [/\b(GlobalNavigationBar|RxTCA|Kamus|AjaibStock|AjaibCoin)\b/, "internal product or module name"],
  [/animate-ping/, "availability indicator outside Contact"],
  [/\b(CompoundVC|HomeVC|AmountVisibility\w*|NavbarSyncEngine|diffAndSubscribe|homepage_layout)\b/, "internal class or experiment name"],
  [/630 crashes|500 users/i, "crash count"],
  [/20 channels/i, "server limit"],
];

// Facts and copy the spec pins.
const REQUIRED = [
  ["Rates on request", "contact rate line"],
  ["Senior iOS Developer", "Ajaib title"],
  ["2023 – Sep 2025", "Bobble AI tenure"],
  ["og:image", "social preview image"],
  ["Discuss your project", "primary CTA"],
  ["Ajaib", "current employer named"],
  ["Bobble AI", "previous employer named"],
];

// --self-test: prove each rule catches what it is meant to catch.
if (process.argv.includes("--self-test")) {
  const mustMatch = ["$25/hour", "$20–30/hour", "USD 30/h", "30 per hour", "$40 an hour", "$4,000/month", "US$ 3k per month", "SHS-3703", "William", "83.90%",
    "Kamus", "AjaibCoin", "100% DAU", "4+ years", "CompoundVC", "animate-ping"];
  const mustPass = ["`${PROFILE.email}`", "Rates on request", "$24,816.40", "+$304.12 (1.24%) today", "4.3 → 1.1", "0 in 1,500", "1,500 runs"];
  const bad = [
    ...mustMatch.filter((t) => !BANNED.some(([re]) => re.test(t))).map((t) => `not caught: ${t}`),
    ...mustPass.filter((t) => BANNED.some(([re]) => re.test(t))).map((t) => `false positive: ${t}`),
  ];
  if (bad.length) { console.error(bad.join("\n")); process.exit(1); }
  console.log("Self-test passed."); process.exit(0);
}

const failures = [];

for (const { path, text } of sources) {
  for (const [pattern, why] of BANNED) {
    const match = text.match(pattern);
    if (match) failures.push(`${path}: banned ${why}: "${match[0]}"`);
  }
}

const corpus = sources.map((s) => s.text).join("\n");
for (const [needle, why] of REQUIRED) {
  if (!corpus.includes(needle)) failures.push(`(site): missing ${why}: "${needle}"`);
}

const css = sources.find((s) => s.path === join("src", "index.css"))?.text ?? "";
if (!css.includes("prefers-reduced-motion")) {
  failures.push("src/index.css: missing prefers-reduced-motion override");
}

// Body text must meet WCAG AA (4.5:1) on the ink background; slate-500 is ~4.2:1.
for (const { path, text } of sources) {
  if (/^src[\\/](components|pages)[\\/]/.test(path) && text.includes("text-slate-500")) {
    failures.push(`${path}: text-slate-500 fails AA contrast on #05070F, use text-slate-400`);
  }
}

// The watchlist revamp must back the hero's 4% → 85% claim in Work as well as Experience.
const coverageMentions = corpus.split("4% to above 85%").length - 1;
if (coverageMentions < 2) failures.push(`(site): "4% to above 85%" appears ${coverageMentions}x, expected in a case study and Experience`);

// The old résumé leaks a phone number and employer KPIs. It must not ship while its link is hidden.
const siteTs = sources.find((s) => s.path.endsWith(join("content", "site.ts")))?.text ?? "";
if (/SHOW_RESUME\s*=\s*false/.test(siteTs) && existsSync(join(root, "public", "resume.pdf"))) {
  failures.push("public/resume.pdf: still deployed while SHOW_RESUME is false; remove or replace it with the cleaned PDF");
}
if (!existsSync(join(root, "public", "og-image.png"))) failures.push("public/og-image.png: missing social preview image");

if (failures.length) {
  console.error(`Content check failed (${failures.length}):`);
  for (const line of failures) console.error("  - " + line);
  process.exit(1);
}
console.log(`Content check passed (${sources.length} files).`);
