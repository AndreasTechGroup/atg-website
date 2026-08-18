// Replaces the former FounderNote. Deliberately carries no founder name or
// personal branding — ATG is being built as a firm, not a freelancer brand, so
// the narrative runs "here's the problem / here's why ATG exists / here's how
// we work" rather than "here's me." Don't reintroduce a byline here.
export function OriginNote({ heading, body }: { heading: string; body: string }) {
  return (
    <div className="mt-14 max-w-2xl border-t border-border-strong pt-7">
      <p className="font-mono text-xs uppercase tracking-[0.065em] text-ink-3 mb-3">Experience</p>
      <p className="font-semibold text-ink">{heading}</p>
      <p className="mt-2 text-base text-ink-2 leading-relaxed">{body}</p>
    </div>
  );
}
