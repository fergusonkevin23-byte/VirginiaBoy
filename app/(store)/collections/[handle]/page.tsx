import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CatalogGrid } from "@/components/catalog-grid";
import { CollectionFiltersForm } from "@/components/collection-filters";
import { getCollection, getCollections } from "@/lib/commerce/catalog";
import type { Collection, Product } from "@/lib/commerce/types";
import { filterProducts, parseFilters } from "@/lib/filters";

export async function generateStaticParams() {
  const collections = await getCollections();
  return collections.map((collection) => ({ handle: collection.handle }));
}

export async function generateMetadata(
  props: PageProps<"/collections/[handle]">,
): Promise<Metadata> {
  const { handle } = await props.params;
  const result = await getCollection(handle);
  if (!result) return { title: "Collection" };
  return {
    title: result.collection.seo.title,
    description: result.collection.seo.description,
    alternates: { canonical: `/collections/${handle}` },
  };
}

function GridFallback() {
  return (
    <div aria-busy="true">
      <p className="sr-only">Loading products</p>
      <ul className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {Array.from({ length: 6 }, (_, index) => (
          <li key={index} className="aspect-[3/4] bg-border" />
        ))}
      </ul>
    </div>
  );
}

async function FilteredCollection({
  collection,
  products,
  searchParams,
}: {
  collection: Collection;
  products: Product[];
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const filters = parseFilters(await searchParams);
  const visible = filterProducts(products, filters);
  return (
    <div>
      <div className="bg-white px-4 py-4">
        <CollectionFiltersForm
          handle={collection.handle}
          products={products}
          filters={filters}
        />
        <p className="placeholder-note">
          {visible.length} {visible.length === 1 ? "product" : "products"}
        </p>
      </div>
      <CatalogGrid products={visible} priorityCount={2} />
    </div>
  );
}

export default async function CollectionPage(
  props: PageProps<"/collections/[handle]">,
) {
  const { handle } = await props.params;
  const result = await getCollection(handle);
  if (!result) notFound();

  return (
    <main id="main" tabIndex={-1}>
      <div className="page-band">
        <h1>{result.collection.title}</h1>
        {result.collection.isPlaceholder ? (
          <p className="placeholder-note">Placeholder collection</p>
        ) : null}
      </div>
      <Suspense fallback={<GridFallback />}>
        <FilteredCollection
          collection={result.collection}
          products={result.products}
          searchParams={props.searchParams}
        />
      </Suspense>
    </main>
  );
}
