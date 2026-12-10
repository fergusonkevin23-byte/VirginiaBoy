import type { Metadata } from "next";
import { CatalogGrid } from "@/components/catalog-grid";
import { getProducts } from "@/lib/commerce/catalog";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "VirginiaBoy clothing by Everydaycounts. New arrivals, outerwear, shirts, and everyday pieces.",
  alternates: { canonical: "/shop" },
};

export default async function ShopPage() {
  const products = await getProducts();

  return (
    <main id="main" tabIndex={-1}>
      <div className="page-band">
        <h1>Shop</h1>
        <p className="placeholder-note">Placeholder catalog until Shopify is connected.</p>
      </div>
      <CatalogGrid products={products} priorityCount={3} />
    </main>
  );
}
