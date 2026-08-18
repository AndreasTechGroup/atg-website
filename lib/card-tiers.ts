// Three card tiers, defined once so the system can't drift per-component.
//
//   quiet       — flat hairline, non-interactive content blocks
//   interactive — hairline + accent top rule on hover, border darkens, 1px lift
//   primary     — 1.5px ink border + soft shadow, reserved for the flagship
//                 Assessment offer only
//
// Every clickable card uses `interactive` so hover behavior is identical
// sitewide (previously ServiceCard/IndustryCard had no hover state at all
// while FeaturedSolutionCard did).

const base = "relative rounded-sm overflow-hidden";

export const cardTier = {
  quiet: `${base} border border-border`,
  interactive: [
    base,
    "group border border-border transition-all duration-150",
    "hover:border-border-strong hover:-translate-y-px",
    "hover:shadow-[0_4px_16px_-6px_rgba(0,0,0,0.10)]",
    // accent top rule, revealed on hover
    "before:absolute before:inset-x-0 before:top-0 before:h-0.5 before:bg-accent",
    "before:origin-left before:scale-x-0 before:transition-transform before:duration-150",
    "hover:before:scale-x-100 focus-visible:before:scale-x-100",
  ].join(" "),
  primary: `${base} border-[1.5px] border-ink bg-panel shadow-[0_4px_20px_-8px_rgba(0,0,0,0.14)]`,
} as const;
