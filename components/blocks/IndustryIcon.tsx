// Minimal line-art icons, one per industry. Geometric and structural —
// no gears, bulbs, or generic "tech" clip art, per the brand doc.
const icons = {
  warehousing: (
    <>
      <rect x="4" y="6" width="16" height="14" rx="0.5" />
      <path d="M4 11.5h16M4 15.5h16" />
      <path d="M9 20v-4M15 20v-4" />
      <path d="M4 6L12 3l8 3" />
    </>
  ),
  distribution: (
    <>
      <rect x="10" y="10" width="4" height="4" />
      <rect x="2.5" y="3" width="4" height="4" />
      <rect x="17.5" y="3" width="4" height="4" />
      <rect x="2.5" y="17" width="4" height="4" />
      <rect x="17.5" y="17" width="4" height="4" />
      <path d="M10.5 10.5L5 6.5M13.5 10.5L19 6.5M10.5 13.5L5 17.5M13.5 13.5L19 17.5" />
    </>
  ),
  fulfillment: (
    <>
      <path d="M4 8l8-4 8 4-8 4-8-4Z" />
      <path d="M4 8v8l8 4 8-4V8" />
      <path d="M12 12v8" />
    </>
  ),
  logistics: (
    <>
      <path d="M3 18c3-7 6-11 9-11s6 4 9 11" strokeDasharray="0.5 3.5" />
      <circle cx="3" cy="18" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="12" cy="7" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="21" cy="18" r="1.4" fill="currentColor" stroke="none" />
    </>
  ),
  "light-manufacturing": (
    <>
      <rect x="2.5" y="9" width="5" height="6" />
      <rect x="9.5" y="6" width="5" height="9" />
      <rect x="16.5" y="9" width="5" height="6" />
      <path d="M7.5 12h2M14.5 10.5h2" />
    </>
  ),
} as const;

export function IndustryIcon({
  slug,
  className = "",
}: {
  slug: string;
  className?: string;
}) {
  const icon = icons[slug as keyof typeof icons];
  if (!icon) return null;

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {icon}
    </svg>
  );
}
