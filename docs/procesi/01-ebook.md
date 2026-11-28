# Proces 01 — Profesionalni veterinarski e-book

**Cilj:** stručno tačan, čitljiv e-book (obično 30–80 strana) za vlasnike, spreman za prodaju.
**Trajanje (orijentaciono):** 3–6 radnih sesija + vrijeme veterinara za pregled.

## Koraci
| # | Agent | Ulaz | Izlaz | Kriterijum prelaska |
|---|---|---|---|---|
| 1 | orkestrator | zahtjev vlasnika | `00-zadatak.md` (tema, publika, obim, poglavlja okvirno) | vlasnik potvrdio temu i obim |
| 2 | istrazivac | `00-zadatak.md` | `01-istrazivanje.md` (po poglavljima: `T-P1-01`…) | tvrdnje s izvorima za svako poglavlje |
| 3 | pisac | istraživanje | `02-sadrzaj.md` — sadržaj (TOC) s ciljem svakog poglavlja | **vlasnik potvrđuje sadržaj** |
| 4 | pisac | potvrđen TOC | `02-nacrt.md` (ili `02-nacrt/poglavlje-NN.md`) | sve tvrdnje označene |
| 5 | medicinski-recenzent | nacrt + istraživanje | `03-recenzija.md` | `spremno-za-veterinara` (inače nazad na 4, max 2 kruga) |
| 6 | **KAPIJA V** | nacrt + recenzija | `ODOBRENJE.md` = `odobreno` | doslovna poruka veterinara |
| 7 | lektor | odobren tekst | lektorisan tekst + `04-lektura.md` | izmjene u medicinskim rečenicama → nazad na kapiju V (otisak se mijenja) |
| 8 | dizajner | finalni tekst | `05-dizajn/` (korice, prelom HTML→PDF) | QA kontrast i štampa |
| 9 | uskladjenost | sve | `09-uskladjenost.md` | bez visokih rizika |
| 10 | qa-kontrola | sve | `10-qa.md` | `SPREMNO` |
| 11 | orkestrator | sve | izvještaj vlasniku | — |

> Napomena za korak 7: ako lektor dira medicinske rečenice nakon odobrenja, otisak se mijenja i
> skripta to blokira. Zato se preporučuje redoslijed: lektura **prije** kapije V, a nakon kapije
> samo dizajn. Orkestrator bira redoslijed 5 → 7 → 6 kad je to moguće.

## Obavezni elementi e-booka
Naslovna, impresum (autor, kvalifikacija, datum stručne provjere, verzija), disclaimer, sadržaj,
uvod "kako koristiti", poglavlja po šemi *šta vidiš → šta radiš → šta ne radiš → kada je hitno*,
kontrolne liste za štampu, pojmovnik, lista izvora, "kada odmah zvati veterinara" na jednoj strani.

## Standardi
Sve tvrdnje `[Txx]` odobrene; nema doza za samostalnu primjenu; kontrast ≥ 4,5:1; čitljivo crno-bijelo.
