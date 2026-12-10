import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CatalogGrid } from "@/components/catalog-grid";
import { JsonLd } from "@/components/json-ld";
import { ProductForm } from "@/components/product-form";
import { ProductGallery } from "@/components/product-gallery";
import { getProduct, getProducts } from "@/lib/commerce/catalog";
import { cartErrorMessage } from "@/lib/commerce/messages";
import { absoluteUrl } from "@/lib/site";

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

async function CartErrorBanner({
  searchParams,
}: {
  searchParams: Promise<{ cartError?: string | string[] }>;
}) {
  const params = await searchParams;
  const code = typeof params.cartError === "string" ? params.cartError : "";
  const message = cartErrorMessage(code);
  if (!message) return null;
  return (
    <p role="alert" className="border border-danger px-3 py-2 text-sm text-danger">
      {message}
    </p>
  );
}

export default async function ProductPage(props: PageProps<"/products/[handle]">) {
  const { handle } = await props.params;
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
      <div className="product-page">
        <ProductGallery images={product.images} />
        <div>
          <Suspense fallback={null}>
            <CartErrorBanner searchParams={props.searchParams} />
          </Suspense>
          <ProductForm product={product} />
        </div>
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
