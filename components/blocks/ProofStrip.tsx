import type { CredibilityItem } from "@/lib/types";

// Above-the-fold trailer for the full CredibilityList in the Why ATG section.
// Deliberately renders the same `credibilityItems` data — no separate copy to
// maintain, so the two surfaces can never drift apart.
export function ProofStrip({ items }: { items: CredibilityItem[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-7">
      {items.map((item) => (
        <div key={item.label} className="border-t border-border-strong pt-4">
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.065em] text-accent mb-2">
            {item.label}
          </p>
          <p className="text-base text-ink-2 leading-relaxed">{item.description}</p>
        </div>
      ))}
    </div>
  );
}
