import Link from "next/link";
import { Suspense } from "react";
import { NavLink } from "./NavLink";
import { navItems } from "./navItems";

interface ShopNavProps {
  listClassName: string;
  linkClassName: string;
}

/**
 * Lista de linkuri, folosită și în antet, și în bara de jos.
 * Suspense: la o adresă de produs necunoscută, serverul trimite întâi linkul simplu.
 */
export function ShopNav({ listClassName, linkClassName }: ShopNavProps) {
  return (
    <ul className={listClassName}>
      {navItems.map(({ href, label, Icon }) => {
        const content = (
          <>
            <Icon aria-hidden="true" className="size-6" strokeWidth={1.5} />
            {label}
          </>
        );
        return (
          <li key={href}>
            <Suspense
              fallback={
                <Link href={href} className={linkClassName}>
                  {content}
                </Link>
              }
            >
              <NavLink href={href} className={linkClassName}>
                {content}
              </NavLink>
            </Suspense>
          </li>
        );
      })}
    </ul>
  );
}
