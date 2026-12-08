import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import type { Product } from "@/lib/commerce/types";

export function ProductGrid({
  products,
  priorityCount = 0,
  className = "md:grid-cols-3",
}: {
  products: Product[];
  priorityCount?: number;
  className?: string;
}) {
  if (!products.length) {
    return (
      <p className="border border-border bg-surface px-4 py-8 text-muted">
        No products match these filters.{" "}
        <Link href="?" className="text-foreground underline">
          Clear filters
        </Link>
      </p>
    );
  }

  return (
    <ul className={`grid grid-cols-2 gap-x-4 gap-y-10 ${className}`}>
      {products.map((product, index) => (
        <li key={product.id}>
          <ProductCard product={product} priority={index < priorityCount} />
        </li>
      ))}
    </ul>
  );
}
