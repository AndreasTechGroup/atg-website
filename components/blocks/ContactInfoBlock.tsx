import { site } from "@/lib/site";

// One published address, deliberately. A second "Direct — mehki@…" line was
// removed along with the rest of the founder-centric framing: with the name
// gone everywhere else, a personal address reintroduced the same "who's that?"
// question. Both surfaces that use this (Contact sidebar, Footer) already sit
// under an "Email"/"Contact" heading, so no per-address label is needed.
export function ContactInfoBlock({ iconOnly = false }: { iconOnly?: boolean }) {
  if (iconOnly) {
    return (
      <a
        href={`mailto:${site.email}`}
        aria-label={`Email ${site.email}`}
        title={site.email}
        className="inline-flex h-9 w-9 items-center justify-center text-ink-2 transition-colors hover:text-accent-ink"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="1.5" y="3.5" width="13" height="9" rx="1.2" />
          <path d="M2 4.5l6 5 6-5" />
        </svg>
      </a>
    );
  }

  return (
    <a
      href={`mailto:${site.email}`}
      className="text-sm text-ink-2 hover:text-accent-ink transition-colors break-words"
    >
      {site.email}
    </a>
  );
}
