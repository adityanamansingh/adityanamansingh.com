import { services } from "@/data/services";
import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { SITE } from "@/lib/seo";
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: SITE, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE}/experience`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 },
    { url: `${SITE}/work`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 },
    { url: `${SITE}/services`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 },
    ...services.map((x) => ({ url: `${SITE}/services/${x.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...projects.map((p) => ({ url: `${SITE}/work/${p.slug}`, lastModified: now, changeFrequency: "yearly" as const, priority: 0.7 })),
  ];
}
