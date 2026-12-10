"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { instagramUrl, primaryNav } from "@/lib/site";

const secondaryNav = [
  { href: "/account", label: "Log in / Register" },
  { href: "/contact", label: "Client service" },
] as const;

function BagIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 64 64" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M25 26c0-15.79 3.57-20 8-20s8 4.21 8 20" />
        <path d="M14.74 18h36.51l3.59 36.73h-43.7z" />
      </g>
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 64 64" aria-hidden="true">
      <path d="M19 17.61l27.12 27.13m0-27.12L19 44.74" fill="none" stroke="currentColor" strokeWidth="2" />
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
  const drawerRef = useRef<HTMLDivElement>(null);

  function closeDrawer() {
    setOpenPath(null);
    buttonRef.current?.focus();
  }

  useEffect(() => {
    if (!open) return;
    const drawer = drawerRef.current;
    const closeButton = drawer?.querySelector<HTMLElement>(".drawer-close");
    closeButton?.focus();
    document.body.classList.add("drawer-open");

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpenPath(null);
        buttonRef.current?.focus();
        return;
      }
      if (event.key !== "Tab" || !drawer) return;
      const focusable = [
        ...drawer.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
      ];
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("drawer-open");
    };
  }, [open]);

  const headerClass = [
    "site-header",
    overlay ? "site-header-overlay" : "",
    sticky && !overlay ? "site-header-sticky" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      <header className={headerClass}>
        <button
          ref={buttonRef}
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="NavDrawer"
          onClick={() => setOpenPath(open ? null : pathname)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span aria-hidden="true">{open ? "Close" : "Menu"}</span>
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
            {secondaryNav.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </header>
      {open ? (
        <button
          type="button"
          className="drawer-overlay"
          aria-label="Close menu"
          onClick={closeDrawer}
        />
      ) : null}
      <div
        id="NavDrawer"
        ref={drawerRef}
        className={open ? "drawer drawer--left is-open" : "drawer drawer--left"}
        role="dialog"
        aria-modal={open}
        aria-hidden={!open}
        aria-label="Menu"
        inert={open ? undefined : true}
      >
        <div className="drawer-header appear-animation appear-delay-1">
          <button type="button" className="drawer-close" onClick={closeDrawer}>
            <CloseIcon />
            <span className="sr-only">Close menu</span>
          </button>
        </div>
        <ul className="mobile-nav">
          {primaryNav.map((link, index) => (
            <li key={link.href} className={`appear-animation appear-delay-${index + 2}`}>
              <Link href={link.href} className="mobile-nav-link" onClick={closeDrawer}>
                {link.label}
              </Link>
            </li>
          ))}
          <li className="mobile-nav-secondary">
            {secondaryNav.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                className={`mobile-nav-sub appear-animation appear-delay-${index + 5}`}
                onClick={closeDrawer}
              >
                {link.label}
              </Link>
            ))}
            <a
              href={instagramUrl}
              className="mobile-nav-sub appear-animation appear-delay-7"
              rel="noopener noreferrer"
              onClick={closeDrawer}
            >
              Instagram
            </a>
          </li>
        </ul>
      </div>
    </>
  );
}
