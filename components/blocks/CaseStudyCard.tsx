import type { CaseStudy } from "@/lib/types";

// Matches ATG's Case Study Framework exactly. Unused until content/case-studies.ts
// has real entries — see docs/decisions.md.
export function CaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <div className="border border-border rounded-sm p-6 flex flex-col h-full">
      <p className="font-mono text-[0.65rem] uppercase tracking-[0.05em] text-accent-ink mb-4">Case study</p>
      <p className="text-sm text-ink-2">{study.clientOverview}</p>
      <p className="mt-3 text-sm text-ink leading-relaxed">{study.challenge}</p>
      <p className="mt-3 text-sm text-ink-2 leading-relaxed">{study.impact}</p>
      <p className="mt-3 text-sm text-ink leading-relaxed">{study.solution}</p>
      <p className="mt-4 font-semibold text-sm text-ink">{study.results}</p>
      {study.quote ? (
        <blockquote className="mt-4 pt-4 border-t border-border text-sm text-ink-2 italic">
          “{study.quote.text}”
          <footer className="mt-1 not-italic text-xs text-ink-3">— {study.quote.attribution}</footer>
        </blockquote>
      ) : null}
    </div>
  );
}
