"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import {
  addToCartFromForm,
  removeCartLine,
  updateCartLine,
} from "@/lib/commerce/cart";

function productHandle(formData: FormData): string {
  return String(formData.get("handle") ?? "");
}

export async function addToCart(formData: FormData): Promise<void> {
  const result = await addToCartFromForm(formData);
  refresh();
  if (result.ok) redirect("/cart");
  const handle = productHandle(formData);
  const destination = handle
    ? `/products/${encodeURIComponent(handle)}?cartError=${result.code}`
    : `/cart?notice=${result.code}`;
  redirect(destination);
}

export async function updateLine(formData: FormData): Promise<void> {
  const lineId = String(formData.get("lineId") ?? "");
  const quantity = Number(formData.get("quantity"));
  const result = await updateCartLine(lineId, quantity);
  refresh();
  if (result.ok) redirect("/cart?notice=updated");
  redirect(`/cart?notice=${result.code}`);
}

export async function removeLine(formData: FormData): Promise<void> {
  const lineId = String(formData.get("lineId") ?? "");
  const result = await removeCartLine(lineId);
  refresh();
  if (result.ok) redirect("/cart?notice=removed");
  redirect(`/cart?notice=${result.code}`);
}
