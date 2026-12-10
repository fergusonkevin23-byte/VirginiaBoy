# VirginiaBoy online store

Design-neutral storefront for VirginiaBoy, a clothing brand owned by Everydaycounts. The future domain is [virginiaboy.com](https://virginiaboy.com). Visual direction is not chosen yet; colors, type, and spacing are tokens in `app/globals.css`.

Commerce is Shopify headless (Storefront API, version `2026-10`). No custom server. Host on Vercel with one project linked to this repo so each pull request gets a preview deployment.

## Setup

Requirements: Node.js 20 or newer, npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

With `SHOPIFY_STORE_DOMAIN` and `SHOPIFY_STOREFRONT_ACCESS_TOKEN` empty, every page renders from the placeholder catalog. Card numbers are never collected on this site. Checkout, when Shopify is connected, redirects to the Shopify-hosted `checkoutUrl`.

## Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Local development |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `node scripts/generate-placeholders.mjs` | Regenerate the labeled placeholder photos |

## Environment variables

Copy `.env.example` to `.env.local`. Do not commit real tokens.

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | No | Canonical origin for metadata, sitemap, and robots. Defaults to `https://virginiaboy.com`. |
| `SHOPIFY_STORE_DOMAIN` | No | Hostname only, such as `your-store.myshopify.com`. Blank uses the mock catalog. |
| `SHOPIFY_STOREFRONT_ACCESS_TOKEN` | No | Storefront API token. Not a public `NEXT_PUBLIC_` variable. |

Storefront scopes to request when the Shopify app is created:

- `unauthenticated_read_product_listings` (catalog)
- `unauthenticated_read_product_inventory` (numeric stock). If this scope is missing, the client retries without `quantityAvailable` and shows In stock / Out of stock from `availableForSale` only.

Set the same variables on the Vercel project. A new deployment picks them up. Catalog responses are cached for about an hour (`cacheLife('hours')`).

## Folder structure

```text
app/                  routes, metadata, sitemap, robots, Open Graph image
app/api/newsletter    email-format check only
app/api/contact       field-format check only
components/           header, footer, product UI
lib/commerce/         Storefront client, mock catalog, cart
lib/site.ts           nav, hero slot, site URL
app/globals.css       design tokens
public/placeholders/  labeled sample photos
```

## Routes

- `/` photo hero, product grid, newsletter, and footer
- `/lookbook` photo grid
- `/shop` featured collections and new arrivals
- `/collections/[handle]` and `/collections/all`: grid, size / color / price filters in the query string
- `/products/[handle]`: gallery, size guide, variant pickers, stock, add to cart
- `/cart`: lines, quantity, subtotal, checkout
- `/account`: stub
- `/order-confirmation`: note, not a receipt
- `/mission-statement` (also `/about`, which redirects here), `/contact`, `/faq`, `/shipping-returns`, `/privacy`, `/terms`

## What is stubbed or mocked

- **Catalog and cart.** Without Shopify env vars, products, collections, variants, and stock are fixtures in `lib/commerce/mock-catalog.ts`. Photos are labeled placeholders. The cart id lives in an httpOnly cookie (`vb_cart`). The mock cart payload is in that cookie because there is no database. A real cart stores only the Shopify cart id and uses `cartCreate`, `cartLinesAdd`, `cartLinesUpdate`, and `cartLinesRemove`.
- **Checkout.** Shopify mode redirects to `checkoutUrl`. Mock mode links to `/order-confirmation`, which explains that no order was placed. Shopify hosted checkout already shows the thank-you page after payment, so this app does not invent a second receipt or collect payment details.
- **Account.** No customer login. The order table is sample data. Shopify customer accounts come later.
- **Newsletter.** `POST /api/newsletter` validates the email and returns success. It does not store or forward the address. Provider is TBD.
- **Contact.** `POST /api/contact` validates name, email, and message, then discards them. No email is sent.
- **Policies, about, FAQ, size guide.** Placeholder copy, marked on the page.
- **Analytics.** `@vercel/analytics` only. No Meta Pixel and no Google Analytics.
- **Catalog size.** Shopify reads are capped at 100 products and 50 collections.

## Design tokens

Edit `app/globals.css`. `--background`, `--foreground`, `--muted`, `--border`, `--surface`, `--accent`, type stacks, and the spacing unit are the single source for Tailwind utilities such as `bg-background` and `px-gutter`. The hero is an image today; switch `heroMedia` in `lib/site.ts` to `kind: "video"` when a film is ready.

## SEO

Each route sets a title and description. `app/opengraph-image.tsx` is the default share image. Product pages add Product JSON-LD. `app/sitemap.ts` and `app/robots.ts` use `NEXT_PUBLIC_SITE_URL`. Cart, account, order confirmation, and `/api` are disallowed in `robots.txt`.

Until a real Shopify catalog replaces the samples, do not point the production domain at a deployment that still serves placeholder products.
