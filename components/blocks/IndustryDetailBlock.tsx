import type { Industry } from "@/lib/types";
import { IndustryIcon } from "./IndustryIcon";
import { Badge } from "@/components/ui/Badge";

export function IndustryDetailBlock({ industry }: { industry: Industry }) {
  return (
    <div id={industry.slug} className="scroll-mt-24 py-10 sm:py-12 border-t border-border first:border-t-0">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-6 lg:gap-16">
        <div className="flex items-start gap-4">
          <IndustryIcon slug={industry.slug} className="h-8 w-8 text-accent shrink-0 mt-1" />
          <div>
            <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-ink">{industry.name}</h3>
            <p className="mt-1.5 text-base text-ink-2">{industry.oneLiner}</p>
          </div>
        </div>

        <div>
          <p className="text-base text-ink leading-relaxed">{industry.description}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {industry.patterns.map((pattern) => (
              <Badge key={pattern} label={pattern} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
