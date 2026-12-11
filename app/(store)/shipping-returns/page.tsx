import type { Metadata } from "next";
import { ContentPage } from "@/components/content-page";

export const metadata: Metadata = {
  title: "Shipping and returns",
  description: "Placeholder shipping and returns policy for VirginiaBoy.",
  alternates: { canonical: "/shipping-returns" },
};

export default function ShippingReturnsPage() {
  return (
    <main id="main" tabIndex={-1}>
      <ContentPage title="Shipping and returns">
        <p>
          Shipping windows, carriers, and return rules are not decided. Do not
          treat this page as a policy.
        </p>
        <h2 className="text-2xl">Shipping</h2>
        <p>
          Placeholder: orders would ship from a location chosen later. Rates and
          delivery estimates will be calculated by Shopify at checkout.
        </p>
        <h2 className="text-2xl">Returns</h2>
        <p>
          Placeholder: a return window, such as 14 or 30 days, has not been set.
          Final sale items, if any, are not defined.
        </p>
      </ContentPage>
    </main>
  );
}
