import type { AoifStep, CredibilityItem } from "@/lib/types";

// "AOIF" is an INTERNAL name only — it must never appear in customer-facing
// copy. It was on the site until a branding review removed it: the acronym is
// never expanded anywhere, its letters don't map to the six steps below, and a
// prospect has no way to decode it. The six step names already explain the
// process on their own. Surface it as "How ATG works", not as an acronym.
// (Filenames, component names, and types below keep AOIF for continuity.)

export const aoifSteps: AoifStep[] = [
  { label: "Discover", description: "Understand how the business actually operates today." },
  { label: "Analyze", description: "Find the bottlenecks, the risks, and where automation would actually help." },
  { label: "Design", description: "Plan a solution built around the real workflow, not a generic template." },
  { label: "Implement", description: "Build and deploy the solution with minimal disruption." },
  { label: "Validate", description: "Confirm the solution works the way the operation actually needs it to." },
  { label: "Optimize", description: "Refine and support the solution as the business keeps changing." },
];

export const credibilityItems: CredibilityItem[] = [
  {
    label: "Operations-first approach",
    description: "We study how the work gets done before we talk about technology.",
  },
  {
    label: "Practical recommendations",
    description: "We recommend what makes sense for your business, not what's newest or most profitable for us.",
  },
  {
    label: "Long-term partnership",
    description: "We aim to be the firm you call as your operation keeps changing, not a one-time vendor.",
  },
  {
    label: "Measurable results",
    description: "Every project is built around outcomes you can see and verify.",
  },
];
