import Link from "next/link";
import type { ComponentProps } from "react";

// not-disabled în loc de enabled: un link nu este niciodată „enabled” pentru CSS.
const styles = [
  "inline-flex min-h-12 cursor-pointer items-center justify-center rounded-full px-6",
  "bg-mov text-alb font-semibold",
  "duration-fast ease-out-soft transition",
  "not-disabled:hover:bg-noapte not-disabled:active:scale-96",
  "disabled:bg-liliac disabled:text-ink disabled:cursor-not-allowed",
].join(" ");

/** Butonul principal al site-ului. Conturul de focus vine din globals.css. */
export function Button({ type = "button", className = "", ...props }: ComponentProps<"button">) {
  return <button type={type} className={`${styles} ${className}`} {...props} />;
}

/** Arată ca butonul, dar duce la altă pagină. */
export function ButtonLink({ className = "", ...props }: ComponentProps<typeof Link>) {
  return <Link className={`${styles} ${className}`} {...props} />;
}
