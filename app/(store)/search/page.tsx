import type { Metadata } from "next";
import { Suspense } from "react";
import { CatalogGrid } from "@/components/catalog-grid";
import { getProducts } from "@/lib/commerce/catalog";
import { filterProductsByQuery } from "@/lib/catalog-query";

export const metadata: Metadata = {
  title: "Search",
  description: "Search the VirginiaBoy catalog.",
  robots: { index: false, follow: false },
};

async function SearchResults({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  const params = await searchParams;
  const raw = Array.isArray(params.q) ? params.q[0] : params.q;
  const query = raw?.trim() ?? "";
  const products = query ? filterProductsByQuery(await getProducts(), query) : [];

  return (
    <>
      <div className="page-band">
        <h1>{query ? `Search: ${query}` : "Search"}</h1>
        <p className="placeholder-note">
          {query
            ? `${products.length} ${products.length === 1 ? "result" : "results"}`
            : "Type a product name, such as oxford or jacket."}
        </p>
      </div>
      {query ? <CatalogGrid products={products} /> : null}
    </>
  );
}

export default function SearchPage(props: PageProps<"/search">) {
  return (
    <main id="main" tabIndex={-1}>
      <Suspense
        fallback={
          <div className="page-band">
            <h1>Search</h1>
          </div>
        }
      >
        <SearchResults searchParams={props.searchParams} />
      </Suspense>
    </main>
  );
}
