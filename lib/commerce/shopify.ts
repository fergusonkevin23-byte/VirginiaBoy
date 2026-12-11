import "server-only";

import {
  SHOPIFY_API_VERSION,
  type ShopifyConfig,
} from "@/lib/commerce/config";
import type {
  Cart,
  Catalog,
  Collection,
  CommerceImage,
  Money,
  Product,
  ProductVariant,
} from "@/lib/commerce/types";

type ShopifyMoney = { amount: string; currencyCode: string } | null;
type ShopifyImage = {
  url: string;
  altText: string | null;
  width: number | null;
  height: number | null;
} | null;

type ShopifyVariant = {
  id: string;
  title: string;
  availableForSale: boolean;
  quantityAvailable?: number | null;
  selectedOptions: { name: string; value: string }[];
  price: { amount: string; currencyCode: string };
  compareAtPrice: ShopifyMoney;
  image: ShopifyImage;
};

type ShopifyProduct = {
  id: string;
  handle: string;
  title: string;
  description: string;
  vendor: string;
  productType: string;
  tags: string[];
  availableForSale: boolean;
  createdAt: string;
  seo: { title: string | null; description: string | null };
  options: { name: string; optionValues: { name: string }[] }[];
  priceRange: {
    minVariantPrice: { amount: string; currencyCode: string };
    maxVariantPrice: { amount: string; currencyCode: string };
  };
  featuredImage: ShopifyImage;
  images: { nodes: NonNullable<ShopifyImage>[] };
  variants: { nodes: ShopifyVariant[] };
};

type ShopifyCollection = {
  id: string;
  handle: string;
  title: string;
  description: string;
  image: ShopifyImage;
  seo: { title: string | null; description: string | null };
  products: { nodes: { handle: string }[] };
};

const IMAGE_FIELDS = `
  url
  altText
  width
  height
`;

const variantFields = (includeInventory: boolean) => `
  id
  title
  availableForSale
  ${includeInventory ? "quantityAvailable" : ""}
  selectedOptions { name value }
  price { amount currencyCode }
  compareAtPrice { amount currencyCode }
  image { ${IMAGE_FIELDS} }
`;

const productFields = (includeInventory: boolean) => `
  id
  handle
  title
  description
  vendor
  productType
  tags
  availableForSale
  createdAt
  seo { title description }
  options {
    name
    optionValues { name }
  }
  priceRange {
    minVariantPrice { amount currencyCode }
    maxVariantPrice { amount currencyCode }
  }
  featuredImage { ${IMAGE_FIELDS} }
  images(first: 8) { nodes { ${IMAGE_FIELDS} } }
  variants(first: 100) { nodes { ${variantFields(includeInventory)} } }
`;

const CART_FIELDS = `
  id
  checkoutUrl
  totalQuantity
  cost {
    subtotalAmount { amount currencyCode }
  }
  lines(first: 100) {
    nodes {
      id
      quantity
      cost { totalAmount { amount currencyCode } }
      merchandise {
        ... on ProductVariant {
          id
          title
          availableForSale
          selectedOptions { name value }
          price { amount currencyCode }
          image { ${IMAGE_FIELDS} }
          product {
            handle
            title
            featuredImage { ${IMAGE_FIELDS} }
          }
        }
      }
    }
  }
`;

class CartMissingError extends Error {
  constructor() {
    super("Shopify cart was not found.");
    this.name = "CartMissingError";
  }
}

export function isCartMissingError(error: unknown): boolean {
  return error instanceof CartMissingError;
}

type GraphQLResponse<T> = {
  data?: T;
  errors?: { message: string }[];
};

async function shopifyFetch<T>(
  config: ShopifyConfig,
  query: string,
  variables?: Record<string, unknown>,
): Promise<T> {
  const response = await fetch(
    `https://${config.domain}/api/${SHOPIFY_API_VERSION}/graphql.json`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token": config.token,
      },
      body: JSON.stringify({ query, variables }),
      cache: "no-store",
      signal: AbortSignal.timeout(12_000),
    },
  );

  if (!response.ok) {
    throw new Error(
      `Shopify Storefront request failed (${response.status}).`,
    );
  }

  const payload = (await response.json()) as GraphQLResponse<T>;
  if (payload.errors?.length) {
    const message = payload.errors.map((error) => error.message).join("; ");
    if (/cart .* not found|does not exist|expired/i.test(message)) {
      throw new CartMissingError();
    }
    throw new Error(message);
  }
  if (!payload.data) {
    throw new Error("Shopify Storefront response did not include data.");
  }
  return payload.data;
}

function mapImage(
  image: ShopifyImage,
  fallbackAlt: string,
): CommerceImage | null {
  if (!image?.url) return null;
  return {
    url: image.url,
    altText: image.altText?.trim() || fallbackAlt,
    width: image.width ?? 800,
    height: image.height ?? 1000,
  };
}

function mapMoney(value: { amount: string; currencyCode: string }): Money {
  return { amount: value.amount, currencyCode: value.currencyCode };
}

const fallbackImage: CommerceImage = {
  url: "/placeholders/hero.png",
  altText: "No product image is available yet.",
  width: 1600,
  height: 1000,
};

function mapProduct(node: ShopifyProduct): Product | null {
  const images =
    node.images.nodes
      .map((image) => mapImage(image, node.title))
      .filter((image): image is CommerceImage => image !== null) ?? [];
  const featured =
    mapImage(node.featuredImage, node.title) ?? images[0] ?? fallbackImage;
  if (!images.length) images.push(featured);

  const variants: ProductVariant[] = node.variants.nodes.map((variant) => ({
    id: variant.id,
    title: variant.title,
    availableForSale: variant.availableForSale,
    quantityAvailable:
      typeof variant.quantityAvailable === "number"
        ? variant.quantityAvailable
        : null,
    selectedOptions: variant.selectedOptions,
    price: mapMoney(variant.price),
    compareAtPrice: variant.compareAtPrice
      ? mapMoney(variant.compareAtPrice)
      : null,
    image: mapImage(variant.image, `${node.title}, ${variant.title}`),
  }));

  if (!variants.length) return null;

  return {
    id: node.id,
    handle: node.handle,
    title: node.title,
    description: node.description,
    vendor: node.vendor || "VirginiaBoy",
    productType: node.productType,
    tags: node.tags,
    featuredImage: featured,
    images,
    options: node.options.map((option) => ({
      name: option.name,
      values: option.optionValues.map((value) => value.name),
    })),
    variants,
    priceRange: {
      min: mapMoney(node.priceRange.minVariantPrice),
      max: mapMoney(node.priceRange.maxVariantPrice),
    },
    availableForSale: node.availableForSale,
    seo: {
      title: node.seo.title?.trim() || node.title,
      description:
        node.seo.description?.trim() || node.description.slice(0, 160),
    },
    createdAt: node.createdAt,
    isPlaceholder: false,
  };
}

function mapCollection(
  node: ShopifyCollection,
  products: Product[],
): Collection {
  const handles = node.products.nodes.map((product) => product.handle);
  const first = products.find((product) => handles.includes(product.handle));
  return {
    id: node.id,
    handle: node.handle,
    title: node.title,
    description: node.description,
    image: mapImage(node.image, node.title) ?? first?.featuredImage ?? null,
    productHandles: handles,
    seo: {
      title: node.seo.title?.trim() || node.title,
      description:
        node.seo.description?.trim() || node.description.slice(0, 160),
    },
    isPlaceholder: false,
  };
}

async function loadProducts(
  config: ShopifyConfig,
  includeInventory: boolean,
): Promise<ShopifyProduct[]> {
  const data = await shopifyFetch<{
    products: { nodes: ShopifyProduct[] };
  }>(
    config,
    `query CatalogProducts {
      products(first: 100) {
        nodes { ${productFields(includeInventory)} }
      }
    }`,
  );
  return data.products.nodes;
}

function inventoryDenied(error: unknown): boolean {
  return (
    error instanceof Error &&
    /quantityAvailable|unauthenticated_read_product_inventory|access denied/i.test(
      error.message,
    )
  );
}

export async function fetchShopifyCatalog(
  config: ShopifyConfig,
): Promise<Catalog> {
  let rawProducts: ShopifyProduct[];
  try {
    rawProducts = await loadProducts(config, true);
  } catch (error) {
    if (!inventoryDenied(error)) throw error;
    rawProducts = await loadProducts(config, false);
  }

  const products = rawProducts
    .map(mapProduct)
    .filter((product): product is Product => product !== null);

  const collectionData = await shopifyFetch<{
    collections: { nodes: ShopifyCollection[] };
  }>(
    config,
    `query CatalogCollections {
      collections(first: 50) {
        nodes {
          id
          handle
          title
          description
          image { ${IMAGE_FIELDS} }
          seo { title description }
          products(first: 100) { nodes { handle } }
        }
      }
    }`,
  );

  const collections = collectionData.collections.nodes.map((node) =>
    mapCollection(node, products),
  );

  if (!collections.some((collection) => collection.handle === "all")) {
    collections.unshift({
      id: "synthesized:all",
      handle: "all",
      title: "All products",
      description: "Every product currently published on VirginiaBoy.",
      image: products[0]?.featuredImage ?? null,
      productHandles: products.map((product) => product.handle),
      seo: {
        title: "All products",
        description: "Every product currently published on VirginiaBoy.",
      },
      isPlaceholder: false,
    });
  }

  return { products, collections, source: "shopify" };
}

type ShopifyCartLine = {
  id: string;
  quantity: number;
  cost: { totalAmount: { amount: string; currencyCode: string } };
  merchandise:
    | {
        id: string;
        title: string;
        availableForSale: boolean;
        selectedOptions: { name: string; value: string }[];
        price: { amount: string; currencyCode: string };
        image: ShopifyImage;
        product: {
          handle: string;
          title: string;
          featuredImage: ShopifyImage;
        };
      }
    | { id?: string };
};

type ShopifyCart = {
  id: string;
  checkoutUrl: string;
  totalQuantity: number;
  cost: { subtotalAmount: { amount: string; currencyCode: string } };
  lines: { nodes: ShopifyCartLine[] };
};

function mapCart(cart: ShopifyCart): Cart {
  const lines = cart.lines.nodes.flatMap((line) => {
    if (!("product" in line.merchandise) || !line.merchandise.product) {
      return [];
    }
    const merchandise = line.merchandise;
    const image =
      mapImage(
        merchandise.image,
        `${merchandise.product.title}, ${merchandise.title}`,
      ) ??
      mapImage(merchandise.product.featuredImage, merchandise.product.title) ??
      fallbackImage;
    return [
      {
        id: line.id,
        quantity: line.quantity,
        merchandiseId: merchandise.id,
        title: merchandise.title,
        productHandle: merchandise.product.handle,
        productTitle: merchandise.product.title,
        image,
        selectedOptions: merchandise.selectedOptions,
        unitPrice: mapMoney(merchandise.price),
        lineTotal: mapMoney(line.cost.totalAmount),
      },
    ];
  });

  return {
    id: cart.id,
    checkoutUrl: cart.checkoutUrl,
    lines,
    totalQuantity: cart.totalQuantity,
    subtotal: mapMoney(cart.cost.subtotalAmount),
    isMock: false,
  };
}

function userErrorMessage(
  errors: { message: string }[],
): string | null {
  if (!errors.length) return null;
  return errors.map((error) => error.message).join(" ");
}

export async function shopifyGetCart(
  config: ShopifyConfig,
  cartId: string,
): Promise<Cart | null> {
  const data = await shopifyFetch<{ cart: ShopifyCart | null }>(
    config,
    `query Cart($id: ID!) {
      cart(id: $id) { ${CART_FIELDS} }
    }`,
    { id: cartId },
  );
  if (!data.cart) return null;
  return mapCart(data.cart);
}

export async function shopifyCreateCart(
  config: ShopifyConfig,
  merchandiseId: string,
  quantity: number,
): Promise<Cart> {
  const data = await shopifyFetch<{
    cartCreate: {
      cart: ShopifyCart | null;
      userErrors: { message: string }[];
    };
  }>(
    config,
    `mutation CartCreate($input: CartInput!) {
      cartCreate(input: $input) {
        cart { ${CART_FIELDS} }
        userErrors { field message }
      }
    }`,
    { input: { lines: [{ merchandiseId, quantity }] } },
  );
  const message = userErrorMessage(data.cartCreate.userErrors);
  if (message || !data.cartCreate.cart) {
    throw new Error(message || "Shopify could not create a cart.");
  }
  return mapCart(data.cartCreate.cart);
}

export async function shopifyAddLines(
  config: ShopifyConfig,
  cartId: string,
  merchandiseId: string,
  quantity: number,
): Promise<Cart> {
  const data = await shopifyFetch<{
    cartLinesAdd: {
      cart: ShopifyCart | null;
      userErrors: { message: string }[];
    };
  }>(
    config,
    `mutation CartLinesAdd($cartId: ID!, $lines: [CartLineInput!]!) {
      cartLinesAdd(cartId: $cartId, lines: $lines) {
        cart { ${CART_FIELDS} }
        userErrors { field message }
      }
    }`,
    { cartId, lines: [{ merchandiseId, quantity }] },
  );
  const message = userErrorMessage(data.cartLinesAdd.userErrors);
  if (/does not exist|not found|expired/i.test(message ?? "")) {
    throw new CartMissingError();
  }
  if (message || !data.cartLinesAdd.cart) {
    throw new Error(message || "Shopify could not add that item.");
  }
  return mapCart(data.cartLinesAdd.cart);
}

export async function shopifyUpdateLines(
  config: ShopifyConfig,
  cartId: string,
  lineId: string,
  quantity: number,
): Promise<Cart> {
  const data = await shopifyFetch<{
    cartLinesUpdate: {
      cart: ShopifyCart | null;
      userErrors: { message: string }[];
    };
  }>(
    config,
    `mutation CartLinesUpdate($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
      cartLinesUpdate(cartId: $cartId, lines: $lines) {
        cart { ${CART_FIELDS} }
        userErrors { field message }
      }
    }`,
    { cartId, lines: [{ id: lineId, quantity }] },
  );
  const message = userErrorMessage(data.cartLinesUpdate.userErrors);
  if (/does not exist|not found|expired/i.test(message ?? "")) {
    throw new CartMissingError();
  }
  if (message || !data.cartLinesUpdate.cart) {
    throw new Error(message || "Shopify could not update that item.");
  }
  return mapCart(data.cartLinesUpdate.cart);
}

export async function shopifyRemoveLines(
  config: ShopifyConfig,
  cartId: string,
  lineId: string,
): Promise<Cart> {
  const data = await shopifyFetch<{
    cartLinesRemove: {
      cart: ShopifyCart | null;
      userErrors: { message: string }[];
    };
  }>(
    config,
    `mutation CartLinesRemove($cartId: ID!, $lineIds: [ID!]!) {
      cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
        cart { ${CART_FIELDS} }
        userErrors { field message }
      }
    }`,
    { cartId, lineIds: [lineId] },
  );
  const message = userErrorMessage(data.cartLinesRemove.userErrors);
  if (/does not exist|not found|expired/i.test(message ?? "")) {
    throw new CartMissingError();
  }
  if (message || !data.cartLinesRemove.cart) {
    throw new Error(message || "Shopify could not remove that item.");
  }
  return mapCart(data.cartLinesRemove.cart);
}
