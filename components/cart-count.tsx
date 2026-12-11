import { getCart } from "@/lib/commerce/cart";

export async function CartCount() {
  const cart = await getCart();
  const count = cart.totalQuantity;
  const noun = count === 1 ? "item" : "items";
  return (
    <span className="site-bag-count">
      <span className="sr-only">
        Bag, {count} {noun}
      </span>
      <span aria-hidden="true">{count}</span>
    </span>
  );
}
