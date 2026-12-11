export type Money = {
  amount: string;
  currencyCode: string;
};

export type CommerceImage = {
  url: string;
  altText: string;
  width: number;
  height: number;
};

export type SelectedOption = {
  name: string;
  value: string;
};

export type ProductOption = {
  name: string;
  values: string[];
};

export type ProductVariant = {
  id: string;
  title: string;
  availableForSale: boolean;
  /** Null when the storefront token cannot read inventory counts. */
  quantityAvailable: number | null;
  selectedOptions: SelectedOption[];
  price: Money;
  compareAtPrice: Money | null;
  image: CommerceImage | null;
};

export type Product = {
  id: string;
  handle: string;
  title: string;
  description: string;
  vendor: string;
  productType: string;
  tags: string[];
  featuredImage: CommerceImage;
  images: CommerceImage[];
  options: ProductOption[];
  variants: ProductVariant[];
  priceRange: {
    min: Money;
    max: Money;
  };
  availableForSale: boolean;
  seo: {
    title: string;
    description: string;
  };
  createdAt: string;
  isPlaceholder: boolean;
};

export type Collection = {
  id: string;
  handle: string;
  title: string;
  description: string;
  image: CommerceImage | null;
  productHandles: string[];
  seo: {
    title: string;
    description: string;
  };
  isPlaceholder: boolean;
};

export type Catalog = {
  products: Product[];
  collections: Collection[];
  source: "shopify" | "mock";
};

export type CartLine = {
  id: string;
  quantity: number;
  merchandiseId: string;
  title: string;
  productHandle: string;
  productTitle: string;
  image: CommerceImage;
  selectedOptions: SelectedOption[];
  unitPrice: Money;
  lineTotal: Money;
};

export type Cart = {
  id: string;
  checkoutUrl: string;
  lines: CartLine[];
  totalQuantity: number;
  subtotal: Money;
  isMock: boolean;
};

export type CartErrorCode =
  | "missing"
  | "unavailable"
  | "quantity"
  | "unknown";

export type CartMutationResult =
  | { ok: true }
  | { ok: false; code: CartErrorCode; message: string };
