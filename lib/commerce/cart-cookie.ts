import "server-only";

import { cookies } from "next/headers";

export const CART_COOKIE = "vb_cart";
const THIRTY_DAYS = 60 * 60 * 24 * 30;

export async function readCartCookie(): Promise<string | undefined> {
  const store = await cookies();
  const value = store.get(CART_COOKIE)?.value;
  return value && value.length < 4000 ? value : undefined;
}

export async function writeCartCookie(value: string): Promise<void> {
  const store = await cookies();
  store.set(CART_COOKIE, value, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: THIRTY_DAYS,
  });
}

export async function clearCartCookie(): Promise<void> {
  const store = await cookies();
  store.delete(CART_COOKIE);
}
