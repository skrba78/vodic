---
projekat: 2026-11-29-bonus-praznici
status: ceka-odobrenje        # nacrt | ceka-odobrenje | potrebne-izmjene | odbijeno | odobreno
medicinski_sadrzaj: da        # da | ne
za_objavu: ne                 # da = namijenjeno objavi (tada mora biti odobreno)
odobrene_datoteke:
  - 02-nacrt-pdf.md =
  - 02-nacrt-scenariji.md =
  - 02-nacrt-checklista.md =  # otisak upisuje sesija tek nakon odluke veterinara
veterinar:                    # SAMO veterinar / na njegovu doslovnu poruku
datum_odobrenja:
izjava_veterinara:            # doslovan citat poruke "ODOBRAVAM ..."
---

# Veterinarsko odobrenje — Decembarski bonus „Praznici bez opasnosti“

**AI agenti ne popunjavaju polja veterinar, datum_odobrenja, izjava_veterinara i ne
postavljaju status odobreno / odbijeno / potrebne-izmjene.**

## Šta veterinar treba da pregleda
1. `02-nacrt-pdf.md` (PDF, 12 strana), `02-nacrt-scenariji.md` (10 scenarija), `02-nacrt-checklista.md`
2. `03-recenzija.md` — odjeljak „Runda 2“ na vrhu + lista za veterinara (odluke semafora označene
   kao klinička praksa, brojčane vrijednosti, 4 preostala [NEDOSTAJE])
3. Nakon odobrenja: dizajn PDF-a i checkliste, scenariji u aplikaciju (/bonus/), uključenje bonusa na stranici.
> Plaćeni sadržaj — datoteke se čuvaju samo lokalno / u privatnom repozitorijumu.

## Odluka veterinara
<Popunjava se tek nakon poruke: ODOBRAVAM / IZMJENE / ODBIJAM>

## Istorija
| Datum | Događaj | Ko |
|---|---|---|
| 2026-11-29 | orkestrator: `ceka-odobrenje` nakon `spremno-za-veterinara` (recenzent, runda 2) | orkestrator |
