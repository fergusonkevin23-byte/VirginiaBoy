import { cacheLife } from "next/cache";
import { instagramUrl } from "@/lib/site";

async function CopyrightYear() {
  "use cache";
  cacheLife("weeks");
  return new Date().getFullYear();
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <nav className="footer-links" aria-label="Footer">
        <a href="/shipping-returns">Shipping and returns</a>
        <a href="/terms">Terms of service</a>
        <a href="/privacy">Privacy policy</a>
        <a href={instagramUrl} rel="noopener noreferrer">
          Instagram
        </a>
      </nav>
      <p>© <CopyrightYear /> Virginia Boy</p>
    </footer>
  );
}
