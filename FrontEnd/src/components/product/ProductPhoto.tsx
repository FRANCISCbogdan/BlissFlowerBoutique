import Image from "next/image";
import type { ProductPhoto as Photo } from "@/lib/types/product";

interface ProductPhotoProps {
  photo: Photo;
  sizes: string;
  /** Pentru poza mare, vizibilă imediat. */
  isMain?: boolean;
  className?: string;
}

/** Poza umple părintele, care trebuie să fie relative și să aibă dimensiuni. */
export function ProductPhoto({ photo, sizes, isMain = false, className = "" }: ProductPhotoProps) {
  return (
    <Image
      src={photo.src}
      alt={photo.alt}
      fill
      sizes={sizes}
      loading={isMain ? "eager" : "lazy"}
      fetchPriority={isMain ? "high" : "auto"}
      className={photo.isCutout ? `object-contain ${className}` : "object-cover"}
    />
  );
}
