export type MenuNode = {
  label: string;
  href?: string;
  children?: MenuNode[];
};

export const shopMenu: MenuNode = {
  label: "Shop",
  children: [
    { label: "New Arrivals", href: "/shop?collection=new-arrivals" },
    {
      label: "Ready to Wear",
      children: [
        { label: "Shirts", href: "/shop?collection=shirts" },
        { label: "Cut and Sew", href: "/shop?collection=cut-and-sew" },
        { label: "Knitwear", href: "/shop?collection=knitwear" },
        { label: "Outerwear", href: "/shop?collection=outerwear" },
        { label: "Trousers & Pants", href: "/shop?collection=trousers" },
        { label: "Shorts", href: "/shop?collection=shorts" },
      ],
    },
    { label: "Hats", href: "/shop?collection=hats" },
    { label: "Accessories", href: "/shop?collection=accessories" },
    { label: "Shop All", href: "/shop" },
  ],
};

export const etcMenu: MenuNode = {
  label: "Etc.",
  children: [
    { label: "Lookbook", href: "/lookbook" },
    { label: "Mission Statement", href: "/mission-statement" },
    { label: "Client Service", href: "/contact" },
    { label: "Instagram", href: "https://instagram.com/Virginiaboy_" },
  ],
};

export const collectionTitles: Record<string, string> = {
  "new-arrivals": "New Arrivals",
  shirts: "Shirts",
  "cut-and-sew": "Cut and Sew",
  knitwear: "Knitwear",
  outerwear: "Outerwear",
  trousers: "Trousers & Pants",
  shorts: "Shorts",
  hats: "Hats",
  accessories: "Accessories",
};
