import type { Metadata } from "next";
import { Suspense } from "react";
import { CatalogGrid } from "@/components/catalog-grid";
import { productsForCollection } from "@/lib/catalog-query";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "VirginiaBoy clothing by Everydaycounts. New arrivals, outerwear, shirts, and everyday pieces.",
  alternates: { canonical: "/shop" },
};

async function ShopCatalog({
  searchParams,
}: {
  searchParams: Promise<{ collection?: string | string[] }>;
}) {
  const params = await searchParams;
  const raw = Array.isArray(params.collection) ? params.collection[0] : params.collection;
  const { title, products } = await productsForCollection(raw);

  return (
    <>
      <div className="page-band">
        <h1>{title}</h1>
        <p className="placeholder-note">Placeholder catalog until Shopify is connected.</p>
      </div>
      <CatalogGrid products={products} priorityCount={3} />
    </>
  );
}

export default function ShopPage(props: PageProps<"/shop">) {
  return (
    <main id="main" tabIndex={-1}>
      <Suspense
        fallback={
          <div className="page-band">
            <h1>Shop</h1>
          </div>
        }
      >
        <ShopCatalog searchParams={props.searchParams} />
      </Suspense>
    </main>
  );
}
