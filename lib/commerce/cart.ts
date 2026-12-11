import "server-only";

import { getShopifyConfig } from "@/lib/commerce/config";
import { getProduct } from "@/lib/commerce/catalog";
import {
  clearCartCookie,
  readCartCookie,
  writeCartCookie,
} from "@/lib/commerce/cart-cookie";
import { addMoney, money } from "@/lib/commerce/money";
import { findMockVariant } from "@/lib/commerce/mock-catalog";
import {
  isCartMissingError,
  shopifyAddLines,
  shopifyCreateCart,
  shopifyGetCart,
  shopifyRemoveLines,
  shopifyUpdateLines,
} from "@/lib/commerce/shopify";
import type {
  Cart,
  CartLine,
  CartMutationResult,
  Product,
  ProductVariant,
} from "@/lib/commerce/types";
import { findVariant, isPurchasable } from "@/lib/commerce/variants";

const MAX_QUANTITY = 10;

type MockStoredLine = {
  merchandiseId: string;
  quantity: number;
};

type MockStoredCart = {
  lines: MockStoredLine[];
};

function emptyCart(isMock: boolean): Cart {
  return {
    id: "",
    checkoutUrl: isMock ? "/order-confirmation" : "",
    lines: [],
    totalQuantity: 0,
    subtotal: money(0, "USD"),
    isMock,
  };
}

function encodeMockCart(cart: MockStoredCart): string {
  return `mock:${Buffer.from(JSON.stringify(cart), "utf8").toString("base64url")}`;
}

function decodeMockCart(value: string): MockStoredCart {
  if (!value.startsWith("mock:")) return { lines: [] };
  try {
    const parsed = JSON.parse(
      Buffer.from(value.slice(5), "base64url").toString("utf8"),
    ) as unknown;
    if (!parsed || typeof parsed !== "object" || !("lines" in parsed)) {
      return { lines: [] };
    }
    const lines = (parsed as { lines: unknown }).lines;
    if (!Array.isArray(lines)) return { lines: [] };
    return {
      lines: lines.flatMap((line) => {
        if (!line || typeof line !== "object") return [];
        const merchandiseId = (line as { merchandiseId?: unknown }).merchandiseId;
        const quantity = (line as { quantity?: unknown }).quantity;
        if (typeof merchandiseId !== "string") return [];
        if (typeof quantity !== "number" || !Number.isInteger(quantity)) return [];
        if (quantity < 1 || quantity > MAX_QUANTITY) return [];
        return [{ merchandiseId, quantity }];
      }),
    };
  } catch {
    return { lines: [] };
  }
}

function lineFromVariant(
  product: Product,
  variant: ProductVariant,
  quantity: number,
  lineId: string,
): CartLine {
  const unit = Number(variant.price.amount);
  return {
    id: lineId,
    quantity,
    merchandiseId: variant.id,
    title: variant.title,
    productHandle: product.handle,
    productTitle: product.title,
    image: variant.image ?? product.featuredImage,
    selectedOptions: variant.selectedOptions,
    unitPrice: variant.price,
    lineTotal: money(unit * quantity, variant.price.currencyCode),
  };
}

function mockCartFromStored(stored: MockStoredCart): Cart {
  const lines: CartLine[] = [];
  for (const storedLine of stored.lines) {
    const match = findMockVariant(storedLine.merchandiseId);
    if (!match) continue;
    lines.push(
      lineFromVariant(
        match.product,
        match.variant,
        storedLine.quantity,
        `line:${storedLine.merchandiseId}`,
      ),
    );
  }
  const currency = lines[0]?.unitPrice.currencyCode ?? "USD";
  return {
    id: stored.lines.length ? "mock-cart" : "",
    checkoutUrl: "/order-confirmation",
    lines,
    totalQuantity: lines.reduce((sum, line) => sum + line.quantity, 0),
    subtotal: addMoney(
      lines.map((line) => line.lineTotal),
      currency,
    ),
    isMock: true,
  };
}

export async function getCart(): Promise<Cart> {
  const config = getShopifyConfig();
  const cookie = await readCartCookie();

  if (!config) {
    if (!cookie?.startsWith("mock:")) return emptyCart(true);
    return mockCartFromStored(decodeMockCart(cookie));
  }

  if (!cookie || cookie.startsWith("mock:")) {
    if (cookie?.startsWith("mock:")) await clearCartCookie();
    return emptyCart(false);
  }

  try {
    const cart = await shopifyGetCart(config, cookie);
    if (!cart) {
      await clearCartCookie();
      return emptyCart(false);
    }
    return cart;
  } catch (error) {
    if (isCartMissingError(error)) {
      await clearCartCookie();
      return emptyCart(false);
    }
    throw error;
  }
}

function parseQuantity(value: FormDataEntryValue | null): number | null {
  const quantity = Number(value);
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > MAX_QUANTITY) {
    return null;
  }
  return quantity;
}

async function resolveFormVariant(formData: FormData): Promise<
  | { ok: true; product: Product; variant: ProductVariant; quantity: number }
  | { ok: false; code: "missing" | "quantity" | "unavailable" | "unknown"; message: string }
> {
  const handle = String(formData.get("handle") ?? "");
  const size = String(formData.get("size") ?? "");
  const color = String(formData.get("color") ?? "");
  const quantity = parseQuantity(formData.get("quantity"));
  if (!quantity) {
    return {
      ok: false,
      code: "quantity",
      message: "Enter a quantity from 1 to 10.",
    };
  }

  const product = await getProduct(handle);
  if (!product) {
    return { ok: false, code: "unknown", message: "That product is not available." };
  }

  const variant = findVariant(product, size, color);
  if (!variant) {
    return {
      ok: false,
      code: "missing",
      message: "Choose a size and a color.",
    };
  }

  if (!isPurchasable(variant)) {
    return {
      ok: false,
      code: "unavailable",
      message: "That option is out of stock.",
    };
  }

  if (
    variant.quantityAvailable !== null &&
    quantity > variant.quantityAvailable
  ) {
    return {
      ok: false,
      code: "unavailable",
      message: "That option is out of stock in the quantity you requested.",
    };
  }

  return { ok: true, product, variant, quantity };
}

async function saveMock(lines: MockStoredLine[]): Promise<void> {
  if (!lines.length) {
    await clearCartCookie();
    return;
  }
  await writeCartCookie(encodeMockCart({ lines }));
}

async function addMockLine(merchandiseId: string, quantity: number): Promise<void> {
  const current = decodeMockCart((await readCartCookie()) ?? "");
  const existing = current.lines.find((line) => line.merchandiseId === merchandiseId);
  const nextQuantity = Math.min(
    MAX_QUANTITY,
    (existing?.quantity ?? 0) + quantity,
  );
  const match = findMockVariant(merchandiseId);
  if (
    match?.variant.quantityAvailable !== null &&
    match &&
    nextQuantity > match.variant.quantityAvailable
  ) {
    throw new Error("unavailable");
  }
  const lines = existing
    ? current.lines.map((line) =>
        line.merchandiseId === merchandiseId
          ? { ...line, quantity: nextQuantity }
          : line,
      )
    : [...current.lines, { merchandiseId, quantity: nextQuantity }];
  await saveMock(lines);
}

export async function addToCartFromForm(
  formData: FormData,
): Promise<CartMutationResult> {
  const resolved = await resolveFormVariant(formData);
  if (!resolved.ok) return resolved;

  const config = getShopifyConfig();
  try {
    if (!config) {
      await addMockLine(resolved.variant.id, resolved.quantity);
      return { ok: true };
    }

    const cookie = await readCartCookie();
    if (cookie && !cookie.startsWith("mock:")) {
      try {
        await shopifyAddLines(
          config,
          cookie,
          resolved.variant.id,
          resolved.quantity,
        );
        return { ok: true };
      } catch (error) {
        if (!isCartMissingError(error)) throw error;
        await clearCartCookie();
      }
    }

    const cart = await shopifyCreateCart(
      config,
      resolved.variant.id,
      resolved.quantity,
    );
    await writeCartCookie(cart.id);
    return { ok: true };
  } catch (error) {
    if (error instanceof Error && error.message === "unavailable") {
      return {
        ok: false,
        code: "unavailable",
        message: "That option is out of stock in the quantity you requested.",
      };
    }
    if (error instanceof Error && /sold out|not enough|available/i.test(error.message)) {
      return { ok: false, code: "unavailable", message: error.message };
    }
    return {
      ok: false,
      code: "unknown",
      message: "The cart could not be updated. Try again.",
    };
  }
}

export async function updateCartLine(
  lineId: string,
  quantity: number,
): Promise<CartMutationResult> {
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > MAX_QUANTITY) {
    return { ok: false, code: "quantity", message: "Enter a quantity from 1 to 10." };
  }

  const config = getShopifyConfig();
  try {
    if (!config) {
      const stored = decodeMockCart((await readCartCookie()) ?? "");
      const merchandiseId = lineId.startsWith("line:") ? lineId.slice(5) : lineId;
      const match = findMockVariant(merchandiseId);
      if (
        match?.variant.quantityAvailable !== null &&
        match &&
        quantity > match.variant.quantityAvailable
      ) {
        return {
          ok: false,
          code: "unavailable",
          message: "That option is out of stock in the quantity you requested.",
        };
      }
      const lines = stored.lines.map((line) =>
        line.merchandiseId === merchandiseId ? { ...line, quantity } : line,
      );
      await saveMock(lines);
      return { ok: true };
    }

    const cookie = await readCartCookie();
    if (!cookie) return { ok: false, code: "unknown", message: "Your cart is empty." };
    await shopifyUpdateLines(config, cookie, lineId, quantity);
    return { ok: true };
  } catch (error) {
    if (isCartMissingError(error)) {
      await clearCartCookie();
      return { ok: false, code: "unknown", message: "Your cart expired. Add the item again." };
    }
    if (error instanceof Error && /available|sold out|quantity/i.test(error.message)) {
      return { ok: false, code: "unavailable", message: error.message };
    }
    return { ok: false, code: "unknown", message: "The cart could not be updated. Try again." };
  }
}

export async function removeCartLine(lineId: string): Promise<CartMutationResult> {
  const config = getShopifyConfig();
  try {
    if (!config) {
      const stored = decodeMockCart((await readCartCookie()) ?? "");
      const merchandiseId = lineId.startsWith("line:") ? lineId.slice(5) : lineId;
      await saveMock(
        stored.lines.filter((line) => line.merchandiseId !== merchandiseId),
      );
      return { ok: true };
    }

    const cookie = await readCartCookie();
    if (!cookie) return { ok: true };
    await shopifyRemoveLines(config, cookie, lineId);
    return { ok: true };
  } catch (error) {
    if (isCartMissingError(error)) {
      await clearCartCookie();
      return { ok: true };
    }
    return { ok: false, code: "unknown", message: "The cart could not be updated. Try again." };
  }
}
