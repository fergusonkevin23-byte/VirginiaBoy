import "server-only";

import { getCatalog, getProducts } from "@/lib/commerce/catalog";
import type { Product } from "@/lib/commerce/types";
import { collectionTitles } from "@/lib/navigation";

const typeFilters: Record<string, string> = {
  "cut-and-sew": "Shirt",
  trousers: "Trousers",
  shorts: "Shorts",
  hats: "Hat",
  accessories: "Accessory",
};

export async function productsForCollection(key?: string): Promise<{
  title: string;
  products: Product[];
}> {
  const products = await getProducts();
  if (!key) return { title: "Shop", products };

  const catalog = await getCatalog();
  const collection = catalog.collections.find((item) => item.handle === key);
  if (collection) {
    const handles = new Set(collection.productHandles);
    return {
      title: collectionTitles[key] ?? collection.title,
      products: products.filter((product) => handles.has(product.handle)),
    };
  }

  const productType = typeFilters[key];
  if (productType) {
    return {
      title: collectionTitles[key] ?? "Shop",
      products: products.filter((product) => product.productType === productType),
    };
  }

  return { title: "Shop", products };
}

export function filterProductsByQuery(products: Product[], query: string): Product[] {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  return products.filter((product) => {
    const haystack = [
      product.title,
      product.productType,
      product.description,
      ...product.tags,
      ...product.options.flatMap((option) => option.values),
    ]
      .join(" ")
      .toLowerCase();
    return terms.every((term) => haystack.includes(term));
  });
}
