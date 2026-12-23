import Image from "next/image";
import Link from "next/link";
import { ShopNav } from "./ShopNav";
import type { ShopTone } from "./tone";

interface ShopHeaderProps {
  tone: ShopTone;
}

const logos: Record<ShopTone, string> = {
  light: "/img/bliss-logo-mov.svg",
  sober: "/img/bliss-logo-alb.svg",
};

/** Antetul magazinului. Pe telefon rămâne doar logo-ul; linkurile sunt în bara de jos. */
export function ShopHeader({ tone }: ShopHeaderProps) {
  return (
    <header className="px-gutter max-w-shop mx-auto flex w-full items-center justify-between py-2">
      <Link href="/" className="rounded-full">
        <Image
          src={logos[tone]}
          alt="Bliss Flower Boutique, pagina principală"
          width={345}
          height={330}
          loading="eager"
          className="h-12 w-auto md:h-16"
        />
      </Link>
      <nav aria-label="Meniu principal" className="max-md:hidden">
        <ShopNav
          listClassName="flex gap-2"
          linkClassName="hover:bg-hover aria-[current=page]:bg-hover aria-[current=page]:text-accent duration-fast flex min-h-12 items-center gap-2 rounded-full px-4 font-semibold transition"
        />
      </nav>
    </header>
  );
}
