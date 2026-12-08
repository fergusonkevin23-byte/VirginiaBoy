import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CollectionFiltersForm } from "@/components/collection-filters";
import { Container } from "@/components/container";
import { ProductGrid } from "@/components/product-grid";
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
    <div className="grid gap-8 md:grid-cols-[16rem_1fr] md:items-start">
      <CollectionFiltersForm
        handle={collection.handle}
        products={products}
        filters={filters}
      />
      <div>
        <p className="mb-4 text-sm text-muted">
          {visible.length} {visible.length === 1 ? "product" : "products"}
        </p>
        <ProductGrid products={visible} priorityCount={2} />
      </div>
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
      <Container className="py-section">
        <nav aria-label="Breadcrumb" className="text-sm text-muted">
          <ol className="flex flex-wrap gap-2">
            <li>
              <Link href="/" className="underline">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">{result.collection.title}</li>
          </ol>
        </nav>
        <h1 className="mt-4 text-4xl">{result.collection.title}</h1>
        <p className="mt-3 max-w-2xl text-muted">{result.collection.description}</p>
        {result.collection.isPlaceholder ? (
          <p className="mt-4 text-xs uppercase tracking-wide text-muted">
            Placeholder collection
          </p>
        ) : null}
        <div className="mt-10">
          <Suspense fallback={<GridFallback />}>
            <FilteredCollection
              collection={result.collection}
              products={result.products}
              searchParams={props.searchParams}
            />
          </Suspense>
        </div>
      </Container>
    </main>
  );
}
