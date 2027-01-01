import { Check } from "lucide-react";
import { CASE_STUDIES, ML_NOTE, SERVICES } from "@/content/site";
import Reveal from "@/components/Reveal";

const caseTitle = (id: string) => CASE_STUDIES.find((c) => c.id === id)?.title ?? "";

const Services = () => (
  <section id="services" aria-labelledby="services-title" className="section-shell backdrop glow-left pattern-dots">
    <div className="section-container">
      <Reveal>
        <h2 id="services-title" className="section-title">How I can help your team</h2>
        <p className="section-copy">
          Most teams bring me in for one of three reasons. Each comes with work you can read about below.
        </p>
      </Reveal>

      <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 lg:grid-cols-3 lg:gap-y-0">
        {SERVICES.map((service, i) => (
          <Reveal key={service.id} delay={i * 80} className="flex flex-col bg-background p-7 sm:p-8 lg:row-span-4 lg:grid lg:grid-rows-subgrid lg:gap-0">
            <h3 className="text-xl font-semibold tracking-tight text-slate-50">{service.title}</h3>
            <p className="mt-3 leading-7 text-slate-400">{service.body}</p>
            <ul className="mt-6 space-y-3">
              {service.proofs.map((proof) => (
                <li key={proof} className="flex gap-3 text-sm leading-6 text-slate-300">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  {proof}
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-7 lg:mt-0 lg:self-end">
              {service.caseIds.map((id) => (
                <a
                  key={id}
                  href={`#case-${id}`}
                  className="text-sm font-medium text-primary underline-offset-4 hover:underline"
                >
                  Read: {caseTitle(id)}
                </a>
              ))}
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-6">
        <p className="text-sm leading-6 text-slate-400">
          {ML_NOTE}{" "}
          <a href="#case-on-device-ml" className="font-medium text-primary underline-offset-4 hover:underline">
            Read the case study
          </a>
        </p>
      </Reveal>
    </div>
  </section>
);

export default Services;
