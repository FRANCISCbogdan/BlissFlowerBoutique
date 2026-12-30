import Image from "next/image";

interface StemImageProps {
  src: string;
  className: string;
}

/** Poza mică a unui fir, pe card și în /admin/stoc. Numele este scris alături, deci alt e gol. */
export function StemImage({ src, className }: StemImageProps) {
  return (
    <Image src={src} alt="" width={160} height={160} className={`object-contain ${className}`} />
  );
}
