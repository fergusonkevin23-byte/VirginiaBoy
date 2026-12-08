import type { Metadata } from "next";
import { Container } from "@/components/container";

export const metadata: Metadata = {
  title: "Account",
  description:
    "VirginiaBoy account. Sign-in and order history will use Shopify customer accounts.",
  robots: { index: false, follow: false },
};

const sampleOrders = [
  {
    id: "SAMPLE-1001",
    date: "March 2, 2026",
    status: "Sample, not a real order",
    total: "$128.00",
    item: "The Richmond Oxford",
  },
  {
    id: "SAMPLE-1002",
    date: "January 14, 2026",
    status: "Sample, not a real order",
    total: "$248.00",
    item: "The Chesapeake Chore Coat",
  },
];

export default function AccountPage() {
  return (
    <main id="main" tabIndex={-1}>
      <Container className="py-section">
        <article className="max-w-2xl">
          <p className="border border-border bg-surface px-4 py-3 text-sm text-muted">
            <strong className="font-medium text-foreground">Account is not connected. </strong>
            Sign-in will use Shopify customer accounts later. Nothing on this page
            is your order history.
          </p>
          <h1 className="mt-6 text-4xl">Account</h1>
          <p className="mt-4 leading-7 text-muted">
            There is no password, session, or customer record yet. The rows below
            are labeled samples so the layout can be reviewed.
          </p>
          <h2 className="mt-10 text-2xl">Sample order history</h2>
          <ul className="mt-4 space-y-3 md:hidden">
            {sampleOrders.map((order) => (
              <li key={order.id} className="border border-border p-4 text-sm">
                <p className="font-medium">{order.id}</p>
                <p className="mt-1">{order.item}</p>
                <p className="mt-1 text-muted">{order.date}</p>
                <p className="mt-1">{order.status}</p>
                <p className="mt-1">{order.total}</p>
              </li>
            ))}
          </ul>
          <div className="mt-4 hidden overflow-x-auto md:block">
            <table className="w-full min-w-[32rem] text-left text-sm">
              <caption className="sr-only">
                Sample orders that do not belong to a customer
              </caption>
              <thead>
                <tr className="border-b border-border">
                  <th scope="col" className="py-2 pr-4 font-medium">Reference</th>
                  <th scope="col" className="py-2 pr-4 font-medium">Date</th>
                  <th scope="col" className="py-2 pr-4 font-medium">Item</th>
                  <th scope="col" className="py-2 pr-4 font-medium">Status</th>
                  <th scope="col" className="py-2 font-medium">Total</th>
                </tr>
              </thead>
              <tbody>
                {sampleOrders.map((order) => (
                  <tr key={order.id} className="border-b border-border">
                    <th scope="row" className="py-3 pr-4 font-medium">{order.id}</th>
                    <td className="py-3 pr-4">{order.date}</td>
                    <td className="py-3 pr-4">{order.item}</td>
                    <td className="py-3 pr-4">{order.status}</td>
                    <td className="py-3">{order.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>
      </Container>
    </main>
  );
}
