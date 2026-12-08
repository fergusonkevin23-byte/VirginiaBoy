"use client";

import { useState, useSyncExternalStore } from "react";
import { addToCart } from "@/lib/commerce/actions";
import { Price } from "@/components/price";
import { SizeGuide } from "@/components/size-guide";
import type { Product } from "@/lib/commerce/types";
import {
  defaultVariant,
  findVariant,
  isPurchasable,
  optionValue,
  productOption,
  stockStatus,
} from "@/lib/commerce/variants";

const swatches: Record<string, string> = {
  white: "#f4f1ea",
  ecru: "#e4d7c3",
  "light blue": "#c5d4e4",
  navy: "#1c2c4c",
  olive: "#5c6144",
  indigo: "#2c3a68",
  stone: "#c9c1b4",
  charcoal: "#3c3c3c",
  cream: "#f3ead8",
  burgundy: "#6e2432",
  forest: "#234237",
  tan: "#c4a574",
  black: "#1a1917",
  khaki: "#c6b58a",
  red: "#8d3a32",
};

function useIsClient(): boolean {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}

export function ProductForm({ product }: { product: Product }) {
  const initial = defaultVariant(product);
  const [size, setSize] = useState(initial ? optionValue(initial, "size") ?? "" : "");
  const [color, setColor] = useState(
    initial ? optionValue(initial, "color") ?? "" : "",
  );
  const isClient = useIsClient();
  const sizeOption = productOption(product, "size");
  const colorOption = productOption(product, "color");
  const selected = findVariant(product, size, color) ?? initial;
  const stock = stockStatus(selected);
  const productAvailable = product.variants.some(isPurchasable);
  const selectedUnavailable = selected ? !isPurchasable(selected) : true;
  const disableSubmit =
    !productAvailable || (isClient && selectedUnavailable);

  return (
    <form action={addToCart} className="space-y-6">
      <input type="hidden" name="handle" value={product.handle} />
      <Price
        price={selected?.price ?? product.priceRange.min}
        compareAt={selected?.compareAtPrice}
        className="text-lg"
      />

      {colorOption ? (
        <fieldset>
          <legend className="text-sm font-medium">
            Color
            {color ? <span className="font-normal text-muted">, {color}</span> : null}
          </legend>
          <ul className="mt-2 flex flex-wrap gap-2">
            {colorOption.values.map((value) => (
              <li key={value}>
                <label className="flex min-h-11 cursor-pointer items-center gap-2 border border-border px-3 has-[:checked]:border-foreground has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2">
                  <input
                    className="sr-only"
                    type="radio"
                    name="color"
                    value={value}
                    defaultChecked={value === color}
                    onChange={() => setColor(value)}
                  />
                  <span
                    aria-hidden="true"
                    className="h-4 w-4 border border-border"
                    style={{ background: swatches[value.toLowerCase()] ?? "transparent" }}
                  />
                  {value}
                </label>
              </li>
            ))}
          </ul>
        </fieldset>
      ) : null}

      {sizeOption ? (
        <fieldset>
          <legend className="text-sm font-medium">Size</legend>
          <ul className="mt-2 flex flex-wrap gap-2">
            {sizeOption.values.map((value) => (
              <li key={value}>
                <label className="flex min-h-11 min-w-11 cursor-pointer items-center justify-center border border-border px-3 has-[:checked]:border-foreground has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2">
                  <input
                    className="sr-only"
                    type="radio"
                    name="size"
                    value={value}
                    defaultChecked={value === size}
                    onChange={() => setSize(value)}
                  />
                  {value}
                </label>
              </li>
            ))}
          </ul>
        </fieldset>
      ) : null}

      <p
        role="status"
        className={stock.tone === "out" ? "text-danger" : "text-foreground"}
      >
        {stock.label}
      </p>

      <label className="block text-sm" htmlFor={`quantity-${product.handle}`}>
        Quantity
        <input
          id={`quantity-${product.handle}`}
          name="quantity"
          type="number"
          inputMode="numeric"
          min={1}
          max={10}
          defaultValue={1}
          className="mt-1 block h-11 w-24 border border-border bg-background px-3"
        />
      </label>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={disableSubmit}
          className="inline-flex h-11 items-center bg-accent px-5 text-sm text-accent-foreground disabled:cursor-not-allowed disabled:opacity-50"
        >
          Add to cart
        </button>
        <SizeGuide />
      </div>
      <p className="text-sm text-muted">
        Payment happens on Shopify hosted checkout. This site never asks for a
        card number.
      </p>
    </form>
  );
}
