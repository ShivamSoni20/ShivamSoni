import type { MetadataRoute } from "next";
import { home, archive, projectUrl } from "@/lib/portfolio";
import { projects } from "./proof-of-work/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  return [home, archive, ...projects.map(projectUrl)].map(url => ({ url }));
}
