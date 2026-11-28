# 06-stranica — landing za besplatni PDF (NACRT — NIJE ZA OBJAVU)

Stranica: `index.html` (jedna datoteka, bez eksternih resursa, bez praćenja).
Status: **nacrt**. Medicinski sadržaj nije odobren (`../ODOBRENJE.md`: `status: nacrt`).
Stranica ima vidljivu oznaku "NACRT — NIJE ZA OBJAVU" i `meta robots noindex, nofollow`.

## Šta treba podesiti prije objave

1. **Domena i putanja** — zamijeniti `https://example.com/pdf/ksilitol-grozde-cokolada/` u
   `canonical`, `og:url` i schema.org (`@id`, `url`) — 4 mjesta u `<head>`.
2. **Endpoint forme** — u skripti na dnu, blok `CONFIG`:
   - `MAIL_ENDPOINT` — URL servisa za prijavu (POST, JSON: `email`, `saglasnost`, `izvor`).
     Dok je prazan, stranica kaže "Prijava još nije aktivna" i ništa ne šalje.
     Uspjeh se prikazuje samo ako server vrati 2xx; inače poruka o grešci.
     Izbor servisa (i dvostruka potvrda — double opt-in) je **odluka vlasnika** + provjera `uskladjenost`.
     Servis mora dozvoliti CORS sa domene stranice.
   - `PRIVACY_URL` — link na politiku privatnosti (zamijeni oba placeholdera automatski).
3. **Politika privatnosti** — mora postojati prije objave (tekst: `uskladjenost` / vlasnik).
4. **Autor** — sekcija "Ko stoji iza": ime i titula, samo ako vlasnik pristane.
5. **Impresum / kontakt** u podnožju.
6. **og:image** (1200×630) — od dizajnera; trenutno nema slike.
7. **Ukloniti oznaku NACRT** (traka na vrhu, `<title>` prefiks "NACRT —", podnožje) i
   **`meta robots noindex`** — tek nakon veterinarskog odobrenja (`ODOBRENJE.md: status odobreno`).
8. **Fontovi** — Archivo / IBM Plex se namjerno ne učitavaju s Google Fonts (eksterni servis,
   prenos IP adrese posjetioca). Ako ih vlasnik želi, hostovati `.woff2` lokalno uz stranicu.
9. **Tekst stranice** — UI tekst (naslovi sekcija, opis forme, FAQ, tekst saglasnosti) napisao je
   graditelj kao radni tekst jer stranica nema zaseban `02-nacrt.md`; treba ga pregledati
   `pisac`/`lektor`, a tekst saglasnosti i FAQ o mailu `uskladjenost`.

## Medicinski sadržaj na stranici

Doslovno iz `../04-tekst-lektorisan.md` (ukupno 3 rečenice, nijedna nova tvrdnja):
1. "Zovi veterinara odmah, i kad pas izgleda dobro." (hero; izvor [T10], nije odobreno)
2. "Ovaj vodič ne zamjenjuje pregled kod veterinara."
3. "Služi da brže i mirnije reaguješ."

Rečenice 2–3 se ponavljaju u FAQ i schema.org FAQPage. Lista "Šta je u PDF-u" koristi samo
nazive odjeljaka iz teksta. Sve tri rečenice ulaze u veterinarsko odobrenje.

## Odstupanja od dizajn sistema
- `siva` potamnjena na `#56646B` (AA), kako predlaže `docs/dizajn-sistem.md`.
- Folder `05-dizajn/` ne postoji u trenutku izrade; korišten `docs/dizajn-sistem.md`.
- Žuta traka NACRT (#FFE08A, tamni tekst) nije u dizajn sistemu — privremena.

## Lokalni test (Playwright, 2026-11-28)
- 320×568, 375×667, 1280×800: nema horizontalnog skrola (scrollWidth = širina), jedan `h1`,
  nema grešaka ni upozorenja u konzoli, nema eksternih zahtjeva.
- Glavni CTA na 375×667 vidljiv bez skrola (334–386 px od vrha).
- Forma bez endpointa: "Prijava još nije aktivna. Ništa nije poslano."
- Simulirani endpoint: 500 → poruka o grešci; mreža pala → poruka o grešci; 200 → potvrda;
  bez saglasnosti → slanje blokirano.
- Tastatura: Tab → "Preskoči na prijavu" → CTA; fokus vidljiv.
- Nije testirano: stvarni čitač ekrana, Safari/Firefox, stvarni servis za mail.
