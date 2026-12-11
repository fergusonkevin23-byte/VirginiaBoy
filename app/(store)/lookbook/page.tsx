import type { Metadata } from "next";
import Image from "next/image";
import { FadeIn } from "@/components/fade-in";
import { getProducts } from "@/lib/commerce/catalog";

export const metadata: Metadata = {
  title: "Lookbook",
  description: "VirginiaBoy lookbook. Placeholder photographs until the shoot is final.",
  alternates: { canonical: "/lookbook" },
};

export default async function LookbookPage() {
  const products = await getProducts();
  const frames = [
    {
      src: "/images/hero-original.png",
      alt: "Virginia Boy trucker cap, from behind",
      width: 1290,
      height: 1319,
    },
    ...products.flatMap((product) =>
      product.images.map((image) => ({
        src: image.url,
        alt: image.altText,
        width: image.width,
        height: image.height,
      })),
    ),
  ];

  return (
    <main id="main" tabIndex={-1}>
      <h1 className="sr-only">Lookbook</h1>
      <ul className="lookbook-grid">
        {frames.map((frame) => (
          <li key={frame.src}>
            <FadeIn>
              <div className="lookbook-cell">
                <Image
                  src={frame.src}
                  alt={frame.alt}
                  width={frame.width}
                  height={frame.height}
                  sizes="(min-width: 700px) 33vw, 50vw"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            </FadeIn>
          </li>
        ))}
      </ul>
    </main>
  );
}
