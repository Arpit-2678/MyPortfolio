import type { CSSProperties } from "react";
import { HERO, PROFILE } from "@/content/site";
import PhoneWatchlist from "@/components/PhoneWatchlist";

// One orchestrated entrance: each block rises in a beat after the previous one.
const beat = (step: number): CSSProperties => ({ animationDelay: `${step * 90}ms` });

const Hero = () => (
  <section id="top" aria-labelledby="top-title" className="relative overflow-hidden px-5 pb-20 pt-32 sm:px-8 sm:pt-40 lg:pb-28">
    <div className="ambient" />
    <div className="bg-grid" />

    <div className="section-container relative grid items-center gap-16 md:grid-cols-[minmax(0,1fr)_auto] md:gap-10 lg:grid-cols-[1.25fr_0.75fr]">
      <div>
        <p className="rise-in text-sm font-medium text-slate-300" style={beat(0)}>
          {HERO.eyebrow}
        </p>

        <h1
          id="top-title"
          className="rise-in text-gradient mt-6 max-w-3xl text-balance text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.045em] sm:text-6xl md:text-[3.25rem] lg:text-[4.6rem]"
          style={beat(1)}
        >
          {HERO.headline}
        </h1>

        <p className="rise-in mt-7 max-w-2xl text-pretty text-lg leading-8 text-slate-300" style={beat(2)}>
          {HERO.sub}
        </p>

        <div className="rise-in mt-10 flex flex-wrap items-center gap-3" style={beat(3)}>
          <a
            href="#contact"
            className="btn-primary rounded-full px-6 py-3 text-sm font-semibold text-white transition-transform duration-300 hover:-translate-y-0.5"
          >
            Discuss your project
          </a>
          <a
            href="#work"
            className="rounded-full border border-white/12 bg-white/[0.03] px-6 py-3 text-sm font-semibold text-slate-200 transition-colors hover:border-white/25 hover:bg-white/[0.06]"
          >
            See the work
          </a>
          <span className="w-full pl-1 text-sm text-slate-400 sm:ml-1 sm:w-auto sm:pl-0">
            Based in {PROFILE.location}, working remotely
          </span>
        </div>

        <dl className="rise-in mt-14 grid max-w-3xl gap-6 border-t md:gap-4 lg:gap-6 border-white/10 pt-8 sm:grid-cols-3" style={beat(4)}>
          {HERO.proof.map(({ value, label }) => (
            <div key={label} className="flex flex-col-reverse gap-1.5">
              <dt className="text-sm leading-6 text-slate-400">{label}</dt>
              <dd className="tabular text-2xl font-semibold tracking-[-0.03em] text-slate-50 sm:text-[1.7rem] md:text-xl lg:text-[1.7rem]">{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="rise-in" style={beat(3)}>
        <PhoneWatchlist />
      </div>
    </div>
  </section>
);

export default Hero;
