import type { ReactNode } from "react";

interface HomeSectionProps {
  id: string;
  title: string;
  /** Culoarea fundalului, de exemplu bg-tint. */
  className?: string;
  children: ReactNode;
}

/** Cadrul comun al secțiunilor: titlu, lățime și aceeași spațiere peste tot. */
export function HomeSection({ id, title, className = "", children }: HomeSectionProps) {
  const titleId = `${id}-titlu`;
  return (
    <section id={id} aria-labelledby={titleId} className={`px-gutter py-section ${className}`}>
      <div className="mx-auto grid max-w-7xl gap-8">
        <h2 id={titleId}>{title}</h2>
        {children}
      </div>
    </section>
  );
}
