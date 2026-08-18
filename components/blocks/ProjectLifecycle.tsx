import type { LifecycleStage } from "@/content/engagement";

// The engagement journey, first contact through support. Distinct from the six
// delivery steps on Home/About — those describe how the work gets done inside a
// project; this describes what the relationship looks like around it.
export function ProjectLifecycle({ stages }: { stages: LifecycleStage[] }) {
  return (
    <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-x-6 gap-y-10">
      {stages.map((stage, i) => (
        <li key={stage.name} className="relative border-t border-border-strong pt-5">
          <div className="flex items-baseline gap-2 mb-2">
            <span className="font-mono text-xs text-accent tabular-nums">
              {String(i + 1).padStart(2, "0")}
            </span>
            {stage.note ? (
              <span className="font-mono text-[0.65rem] text-ink-3">{stage.note}</span>
            ) : null}
          </div>
          <p className="font-semibold text-ink mb-1.5">{stage.name}</p>
          <p className="text-base text-ink-2 leading-relaxed">{stage.detail}</p>
        </li>
      ))}
    </ol>
  );
}
