import type { MetadataRoute } from "next";
import { SITE } from "@/data/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  // Single source of truth for routes. Add new pages here.
  const routes = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/method", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/power-positioning", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/work-with-me", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/about", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/insights", priority: 0.7, changeFrequency: "weekly" as const },
    { path: "/financial-services", priority: 0.6, changeFrequency: "monthly" as const },
  ];

  return routes.map((route) => ({
    url: `${SITE.url}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
