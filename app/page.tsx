import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/container";
import { HeroMedia } from "@/components/hero-media";
import { ProductGrid } from "@/components/product-grid";
import { ProductImage } from "@/components/product-image";
import { getCollections, getProducts } from "@/lib/commerce/catalog";
import { featuredCollectionHandles } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "VirginiaBoy" },
  description:
    "VirginiaBoy clothing by Everydaycounts. New arrivals, outerwear, shirts, and everyday pieces.",
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  const [collections, products] = await Promise.all([
    getCollections(),
    getProducts(),
  ]);
  const featured = featuredCollectionHandles
    .map((handle) => collections.find((collection) => collection.handle === handle))
    .filter((collection) => collection !== undefined);
  const featuredOrFallback = featured.length
    ? featured
    : collections.filter((collection) => collection.handle !== "all").slice(0, 3);
  const arrivals = [...products]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 4);

  return (
    <main id="main" tabIndex={-1}>
      <section className="lg:grid lg:grid-cols-2 lg:items-center">
        <div className="relative aspect-[4/5] bg-border sm:aspect-[3/2] lg:aspect-[4/5]">
          <HeroMedia />
        </div>
        <div className="px-gutter py-10 sm:py-14 lg:px-12">
          <p className="text-xs uppercase tracking-[0.18em] text-muted">Placeholder</p>
          <h1 className="mt-3 max-w-xl text-4xl sm:text-5xl">Clothing for the everyday.</h1>
          <p className="mt-4 max-w-xl text-base leading-7 text-muted">
            VirginiaBoy is a clothing brand owned by Everydaycounts. This hero,
            headline, and photography are stand-ins until a design direction is chosen.
          </p>
          <Link
            href="/collections/all"
            className="mt-6 inline-flex h-11 items-center bg-accent px-5 text-sm text-accent-foreground"
          >
            Shop the catalog
          </Link>
        </div>
      </section>

      <section className="border-t border-border" aria-labelledby="collections-heading">
        <Container className="py-section">
          <h2 id="collections-heading" className="text-3xl">
            Featured collections
          </h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-3">
            {featuredOrFallback.map((collection) => (
              <li key={collection.id}>
                <Link href={`/collections/${collection.handle}`} className="block">
                  <div className="relative aspect-[4/5] bg-border">
                    {collection.image ? (
                      <ProductImage
                        image={collection.image}
                        sizes="(min-width: 640px) 33vw, 100vw"
                      />
                    ) : null}
                  </div>
                  <h3 className="mt-3 text-xl">{collection.title}</h3>
                  <p className="mt-1 text-sm text-muted">{collection.description}</p>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-t border-border" aria-labelledby="arrivals-heading">
        <Container className="py-section">
          <div className="mb-8 flex items-end justify-between gap-4">
            <h2 id="arrivals-heading" className="text-3xl">
              New arrivals
            </h2>
            <Link href="/collections/new-arrivals" className="text-sm underline">
              View all
            </Link>
          </div>
          <ProductGrid
            products={arrivals}
            priorityCount={2}
            className="sm:grid-cols-2 lg:grid-cols-4"
          />
        </Container>
      </section>
    </main>
  );
}
