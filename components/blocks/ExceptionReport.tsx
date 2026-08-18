import { ArtifactFrame, ArtifactStat } from "./ArtifactFrame";

// Illustrative artifact for Dashboards & Reporting. Figures are decorative UI
// content, not client data.
const rows = [
  { label: "Short picks", count: 7, severity: "high" },
  { label: "Unreceived POs", count: 3, severity: "medium" },
  { label: "Sync failures", count: 1, severity: "medium" },
  { label: "Aged exceptions", count: 12, severity: "high" },
];

const trend = [42, 55, 38, 61, 47, 35, 28];

export function ExceptionReport({ className = "" }: { className?: string }) {
  return (
    <ArtifactFrame title="Exception report" className={className}>
      <div className="space-y-2.5">
        {rows.map((row) => (
          <div key={row.label} className="flex items-center justify-between gap-3">
            <span className="flex items-center gap-2 text-sm text-dark-ink-2">
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 rounded-full ${
                  row.severity === "high" ? "bg-dark-accent" : "bg-dark-border-strong"
                }`}
              />
              {row.label}
            </span>
            <span className="font-mono text-sm text-dark-ink tabular-nums">{row.count}</span>
          </div>
        ))}
      </div>

      <div className="mt-6">
        <p className="font-mono text-[0.6rem] uppercase tracking-[0.05em] text-dark-ink-2 mb-2.5">
          Daily exception volume
        </p>
        <div className="flex items-end gap-1.5 h-12">
          {trend.map((h, i) => (
            <div
              key={i}
              className={`flex-1 rounded-[2px] ${
                i === trend.length - 1 ? "bg-dark-accent" : "bg-dark-border-strong"
              }`}
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>

      <ArtifactStat label="Hand-built reports" value={<span className="text-dark-accent">0</span>} />
    </ArtifactFrame>
  );
}
