import Image from "next/image";
import Link from "next/link";
import { ShopNav } from "./ShopNav";

/** Antetul magazinului. Pe telefon rămâne doar logo-ul; linkurile sunt în bara de jos. */
export function ShopHeader() {
  return (
    <header className="px-gutter flex items-center justify-between py-2">
      <Link href="/" className="rounded-full">
        <Image
          src="/img/bliss-logo-mov.svg"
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
          linkClassName="hover:bg-pal aria-[current=page]:bg-pal aria-[current=page]:text-mov duration-fast flex min-h-12 items-center gap-2 rounded-full px-4 font-semibold transition"
        />
      </nav>
    </header>
  );
}
