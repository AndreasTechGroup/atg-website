export function Badge({ label }: { label: string }) {
  return (
    <span className="inline-block rounded-full border border-accent/30 bg-accent-soft px-3 py-1 font-mono text-xs text-accent-ink">
      {label}
    </span>
  );
}
