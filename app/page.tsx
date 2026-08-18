import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CTALink } from "@/components/ui/CTALink";
import { Hero } from "@/components/blocks/Hero";
import { ProofStrip } from "@/components/blocks/ProofStrip";
import { ProblemList } from "@/components/blocks/ProblemList";
import { ServiceCard } from "@/components/blocks/ServiceCard";
import { IndustryCard } from "@/components/blocks/IndustryCard";
import { AOIFTimeline } from "@/components/blocks/AOIFTimeline";
import { CredibilityList } from "@/components/blocks/CredibilityList";
import { OriginNote } from "@/components/blocks/OriginNote";
import { FeaturedSolutionCard } from "@/components/blocks/FeaturedSolutionCard";
import { WorkflowTrace } from "@/components/blocks/WorkflowTrace";
import { CTABanner } from "@/components/blocks/CTABanner";
import { flagshipService, otherServices } from "@/content/services";
import { industries } from "@/content/industries";
import { problems } from "@/content/problems";
import { aoifSteps, credibilityItems } from "@/content/aoif";
import { featuredSolutions } from "@/content/featured-solutions";
import { caseStudies } from "@/content/case-studies";

export default function Home() {
  // Prefer real case studies over illustrative examples the moment any exist.
  const showRealCaseStudies = caseStudies.length > 0;

  // Falls back gracefully if nothing is flagged featured — the section still
  // renders, just without a lead card.
  const leadExample = featuredSolutions.find((s) => s.featured);
  const supportingExamples = featuredSolutions.filter((s) => s !== leadExample);

  return (
    <>
      {/* 01 — Hero */}
      <section className="bg-bg pt-14 sm:pt-20 lg:pt-24">
        <Container>
          <Hero
            headline="Technology That Improves Operations."
            subhead="Helping warehousing, distribution, fulfillment, logistics, and manufacturing businesses reduce manual work, improve visibility, and build better operational systems."
            primaryCta={{ label: "Schedule a Discovery Call", href: "/contact" }}
            secondaryCta={{ label: "Learn About the Assessment", href: "/services#assessment" }}
          />
        </Container>
      </section>

      {/* Proof strip — trailer for the full list in section 05 */}
      <section className="bg-bg pt-12 sm:pt-16 pb-20 sm:pb-24 border-b border-border">
        <Container>
          <ProofStrip items={credibilityItems} />
        </Container>
      </section>

      {/* 02 — Problem */}
      <Section bg="subtle">
        <SectionHeader
          index={1}
          eyebrow="What slows operations down"
          heading="Operational problems cost more than most businesses realize."
        />
        <ProblemList items={problems} />
      </Section>

      {/* 03 — Services */}
      <Section id="services">
        <SectionHeader
          index={2}
          eyebrow="How we help"
          heading="Practical solutions built around your operation."
          lede="Not sure where to start? The Assessment is the best entry point. Already know what you need? Any service below can be scoped directly."
        />
        <div className="mb-6">
          <ServiceCard service={flagshipService} />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {otherServices.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </Section>

      {/* 04 — Industries */}
      <Section bg="subtle" id="industries">
        <SectionHeader index={3} eyebrow="Who we help" heading="Industries we serve" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {industries.map((industry) => (
            <IndustryCard key={industry.slug} industry={industry} />
          ))}
        </div>
      </Section>

      {/* 05 — Why ATG */}
      <Section id="why-atg">
        {/* Not "a proven process" — ATG has no published engagements yet, so
            "proven" is a claim it can't back. Claims structure, not proof. */}
        <SectionHeader
          index={4}
          eyebrow="Why ATG"
          heading="The same process on every project."
        />
        <div className="mb-14">
          <p className="font-mono text-xs uppercase tracking-[0.065em] text-ink-3 mb-6">
            How ATG works
          </p>
          <AOIFTimeline steps={aoifSteps} />
        </div>
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.065em] text-ink-3 mb-6">
            Why businesses work with ATG
          </p>
          <div className="max-w-2xl">
            <CredibilityList items={credibilityItems} />
          </div>
        </div>
        <OriginNote
          heading="Built from firsthand operations experience"
          body="After working inside distribution center technology and operations environments — chasing information, re-entering data, and working around disconnected systems — ATG was created to replace manual work with systems that scale."
        />
      </Section>

      {/* 06 — Examples */}
      <Section bg="subtle" id="featured-solutions">
        <SectionHeader
          index={5}
          eyebrow="Examples"
          heading="What this looks like in practice."
          lede={
            showRealCaseStudies
              ? undefined
              : "ATG is early-stage. The examples below show common operational problems and how we'd approach them — not completed client work."
          }
        />
        {!showRealCaseStudies ? (
          <>
            {/* One featured example leads, two support it. Three cards of equal
                weight gave the reader no entry point. */}
            {leadExample ? (
              <div className="mb-5 sm:mb-6">
                <FeaturedSolutionCard
                  solution={leadExample}
                  artifact={<WorkflowTrace className="w-full" />}
                />
              </div>
            ) : null}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">
              {supportingExamples.map((solution, i) => (
                <FeaturedSolutionCard key={i} solution={solution} />
              ))}
            </div>
            <div className="mt-10">
              <CTALink href="/solutions">See all examples</CTALink>
            </div>
          </>
        ) : null}
      </Section>

      {/* 07 — CTA */}
      <Section bg="dark" className="border-b-0">
        <CTABanner
          heading="Let's improve how your business operates."
          cta={{ label: "Schedule a Discovery Call", href: "/contact" }}
        />
      </Section>
    </>
  );
}
