import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { CONTACT, PROFILE, mailtoHref } from "@/content/site";
import Reveal from "@/components/Reveal";

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = mailtoHref();
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="section-shell">
      <div className="section-container">
        <Reveal className="glass relative overflow-hidden rounded-[2rem] px-6 py-12 sm:px-12 sm:py-16 lg:px-16">
          <div className="ambient opacity-80" />
          <div className="relative grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div>
              <h2 id="contact-title" className="section-title">{CONTACT.headline}</h2>
              <p className="section-copy text-slate-300">{CONTACT.sub}</p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <a href={mailtoHref()} className="btn-primary rounded-full px-6 py-3 text-sm font-semibold text-white transition-transform duration-300 hover:-translate-y-0.5">
                  Email me
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-white/12 bg-white/[0.03] px-6 py-3 text-sm font-semibold text-slate-200 transition-colors hover:border-white/25 hover:bg-white/[0.06]"
                >
                  Message on LinkedIn
                </a>
              </div>

              <div className="mt-8 flex items-center gap-3">
                <a href={mailtoHref()} className="break-all text-lg font-medium text-slate-100 underline-offset-4 hover:underline sm:text-xl">
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/12 text-slate-300 transition-colors hover:border-white/25 hover:text-white"
                  aria-label="Copy email address"
                >
                  {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                </button>
                <span role="status" aria-live="polite" className="text-sm text-emerald-400">
                  {copied ? "Copied" : ""}
                </span>
              </div>
            </div>

            <div className="space-y-8">
              <dl className="space-y-5">
                {CONTACT.facts.map(({ label, detail }) => (
                  <div key={label} className="border-b border-white/10 pb-5 last:border-0 last:pb-0">
                    <dt className="font-semibold text-slate-100">{label}</dt>
                    <dd className="mt-1 text-sm leading-6 text-slate-400">{detail}</dd>
                  </div>
                ))}
              </dl>

              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
                <p className="text-sm font-semibold text-slate-200">Helpful to include in your first message</p>
                <ul className="mt-3 space-y-2">
                  {CONTACT.ask.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-6 text-slate-400">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Contact;
