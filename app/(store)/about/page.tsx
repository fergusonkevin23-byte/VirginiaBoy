import type { Metadata } from "next";
import { ContentPage } from "@/components/content-page";

export const metadata: Metadata = {
  title: "About",
  description: "VirginiaBoy is a clothing brand owned by Everydaycounts.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <main id="main" tabIndex={-1}>
      <ContentPage title="About">
        <p>
          VirginiaBoy is a clothing brand owned by Everydaycounts. The store will
          live at virginiaboy.com. This page does not describe a finished brand
          story.
        </p>
        <p>
          The shop is built as a headless storefront. Products, inventory, and
          checkout will come from Shopify. Until a store is connected, the catalog
          is a set of labeled samples.
        </p>
        <p>
          Photography, tone of voice, and the visual system are intentionally
          plain so a later design direction can replace the tokens in one file.
        </p>
      </ContentPage>
    </main>
  );
}
