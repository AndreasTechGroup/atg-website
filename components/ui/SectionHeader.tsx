export function SectionHeader({
  eyebrow,
  heading,
  lede,
  index,
  align = "left",
}: {
  eyebrow?: string;
  heading: string;
  lede?: string;
  /** Two-digit section index. Only pass where the page's SectionHeaders map
   *  its whole structure and read as an ordered argument — Home (01–05) and
   *  About (01–04). Services deliberately has none: its headers are trailing
   *  supplements to a service list, so numbering only the last two regions
   *  would imply a sequence that isn't there. Structure, not decoration.
   *
   *  Eyebrow copy is sentence case in source. It renders uppercase either way,
   *  but keeping source consistent stops the two conventions from drifting. */
  index?: number;
  align?: "left" | "center";
}) {
  const alignClass = align === "center" ? "text-center mx-auto" : "";

  return (
    <div className={`mb-14 sm:mb-16 ${alignClass}`}>
      {eyebrow ? (
        <div className="border-t border-border-strong pt-4 mb-6 flex items-baseline gap-3">
          {typeof index === "number" ? (
            <span className="font-mono text-xs text-accent tabular-nums">
              {String(index).padStart(2, "0")}
            </span>
          ) : null}
          <span className="font-mono text-xs uppercase tracking-[0.08em] text-ink-2">{eyebrow}</span>
        </div>
      ) : null}
      <div className="max-w-2xl">
        <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-ink">{heading}</h2>
        {lede ? <p className="mt-4 text-lg sm:text-xl text-ink-2 leading-relaxed">{lede}</p> : null}
      </div>
    </div>
  );
}
