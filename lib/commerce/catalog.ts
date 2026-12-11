import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { getShopifyConfig } from "@/lib/commerce/config";
import { buildMockCatalog } from "@/lib/commerce/mock-catalog";
import { fetchShopifyCatalog } from "@/lib/commerce/shopify";
import type { Catalog, Collection, Product } from "@/lib/commerce/types";

export async function getCatalog(): Promise<Catalog> {
  "use cache";
  cacheLife("hours");
  cacheTag("catalog");

  const config = getShopifyConfig();
  if (!config) return buildMockCatalog();
  return fetchShopifyCatalog(config);
}

export async function getProducts(): Promise<Product[]> {
  return (await getCatalog()).products;
}

export async function getProduct(handle: string): Promise<Product | null> {
  const products = await getProducts();
  return products.find((product) => product.handle === handle) ?? null;
}

export async function getCollections(): Promise<Collection[]> {
  return (await getCatalog()).collections;
}

export async function getCollection(handle: string): Promise<{
  collection: Collection;
  products: Product[];
} | null> {
  const catalog = await getCatalog();
  const collection = catalog.collections.find((item) => item.handle === handle);
  if (!collection) return null;
  const byHandle = new Map(
    catalog.products.map((product) => [product.handle, product]),
  );
  const products = collection.productHandles
    .map((productHandle) => byHandle.get(productHandle))
    .filter((product): product is Product => product !== undefined);
  return { collection, products };
}

export async function catalogSource(): Promise<Catalog["source"]> {
  return (await getCatalog()).source;
}
