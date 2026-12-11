"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ProductForm } from "@/components/product-form";
import { ProductGallery } from "@/components/product-gallery";
import type { CommerceImage, Product } from "@/lib/commerce/types";
import { optionValue, productOption } from "@/lib/commerce/variants";

function colorSlug(value: string): string {
  return value.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

function colorsOf(product: Product): { value: string; image: CommerceImage }[] {
  const option = productOption(product, "color");
  if (!option) return [];
  return option.values.flatMap((value) => {
    const variant = product.variants.find(
      (item) => optionValue(item, "color") === value && item.image,
    );
    return variant?.image ? [{ value, image: variant.image }] : [];
  });
}

export function ProductDetail({
  product,
  initialColor,
  notice,
}: {
  product: Product;
  initialColor?: string;
  notice?: string;
}) {
  const colors = colorsOf(product);
  const colorDriven = new Set(colors.map((color) => color.image.url)).size > 1;
  const fromUrl = colors.find((color) => colorSlug(color.value) === initialColor);
  const fallback = colors[0]?.value ?? "";
  const [color, setColor] = useState(fromUrl?.value ?? fallback);
  const [seen, setSeen] = useState(initialColor);
  if (seen !== initialColor) {
    setSeen(initialColor);
    setColor(fromUrl?.value ?? fallback);
  }
  const router = useRouter();
  const pathname = usePathname();
  const selected = colors.find((item) => item.value === color) ?? colors[0];

  function selectColor(value: string) {
    setColor(value);
    if (!colorDriven) return;
    const params = new URLSearchParams(
      typeof window === "undefined" ? "" : window.location.search,
    );
    params.set("color", colorSlug(value));
    params.delete("cartError");
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  }

  return (
    <>
      <ProductGallery
        images={colorDriven ? colors.map((item) => item.image) : product.images}
        selectedUrl={colorDriven ? selected?.image.url : undefined}
        onSelect={
          colorDriven
            ? (image) => {
                const match = colors.find((item) => item.image.url === image.url);
                if (match) selectColor(match.value);
              }
            : undefined
        }
      />
      <div>
        {notice ? (
          <p role="alert" className="border border-danger px-3 py-2 text-sm text-danger">
            {notice}
          </p>
        ) : null}
        <ProductForm
          product={product}
          color={colorDriven ? color : undefined}
          onColorChange={colorDriven ? selectColor : undefined}
        />
      </div>
    </>
  );
}
