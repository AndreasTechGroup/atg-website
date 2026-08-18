import type { ReactNode } from "react";
import Link from "next/link";
import type { FeaturedSolution } from "@/lib/types";
import { cardTier } from "@/lib/card-tiers";

// Two renderings from one component:
//   featured  — full width, larger scenario text, carries an artifact. Uses the
//               `primary` tier, the same language the flagship Assessment uses,
//               so "most important thing in this section" reads consistently.
//   default   — supporting card, unchanged.
export function FeaturedSolutionCard({
  solution,
  artifact,
}: {
  solution: FeaturedSolution;
  artifact?: ReactNode;
}) {
  const featured = Boolean(solution.featured);

  const arrow = solution.detailSlug ? (
    <span
      aria-hidden="true"
      className="ml-1 inline-block transition-transform group-hover:translate-x-0.5"
    >
      →
    </span>
  ) : null;

  const body = (
    <>
      <p className={`${featured ? "text-xl sm:text-2xl" : "text-base"} text-ink leading-relaxed`}>
        {solution.scenario}
      </p>
      <p className={`mt-4 text-base text-ink-2 leading-relaxed`}>{solution.problem}</p>
      <div className="mt-auto pt-5 border-t border-accent/20">
        <p className="text-base text-accent-ink leading-relaxed">
          {solution.approach}
          {arrow}
        </p>
      </div>
    </>
  );

  // Featured: content and artifact side by side inside one card.
  if (featured) {
    const inner = (
      <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-8 lg:gap-12 items-center w-full">
        <div className="flex flex-col h-full">{body}</div>
        {artifact ? (
          <div>
            {artifact}
            <p className="mt-3 text-sm text-ink-3">Example view — not actual client data.</p>
          </div>
        ) : null}
      </div>
    );

    // Intentionally NOT bg-accent-soft: cardTier.primary already supplies
    // bg-panel, and two background utilities on one element resolve by
    // stylesheet order, not by what you wrote last. The panel ground is also
    // the better call here — a near-white card with the ink border reads as
    // "lifted" against the section's gray, while the supporting cards stay
    // tinted. Differentiating the tiers by ground, not just by size.
    const shell = `${cardTier.primary} p-7 sm:p-9 flex`;

    return solution.detailSlug ? (
      <Link href={`/solutions/${solution.detailSlug}`} className={`group ${shell}`}>
        {inner}
      </Link>
    ) : (
      <div className={shell}>{inner}</div>
    );
  }

  const shell = "p-7 sm:p-8 flex flex-col h-full bg-accent-soft";

  return solution.detailSlug ? (
    <Link href={`/solutions/${solution.detailSlug}`} className={`${cardTier.interactive} ${shell}`}>
      {body}
    </Link>
  ) : (
    <div className={`${cardTier.quiet} ${shell}`}>{body}</div>
  );
}
