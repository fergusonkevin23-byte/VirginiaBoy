import type { Metadata } from "next";
import { ContentPage } from "@/components/content-page";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Placeholder answers about VirginiaBoy orders, sizing, and checkout.",
  alternates: { canonical: "/faq" },
};

const questions = [
  {
    question: "Where is my order confirmed?",
    answer:
      "A paid order is confirmed on Shopify hosted checkout and in the email Shopify sends. This website does not show a payment receipt.",
  },
  {
    question: "Do you store my card number?",
    answer:
      "No. Card details are entered only on Shopify checkout, never on VirginiaBoy pages.",
  },
  {
    question: "How do sizes work?",
    answer:
      "The size guide on each product is placeholder text. Replace it with real measurements before selling.",
  },
  {
    question: "Can I create an account?",
    answer:
      "Not yet. Account sign-in will use Shopify customer accounts in a later pass. The account page is a labeled sample.",
  },
  {
    question: "Are the products for sale?",
    answer:
      "Not while the placeholder catalog is showing. Those items, prices, and stock counts are sample data.",
  },
];

export default function FaqPage() {
  return (
    <main id="main" tabIndex={-1}>
      <ContentPage title="FAQ">
        <div className="divide-y divide-border border-y border-border">
          {questions.map((item) => (
            <details key={item.question} className="py-4">
              <summary className="cursor-pointer text-base font-medium">
                {item.question}
              </summary>
              <p className="mt-2 text-muted">{item.answer}</p>
            </details>
          ))}
        </div>
      </ContentPage>
    </main>
  );
}
