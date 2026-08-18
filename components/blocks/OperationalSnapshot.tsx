import { ArtifactFrame } from "./ArtifactFrame";

// Illustrative artifact for operational visibility — the hero's anchor.
// Figures are decorative UI content, not client data.
const bars = [38, 52, 46, 61, 55, 70, 64, 78];

const statusRows = [
  { label: "Receiving", status: "On track" },
  { label: "Pick & Pack", status: "2 delayed" },
  { label: "Shipping", status: "On track" },
  { label: "Inventory Sync", status: "On track" },
];

export function OperationalSnapshot({ className = "" }: { className?: string }) {
  return (
    <ArtifactFrame title="Operations Overview" className={className}>
      <div className="grid grid-cols-3 gap-3 sm:gap-4">
        <div>
          <p className="font-mono text-[0.6rem] uppercase tracking-[0.05em] text-dark-ink-2">
            Order accuracy
          </p>
          <p className="mt-1.5 text-xl sm:text-2xl font-semibold text-dark-ink tabular-nums">98.4%</p>
          <p className="mt-1 font-mono text-[0.65rem] text-dark-accent">▲ 1.2%</p>
        </div>
        <div>
          <p className="font-mono text-[0.6rem] uppercase tracking-[0.05em] text-dark-ink-2">
            Open tasks
          </p>
          <p className="mt-1.5 text-xl sm:text-2xl font-semibold text-dark-ink tabular-nums">12</p>
          <p className="mt-1 font-mono text-[0.65rem] text-dark-ink-2">— steady</p>
        </div>
        <div>
          <p className="font-mono text-[0.6rem] uppercase tracking-[0.05em] text-dark-ink-2">
            Avg. fulfillment
          </p>
          <p className="mt-1.5 text-xl sm:text-2xl font-semibold text-dark-ink tabular-nums">1.8h</p>
          <p className="mt-1 font-mono text-[0.65rem] text-dark-accent">▼ 0.3h</p>
        </div>
      </div>

      <div className="mt-6 flex items-end gap-1.5 h-16 sm:h-20">
        {bars.map((h, i) => (
          <div
            key={i}
            className={`flex-1 rounded-[2px] ${
              i === bars.length - 1 ? "bg-dark-accent" : "bg-dark-border-strong"
            }`}
            style={{ height: `${h}%` }}
          />
        ))}
      </div>

      <div className="mt-6 space-y-2.5 border-t border-dark-border pt-5">
        {statusRows.map((row) => (
          <div key={row.label} className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-2 text-dark-ink-2">
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 rounded-full ${
                  row.status === "On track" ? "bg-dark-border-strong" : "bg-dark-accent"
                }`}
              />
              {row.label}
            </span>
            <span className="font-mono text-xs text-dark-ink-2">{row.status}</span>
          </div>
        ))}
      </div>
    </ArtifactFrame>
  );
}
