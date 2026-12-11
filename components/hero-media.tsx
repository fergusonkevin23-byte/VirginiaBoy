import { ProductImage } from "@/components/product-image";
import { heroMedia } from "@/lib/site";

export function HeroMedia() {
  if (heroMedia.kind === "video") {
    return (
      <video
        className="h-full w-full object-cover"
        controls
        playsInline
        poster={heroMedia.poster}
        aria-label={heroMedia.alt}
      >
        <source src={heroMedia.src} />
      </video>
    );
  }

  return (
    <ProductImage
      image={{
        url: heroMedia.src,
        altText: heroMedia.alt,
        width: 1600,
        height: 1000,
      }}
      sizes="100vw"
      priority
    />
  );
}
