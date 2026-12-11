import { Suspense, type ReactNode } from "react";
import { CartCount } from "@/components/cart-count";
import { NewsletterBand } from "@/components/newsletter-band";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function StoreLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader
        sticky
        cart={
          <Suspense fallback={<span aria-hidden="true">0</span>}>
            <CartCount />
          </Suspense>
        }
      />
      {children}
      <NewsletterBand />
      <SiteFooter />
    </>
  );
}
