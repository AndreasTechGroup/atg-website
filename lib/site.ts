// Single source of truth for canonical URL, org identity, and contact details.
// Used by metadata, sitemap, robots, and JSON-LD so they can never disagree.
//
// NEXT_PUBLIC_SITE_URL lets preview/staging deploys advertise their own origin.
// Falls back to the production domain so a missing env var can't emit
// localhost URLs into a live sitemap.
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://andreastechgroup.com"
).replace(/\/$/, "");

export const site = {
  name: "Andreas Technology Group",
  shortName: "ATG",
  tagline: "Technology That Improves Operations",
  description:
    "Andreas Technology Group helps warehousing, distribution, fulfillment, logistics, and manufacturing businesses reduce manual work, improve visibility, and build better operational systems.",
  email: "contact@andreastechgroup.com",
  // No second published address. See ContactInfoBlock for why.
  founder: "Mehki Roberson",
  areaServed: "Northern California",
} as const;

// Routes included in the sitemap, with relative crawl priority.
// Solution detail pages are appended from content at build time.
export const staticRoutes = [
  { path: "/", priority: 1.0 },
  { path: "/services", priority: 0.9 },
  { path: "/industries", priority: 0.8 },
  { path: "/solutions", priority: 0.8 },
  { path: "/about", priority: 0.7 },
  { path: "/contact", priority: 0.7 },
  { path: "/privacy", priority: 0.3 },
] as const;
