import { Button } from "@/components/ui/Button";

// Always renders on the dark surface (Section bg="dark") — text/button
// colors are hardcoded to the fixed dark-* tokens rather than the
// theme-flipping ink/bg ones, so this stays correct in both site themes.
export function CTABanner({
  heading,
  cta,
}: {
  heading: string;
  cta: { label: string; href: string };
}) {
  return (
    <div className="text-center py-6">
      <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-dark-ink max-w-xl mx-auto">
        {heading}
      </h2>
      <div className="mt-8">
        <Button href={cta.href} variant="onDark">
          {cta.label}
        </Button>
      </div>
    </div>
  );
}
