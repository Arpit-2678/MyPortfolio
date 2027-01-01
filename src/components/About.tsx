import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Code2, Gauge, Radio, Boxes } from "lucide-react";

const About = () => {
  const highlights = [
    { icon: Code2, title: "Native iOS development", text: "Swift, SwiftUI, UIKit and pragmatic modernization of established codebases." },
    { icon: Boxes, title: "Architecture & consulting", text: "TCA, RxSwift, MVVM, modularization and clear boundaries for evolving products." },
    { icon: Radio, title: "Real-time experiences", text: "WebSockets, Centrifugo and reactive data flows for reliable live product features." },
    { icon: Gauge, title: "Performance & reliability", text: "Crash reduction, memory-aware engineering, observability and release quality." },
  ];

  return (
    <section id="about" className="section-shell">
      <div className="section-container">
        <div className="section-heading">
          <Badge variant="outline" className="section-eyebrow">About</Badge>
          <h2 className="section-title">Complex engineering. Clear product experiences.</h2>
          <p className="section-copy">
            I'm a Senior iOS Engineer working across fintech and consumer products.
            I combine hands-on development with architectural thinking to help teams ship
            maintainable software that performs well in the real world.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_.9fr]">
          <Card className="glass-card rounded-3xl p-8 sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">How I work</p>
            <div className="mt-7 space-y-5 text-base leading-8 text-slate-300">
              <p>
                At <span className="font-semibold text-slate-100">Ajaib</span>, I work on iOS experiences
                for a multi-asset investment platform, including shared navigation, investment flows,
                SwiftUI/TCA adoption and real-time product infrastructure.
              </p>
              <p>
                Previously at <span className="font-semibold text-slate-100">Bobble AI</span>, I worked
                across consumer iOS products and an enterprise keyboard SDK, with a focus on stability,
                on-device ML and developer integration workflows.
              </p>
              <p>
                Whether joining an existing team or advising on a technical direction, I value clear
                communication, thoughtful trade-offs and code that the next engineer can confidently own.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {["Swift", "SwiftUI", "UIKit", "TCA", "RxSwift", "Swift Concurrency", "WebSockets", "Core ML", "SPM"].map((skill) => (
                <Badge key={skill} variant="secondary" className="rounded-full border-0 bg-slate-900/70/5 px-3 py-1 text-slate-300">
                  {skill}
                </Badge>
              ))}
            </div>
          </Card>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {highlights.map(({ icon: Icon, title, text }) => (
              <Card key={title} className="glass-card rounded-2xl p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
                <div className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-900/70/5 text-slate-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-100">{title}</h3>
                    <p className="mt-1.5 text-sm leading-6 text-slate-500">{text}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
