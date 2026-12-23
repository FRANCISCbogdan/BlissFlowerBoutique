import type { Product } from "@/lib/types/product";

/*
 * DATE DE EXEMPLU. Numele, prețurile și descrierile nu vin de la florărie.
 * Fișierul se folosește doar din src/lib/api/index.ts și dispare când avem REST.
 */
export const sampleProducts: Product[] = [
  {
    slug: "crini-si-trandafiri",
    category: "flori",
    name: "Crini și trandafiri",
    description:
      "Crini roz, trandafiri și crizanteme verzi, cu ramuri de pin, în hârtie aurie și verde.",
    priceInBani: 28000,
    photo: {
      src: "/img/crini2.webp",
      alt: "Buchet cu crini roz, trandafiri și crizanteme verzi",
      isCutout: true,
    },
    isSample: true,
  },
  {
    slug: "trandafiri-corai",
    category: "flori",
    name: "Trandafiri corai",
    description: "Buchet de trandafiri în nuanțe de corai.",
    priceInBani: 24000,
    photo: { src: "/img/corai.webp", alt: "Buchet de trandafiri corai", isCutout: true },
    isSample: true,
  },
  {
    slug: "floarea-soarelui",
    category: "flori",
    name: "Floarea-soarelui",
    description: "Buchet cu floarea-soarelui.",
    priceInBani: 19000,
    photo: { src: "/img/soare.webp", alt: "Buchet cu floarea-soarelui", isCutout: true },
    isSample: true,
  },
  {
    slug: "trandafiri-albi",
    category: "flori",
    name: "Trandafiri albi",
    description: "Buchet de trandafiri albi.",
    priceInBani: 26000,
    photo: { src: "/img/trandafiri.webp", alt: "Buchet de trandafiri albi", isCutout: false },
    isSample: true,
  },
];
