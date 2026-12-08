import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/container";
import { ProductImage } from "@/components/product-image";
import { removeLine, updateLine } from "@/lib/commerce/actions";
import { getCart } from "@/lib/commerce/cart";
import { formatMoney } from "@/lib/commerce/money";
import { cartErrorMessage, cartNoticeMessage } from "@/lib/commerce/messages";

export const metadata: Metadata = {
  title: "Cart",
  description: "Review your VirginiaBoy cart and continue to Shopify checkout.",
  robots: { index: false, follow: false },
};

function messageFor(code: string | string[] | undefined): string | null {
  const value = Array.isArray(code) ? code[0] : code;
  if (!value) return null;
  return cartNoticeMessage(value) ?? cartErrorMessage(value);
}

export default async function CartPage(props: PageProps<"/cart">) {
  const [cart, params] = await Promise.all([getCart(), props.searchParams]);
  const notice = messageFor(params.notice);
  const checkoutExternal = cart.checkoutUrl.startsWith("http");

  return (
    <main id="main" tabIndex={-1}>
      <Container className="py-section">
        <h1 className="text-4xl">Cart</h1>
        {notice ? (
          <p role="status" className="mt-4 border border-border bg-surface px-4 py-3 text-sm">
            {notice}
          </p>
        ) : null}
        {cart.lines.length === 0 ? (
          <div className="mt-8 max-w-lg">
            <p>Your cart is empty.</p>
            <Link href="/collections/all" className="mt-4 inline-flex text-sm underline">
              Continue shopping
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_20rem]">
            <ul className="divide-y divide-border border-y border-border">
              {cart.lines.map((line) => (
                <li key={line.id} className="flex gap-4 py-6">
                  <Link
                    href={`/products/${line.productHandle}`}
                    className="relative h-28 w-20 shrink-0 bg-border"
                  >
                    <ProductImage image={line.image} sizes="80px" />
                  </Link>
                  <div className="flex-1">
                    <h2 className="text-lg">
                      <Link href={`/products/${line.productHandle}`} className="hover:underline">
                        {line.productTitle}
                      </Link>
                    </h2>
                    <p className="mt-1 text-sm text-muted">
                      {line.selectedOptions.map((option) => option.value).join(" / ")}
                    </p>
                    <p className="mt-1 text-sm">{formatMoney(line.unitPrice)}</p>
                    <div className="mt-3 flex flex-wrap items-end gap-3">
                      <form action={updateLine} className="flex items-end gap-2">
                        <input type="hidden" name="lineId" value={line.id} />
                        <label className="text-sm" htmlFor={`qty-${line.id}`}>
                          Quantity
                          <input
                            key={`${line.id}-${line.quantity}`}
                            id={`qty-${line.id}`}
                            name="quantity"
                            type="number"
                            inputMode="numeric"
                            min={1}
                            max={10}
                            defaultValue={line.quantity}
                            className="mt-1 block h-11 w-20 border border-border bg-background px-3"
                          />
                        </label>
                        <button
                          type="submit"
                          className="inline-flex h-11 items-center border border-border px-3 text-sm"
                        >
                          Update
                        </button>
                      </form>
                      <form action={removeLine}>
                        <input type="hidden" name="lineId" value={line.id} />
                        <button type="submit" className="inline-flex h-11 items-center text-sm underline">
                          Remove
                        </button>
                      </form>
                    </div>
                  </div>
                  <p className="text-sm">{formatMoney(line.lineTotal)}</p>
                </li>
              ))}
            </ul>
            <aside className="h-fit border border-border bg-surface p-5">
              <h2 className="text-xl">Summary</h2>
              <p className="mt-4 flex justify-between text-sm">
                <span>Subtotal</span>
                <span>{formatMoney(cart.subtotal)}</span>
              </p>
              <p className="mt-2 text-sm text-muted">
                Taxes and shipping are calculated at checkout.
              </p>
              <p className="mt-3 text-sm text-muted">
                Checkout is hosted by Shopify. VirginiaBoy does not collect or
                store card numbers.
              </p>
              {cart.isMock ? (
                <p className="mt-3 text-sm text-muted">
                  Shopify is not connected, so checkout opens a local note. No
                  order is placed and no payment is taken.
                </p>
              ) : null}
              {cart.checkoutUrl ? (
                checkoutExternal ? (
                  <a
                    href={cart.checkoutUrl}
                    className="mt-5 inline-flex h-11 w-full items-center justify-center bg-accent px-4 text-sm text-accent-foreground"
                  >
                    Checkout
                  </a>
                ) : (
                  <Link
                    href={cart.checkoutUrl}
                    className="mt-5 inline-flex h-11 w-full items-center justify-center bg-accent px-4 text-sm text-accent-foreground"
                  >
                    Checkout
                  </Link>
                )
              ) : null}
            </aside>
          </div>
        )}
      </Container>
    </main>
  );
}
