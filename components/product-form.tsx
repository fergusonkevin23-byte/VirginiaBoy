"use client";

import { useState, useSyncExternalStore } from "react";
import { addToCart } from "@/lib/commerce/actions";
import { formatMoney } from "@/lib/commerce/money";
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

function useIsClient(): boolean {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}

export function ProductForm({
  product,
  color: colorProp,
  onColorChange,
}: {
  product: Product;
  color?: string;
  onColorChange?: (color: string) => void;
}) {
  const initial = defaultVariant(product);
  const [size, setSize] = useState(initial ? optionValue(initial, "size") ?? "" : "");
  const [colorState, setColorState] = useState(
    initial ? optionValue(initial, "color") ?? "" : "",
  );
  const color = colorProp ?? colorState;
  function setColor(value: string) {
    if (colorProp === undefined) setColorState(value);
    onColorChange?.(value);
  }
  const isClient = useIsClient();
  const sizeOption = productOption(product, "size");
  const colorOption = productOption(product, "color");
  const selected = findVariant(product, size, color) ?? initial;
  const stock = stockStatus(selected);
  const productAvailable = product.variants.some(isPurchasable);
  const selectedUnavailable = selected ? !isPurchasable(selected) : true;
  const disableSubmit = !productAvailable || (isClient && selectedUnavailable);

  return (
    <form action={addToCart} className="product-buy">
      <input type="hidden" name="handle" value={product.handle} />
      <input type="hidden" name="quantity" value="1" />
      <h1>{product.title}</h1>
      <p className="product-price">
        {formatMoney(selected?.price ?? product.priceRange.min)}
      </p>
      {product.isPlaceholder ? (
        <p className="product-kicker">Placeholder product. Not for sale.</p>
      ) : null}
      <h2 className="product-kicker mt-6">Details and description</h2>
      <p className="product-copy mt-2">{product.description}</p>
      <p className="product-kicker mt-3" role="status">
        {stock.label}
      </p>

      {colorOption && colorOption.values.length === 1 ? (
        <input type="hidden" name="color" value={colorOption.values[0]} />
      ) : null}
      {colorOption && colorOption.values.length > 1 ? (
        <fieldset className="mt-6">
          <legend className="choice-legend">Color</legend>
          <ul className="choice-list">
            {colorOption.values.map((value) => (
              <li key={value}>
                <label className="choice">
                  <input
                    className="sr-only"
                    type="radio"
                    name="color"
                    value={value}
                    checked={value === color}
                    onChange={() => setColor(value)}
                  />
                  {value}
                </label>
              </li>
            ))}
          </ul>
        </fieldset>
      ) : null}

      {sizeOption ? (
        <fieldset className="mt-5">
          <legend className="choice-legend">Size</legend>
          <ul className="choice-list">
            {sizeOption.values.map((value) => {
              const variant = findVariant(product, value, color);
              const soldOut = !variant || !isPurchasable(variant);
              return (
                <li key={value}>
                  <label className={soldOut ? "choice is-sold-out" : "choice"}>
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
              );
            })}
          </ul>
        </fieldset>
      ) : null}

      <button type="submit" className="btn-black" disabled={disableSubmit}>
        Add to cart
      </button>
      <div className="mt-3">
        <SizeGuide />
      </div>
      <p className="product-copy mt-4">
        Payment happens on Shopify hosted checkout. This site never asks for a card number.
      </p>
    </form>
  );
}
