import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: { absolute: "VirginiaBoy" },
  description: "VirginiaBoy. A black and white photograph.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <main id="main" tabIndex={-1} className="splash">
      <h1 className="sr-only">VirginiaBoy</h1>
      <nav className="splash-links" aria-label="Primary">
        <Link href="/shop">Shop</Link>
        <Link href="/about">About</Link>
      </nav>
      <div className="splash-stage">
        <div className="splash-frame">
          <Image
            src="/images/hero-original.png"
            alt="Virginia Boy trucker cap, from behind"
            width={1290}
            height={1319}
            priority
            className="splash-hero"
            sizes="(max-width: 600px) 86vw, 70vh"
          />
          <Link href="/shop" className="splash-enter">
            Enter
          </Link>
        </div>
      </div>
    </main>
  );
}
