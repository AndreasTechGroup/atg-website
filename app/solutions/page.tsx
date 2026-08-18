import type { Metadata } from "next";
import { Section } from "@/components/layout/Section";
import { SolutionCard } from "@/components/blocks/SolutionCard";
import { CTABanner } from "@/components/blocks/CTABanner";
import { solutionExamples } from "@/content/solution-examples";
import { featuredSolutions } from "@/content/featured-solutions";
import { caseStudies } from "@/content/case-studies";

export const metadata: Metadata = {
  title: "Examples",
  description:
    "Worked examples showing common operational problems in warehousing, distribution, and fulfillment — and how ATG would approach each one.",
  alternates: { canonical: "/solutions" },
};

export default function SolutionsIndexPage() {
  const showRealCaseStudies = caseStudies.length > 0;

  // Lead with the same example the homepage features, so clicking
  // "See all examples" doesn't reshuffle what's in the lead position.
  // Derived from the `featured` flag rather than hand-ordering this array,
  // so the two surfaces can't drift apart.
  const leadSlug = featuredSolutions.find((s) => s.featured)?.detailSlug;
  const lead = solutionExamples.find((s) => s.slug === leadSlug);
  const ordered = lead
    ? [lead, ...solutionExamples.filter((s) => s !== lead)]
    : solutionExamples;

  return (
    <>
      <Section className="border-b-0" topPadding="tight">
        <div className="max-w-2xl">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.08em] text-accent-ink">Examples</p>
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1] text-ink">
            What this looks like in practice.
          </h1>
          <p className="mt-6 text-xl text-ink-2 leading-relaxed">
            Each example takes a problem we see repeatedly in operations businesses and walks through
            the current state, what changes, and what the operation gets out of it.
          </p>
          {!showRealCaseStudies ? (
            <p className="mt-4 text-sm text-ink-3">
              ATG is early-stage. These are worked examples built from common operational problems —
              not completed client work.
            </p>
          ) : null}
        </div>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {ordered.map((solution) => (
            <SolutionCard key={solution.slug} solution={solution} />
          ))}
        </div>
      </Section>

      <Section bg="dark" className="border-b-0">
        <CTABanner
          heading="Recognize your operation in any of these?"
          cta={{ label: "Schedule a Discovery Call", href: "/contact" }}
        />
      </Section>
    </>
  );
}
