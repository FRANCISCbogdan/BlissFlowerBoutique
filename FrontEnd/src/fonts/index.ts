import localFont from "next/font/local";

/*
 * Fiecare font are două fișiere, iar româna are nevoie de amândouă:
 *   latin     -> a-z, â, î
 *   latin-ext -> ă, ș, ț
 *
 * Next adaugă după fiecare font o rezervă (Arial sau Times), care conține și ea ă, ș, ț.
 * De aceea în globals.css latin-ext stă înaintea lui latin și nu are rezervă
 * (adjustFontFallback: false). Altfel, ă, ș, ț ar fi luate din rezervă.
 *
 * Valorile se repetă pentru că next/font le citește la build și nu acceptă variabile.
 */

const bodoniLatinExt = localFont({
  src: "./bodoni-latin-ext.woff2",
  weight: "400 900",
  variable: "--font-bodoni-latin-ext",
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0100-02BA, U+1E00-1E9F, U+20A0-20C0" }],
});

const bodoniLatin = localFont({
  src: "./bodoni-latin.woff2",
  weight: "400 900",
  variable: "--font-bodoni-latin",
  adjustFontFallback: "Times New Roman",
  declarations: [{ prop: "unicode-range", value: "U+0000-00FF, U+2000-206F, U+20AC, U+2190-2199" }],
});

const figtreeLatinExt = localFont({
  src: "./figtree-latin-ext.woff2",
  weight: "300 900",
  variable: "--font-figtree-latin-ext",
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0100-02BA, U+1E00-1E9F, U+20A0-20C0" }],
});

const figtreeLatin = localFont({
  src: "./figtree-latin.woff2",
  weight: "300 900",
  variable: "--font-figtree-latin",
  adjustFontFallback: "Arial",
  declarations: [{ prop: "unicode-range", value: "U+0000-00FF, U+2000-206F, U+20AC, U+2190-2199" }],
});

export const fontVariables = [bodoniLatinExt, bodoniLatin, figtreeLatinExt, figtreeLatin]
  .map((font) => font.variable)
  .join(" ");
