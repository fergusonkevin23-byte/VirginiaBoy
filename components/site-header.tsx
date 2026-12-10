"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { etcMenu, shopMenu, type MenuNode } from "@/lib/navigation";

type TopId = "shop" | "etc";

function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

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

function Chevron() {
  return (
    <svg className="menu-chevron" width="8" height="12" viewBox="0 0 8 12" aria-hidden="true">
      <path d="M1.5 1.5 6 6 1.5 10.5" fill="none" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

function MenuList({
  items,
  onOpen,
  onNavigate,
}: {
  items: MenuNode[];
  onOpen: (item: MenuNode) => void;
  onNavigate: () => void;
}) {
  return (
    <ul className="submenu-list">
      {items.map((item) => (
        <li key={item.label}>
          {item.children ? (
            <button type="button" className="submenu-button" onClick={() => onOpen(item)}>
              {item.label}
              <Chevron />
            </button>
          ) : item.href?.startsWith("http") ? (
            <a href={item.href} rel="noopener noreferrer" onClick={onNavigate}>
              {item.label}
            </a>
          ) : (
            <Link href={item.href ?? "/shop"} onClick={onNavigate}>
              {item.label}
            </Link>
          )}
        </li>
      ))}
    </ul>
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
  const shopPanelId = useId();
  const etcPanelId = useId();
  const drawerId = useId();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const [top, setTop] = useState<TopId | null>(null);
  const [topVisible, setTopVisible] = useState(false);
  const [sub, setSub] = useState<MenuNode | null>(null);
  const [subVisible, setSubVisible] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [mobileVisible, setMobileVisible] = useState(false);
  const [mobileStack, setMobileStack] = useState<MenuNode[]>([]);
  const [path, setPath] = useState(pathname);
  if (path !== pathname) {
    setPath(pathname);
    setTop(null);
    setTopVisible(false);
    setSub(null);
    setSubVisible(false);
    setMobile(false);
    setMobileVisible(false);
    setMobileStack([]);
  }

  function closeDesktop() {
    const delay = prefersReducedMotion() ? 0 : 300;
    setTopVisible(false);
    setSubVisible(false);
    window.setTimeout(() => {
      setTop(null);
      setSub(null);
    }, delay);
  }

  function openTop(id: TopId) {
    if (top === id) {
      closeDesktop();
      return;
    }
    setTop(id);
    setSub(null);
    setSubVisible(false);
    if (prefersReducedMotion()) {
      setTopVisible(true);
      return;
    }
    setTopVisible(false);
    requestAnimationFrame(() => setTopVisible(true));
  }

  function openSub(item: MenuNode) {
    setSub(item);
    if (prefersReducedMotion()) {
      setSubVisible(true);
      return;
    }
    setSubVisible(false);
    requestAnimationFrame(() => setSubVisible(true));
  }

  function closeMobile() {
    const delay = prefersReducedMotion() ? 0 : 400;
    setMobileVisible(false);
    window.setTimeout(() => {
      setMobile(false);
      setMobileStack([]);
    }, delay);
    menuButtonRef.current?.focus();
  }

  function openMobile() {
    setMobile(true);
    setMobileStack([]);
    if (prefersReducedMotion()) {
      setMobileVisible(true);
      return;
    }
    setMobileVisible(false);
    requestAnimationFrame(() => setMobileVisible(true));
  }

  useEffect(() => {
    if (!top && !mobile) return;
    function onPointer(event: MouseEvent) {
      const target = event.target as Node;
      if (headerRef.current?.contains(target)) return;
      if (drawerRef.current?.contains(target)) return;
      if (mobile) closeMobile();
      if (top) closeDesktop();
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        if (mobile) {
          event.preventDefault();
          closeMobile();
        } else if (sub) {
          setSubVisible(false);
          window.setTimeout(() => setSub(null), prefersReducedMotion() ? 0 : 300);
        } else if (top) {
          closeDesktop();
        }
        return;
      }
      if (!mobile || event.key !== "Tab") return;
      const drawer = drawerRef.current;
      if (!drawer) return;
      const focusable = [
        ...drawer.querySelectorAll<HTMLElement>("a[href], button:not([disabled]), input"),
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
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [top, sub, mobile]);

  useEffect(() => {
    if (!mobileVisible) return;
    document.body.classList.add("drawer-open");
    searchRef.current?.focus();
    return () => document.body.classList.remove("drawer-open");
  }, [mobileVisible]);

  const activeMenu = top === "etc" ? etcMenu : shopMenu;
  const mobileCurrent = mobileStack[mobileStack.length - 1];
  const mobileItems = mobileCurrent?.children ?? [
    shopMenu,
    etcMenu,
    { label: "Account", href: "/account" },
  ];
  const headerClass = [
    "site-header",
    overlay ? "site-header-overlay" : "",
    sticky && !overlay ? "site-header-sticky" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      <header className={headerClass} ref={headerRef}>
        <button
          ref={menuButtonRef}
          type="button"
          className={mobile && mobileVisible ? "burger is-open" : "burger"}
          aria-expanded={mobile}
          aria-controls={drawerId}
          onClick={() => (mobile ? closeMobile() : openMobile())}
        >
          <span />
          <span />
          <span />
          <span className="sr-only">{mobile ? "Close menu" : "Open menu"}</span>
        </button>
        <nav className="site-nav" aria-label="Primary">
          <button
            type="button"
            className={top && top !== "shop" ? "nav-link is-dimmed" : "nav-link"}
            aria-expanded={top === "shop"}
            aria-controls={shopPanelId}
            onClick={() => openTop("shop")}
          >
            Shop
          </button>
          <button
            type="button"
            className={top && top !== "etc" ? "nav-link is-dimmed" : "nav-link"}
            aria-expanded={top === "etc"}
            aria-controls={etcPanelId}
            onClick={() => openTop("etc")}
          >
            Etc.
          </button>
          <Link href="/account" className={top ? "nav-link is-dimmed" : "nav-link"}>
            Account
          </Link>
        </nav>
        <Link href="/shop" className="wordmark">
          <Image
            src="/brand/logo-script-black-1200.png"
            alt="Virginia Boy"
            width={1200}
            height={1017}
            priority
            className="wordmark-logo"
          />
        </Link>
        <Link href="/cart" className="site-bag">
          <BagIcon />
          {cart}
        </Link>
        {top ? (
          <div
            id={top === "shop" ? shopPanelId : etcPanelId}
            className={topVisible ? "submenu is-shown" : "submenu"}
          >
            <MenuList
              items={activeMenu.children ?? []}
              onOpen={openSub}
              onNavigate={closeDesktop}
            />
          </div>
        ) : null}
        {top && sub ? (
          <div className={subVisible ? "submenu submenu-second is-shown" : "submenu submenu-second"}>
            <button type="button" className="submenu-back" onClick={() => setSub(null)}>
              <Chevron />
              <span>{sub.label}</span>
            </button>
            <MenuList
              items={sub.children ?? []}
              onOpen={openSub}
              onNavigate={closeDesktop}
            />
          </div>
        ) : null}
      </header>
      {mobile ? (
        <div
          id={drawerId}
          ref={drawerRef}
          className={mobileVisible ? "mobile-drawer is-open" : "mobile-drawer"}
          role="dialog"
          aria-modal="true"
          aria-label={mobileCurrent ? mobileCurrent.label : "Menu"}
        >
          <form className="menu-search" action="/search" method="get">
            <label className="sr-only" htmlFor="menu-search">
              Search virginiaboy.com
            </label>
            <input
              ref={searchRef}
              id="menu-search"
              name="q"
              type="search"
              placeholder="Search virginiaboy.com"
            />
          </form>
          <div key={mobileCurrent?.label ?? "root"} className="mobile-level">
            {mobileCurrent ? (
              <button
                type="button"
                className="mobile-back"
                onClick={() => setMobileStack((stack) => stack.slice(0, -1))}
              >
                <Chevron />
                <span>{mobileCurrent.label}</span>
              </button>
            ) : null}
            <ul className="mobile-list">
              {mobileItems.map((item) => (
                <li key={item.label}>
                  {item.children ? (
                    <button
                      type="button"
                      className="mobile-row"
                      onClick={() => setMobileStack((stack) => [...stack, item])}
                    >
                      <span>{item.label}</span>
                      <Chevron />
                    </button>
                  ) : item.href?.startsWith("http") ? (
                    <a className="mobile-row" href={item.href} rel="noopener noreferrer">
                      <span>{item.label}</span>
                    </a>
                  ) : (
                    <Link className="mobile-row" href={item.href ?? "/shop"} onClick={closeMobile}>
                      <span>{item.label}</span>
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}
    </>
  );
}
