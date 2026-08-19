import { site } from "@/lib/site";

// One published address, deliberately. A second "Direct — mehki@…" line was
// removed along with the rest of the founder-centric framing: with the name
// gone everywhere else, a personal address reintroduced the same "who's that?"
// question. Both surfaces that use this (Contact sidebar, Footer) already sit
// under an "Email"/"Contact" heading, so no per-address label is needed.
export function ContactInfoBlock({ compact = false }: { compact?: boolean }) {
  return (
    <a
      href={`mailto:${site.email}`}
      className={`${
        compact ? "text-sm whitespace-nowrap" : "text-base sm:text-lg break-words"
      } text-ink hover:text-accent-ink transition-colors`}
    >
      {site.email}
    </a>
  );
}
