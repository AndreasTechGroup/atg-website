import type { Industry } from "@/lib/types";

export const industries: Industry[] = [
  {
    slug: "warehousing",
    name: "Warehousing",
    oneLiner: "Independent warehouses and storage operations.",
    description:
      "Warehouses depend on employees, devices, and internal workflows to keep inventory and operations moving — often held together by trackers and manual documentation.",
    patterns: ["Inventory tracking", "Device & documentation workflows", "Shift coordination"],
  },
  {
    slug: "distribution",
    name: "Distribution",
    oneLiner: "Regional distributors and wholesalers.",
    description:
      "Distributors manage inventory, receiving, shipping, customer orders, and suppliers — usually across more systems than any one report can capture.",
    patterns: ["Receiving & shipping coordination", "Supplier & customer workflows", "Operational reporting"],
  },
  {
    slug: "fulfillment",
    name: "Fulfillment",
    oneLiner: "E-commerce and B2B order fulfillment.",
    description:
      "Fulfillment operations handle order processing, inventory, packing, and shipping under constant volume and accuracy pressure.",
    patterns: ["Order processing", "Inventory accuracy", "Packing & shipping throughput"],
  },
  {
    slug: "logistics",
    name: "Logistics",
    oneLiner: "Local and regional logistics companies.",
    description:
      "Logistics teams coordinate freight, transportation, delivery, and dispatch, often supporting warehouse operations at the same time.",
    patterns: ["Dispatch coordination", "Freight & delivery tracking", "Cross-team communication"],
  },
  {
    slug: "light-manufacturing",
    name: "Light Manufacturing",
    oneLiner: "Smaller manufacturing operations.",
    description:
      "Manufacturing teams manage production, materials, equipment, quality checks, and maintenance through a mix of manual and digital processes.",
    patterns: ["Production tracking", "Equipment & maintenance records", "Quality & materials management"],
  },
];
