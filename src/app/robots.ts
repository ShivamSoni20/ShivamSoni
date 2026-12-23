import type { MetadataRoute } from "next";
import { home } from "@/lib/portfolio";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: home + "sitemap.xml" };
}
