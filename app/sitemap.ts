import type { MetadataRoute } from "next";
import { LEGAL } from "@/components/legal/company";

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly") => ({
    url: `${LEGAL.site}${path}`,
    lastModified: new Date(),
    changeFrequency,
    priority,
  });
  return [page("", 1, "weekly"), page("/app", 0.8, "weekly"), page("/privacy", 0.3, "yearly"), page("/terms", 0.3, "yearly")];
}
