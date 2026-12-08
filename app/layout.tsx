import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Suspense } from "react";
import { CartCount } from "@/components/cart-count";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { isShopifyConfigured } from "@/lib/commerce/config";
import { getSiteUrl, siteName } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const description =
  "VirginiaBoy is a clothing brand by Everydaycounts. Shop shirts, outerwear, knits, and bottoms.";

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: siteName,
    template: `%s · ${siteName}`,
  },
  description,
  openGraph: {
    siteName,
    type: "website",
    title: siteName,
    description,
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {!isShopifyConfigured() ? (
          <p className="border-b border-border bg-surface px-gutter py-3 text-center text-sm text-muted">
            <strong className="font-medium text-foreground">Placeholder catalog. </strong>
            Shopify is not connected, so products, prices, and stock are sample data.
          </p>
        ) : null}
        <SiteHeader
          cart={
            <Suspense fallback={<span>Cart</span>}>
              <CartCount />
            </Suspense>
          }
        />
        {children}
        <SiteFooter />
        <Analytics />
      </body>
    </html>
  );
}
