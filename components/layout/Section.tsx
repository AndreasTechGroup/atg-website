import type { ReactNode } from "react";
import { Container } from "./Container";

// Each bg variant bundles its own background/text/border so nothing ever
// collides with a same-property override — see the nav-logo bug that exact
// pattern caused earlier.
const styleByBg = {
  default: "bg-bg text-ink border-border",
  subtle: "bg-bg-subtle text-ink border-border",
  panel: "bg-panel text-ink border-border",
  dark: "bg-dark-bg text-dark-ink border-dark-border",
} as const;

const topPadClass = {
  default: "pt-20 sm:pt-28 lg:pt-32",
  tight: "pt-14 sm:pt-20 lg:pt-24",
} as const;

const bottomPadClass = "pb-20 sm:pb-28 lg:pb-32";

export function Section({
  children,
  bg = "default",
  id,
  className = "",
  topPadding = "default",
}: {
  children: ReactNode;
  bg?: keyof typeof styleByBg;
  id?: string;
  className?: string;
  topPadding?: keyof typeof topPadClass;
}) {
  return (
    <section
      id={id}
      className={`${styleByBg[bg]} ${topPadClass[topPadding]} ${bottomPadClass} border-b ${className}`}
    >
      <Container>{children}</Container>
    </section>
  );
}
