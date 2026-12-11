import type { Metadata } from "next";
import Image from "next/image";
import { SplashEnter } from "@/components/splash-enter";

export const metadata: Metadata = {
  title: { absolute: "VirginiaBoy" },
  description:
    "VirginiaBoy clothing by Everydaycounts. Shop the latest pieces.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <main id="main" className="splash" tabIndex={-1}>
      <h1 className="sr-only">Virginia Boy</h1>
      <Image
        src="/images/hero-enhanced-2-moderate-web-2580.jpg"
        alt="Virginia Boy trucker cap, from behind"
        fill
        priority
        quality={90}
        sizes="100vw"
        className="splash-photo"
      />
      <SplashEnter />
    </main>
  );
}
