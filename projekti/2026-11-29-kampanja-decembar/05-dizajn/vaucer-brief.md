# Brief: PDF poklon-vaučer

- **Šablon:** `aplikacija/sablon/vaucer.html`
- **Primjer (izmišljeni podaci, žig „PRIMJER“):** `05-dizajn/vaucer-primjer.pdf`, `05-dizajn/vaucer-primjer.png`
- Status: dizajn je gotov, čeka QA (`qa-kontrola`) i provjeru usklađenosti (`uskladjenost`).

## Format: A4 uspravno (210 × 297 mm), jedna strana
- Kupci vaučer najčešće štampaju kod kuće ili na poslu, a tamo je papir A4. A4 PDF se štampa 1 : 1, bez skaliranja i bez ručnog podešavanja štampača. A5 položeno bi se na A4 papiru štampalo umanjeno ili s velikim praznim rubom.
- Sav obavezni sadržaj (lična poruka do 300 znakova, kod, tri koraka, sadržaj vodiča, bonus blok, napomena) staje na A4 s dovoljno praznog prostora oko elemenata, pa vaučer izgleda premium, a ne natrpano. Na A5 bi taj sadržaj tražio sitan font.
- Raspored: certifikatski dvostruki okvir; tamno zaglavlje s brendom; veliki serifni naslov „Poklon“; poruka kampanje; proizvod; primalac i poruka; „nalaz“ kupon s kodom (isprekidani rub, makaze i zarezi, prema potpisu dizajna iz `docs/dizajn-sistem.md`); koraci aktivacije i sadržaj vodiča u dvije kolone; bonus slot; podnožje s glavnom porukom i napomenom.
- Kad je sadržaj kraći, blokovi se ravnomjerno rasporede po listu (`justify-content: space-between`).

## Placeholderi i ponašanje
| Placeholder | Ponašanje |
|---|---|
| `{{IME_PRIMAOCA}}` | Kad je prazno, red „Za:“ se ne prikazuje. Server ostavlja `.primalac__ime` potpuno prazan (bez razmaka) **ili** dodaje klasu `primalac--prazno` na `.primalac` (pouzdanije). |
| `{{PORUKA}}` | Do 300 znakova. Navodnici „…“ se dodaju kroz CSS. Prazno: `.poruka:empty` ili klasa `poruka--prazno`. |
| `{{KOD}}` | JetBrains Mono Bold 25 pt, s razmakom između slova. Nula je široka i ima tačku, pa se razlikuje od slova; Crockford alfabet ionako nema I, L, O ni U. |
| `{{BONUS_BLOK}}` | Ubacuje se kao sirovi HTML. Prazan slot se ne prikazuje (`.bonus-slot:empty`), pa server ne smije ostaviti ni razmak. Za sadržaj su pripremljeni stilovi `h3` i `p`. Test s 2 reda staje na stranu; duži blok nije testiran. |
| ostali | Server ih HTML-escapea. Duga adresa za aktivaciju se lomi (`overflow-wrap: anywhere`). |

**Testirano** (Playwright, Chromium, `page.pdf`, `preferCSSPageSize`):
1. primjer;
2. stres-test: poruka od 295 znakova sa č ć š ž đ Č Ć Š Ž Đ, ime od 42 znaka, duga adresa i bonus blok. Sve staje na jednu A4 stranu, bez prelijevanja;
3. prazno ime i prazna poruka;
4. širina telefona od 375 px, bez horizontalnog skrola (za pregled vaučera na ekranu postoji poseban mobilni raspored).

Svaki PDF ima 1 stranu formata A4, a fontovi su ugrađeni (pdffonts).

## Boje (tokeni iz dizajn sistema) i kontrast (WCAG)
| Tekst / pozadina | Odnos |
|---|---|
| tinta #16232B / bijela | 16,0 : 1 |
| tinta / papir #F4F2EE (kupon) | 14,3 : 1 |
| siva **#56646B** (potamnjena, kao u dizajn sistemu) / bijela | 6,1 : 1 |
| siva #56646B / papir | 5,5 : 1 |
| bijela / noc #0E1F29 (zaglavlje) | 16,8 : 1 |
| kost #C3D2D8 / noc | 10,9 : 1 |

Zelena (#2C6E52) služi samo kao ukrasna ivica bonus bloka, ne kao boja teksta. Narandžasta i crvena iz nivoa hitnosti se ne koriste. Žig u primjeru je crven s prozirnošću 20 %.

**Crno-bijela štampa:** nijedna informacija ne zavisi od boje. Hijerarhiju nose veličina, debljina, okviri, brojevi u krugovima i romb-oznake. Provjereno na sivoj verziji PNG-a. `print-color-adjust: exact` je uključen. Zaglavlje je tamno, ali zauzima samo oko 9 % lista.

## Fontovi (svi lokalni, bez eksternih resursa)
| Uloga | Stack | Licenca |
|---|---|---|
| Naslovi, poruka | Caladea → Liberation Serif → DejaVu Serif | Caladea: Apache 2.0; Liberation: OFL 1.1 |
| Tekst | Carlito → Inter → Liberation Sans → DejaVu Sans | Carlito: OFL 1.1; Inter: OFL 1.1 |
| Kod, oznake | JetBrains Mono → DejaVu Sans Mono → Liberation Mono | JetBrains Mono: OFL 1.1 |

- Carlito je ispred Intera namjerno. Inter je ovdje instaliran kao OTF (CFF), a Chromium ga u PDF ugrađuje kao Type 3 font, koji je slabiji za štampu i pretragu teksta. TrueType fontovi se ugrađuju kao CID TrueType.
- Znak makaza (✂) dolazi iz DejaVu Sans.
- **Uslov za server:** ovi fontovi moraju biti instalirani i na serveru koji generiše PDF (paketi `fonts-crosextra-carlito`, `fonts-crosextra-caladea`, `fonts-jetbrains-mono`, `fonts-dejavu`). Bez njih se koristi rezervni font iz stacka, a izgled se mijenja.
- Slike: nema ih. Sva grafika je CSS (okvir, znak +, romb, zarezi kupona).

## Otvorena pitanja za orkestratora / usklađenost
1. **Sadržaj vodiča na vaučeru** je naveden doslovno prema zadatku: „Interaktivni vodič za pse i mačke, Procjena hitnosti…, Checklist za frižider, Vodič za kućnu apoteku“. Prema `docs/PONUDA-DECEMBAR-2026.md` (odjeljak 3) dijelovi koji nisu završeni i odobreni (npr. vodič za mačke) ne smiju se oglašavati kao dostupni. Treba odluka o formulaciji, npr. „Vodič uključuje (dijelovi se objavljuju postepeno)“. Tekst nisam mijenjao.
2. Mala oznaka „Za tebe“ iznad naziva proizvoda je dizajnerska oznaka koju sam dodao ja. Lektor ili vlasnik je mogu ukloniti ili zamijeniti.
3. Bonus blok u primjeru je prazan, jer se bonus ne oglašava dok nije odobren.
4. Datumi i rok važenja u primjeru su izmišljeni. Stvarni rok važenja koda još nije definisan u ponudi.
5. Znak „+“ u krugu je privremeni generički znak, ne logo. Ako postoji logo brenda, ubacuje se kao inline SVG.

## Generisanje primjera
Primjer je napravljen jednokratnom skriptom u privremenom folderu sesije, koja nije u repozitorijumu. Skripta zamijeni placeholdere izmišljenim podacima i ubaci žig samo u kopiju. Šablon nema žig. Kod u primjeru: `DSV-PRIM-JER0-0000`. Primalac „Đurđa Čolić-Šećerović“ je izmišljena osoba.
