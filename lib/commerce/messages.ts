import type { CartErrorCode } from "@/lib/commerce/types";

const messages: Record<CartErrorCode, string> = {
  missing: "Choose a size and a color, then add the piece to your cart.",
  unavailable: "That option is out of stock in the quantity you requested.",
  quantity: "Enter a quantity from 1 to 10.",
  unknown: "The cart could not be updated. Try again.",
};

export function cartErrorMessage(code: string): string | null {
  if (code in messages) return messages[code as CartErrorCode];
  return null;
}

export const cartNotices = {
  updated: "Cart updated.",
  removed: "Item removed.",
} as const;

export type CartNoticeCode = keyof typeof cartNotices;

export function cartNoticeMessage(code: string): string | null {
  if (code in cartNotices) return cartNotices[code as CartNoticeCode];
  return null;
}
