# Proces 02 — Landing stranica

**Cilj:** stranica s jednim ciljem (prijava za PDF, kupovina e-booka/kursa, korištenje alata).

## Koraci
| # | Agent | Ulaz | Izlaz | Kriterijum prelaska |
|---|---|---|---|---|
| 1 | orkestrator | zahtjev | `00-zadatak.md`: cilj, jedna akcija (CTA), publika, proizvod | vlasnik potvrdio cilj |
| 2 | prodaja | proizvod | `08-ponuda.md` (ponuda, prigovori, FAQ) | — |
| 3 | pisac | ponuda + odobrene tvrdnje | `02-nacrt.md` — tekst stranice po sekcijama | medicinske rečenice označene |
| 4 | medicinski-recenzent | nacrt | `03-recenzija.md` | samo ako ima zdravstvenih tvrdnji |
| 5 | lektor | nacrt | lektorisan tekst | — |
| 6 | **KAPIJA V** | tekst | `ODOBRENJE.md` | ako ima zdravstvenih tvrdnji |
| 7 | dizajner | tekst | `05-dizajn/` (sekcije, boje, slike) | — |
| 8 | graditelj-stranica | tekst + dizajn | `06-stranica/index.html` + `README.md` | otvara se bez grešaka |
| 9 | uskladjenost | stranica | `09-uskladjenost.md` | forma ima saglasnost i politiku privatnosti |
| 10 | qa-kontrola | stranica | `10-qa.md` | `SPREMNO` |

## Struktura stranice (polazna)
1. Hero: problem vlasnika + obećanje sadržaja + jedan CTA
2. Za koga je / za koga nije
3. Šta dobijaš (konkretno)
4. Ko stoji iza (autor, kvalifikacija — bez podataka iz ordinacije)
5. Primjer sadržaja (odobren)
6. Ponuda i cijena (ako se prodaje)
7. FAQ / prigovori
8. Ponovljeni CTA
9. Disclaimer, politika privatnosti, uslovi

## Tehnički minimum
Meta + OG + canonical + favicon + schema; mobilni prvi; forma s potvrdom servera; bez praćenja
bez odluke vlasnika; postojeća javna stranica se ne dira — nova ide u projektni folder.
