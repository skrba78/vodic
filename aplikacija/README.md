# Aplikacija Dr. Škrbić Vet: nalozi, Stripe testna naplata, poklon-vaučeri

Server za interaktivni vodič (49 EUR): korisnički nalozi, kupovina za sebe ili kao poklon
(Stripe Checkout, **samo testni način**), PDF vaučer s jednokratnim kodom i serverska provjera
pristupa zaštićenom sadržaju. Tehnički ugovor: `docs/API.md`. Ponuda: `docs/PONUDA-DECEMBAR-2026.md`.

> Status: **nacrt za testiranje**. Ništa nije objavljeno. Stvarna naplata je isključena u kodu.

## Šta treba
- Node.js **22** (koristi ugrađene `node:http`, `node:crypto`, `node:sqlite`, `fetch`). **Nema `npm install`.**
- Za PDF vaučer: Playwright s Chromiumom (`require('playwright')`). Bez njega server radi, a PDF se
  generiše pri prvom preuzimanju čim Playwright postane dostupan (popunjen HTML vaučera se čuva odmah).

`node:sqlite` pri pokretanju ispisuje `ExperimentalWarning`. To je očekivano u Node 22.

## Pokretanje (lokalno)
```bash
cp aplikacija/.env.primjer aplikacija/.env     # pa upiši svoj Stripe TEST ključ (vidi niže)
node aplikacija/server/server.mjs
# → Server sluša na portu 8080 (način: razvoj, Stripe: testni)
```
Otvori `http://localhost:8080`. Stranice su u `aplikacija/javno/`, zaštićeni sadržaj u
`aplikacija/zasticeno/` (servira se samo prijavljenom korisniku s pravom pristupa).
Baza (`baza.sqlite`) i vaučeri (`vauceri/`) nastaju u `aplikacija/podaci/`, koji je u `.gitignore`.

## Testovi (bez interneta)
```bash
node aplikacija/test/test.mjs
```
Testovi pokreću lažni Stripe server (`test/lazni-stripe.mjs`) i aplikaciju u privremenom
direktoriju; stvarna baza i stvarne `ODOBRENJE.md` datoteke se ne diraju.

## Stripe test ključ (samo vlasnik)
1. Na dashboard.stripe.com uključi **Test mode** i u *Developers → API keys* kopiraj **Secret key**
   koji počinje sa `sk_test_`. Upiši ga u `aplikacija/.env` kao `STRIPE_SECRET_KEY`.
2. Webhook: u *Developers → Webhooks* dodaj endpoint `<JAVNI_URL>/api/stripe/webhook` s događajima
   `checkout.session.completed` i `checkout.session.async_payment_succeeded`. Kopiraj *Signing secret*
   (`whsec_…`) u `STRIPE_WEBHOOK_SECRET`.
   Lokalno (bez javne adrese) webhook ne stiže; kupovina se tada ispunjava preko povratne rute
   `/api/kupovina/potvrda` kad se kupac vrati sa Stripea. Alternativa je Stripe CLI (`stripe listen`),
   ali to je novi program i instalira ga samo vlasnik.
3. Testna kartica: `4242 4242 4242 4242`, bilo koji budući datum, bilo koji CVC.

**Ključ `sk_live_` aplikacija odbija** i ne pokreće se, osim ako je u `.env` postavljeno
`DOZVOLI_STVARNU_NAPLATU=da`. Tu odluku donosi isključivo vlasnik.

## Konfiguracija (`aplikacija/.env`)
Svi ključevi i primjeri su u `.env.primjer`. Najvažnije:

| Ključ | Značenje |
|---|---|
| `NACIN` | `razvoj` ili `produkcija` (kapija odobrenja, `Secure` kolačići, HSTS) |
| `JAVNI_URL` | tačna javna adresa; služi i za CSRF provjeru (`Origin` mora biti jednak) |
| `BONUS_OD` / `BONUS_DO` | period decembarskog bonusa (UTC; 1.–31. 12. 2026. po Sarajevu) |
| `BONUS_OBJAVLJEN` | `da` tek nakon odobrenja; do tada `/bonus/` vraća 404, a pravo se ipak bilježi |
| `VAUCER_VAZI_MJESECI` | rok važenja vaučera (24) |
| `PODACI_DIR`, `PROJEKTI_DIR`, `SADRZAJ_ODOBRENJA` | opcione putanje (podrazumijevane su dobre) |

## Produkcijska kapija odobrenja
Sa `NACIN=produkcija` server pri pokretanju čita `aplikacija/sadrzaj-odobrenja.json` (lista ID-jeva
projekata) i za svaki provjerava `projekti/<id>/ODOBRENJE.md` istom logikom kao
`alati/provjeri_odobrenje.py`: status mora biti `odobreno`, popunjena polja veterinara i ispravni
otisci odobrenih datoteka. Ako bilo šta ne valja, ispisuje razlog i **ne pokreće se** (izlazni kod 3).
Trenutno se u produkciji **neće pokrenuti**, jer interaktivni vodič još nije odobren. To je namjerno.

## Rute
Vidi `docs/API.md`, odjeljak 6. Sve `POST` rute osim webhooka traže `Content-Type: application/json`
i `Origin` jednak `JAVNI_URL`. Odgovori s greškom imaju oblik `{ "greska": "poruka" }`.

## Zamjena PDF generatora
`server/pdf.mjs` je adapter s funkcijama `uPdf(html) → Buffer` i `zatvori()`. Drugi generator se
uključuje tako da se `napraviAplikaciju(konfig, { pdfAdapter })` pozove s drugim objektom istog oblika.

## Hosting
GitHub Pages **ne može** pokretati ovaj server. Potreban je hosting s Node.js 22, trajnim diskom
(za SQLite bazu i vaučere) i HTTPS-om. Izbor hostinga je odluka vlasnika.
