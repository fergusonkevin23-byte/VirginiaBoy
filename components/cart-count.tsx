import { getCart } from "@/lib/commerce/cart";

export async function CartCount() {
  const cart = await getCart();
  const count = cart.totalQuantity;
  const noun = count === 1 ? "item" : "items";
  return (
    <>
      <span className="sr-only">Cart, {count} {noun}</span>
      <span aria-hidden="true">Cart ({count})</span>
    </>
  );
}
