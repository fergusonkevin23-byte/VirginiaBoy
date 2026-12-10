import { money } from "@/lib/commerce/money";
import type {
  Catalog,
  Collection,
  CommerceImage,
  Product,
  ProductVariant,
} from "@/lib/commerce/types";

const PLACEHOLDER_NOTE =
  "Placeholder product. Sample copy and photos, not for sale.";

type Draft = {
  handle: string;
  title: string;
  productType: string;
  blurb: string;
  price: string;
  compareAtPrice?: string;
  colors: string[];
  sizes: string[];
  createdAt: string;
  /** Keys are `${color}|${size}`. Omitted pairs use defaultStock. */
  stock?: Record<string, number>;
  defaultStock?: number;
  /** One original photo per color. Omitted products use placeholder images. */
  colorImages?: Record<string, CommerceImage>;
  placeholder?: boolean;
};

const truckerImages: Record<string, CommerceImage> = {
  Jade: {
    url: "/products/virginia-boy-trucker/trucker-jade.png",
    altText: "Virginia Boy Trucker in Jade",
    width: 1290,
    height: 1514,
  },
  Fragment: {
    url: "/products/virginia-boy-trucker/trucker-fragment.png",
    altText: "Virginia Boy Trucker in Fragment",
    width: 1290,
    height: 1514,
  },
  Black: {
    url: "/products/virginia-boy-trucker/trucker-black.png",
    altText: "Virginia Boy Trucker in Black",
    width: 1290,
    height: 1514,
  },
  Camo: {
    url: "/products/virginia-boy-trucker/trucker-camo.png",
    altText: "Virginia Boy Trucker in Camo",
    width: 1290,
    height: 1514,
  },
};

const truckerDrafts: Draft[] = (["Jade", "Fragment", "Black", "Camo"] as const).map(
  (color) => ({
    handle: `virginia-boy-trucker-${color.toLowerCase()}`,
    title: `Virginia Boy Trucker - ${color}`,
    productType: "Hat",
    blurb: `A trucker cap in ${color} with the Virginia Boy script on the front. One size.`,
    price: "48.00",
    colors: [color],
    sizes: ["One Size"],
    createdAt: "2026-12-10T12:00:00.000Z",
    colorImages: { [color]: truckerImages[color] },
    placeholder: false,
  }),
);

const drafts: Draft[] = [
  ...truckerDrafts,
  {
    handle: "richmond-oxford",
    title: "The Richmond Oxford",
    productType: "Shirt",
    blurb: "A button-down sample with a soft collar and a straight hem.",
    price: "128.00",
    colors: ["White", "Light Blue", "Ecru"],
    sizes: ["XS", "S", "M", "L", "XL"],
    createdAt: "2026-08-02T12:00:00.000Z",
    stock: { "White|XS": 0, "Light Blue|M": 2 },
  },
  {
    handle: "chesapeake-chore-coat",
    title: "The Chesapeake Chore Coat",
    productType: "Outerwear",
    blurb: "A chore-coat sample with patch pockets and a plain collar.",
    price: "248.00",
    colors: ["Olive", "Indigo"],
    sizes: ["S", "M", "L", "XL"],
    createdAt: "2026-07-18T12:00:00.000Z",
    stock: { "Olive|S": 0 },
  },
  {
    handle: "james-river-trouser",
    title: "The James River Trouser",
    productType: "Trousers",
    blurb: "A straight-leg trouser sample with a plain waistband.",
    price: "168.00",
    colors: ["Stone", "Navy", "Olive"],
    sizes: ["30", "32", "34", "36"],
    createdAt: "2026-06-11T12:00:00.000Z",
    stock: { "Navy|32": 1 },
  },
  {
    handle: "piedmont-merino-crew",
    title: "The Piedmont Merino Crew",
    productType: "Knitwear",
    blurb: "A crewneck knit sample with a ribbed hem.",
    price: "148.00",
    colors: ["Charcoal", "Cream", "Burgundy"],
    sizes: ["XS", "S", "M", "L", "XL"],
    createdAt: "2026-10-03T12:00:00.000Z",
  },
  {
    handle: "tidewater-polo",
    title: "The Tidewater Polo",
    productType: "Shirt",
    blurb: "A short-sleeve polo sample with a two-button placket.",
    price: "98.00",
    compareAtPrice: "128.00",
    colors: ["Navy", "White", "Forest"],
    sizes: ["S", "M", "L", "XL"],
    createdAt: "2026-05-20T12:00:00.000Z",
  },
  {
    handle: "blue-ridge-field-jacket",
    title: "The Blue Ridge Field Jacket",
    productType: "Outerwear",
    blurb: "An unlined field-jacket sample with a button front.",
    price: "328.00",
    colors: ["Tan", "Black"],
    sizes: ["S", "M", "L", "XL"],
    createdAt: "2026-10-21T12:00:00.000Z",
    stock: { "Black|L": 0, "Tan|M": 3 },
  },
  {
    handle: "capitol-pleated-short",
    title: "The Capitol Pleated Short",
    productType: "Shorts",
    blurb: "A pleated short sample cut above the knee.",
    price: "118.00",
    colors: ["Khaki", "Navy"],
    sizes: ["30", "32", "34", "36"],
    createdAt: "2026-11-02T12:00:00.000Z",
  },
  {
    handle: "shenandoah-flannel",
    title: "The Shenandoah Flannel",
    productType: "Shirt",
    blurb: "A flannel overshirt sample with a single chest pocket.",
    price: "138.00",
    colors: ["Red", "Forest", "Navy"],
    sizes: ["S", "M", "L", "XL"],
    createdAt: "2026-11-12T12:00:00.000Z",
    defaultStock: 8,
  },
];

const collectionDefs: {
  handle: string;
  title: string;
  description: string;
  productHandles: string[];
}[] = [
  {
    handle: "new-arrivals",
    title: "New arrivals",
    description:
      "Placeholder collection. The newest sample pieces in the catalog.",
    productHandles: [
      "virginia-boy-trucker-jade",
      "virginia-boy-trucker-fragment",
      "virginia-boy-trucker-black",
      "virginia-boy-trucker-camo",
      "shenandoah-flannel",
      "capitol-pleated-short",
      "blue-ridge-field-jacket",
      "piedmont-merino-crew",
    ],
  },
  {
    handle: "outerwear",
    title: "Outerwear",
    description: "Placeholder collection of coats and jackets.",
    productHandles: ["chesapeake-chore-coat", "blue-ridge-field-jacket"],
  },
  {
    handle: "shirts",
    title: "Shirts",
    description: "Placeholder collection of shirts.",
    productHandles: [
      "richmond-oxford",
      "tidewater-polo",
      "shenandoah-flannel",
    ],
  },
  {
    handle: "knitwear",
    title: "Knitwear",
    description: "Placeholder collection of knits.",
    productHandles: ["piedmont-merino-crew"],
  },
  {
    handle: "bottoms",
    title: "Bottoms",
    description: "Placeholder collection of trousers and shorts.",
    productHandles: ["james-river-trouser", "capitol-pleated-short"],
  },
];

function imagesFor(handle: string, title: string): CommerceImage[] {
  return [1, 2].map((index) => ({
    url: `/placeholders/${handle}-${index}.png`,
    altText:
      index === 1
        ? `Placeholder photo of ${title}. Not a final VirginiaBoy product image.`
        : `Placeholder detail photo of ${title}. Not a final VirginiaBoy product image.`,
    width: 800,
    height: 1000,
  }));
}

function buildProduct(draft: Draft): Product {
  const placeholder = draft.placeholder !== false;
  const images = draft.colorImages
    ? draft.colors.map((color) => {
        const image = draft.colorImages?.[color];
        if (!image) {
          throw new Error(`Missing photo for ${draft.handle} ${color}.`);
        }
        return image;
      })
    : imagesFor(draft.handle, draft.title);
  const variants: ProductVariant[] = [];
  for (const color of draft.colors) {
    for (const size of draft.sizes) {
      const quantity =
        draft.stock?.[`${color}|${size}`] ?? draft.defaultStock ?? 12;
      variants.push({
        id: `mock:${draft.handle}:${encodeURIComponent(color)}:${encodeURIComponent(size)}`,
        title: `${color} / ${size}`,
        availableForSale: quantity > 0,
        quantityAvailable: quantity,
        selectedOptions: [
          { name: "Color", value: color },
          { name: "Size", value: size },
        ],
        price: { amount: draft.price, currencyCode: "USD" },
        compareAtPrice: draft.compareAtPrice
          ? { amount: draft.compareAtPrice, currencyCode: "USD" }
          : null,
        image: draft.colorImages?.[color] ?? images[0] ?? null,
      });
    }
  }

  const prices = variants.map((variant) => Number(variant.price.amount));
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  const featured = images[0];
  if (!featured) {
    throw new Error(`Missing placeholder image for ${draft.handle}.`);
  }

  return {
    id: `mock:${draft.handle}`,
    handle: draft.handle,
    title: draft.title,
    description: placeholder ? `${draft.blurb} ${PLACEHOLDER_NOTE}` : draft.blurb,
    vendor: "VirginiaBoy",
    productType: draft.productType,
    tags: placeholder ? ["placeholder"] : [draft.productType.toLowerCase()],
    featuredImage: featured,
    images,
    options: [
      { name: "Color", values: draft.colors },
      { name: "Size", values: draft.sizes },
    ],
    variants,
    priceRange: {
      min: money(min, "USD"),
      max: money(max, "USD"),
    },
    availableForSale: variants.some((variant) => variant.availableForSale),
    seo: {
      title: draft.title,
      description: placeholder ? `${draft.blurb} ${PLACEHOLDER_NOTE}` : draft.blurb,
    },
    createdAt: draft.createdAt,
    isPlaceholder: placeholder,
  };
}

function buildCollection(
  def: (typeof collectionDefs)[number],
  products: Product[],
): Collection {
  const firstHandle = def.productHandles[0];
  const first = products.find((product) => product.handle === firstHandle);
  return {
    id: `mock:${def.handle}`,
    handle: def.handle,
    title: def.title,
    description: def.description,
    image: first?.featuredImage ?? null,
    productHandles: def.productHandles,
    seo: {
      title: def.title,
      description: def.description,
    },
    isPlaceholder: true,
  };
}

export function buildMockCatalog(): Catalog {
  const products = drafts.map(buildProduct);
  const collections = collectionDefs.map((def) =>
    buildCollection(def, products),
  );
  collections.unshift({
    id: "mock:all",
    handle: "all",
    title: "All products",
    description:
      "Placeholder catalog of every sample piece. Connect Shopify to replace this list.",
    image: products[0]?.featuredImage ?? null,
    productHandles: products.map((product) => product.handle),
    seo: {
      title: "All products",
      description:
        "Placeholder catalog of every sample piece. Connect Shopify to replace this list.",
    },
    isPlaceholder: true,
  });
  return { products, collections, source: "mock" };
}

export function findMockVariant(id: string): {
  product: Product;
  variant: ProductVariant;
} | null {
  const catalog = buildMockCatalog();
  for (const product of catalog.products) {
    const variant = product.variants.find((item) => item.id === id);
    if (variant) return { product, variant };
  }
  return null;
}
