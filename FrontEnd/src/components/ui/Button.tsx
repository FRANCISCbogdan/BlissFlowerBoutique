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
  primary:
    "bg-action text-on-action not-disabled:hover:bg-action-hover disabled:bg-action-disabled disabled:text-on-action-disabled",
  strong:
    "bg-action-strong text-on-action-strong not-disabled:hover:bg-action-strong-hover disabled:bg-action-disabled disabled:text-on-action-disabled",
  soft: "bg-action-soft text-on-action-soft not-disabled:hover:bg-action-soft-hover disabled:opacity-50",
};

const shapes = {
  pill: "min-h-12 px-6",
  large: "min-h-13 px-7",
  // touch-manipulation: apăsările rapide nu măresc pagina.
  round: "size-12 touch-manipulation",
};

interface StyleProps {
  /** „strong” este pentru comandă, pe prima pagină; „soft”, pentru acțiuni secundare. */
  tone?: keyof typeof tones;
  /** „large” este pentru butonul din hero; „round”, pentru butoanele cu o singură iconiță, care au nevoie de aria-label. */
  shape?: keyof typeof shapes;
}

/** Butonul principal al site-ului. Conturul de focus vine din globals.css. */
export function Button({
  type = "button",
  tone = "primary",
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
  tone = "primary",
  shape = "pill",
  className = "",
  ...props
}: ComponentProps<typeof Link> & StyleProps) {
  return <Link className={`${styles} ${tones[tone]} ${shapes[shape]} ${className}`} {...props} />;
}
