# Tehnički ugovor: aplikacija Dr. Škrbić Vet (nalozi, naplata, vaučeri, pristup)

Zajednički ugovor za agente `programer` (server) i `graditelj-stranica` (stranice). Izmjene
ugovora odobrava orkestrator. Ponuda i pravila: `docs/PONUDA-DECEMBAR-2026.md`.

## 1. Arhitektura
```
aplikacija/
  server/            Node.js 22, BEZ npm paketa (http, crypto, node:sqlite, fetch)
    server.mjs       ulaz (HTTP server, rute)
    konfiguracija.mjs  čita .env (u .gitignore); primjer: .env.primjer
    baza.mjs         SQLite šema i upiti
    nalozi.mjs       registracija/prijava/sesije (scrypt, kolačić)
    stripe.mjs       Checkout Session (fetch na Stripe API), provjera webhook potpisa, potvrda sesije
    pokloni.mjs      kodovi, aktivacija, PDF vaučer
    pristup.mjs      prava pristupa (entitlements), zaštićene rute
    odobrenje.mjs    produkcijska kapija: sadržaj bez veterinarskog odobrenja se ne servira
  javno/             statične stranice (landing, nalog, aktivacija, vodič-ljuska) — graditelj-stranica
  zasticeno/         plaćeni sadržaj (servira se SAMO uz pravo pristupa)
    vodic/           interaktivni vodič (HTML/JS) + sadrzaj/*.json
    bonus/           „Praznici bez opasnosti“ (skriveno dok BONUS_OBJAVLJEN != da)
  sablon/vaucer.html  HTML šablon vaučera (dizajner) → PDF (Playwright u testu)
  test/              automatski testovi + lažni Stripe server (bez interneta)
```

## 2. Konfiguracija (`.env`, nikad u gitu)
| Ključ | Primjer | Napomena |
|---|---|---|
| `PORT` | 8080 | |
| `JAVNI_URL` | http://localhost:8080 | za povratne linkove sa Stripea |
| `STRIPE_SECRET_KEY` | `sk_test_…` | **`sk_live_` se odbija** osim ako `DOZVOLI_STVARNU_NAPLATU=da` (postavlja samo vlasnik) |
| `STRIPE_WEBHOOK_SECRET` | `whsec_…` | provjera potpisa webhooka |
| `STRIPE_API_URL` | https://api.stripe.com | u testu: adresa lažnog Stripe servera |
| `CIJENA_CENTI` | 4900 | 49,00 EUR |
| `VALUTA` | eur | |
| `BONUS_OD` / `BONUS_DO` | 2026-11-30T23:00:00Z / 2026-12-31T22:59:59Z | 1.–31. 12. 2026. po vremenu Europe/Sarajevo |
| `BONUS_OBJAVLJEN` | ne | „da“ tek nakon odobrenja vlasnika |
| `VAUCER_VAZI_MJESECI` | 24 | odluka vlasnika |
| `NACIN` | razvoj | `produkcija` uključuje kapiju odobrenja i `Secure` kolačiće |

## 3. Model podataka (SQLite)
- `korisnici(id, email UNIQUE, lozinka_hash, kreiran)`: scrypt (N=16384, r=8, p=1), so 16 B
- `sesije(token_hash PK, korisnik_id, istice)`: token 32 B, u kolačiću `sid` (HttpOnly, SameSite=Lax, Secure u produkciji), 30 dana
- `kupovine(id, stripe_session_id UNIQUE, korisnik_id, tip['sebe'|'poklon'], iznos_centi, valuta, placeno_u, status)`: ispunjenje je **idempotentno** po `stripe_session_id`
- `prava(korisnik_id, proizvod['vodic'|'bonus_praznici'], izvor_kupovina_id, dodijeljeno, UNIQUE(korisnik_id, proizvod))`
- `pokloni(id, kupovina_id UNIQUE, kod_hash UNIQUE, kod_zadnja4, ukljucuje_bonus, ime_primaoca, poruka, kreiran, vazi_do, iskoristen_u, iskoristio_korisnik_id)`
- `pokusaji_aktivacije(korisnik_id/ip, vrijeme)`: ograničenje 10 pokušaja na sat

## 4. Poklon-kod
- Format `DSV-XXXX-XXXX-XXXX` (Crockford base32 bez I, L, O, U): 12 znakova, oko 60 bita slučajnosti (`crypto.randomInt`)
- U bazi se čuva samo `sha256(normalizovan kod)` i zadnja 4 znaka (za prikaz kupcu)
- Pun kod se prikaže **jednom** (u PDF-u i na stranici potvrde kupovine) i ne može se kasnije pročitati iz baze
  → PDF se generiše u trenutku ispunjenja i čuva u `aplikacija/podaci/vauceri/` (van gita), a kupac ga preuzima sa svog naloga
- Aktivacija: `UPDATE pokloni SET iskoristen_u=?, iskoristio_korisnik_id=? WHERE kod_hash=? AND iskoristen_u IS NULL AND vazi_do>?`, a uspjeh samo ako je `changes===1`, u istoj transakciji s dodjelom prava

## 5. Pravilo za bonus
Kupovina ima pravo na bonus ako je najranije od vremena ispunjenja (`placeno_u`), Stripe `created` vremena Checkout sesije i (za webhook) `event.created` u intervalu `[BONUS_OD, BONUS_DO]` (u korist kupca: zakašnjela potvrda oko ponoći ne uskraćuje bonus). Kod poklona,
bonus prati vaučer (`ukljucuje_bonus`): primalac ga dobija i ako aktivira kasnije.
Ruta `/bonus/*` dodatno traži `BONUS_OBJAVLJEN=da`. Dodjela prava se bilježi uvijek, a prikaz tek nakon objave.

## 6. Rute
| Metod i ruta | Auth | Opis |
|---|---|---|
| `POST /api/nalog/registracija` `{email, lozinka}` | — | lozinka ≥ 10 znakova; 201 + kolačić |
| `POST /api/nalog/prijava` `{email, lozinka}` | — | ista greška za pogrešan email i pogrešnu lozinku |
| `POST /api/nalog/odjava` | ✓ | |
| `GET /api/nalog/ja` | ✓ | `{email, prava:{vodic, bonus_praznici}, pokloni:[{id, zadnja4, status, vazi_do, pdf}]}` |
| `POST /api/kupovina` `{tip:'sebe'\|'poklon', ime_primaoca?, poruka?}` | ✓ | kreira Stripe Checkout Session (mode=payment, price_data 4900 EUR, metadata: korisnik_id, tip), vraća `{url}` |
| `GET /api/kupovina/potvrda?session_id=` | ✓ | server dohvata sesiju sa Stripea; ako je `payment_status=paid`, ispunjava (idempotentno) i preusmjerava na `/nalog.html?kupovina=ok` |
| `POST /api/stripe/webhook` | potpis | `checkout.session.completed` → ispunjenje (idempotentno); provjera `Stripe-Signature` (HMAC-SHA256, tolerancija 300 s) |
| `POST /api/poklon/aktiviraj` `{kod}` | ✓ | jednokratna aktivacija; ograničen broj pokušaja |
| `GET /api/poklon/:id/vaucer.pdf` | ✓ (kupac) | preuzimanje PDF vaučera |
| `GET /vodic/*` | ✓ + pravo `vodic` | zaštićeni statički sadržaj |
| `GET /bonus/*` | ✓ + pravo `bonus_praznici` + `BONUS_OBJAVLJEN=da` | |
| `GET /*` | — | `aplikacija/javno/` |

Zaštita od CSRF: sve `POST` rute osim webhooka traže `Content-Type: application/json` i `Origin`
jednak `JAVNI_URL`. Webhook traži sirovo tijelo (raw body) za provjeru potpisa.

## 7. Produkcijska kapija odobrenja
U `NACIN=produkcija` server pri pokretanju čita `aplikacija/sadrzaj-odobrenja.json` (lista
projekata čiji sadržaj servira) i za svaki provjerava `projekti/<id>/ODOBRENJE.md` istom logikom
kao `alati/provjeri_odobrenje.py` (status `odobreno` + otisci). Ako provjera padne, **ne pokreće se**.

## 8. Testovi (bez interneta)
`node aplikacija/test/test.mjs` pokreće lažni Stripe server i aplikaciju i provjerava:
registraciju i prijavu · kupovinu za sebe (webhook i potvrda) · idempotentnost · kupovinu poklona,
PDF vaučer, aktivaciju kod drugog korisnika · drugu upotrebu (odbijeno) · pogrešan kod · ograničenje
pokušaja · pristup `/vodic/` sa i bez prava · lažan potpis webhooka · odbijanje `sk_live_` ·
bonus samo u decembru · kapiju odobrenja u produkciji.
