import Link from "next/link";
import type { ComponentProps } from "react";

// not-disabled în loc de enabled: un link nu este niciodată „enabled” pentru CSS.
const styles = [
  "inline-flex cursor-pointer items-center justify-center rounded-full font-semibold",
  "duration-fast ease-out-soft transition",
  "not-disabled:active:scale-96",
  "disabled:cursor-not-allowed",
].join(" ");

const tones = {
  mov: "bg-mov text-alb not-disabled:hover:bg-noapte disabled:bg-liliac disabled:text-ink",
  noapte: "bg-noapte text-alb not-disabled:hover:bg-mov disabled:bg-liliac disabled:text-ink",
  pal: "bg-pal text-ink not-disabled:hover:bg-liliac disabled:opacity-50",
};

const shapes = {
  pill: "min-h-12 px-6",
  // touch-manipulation: apăsările rapide nu măresc pagina.
  round: "size-12 touch-manipulation",
};

interface StyleProps {
  /** Culoarea butonului. „noapte” este pentru comandă, pe prima pagină; „pal”, pentru acțiuni secundare. */
  tone?: keyof typeof tones;
  /** „round” este pentru butoanele cu o singură iconiță; au nevoie de aria-label. */
  shape?: keyof typeof shapes;
}

/** Butonul principal al site-ului. Conturul de focus vine din globals.css. */
export function Button({
  type = "button",
  tone = "mov",
  shape = "pill",
  className = "",
  ...props
}: ComponentProps<"button"> & StyleProps) {
  return (
    <button
      type={type}
      className={`${styles} ${tones[tone]} ${shapes[shape]} ${className}`}
      {...props}
    />
  );
}

/** Arată ca butonul, dar duce la altă pagină. */
export function ButtonLink({
  tone = "mov",
  shape = "pill",
  className = "",
  ...props
}: ComponentProps<typeof Link> & StyleProps) {
  return <Link className={`${styles} ${tones[tone]} ${shapes[shape]} ${className}`} {...props} />;
}
