export interface MissingText {
  missing: string;
}

/** Un text gata scris sau unul care mai trebuie primit de la florărie. */
export type ClientContent = string | MissingText;

/** Marchează un text lipsă. Pe site apare „De completat: …”, prin ClientText. */
export const todo = (missing: string): MissingText => ({ missing });
