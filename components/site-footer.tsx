import Link from "next/link";
import { cacheLife } from "next/cache";
import { Container } from "@/components/container";
import { NewsletterForm } from "@/components/newsletter-form";
import { footerNav, instagramHandle, instagramUrl } from "@/lib/site";

async function CopyrightYear() {
  "use cache";
  cacheLife("weeks");
  return new Date().getFullYear();
}

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-border">
      <Container className="grid gap-10 py-section md:grid-cols-[1.4fr_1fr]">
        <div>
          <h2 className="text-2xl">Notes from the shop</h2>
          <p className="mt-2 max-w-md text-sm text-muted">
            A short list for new pieces and restocks. The signup provider is
            still to be decided.
          </p>
          <div className="mt-4 max-w-sm">
            <NewsletterForm />
          </div>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
            {footerNav.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="inline-flex min-h-11 items-center hover:underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
      <Container className="border-t border-border py-6 text-sm text-muted">
        <p>
          © <CopyrightYear /> VirginiaBoy. A clothing brand owned by Everydaycounts.
        </p>
        <p className="mt-2">
          <a href={instagramUrl} rel="noopener noreferrer">
            Instagram {instagramHandle}
          </a>
        </p>
      </Container>
    </footer>
  );
}
