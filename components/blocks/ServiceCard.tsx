import Link from "next/link";
import type { Service } from "@/lib/types";
import { cardTier } from "@/lib/card-tiers";

export function ServiceCard({ service }: { service: Service }) {
  if (service.flagship) {
    return (
      <div
        className={`${cardTier.primary} p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-8 justify-between`}
      >
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.05em] text-accent-ink mb-2">
            Flagship offer
          </p>
          <h3 className="text-lg font-semibold text-ink">{service.name}</h3>
          <p className="mt-1.5 text-base text-ink-2 max-w-md">{service.oneLiner}</p>
          <div className="mt-3">
            <Link
              href={`/services#${service.slug}`}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-ink underline decoration-border-strong decoration-1 underline-offset-4 hover:decoration-accent"
            >
              Learn about the Assessment
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
        <div className="shrink-0 font-mono text-sm border border-border-strong rounded-sm px-4 py-2 self-start sm:self-center whitespace-nowrap">
          {service.priceNote}
        </div>
      </div>
    );
  }

  return (
    <Link
      href={`/services#${service.slug}`}
      className={`${cardTier.interactive} p-5 sm:p-6 flex flex-col h-full`}
    >
      <h3 className="text-lg font-semibold text-ink">{service.name}</h3>
      <p className="mt-2 text-base text-ink-2 leading-relaxed flex-1">{service.oneLiner}</p>
      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent-ink">
        Learn more
        <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
          →
        </span>
      </span>
    </Link>
  );
}
