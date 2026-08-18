import type { Metadata } from "next";
import { Section } from "@/components/layout/Section";
import { IndustryDetailBlock } from "@/components/blocks/IndustryDetailBlock";
import { CTABanner } from "@/components/blocks/CTABanner";
import { industries } from "@/content/industries";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "ATG works with warehousing, distribution, fulfillment, logistics, and light manufacturing businesses on the operational patterns specific to each.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      <Section className="border-b-0" topPadding="tight">
        <div className="max-w-2xl">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.08em] text-accent-ink">Industries</p>
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1] text-ink">
            Built for operations businesses, not IT departments in general.
          </h1>
          <p className="mt-6 text-xl text-ink-2 leading-relaxed">
            ATG works with warehousing, distribution, fulfillment, logistics, and light manufacturing
            businesses — industries where operational complexity has outgrown manual processes.
          </p>
        </div>
      </Section>

      <Section>
        {industries.map((industry) => (
          <IndustryDetailBlock key={industry.slug} industry={industry} />
        ))}
      </Section>

      <Section bg="dark" className="border-b-0">
        <CTABanner
          heading="Don't see your exact industry? If the problems sound familiar, we can help."
          cta={{ label: "Schedule a Discovery Call", href: "/contact" }}
        />
      </Section>
    </>
  );
}
