import type { ComponentProps } from "react";

const styles = [
  "inline-flex min-h-12 cursor-pointer items-center justify-center rounded-full px-6",
  "bg-mov text-alb font-semibold",
  "duration-fast ease-out-soft transition",
  "enabled:hover:bg-noapte enabled:active:scale-96",
  "disabled:bg-liliac disabled:text-ink disabled:cursor-not-allowed",
].join(" ");

/** Butonul principal al site-ului. Conturul de focus vine din globals.css. */
export function Button({ type = "button", className = "", ...props }: ComponentProps<"button">) {
  return <button type={type} className={`${styles} ${className}`} {...props} />;
}
