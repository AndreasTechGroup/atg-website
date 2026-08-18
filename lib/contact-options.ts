import { services } from "@/content/services";

// Deliberately not derived from content/industries.ts — the Industries page
// pairs short canonical names with supporting copy, but a form dropdown has
// to stand alone, so these carry a bit more description on their own.
export const industryChoices = [
  "Warehousing & Storage",
  "Distribution & Wholesale",
  "Fulfillment & E-commerce",
  "Logistics & Transportation",
  "Light Manufacturing",
  "Other",
];

export const helpTopicChoices = [...services.map((s) => s.name), "Not Sure Yet"];
