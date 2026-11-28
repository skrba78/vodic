# Proces 00 — Kompletan proizvod iz jedne teme

**Ulaz:** jedna tema od vlasnika, npr. *„Babezioza kod pasa“*.
**Izlaz:** e-book (PDF), besplatni PDF vodič, landing stranica i marketinški paket, sve u jednom
projektnom folderu, s jednim mjestom za veterinarsko odobrenje.
**Komanda:** `/novi-proizvod <tema>`

## Faze i kapije

```
 TEMA ─► [A] Plan ─► [B] Istraživanje ─► [C] Tekstovi ─► [D] Recenzija ─► [E] Lektura
          │ K1                                                   │
          ▼                                                      ▼
     vlasnik potvrđuje plan                       ★ KAPIJA V: veterinarsko odobrenje ★
                                                                 │
           [F] Dizajn + PDF ─► [G] Landing stranica ─► [H] Marketing ─► [I] Usklađenost + QA
                                                                 │
                                                  K3: vlasnik pregleda i spaja na main
```

| Faza | Agent(i) | Izlaz | Kapija |
|---|---|---|---|
| A Plan | orkestrator + prodaja | `00-zadatak.md`: publika, sadržaj e-booka, ideja PDF vodiča, ponuda | **K1: vlasnik potvrđuje plan** |
| B Istraživanje | istrazivac | `01-istrazivanje.md` (jedna baza tvrdnji za SVE materijale) | recenzent provjerava kompletnost |
| C Tekstovi | pisac | `02-ebook.md`, `02-pdf-vodic.md`, `02-landing-tekst.md` | sve medicinske rečenice `[Txx]` |
| D Recenzija | medicinski-recenzent | `03-recenzija.md` (sva tri teksta) | `spremno-za-veterinara` |
| E Lektura | lektor | lektorisani tekstovi, `04-lektura.md` | — |
| **V** | **veterinar** | `ODOBRENJE.md` = `odobreno` (otisci svih tekstova) | **jedina medicinska odluka** |
| F Dizajn | dizajner | `05-dizajn/` korice, prelom e-booka i PDF-a | QA kontrast/štampa |
| G Stranica | graditelj-stranica | `06-stranica/` | QA |
| H Marketing | marketing + prodaja | `07-marketing.md`, `08-ponuda.md` | samo odobrene tvrdnje |
| I Kontrola | uskladjenost + qa-kontrola | `09-uskladjenost.md`, `10-qa.md` | `SPREMNO` |
| K3 | **vlasnik** | pull request → merge | **objava** |

## Pravila redoslijeda
- Jedna baza tvrdnji (`01-istrazivanje.md`) za sve materijale: e-book, PDF, stranica i objave
  govore isto, jer koriste iste `[Txx]`.
- Lektura ide **prije** kapije V, a poslije kapije V se medicinski tekst ne mijenja (otisak bi
  pao). Dizajn i stranica samo preuzimaju odobren tekst.
- Ako se poslije kapije V ipak mora promijeniti medicinska rečenica, status se vraća na
  `ceka-odobrenje` i veterinar ponovo odobrava.
- Orkestrator te zove samo na **K1**, **V** i **K3**, plus pitanja koja samo ti možeš riješiti
  (klinička praksa, cijena, naplata).

## Orijentacioni obim za tebe
- K1: 5 minuta (potvrda plana)
- V: 30–90 minuta (čitanje teksta i liste za veterinara)
- K3: 10 minuta (pregled PDF-a i stranice, merge)
