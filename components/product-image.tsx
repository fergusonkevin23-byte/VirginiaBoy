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
      fill
      sizes={sizes}
      priority={priority}
      className={`object-cover ${className}`}
    />
  );
}
