import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { products } from "@/data/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/our-story", "/shop", "/shop/find-your-candle", "/bulk-gifting", "/custom-orders", "/contact"];
  return [
    ...routes.map((r) => ({
      url: `${site.url}${r}`,
      changeFrequency: "monthly" as const,
      priority: r === "" ? 1 : 0.8,
    })),
    ...products.map((p) => ({
      url: `${site.url}/shop/${p.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
