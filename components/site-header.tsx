import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "@/components/container";
import { PrimaryNav } from "@/components/primary-nav";
import { primaryNav } from "@/lib/site";

export function SiteHeader({ cart }: { cart: ReactNode }) {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <Container className="flex h-16 items-center justify-between gap-3">
        <Link href="/" className="font-serif text-xl leading-none">
          VirginiaBoy
        </Link>
        <PrimaryNav links={primaryNav} />
        <div className="flex items-center gap-4">
          <Link href="/account" className="hidden min-h-11 items-center text-sm md:inline-flex">
            Account
          </Link>
          <Link href="/cart" className="inline-flex min-h-11 items-center text-sm">
            {cart}
          </Link>
        </div>
      </Container>
    </header>
  );
}
