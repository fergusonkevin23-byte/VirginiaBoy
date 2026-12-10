"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { instagramUrl, primaryNav } from "@/lib/site";

function BagIcon() {
  return (
    <svg width="16" height="18" viewBox="0 0 16 18" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
      <path d="M3.2 5.2h9.6l-.7 11.2H3.9L3.2 5.2Z" />
      <path d="M5.4 5.1V3.8A2.6 2.6 0 0 1 8 1.2a2.6 2.6 0 0 1 2.6 2.6v1.3" />
    </svg>
  );
}

export function SiteHeader({
  cart,
  overlay = false,
  sticky = false,
}: {
  cart: ReactNode;
  overlay?: boolean;
  sticky?: boolean;
}) {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpenPath(null);
      buttonRef.current?.focus();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const headerClass = [
    "site-header",
    overlay ? "site-header-overlay" : "",
    sticky && !overlay ? "site-header-sticky" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <header className={headerClass}>
      <button
        ref={buttonRef}
        type="button"
        className="menu-button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpenPath(open ? null : pathname)}
      >
        {open ? "Close" : "Menu"}
      </button>
      <nav className="site-nav" aria-label="Primary">
        {primaryNav.map((link) => (
          <Link key={link.href} href={link.href}>
            {link.label}
          </Link>
        ))}
      </nav>
      <Link href="/" className="wordmark">
        <span className="wordmark-main">Virginia Boy</span>
        <span className="wordmark-sub">Everydaycounts</span>
      </Link>
      <div className="site-tools">
        <Link href="/cart" className="site-bag">
          <BagIcon />
          {cart}
        </Link>
        <div className="site-tools-links">
          <a href={instagramUrl} rel="noopener noreferrer">
            Instagram
          </a>
          <Link href="/contact">Client service</Link>
        </div>
      </div>
      <nav id="mobile-menu" className={open ? "menu-panel is-open" : "menu-panel"} aria-label="Mobile">
        {primaryNav.map((link) => (
          <Link key={link.href} href={link.href} onClick={() => setOpenPath(null)}>
            {link.label}
          </Link>
        ))}
        <a href={instagramUrl} rel="noopener noreferrer">
          Instagram
        </a>
        <Link href="/contact" onClick={() => setOpenPath(null)}>
          Client service
        </Link>
      </nav>
    </header>
  );
}
