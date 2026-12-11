import type { Product } from "@/lib/commerce/types";
import {
  optionValue,
  sortSizeValues,
} from "@/lib/commerce/variants";

export const sortKeys = ["featured", "newest", "price-asc", "price-desc"] as const;
export type SortKey = (typeof sortKeys)[number];

export type CollectionFilters = {
  sizes: string[];
  colors: string[];
  min?: number;
  max?: number;
  sort: SortKey;
};

type SearchParams = Record<string, string | string[] | undefined>;

function list(value: string | string[] | undefined): string[] {
  if (!value) return [];
  const values = Array.isArray(value) ? value : [value];
  return [...new Set(values.map((item) => item.trim()).filter(Boolean))];
}

function numberParam(value: string | string[] | undefined): number | undefined {
  const raw = Array.isArray(value) ? value[0] : value;
  if (!raw?.trim()) return undefined;
  const parsed = Number(raw);
  if (!Number.isFinite(parsed) || parsed < 0) return undefined;
  return parsed;
}

export function parseFilters(params: SearchParams): CollectionFilters {
  const sortRaw = Array.isArray(params.sort) ? params.sort[0] : params.sort;
  const sort = sortKeys.find((key) => key === sortRaw) ?? "featured";
  return {
    sizes: list(params.size),
    colors: list(params.color),
    min: numberParam(params.min),
    max: numberParam(params.max),
    sort,
  };
}

function priceOf(product: Product): number {
  return Number(product.priceRange.min.amount);
}

function variantMatches(
  product: Product,
  filters: CollectionFilters,
): boolean {
  return product.variants.some((variant) => {
    if (filters.sizes.length > 0) {
      const size = optionValue(variant, "size");
      if (!size || !filters.sizes.includes(size)) return false;
    }
    if (filters.colors.length > 0) {
      const color = optionValue(variant, "color");
      if (!color || !filters.colors.includes(color)) return false;
    }
    const price = Number(variant.price.amount);
    if (filters.min !== undefined && price < filters.min) return false;
    if (filters.max !== undefined && price > filters.max) return false;
    return true;
  });
}

export function filterProducts(
  products: Product[],
  filters: CollectionFilters,
): Product[] {
  const matched = products.filter((product) => variantMatches(product, filters));
  const copy = [...matched];
  if (filters.sort === "price-asc") {
    copy.sort((a, b) => priceOf(a) - priceOf(b));
  } else if (filters.sort === "price-desc") {
    copy.sort((a, b) => priceOf(b) - priceOf(a));
  } else if (filters.sort === "newest") {
    copy.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }
  return copy;
}

export function collectFacets(products: Product[]): {
  sizes: string[];
  colors: string[];
  minPrice: number;
  maxPrice: number;
} {
  const sizes = new Set<string>();
  const colors = new Set<string>();
  let minPrice = Number.POSITIVE_INFINITY;
  let maxPrice = 0;
  for (const product of products) {
    for (const variant of product.variants) {
      const size = optionValue(variant, "size");
      const color = optionValue(variant, "color");
      if (size) sizes.add(size);
      if (color) colors.add(color);
      const price = Number(variant.price.amount);
      if (Number.isFinite(price)) {
        minPrice = Math.min(minPrice, price);
        maxPrice = Math.max(maxPrice, price);
      }
    }
  }
  if (!Number.isFinite(minPrice)) minPrice = 0;
  return {
    sizes: sortSizeValues([...sizes]),
    colors: [...colors].sort((a, b) => a.localeCompare(b)),
    minPrice,
    maxPrice,
  };
}
