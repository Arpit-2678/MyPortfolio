import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import type { CaseStudy } from "@/content/site";
import { cn } from "@/lib/utils";

const Block = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div>
    <h4 className="text-sm font-semibold text-slate-200">{title}</h4>
    <div className="mt-2 text-[15px] leading-7 text-slate-400">{children}</div>
  </div>
);

const List = ({ items }: { items: string[] }) => (
  <ul className="space-y-2.5">
    {items.map((item) => (
      <li key={item} className="relative pl-4 before:absolute before:left-0 before:top-[0.7em] before:h-1 before:w-1 before:rounded-full before:bg-slate-500">
        {item}
      </li>
    ))}
  </ul>
);

const CaseStudyCard = ({ study }: { study: CaseStudy }) => {
  const [open, setOpen] = useState(false);
  const contentId = `case-${study.id}-details`;

  return (
    <article id={`case-${study.id}`} aria-labelledby={`case-${study.id}-title`} className="glass scroll-mt-24 rounded-[1.75rem]">
      <Collapsible open={open} onOpenChange={setOpen}>
        <div className="grid gap-8 p-6 sm:p-9 lg:grid-cols-[1.35fr_1fr] lg:gap-12">
          <div>
            <p className="text-sm font-medium text-primary">{study.company}</p>
            <h3 id={`case-${study.id}-title`} className="mt-2 text-balance text-2xl font-semibold tracking-[-0.025em] text-slate-50 sm:text-[1.75rem]">
              {study.title}
            </h3>
            <p className="mt-4 max-w-xl leading-7 text-slate-400">{study.summary}</p>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
              {study.tags.map((tag) => (
                <li key={tag} className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-400">
                  {tag}
                </li>
              ))}
            </ul>
          </div>

          <dl className="grid content-start gap-5 border-t border-white/10 pt-6 sm:grid-cols-2 lg:grid-cols-1 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            {study.metrics.map(({ value, label }) => (
              <div key={label} className="flex flex-col-reverse gap-1">
                <dt className="text-sm leading-6 text-slate-400">{label}</dt>
                <dd className="tabular text-3xl font-semibold tracking-[-0.035em] text-slate-50 sm:text-4xl">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <CollapsibleContent id={contentId} className="collapsible-content">
          <div className="grid gap-8 border-t border-white/10 px-6 py-8 sm:px-9 md:grid-cols-2 md:gap-x-12">
            <Block title="The problem">{study.problem}</Block>
            <Block title="My role">{study.role}</Block>
            <Block title="What I did">
              <List items={study.decisions} />
            </Block>
            <Block title="Outcome">
              <List items={study.outcome} />
            </Block>
          </div>
        </CollapsibleContent>

        <CollapsibleTrigger
          aria-controls={contentId}
          className="flex w-full items-center justify-between rounded-b-[1.75rem] border-t border-white/10 px-6 py-4 text-left text-sm font-medium text-slate-300 transition-colors hover:bg-white/[0.03] hover:text-white sm:px-9"
        >
          {open ? "Show less" : "Read the case study"}
          <ChevronDown className={cn("h-4 w-4 transition-transform duration-300", open && "rotate-180")} aria-hidden="true" />
        </CollapsibleTrigger>
      </Collapsible>
    </article>
  );
};

export default CaseStudyCard;
