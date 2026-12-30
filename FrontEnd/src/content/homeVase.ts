/*
 * Florile din vaza de pe prima pagină, după slug-ul lor din catalog. Este decor: nu urmează
 * stocul. O floare care se repetă își folosește pozele pe rând, dacă are mai multe.
 */
export const homeVase = {
  /** Cele 10 flori de la început, în ordinea locurilor din vază. */
  flowers: [
    "floarea-soarelui",
    "trandafir-alb",
    "trandafir-roz-pal",
    "trandafir-corai",
    "crizantema-alba",
    "cala-alba",
    "crizantema-visinie",
    "trandafir-corai",
    "crizantema-alba",
    "trandafir-alb",
  ],
  greenery: ["eucalipt", "ruscus", "eucalipt", "ruscus", "eucalipt"],
  /** Florile care intră pe rând în locul celor care pleacă. */
  arrivals: [
    "cala-alba",
    "floarea-soarelui",
    "trandafir-roz-pal",
    "crizantema-visinie",
    "trandafir-alb",
    "santini-verde",
    "trandafir-corai",
    "crizantema-alba",
    "cala-alba",
    "trandafir-corai",
    "crizantema-alba",
  ],
};
