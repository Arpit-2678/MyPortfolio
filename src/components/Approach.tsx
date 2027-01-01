import { PRINCIPLES, WORKING_STYLE } from "@/content/site";
import Reveal from "@/components/Reveal";

const Approach = () => (
  <section id="approach" aria-labelledby="approach-title" className="section-shell backdrop glow-right pattern-diagonal">
    <div className="section-container grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
      <Reveal>
        <h2 id="approach-title" className="section-title">How I work</h2>
        <p className="section-copy">
          Reliability isn't a personality trait. It's a handful of habits, applied every time.
        </p>
        <p className="mt-8 max-w-md border-l-2 border-primary/60 pl-4 text-sm leading-6 text-slate-300">{WORKING_STYLE}</p>
      </Reveal>

      <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
        {PRINCIPLES.map(({ title, body }, i) => (
          <Reveal key={title} delay={i * 70}>
            <div className="h-px w-10 bg-gradient-to-r from-primary to-primary-glow" />
            <h3 className="mt-5 text-lg font-semibold tracking-tight text-slate-50">{title}</h3>
            <p className="mt-2 leading-7 text-slate-400">{body}</p>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Approach;
