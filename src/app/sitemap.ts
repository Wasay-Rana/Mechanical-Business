import type { MetadataRoute } from "next";
import { company, projects, services } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = company.siteUrl;
  return ["", "/projects", "/gallery", "/services", "/industries", "/technology-quality", "/about", "/contact",
    ...projects.map((p) => `/projects/${p.slug}`), ...services.map((s) => `/services/${s.slug}`)].map((p) => ({ url: base + p }));
}
