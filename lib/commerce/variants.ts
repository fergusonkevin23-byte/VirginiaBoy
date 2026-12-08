import type { Product, ProductVariant } from "@/lib/commerce/types";

const SIZE_NAMES = new Set(["size"]);
const COLOR_NAMES = new Set(["color", "colour"]);

export function optionValue(
  variant: ProductVariant,
  kind: "size" | "color",
): string | null {
  const names = kind === "size" ? SIZE_NAMES : COLOR_NAMES;
  const match = variant.selectedOptions.find((option) =>
    names.has(option.name.toLowerCase()),
  );
  return match?.value ?? null;
}

export function productOption(
  product: Product,
  kind: "size" | "color",
): { name: string; values: string[] } | null {
  const names = kind === "size" ? SIZE_NAMES : COLOR_NAMES;
  return (
    product.options.find((option) => names.has(option.name.toLowerCase())) ??
    null
  );
}

export function isPurchasable(variant: ProductVariant): boolean {
  if (!variant.availableForSale) return false;
  if (variant.quantityAvailable === 0) return false;
  return true;
}

export function findVariant(
  product: Product,
  size: string,
  color: string,
): ProductVariant | undefined {
  const sizeOption = productOption(product, "size");
  const colorOption = productOption(product, "color");
  return product.variants.find((variant) => {
    const sizeOk = !sizeOption || optionValue(variant, "size") === size;
    const colorOk = !colorOption || optionValue(variant, "color") === color;
    return sizeOk && colorOk;
  });
}

export function defaultVariant(product: Product): ProductVariant | undefined {
  return product.variants.find(isPurchasable) ?? product.variants[0];
}

export type StockTone = "in" | "low" | "out";

export function stockStatus(variant: ProductVariant | undefined): {
  label: string;
  tone: StockTone;
} {
  if (!variant || !isPurchasable(variant)) {
    return { label: "Out of stock", tone: "out" };
  }
  if (
    variant.quantityAvailable !== null &&
    variant.quantityAvailable > 0 &&
    variant.quantityAvailable <= 3
  ) {
    return {
      label: `Only ${variant.quantityAvailable} left`,
      tone: "low",
    };
  }
  return { label: "In stock", tone: "in" };
}

const SIZE_ORDER = ["XS", "S", "M", "L", "XL", "XXL", "XXXL"];

export function sortSizeValues(values: string[]): string[] {
  return [...values].sort((a, b) => {
    const ai = SIZE_ORDER.indexOf(a.toUpperCase());
    const bi = SIZE_ORDER.indexOf(b.toUpperCase());
    if (ai !== -1 || bi !== -1) {
      return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
    }
    return a.localeCompare(b, undefined, { numeric: true });
  });
}
