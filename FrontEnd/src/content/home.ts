/*
 * Textele primei pagini care depind de florărie. Doar aici se schimbă.
 *
 * Un text care lipsește se scrie todo("ce trebuie completat") și apare pe site marcat
 * „De completat”. Când îl ai, înlocuiești todo(...) cu textul, iar marcajul dispare:
 *   address: "Strada ..., numărul ..., orașul ..."
 */

export interface MissingText {
  missing: string;
}

/** Un text gata scris sau unul care mai trebuie primit de la florărie. */
export type ClientContent = string | MissingText;

const todo = (missing: string): MissingText => ({ missing });

interface HomeContent {
  about: {
    intro: string;
    story: ClientContent;
    photo: { src: string; alt: string; width: number; height: number };
    /** Text sub poză. Se șterge când avem o poză cu florăria. */
    photoNote?: ClientContent;
  };
  contact: {
    address: ClientContent;
    schedule: ClientContent;
    phone: ClientContent;
  };
}

export const homeContent: HomeContent = {
  about: {
    intro: "Bliss Flower Boutique este cunoscută ca „florăria mov”.",
    story: todo("povestea florăriei, în două-trei fraze"),
    photo: {
      src: "/img/corai-original.webp",
      alt: "Buchet de trandafiri corai, fotografiat în florărie",
      width: 738,
      height: 760,
    },
    photoNote: todo("o poză cu florăria"),
  },
  contact: {
    address: todo("adresa florăriei"),
    schedule: todo("programul pe zile"),
    phone: todo("numărul de telefon"),
  },
};
