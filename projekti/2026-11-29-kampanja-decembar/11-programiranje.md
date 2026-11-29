# 11 — Programiranje: server, Stripe test, poklon-vaučeri, pristup

- **Agent:** programer · **Datum:** 2026-11-29 · **Ugovor:** `docs/API.md`
- **Status:** urađeno, svi testovi prolaze (23/23). Nije commitovano (to radi orkestrator). Ništa nije objavljeno ni deployano.
- **Stvarna naplata:** isključena u kodu (`sk_live_` se odbija). Nijedan mail nije poslan.

## 1. Struktura

```
aplikacija/
  server/server.mjs         HTTP server, rute, statično serviranje, ulaz (node aplikacija/server/server.mjs)
  server/konfiguracija.mjs  čita aplikacija/.env + okruženje; odbija sk_live_ bez DOZVOLI_STVARNU_NAPLATU=da
  server/baza.mjs           SQLite šema (node:sqlite), transakcije, čišćenje
  server/nalozi.mjs         registracija/prijava/sesije (scrypt N=16384,r=8,p=1; token 32 B, u bazi sha256)
  server/stripe.mjs         Checkout Session (fetch, form-urlencoded), provjera Stripe-Signature
  server/pokloni.mjs        kod DSV-XXXX-XXXX-XXXX, aktivacija, ograničenje pokušaja, popunjavanje šablona
  server/pdf.mjs            adapter HTML→PDF (Playwright/Chromium), zamjenjiv
  server/pristup.mjs        prava, idempotentno ispunjenje kupovine, bonus pravilo
  server/odobrenje.mjs      produkcijska kapija (logika alati/provjeri_odobrenje.py)
  test/test.mjs             23 automatska testa (node:test), bez interneta
  test/lazni-stripe.mjs     lažni Stripe: POST/GET /v1/checkout/sessions, zavrsiPlacanje(), potpisan webhook
  zasticeno/vodic/index.html, zasticeno/bonus/index.html   placeholder "NACRT — sadržaj u izradi"
  javno/.gitkeep            (stranice pravi graditelj-stranica)
  sadrzaj-odobrenja.json    ["2026-11-29-interaktivni-vodic"]
  .env.primjer, README.md
  podaci/                   baza + vaučeri (nastaje pri radu; u .gitignore)
```
Šablon `aplikacija/sablon/vaucer.html` (dizajner) već postoji i koristi se. Privremeni šablon zato nije napravljen kao datoteka; ako šablona nema, server koristi ugrađeni minimalni šablon označen kao NACRT.

## 2. Rute (sve iz `docs/API.md` §6 su implementirane)

| Ruta | Ponašanje |
|---|---|
| `POST /api/nalog/registracija` | 201 + kolačić `sid`; 400 (email / lozinka < 10); 409 duplikat |
| `POST /api/nalog/prijava` | 200 + kolačić; **401 s istom porukom** za pogrešan email i lozinku; 429 nakon 10 neuspjelih u 15 min po emailu (50 po IP-u) |
| `POST /api/nalog/odjava` | briše sesiju iz baze i kolačić |
| `GET /api/nalog/ja` | `{email, prava:{vodic, bonus_praznici}, pokloni:[{id, zadnja4, status: aktivan/iskoristen/istekao, vazi_do, pdf}]}`; `bonus_praznici` je `true` tek kad je `BONUS_OBJAVLJEN=da` |
| `POST /api/kupovina` | Checkout Session (mode=payment, price_data 4900 eur, metadata korisnik_id + tip, client_reference_id); vraća `{url}`. Poklon: `ime_primaoca` ≤ 80, `poruka` ≤ 300 znakova |
| `GET /api/kupovina/potvrda?session_id=` | dohvata sesiju sa Stripea; ako je `paid` ispunjava idempotentno; 303 na `/nalog.html?kupovina=ok` (ili `=ceka` / `=greska`) |
| `POST /api/stripe/webhook` | provjera potpisa nad sirovim tijelom; `checkout.session.completed` (i `async_payment_succeeded`) → ispunjenje; 400 za neispravan potpis |
| `POST /api/poklon/aktiviraj` | 200 / 400 (ista poruka za pogrešan, iskorišten, istekao) / 409 (već imaš pristup; kod se ne troši) / 429 |
| `GET /api/poklon/:id/vaucer.pdf` | samo kupac tog poklona; drugima 404 |
| `GET /vodic/*` | 401 bez prijave, 403 bez prava, inače datoteka (`Cache-Control: private, no-store`) |
| `GET /bonus/*` | 404 dok `BONUS_OBJAVLJEN != da`; zatim 401/403/200 |
| `GET /*` | `aplikacija/javno/` (bez skrivenih datoteka, bez izlaska iz foldera) |

## 3. Rezultat testova (doslovno)

Komanda: `node aplikacija/test/test.mjs` (izlazni kod 0). Ispod su doslovni redovi izlaza; izostavljeni su samo YAML blokovi s trajanjem pojedinačnih testova.

```
(node:5414) ExperimentalWarning: SQLite is an experimental feature and might change at any time
(Use `node --trace-warnings ...` to show where the warning was created)
…
ok 1 - registracija: validacija, kolačić HttpOnly + SameSite=Lax, duplikat
ok 2 - prijava: ista greška za pogrešan email i pogrešnu lozinku; odjava
ok 3 - CSRF: POST bez Origin, s tuđim Origin ili bez JSON Content-Type se odbija
ok 4 - pristup /vodic/: bez prijave 401, bez prava 403, /bonus/ skriven (404); /api/nalog/ja bez prijave 401
ok 5 - kupovina za sebe (novembar): parametri Checkout sesije, webhook ispunjenje, pristup /vodic/, bez bonusa
ok 6 - idempotentnost: ponovljen webhook i potvrda ne dupliraju ispunjenje
ok 7 - potvrda bez webhooka ispunjava kupovinu; neplaćena sesija se ne ispunjava
ok 8 - webhook: lažan, star, izmijenjen ili nedostajući potpis se odbija (400) i ništa ne ispunjava
ok 9 - provjeriPotpis: jedinični slučajevi (tolerancija 300 s, više v1, neispravan format)
ok 10 - kupovina poklona (decembar): PDF vaučer, escape unosa, u bazi samo hash koda
ok 11 - aktivacija poklona kod drugog korisnika: dobija vodič i (zabilježen) bonus; bonus vidljiv tek nakon objave
ok 12 - druga upotreba istog koda se odbija
ok 13 - pogrešan kod, kod bez prijave, istekao kod; korisnik koji već ima pristup ne troši kod (409)
ok 14 - ograničenje pokušaja: nakon 10 neuspjelih na sat → 429 (i za ispravan kod)
ok 15 - ograničenje neuspjelih prijava (10 po emailu u 15 min) → 429
ok 16 - poklon-kod: format, 60 bita, normalizacija
ok 17 - popuniSablon: escape svih korisničkih polja, BONUS_BLOK kao HTML
ok 18 - bonus samo u decembru (1.–31. 12. 2026. Europe/Sarajevo), granice uključivo
ok 19 - sk_live_ ključ se odbija bez DOZVOLI_STVARNU_NAPLATU=da; nepoznat ključ se odbija
ok 20 - proces se ne pokreće sa sk_live_ ključem (izlazni kod 2)
ok 21 - kapija odobrenja: produkcija odbija start dok stvarni sadržaj nije odobren
ok 22 - kapija odobrenja: prolazi na privremenoj kopiji s ispravnim odobrenjem (Secure kolačić); pada kad se sadržaj izmijeni
ok 23 - javni dio i nepostojeće rute
# tests 23
# suites 0
# pass 23
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 2979.791179
```

Testovi rade u privremenom direktoriju (`os.tmpdir()`), s lažnim Stripe serverom. Kapija odobrenja je testirana na **stvarnim** `projekti/` (start odbijen, izlazni kod 3, `ODOBRENJE.md` nepromijenjen, provjereno poređenjem bajtova) i na **privremenoj kopiji** projekta s testnim odobrenjem (polja označena kao `TESTNI-PODATAK`), koja postoji samo u temp folderu i briše se nakon testa. Stvarne `ODOBRENJE.md` datoteke nisu mijenjane.

Dodatno ručno provjereno: server u načinu `razvoj` servira `javno/index.html` i `aktiviraj.html` (200), a `/vodic/` bez prijave daje 401. Vaučer je renderovan sa šablonom dizajnera i vizuelno pregledan (escape imena radi: `<b>Mila</b>` se prikazuje kao tekst).

## 4. Sigurnosne odluke

- **Lozinke:** `crypto.scrypt` (N=16384, r=8, p=1, so 16 B, 64 B ključ); poređenje `timingSafeEqual`. Kad email ne postoji, svejedno se računa scrypt nad lažnim hashom, da vrijeme odgovora ne otkriva postoji li nalog.
- **Sesije:** 32 B slučajni token, u bazi samo `sha256`; kolačić `HttpOnly; SameSite=Lax; Path=/`, u produkciji i `Secure`. Rok je 30 dana; istekle sesije se brišu.
- **CSRF:** svi POST osim webhooka traže `Content-Type: application/json` i `Origin` tačno jednak `JAVNI_URL` (inače 415/403).
- **Stripe:** samo `sk_test_`. Za `sk_live_` bez `DOZVOLI_STVARNU_NAPLATU=da` server se ne pokreće (izlazni kod 2). Potpis se računa kao HMAC-SHA256 nad `t.sirovoTijelo`, s tolerancijom 300 s i `timingSafeEqual`, uz podršku za više `v1`. Prije ispunjenja se provjerava da se iznos, valuta, `metadata.korisnik_id` i tip slažu s lokalnim zapisom kupovine. Nepoznata sesija se ignoriše.
- **Idempotentnost:** `UPDATE kupovine SET status='placeno' … WHERE status='otvorena'`, a ispunjenje ide samo kad je `changes===1`, u istoj transakciji s dodjelom prava ili kreiranjem poklona. Test šalje webhook i potvrdu paralelno.
- **Poklon-kod:** `crypto.randomInt` daje 12 znakova Crockford base32, tj. 60 bita. U bazi su samo `sha256` i zadnja 4 znaka. Aktivacija je atomski `UPDATE … WHERE kod_hash=? AND iskoristen_u IS NULL AND vazi_do>?` sa `changes===1`, u transakciji s dodjelom prava. Limit je 10 neuspjelih pokušaja na sat po korisniku i 30 po IP-u.
- **Pun kod** postoji samo u popunjenom HTML-u i PDF-u vaučera u `aplikacija/podaci/vauceri/` (prava 0600, van gita). HTML se upisuje **unutar** transakcije ispunjenja: ako upis padne, ništa se ne commituje i kod nije izgubljen. Ako padne PDF (npr. nema Playwrighta), PDF se generiše iz HTML-a pri prvom preuzimanju.
- **XSS u vaučeru:** sva polja se HTML-escapuju (`& < > " '`), a zamjena ide u jednom prolazu, pa unos ne može ubaciti placeholder. Ime i poruka se čiste od kontrolnih znakova i imaju ograničenu dužinu. PDF se renderuje s isključenim JavaScriptom i blokiranim mrežnim zahtjevima (samo `data:`).
- **SQL** je samo s parametrima. **Statično serviranje:** dekodiranje, odbijanje `..`, skrivenih datoteka i simboličkih linkova van korijena. Postavljena su zaglavlja `nosniff`, `X-Frame-Options: DENY` i `Referrer-Policy`, a u produkciji i HSTS. Tijelo zahtjeva je ograničeno (JSON 16 KB, webhook 512 KB).
- **Logovi** ne sadrže emailove, kodove, tokene ni ključeve.
- **Kapija odobrenja:** stroža od `provjeri_odobrenje.py`. Za serviranje se traži status `odobreno` (ne samo "nije blokada"), sva tri polja veterinara i ispravni otisci; ID-jevi projekata se validiraju (nema `../`).

## 5. Odstupanja od ugovora i dopune (za odluku orkestratora)

1. `kupovine` ima dvije dodatne kolone, `poklon_ime` i `poklon_poruka`. Ime i poruka se čuvaju lokalno do plaćanja (ne šalju se Stripeu), a pri ispunjenju prelaze u `pokloni` i brišu se iz `kupovine`.
2. Dodata je tabela `pokusaji_prijave` i ograničenje neuspjelih prijava. Ugovor to ne traži, ali štiti od pogađanja lozinki.
3. Pored limita od 10/h po korisniku, aktivacija ima i limit od 30/h po IP-u.
4. Aktivacija vraća **409** kad primalac već ima sve što kod donosi, i kod se tada ne troši. `app.js` prikazuje poruku servera, pa je to kompatibilno.
5. Dodati su opcioni konfiguracijski ključevi `PODACI_DIR`, `PROJEKTI_DIR` i `SADRZAJ_ODOBRENJA` (potrebni testovima), a putanje se računaju od korijena repozitorijuma.
6. Dodat je modul `server/pdf.mjs` (adapter), kao i obrada webhook događaja `checkout.session.async_payment_succeeded`.
7. Pun kod se **ne prikazuje na stranici potvrde**. Ugovor kaže "u PDF-u i na stranici potvrde", ali potvrda samo preusmjerava na `/nalog.html?kupovina=ok`, a kod je u PDF-u na nalogu. Razlog: da kod ne završi u URL-u, istoriji preglednika ili logovima. Ako se želi prikaz na stranici, predlažem jednokratnu rutu koja vraća kod samo kupcu i samo jednom.
8. `AKTIVACIJA_URL` u vaučeru je `<JAVNI_URL>/aktiviraj.html` (ime stranice koju je napravio graditelj-stranica).

## 6. Otvorena pitanja za vlasnika

1. **Hosting:** GitHub Pages ne može pokretati server. Potreban je Node 22, trajni disk (SQLite i vaučeri), HTTPS i Playwright/Chromium za PDF (ili drugi PDF generator preko adaptera). Ako server bude iza reverse proxyja, IP limit treba prilagoditi (trenutno se ne vjeruje `X-Forwarded-For`).
2. **Stripe test ključ i webhook secret:** treba ih unijeti u `aplikacija/.env` (uputstvo u README). Do tada je testirano samo s lažnim Stripeom.
3. **Bonus na vaučeru:** blok "Decembarski bonus uključen" ulazi u PDF samo ako je u trenutku kupovine `BONUS_OBJAVLJEN=da`. Pravo na bonus se bilježi uvijek, i primalac ga dobija i ako ništa na vaučeru ne piše. Treba odlučiti da li se vaučeri kupljeni u decembru prije objave bonusa naknadno regenerišu.
4. **Sadržaj šablona vaučera** (dizajner): odjeljak "Šta vodič sadrži" nabraja vodič za mačke, procjenu, checklist i apoteku kao sadržaj, a prema `PONUDA-DECEMBAR-2026.md` to je još *planirano*. Preporučujem da `uskladjenost` provjeri formulaciju.
5. **Registracija vraća 409** za postojeći email, što otkriva da nalog postoji. Ugovor i stranice to očekuju; alternativa je neutralna poruka.
6. **Nije u ugovoru, a biće potrebno:** reset lozinke (traži slanje mailova, što je zabranjeno do odluke), brisanje naloga i izvoz podataka (GDPR), povrat novca (`charge.refunded`, uz oduzimanje prava ili poništenje vaučera), rok čuvanja imena i poruke u vaučerima, te ruta za prijavu na mail listu (`LISTA_ENDPOINT` u `app.js` je `null`, a server je nema).
7. Kad se bonus objavi, projekat `2026-11-29-bonus-praznici` treba dodati u `sadrzaj-odobrenja.json` da bi ga kapija provjeravala.

## 7. Šta testovi ne pokrivaju

- Stvarni Stripe (test mode). Pokriven je samo lažnim serverom koji prati njegov format.
- Stvarni tok kroz stranice u pregledniku (`javno/` od graditelja), tj. integracioni E2E test.
- Rad bez Playwrighta (pad generisanja PDF-a i ponovni pokušaj pri preuzimanju je implementiran, ali nije automatski testiran).
- HTTPS, rad iza proxyja, više procesa nad istom bazom i opterećenje.
