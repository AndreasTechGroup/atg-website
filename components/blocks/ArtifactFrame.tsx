import type { ReactNode } from "react";

// Shared chrome for the operational-artifact family (OperationalSnapshot,
// WorkflowTrace, SystemMap, ExceptionReport). Always dark, regardless of the
// site's own theme, so the artifacts read as one deliberate house style.
// These are plainly-drawn UI, never disguised as real client screenshots —
// see docs/decisions.md (no stock photography, illustrative artifacts only).
export function ArtifactFrame({
  title,
  children,
  className = "",
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-md border border-dark-border bg-dark-panel shadow-[0_20px_50px_-20px_rgba(0,0,0,0.45)] ${className}`}
    >
      <div className="flex items-center gap-2 border-b border-dark-border px-4 py-3">
        <span className="h-2 w-2 rounded-full bg-dark-border-strong" />
        <span className="h-2 w-2 rounded-full bg-dark-border-strong" />
        <span className="h-2 w-2 rounded-full bg-dark-border-strong" />
        <span className="ml-2 font-mono text-[0.65rem] uppercase tracking-[0.065em] text-dark-ink-2">
          {title}
        </span>
      </div>
      <div className="p-5 sm:p-6">{children}</div>
    </div>
  );
}

// Shared footer stat used across artifacts ("Manual steps 4 → 0" etc.)
export function ArtifactStat({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="mt-6 flex items-center justify-between border-t border-dark-border pt-4">
      <span className="font-mono text-[0.65rem] uppercase tracking-[0.05em] text-dark-ink-2">
        {label}
      </span>
      <span className="font-mono text-sm text-dark-ink tabular-nums">{value}</span>
    </div>
  );
}
