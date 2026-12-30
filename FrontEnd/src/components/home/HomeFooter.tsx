import Image from "next/image";
import Link from "next/link";
import { navItems } from "@/components/shop/navItems";
import { ContactDetails } from "./ContactDetails";

const homeLinks = [
  { href: "/#buchete", label: "Buchete" },
  { href: "/#despre-noi", label: "Despre noi" },
  { href: "/#cum-comanzi", label: "Cum comanzi" },
  { href: "/#contact", label: "Contact" },
];

function FooterLinks({
  title,
  links,
}: {
  title: string;
  links: { href: string; label: string }[];
}) {
  return (
    <nav aria-label={title}>
      <p className="font-semibold">{title}</p>
      <ul>
        {links.map(({ href, label }) => (
          <li key={href}>
            <Link
              href={href}
              className="focus-visible:outline-highlight inline-flex min-h-12 items-center underline-offset-4 hover:underline"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** Pe telefon, spațiul de jos lasă loc barei cu meniul, ca să nu acopere nimic. */
export function HomeFooter() {
  return (
    <footer
      data-hides-sticky-order
      className="bg-footer text-on-footer px-gutter max-md:pb-tab-bar"
    >
      <div className="py-section mx-auto grid max-w-7xl gap-8 md:grid-cols-4 md:gap-12">
        <Image
          src="/img/bliss-logo-alb.svg"
          alt="Bliss Flower Boutique"
          width={345}
          height={330}
          className="h-32 w-auto"
        />
        <div className="grid grid-cols-2 gap-4 md:col-span-2 md:gap-12">
          <FooterLinks title="Magazin" links={navItems} />
          <FooterLinks title="Prima pagină" links={homeLinks} />
        </div>
        <ContactDetails className="grid content-start gap-4" />
      </div>
    </footer>
  );
}
