import Link from "next/link";
import type { Industry } from "@/lib/types";
import { IndustryIcon } from "./IndustryIcon";
import { cardTier } from "@/lib/card-tiers";

export function IndustryCard({ industry }: { industry: Industry }) {
  return (
    <Link
      href={`/industries#${industry.slug}`}
      className={`${cardTier.interactive} block p-6 sm:p-7`}
    >
      <IndustryIcon
        slug={industry.slug}
        className="h-8 w-8 text-accent transition-colors group-hover:text-accent-ink"
      />
      <p className="mt-5 font-semibold text-ink">{industry.name}</p>
      <p className="mt-1.5 text-base text-ink-2 leading-relaxed">{industry.oneLiner}</p>
    </Link>
  );
}
