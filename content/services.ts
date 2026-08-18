import type { Service } from "@/lib/types";

// Voice: see docs/voice-guide.md. The `solution` fields in particular should
// describe what actually happens — not name consulting deliverables
// ("stakeholder interviews", "requirements gathering", "current-state
// assessment"). Ask whether an operations manager would say it out loud.
export const services: Service[] = [
  {
    slug: "assessment",
    name: "Operations Technology Assessment",
    oneLiner:
      "The starting point — a clear-eyed look at what's slowing your operation down, and what to fix first.",
    problem:
      "Leadership knows something is slowing the operation down, but not which problem to fix first or what fixing it would take.",
    solution:
      "We talk to the people doing the work, walk the process end to end, and review the systems you already run — then hand back a prioritized list of what to fix first.",
    outcome:
      "A clear picture of what's costing you time, what to fix first, and what each fix involves.",
    priceNote: "Starting at $1,500",
    flagship: true,
  },
  {
    slug: "dashboards-reporting",
    name: "Dashboards & Reporting",
    oneLiner:
      "Real-time visibility into labor, throughput, exceptions, and performance — instead of an end-of-week spreadsheet.",
    problem:
      "Managers spend hours each week manually collecting data from multiple sources to build reports that are outdated by the time they're finished.",
    solution:
      "We agree on which numbers actually matter, connect the systems that hold them, and build one view that updates itself.",
    outcome:
      "Leadership spends less time gathering information and more time acting on it.",
    priceNote: "Scoped after discovery",
  },
  {
    slug: "workflow-automation",
    name: "Workflow Automation",
    oneLiner:
      "Remove the repetitive manual steps — re-keying orders, chasing approvals, manual notifications — eating into your team's day.",
    problem:
      "Staff re-enter the same information across systems, wait on approvals sitting in someone's inbox, and chase updates that should send themselves.",
    solution:
      "We map how the work runs today, then build and test the automation that takes the manual steps out of it.",
    outcome:
      "Employees spend less time on repetitive work, and the process runs the same way every time.",
    priceNote: "Scoped after discovery",
  },
  {
    slug: "business-systems",
    name: "Business Systems",
    oneLiner:
      "Replace the spreadsheets tracking assets, shift handoffs, and requests that became operational systems by accident.",
    problem:
      "Asset tracking, shift handoffs, and operational requests run on spreadsheets and paper that were never built to carry that load.",
    solution:
      "We work through how your team actually uses the spreadsheet today, then build a real system to replace it — tested with the people who'll use it, and documented.",
    outcome:
      "You can see who did what and when, the process runs the same way every shift, and it holds up as volume grows.",
    priceNote: "Scoped after discovery",
  },
  {
    slug: "integrations",
    name: "System Integrations",
    oneLiner:
      "Connect your WMS, accounting, and shipping platforms so data moves automatically instead of by hand.",
    problem:
      "Your platforms don't talk to each other, so staff move information between them by hand — duplicating work and letting the numbers drift apart.",
    solution:
      "We map which system holds what, then connect them through their APIs — with error handling so a failed sync raises a flag instead of going unnoticed.",
    outcome:
      "Information moves automatically and consistently across the systems you already use.",
    priceNote: "Scoped after discovery",
  },
  {
    slug: "technology-advisory",
    name: "Technology Advisory",
    oneLiner:
      "A second opinion on what to buy, build, or automate — before you spend on the wrong software.",
    problem:
      "Leadership knows technology could help but isn't sure what to buy, what to build, or what to automate first.",
    solution:
      "A look at what you're running today, and a plan for what to change, in what order, and roughly what it costs.",
    outcome:
      "A practical plan for improving technology over time, without guesswork.",
    priceNote: "Scoped after discovery",
  },
];

export const flagshipService = services.find((s) => s.flagship)!;
export const otherServices = services.filter((s) => !s.flagship);
