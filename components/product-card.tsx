import Link from "next/link";
import { Price } from "@/components/price";
import { ProductImage } from "@/components/product-image";
import type { Product } from "@/lib/commerce/types";

export function ProductCard({
  product,
  priority = false,
}: {
  product: Product;
  priority?: boolean;
}) {
  return (
    <article className="group">
      <Link href={`/products/${product.handle}`} className="block">
        <div className="product-photo relative flex items-center justify-center">
          <ProductImage
            image={product.featuredImage}
            sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
            priority={priority}
          />
        </div>
        <div className="mt-3 space-y-1">
          <h3 className="text-base leading-snug group-hover:underline">
            {product.title}
          </h3>
          {product.isPlaceholder ? (
            <p className="text-xs uppercase tracking-wide text-muted">Placeholder</p>
          ) : null}
          <Price
            price={product.priceRange.min}
            compareAt={
              product.variants.every(
                (variant) =>
                  variant.compareAtPrice?.amount ===
                  product.variants[0]?.compareAtPrice?.amount,
              )
                ? product.variants[0]?.compareAtPrice
                : null
            }
            className="text-sm"
          />
        </div>
      </Link>
    </article>
  );
}
