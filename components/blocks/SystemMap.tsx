import { ArtifactFrame, ArtifactStat } from "./ArtifactFrame";

// Illustrative artifact for System Integrations. Figures are decorative UI
// content, not client data.
// Sources are systems of record; outputs are what consumes the data. Keeping
// that distinction clean matters — the integrations solution page describes
// the inventory platform as a source, so it must not also appear as an output.
const sources = ["WMS", "ERP", "Accounting"];
const outputs = ["Shipping", "Reporting", "Customer portal"];

function Node({ label, accent = false }: { label: string; accent?: boolean }) {
  return (
    <div
      className={`rounded-sm border px-3 py-2 text-center font-mono text-[0.65rem] ${
        accent
          ? "border-dark-accent bg-dark-accent/10 text-dark-accent"
          : "border-dark-border-strong text-dark-ink-2"
      }`}
    >
      {label}
    </div>
  );
}

export function SystemMap({ className = "" }: { className?: string }) {
  return (
    <ArtifactFrame title="System map" className={className}>
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-4">
        <div className="space-y-2.5">
          {sources.map((s) => (
            <Node key={s} label={s} />
          ))}
        </div>

        <div className="flex flex-col items-center gap-1">
          <span aria-hidden="true" className="h-px w-6 bg-dark-border-strong" />
          <div className="rounded-sm border border-dark-accent bg-dark-accent/10 px-2.5 py-3 text-center">
            <p className="font-mono text-[0.6rem] uppercase tracking-[0.05em] text-dark-accent leading-tight">
              Integration
              <br />
              layer
            </p>
          </div>
          <span aria-hidden="true" className="h-px w-6 bg-dark-border-strong" />
        </div>

        <div className="space-y-2.5">
          {outputs.map((o) => (
            <Node key={o} label={o} />
          ))}
        </div>
      </div>

      <ArtifactStat
        label="Re-entry points"
        value={
          <>
            <span className="text-dark-ink-2">6</span>
            <span className="text-dark-ink-2 mx-1.5">→</span>
            <span className="text-dark-accent">1</span>
          </>
        }
      />
    </ArtifactFrame>
  );
}
