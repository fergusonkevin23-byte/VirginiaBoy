import Image from "next/image";
import type { CommerceImage } from "@/lib/commerce/types";

export function ProductImage({
  image,
  sizes,
  priority = false,
  className = "",
}: {
  image: CommerceImage;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <Image
      src={image.url}
      alt={image.altText}
      width={image.width}
      height={image.height}
      sizes={sizes}
      priority={priority}
      unoptimized={image.url.startsWith("/products/")}
      className={className}
    />
  );
}
