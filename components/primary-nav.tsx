"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

type NavLink = { href: string; label: string };

function NavItems({
  links,
  pathname,
  onNavigate,
}: {
  links: readonly NavLink[];
  pathname: string;
  onNavigate?: () => void;
}) {
  return (
    <ul className="flex flex-col gap-1 md:flex-row md:items-center md:gap-5">
      {links.map((link) => {
        const current =
          pathname === link.href ||
          (link.href !== "/collections/all" && pathname.startsWith(link.href));
        return (
          <li key={link.href}>
            <Link
              href={link.href}
              aria-current={current ? "page" : undefined}
              onClick={onNavigate}
              className="inline-flex min-h-11 items-center text-sm hover:underline aria-[current=page]:underline"
            >
              {link.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function PrimaryNav({ links }: { links: readonly NavLink[] }) {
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

  return (
    <>
      <nav className="hidden md:block" aria-label="Primary">
        <NavItems links={links} pathname={pathname} />
      </nav>
      <div className="md:hidden">
        <button
          ref={buttonRef}
          type="button"
          className="inline-flex h-11 items-center text-sm"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpenPath(open ? null : pathname)}
        >
          {open ? "Close" : "Menu"}
        </button>
        {open ? (
          <nav
            id="mobile-navigation"
            aria-label="Mobile"
            className="absolute inset-x-0 top-16 border-b border-border bg-background px-gutter py-4"
          >
            <NavItems
              links={links}
              pathname={pathname}
              onNavigate={() => setOpenPath(null)}
            />
            <Link href="/account" className="inline-flex min-h-11 items-center text-sm">
              Account
            </Link>
          </nav>
        ) : null}
      </div>
    </>
  );
}
