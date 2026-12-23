# Principii UI/UX pentru site-ul de prezentare + comenzi

Sursa: cele 13 videouri (V1-V13), deduplicate, plus completări (marcate cu [+]).
Prioritate: **P1** = în prototip, **P2** = după feedback-ul clientei, **P3** = doar dacă se potrivește cu brandul.

## 1. Bază vizuală: să nu pară făcut de AI

- P1 Text aliniat la stânga, nu totul centrat (V1)
- P1 Un singur set de iconițe; iconițele de navigare au etichetă (V1, V5)
- P1 Nume, texte și poze reale, fără lorem ipsum (V1)
- P1 Întâi alb-negru, culoarea la final (V1)
- P1 Titluri pe un rând, etichete de 1-2 cuvinte (V1)
- P1 Spațiere egală între secțiuni; mai puține linii despărțitoare (V1)
- P1 Fără gradiente decorative; un singur stil de card; pozele au același crop (V1)
- P1 Numele lungi trec pe rândul următor, nu se suprapun (V1)
- P1 Stare vizibilă la apăsare (V1)
- P1 Bara de status are culoarea ecranului; tastatura nu acoperă câmpul sau butonul (V1)
- P1 Date omenești: "ieri", nu 2026-12-21T19:04 (V1)
- P1 Ierarhie: titlu și preț mari, detalii mici (V13)
- P2 Setările grupate pe categorii; iconiță proprie, nu o literă (V1)
- P1 [+] Design tokens: culori, spațieri (multipli de 4/8), raze și durate definite într-un singur loc
- P1 [+] Maximum 2 fonturi, cu diacritice românești complete (ă â î ș ț)

## 2. Stil de afiș pentru hero (V12)

- P1 Subiectul mare; titlu uriaș, condensat și greu
- P1 Titlul în spatele subiectului, cu o parte din subiect peste litere (PNG/AVIF decupat)
- P2 Text mic sus și jos, ca la un afiș tipărit
- P2 Textură fină de hârtie

## 3. Navigare (V2)

- P1 Bară care se micșorează la scroll sau pastilă plutitoare
- P1 Titlu mare care se strânge în bara de sus
- P2 Buton care crește și devine meniu
- P2 Căutare jos, lângă degetul mare
- P3 Swipe între taburi, iconițe animate, drawer care împinge ecranul, apăsare lungă pentru scurtături, swipe înapoi de oriunde

## 4. Mișcare

- P1 Slow in, slow out: nimic nu pornește sau se oprește brusc (V6)
- P1 Stagger: elementele intră pe rând (V6)
- P1 Origin awareness: elementul crește din ce ai apăsat (V6, V8)
- P1 Shared element: cardul se extinde în pagina produsului (V3/V7)
- P1 Reveal cu mască, nu doar fade (V3/V7)
- P1 Pastila de tab alunecă: marginea din față întâi, spatele o ajunge (V8, V10)
- P1 Skeleton care se transformă în conținut (V8, V10)
- P1 Animații care pot fi întrerupte (V6)
- P1 Cu cât o acțiune e mai frecventă, cu atât se animă mai puțin (V3/V7, V6)
- P2 Crossfade la iconițe cu scale + blur (V3/V7); odometru la numere (V4); căutare care se desfășoară (V8, V10)
- P2 Rubber band la capăt (V3/V7, V6); carusel cu adâncime (V4, V10); listă care se strânge la ștergere (V4, V10)
- P2 Anticipare, follow-through, arce, acțiune secundară, squash and stretch, timing, exagerare (V6)
- P2 Tilt spre cursor pentru adâncime (V6); buton magnetic, doar pe desktop (V8)
- P3 Dark mode care se întinde din comutator (V4, V10); text decode, avatar fan-out, drag lift (V4, V10); inimă care se umple (V8, V10); velocity tilt (V8)
- P1 [+] prefers-reduced-motion respectat peste tot
- P1 [+] Durate: 100-200 ms feedback, 200-350 ms tranziții UI, mai lung doar în poveste
- P1 [+] Se animă doar transform și opacity când se poate (fără width/height/top)

## 5. Legi UX

- P1 Fitts: ținte mari și aproape de deget (V3/V7, V6). [+] Minimum 44x44 px
- P1 Hick: mai puține opțiuni, decizie mai rapidă (V3/V7, V6)
- P1 Doherty: răspuns sub 400 ms (V3/V7, V6)
- P1 Von Restorff: opțiunea recomandată arată diferit (V6)
- P1 Closure: ultimul card e tăiat la margine, deci se vede că mai urmează (V13)
- P1 Peak-end: comanda trimisă se termină cu un moment frumos (V6)
- P2 Zeigarnik: progres vizibil la pașii neterminați (V13)
- P2 Empty states cu o acțiune, nu ecran gol (V13)
- P2 Banner blindness: CTA integrat în conținut, nu banner țipător (V13)
- P1 [+] Jakob: coșul, meniul și formularul stau unde se așteaptă omul

## 6. Comandă

- P1 Butonul de comandă rămâne lipit jos (V5)
- P1 Un singur buton principal pe ecran (V5)
- P1 Totalul real, cu livrare, de la început (V5)
- P1 Validare la fiecare câmp, nu la final (V5)
- P1 Autocomplete la nume, telefon, adresă (V5)
- P1 Valori implicite bune: cantitate 1, ridicare sau livrare preselectată (V5)
- P1 Confirmare: buton -> progres -> bifă desenată + puls (V3/V7, V4, V8)
- P1 Fundalul se estompează când e deschis un dialog (V3/V7)
- P2 Previzualizare live la personalizare (V5)
- P2 Căutare care iartă greșeli; recent văzute (V5)
- P2 Toast-uri în stivă (V4, V10)
- P3 (panou admin) Hold to confirm la ștergere (V8); swipe actions (V4)
- P1 [+] Mesaj de eroare care spune cum repari; datele nu se pierd la eroare
- P1 [+] Fiecare ecran are 4 stări: loading, gol, eroare, succes
- P1 [+] Recapitulare înainte de trimitere, inclusiv "plata se face la primire"

## 7. Efecte wow: maximum UNUL sau DOUĂ pe site

- Exploded view: produsul se desface în componente la scroll (V11)
- Clip-path reveal: imaginea crește până umple ecranul (V9)
- 3D product flip: produsul se rotește și schimbă varianta (V9)
- Before/after hero cu slider (V11)
- Image accordion (V11)
- 3D parallax cu depth map (V11)
- Cylinder carousel, spiral gallery (V9, V11)
- De evitat aici, scumpe pe mobil sau bazate pe cursor: liquid cursor, particule, hyperspace tunnel, 3D page flythrough, object click momentum, genie scroll, dither explosion, ASCII, venom button, agentic build

## 8. Calitate [+]

- Contrast minimum 4.5:1 la text; focus vizibil; totul merge din tastatură
- LCP < 2.5 s, INP < 200 ms, CLS < 0.1
- Testat pe un telefon real, nu doar în DevTools
