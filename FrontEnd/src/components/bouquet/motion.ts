import type { Transition } from "motion/react";

/** Arc fără tremurat. La o schimbare nouă pornește din poziția și viteza de acum. */
export const softSpring: Transition = { type: "spring", stiffness: 170, damping: 24 };
export const leave: Transition = { duration: 0.2, ease: "easeIn" };
/** Pentru prefers-reduced-motion: schimbarea se vede direct. */
export const directly: Transition = { duration: 0 };
