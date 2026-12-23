import { z } from "zod";
import { parsePrice, parseStock, STOCK_ERROR } from "@/lib/stock/rules";

/** Transformă textul din câmp cu o funcție pură; null înseamnă greșit. */
function parsedText<T>(parse: (text: string) => T | null, message: string) {
  return z.string().transform((text, context) => {
    const value = parse(text);
    if (value === null) {
      context.addIssue({ code: "custom", message });
      return z.NEVER;
    }
    return value;
  });
}

export const addItemSchema = z.object({
  name: z
    .string()
    .trim()
    .regex(/\p{L}{2}/u, "Scrie numele, de exemplu „Bujor roz”.")
    .max(40, "Numele poate avea maximum 40 de caractere."),
  kind: z.enum(["floare", "verdeata"]),
  priceInBani: parsedText(parsePrice, "Scrie prețul în lei, de exemplu 12 sau 12,50."),
  size: z.enum(["mic", "mediu", "mare"]),
  stock: parsedText(parseStock, STOCK_ERROR),
  image: z.string().min(1, "Alege o poză."),
});

export type AddItemFields = z.input<typeof addItemSchema>;
export type AddItemValues = z.output<typeof addItemSchema>;
