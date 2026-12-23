import { Button } from "@/components/ui/Button";

// Pagină temporară, doar pentru verificarea fundației vizuale. O înlocuiește hero-ul.

// Clasele sunt scrise întreg: Tailwind nu le găsește dacă sunt compuse din bucăți.
const colors = [
  { name: "Noapte", token: "noapte", swatch: "bg-noapte" },
  { name: "Mov", token: "mov", swatch: "bg-mov" },
  { name: "Liliac", token: "liliac", swatch: "bg-liliac" },
  { name: "Pal", token: "pal", swatch: "bg-pal" },
  { name: "Polen", token: "polen", swatch: "bg-polen" },
  { name: "Ink", token: "ink", swatch: "bg-ink" },
];

export default function Home() {
  return (
    <main className="px-gutter py-section gap-section mx-auto grid max-w-7xl">
      <header className="grid gap-4">
        <h1>Florăria mov, acum și online</h1>
        <p className="max-w-prose">
          Pagină de verificare pentru culori, fonturi și buton. Nu face parte din site.
        </p>
      </header>

      <section className="grid gap-6">
        <h2>Culori</h2>
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {colors.map(({ name, token, swatch }) => (
            <li key={token}>
              <div className={`h-24 rounded-lg ${swatch}`} />
              <p className="mt-2 font-semibold">{name}</p>
              <p className="text-sm">bg-{token}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="grid gap-6">
        <h2>Înțelegere și răbdare în țară</h2>
        <p className="max-w-prose">
          Textul obișnuit este scris cu Figtree. Literele „ă â î ș ț” și „Ă Â Î Ș Ț” trebuie să aibă
          aceeași grosime și aceeași formă ca restul cuvântului: știință, câțiva, înfășurați,
          mâine-dimineață.
        </p>
        <p className="font-display text-title">ă â î ș ț Ă Â Î Ș Ț</p>
        <p className="font-semibold">Text semibold: ă â î ș ț Ă Â Î Ș Ț</p>
      </section>

      <section className="grid gap-6">
        <h2>Buton</h2>
        <div className="flex flex-wrap gap-4">
          <Button>Vezi buchetele</Button>
          <Button disabled>Indisponibil</Button>
        </div>
        <ul className="grid max-w-prose gap-2">
          <li>Hover: treci cu mouse-ul peste primul buton și se închide la culoare.</li>
          <li>Focus: apasă Tab și apare un contur mov.</li>
          <li>Apăsat: ține apăsat și butonul se micșorează puțin.</li>
          <li>Dezactivat: al doilea buton nu reacționează.</li>
        </ul>
      </section>
    </main>
  );
}
