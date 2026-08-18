import type { MetadataRoute } from "next";
import { siteUrl, staticRoutes } from "@/lib/site";
import { solutionExamples } from "@/content/solution-examples";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const pages = staticRoutes.map((route) => ({
    url: `${siteUrl}${route.path}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: route.priority,
  }));

  // Solution detail pages come from content, so adding an example to
  // content/solution-examples.ts puts it in the sitemap automatically.
  const solutions = solutionExamples.map((s) => ({
    url: `${siteUrl}/solutions/${s.slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...pages, ...solutions];
}
