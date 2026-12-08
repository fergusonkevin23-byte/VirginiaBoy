import type { Metadata } from "next";
import { ContentPage } from "@/components/content-page";

export const metadata: Metadata = {
  title: "Privacy",
  description: "Placeholder privacy note for the VirginiaBoy storefront.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <main id="main" tabIndex={-1}>
      <ContentPage title="Privacy">
        <p>
          This is not a privacy policy and it is not legal advice. Replace it
          before the shop collects customer information in production.
        </p>
        <p>
          The storefront is preparing to use Shopify for catalog, cart, and
          checkout. Shopify will process checkout data on its own pages. This
          site does not collect card numbers.
        </p>
        <p>
          The contact form and newsletter form currently discard what you submit
          after a format check. They do not write it to a database or send it to
          an email provider.
        </p>
        <p>
          Vercel Analytics is included to measure aggregate traffic once the site
          is deployed. Meta Pixel and Google Analytics are not installed.
        </p>
      </ContentPage>
    </main>
  );
}
