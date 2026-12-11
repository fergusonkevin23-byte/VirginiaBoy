import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { getCollections, getProducts } from "@/lib/commerce/catalog";
import { getSiteUrl } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("hours");

  const [products, collections] = await Promise.all([
    getProducts(),
    getCollections(),
  ]);
  const siteUrl = getSiteUrl();
  const lastModified = new Date();
  const staticPaths = [
    "",
    "/shop",
    "/search",
    "/lookbook",
    "/mission-statement",
    "/contact",
    "/faq",
    "/shipping-returns",
    "/privacy",
    "/terms",
  ];

  return [
    ...staticPaths.map((path) => ({
      url: `${siteUrl}${path || "/"}`,
      lastModified,
    })),
    ...collections.map((collection) => ({
      url: `${siteUrl}/collections/${collection.handle}`,
      lastModified,
    })),
    ...products.map((product) => ({
      url: `${siteUrl}/products/${product.handle}`,
      lastModified,
    })),
  ];
}
