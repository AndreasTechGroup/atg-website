import type { ReactNode } from "react";
import Link from "next/link";

export function CTALink({ children, href }: { children: ReactNode; href: string }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-1.5 text-sm font-medium text-accent-ink underline decoration-border-strong decoration-1 underline-offset-4 hover:decoration-accent"
    >
      {children}
      <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
        →
      </span>
    </Link>
  );
}
