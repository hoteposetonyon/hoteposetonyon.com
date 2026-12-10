import type { MetadataRoute } from "next";
import { products, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: site.url,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${site.url}/writing`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${site.url}/faq-review`,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${site.url}/book-meeting`,
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];

  const projectRoutes: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${site.url}/projects/${product.slug}`,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [...staticRoutes, ...projectRoutes, ...["afretrade", "capital-sports"].map((slug) => ({ url: `${site.url}/engagements/${slug}`, changeFrequency: "monthly" as const, priority: 0.6 }))];
}
