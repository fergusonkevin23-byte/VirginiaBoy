"use client";

import { useState } from "react";
import { ProductImage } from "@/components/product-image";
import type { CommerceImage } from "@/lib/commerce/types";

export function ProductGallery({ images }: { images: CommerceImage[] }) {
  const [index, setIndex] = useState(0);
  const current = images[index] ?? images[0];
  if (!current) return null;

  return (
    <div className="gallery">
      {images.length > 1 ? (
        <ul className="thumbs" aria-label="Product photos">
          {images.map((image, imageIndex) => (
            <li key={image.url}>
              <button
                type="button"
                className="thumb"
                aria-pressed={imageIndex === index}
                aria-label={`Show photo ${imageIndex + 1} of ${images.length}`}
                onClick={() => setIndex(imageIndex)}
              >
                <ProductImage
                  image={image}
                  sizes="52px"
                  className="h-full w-full object-contain"
                />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
      <div className="gallery-stage">
        <ProductImage
          image={current}
          sizes="(min-width: 900px) 50vw, 100vw"
          priority
          className="max-h-[78vh] w-auto max-w-full object-contain"
        />
      </div>
    </div>
  );
}
