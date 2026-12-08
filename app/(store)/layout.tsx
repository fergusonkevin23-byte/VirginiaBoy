import { Suspense, type ReactNode } from "react";
import { CartCount } from "@/components/cart-count";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { isShopifyConfigured } from "@/lib/commerce/config";

export default function StoreLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {!isShopifyConfigured() ? (
        <p className="border-b border-border bg-surface px-gutter py-3 text-center text-sm text-muted">
          <strong className="font-medium text-foreground">Placeholder catalog. </strong>
          Shopify is not connected, so products, prices, and stock are sample data.
        </p>
      ) : null}
      <SiteHeader
        sticky
        cart={
          <Suspense fallback={<span aria-hidden="true">0</span>}>
            <CartCount />
          </Suspense>
        }
      />
      {children}
      <SiteFooter />
    </>
  );
}
