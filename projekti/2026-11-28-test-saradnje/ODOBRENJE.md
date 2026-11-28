---
projekat: 2026-11-28-test-saradnje
status: ceka-odobrenje        # nacrt | ceka-odobrenje | potrebne-izmjene | odbijeno | odobreno
medicinski_sadrzaj: da        # da | ne
za_objavu: ne                 # da = namijenjeno objavi (tada mora biti odobreno)
odobrene_datoteke:
  - 02-nacrt.md =             # otisak upisuje sesija tek nakon odluke veterinara
veterinar:                    # SAMO veterinar / na njegovu doslovnu poruku
datum_odobrenja:
izjava_veterinara:            # doslovan citat poruke "ODOBRAVAM ..."
---

# Veterinarsko odobrenje — TEST saradnje (nije za objavu)

**AI agenti ne popunjavaju polja veterinar, datum_odobrenja, izjava_veterinara i ne
postavljaju status odobreno / odbijeno / potrebne-izmjene.**

## Šta veterinar treba da pregleda
> TEST projekat — sadržaj nije za objavu (`za_objavu: ne`). Odobrenje je **opciono**, kao vježba
> postupka: `/odobri ODOBRAVAM 2026-11-28-test-saradnje — <ime i prezime, titula>`.

1. `02-nacrt.md` — cijeli tekst (~320 riječi)
2. `03-recenzija.md` — odjeljak **„Runda 3 — završna potvrda"** na vrhu: 3 stavke kliničke prakse,
   odluke „javi ili kreni odmah" (ksilitol, grožđe), 3 neslaganja izvora, brojčane vrijednosti,
   pitanje 13 („Ne ostavljaj psa samog" — nema izvora, nije u tekstu)
3. `01-istrazivanje.md` — T01–T12 s doslovnim citatima iz izvora (izvori: Merck, ASPCA,
   Pet Poison Helpline, 6 PubMed radova)

## Odluka veterinara
<Popunjava se tek nakon poruke: ODOBRAVAM / IZMJENE / ODBIJAM>

## Istorija
| Datum | Događaj | Ko |
|---|---|---|
| 2026-11-28 | orkestrator: status `ceka-odobrenje` nakon preporuke recenzenta `spremno-za-veterinara` (runda 3) | orkestrator |
