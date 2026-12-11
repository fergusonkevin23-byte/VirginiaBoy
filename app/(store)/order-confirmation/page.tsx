import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/container";

export const metadata: Metadata = {
  title: "Order confirmation",
  description:
    "Paid VirginiaBoy orders are confirmed on Shopify hosted checkout, not on this page.",
  robots: { index: false, follow: false },
};

export default function OrderConfirmationPage() {
  return (
    <main id="main" tabIndex={-1}>
      <Container className="py-section">
        <article className="max-w-2xl">
          <h1 className="text-4xl">Checkout note</h1>
          <div className="mt-6 space-y-4 leading-7">
            <p>
              VirginiaBoy does not take payment on this website and does not show
              a receipt here. When Shopify is connected, the cart checkout button
              sends you to a Shopify-hosted checkout. After payment, Shopify shows
              its own thank-you page.
            </p>
            <p>
              This route is the local stand-in used while Shopify is not
              connected, and a place to land if a future return URL is added. If
              you opened it from the cart, no order was placed and no card number
              was collected.
            </p>
            <p>
              Order lookup for signed-in customers will come later with Shopify
              customer accounts. Until then, a receipt lives in the email Shopify
              sends after a real checkout.
            </p>
            <p>
              <Link href="/cart" className="underline">
                Return to cart
              </Link>
            </p>
          </div>
        </article>
      </Container>
    </main>
  );
}
