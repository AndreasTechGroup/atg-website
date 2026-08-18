import { Button } from "@/components/ui/Button";
import { OperationalSnapshot } from "./OperationalSnapshot";

export function Hero({
  headline,
  subhead,
  primaryCta,
  secondaryCta,
}: {
  headline: string;
  subhead: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
}) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-16 lg:gap-10 items-center py-4 sm:py-10 lg:py-14">
      <div>
        <h1 className="text-5xl sm:text-6xl lg:text-[4rem] font-semibold tracking-tight leading-[1.05] text-ink">
          {headline}
        </h1>
        <p className="mt-7 text-xl text-ink-2 max-w-2xl leading-relaxed">{subhead}</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href={primaryCta.href}>{primaryCta.label}</Button>
          {secondaryCta ? (
            <Button href={secondaryCta.href} variant="secondary">
              {secondaryCta.label}
            </Button>
          ) : null}
        </div>
      </div>
      <OperationalSnapshot className="w-full max-w-md mx-auto lg:max-w-none" />
    </div>
  );
}
