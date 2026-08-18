import type { Metadata } from "next";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { ServiceDetailBlock } from "@/components/blocks/ServiceDetailBlock";
import { CTABanner } from "@/components/blocks/CTABanner";
import { ExceptionReport } from "@/components/blocks/ExceptionReport";
import { WorkflowTrace } from "@/components/blocks/WorkflowTrace";
import { SystemMap } from "@/components/blocks/SystemMap";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ProjectLifecycle } from "@/components/blocks/ProjectLifecycle";
import { SystemsAccess } from "@/components/blocks/SystemsAccess";
import { JsonLd } from "@/components/JsonLd";
import { servicesSchema } from "@/lib/structured-data";
import { flagshipService, otherServices } from "@/content/services";
import { lifecycleStages, accessPractices } from "@/content/engagement";

// One illustrative artifact per service that has a natural visual form.
// Services without one (Business Systems, Technology Advisory) render
// text-only — the block collapses cleanly.
const artifactBySlug: Record<string, React.ReactNode> = {
  "dashboards-reporting": <ExceptionReport />,
  "workflow-automation": <WorkflowTrace />,
  integrations: <SystemMap />,
};

export const metadata: Metadata = {
  title: "Services",
  description:
    "Operations Technology Assessments, dashboards, workflow automation, business systems, integrations, and technology advisory for operations-focused businesses.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={servicesSchema()} />
      <Section className="border-b-0" topPadding="tight">
        <div className="max-w-2xl">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.08em] text-accent-ink">Services</p>
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1] text-ink">
            Practical solutions built around your operation.
          </h1>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-10 max-w-4xl">
          <div className="border-t border-border-strong pt-5">
            <p className="font-semibold text-ink">Not sure where to start?</p>
            <p className="mt-2 text-base text-ink-2 leading-relaxed">
              The Operations Technology Assessment identifies the systems, processes, and
              opportunities that will have the biggest impact — best when there&rsquo;s more than one
              issue, visibility is poor, or several systems don&rsquo;t talk to each other.
            </p>
            <div className="mt-4">
              <Button href="#assessment" variant="secondary" size="sm">
                Learn about the Assessment
              </Button>
            </div>
          </div>

          <div className="border-t border-border-strong pt-5">
            <p className="font-semibold text-ink">Already know what you need?</p>
            <p className="mt-2 text-base text-ink-2 leading-relaxed">
              If you already know the system, dashboard, or integration you&rsquo;re after, we can
              scope that project directly — no assessment required first.
            </p>
            <div className="mt-4">
              <Button href="/contact" variant="secondary" size="sm">
                Discuss your project
              </Button>
            </div>
          </div>
        </div>
      </Section>

      <Section>
        <ServiceDetailBlock service={flagshipService} />
        <div className="mt-10">
          {otherServices.map((service) => (
            <ServiceDetailBlock
              key={service.slug}
              service={service}
              artifact={artifactBySlug[service.slug]}
            />
          ))}
        </div>
      </Section>

      <Section bg="subtle" id="how-projects-run">
        <SectionHeader
          eyebrow="Working with ATG"
          heading="What working together looks like."
          lede="From the first call through ongoing support — so you know what you're agreeing to before you agree to it."
        />
        <ProjectLifecycle stages={lifecycleStages} />
      </Section>

      <Section id="your-systems">
        <SectionHeader
          eyebrow="Access & security"
          heading="Working with your systems."
          lede="Most of this work means touching systems your operation depends on. Here's how we handle that."
        />
        <div className="max-w-3xl">
          <SystemsAccess practices={accessPractices} />
        </div>
      </Section>

      <Section bg="dark" className="border-b-0">
        <CTABanner
          heading="Not sure which service fits? Let's figure it out together."
          cta={{ label: "Schedule a Discovery Call", href: "/contact" }}
        />
      </Section>
    </>
  );
}
