# 09 — Usklađenost (pravo, etika, privatnost)

> **TEST — NIJE ZA OBJAVU.** Izvještaj agenta `uskladjenost` za projekat 2026-11-28-test-ostalih-agenata.
> **Ovo nije pravni savjet; za stavke označene 'pitanje za pravnika' konsultuj pravnika ili Veterinarsku komoru.**
> Provjerene datoteke nisu mijenjane.

**Provjereno:** `07-marketing.md`, `08-ponuda.md`, `05-dizajn/prelom.html` (+ `05-dizajn/brief.md` za fontove),
`06-stranica/index.html`, `06-stranica/README.md`, `ODOBRENJE.md`.
**Nije provjereno:** sadržaj `05-dizajn/prelom.pdf` i `prelom-375.png` (metapodaci PDF-a, npr. polje "Author",
nisu otvoreni); `10-qa/` još ne postoji; nijedan stvarni servis za mail ni naplatu (nijedan nije izabran).

## Ukupna ocjena rizika: **VISOK — objava blokirana**

Za interni test materijal je u dobrom stanju: nema praćenja na landingu, saglasnost nije unaprijed
označena, nema lažnih recenzija ni lažne hitnosti, disclaimer postoji. Ali **5 stavki je `visok`** i
blokiraju objavu dok ih vlasnik ne riješi: (1) medicinski sadržaj nije odobren, (2) politika privatnosti
ne postoji, (3) nema impresuma/podataka o prodavcu, (4) nema uslova prodaje ni rješenja za pravo
odustajanja kod e-booka, (5) jedna nova medicinska tvrdnja bez izvora u FAQ-u ponude.

Brojevi: **visok 5 · srednji 9 · nizak 7** (ukupno 21).

---

## Lista rizika

### Oblast 1 — Disclaimer

| # | Stavka | Nalaz | Rizik | Prijedlog | Pitanje za pravnika |
|---|---|---|---|---|---|
| 1.1 | `06-stranica/index.html` red 154, 205, 215 | Disclaimer prisutan, vidljiv, jasan ("ne zamjenjuje pregled", "ne daje dijagnozu ni terapiju"). | nizak (u redu) | Zadržati. | ne |
| 1.2 | `05-dizajn/prelom.html` red 143–146 | Disclaimer postoji samo na kraju dokumenta (okvir "Napomena"). Čitalac u panici možda ne dođe do kraja. | nizak | Dodati jednu rečenicu i na koricu/prvu stranu (npr. ispod `.uvod`, red 94). Prijedlog za `dizajner`. | ne |
| 1.3 | `07-marketing.md` Mail 2 (red 66–88), Objave 1–3 (red 121–156) | Mail 1, Mail 3 i video imaju disclaimer; **Mail 2 i sve tri objave nemaju**. Mail 2 i objave sadrže "šta (ne) raditi" upute. | srednji | Dodati kratku rečenicu "Ne zamjenjuje pregled kod veterinara." u podnožje Maila 2 i u opis svake objave. Vraća se agentu `marketing`. | ne |

### Oblast 2 — Privatnost (forme, saglasnost, praćenje)

| # | Stavka | Nalaz | Rizik | Prijedlog | Pitanje za pravnika |
|---|---|---|---|---|---|
| 2.1 | `06-stranica/index.html` red 187, 216; README tačka 3 | **Politika privatnosti ne postoji** (placeholder `#politika-privatnosti-PODESITI`, `PRIVACY_URL: ""`). Bez nje nema zakonite prijave (GDPR čl. 13; ZZLP BiH, Sl. glasnik BiH 12/25, primjena od oktobra 2025; ZZPL RS 87/2018). | **visok** | Prije objave napisati politiku: rukovalac (ime, adresa, kontakt), svrha, pravni osnov (saglasnost), servis za mail i prenos van regije/EU (npr. SAD), rok čuvanja, prava i odjava, pravo na pritužbu (AZLP BiH / Poverenik RS / AZOP HR). | da |
| 2.2 | `06-stranica/index.html` red 186 (tekst saglasnosti) | Jedan kvadratić spaja **isporuku PDF-a** i **"povremene poruke"** (marketing, uključujući ponudu e-booka iz Maila 3). Uslovljavanje besplatnog sadržaja marketinškom saglasnošću sporno je prema GDPR čl. 7(4) ("slobodno data"). Izraz "povremene poruke" je i nejasan — ne kaže da će biti ponuda za kupovinu. | srednji | Varijanta A: dva kvadratića (PDF obavezno; edukativni mailovi i ponude — opciono). Varijanta B (ako vlasnik želi jedan): jasno napisati "PDF i 2–7 edukativnih mailova, uključujući ponudu plaćenog e-booka". Kvadratić ostaje neoznačen (sada je dobro). | da |
| 2.3 | `08-ponuda.md` red 70; README tačka 2 | Dvostruka potvrda (double opt-in) nije odlučena. | srednji | Preporuka: uključiti double opt-in — dokaz saglasnosti i zaštita od upisa tuđih adresa. Servis mora čuvati zapis saglasnosti (vrijeme, tekst, IP ako se bilježi). | ne |
| 2.4 | `07-marketing.md` Mail 1–3 | Nacrti mailova **nemaju podnožje s identitetom pošiljaoca i linkom za odjavu** (FAQ na landingu, red 203, to obećava). Pravila o neželjenim komercijalnim porukama (ePrivacy/zakoni o elektronskim komunikacijama) to traže. | srednji | U svaki mail dodati: ime/naziv pošiljaoca, kontakt, link "Odjavi se", podsjetnik zašto prima mail. Vraća se agentu `marketing`. | ne |
| 2.5 | `05-dizajn/prelom.html` red 8–10; `brief.md` red 61–63 | Prelom učitava fontove s **Google Fonts** — pri otvaranju HTML-a IP adresa ide Googleu (LG München, 3 O 17493/20, 2022: kršenje GDPR-a bez saglasnosti). Za PDF koji čitalac preuzima nema rizika (fontovi su ugrađeni u PDF); rizik nastaje ako se `prelom.html` ikad objavi kao web stranica. Landing to već radi ispravno (bez eksternih fontova, README tačka 8). | srednji (ako se HTML objavi) / nizak (samo za PDF) | Fontove (OFL 1.1) hostovati lokalno (`.woff2` uz datoteku) i ukloniti redove 8–10. Vraća se agentu `dizajner`. | ne |
| 2.6 | `06-stranica/index.html` cijeli; README red 3, 47 | **Nema skrivenog praćenja**: nema pixela, analitike, kolačića, eksternih zahtjeva (provjereno u kodu; README navodi i Playwright test). Forma šalje samo `email`, `saglasnost`, `izvor` — minimum podataka. | nizak (u redu) | Zadržati. Ako se kasnije doda Meta Pixel / analitika: tek uz banner za kolačiće s prethodnom saglasnošću i ažuriranu politiku privatnosti. | ne |
| 2.7 | `07-marketing.md` red 194–200 (metrike) | Praćenje otvaranja mailova (pixel u mailu) je obrada ličnih podataka. | nizak | Navesti u politici privatnosti; ako servis dozvoljava, isključiti praćenje otvaranja ili ga pokriti saglasnošću. | ne |
| 2.8 | `08-ponuda.md` red 158, 162 | Ručna naplata (virman) i vodeni žig s mailom kupca znače obradu podataka kupaca (ime, mail, uplata, računi). Platforme tipa "merchant of record" (Lemon Squeezy) postaju zaseban rukovalac; podaci idu u SAD. | srednji | Ako se bira: upisati u politiku privatnosti i uslove prodaje; za vodeni žig koristiti samo mail (ne ime), uz obavještenje kupcu. Rok čuvanja računa uskladiti s poreskim propisima. | da |

### Oblast 3 — Marketing (tvrdnje, recenzije, hitnost, oglasi)

| # | Stavka | Nalaz | Rizik | Prijedlog | Pitanje za pravnika |
|---|---|---|---|---|---|
| 3.1 | `ODOBRENJE.md` (`status: nacrt`); `07-marketing.md` 15 izvoda `ZA RECENZIJU`; `06-stranica/index.html` red 130; `05-dizajn/prelom.html` cijeli | **Nijedna medicinska tvrdnja nije odobrena** od veterinara. Sve je ispravno označeno, ali to ne dozvoljava objavu (CLAUDE.md pravilo 1). | **visok** | Kapija veterinarskog odobrenja: tek nakon `status: odobreno` i uskladiti marketing/landing s konačnim odobrenim tekstom. | ne |
| 3.2 | `07-marketing.md` cijeli; `08-ponuda.md` red 55–56, 89 | Nema obećanja izlječenja, izmišljenih recenzija, brojeva kupaca, precrtanih cijena ni lažne hitnosti. Molba za mišljenje "bez nagrade za ocjenu" — ispravno. | nizak (u redu) | Zadržati. Ako se prikazuju recenzije: samo stvarne, s provjerom da su od kupaca (pravila o nepoštenoj poslovnoj praksi). | ne |
| 3.3 | `07-marketing.md` red 34–35 (plaćeni oglasi); objave 1–3 | **Meta pravila za zdravstvene teme:** (a) tekst oglasa ne smije tvrditi ili implicirati lične osobine/zdravstveno stanje osobe kojoj se obraća ("Tvoj pas je otrovan?" je granično; trenutni naslovi "Pas je pojeo nešto od ovoga. Šta sada?" su opšti i prihvatljiviji); (b) od 2025. Meta ograničava podatke koje račun označen kao "health & wellness" smije slati pixelom/Conversions API (konverzije, prilagođene konverzije s "zdravstvenim" nazivima se blokiraju). Veterinarska tema može biti tako klasifikovana. Trenutno oglasi nisu u obimu, pa nema direktnog rizika. | srednji (tek kad se pokrenu oglasi) | Prije prvog oglasa: provjeriti važeća Meta Advertising Standards (Personal Health, Health & Wellness) na dan objave; tekst oglasa u 3. licu / opšti ("Šta uraditi kad pas pojede…"), bez "ti/tvoj pas je bolestan"; bez slika bolesnih životinja; ne instalirati pixel bez saglasnosti (vidi 2.6). Oglasi idu na ponovnu provjeru `uskladjenost`. | ne |
| 3.4 | `07-marketing.md` Mail 3 (red 90–115) | Mail najavljuje e-book koji još ne postoji ("Pripremamo"), s mjestom za cijenu i garanciju. Agent je ispravno napisao da ide tek kad e-book postoji i odobren je. Ako bi išao ranije s dugmetom za kupovinu — prodaja nepostojećeg proizvoda. | nizak | Zadržati uslov; tekst "Pripremamo" zamijeniti stvarnim stanjem u trenutku slanja. | ne |
| 3.5 | `08-ponuda.md` red 34, 142; `07-marketing.md` red 109 | "Povrat novca u roku od 14 dana, bez pitanja" kao dobrovoljna garancija je u redu **ako je stvarna**. Ne smije se predstavljati kao posebna pogodnost ono što je zakonsko pravo (crna lista nepoštene prakse). Kod digitalnog sadržaja zakonsko pravo odustajanja obično otpada (vidi 5.2), pa je garancija stvarno dodatna — ali to treba jasno razdvojiti u tekstu. | srednji | U uslovima prodaje odvojiti: "zakonsko pravo odustajanja" i "dobrovoljna garancija povrata". Ako se garancija nudi, provjeriti da platforma podržava povrat. | da |

### Oblast 4 — Profesionalna etika

| # | Stavka | Nalaz | Rizik | Prijedlog | Pitanje za pravnika |
|---|---|---|---|---|---|
| 4.1 | `08-ponuda.md` red 131 (FAQ 2) | **Nova medicinska tvrdnja bez izvora i bez oznake:** "Mnogi lijekovi za ljude su opasni za pse." Prema CLAUDE.md pravilo 4 svaka medicinska tvrdnja treba izvor ili oznaku *klinička praksa autora*. Tekst je predviđen za prodajnu stranicu. | **visok** | Označiti `ZA RECENZIJU` / *klinička praksa autora* i poslati `medicinski-recenzent` → veterinar; ili ukloniti rečenicu. Vraća se agentu `prodaja`. | ne |
| 4.2 | `06-stranica/index.html` red 161; `08-ponuda.md` red 104, 119–120; `07-marketing.md` red 58; `05-dizajn/prelom.html` red 92, 149 | **Autor nije naveden** nigdje (placeholderi). Prelom (PDF) uopšte nema mjesto za autora ni datum izdanja — samo brend "Digitalni veterinar". Rečenica "Ovaj e-book je napisao veterinar" bez imena je neprovjerljiva tvrdnja. | srednji | Prije objave: ime, titula, (po želji) broj licence/komora autora na landingu, u PDF-u (korica ili impresum strana) i u potpisu mailova; datum izdanja/revizije u PDF-u. Prelom: vraća se agentu `dizajner`. | ne |
| 4.3 | Naziv brenda "Digitalni veterinar" (`index.html` red 15, 186; `prelom.html` red 92) | Naziv može sugerisati da se pruža veterinarska usluga na daljinu. Pravila komora (Srbija, BiH entiteti, HVK) o oglašavanju veterinara i korištenju zvanja razlikuju se. | srednji | Provjeriti s Veterinarskom komorom da li naziv i lično oglašavanje veterinara-autora potpadaju pod pravila o reklamiranju veterinarske djelatnosti. | da |
| 4.4 | `07-marketing.md`, `08-ponuda.md`, `prelom.html` | Nema reklamiranja lijekova na recept, nema doza, nema omalovažavanja kolega (upućuje se na "svog veterinara" i "dežurnu ambulantu"). | nizak (u redu) | Zadržati. | ne |
| 4.5 | `08-ponuda.md` red 142 ("Piši nam"), kontakt u impresumu | Kontakt kanal može dovesti do toga da vlasnici šalju opise slučajeva i traže savjet → rizik dijagnoze na daljinu i prijema podataka o pacijentima. | nizak | Unaprijed pripremljen odgovor: "Ne možemo procijeniti stanje tvog psa na daljinu — zovi svog veterinara ili dežurnu ambulantu." Kontakt ograničiti na pitanja o kupovini. | ne |

### Oblast 5 — Kupovina (uslovi, odustajanje, podaci o prodavcu)

| # | Stavka | Nalaz | Rizik | Prijedlog | Pitanje za pravnika |
|---|---|---|---|---|---|
| 5.1 | `06-stranica/index.html` red 217 (`[PODESITI: impresum / kontakt]`); `08-ponuda.md` (nema podataka o prodavcu) | **Nema podataka o prodavcu/pružaocu** (ime/naziv, adresa, registracija, PIB/JIB, mail). Obavezno za usluge informacionog društva i prodaju na daljinu u sve tri države. Za besplatni landing također treba kontakt rukovaoca podacima. | **visok** | Impresum na landingu, prodajnoj stranici, u PDF-u i mailovima. Prethodno riješiti pravni oblik (odluka vlasnika br. 5 u `08-ponuda.md`). | da |
| 5.2 | `08-ponuda.md` red 34–36, 141–143, 147–162 | **Nema uslova prodaje ni postupka za pravo odustajanja.** Za digitalni sadržaj koji se ne isporučuje na trajnom nosaču, pravo odustajanja od 14 dana prestaje tek ako je isporuka počela uz **prethodnu izričitu saglasnost** kupca i njegovu **potvrdu da gubi pravo odustajanja** (Direktiva 2011/83/EU čl. 16(m); hrvatski ZZP; srpski ZZP — provjeriti da li važi 88/2021 ili novi zakon iz 2026; BiH Zakon o zaštiti potrošača i entitetski propisi). Bez tog kvadratića na naplati kupac zadržava zakonsko pravo odustajanja. Kupac mora dobiti i potvrdu ugovora na trajnom mediju (mail). | **visok** (blokira samo prodaju e-booka, ne besplatni PDF) | Prije prodaje: uslovi prodaje (prodavac, cijena s PDV-om, isporuka, pravo odustajanja i izuzetak, garancija, reklamacije, rješavanje sporova); na naplati neoznačen kvadratić "Tražim isporuku odmah i znam da time gubim pravo odustajanja"; potvrda mailom. Ako se koristi "merchant of record" platforma — provjeriti da njen checkout to pokriva i čiji uslovi važe. | da |
| 5.3 | `08-ponuda.md` red 42–53 (cijene KM/EUR/RSD) | Cijene moraju biti konačne (s PDV-om, ako je prodavac obveznik). Za kupce u Srbiji zakon o zaštiti potrošača traži isticanje cijene u dinarima; RSD iznos je ovdje "okvirni" po kursu. Za Hrvatsku: ako postoji "uvodna cijena", pravilo o najnižoj cijeni u 30 dana (Omnibus). | srednji | Odlučiti valutu po tržištu; na stranici jasno "konačna cijena"; za uvodnu cijenu poštovati stvaran datum (agent to već traži, red 55–56). | da |
| 5.4 | `08-ponuda.md` red 22, 174 (ažuriranja 12 mjeseci) | Obećanje ažuriranja je ugovorna obaveza (u HR i Zakon o određenim aspektima ugovora o isporuci digitalnog sadržaja, NN 110/21 — obaveza ažuriranja). | nizak | Navesti u uslovima prodaje tačno šta znači "ažuriranje" i kako se isporučuje. | ne |

### Oblast 6 — Privatnost ordinacije

| # | Stavka | Nalaz | Rizik | Prijedlog | Pitanje za pravnika |
|---|---|---|---|---|---|
| 6.1 | Sve provjerene datoteke | **Nema podataka iz ordinacije**, imena, prepoznatljivih slučajeva ni fotografija pacijenata. Video skripta izričito isključuje stvarne pacijente (`07-marketing.md` red 164–165). | nizak (u redu) | Zadržati. Kod snimanja videa: ne snimati u ordinaciji gdje se vide kartoni, ekrani softvera, pacijenti ili vlasnici. | ne |

---

## Otvorena pitanja za vlasnika

1. **Ko je rukovalac podacima i prodavac** (fizičko lice, obrt, firma; u kojoj državi)? Od toga zavisi impresum, politika privatnosti, PDV i važeći zakon o zaštiti potrošača (5.1, 2.1, 5.3).
2. **Saglasnost:** jedan kvadratić (PDF + mailovi s ponudom) ili dva odvojena? Preporuka: dva (2.2). Uključiti double opt-in? Preporuka: da (2.3).
3. **Autor:** da li se navode ime, titula i (po želji) broj licence na landingu, u PDF-u i mailovima (4.2)? Da li pitati Komoru o nazivu "Digitalni veterinar" i oglašavanju (4.3)?
4. **E-book:** dobrovoljna garancija povrata 14 dana — da/ne; i uz to kvadratić za gubitak prava odustajanja na naplati (5.2, 3.5).
5. **Servis za mail i naplatu:** koji — da se upiše u politiku privatnosti (prenos podataka u SAD) (2.1, 2.8).
6. **Plaćeni Meta oglasi:** planirani ili ne? Ako da — ponovna provjera teksta i postavki pixela prije pokretanja (3.3).
7. Hoće li se `05-dizajn/prelom.html` ikad objaviti kao web stranica? Ako da — lokalni fontovi obavezno (2.5).

## Nalazi po odgovornom agentu (za orkestratora)

- `marketing`: 1.3 (disclaimer u Mailu 2 i objavama), 2.4 (podnožje mailova + odjava), 3.3 (pri izradi oglasa).
- `prodaja`: 4.1 (tvrdnja bez izvora u FAQ 2), 3.5 i 5.2–5.4 (struktura uslova prodaje — tekst konačno s pravnikom).
- `dizajner`: 1.2 (disclaimer na korici), 2.5 (lokalni fontovi), 4.2 (autor i datum izdanja u PDF-u).
- `graditelj-stranica`: 2.2 (tekst/broj kvadratića saglasnosti — nakon odluke vlasnika), 5.1 i 2.1 (impresum i link na politiku, kad postoje).
- `medicinski-recenzent` → veterinar: 3.1, 4.1.
- Vlasnik: 2.1, 5.1, 5.2 (pravnik), 4.3 (Komora).

## Javni izvori korišteni u provjeri (provjeriti važeće tekstove na dan objave)

- Zakon o zaštiti ličnih podataka BiH, Sl. glasnik BiH 12/25: https://bhas.gov.ba/data/Dokumenti/pdf/Zakon_o_zastiti_licnih_podataka_12-25_BS.pdf
- Status srpskog Zakona o zaštiti potrošača (88/2021; najava novog zakona 2026 — nije potvrđeno): https://www.paragraf.rs/propisi/zakon-o-zastiti-potrosaca-2026.html
- HR Zakon o određenim aspektima ugovora o isporuci digitalnog sadržaja i digitalnih usluga (NN 110/21): https://narodne-novine.nn.hr/clanci/sluzbeni/2021_10_110_1925.html
- Meta ograničenja za health & wellness oglašivače (sekundarni izvori; službena Meta stranica nije pročitana): https://foleyhoag.com/news-and-insights/blogs/security-privacy-and-the-law/2025/january/meta-s-new-advertising-rules-key-considerations-for-health-and-wellness-businesses/ · https://developers.facebook.com/docs/marketing-api/reference/custom-conversion/
- Google Fonts presuda: LG München I, 20.1.2022, 3 O 17493/20 (iz znanja, tekst presude nije ponovo pročitan u ovoj provjeri).

**Ograničenja ove provjere:** tačni članovi zakona o pravu odustajanja za BiH i Srbiju nisu pročitani u originalnom tekstu; Meta pravila su provjerena kroz sekundarne izvore. Zato su stavke 5.2, 5.3 i 3.3 označene za ponovnu provjeru.

## Kriterijumi završetka

- [x] Svih 6 oblasti provjereno.
- [x] Ukupna ocjena rizika (VISOK — objava blokirana) i lista otvorenih pitanja za vlasnika.
