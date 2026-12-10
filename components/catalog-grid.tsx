import Link from "next/link";
import { FadeIn } from "@/components/fade-in";
import { ProductImage } from "@/components/product-image";
import { formatMoney } from "@/lib/commerce/money";
import type { Product } from "@/lib/commerce/types";
import { optionValue, productOption } from "@/lib/commerce/variants";

export function colorChoices(product: Product) {
  const option = productOption(product, "color");
  if (!option || product.isPlaceholder) return [];
  const seen = new Set<string>();
  return option.values.flatMap((value) => {
    const variant = product.variants.find(
      (item) => optionValue(item, "color") === value && item.image,
    );
    if (!variant?.image || seen.has(variant.image.url)) return [];
    seen.add(variant.image.url);
    return [{ value, image: variant.image }];
  });
}

function ColorChoices({ product }: { product: Product }) {
  const colors = colorChoices(product);
  if (colors.length < 2) return null;
  return (
    <div className="catalog-colors">
      <ul className="catalog-swatches" aria-hidden="true">
        {colors.map((color) => (
          <li key={color.value} className="catalog-swatch">
            <ProductImage image={color.image} sizes="22px" />
          </li>
        ))}
      </ul>
      <p>Available in {colors.length} colors</p>
    </div>
  );
}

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
                <ColorChoices product={product} />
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
