"use client";

import { useState } from "react";
import { ProductImage } from "@/components/product-image";
import type { CommerceImage } from "@/lib/commerce/types";

export function ProductGallery({
  images,
  selectedUrl,
  onSelect,
}: {
  images: CommerceImage[];
  selectedUrl?: string;
  onSelect?: (image: CommerceImage) => void;
}) {
  const [index, setIndex] = useState(0);
  const current = selectedUrl
    ? (images.find((image) => image.url === selectedUrl) ?? images[0])
    : (images[index] ?? images[0]);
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
                aria-pressed={selectedUrl ? image.url === selectedUrl : imageIndex === index}
                aria-label={image.altText || `Show photo ${imageIndex + 1} of ${images.length}`}
                onClick={() => {
                  if (onSelect) onSelect(image);
                  else setIndex(imageIndex);
                }}
              >
                <ProductImage
                  image={image}
                  sizes="52px"
                  className="object-contain"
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
          className="object-contain"
        />
      </div>
    </div>
  );
}
