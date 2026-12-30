@AGENTS.md

# Bliss Flower Boutique: site de prezentare + comenzi

Florărie cunoscută ca „florăria mov". Site în română, mobile first, ton premium.
Principiile de design sunt în `docs/PRINCIPII_UI.md`. Citește-le înainte de orice lucru vizual.
Prototipul hero-ului este `docs/prototip/hero-a/index.html`; pentru vază, „Despre noi”, „Buchetul tău” și Coroane, `docs/prototip/vaza/` (cu `CITESTE.md`); pentru restul site-ului, `docs/prototip/index.html`. Preia ideile și valorile, nu copia fișierul întreg.

## Ce face site-ul

- Prezentare animată la `/`, catalog și comandă pe rute separate.
- Clientul comandă fără plată online. Alege livrare la domiciliu sau ridicare personală.
- Backend-ul va fi Spring Boot, în folderul `../BackEnd`, în același repo Git. Nu modifica nimic acolo. În FrontEnd nu există logică de business sau acces la baza de date.
- Datele vin acum din fișiere locale, printr-un singur modul (`src/lib/api`), ca să-l putem lega ulterior la REST.

## Stack

Next.js (App Router), TypeScript strict, Tailwind 4, GSAP + ScrollTrigger, Three.js, React Hook Form + Zod, iconițe Lucide (`lucide-react`).

## Reguli de cod

- Server Components implicit. `"use client"` doar pe componenta mică ce are nevoie de el.
- Fără `any`, fără `@ts-ignore`. Nume de cod în engleză, texte afișate în română cu diacritice.
- O componentă are o singură responsabilitate. Peste ~150 de linii, propune o împărțire.
- Culorile, spațierile, razele și duratele vin din tokens (`globals.css`), niciodată scrise direct în componentă.
- Paleta are doar trei culori de bază: mov `#6B3A96`, alb cald `#FBF9F6` (fundal) și verde `#2F4A2B`. Ajutătoare: ink `#24102F` (text și fundal închis) și card `#F0EAF5` (carduri deschise). Nu se adaugă alte nuanțe.
- Verdele este doar pentru accente mici, ca mesajele de reușită (`text-success`). Nu este niciodată fundal. La Coroane nu apare deloc.
- Componentele folosesc doar culori după rol (`bg-surface`, `text-content`, `bg-action`), niciodată culori din paletă (`bg-mov`, `text-ink`) sau hex. Excepții: decorul din hero, ilustrațiile SVG și desenul pe canvas, care își ține culorile în `settings.ts`. Dacă lipsește un rol, se adaugă în `globals.css`, cu valoare și pentru `[data-tone="sober"]`, dacă diferă.
- Tokenii `hero-*` se folosesc doar în hero și în tranziția lui.
- Un element cu fundal închis primește `data-on-dark`, ca marcajele „De completat” și conturul de focus să se vadă.
- Three.js se încarcă dinamic, doar pe pagina care îl folosește. GSAP se curăță cu `useGSAP`.
- Orice animație respectă `prefers-reduced-motion` și merge pe telefon, fără hover.
- Pozele trec prin `next/image`, cu text alternativ în română.
- Nu adăuga dependențe fără să întrebi.
- Nu inventa prețuri, recenzii sau informații despre florărie. Datele de exemplu se marchează ca atare.
- Aranjamentele funerare stau separat, cu ton sobru și fără animații jucăușe.

## Cum lucrăm

- Eu învăț frontend. Pași mici, câte o componentă pe rând.
- Înainte de cod: spune planul în câteva rânduri și ce fișiere atingi.
- După cod: explică ce face fiecare fișier, de ce așa și ce alternativă ai respins.
- Regulile (stoc, preț, limite) sunt funcții pure, cu teste lângă ele (`*.test.ts`), rulate cu `npm test`. Fișierele testate importă cu extensia `.ts` și fără `@/` la valori.
- La final rulează `npm run check` (typecheck, lint, teste) și repară ce pică.
- Nu face commit fără să-ți cer.

## Decizii luate (nu mai întreba)

- Card de produs: un singur stil, overlay (etichetă peste poză), peste tot.
- Hero principal: varianta A, logo metalic într-un câmp de cale albe, cu tranziție push back spre restul paginii. Aprobat în `docs/prototip/hero-a`. Reglajul stă în `src/components/hero/scene/settings.ts`.
- Vaza cu flori: un singur motor, Canvas 2D, în `src/components/vase`, folosit și pe Acasă, și în constructor. Motorul nu conține nume de flori: poza, mărimea și tăietura vin din catalog (`vaseImages`), cu valori implicite după `size`.
- Iconițe: doar Lucide, din `lucide-react`.
- Git: Claude nu apare niciodată ca autor sau coautor la commit, push sau PR.
