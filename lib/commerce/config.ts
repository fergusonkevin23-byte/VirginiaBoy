import "server-only";

export const SHOPIFY_API_VERSION = "2026-10";

export type ShopifyConfig = {
  domain: string;
  token: string;
};

/**
 * Returns null when Shopify env vars are absent so the store can render
 * placeholder catalog data. A present but invalid domain is a configuration
 * error and throws instead of silently showing mock products.
 */
export function getShopifyConfig(): ShopifyConfig | null {
  const token = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN?.trim() ?? "";
  const rawDomain = process.env.SHOPIFY_STORE_DOMAIN?.trim() ?? "";
  if (!token || !rawDomain) return null;

  const domain = rawDomain.replace(/^https?:\/\//, "").replace(/\/$/, "");
  if (!/^[a-z0-9][a-z0-9.-]*$/i.test(domain)) {
    throw new Error(
      "SHOPIFY_STORE_DOMAIN must be a hostname such as your-store.myshopify.com.",
    );
  }

  return { domain, token };
}

export function isShopifyConfigured(): boolean {
  return getShopifyConfig() !== null;
}
