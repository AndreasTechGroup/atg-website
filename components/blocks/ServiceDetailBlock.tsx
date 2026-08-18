import type { ReactNode } from "react";
import type { Service } from "@/lib/types";
import { cardTier } from "@/lib/card-tiers";

export function ServiceDetailBlock({
  service,
  artifact,
}: {
  service: Service;
  /** Optional illustrative artifact — gives text-heavy pages a visual anchor.
   *  Only some services have one; the layout collapses cleanly without it. */
  artifact?: ReactNode;
}) {
  return (
    <div
      id={service.slug}
      className={`scroll-mt-24 py-10 sm:py-12 ${
        service.flagship
          ? `${cardTier.primary} px-6 sm:px-8`
          : "border-t border-border first:border-t-0"
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
        <div>
          {service.flagship ? (
            <p className="mb-2 font-mono text-xs uppercase tracking-[0.065em] text-accent-ink">
              Flagship offer
            </p>
          ) : null}
          <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-ink">{service.name}</h3>
          <p className="mt-2 text-base text-ink-2 max-w-xl">{service.oneLiner}</p>
        </div>
        <div className="shrink-0 font-mono text-sm border border-border-strong rounded-sm px-4 py-2 whitespace-nowrap">
          {service.priceNote}
        </div>
      </div>

      <div
        className={
          artifact ? "grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-10 lg:gap-14 items-start" : ""
        }
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-6">
          <div>
            <p className="mb-2 font-mono text-xs uppercase tracking-[0.065em] text-ink-3">Problem</p>
            <p className="text-base text-ink-2 leading-relaxed">{service.problem}</p>
          </div>
          <div>
            <p className="mb-2 font-mono text-xs uppercase tracking-[0.065em] text-ink-3">Solution</p>
            <p className="text-base text-ink-2 leading-relaxed">{service.solution}</p>
          </div>
          <div>
            <p className="mb-2 font-mono text-xs uppercase tracking-[0.065em] text-ink-3">Outcome</p>
            <p className="text-base text-ink-2 leading-relaxed">{service.outcome}</p>
          </div>
        </div>

        {artifact ? (
          <div>
            {artifact}
            <p className="mt-3 text-sm text-ink-3">Example view — not actual client data.</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
