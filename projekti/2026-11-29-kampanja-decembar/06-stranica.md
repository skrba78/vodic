# 06 — Stranice (graditelj-stranica)

- **Projekat:** 2026-11-29-kampanja-decembar · **Datum:** 2026-11-29 · **Status:** `nacrt`, predaje se na QA i usklađenost
- **Ulaz:** `08-landing-tekst.md` (doslovno), `docs/PONUDA-DECEMBAR-2026.md`, `docs/API.md`, `docs/dizajn-sistem.md`, `05-dizajn/vaucer-primjer.png`
- **Medicinske tvrdnje:** nisu dodane. Jedina rečenica o koristi je doslovna formulacija iz ponude.
- **Commit:** agent nije commitovao. Napomena: ranije verzije datoteka u `aplikacija/javno/` već su u commitima `735576b` / `72a4d87` (napravio ih je neko drugi tokom rada). Zadnje izmjene u `app.js` i `stil.css` nisu commitovane.

## Datoteke (`aplikacija/javno/`)
| Datoteka | Sadržaj |
|---|---|
| `index.html` | landing, sekcije 1–10 iz 08-landing-tekst.md; bonus (6) i poređenje (8) samo u `<template>` |
| `nalog.html` | prijava / registracija (tabovi preko hash-a, radi „nazad“), odjava, prava, pokloni, aktivacija koda, nastavak kupovine |
| `app.js` | `KONFIG` na vrhu; fetch helper (`credentials:'same-origin'`, `Content-Type: application/json`, i na POST bez tijela); prikaz grešaka (prvo `greska` sa servera) |
| `stil.css` | zajednički stil, mobilni prvi, stil za štampu, `prefers-reduced-motion` |
| `privatnost.html`, `uslovi.html`, `impresum.html` | placeholderi s oznakom „NACRT — popunjava vlasnik / pravnik“ |
| `aktiviraj.html` | preusmjerava na `nalog.html#aktiviraj` (vaučer-primjer pominje adresu `/aktiviraj`) |
| `og-slika.png` | 1200×630, napravljena lokalno (bez fotografija i eksternih resursa) |

## Prekidači (`KONFIG` u `app.js`)
`EBOOK_DOSTUPAN=false` · `EBOOK_URL` [PLACEHOLDER] · `LISTA_ENDPOINT=null` · `BONUS_PRIKAZAN=false` · `POREDJENJE_PREGLED=false` · `DIJELOVI_DOSTUPNI={psi, macke, procjena, checklist, apoteka}`, sve `false`.
- Dodan je ključ **`procjena`** jer tekst ima pet dijelova, a zadatak je naveo četiri ključa.
- Zadano stanje „uskoro“ zapisano je direktno u HTML, pa je stranica sigurna i bez JavaScripta. Kad je prekidač `true`, JS uklanja oznaku ili ubacuje sadržaj.
- **Bonus:** kad je `false`, tekst bonusa nije u renderovanom DOM-u (`body.innerText` / `textContent` ga ne sadrže, a `#bonus` ne postoji). **Ograničenje:** tekst je i dalje u izvornom HTML-u, unutar `<template>`. Vidi se kroz „view source“ i dostupan je crawlerima. Ako to nije prihvatljivo prije objave, template treba ukloniti iz datoteke i dodati ga tek pri objavi bonusa.
- U nalogu se bonus ne prikazuje dok je `BONUS_PRIKAZAN=false`, čak ni kad server vrati `bonus_praznici:true`.

## Usklađenost sa serverom (pročitan `aplikacija/server/`, ništa nije mijenjano)
- Greške: server vraća `{greska}`, a stranica tu poruku prikazuje doslovno.
- `GET /api/kupovina/potvrda` preusmjerava na `nalog.html?kupovina=ok|ceka|greska`. Obrađena su sva tri slučaja, a samo `ok` koristi ton uspjeha. Ni tada stranica ne tvrdi da je uplata potvrđena: kaže da je stanje učitano sa servera.
- **Neusklađenost s uputom:** `cancel_url` servera (`stripe.mjs`) je `/?kupovina=otkazano`, a ne `nalog.html`. Obje stranice zato prikazuju poruku o otkazivanju. Orkestrator odlučuje koje je ponašanje ispravno.
- Status poklona (`aktivan` / `iskoristen` / `istekao`) prikazuje se kao „nije iskorišten“ / „iskorišten“ / „istekao“.
- Adresa za plaćanje prihvata se samo ako je `http(s)`. Link na PDF vaučer prihvata se samo kao relativna putanja servera.

## Testirano (Playwright, statički server iz testa, API simuliran preko `page.route`; pravi server NIJE pokrenut)
Rezultat: **108/108 PASS**. Detalji su u `06-stranica-snimci/rezultat-testa.txt`, a skripta je `06-stranica-test.mjs`.
- 320 / 375 / 768 / 1280 px, sve stranice: nema horizontalnog skrola.
- Konzola je bez grešaka. Izuzetak: Chromium sam bilježi mrežnu poruku „401“ kad nalog provjerava `/api/nalog/ja` dok korisnik nije prijavljen. To je očekivano i ne može se ugasiti iz koda.
- Na 375×667 oba CTA dugmeta su iznad pregiba (dno na 434 px i 492 px).
- Meta oznake, canonical, OG, favicon, `lang`, jedan `h1`, noindex, Product + Offer 49 EUR (`PreOrder`) i FAQPage su prisutni. Nema eksternih resursa.
- Prekidači su provjereni u oba stanja. Stanje `true` je samo simulirano u testu; datoteke nisu mijenjane.
- Kupovina: neprijavljen korisnik ide na `nalog.html?next=kupovina&tip=…`. Za prijavljenog: `POST /api/kupovina` pa preusmjerenje. Poklon-obrazac ograničava poruku na 300 znakova. Server greška 500 i `javascript:` URL ne daju lažni uspjeh.
- Nalog: prijava (pogrešna i ispravna lozinka), validacija registracije, registracija bez potvrđene sesije (nema poruke uspjeha), odjava, „Otvori vodič“ samo uz pravo, lista poklona, aktivacija (greška i uspjeh), poruke `ok / otkazano / ceka / greska`, dugme „nazad“ između tabova.
- Tastatura: prvi Tab ide na „Preskoči na sadržaj“, fokus je vidljiv. Kontrast je izračunat za 15 parova boja, svi ≥ 4,5:1 (fokus ≥ 3:1).
- Štampa: dugmad i obrasci su skriveni, oznaka NACRT ostaje, FAQ se otvara.
- **Nije testirano:** rad sa stvarnim serverom (Origin/CSRF, kolačić), čitač ekrana (NVDA/VoiceOver), Safari/Firefox, stvarni Stripe.

## Snimci (`06-stranica-snimci/`)
`index-{320,375,768,1280}.png`, `index-375x667-pregib.png`, `index-375-poklon-obrazac.png`, `index-stampa.pdf`, `nalog-{320,375,768,1280}.png`, `nalog-375-prijavljen.png`, `nalog-375-registracija.png`

## Šta treba podesiti prije objave (vlasnik)
1. Domena: zamijeniti `https://primjer.example/` u canonical, `og:url`, `og:image` i schema `url` u svim HTML datotekama.
2. Ukloniti traku „NACRT — NIJE ZA OBJAVU · TESTNI NAČIN PLAĆANJA“, traku „Testni način — naplata nije aktivna“ i `noindex`, tek nakon odobrenja i odluke o stvarnoj naplati.
3. Sve oznake `[ODLUKA VLASNIKA]` i `[PLACEHOLDER]` na stranici: FAQ 7 (povrat) namjerno nema tekst, uz to e-mail podrške, načini plaćanja, budući dijelovi bez doplate i fotografija autora.
4. `EBOOK_URL` i `EBOOK_DOSTUPAN`, nakon odobrenja e-booka. Mail lista: u `docs/API.md` nema endpointa, pa je obrazac isključen (`LISTA_ENDPOINT=null`). Tekst saglasnosti potvrđuje usklađenost.
5. Pravne stranice (privatnost, uslovi, impresum) i tekst potvrde pri registraciji. Pitanje saglasnosti o gubitku prava na odustajanje (FAQ 7, varijanta B) traži dodatni okvir pri kupovini.
6. Schema `availability: PreOrder`: potvrditi ili promijeniti kad dijelovi vodiča budu dostupni. FAQ 5–7 su izostavljeni iz FAQPage scheme dok imaju placeholdere.
7. Orkestrator: uskladiti `cancel_url` (vidi gore) i, po želji, rutu `/aktiviraj` na serveru.
