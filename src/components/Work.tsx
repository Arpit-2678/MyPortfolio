import { CASE_STUDIES } from "@/content/site";
import CaseStudyCard from "@/components/CaseStudyCard";
import Reveal from "@/components/Reveal";

const Work = () => (
  <section id="work" aria-labelledby="work-title" className="section-shell backdrop glow-wide pattern-grid">
    <div className="section-container">
      <Reveal>
        <h2 id="work-title" className="section-title">Selected work</h2>
        <p className="section-copy">
          Five pieces of work from Ajaib and Bobble AI, told the way I'd walk you through them on a call:
          what was wrong, what I decided, and what changed.
        </p>
      </Reveal>

      <div className="mt-14 space-y-6">
        {CASE_STUDIES.map((study) => (
          <Reveal key={study.id}>
            <CaseStudyCard study={study} />
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Work;
