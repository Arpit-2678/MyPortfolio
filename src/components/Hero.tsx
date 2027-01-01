import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowDown, ArrowRight, Github, Linkedin, Mail } from "lucide-react";

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  const proofPoints = [
    { value: "93%", label: "Crash-free users" },
    { value: "99.5%", label: "Crash-free sessions" },
    { value: "100%", label: "DAU growth" },
  ];

  return (
    <section className="relative flex min-h-[88vh] items-center overflow-hidden bg-[#070b18] [background-image:radial-gradient(ellipse_at_78%_24%,rgba(124,58,237,0.22),transparent_38%),radial-gradient(ellipse_at_16%_72%,rgba(37,99,235,0.18),transparent_36%),linear-gradient(135deg,#070b18,#10172b_58%,#111027)] pt-20">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-20">
        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_.85fr]">
          <div className="animate-fade-in">
            <Badge variant="outline" className="mb-7 rounded-full border-border bg-slate-900/70 px-4 py-1.5 text-muted-foreground shadow-sm">
              Senior iOS Engineer · Independent Contractor & Consultant
            </Badge>

            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              Swift · SwiftUI · UIKit · TCA
            </p>

            <h1 className="max-w-4xl text-5xl font-semibold leading-[1.04] tracking-[-0.06em] text-slate-50 sm:text-6xl lg:text-7xl">
              Native iOS experiences,
              <span className="block text-slate-500">engineered to ship.</span>
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
              I help product teams build, scale and improve production iOS applications —
              from hands-on feature development to architecture and performance consulting.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Button size="lg" onClick={() => scrollToSection("projects")} className="rounded-full px-6 shadow-sm">
                Explore selected work
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button variant="outline" size="lg" onClick={() => scrollToSection("contact")} className="rounded-full border-white/15 bg-slate-900/70 px-6 text-slate-200 hover:bg-slate-900/60">
                <Mail className="mr-2 h-4 w-4" />
                Discuss a project
              </Button>
            </div>

            <div className="mt-10 flex items-center gap-5">
              <a href="https://github.com/Arpit-2678" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-slate-500 transition-colors hover:text-slate-50">
                <Github className="h-5 w-5" />
              </a>
              <a href="https://www.linkedin.com/in/arpit-dwivedi2678/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-slate-500 transition-colors hover:text-slate-50">
                <Linkedin className="h-5 w-5" />
              </a>
              <span className="h-px w-12 bg-slate-200" />
              <span className="text-sm text-slate-500">India · IST</span>
            </div>
          </div>

          <div className="animate-slide-up">
            <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-7 shadow-[0_24px_90px_-38px_rgba(0,0,0,0.8)] sm:p-9">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <p className="text-sm font-semibold text-slate-100">Engineering impact</p>
                  <p className="mt-1 text-xs text-slate-500">Selected outcomes from production work</p>
                </div>
                <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">In production</span>
              </div>
              <div className="mt-2 divide-y divide-slate-100">
                {proofPoints.map(({ value, label }) => (
                  <div key={label} className="flex items-center justify-between py-6">
                    <span className="text-sm text-slate-300">{label}</span>
                    <span className="text-3xl font-semibold tracking-[-0.05em] text-slate-50">{value}</span>
                  </div>
                ))}
              </div>
              <div className="mt-5 rounded-2xl bg-slate-900/60 p-5">
                <p className="text-sm font-medium text-slate-200">Focused on the full product lifecycle</p>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Architecture, implementation, release quality and the details that make an app dependable.
                </p>
              </div>
            </div>
          </div>
        </div>

        <button onClick={() => scrollToSection("about")} className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs text-slate-500 transition-colors hover:text-slate-300 md:flex">
          Scroll to explore <ArrowDown className="h-3.5 w-3.5" />
        </button>
      </div>
    </section>
  );
};

export default Hero;
