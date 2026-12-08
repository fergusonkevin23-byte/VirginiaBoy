import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { ContentPage } from "@/components/content-page";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact VirginiaBoy. The form is a placeholder and does not send email.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main id="main" tabIndex={-1}>
      <ContentPage title="Contact">
        <p>
          Questions about an order, a size, or the brand can use this form once
          an inbox is connected. Right now it only checks that the fields look
          complete.
        </p>
        <ContactForm />
      </ContentPage>
    </main>
  );
}
