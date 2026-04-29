import type { MetadataRoute } from "next";
import { SITE } from "@/data/content";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Booking iframe destination and dev-only routes shouldn't be indexed
        disallow: ["/api/"],
      },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
