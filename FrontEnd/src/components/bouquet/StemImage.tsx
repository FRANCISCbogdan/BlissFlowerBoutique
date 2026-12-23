import Image from "next/image";

interface StemImageProps {
  src: string;
  className: string;
  isEager?: boolean;
}

/**
 * Poza unui fir. Aceleași dimensiuni cerute peste tot, ca browserul să descarce
 * o singură dată poza din rând și pe cea din buchet. Numele este scris alături, deci alt e gol.
 */
export function StemImage({ src, className, isEager = false }: StemImageProps) {
  return (
    <Image
      src={src}
      alt=""
      width={160}
      height={160}
      loading={isEager ? "eager" : "lazy"}
      className={`object-contain ${className}`}
    />
  );
}
