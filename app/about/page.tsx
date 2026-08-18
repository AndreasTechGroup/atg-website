import type { Metadata } from "next";
import { Section } from "@/components/layout/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AOIFTimeline } from "@/components/blocks/AOIFTimeline";
import { ValuesList } from "@/components/blocks/ValuesList";
import { CTABanner } from "@/components/blocks/CTABanner";
import { aoifSteps } from "@/content/aoif";
import { values } from "@/content/values";

export const metadata: Metadata = {
  title: "About",
  description:
    "Why Andreas Technology Group exists, the operational experience it's built on, where the name comes from, and how the firm works.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      {/* Why ATG Exists */}
      <Section className="border-b-0" topPadding="tight">
        <div className="max-w-2xl">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.08em] text-accent-ink">About</p>
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1] text-ink">
            Why ATG exists.
          </h1>
          <p className="mt-6 text-xl text-ink-2 leading-relaxed">
            Andreas Technology Group exists to help growing operations businesses adapt, compete, and
            run more effectively — without needing the cost and complexity of building a large
            internal IT team.
          </p>
          <p className="mt-4 text-base text-ink-2 leading-relaxed">
            Most operations businesses aren&rsquo;t short on effort. They&rsquo;re carrying
            disconnected systems, spreadsheets, and manual processes that were never built to scale
            with them — not because better options don&rsquo;t exist, but because most companies
            don&rsquo;t have the time, budget, or in-house expertise to find and implement the right
            ones. Choosing the wrong technology can make that worse, not better. ATG exists to close
            that gap.
          </p>
        </div>
      </Section>

      {/* Background — firm-level origin, deliberately no founder byline */}
      <Section bg="subtle">
        <SectionHeader index={1} eyebrow="Experience" heading="Built from firsthand operational experience." />
        <div className="max-w-2xl space-y-4">
          <p className="text-base text-ink leading-relaxed">
            ATG was built from firsthand experience working inside distribution center technology
            and operations environments, where hundreds of devices, systems, spreadsheets, and manual
            processes had to work together every day.
          </p>
          <p className="text-base text-ink-2 leading-relaxed">
            Seeing how much time teams spent chasing information, re-entering data, and working around
            disconnected systems shaped the way ATG operates today: understand the operation first,
            then build technology that supports it.
          </p>
        </div>
      </Section>

      {/* Name Origin */}
      <Section>
        <SectionHeader index={2} eyebrow="The name" heading="Where “Andreas Technology Group” comes from." />
        <div className="max-w-2xl space-y-4">
          <p className="text-base text-ink-2 leading-relaxed">
            <span className="text-ink font-medium">Andreas</span> comes from the founder&rsquo;s
            middle name, Andrew — rooted in the Greek Andreas, associated with strength and courage.
            Those are the qualities ATG aims to help clients build: stronger, more resilient
            operations that can adapt as the business changes.
          </p>
          <p className="text-base text-ink-2 leading-relaxed">
            The name also carries a quiet connection to Northern California, echoing the San Andreas
            region where the company was founded, without making geography the whole identity.
          </p>
          <p className="text-base text-ink-2 leading-relaxed">
            <span className="text-ink font-medium">Technology Group</span> reflects the company&rsquo;s
            broader ambition. Rather than being defined by a single service, the name leaves room for
            ATG to grow — from operations technology consulting today into infrastructure, cloud, and
            cybersecurity over time.
          </p>
        </div>
      </Section>

      {/* How ATG Works */}
      <Section bg="subtle">
        <SectionHeader
          index={3}
          eyebrow="How we work"
          heading="Six steps, followed on every project."
          lede="From the first conversation through ongoing support."
        />
        <AOIFTimeline steps={aoifSteps} />
      </Section>

      {/* Values */}
      <Section>
        <SectionHeader index={4} eyebrow="What we believe" heading="The values behind every project." />
        <ValuesList values={values} />
      </Section>

      {/* CTA */}
      <Section bg="dark" className="border-b-0">
        <CTABanner
          heading="Curious how this would apply to your operation?"
          cta={{ label: "Schedule a Discovery Call", href: "/contact" }}
        />
      </Section>
    </>
  );
}
