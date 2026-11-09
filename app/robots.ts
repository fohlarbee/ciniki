import type { MetadataRoute } from "next";
import { LEGAL } from "@/components/legal/company";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${LEGAL.site}/sitemap.xml`,
    host: LEGAL.site,
  };
}
