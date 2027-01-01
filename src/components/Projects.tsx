import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, GitBranch, Layers3, Radio, BrainCircuit, Smartphone } from "lucide-react";

const projects = [
  {
    number: "01",
    title: "Fintech Architecture",
    subtitle: "Trading & portfolio experiences",
    description: "Engineering patterns behind multi-asset iOS product flows: shared navigation, reusable feature composition, state-driven interfaces and migration from UIKit toward SwiftUI and TCA.",
    tags: ["SwiftUI", "TCA", "RxTCA", "Fintech"],
    icon: Layers3,
  },
  {
    number: "02",
    title: "Real-Time iOS",
    subtitle: "Live data infrastructure",
    description: "Design considerations for resilient real-time iOS features using WebSockets, Centrifugo, async workflows, connection state and predictable UI updates.",
    tags: ["WebSocket", "Centrifugo", "Concurrency", "AsyncStream"],
    icon: Radio,
  },
  {
    number: "03",
    title: "Enterprise iOS SDK",
    subtitle: "Custom keyboard architecture",
    description: "A reusable custom keyboard SDK packaged with Swift Package Manager, designed to simplify integration across client applications while respecting extension constraints.",
    tags: ["UIKit", "Swift", "SPM", "SDK Design"],
    icon: Smartphone,
  },
  {
    number: "04",
    title: "TCA Handbook",
    subtitle: "Architecture notes & examples",
    description: "A practical collection of notes around The Composable Architecture, state management, effects, dependency boundaries and production patterns.",
    tags: ["TCA", "Swift", "Architecture"],
    icon: GitBranch,
    href: "https://github.com/Arpit-2678/TCA-Handbook",
  },
  {
    number: "05",
    title: "On-Device ML",
    subtitle: "Core ML migration patterns",
    description: "Exploring mobile ML pipelines, including TensorFlow Lite to Core ML conversion, model packaging, inference constraints and iOS integration.",
    tags: ["Core ML", "TFLite", "coremltools"],
    icon: BrainCircuit,
  },
];

const Projects = () => (
  <section id="projects" className="section-shell">
    <div className="section-container">
      <div className="section-heading">
        <Badge variant="outline" className="section-eyebrow">Selected work</Badge>
        <h2 className="section-title">Engineering behind the experience.</h2>
        <p className="section-copy">
          Selected case studies and technical explorations across fintech, real-time systems,
          reusable SDKs and on-device intelligence.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((project) => {
          const Icon = project.icon;
          const content = (
            <Card className="group h-full rounded-3xl border border-white/10 bg-gradient-to-br from-slate-800/75 to-slate-950/85 p-7 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <div className="flex items-start justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-900/70/5 text-slate-300">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="font-mono text-xs text-slate-500">{project.number}</span>
              </div>
              <p className="mt-7 text-xs font-semibold uppercase tracking-[0.16em] text-primary">{project.subtitle}</p>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight text-slate-50">{project.title}</h3>
              <p className="mt-4 text-sm leading-7 text-slate-300">{project.description}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {project.tags.map((tag) => <Badge key={tag} variant="secondary" className="rounded-full border-0 bg-slate-900/70/5 text-slate-300">{tag}</Badge>)}
              </div>
              {project.href && (
                <span className="mt-6 inline-flex items-center text-sm font-medium text-primary">
                  View on GitHub <ArrowUpRight className="ml-1.5 h-4 w-4" />
                </span>
              )}
            </Card>
          );
          return project.href ? <a key={project.title} href={project.href} target="_blank" rel="noopener noreferrer" className="block">{content}</a> : <div key={project.title}>{content}</div>;
        })}
      </div>

      <div className="mt-8 text-center">
        <p className="text-sm text-slate-500">More code and technical notes</p>
        <Button asChild variant="outline" className="mt-4 rounded-full border-white/15 bg-slate-900/70 text-slate-200 hover:bg-slate-900/60">
          <a href="https://github.com/Arpit-2678" target="_blank" rel="noopener noreferrer">Explore GitHub <ArrowUpRight className="ml-2 h-4 w-4" /></a>
        </Button>
      </div>
    </div>
  </section>
);

export default Projects;
