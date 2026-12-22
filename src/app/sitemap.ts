import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.url.replace(/\/$/, "");
  return [
    { url: `${base}/`, lastModified: "2026-12-21", changeFrequency: "weekly", priority: 1.0 },
    { url: `${base}/crop-calendar`, lastModified: "2026-12-20", changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/greenhouse-kimchi`, lastModified: "2026-12-20", changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/silage-bga`, lastModified: "2026-12-20", changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/best-crops`, lastModified: "2026-12-20", changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/livestock-profit`, lastModified: "2026-12-20", changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/best-maps`, lastModified: "2026-12-22", changeFrequency: "weekly", priority: 0.85 },
    { url: `${base}/mods-fixes`, lastModified: "2026-12-20", changeFrequency: "weekly", priority: 0.85 },
    { url: `${base}/dlc-expansions-guide`, lastModified: "2026-12-22", changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/lease-vs-buy`, lastModified: "2026-12-21", changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/about`, lastModified: "2026-12-20", changeFrequency: "monthly", priority: 0.4 },
    { url: `${base}/privacy`, lastModified: "2026-12-20", changeFrequency: "monthly", priority: 0.3 },
    { url: `${base}/terms`, lastModified: "2026-12-20", changeFrequency: "monthly", priority: 0.3 },
    { url: `${base}/contact`, lastModified: "2026-12-20", changeFrequency: "monthly", priority: 0.3 },
  ];
}
