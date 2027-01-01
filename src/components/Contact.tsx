import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Mail, Github, Linkedin, ArrowUpRight, Copy, Check, Clock3, Globe2, BriefcaseBusiness } from "lucide-react";
import { useState } from "react";

const EMAIL = "arpitdwivedi2611@gmail.com";

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard?.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = "mailto:" + EMAIL;
    }
  };

  return (
    <section id="contact" className="section-shell bg-slate-950/45">
      <div className="section-container">
        <div className="mx-auto max-w-4xl text-center">
          <Badge variant="outline" className="section-eyebrow">Contact</Badge>
          <h2 className="mt-5 text-4xl font-semibold tracking-[-0.05em] text-slate-50 sm:text-6xl">Have an iOS challenge to solve?</h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            Bring me in to build a feature, strengthen an existing iOS codebase,
            work through an architecture decision or improve production reliability.
          </p>

          <Card className="glass-card mt-10 rounded-3xl p-7 text-left sm:p-10">
            <div className="flex flex-col gap-8">
              <div>
                <p className="text-sm font-medium text-slate-500">Remote engagement enquiries</p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
                  Independent iOS contracting & consulting
                </h3>
                <p className="mt-3 max-w-2xl leading-7 text-slate-300">
                  Open to remote part-time contracts and consulting engagements worldwide.
                  Available for 20+ hours per week, for project-based or ongoing collaboration. Target rate: $20–30/hour, depending on scope.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl bg-slate-900/60 p-4">
                  <Globe2 className="h-5 w-5 text-primary" />
                  <p className="mt-3 text-sm font-semibold text-slate-100">Worldwide</p>
                  <p className="mt-1 text-xs text-slate-500">Remote collaboration</p>
                </div>
                <div className="rounded-2xl bg-slate-900/60 p-4">
                  <Clock3 className="h-5 w-5 text-primary" />
                  <p className="mt-3 text-sm font-semibold text-slate-100">20+ hours / week</p>
                  <p className="mt-1 text-xs text-slate-500">Part-time engagements</p>
                </div>
                <div className="rounded-2xl bg-slate-900/60 p-4">
                  <BriefcaseBusiness className="h-5 w-5 text-primary" />
                  <p className="mt-3 text-sm font-semibold text-slate-100">Flexible scope</p>
                  <p className="mt-1 text-xs text-slate-500">Projects or ongoing work</p>
                </div>
              </div>

              <div className="flex flex-col gap-5 border-t border-white/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm text-slate-500">Email</p>
                  <a href={"mailto:" + EMAIL} className="mt-1 block break-all text-xl font-semibold text-slate-50 transition-colors hover:text-primary sm:text-2xl">{EMAIL}</a>
                  <p className="mt-2 text-sm text-slate-500">Share a little about your product, team and iOS needs.</p>
                </div>
                <Button variant="outline" size="icon" onClick={copyEmail} aria-label="Copy email" className="h-11 w-11 shrink-0 rounded-full border-white/15 bg-slate-900/70 text-slate-300">
                  {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
                </Button>
              </div>

              <div className="flex flex-wrap gap-3">
                <Button asChild className="rounded-full px-5">
                  <a href={"mailto:" + EMAIL}><Mail className="mr-2 h-4 w-4" />Start a conversation</a>
                </Button>
                <Button asChild variant="outline" className="rounded-full border-white/15 bg-slate-900/70 text-slate-200 hover:bg-slate-900/60">
                  <a href="https://www.linkedin.com/in/arpit-dwivedi2678/" target="_blank" rel="noopener noreferrer"><Linkedin className="mr-2 h-4 w-4" />LinkedIn <ArrowUpRight className="ml-1 h-4 w-4" /></a>
                </Button>
                <Button asChild variant="outline" className="rounded-full border-white/15 bg-slate-900/70 text-slate-200 hover:bg-slate-900/60">
                  <a href="https://github.com/Arpit-2678" target="_blank" rel="noopener noreferrer"><Github className="mr-2 h-4 w-4" />GitHub <ArrowUpRight className="ml-1 h-4 w-4" /></a>
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;
