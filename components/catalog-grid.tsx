import Link from "next/link";
import { FadeIn } from "@/components/fade-in";
import { ProductImage } from "@/components/product-image";
import { formatMoney } from "@/lib/commerce/money";
import type { Product } from "@/lib/commerce/types";

export function CatalogGrid({
  products,
  priorityCount = 0,
}: {
  products: Product[];
  priorityCount?: number;
}) {
  if (!products.length) {
    return <p className="placeholder-note">No products match.</p>;
  }

  return (
    <ul className="catalog-grid">
      {products.map((product, index) => (
        <li key={product.id}>
          <FadeIn>
            <Link href={`/products/${product.handle}`} className="catalog-tile">
              <div className="catalog-media">
                <ProductImage
                  image={product.featuredImage}
                  sizes="(min-width: 700px) 33vw, 50vw"
                  priority={index < priorityCount}
                  className="!static !h-auto !w-auto max-h-full max-w-full object-contain"
                />
              </div>
              <div className="catalog-meta">
                <h3>{product.title}</h3>
                <p>{formatMoney(product.priceRange.min)}</p>
                {product.isPlaceholder ? (
                  <p className="sr-only">Placeholder product</p>
                ) : null}
              </div>
            </Link>
          </FadeIn>
        </li>
      ))}
    </ul>
  );
}
