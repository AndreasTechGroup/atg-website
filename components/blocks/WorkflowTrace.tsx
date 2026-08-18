import { ArtifactFrame, ArtifactStat } from "./ArtifactFrame";

// Illustrative artifact for Workflow Automation. Figures are decorative UI
// content, not client data — same convention as OperationalSnapshot.
const steps = [
  { label: "Order received", note: "automatic · 0s", wasManual: false },
  { label: "Stock check", note: "was manual · now 2s", wasManual: true },
  { label: "Pick list issued", note: "automatic · 3s", wasManual: false },
  { label: "Customer notified", note: "automatic · 3s", wasManual: false },
];

export function WorkflowTrace({ className = "" }: { className?: string }) {
  return (
    <ArtifactFrame title="Workflow trace" className={className}>
      <ol className="space-y-0">
        {steps.map((step, i) => (
          <li key={step.label} className="relative flex gap-4 pb-5 last:pb-0">
            {i < steps.length - 1 ? (
              <span
                aria-hidden="true"
                className="absolute left-[3px] top-3 h-full w-px bg-dark-border-strong"
              />
            ) : null}
            <span
              aria-hidden="true"
              className={`relative z-10 mt-1.5 h-[7px] w-[7px] shrink-0 rounded-full ${
                step.wasManual ? "bg-dark-accent" : "bg-dark-border-strong"
              }`}
            />
            <div className="flex-1 flex items-baseline justify-between gap-3">
              <span className="text-sm text-dark-ink">{step.label}</span>
              <span className="font-mono text-[0.65rem] text-dark-ink-2 whitespace-nowrap">
                {step.note}
              </span>
            </div>
          </li>
        ))}
      </ol>
      <ArtifactStat
        label="Manual steps"
        value={
          <>
            <span className="text-dark-ink-2">4</span>
            <span className="text-dark-ink-2 mx-1.5">→</span>
            <span className="text-dark-accent">0</span>
          </>
        }
      />
    </ArtifactFrame>
  );
}
