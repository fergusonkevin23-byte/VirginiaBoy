/**
 * Site-wide settings that are not visual tokens.
 * Colors, type, and spacing live in app/globals.css.
 */

export const siteName = "VirginiaBoy";

export const instagramHandle = "@Virginiaboy_";
export const instagramUrl = "https://instagram.com/Virginiaboy_";

export const featuredCollectionHandles = [
  "new-arrivals",
  "outerwear",
  "shirts",
] as const;

export type HeroMedia =
  | {
      kind: "image";
      src: string;
      alt: string;
    }
  | {
      kind: "video";
      src: string;
      poster: string;
      alt: string;
    };

/**
 * Hero slot. Switch `kind` to "video" and set `src` / `poster` when a film
 * is chosen. The homepage renders either an image or a muted-capable video.
 */
export const heroMedia: HeroMedia = {
  kind: "image",
  src: "/placeholders/hero.png",
  alt: "Placeholder hero for VirginiaBoy. Brand photography has not been chosen.",
};

export const primaryNav = [
  { href: "/shop", label: "Shop" },
  { href: "/lookbook", label: "Lookbook" },
  { href: "/mission-statement", label: "Mission statement" },
] as const;

export const footerNav = [
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/faq", label: "FAQ" },
  { href: "/shipping-returns", label: "Shipping and returns" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/account", label: "Account" },
] as const;

const FALLBACK_SITE_URL = "https://virginiaboy.com";

export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim() || FALLBACK_SITE_URL;
  try {
    return new URL(raw).origin;
  } catch {
    return FALLBACK_SITE_URL;
  }
}

export function absoluteUrl(pathOrUrl: string): string {
  if (pathOrUrl.startsWith("http://") || pathOrUrl.startsWith("https://")) {
    return pathOrUrl;
  }
  const path = pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`;
  return `${getSiteUrl()}${path}`;
}
