---
description: Upis odluke veterinara (ODOBRAVAM / IZMJENE / ODBIJAM) za projekat
argument-hint: ODOBRAVAM <id> — <ime i prezime, titula>
---

Ovu komandu pokreće isključivo vlasnik-veterinar. Pročitaj `docs/odobrenje/SISTEM-ODOBRENJA.md`.

Doslovna poruka vlasnika: $ARGUMENTS

1. Ako poruka ne počinje tačno sa `ODOBRAVAM`, `IZMJENE` ili `ODBIJAM` i ne sadrži postojeći
   ID projekta — ne upisuj ništa, objasni ispravan oblik i stani.
2. Za `ODOBRAVAM` poruka mora sadržati ime veterinara; ako ga nema, pitaj i stani.
3. Prikaži vlasniku listu datoteka koje odobrava (iz `odobrene_datoteke`) i pitaj
   "Potvrđuješ li odobrenje ovih datoteka u trenutnoj verziji? (da/ne)". Upiši tek nakon "da".
4. Za `ODOBRAVAM`: izračunaj otiske (`python3 alati/provjeri_odobrenje.py --otisci projekti/<id>`),
   upiši ih, postavi `status: odobreno`, `veterinar`, `datum_odobrenja` (današnji),
   `izjava_veterinara` = doslovna poruka iz ove komande, i red u Istoriju.
   Za `IZMJENE` / `ODBIJAM`: postavi `potrebne-izmjene` / `odbijeno` i upiši komentar.
5. Pokreni `python3 alati/provjeri_odobrenje.py` i prikaži rezultat.
6. Ne spajaj na `main` i ništa ne objavljuj. Podsjeti vlasnika da je objava njegov korak na GitHubu.
