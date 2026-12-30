# Prototip aprobat: vaza, Despre noi, Buchetul tău, Coroane

Referință vizuală și de mișcare. Nu se importă în aplicație; se rescrie în componente.
Deschide `index.html` în browser. Meniul de sus e doar pentru test.

## Desenul vazei (canvas 2D, funcția `Vaza`)
- Spațiu de desen fix: 900 × 1200, scalat la lățimea canvasului. Centru x = 450, gâtul vazei y = 786.
- 10 locuri pentru flori (`LOC`), 5 pentru verdeață (`VRD`).
- Ordinea straturilor: hârtia din spate, `vaza-spate`, verdeața, tulpinile, `vaza-fata`, capetele florilor, hârtia din față. Dacă ordinea se schimbă, tulpinile par în afara vazei.
- Tulpinile florilor sunt curbe desenate, nu imagini. Trec toate prin gâtul vazei.
- La ieșire, floarea urcă prin gura vazei și abia apoi pleacă în lateral (`drum`).
- Balans: arc amortizat (`-a*52 - v*5`). Când o floare iese sau intră, vecinele primesc un impuls.
- Ambalare: o singură valoare `am` de la 0 la 1, în circa 1,9 secunde; se poate întoarce.

## Imagini (`img/`)
- `cala-creste.webp`: 12 cadre de 220 × 440, de la boboc la cală deschisă.
- `frunza0-2.webp`: se folosesc doar primele 70% din înălțime, ca să nu se vadă codița.
- `coroana0-5.webp`: decupate, fundal transparent.
- Florile sunt provizorii, până la pozele clientei.

## Provizoriu, stabilește clienta
Maximum 10 flori, maximum 5 fire de verdeață, ambalare de la 3 flori.

## Imagini pentru catalogul existent (nu apar în prototip)
- Ferigă: `fer1.webp`, miniatură `fer1-mic.webp`. În motor `[tai, ox]` = [0.6312, 0.075].
- Fistic: `fis1.webp`, miniatură `fis1-mic.webp`. În motor `[tai, ox]` = [0.6438, 0.0727].
- Eucalipt: `euc1.webp`, `euc2.webp`. Ruscus: `rus1.webp`.
- `tai` = cât din înălțimea imaginii se folosește; `ox` = unde e tulpina față de centru.
- Ambalaje, pereche spate și față, aceleași dimensiuni: Hârtie mov = `spate.webp` + `fata.webp`; Hârtie kraft = `spate-kraft.webp` + `fata-kraft.webp`; Hârtie albă = `spate-alb.webp` + `fata-alb.webp`.
- Cala albă apare în prototip, dar nu e în catalog.
