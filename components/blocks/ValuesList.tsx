import type { Value } from "@/lib/types";

// Unordered list, not a sequence — no index numbers, same reasoning as
// ProblemList. See the comment there.
export function ValuesList({ values }: { values: Value[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-10">
      {values.map((value) => (
        <div key={value.name} className="border-t border-border-strong pt-5">
          <p className="text-lg font-semibold text-ink mb-2">{value.name}</p>
          <p className="text-base text-ink-2 leading-relaxed">{value.description}</p>
        </div>
      ))}
    </div>
  );
}
