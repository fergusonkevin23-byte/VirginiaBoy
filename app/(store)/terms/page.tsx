import type { Metadata } from "next";
import { ContentPage } from "@/components/content-page";

export const metadata: Metadata = {
  title: "Terms",
  description: "Placeholder terms for the VirginiaBoy storefront.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <main id="main" tabIndex={-1}>
      <ContentPage title="Terms">
        <p>
          These are not terms of sale and they are not legal advice. Have them
          rewritten before accepting orders.
        </p>
        <p>
          Placeholder products shown while Shopify is disconnected are samples.
          They are not offers to sell.
        </p>
        <p>
          When checkout is live, the contract for a purchase is completed on
          Shopify hosted checkout under the policies configured in that store.
        </p>
        <p>VirginiaBoy is a clothing brand owned by Everydaycounts.</p>
      </ContentPage>
    </main>
  );
}
