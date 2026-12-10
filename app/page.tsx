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
        src="/images/hero-original.png"
        alt="Virginia Boy trucker cap, from behind"
        width={1290}
        height={1319}
        priority
        className="splash-photo"
        sizes="(max-width: 760px) 100vw, 70vh"
      />
      <SplashEnter />
    </main>
  );
}
