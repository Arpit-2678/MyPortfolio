import { EDUCATION, PROFILE, ROLES, SHOW_RESUME } from "@/content/site";
import Reveal from "@/components/Reveal";

const links = [
  { label: "LinkedIn", href: PROFILE.linkedin },
  { label: "GitHub", href: PROFILE.github },
  { label: "TCA Handbook", href: PROFILE.handbook },
  ...(SHOW_RESUME ? [{ label: "Résumé (PDF)", href: `${import.meta.env.BASE_URL}resume.pdf` }] : []),
];

const Experience = () => (
  <section id="experience" aria-labelledby="experience-title" className="section-shell backdrop glow-left pattern-dots">
    <div className="section-container">
      <Reveal>
        <h2 id="experience-title" className="section-title">Experience</h2>
        <p className="section-copy">Product companies, shipping to real users every release.</p>
      </Reveal>

      <ol className="relative mt-14 space-y-12 border-l border-white/10 pl-8 sm:pl-12">
        {ROLES.map((role) => (
          <Reveal as="li" key={role.company} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-[2.37rem] top-1.5 h-3 w-3 rounded-full border-2 border-background bg-gradient-to-br from-primary to-primary-glow ring-4 ring-primary/15 sm:-left-[3.37rem]"
            />
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="text-xl font-semibold tracking-tight text-slate-50">
                {role.title}, <span className="text-slate-300">{role.company}</span>
              </h3>
              <p className="tabular text-sm text-slate-400">{role.period}</p>
            </div>
            <p className="mt-1 text-sm text-slate-400">{role.location}</p>
            <p className="mt-4 max-w-3xl leading-7 text-slate-300">{role.summary}</p>
            <ul className="mt-4 max-w-3xl space-y-2.5">
              {role.highlights.map((item) => (
                <li
                  key={item}
                  className="relative pl-4 leading-7 text-slate-400 before:absolute before:left-0 before:top-[0.75em] before:h-1 before:w-1 before:rounded-full before:bg-slate-500"
                >
                  {item}
                </li>
              ))}
            </ul>
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
              {role.tags.map((tag) => (
                <li key={tag} className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-400">
                  {tag}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </ol>

      <Reveal className="mt-14 flex flex-col gap-6 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-medium text-slate-200">{EDUCATION.degree}</p>
          <p className="mt-1 text-sm text-slate-400">
            {EDUCATION.school}, {EDUCATION.period}
          </p>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {links.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-slate-300 underline-offset-4 hover:text-white hover:underline"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  </section>
);

export default Experience;
