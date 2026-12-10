import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";
import { CatalogGrid } from "@/components/catalog-grid";
import { JsonLd } from "@/components/json-ld";
import { ProductDetail } from "@/components/product-detail";
import { getProduct, getProducts } from "@/lib/commerce/catalog";
import type { Product } from "@/lib/commerce/types";
import { cartErrorMessage } from "@/lib/commerce/messages";
import { absoluteUrl } from "@/lib/site";

const truckerColorPages: Record<string, string> = {
  jade: "/products/virginia-boy-trucker-jade",
  fragment: "/products/virginia-boy-trucker-fragment",
  black: "/products/virginia-boy-trucker-black",
  camo: "/products/virginia-boy-trucker-camo",
};

function truckerColorPath(color: string | undefined): string {
  const slug = (color ?? "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return truckerColorPages[slug] ?? truckerColorPages.jade;
}

async function LegacyTruckerRedirect({
  searchParams,
}: {
  searchParams: Promise<{ color?: string | string[] }>;
}) {
  const params = await searchParams;
  const raw = Array.isArray(params.color) ? params.color[0] : params.color;
  redirect(truckerColorPath(raw));
  return null;
}

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((product) => ({ handle: product.handle }));
}

export async function generateMetadata(
  props: PageProps<"/products/[handle]">,
): Promise<Metadata> {
  const { handle } = await props.params;
  const product = await getProduct(handle);
  if (!product) return { title: "Product" };
  return {
    title: product.seo.title,
    description: product.seo.description,
    alternates: { canonical: `/products/${handle}` },
    openGraph: {
      title: product.seo.title,
      description: product.seo.description,
      images: product.images.map((image) => ({
        url: image.url,
        alt: image.altText,
        width: image.width,
        height: image.height,
      })),
    },
  };
}

async function ProductPurchase({
  product,
  searchParams,
}: {
  product: Product;
  searchParams: Promise<{ cartError?: string | string[]; color?: string | string[] }>;
}) {
  const params = await searchParams;
  const code = typeof params.cartError === "string" ? params.cartError : "";
  const color = typeof params.color === "string" ? params.color : undefined;
  return (
    <ProductDetail
      product={product}
      initialColor={color}
      notice={cartErrorMessage(code) ?? undefined}
    />
  );
}

export default async function ProductPage(props: PageProps<"/products/[handle]">) {
  const { handle } = await props.params;
  if (handle === "virginia-boy-trucker") {
    return (
      <Suspense fallback={null}>
        <LegacyTruckerRedirect searchParams={props.searchParams} />
      </Suspense>
    );
  }
  const product = await getProduct(handle);
  if (!product) notFound();

  const prices = product.variants.map((variant) => Number(variant.price.amount));
  const lowPrice = Math.min(...prices);
  const highPrice = Math.max(...prices);
  const currency = product.priceRange.min.currencyCode;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.description,
    image: product.images.map((image) => absoluteUrl(image.url)),
    sku: product.id,
    brand: {
      "@type": "Brand",
      name: product.vendor || "VirginiaBoy",
    },
    offers: {
      "@type": "AggregateOffer",
      url: absoluteUrl(`/products/${product.handle}`),
      priceCurrency: currency,
      lowPrice: lowPrice.toFixed(2),
      highPrice: highPrice.toFixed(2),
      offerCount: product.variants.length,
      availability: product.availableForSale
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
    },
  };

  const related = (await getProducts())
    .filter((item) => item.handle !== product.handle)
    .slice(0, 3);

  return (
    <main id="main" tabIndex={-1}>
      <JsonLd data={jsonLd} />
      <div
        className={
          product.productType === "Hat" && !product.isPlaceholder
            ? "product-page product-page-hat"
            : "product-page"
        }
      >
        <Suspense
          fallback={
            <ProductDetail product={product} initialColor="jade" />
          }
        >
          <ProductPurchase product={product} searchParams={props.searchParams} />
        </Suspense>
      </div>
      <section aria-labelledby="related-heading">
        <h2 id="related-heading" className="page-band">
          Related products
        </h2>
        <CatalogGrid products={related} />
      </section>
    </main>
  );
}
