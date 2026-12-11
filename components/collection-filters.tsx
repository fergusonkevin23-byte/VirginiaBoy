import Link from "next/link";
import { collectFacets, type CollectionFilters } from "@/lib/filters";
import type { Product } from "@/lib/commerce/types";

export function CollectionFiltersForm({
  handle,
  products,
  filters,
}: {
  handle: string;
  products: Product[];
  filters: CollectionFilters;
}) {
  const facets = collectFacets(products);
  const queryKey = [
    filters.sizes.join(","),
    filters.colors.join(","),
    filters.min ?? "",
    filters.max ?? "",
    filters.sort,
  ].join("|");

  return (
    <form
      key={`${handle}:${queryKey}`}
      method="get"
      action={`/collections/${handle}`}
      className="space-y-6 border border-border bg-surface p-4"
      aria-label="Filter products"
    >
      <fieldset>
        <legend className="text-sm font-medium">Sort</legend>
        <label htmlFor={`sort-${handle}`} className="mt-2 block text-sm">
          Order
          <select
            id={`sort-${handle}`}
            name="sort"
            defaultValue={filters.sort}
            className="mt-1 block h-11 w-full border border-border bg-background px-3"
          >
            <option value="featured">Featured</option>
            <option value="newest">Newest</option>
            <option value="price-asc">Price, low to high</option>
            <option value="price-desc">Price, high to low</option>
          </select>
        </label>
      </fieldset>

      {facets.sizes.length ? (
        <fieldset>
          <legend className="text-sm font-medium">Size</legend>
          <ul className="mt-2 grid grid-cols-2 gap-2">
            {facets.sizes.map((size) => (
              <li key={size}>
                <label className="flex min-h-11 cursor-pointer items-center gap-2 border border-border px-3 has-[:checked]:border-foreground">
                  <input
                    type="checkbox"
                    name="size"
                    value={size}
                    defaultChecked={filters.sizes.includes(size)}
                  />
                  {size}
                </label>
              </li>
            ))}
          </ul>
        </fieldset>
      ) : null}

      {facets.colors.length ? (
        <fieldset>
          <legend className="text-sm font-medium">Color</legend>
          <ul className="mt-2 space-y-2">
            {facets.colors.map((color) => (
              <li key={color}>
                <label className="flex min-h-11 cursor-pointer items-center gap-2 border border-border px-3 has-[:checked]:border-foreground">
                  <input
                    type="checkbox"
                    name="color"
                    value={color}
                    defaultChecked={filters.colors.includes(color)}
                  />
                  {color}
                </label>
              </li>
            ))}
          </ul>
        </fieldset>
      ) : null}

      <fieldset>
        <legend className="text-sm font-medium">Price</legend>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <label className="text-sm" htmlFor={`min-${handle}`}>
            Minimum
            <input
              id={`min-${handle}`}
              name="min"
              type="number"
              inputMode="decimal"
              min={0}
              step="1"
              defaultValue={filters.min ?? ""}
              placeholder={String(Math.floor(facets.minPrice))}
              className="mt-1 block h-11 w-full border border-border bg-background px-3"
            />
          </label>
          <label className="text-sm" htmlFor={`max-${handle}`}>
            Maximum
            <input
              id={`max-${handle}`}
              name="max"
              type="number"
              inputMode="decimal"
              min={0}
              step="1"
              defaultValue={filters.max ?? ""}
              placeholder={String(Math.ceil(facets.maxPrice))}
              className="mt-1 block h-11 w-full border border-border bg-background px-3"
            />
          </label>
        </div>
      </fieldset>

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          className="inline-flex h-11 items-center bg-accent px-4 text-sm text-accent-foreground"
        >
          Apply filters
        </button>
        <Link
          href={`/collections/${handle}`}
          className="inline-flex h-11 items-center text-sm underline"
        >
          Clear
        </Link>
      </div>
    </form>
  );
}
