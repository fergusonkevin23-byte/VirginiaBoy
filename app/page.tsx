import type { Metadata } from "next";
import { Suspense } from "react";
import { CartCount } from "@/components/cart-count";
import { SiteHeader } from "@/components/site-header";
import { SplashHome } from "@/components/splash-home";

export const metadata: Metadata = {
  title: { absolute: "VirginiaBoy" },
  description:
    "VirginiaBoy clothing. Enter the shop, or follow @Virginiaboy_ on Instagram.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <SplashHome
      header={
        <SiteHeader
          cart={
            <Suspense fallback={<span aria-hidden="true">0</span>}>
              <CartCount />
            </Suspense>
          }
        />
      }
    />
  );
}
