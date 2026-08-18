import type { CredibilityItem } from "@/lib/types";

export function CredibilityList({ items }: { items: CredibilityItem[] }) {
  return (
    <ul className="space-y-5">
      {items.map((item) => (
        <li key={item.label} className="flex gap-3">
          <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 rounded-full border border-border-strong shrink-0" />
          <div>
            <p className="font-semibold text-base text-ink">{item.label}</p>
            <p className="mt-0.5 text-base text-ink-2 leading-relaxed">{item.description}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
