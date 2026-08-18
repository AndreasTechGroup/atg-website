const sources = {
  mark: { light: "/logo/atg-mark.svg", dark: "/logo/atg-mark-inverted.svg" },
  horizontal: { light: "/logo/atg-horizontal.svg", dark: "/logo/atg-horizontal-inverted.svg" },
} as const;

export function Logo({
  variant = "horizontal",
  className = "",
}: {
  variant?: keyof typeof sources;
  className?: string;
}) {
  const { light, dark } = sources[variant];
  const alt = "Andreas Technology Group";

  return (
    <span className={`inline-block ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={light} alt={alt} className="block h-full w-auto dark:hidden" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={dark} alt={alt} className="hidden h-full w-auto dark:block" />
    </span>
  );
}
