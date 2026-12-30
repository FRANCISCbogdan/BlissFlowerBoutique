import { Banknote, Flower2, Truck } from "lucide-react";
import { HomeSection } from "./HomeSection";

const steps = [
  {
    Icon: Flower2,
    title: "Alegi buchetul",
    text: "Te uiți prin buchete și îl alegi pe cel care îți place.",
  },
  {
    Icon: Truck,
    title: "Alegi livrare sau ridicare",
    text: "Îl primești la domiciliu sau îl ridici din florărie.",
  },
  {
    Icon: Banknote,
    title: "Plătești la primire",
    text: "Nu plătești nimic online.",
  },
];

export function HowToOrder() {
  return (
    <HomeSection id="cum-comanzi" title="Cum comanzi" className="md:scroll-mt-20">
      <ol className="grid gap-8 md:grid-cols-3 md:gap-12">
        {steps.map(({ Icon, title, text }, index) => (
          <li key={title} className="flex gap-4 md:flex-col">
            <Icon aria-hidden="true" className="text-accent size-10 shrink-0" strokeWidth={1.25} />
            <div className="grid gap-1">
              <h3 className="font-semibold">
                {index + 1}. {title}
              </h3>
              <p>{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </HomeSection>
  );
}
