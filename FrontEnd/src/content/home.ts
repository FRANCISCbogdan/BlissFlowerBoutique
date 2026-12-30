import { todo, type ClientContent, type MissingText } from "./clientContent";

/*
 * Textele primei pagini care depind de florărie. Doar aici se schimbă.
 *
 * Un text care lipsește se scrie todo("ce trebuie completat") și apare pe site marcat
 * „De completat”. Când îl ai, înlocuiești todo(...) cu textul, iar marcajul dispare:
 *   address: "Strada ..., numărul ..., orașul ..."
 */

interface HomeContent {
  about: {
    intro: string;
    story: ClientContent;
    /** Poza proprietarei. Pusă în public/img, se scrie: { src: "/img/...", alt: "..." }. */
    photo: { src: string; alt: string } | MissingText;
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
    photo: todo("o poză cu proprietara, la lucru"),
  },
  contact: {
    address: todo("adresa florăriei"),
    schedule: todo("programul pe zile"),
    phone: todo("numărul de telefon"),
  },
};
