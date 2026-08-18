import type { ReactNode } from "react";
import Link from "next/link";

const base =
  "inline-flex items-center justify-center rounded-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

const variants = {
  primary: "bg-ink text-bg hover:bg-ink/90",
  secondary: "border border-border-strong text-ink hover:border-ink hover:bg-bg-subtle",
  onDark: "bg-dark-ink text-dark-bg hover:bg-dark-ink/90",
} as const;

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-5 py-3 text-sm sm:text-base",
} as const;

export function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  onClick,
  type,
}: {
  children: ReactNode;
  href?: string;
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  onClick?: () => void;
  type?: "button" | "submit";
}) {
  const className = `${base} ${variants[variant]} ${sizes[size]}`;

  if (href) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type ?? "button"} onClick={onClick} className={className}>
      {children}
    </button>
  );
}
