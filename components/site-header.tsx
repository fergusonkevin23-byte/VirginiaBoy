import Link from "next/link";
import type { ReactNode } from "react";
import { primaryNav } from "@/lib/site";

function AccountIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="7.5" r="3.5" />
      <path d="M5 21c0-4 3-7 7-7s7 3 7 7" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" aria-hidden="true">
      <circle cx="11" cy="11" r="6.5" />
      <path d="m20 20-4.3-4.3" />
    </svg>
  );
}

function BagIcon() {
  return (
    <svg width="18" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="5" width="20" height="14" />
      <path d="M8 9.5c0-1.7 1.8-3 4-3s4 1.3 4 3" />
    </svg>
  );
}

export function SiteHeader({
  cart,
  sticky = false,
}: {
  cart: ReactNode;
  sticky?: boolean;
}) {
  return (
    <header className={sticky ? "site-header site-header-sticky" : "site-header"}>
      <nav className="site-nav" aria-label="Primary">
        {primaryNav.map((link) => (
          <Link key={link.href} href={link.href}>
            {link.label}
          </Link>
        ))}
      </nav>
      <Link href="/" className="site-wordmark">
        VirginiaBoy
      </Link>
      <div className="site-icons">
        <Link href="/account" aria-label="Account">
          <AccountIcon />
        </Link>
        <Link href="/collections/all" aria-label="Search">
          <SearchIcon />
        </Link>
        <Link href="/cart" className="site-bag">
          <BagIcon />
          {cart}
        </Link>
      </div>
    </header>
  );
}
