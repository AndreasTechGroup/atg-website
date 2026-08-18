export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3 text-base text-ink-2 leading-relaxed">
          <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 rounded-full bg-border-strong shrink-0" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
