import Image from "next/image";
import type { ProductPhoto as Photo } from "@/lib/types/product";

interface ProductPhotoProps {
  photo: Photo;
  sizes: string;
  /** Pentru poza mare a paginii: se încarcă imediat și înaintea celorlalte. */
  isMain?: boolean;
  /** Se încarcă imediat, dar fără prioritate. Pentru pozele vizibile fără scroll. */
  isEager?: boolean;
  className?: string;
}

/** Poza umple părintele, care trebuie să fie relative și să aibă dimensiuni. */
export function ProductPhoto({
  photo,
  sizes,
  isMain = false,
  isEager = isMain,
  className = "",
}: ProductPhotoProps) {
  return (
    <Image
      src={photo.src}
      alt={photo.alt}
      fill
      sizes={sizes}
      loading={isEager ? "eager" : "lazy"}
      fetchPriority={isMain ? "high" : "auto"}
      className={photo.isCutout ? `object-contain ${className}` : "object-cover"}
    />
  );
}
