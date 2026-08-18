import type { SolutionExample } from "@/lib/types";

// Illustrative solution examples — not client work. Each one shows how an
// ATG service would actually apply to a common operational problem, with
// enough specificity to be useful before ATG has published case studies.
// See docs/decisions.md and content/case-studies.ts.
export const solutionExamples: SolutionExample[] = [
  {
    slug: "operational-dashboard",
    title: "Operational Dashboard",
    serviceSlug: "dashboards-reporting",
    eyebrow: "Example — Dashboards & Reporting",
    summary: "Turning scattered data into one live view of the operation.",
    problem:
      "Leadership can't answer \"what's happening right now\" without walking the floor, calling supervisors, or waiting for someone to build a report — and by the time a report is finished, the numbers are already out of date.",
    currentState: [
      "A manager pulls a WMS export, a shipping report, and two or three spreadsheets to put together a weekly report.",
      "Exceptions — delays, short shipments, backorders — surface only when someone happens to notice them.",
      "No single view shows order accuracy, throughput, or open tasks in real time.",
    ],
    futureState: [
      "Existing data sources feed one live dashboard, updated automatically instead of assembled by hand.",
      "Leadership sees order accuracy, throughput, and exceptions as they happen, not at the end of the week.",
      "Reporting drops from hours of manual work to a few minutes of review.",
    ],
    outcomes: [
      "Faster decisions — problems get caught the day they happen, not the week after.",
      "Less manual reporting — the hours spent assembling data go back to the team.",
      "One source of truth — leadership and floor staff work from the same numbers.",
    ],
    isIllustrative: true,
  },
  {
    slug: "warehouse-workflow-automation",
    title: "Warehouse Workflow Automation",
    serviceSlug: "workflow-automation",
    eyebrow: "Example — Workflow Automation",
    summary: "Entering order information once instead of three times.",
    problem:
      "The same order details get typed into the WMS, the shipping platform, and accounting separately. Every re-key costs time, and every re-key is a chance for the three records to stop matching.",
    currentState: [
      "An order arrives by email or portal, and someone types it into the WMS by hand.",
      "The same details are re-entered into the shipping platform, then again into accounting at invoicing.",
      "When the numbers don't match across systems, someone has to work out which one is right.",
      "Approvals and status updates happen over email and text, so there's no record of who did what.",
    ],
    futureState: [
      "Order details are entered once and move to the WMS, shipping, and accounting automatically.",
      "Status changes trigger notifications instead of someone remembering to send them.",
      "Approvals follow a defined path, with a record of who approved what and when.",
      "Mismatches get flagged when they happen, not days later during reconciliation.",
    ],
    outcomes: [
      "Hours returned each week — re-keying time goes back to the team.",
      "Fewer mismatches — one entry point means the systems agree by default.",
      "Less key-person risk — the process runs the same way regardless of who's working.",
      "Faster order-to-ship — steps that used to wait on a person now happen immediately.",
    ],
    isIllustrative: true,
  },
  {
    slug: "connected-systems",
    title: "Connected Systems",
    serviceSlug: "integrations",
    eyebrow: "Example — System Integrations",
    summary: "Getting your inventory, shipping, and accounting systems to agree.",
    problem:
      "The inventory platform, shipping software, and accounting system each hold a version of the same order, and none of them talk to each other. Staff move information between them by hand, and the small differences compound until someone has to reconcile them.",
    currentState: [
      "Inventory counts live in one system, open orders in another, and invoices in a third.",
      "Someone exports a spreadsheet from one platform and re-types it into the next.",
      "Stock levels shown to customers lag behind what's actually on the shelf.",
      "Month-end means tracking down which system has the correct number.",
    ],
    futureState: [
      "The platforms exchange data directly through their APIs, as changes happen.",
      "An order entered in one system appears in the others without anyone moving it.",
      "Inventory counts reflect what's on the shelf now, not what was true this morning.",
      "A failed sync raises an alert instead of quietly leaving records out of step.",
    ],
    outcomes: [
      "Consistent numbers — the systems agree without anyone reconciling them by hand.",
      "Fewer oversells — inventory reflects real stock, so customers see what's actually available.",
      "Faster month-end — closing the books stops being an investigation.",
      "Room to add order volume without adding data-entry headcount.",
    ],
    isIllustrative: true,
  },
];
