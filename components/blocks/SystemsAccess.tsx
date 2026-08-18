import type { AccessPractice } from "@/content/engagement";

export function SystemsAccess({ practices }: { practices: AccessPractice[] }) {
  return (
    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-7">
      {practices.map((practice) => (
        <li key={practice.label} className="flex gap-3.5">
          {/* Simple check mark — these are commitments, not features */}
          <svg
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="mt-0.5 shrink-0 text-accent"
            aria-hidden="true"
          >
            <path d="M3.5 9.5l3.5 3.5 7.5-8" />
          </svg>
          <div>
            <p className="font-semibold text-ink text-base">{practice.label}</p>
            <p className="mt-1 text-base text-ink-2 leading-relaxed">{practice.detail}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
