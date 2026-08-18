import type { FeaturedSolution } from "@/lib/types";

// Illustrative scenarios only — not client case studies. No company names,
// quotes, or fabricated metrics belong in this file. See docs/decisions.md
// and content/case-studies.ts for how real engagements get published later.
//
// Exactly one entry carries `featured: true`. It leads the section full-width
// with an artifact; the rest render as supporting cards. Keep it to one —
// two featured cards is the same flat hierarchy this was meant to fix.
export const featuredSolutions: FeaturedSolution[] = [
  {
    scenario:
      "A distribution team re-keys the same order information into three separate systems every day.",
    problem:
      "Hours of repetitive manual entry, and every re-key is a chance for the numbers to stop matching.",
    approach:
      "Workflow Automation connects the systems that should already be talking to each other, so information is entered once.",
    isIllustrative: true,
    detailSlug: "warehouse-workflow-automation",
    featured: true,
  },
  {
    scenario:
      "A warehouse manager can't answer \"what's happening right now\" without walking the floor or calling around.",
    problem:
      "Decisions get made late, or without the full picture, because there's no single view of current operations.",
    approach:
      "An Operational Dashboard pulls existing data sources into one live view leadership can actually check.",
    isIllustrative: true,
    detailSlug: "operational-dashboard",
  },
  {
    scenario:
      "A fulfillment operation's inventory platform, shipping software, and accounting system all run independently.",
    problem:
      "Staff manually move information between them, and small inconsistencies compound into real errors.",
    approach:
      "A System Integration connects the platforms directly, so data moves automatically and stays consistent.",
    isIllustrative: true,
    detailSlug: "connected-systems",
  },
];
