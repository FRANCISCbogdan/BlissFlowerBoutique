import { HomeFooter } from "@/components/home/HomeFooter";

/** Paginile de prezentare: antetul apare abia după hero, deci îl pune pagina, nu cadrul. */
export default function PresentationLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <main>{children}</main>
      <HomeFooter />
    </>
  );
}
