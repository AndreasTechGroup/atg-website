import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { BulletList } from "@/components/blocks/BulletList";
import { OperationalSnapshot } from "@/components/blocks/OperationalSnapshot";
import { WorkflowTrace } from "@/components/blocks/WorkflowTrace";
import { SystemMap } from "@/components/blocks/SystemMap";
import { CTABanner } from "@/components/blocks/CTABanner";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/structured-data";
import { solutionExamples } from "@/content/solution-examples";
import { services } from "@/content/services";

// The artifact family maps to the service the example belongs to, so a new
// solution page picks up the right visual automatically. Falls back to the
// operations snapshot for services without a dedicated artifact.
const artifactByService: Record<string, React.ReactNode> = {
  "dashboards-reporting": <OperationalSnapshot className="w-full max-w-md" />,
  "workflow-automation": <WorkflowTrace className="w-full max-w-md" />,
  integrations: <SystemMap className="w-full max-w-md" />,
};

export function generateStaticParams() {
  return solutionExamples.map((s) => ({ slug: s.slug }));
}

function getSolution(slug: string) {
  return solutionExamples.find((s) => s.slug === slug);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) return {};
  return {
    title: solution.title,
    description: solution.summary,
    alternates: { canonical: `/solutions/${solution.slug}` },
  };
}

export default async function SolutionExamplePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) notFound();

  const relatedService = services.find((s) => s.slug === solution.serviceSlug);

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Examples", path: "/solutions" },
          { name: solution.title, path: `/solutions/${solution.slug}` },
        ])}
      />
      <Section className="border-b-0" topPadding="tight">
        <Link href="/solutions" className="text-sm text-ink-2 hover:text-ink">
          ← All examples
        </Link>

        <div className="mt-8 max-w-2xl">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.08em] text-accent-ink">
            {solution.eyebrow}
          </p>
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1] text-ink">
            {solution.title}
          </h1>
          <p className="mt-6 text-xl text-ink-2 leading-relaxed">{solution.summary}</p>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="/contact">Schedule a Discovery Call</Button>
          {relatedService ? (
            <Button href={`/services#${relatedService.slug}`} variant="secondary">
              {relatedService.name}
            </Button>
          ) : null}
        </div>
      </Section>

      <Section bg="subtle">
        <div className="grid grid-cols-1 lg:grid-cols-[200px_1fr] gap-4 lg:gap-16">
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-ink-3 lg:pt-1">The problem</p>
          <p className="max-w-2xl text-xl text-ink leading-relaxed">{solution.problem}</p>
        </div>
      </Section>

      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <div>
            <p className="mb-5 font-mono text-xs uppercase tracking-[0.08em] text-ink-3">Current state</p>
            <BulletList items={solution.currentState} />
          </div>
          <div>
            <p className="mb-5 font-mono text-xs uppercase tracking-[0.08em] text-accent-ink">Future state</p>
            <BulletList items={solution.futureState} />
          </div>
        </div>
      </Section>

      <Section bg="subtle">
        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-16 items-start">
          <div>
            <p className="mb-5 font-mono text-xs uppercase tracking-[0.08em] text-ink-3">Expected outcomes</p>
            <BulletList items={solution.outcomes} />
          </div>
          <div>
            {artifactByService[solution.serviceSlug] ?? (
              <OperationalSnapshot className="w-full max-w-md" />
            )}
            <p className="mt-3 text-sm text-ink-3">Example view — not actual client data.</p>
          </div>
        </div>
      </Section>

      <Section bg="dark" className="border-b-0">
        <CTABanner
          heading="See what this could look like for your operation."
          cta={{ label: "Schedule a Discovery Call", href: "/contact" }}
        />
      </Section>
    </>
  );
}
