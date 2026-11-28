# Dizajn brief — PDF vodič "Pas je pojeo ksilitol, grožđe ili čokoladu" (TEST)

> **TEST — NACRT — NIJE ZA OBJAVU.** Medicinski sadržaj čeka veterinarsko odobrenje (vidi `../ODOBRENJE.md`).

## Izlazi
| Datoteka | Opis |
|---|---|
| `prelom.html` | A4 prelom (`@page size:A4`, margine 14/14/16 mm) + responzivni prikaz za telefon |
| `prelom.pdf` | Generisan Playwright/Chromium (`format:'A4'`, `printBackground:true`), 2 stranice |
| `prelom-375.png` | Snimak cijele stranice na širini 375 px |

## Izvor teksta
`../04-tekst-lektorisan.md`, samo sadržajni dio (od naslova do napomene "Ovaj vodič ne zamjenjuje…").
Izostavljeno: TEST zaglavlje (zamijenjeno trakom i vodenim žigom), "Pitanja za veterinara", "Izmjene nakon recenzije".
Tekst nije mijenjan; provjereno skriptom da je svih 32 reda doslovno prisutno u HTML-u.

### Oznake
- `[Txx]` — u DOM-u ostaju u `<span class="izvor">`, sakrivene (`display:none`) u prikazu i PDF-u.
- `[klinička praksa autora — čeka potvrdu veterinara]` i `[NEDOSTAJE: …]` — **namjerno vidljive** kao male
  isprekidane oznake (`.provjera`), jer su status nacrta za veterinara. Prije objave: ukloniti ih nakon
  odobrenja (ili sakriti istim pravilom kao `.izvor`). **Odluka za vlasnika/orkestratora.**

## Smjer (jedan, zbog testa)
Proces 05 traži 2 smjera prije izbora; za ovaj test napravljen je jedan smjer na osnovu postojećeg
dizajn sistema: tamna "noć" korica, bijeli list, naslovi Archivo, potpis "nalaz" (otcijepljeni papirić
s isprekidanom ivicom) za završnu napomenu. Alternativni smjer (npr. sve na papir-pozadini, bez tamne
korice — štedi toner) nije izrađen.

## Vodeni žig
- Dijagonalni "NACRT — NIJE ZA OBJAVU" (`position:fixed`, crveno 13 % neprozirnosti) — ponavlja se na svakoj A4 stranici.
- Crvena traka na vrhu i podnožje s istim tekstom.
- Na telefonu je dijagonalni žig vidljiv u prvom ekranu (fixed), traka na vrhu uvijek.

## Boje (tokeni iz `docs/dizajn-sistem.md`)
| Token | Vrijednost | Par | Kontrast |
|---|---|---|---|
| tinta | #16232B | na bijelom / papiru / rozom bloku #FBEDEC | 16,04 / 14,34 / 14,07 ✓ |
| siva (potamnjena) | #56646B | na bijelom / papiru | 6,12 / 5,47 ✓ |
| bijelo | #FFFFFF | na crveno #B92B22 (traka, oznaka ODMAH) | 6,12 ✓ |
| bijelo / #DCE5E9 / kost #C3D2D8 | | na noć #0E1F29 | 16,84 / 13,18 / 10,85 ✓ |
| narandžasto (potamnjeno) | #9A5A08 | na bijelom / rozom bloku (oznake provjere) | 5,47 / 4,80 ✓ |
| crveno | #B92B22 | simboli ● ✕ na rozom bloku | 5,37 ✓ |

Izračun po WCAG 2.x formuli (relativna luminancija). Tekst preko vodenog žiga ima nešto niži kontrast
(žig je 13 % crvene) — vizuelno čitljivo, nije mjereno instrumentom.

Odstupanje od tokena: `siva` #6B7A82 → #56646B i `narandzasto` #C2700A → #9A5A08, kako dizajn sistem već preporučuje.

## Hitnost (bez oslanjanja samo na boju)
- "Šta radiš odmah" i "Kada je hitno": oznaka **● ODMAH** (riječ + simbol + crvena), lijeva debela ivica, simbol ● ispred stavki.
- "Šta ne radiš": simbol ✕ ispred stavki.
- U tekstu nema nivoa DANAS/PRATI, pa nisu korišteni.

## Fontovi (licence)
| Font | Upotreba | Licenca | Izvor |
|---|---|---|---|
| Archivo 800/900 | naslovi | SIL Open Font License 1.1 | Google Fonts |
| IBM Plex Sans 400/600 | tekst | SIL Open Font License 1.1 | Google Fonts |
| IBM Plex Mono 500/600 | oznake | SIL Open Font License 1.1 | Google Fonts |

Fontovi se učitavaju s `fonts.googleapis.com` (isti način kao postojeća stranica). Pri generisanju PDF-a
fontovi su se učitali. Rezervni fontovi: Arial / Segoe UI / Consolas. Napomena za usklađenost: učitavanje s
Google servera prenosi IP posjetioca — za objavljenu verziju razmotriti lokalno hostovanje (OFL to dozvoljava).

## Slike
Nema slika ni fotografija. Simboli (● ✕) su Unicode znakovi. Nema stvarnih pacijenata ni vlasnika.

## Provjereno
- A4 PDF: 2 stranice, žig na obje, ništa ne izlazi van margina.
- 375 px: bez horizontalnog skrolovanja (`scrollWidth` = 375).
- Crno-bijela štampa: nije fizički štampano; razlika nivoa nosi riječ "ODMAH" i simboli, ne samo boja.

## Otvorena pitanja
1. Ostaju li statusne oznake (klinička praksa / NEDOSTAJE) vidljive u nacrtu za veterinara? (sada: da)
2. Drugi dizajn smjer — potreban prije stvarnog proizvoda (proces 05, korak 2–3).
3. Lokalno hostovanje fontova za objavljenu verziju.
