import Link from "next/link";
import type { SolutionExample } from "@/lib/types";
import { cardTier } from "@/lib/card-tiers";
import { services } from "@/content/services";

export function SolutionCard({ solution }: { solution: SolutionExample }) {
  // Pull the service name from the source data rather than parsing the
  // eyebrow string, so a renamed service updates here automatically.
  const serviceName = services.find((s) => s.slug === solution.serviceSlug)?.name;

  return (
    <Link
      href={`/solutions/${solution.slug}`}
      className={`${cardTier.interactive} flex flex-col h-full p-7 sm:p-8`}
    >
      {serviceName ? (
        <p className="font-mono text-[0.65rem] uppercase tracking-[0.065em] text-accent mb-4">
          {serviceName}
        </p>
      ) : null}
      <h2 className="text-xl font-semibold tracking-tight text-ink">{solution.title}</h2>
      <p className="mt-2 text-base text-ink-2 leading-relaxed">{solution.summary}</p>

      <div className="mt-auto pt-6">
        <p className="font-mono text-[0.6rem] uppercase tracking-[0.05em] text-ink-3 mb-2">
          The problem
        </p>
        <p className="text-base text-ink-2 leading-relaxed line-clamp-3">{solution.problem}</p>
        <span className="mt-4 inline-flex items-center gap-1.5 text-base font-medium text-accent-ink">
          Read the example
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
            →
          </span>
        </span>
      </div>
    </Link>
  );
}
