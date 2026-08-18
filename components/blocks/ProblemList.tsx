import type { ProblemItem } from "@/lib/types";

// No index numbers here: these six problems are an unordered list, not a
// sequence, so numbering them would be decoration — and it collided with the
// section index now sitting directly above. The AOIF timeline keeps its
// numbering because those steps genuinely run in order.
export function ProblemList({ items }: { items: ProblemItem[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
      {items.map((item) => (
        <div key={item.label} className="border-t border-border-strong pt-5">
          <p className="text-lg font-semibold text-ink mb-2">{item.label}</p>
          <p className="text-base text-ink-2 leading-relaxed">{item.description}</p>
        </div>
      ))}
    </div>
  );
}
