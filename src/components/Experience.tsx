import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building2, CalendarDays, ArrowUpRight } from "lucide-react";

const roles = [
  {
    company: "Ajaib",
    position: "Senior iOS Developer",
    duration: "Oct 2025 — Present",
    location: "Jakarta / Remote",
    description: "Building iOS experiences for a multi-asset investment platform, with a focus on architecture, trading flows, and real-time product infrastructure.",
    achievements: [
      "Built a config-driven Global Navigation Bar replacing 5+ legacy per-screen implementations; conversion reached 83.90% vs 81.30% target.",
      "Unified multi-asset buying flows across stocks, mutual funds, US stocks, bonds, and crypto using shared RxTCA architecture.",
      "Migrated Portfolio and Kamus experiences from UIKit toward SwiftUI and TCA.",
      "Worked on the migration from legacy WebSocket infrastructure to a Centrifugo-based real-time client layer.",
    ],
    technologies: ["Swift", "SwiftUI", "TCA", "RxTCA", "WebSocket", "Centrifugo", "Firebase Remote Config"],
  },
  {
    company: "Bobble AI",
    position: "iOS Developer",
    duration: "2023 — Sep 2025",
    location: "Gurugram, India",
    description: "Worked across consumer iOS products and enterprise SDKs, with ownership spanning architecture, performance, ML, and custom keyboard technology.",
    achievements: [
      "Improved crash-free users from 68% to 93% and crash-free sessions from 92% to 99.5%.",
      "Built and shipped an enterprise custom iOS keyboard SDK through Swift Package Manager for 5+ client apps.",
      "Migrated on-device ML workflows from TensorFlow Lite toward Core ML using coremltools.",
      "Built an in-app LLM chatbot over REST and contributed to product changes associated with 100% DAU growth and 20% higher retention.",
    ],
    technologies: ["Swift", "SwiftUI", "UIKit", "SPM", "Core ML", "TFLite", "Combine", "REST", "Firebase"],
  },
];

const Experience = () => (
  <section id="experience" className="section-shell bg-slate-950/45">
    <div className="section-container">
      <div className="section-heading">
        <Badge variant="outline" className="section-eyebrow">Experience</Badge>
        <h2 className="section-title">Building for production, at product scale.</h2>
        <p className="section-copy">Experience across consumer technology and fintech, solving problems where reliability, performance and thoughtful architecture matter.</p>
      </div>

      <div className="space-y-5">
        {roles.map((role) => (
          <Card key={role.company} className="glass-card rounded-3xl p-7 sm:p-9">
            <div className="flex flex-col gap-5 lg:flex-row lg:justify-between">
              <div>
                <div className="mb-2 flex items-center gap-2 text-sm font-medium text-primary">
                  <Building2 className="h-4 w-4" />
                  {role.company}
                </div>
                <h3 className="text-2xl font-semibold tracking-tight text-slate-50">{role.position}</h3>
                <p className="mt-2 max-w-2xl leading-7 text-slate-300">{role.description}</p>
              </div>
              <div className="shrink-0 text-sm text-slate-500 lg:text-right">
                <div className="flex items-center gap-2 lg:justify-end"><CalendarDays className="h-4 w-4" />{role.duration}</div>
                <div className="mt-1">{role.location}</div>
              </div>
            </div>

            <div className="mt-7 grid gap-2">
              {role.achievements.map((item) => (
                <div key={item} className="flex gap-3 rounded-xl bg-slate-900/60 p-3 text-sm leading-6 text-slate-300">
                  <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-primary" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {role.technologies.map((tech) => (
                <Badge key={tech} variant="secondary" className="rounded-full border-0 bg-slate-900/70/5 text-slate-300">{tech}</Badge>
              ))}
            </div>
          </Card>
        ))}
      </div>

      <Card className="glass-card mt-6 rounded-3xl p-7 sm:p-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-primary">Education</p>
            <h3 className="mt-1 text-xl font-semibold text-slate-50">B.Tech in Computer Science Engineering</h3>
            <p className="mt-1 text-sm text-slate-500">Lovely Professional University · Punjab, India</p>
          </div>
          <Badge variant="outline" className="w-fit border-border bg-slate-900/70 text-slate-300">Computer Science</Badge>
        </div>
      </Card>
    </div>
  </section>
);

export default Experience;
