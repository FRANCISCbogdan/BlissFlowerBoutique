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
  // Coroane. Prețul este același peste tot, tocmai ca să se vadă că nu e unul real.
  {
    slug: "coroana-grena-si-alb",
    category: "coroane",
    name: "Coroană grena și alb",
    description: "Crizanteme grena și albe, pe un contur de frunze verzi late.",
    priceInBani: 30000,
    photo: {
      src: "/img/coroana-grena-alb.webp",
      alt: "Coroană cu crizanteme grena și albe",
      isCutout: true,
    },
    isSample: true,
  },
  {
    slug: "coroana-alb-si-verde",
    category: "coroane",
    name: "Coroană alb și verde",
    description: "Crizanteme albe și verzi, cu ace de pin și frunze late.",
    priceInBani: 30000,
    photo: {
      src: "/img/coroana-alb-verde.webp",
      alt: "Coroană cu crizanteme albe și verzi",
      isCutout: true,
    },
    isSample: true,
  },
  {
    slug: "coroana-galben-si-mov",
    category: "coroane",
    name: "Coroană galben și mov",
    description: "Crizanteme galbene și portocalii, cu minitrandafiri crem și flori mov.",
    priceInBani: 30000,
    photo: {
      src: "/img/coroana-galben-mov.webp",
      alt: "Coroană cu flori galbene, albe și mov",
      isCutout: true,
    },
    isSample: true,
  },
  {
    slug: "coroana-roz-pal-si-alb",
    category: "coroane",
    name: "Coroană roz pal și alb",
    description: "Crizanteme albe și flori roz pal, pe un contur de frunze verzi late.",
    priceInBani: 30000,
    photo: {
      src: "/img/coroana-roz-pal-alb.webp",
      alt: "Coroană cu flori roz pal și crizanteme albe",
      isCutout: true,
    },
    isSample: true,
  },
  {
    slug: "coroana-galben-piersica-si-alb",
    category: "coroane",
    name: "Coroană galben, piersică și alb",
    description: "Crizanteme albe și galbene, cu trandafiri piersică și frunze verzi late.",
    priceInBani: 30000,
    photo: {
      src: "/img/coroana-galben-piersica-alb.webp",
      alt: "Coroană cu flori galbene, piersică și albe",
      isCutout: true,
    },
    isSample: true,
  },
  {
    slug: "coroana-roz-si-alb",
    category: "coroane",
    name: "Coroană roz și alb",
    description: "Crizanteme albe, garoafe și trandafiri în nuanțe de roz, cu frunze verzi.",
    priceInBani: 30000,
    photo: {
      src: "/img/coroana-roz-alb.webp",
      alt: "Coroană cu flori roz și crizanteme albe",
      isCutout: true,
    },
    isSample: true,
  },
  {
    slug: "bicicleta-din-flori",
    category: "coroane",
    name: "Bicicletă din flori",
    description:
      "Aranjament în formă de bicicletă, din crizanteme albe și verzi și gerbera galbene.",
    priceInBani: 30000,
    photo: {
      src: "/img/bicicleta-din-flori.webp",
      alt: "Aranjament în formă de bicicletă, din flori albe, verzi și galbene",
      isCutout: true,
    },
    isSample: true,
  },
];
