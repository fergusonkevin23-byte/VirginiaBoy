"use client";

import { useState } from "react";
import { ProductImage } from "@/components/product-image";
import type { CommerceImage } from "@/lib/commerce/types";

export function ProductGallery({ images }: { images: CommerceImage[] }) {
  const [index, setIndex] = useState(0);
  const current = images[index] ?? images[0];
  if (!current) return null;

  return (
    <div>
      <div className="relative aspect-[3/4] bg-border">
        <ProductImage
          image={current}
          sizes="(min-width: 1024px) 50vw, 100vw"
          priority
        />
      </div>
      {images.length > 1 ? (
        <ul className="mt-3 flex gap-2" aria-label="Product photos">
          {images.map((image, imageIndex) => (
            <li key={image.url}>
              <button
                type="button"
                aria-pressed={imageIndex === index}
                aria-label={`Show photo ${imageIndex + 1} of ${images.length}`}
                onClick={() => setIndex(imageIndex)}
                className={`relative h-20 w-16 border bg-border ${
                  imageIndex === index ? "border-foreground" : "border-border"
                }`}
              >
                <ProductImage image={image} sizes="64px" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
