import type { MetadataRoute } from "next";
import { products, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const projectRoutes = products.map((product) => ({
    url: `${site.url}/projects/${product.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [
    { url: site.url, lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/writing`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    ...projectRoutes,
  ];
}
