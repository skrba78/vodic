---
projekat: 2026-11-29-interaktivni-vodic
status: ceka-odobrenje        # nacrt | ceka-odobrenje | potrebne-izmjene | odbijeno | odobreno
medicinski_sadrzaj: da        # da | ne
za_objavu: ne                 # da = namijenjeno objavi (tada mora biti odobreno)
odobrene_datoteke:
  - ../../aplikacija/zasticeno/vodic/sadrzaj/psi.json =
  - ../../aplikacija/zasticeno/vodic/sadrzaj/macke.json =
  - 02-nacrt-apoteka.md =
  - 02-nacrt-checklist-frizider.md =  # otisak upisuje sesija tek nakon odluke veterinara
veterinar:                    # SAMO veterinar / na njegovu doslovnu poruku
datum_odobrenja:
izjava_veterinara:            # doslovan citat poruke "ODOBRAVAM ..."
---

# Veterinarsko odobrenje — Proizvod 2 — Dr. Škrbić Vet interaktivni veterinarski vodič (49 EUR): medicinski sadržaj

**AI agenti ne popunjavaju polja veterinar, datum_odobrenja, izjava_veterinara i ne
postavljaju status odobreno / odbijeno / potrebne-izmjene.**

## Šta veterinar treba da pregleda
1. **Psi**: `aplikacija/zasticeno/vodic/sadrzaj/psi.json` (kopija javnog alata + 21 neophodna ispravka) —
   `03-recenzija-psi.md` (Runda 2 — potvrda, lista za veterinara)
2. **Mačke**: `aplikacija/zasticeno/vodic/sadrzaj/macke.json` (iz `02-nacrt-macke.md`) — `03-recenzija-macke-apoteka.md` (Runda 2)
3. **Apoteka**: `02-nacrt-apoteka.md` · **Checklist za frižider**: `02-nacrt-checklist-frizider.md`
4. Otvorena pitanja: `06-vodic.md` (odjeljci „Ispravke runda 1“ i „Mačke: prenos“)
> Plaćeni sadržaj — samo lokalno / privatni repozitorijum. Javni `hitno-ili-moze-cekati.html` NIJE dio ovog odobrenja.

## Odluka veterinara
<Popunjava se tek nakon poruke: ODOBRAVAM / IZMJENE / ODBIJAM>

## Istorija
| Datum | Događaj | Ko |
|---|---|---|
| 2026-11-29 | orkestrator: `ceka-odobrenje` (psi: spremno-za-veterinara r2; mačke/apoteka/checklist: spremno-za-veterinara r2) | orkestrator |
