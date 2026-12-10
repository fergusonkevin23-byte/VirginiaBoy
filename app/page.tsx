import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { CartCount } from "@/components/cart-count";
import { CatalogGrid } from "@/components/catalog-grid";
import { NewsletterBand } from "@/components/newsletter-band";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getProducts } from "@/lib/commerce/catalog";

export const metadata: Metadata = {
  title: { absolute: "VirginiaBoy" },
  description:
    "VirginiaBoy clothing by Everydaycounts. Shop the latest pieces.",
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  const products = (await getProducts()).slice(0, 6);

  return (
    <>
      <div className="relative">
        <SiteHeader
          overlay
          cart={
            <Suspense fallback={<span aria-hidden="true">0</span>}>
              <CartCount />
            </Suspense>
          }
        />
        <main id="main" tabIndex={-1}>
          <h1 className="sr-only">Virginia Boy</h1>
          <section className="home-hero" aria-label="Virginia Boy">
            <Image
              src="/images/hero-original.png"
              alt="Virginia Boy trucker cap, from behind"
              width={1290}
              height={1319}
              priority
              className="home-hero-image"
              sizes="(max-width: 760px) 100vw, 70vh"
            />
          </section>
          <CatalogGrid products={products} priorityCount={3} />
          <div className="view-all">
            <Link href="/shop" className="btn-black">
              View all
            </Link>
          </div>
        </main>
      </div>
      <NewsletterBand />
      <SiteFooter />
    </>
  );
}
