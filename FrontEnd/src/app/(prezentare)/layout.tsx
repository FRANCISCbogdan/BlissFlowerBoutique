/** Paginile de prezentare: fără antet și fără bară jos, ca să rămână loc pentru hero. */
export default function PresentationLayout({ children }: LayoutProps<"/">) {
  return <main>{children}</main>;
}
