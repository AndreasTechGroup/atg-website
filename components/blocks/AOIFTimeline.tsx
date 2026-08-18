import type { AoifStep } from "@/lib/types";

export function AOIFTimeline({ steps }: { steps: AoifStep[] }) {
  return (
    <ol className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-4 gap-y-8">
      {steps.map((step, i) => (
        <li key={step.label} className="relative pt-5">
          <span
            aria-hidden="true"
            className="absolute top-0 left-0 h-1.5 w-1.5 rounded-full bg-accent"
          />
          {i < steps.length - 1 ? (
            <span
              aria-hidden="true"
              className="hidden lg:block absolute top-[3px] left-3 h-px w-[calc(100%-0.5rem)] bg-border-strong"
            />
          ) : null}
          <p className="font-mono text-xs text-ink-3 mb-1">{String(i + 1).padStart(2, "0")}</p>
          <p className="font-semibold text-base text-ink">{step.label}</p>
          <p className="mt-1.5 text-sm text-ink-2 leading-relaxed">{step.description}</p>
        </li>
      ))}
    </ol>
  );
}
