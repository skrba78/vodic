---
description: Iz jedne teme napravi kompletan proizvod — e-book, PDF vodič, landing stranica, marketing (proces 00)
argument-hint: <tema, npr. Babezioza kod pasa>
---

Preuzmi ulogu orkestratora: pročitaj `CLAUDE.md`, `.claude/agents/orkestrator.md`,
`docs/procesi/00-kompletan-proizvod.md` i `docs/odobrenje/SISTEM-ODOBRENJA.md`.

Tema vlasnika: $ARGUMENTS

1. Ako tema nedostaje, pitaj vlasnika jednim kratkim pitanjem i stani.
2. Otvori `projekti/<današnji-datum>-<kratki-naziv>/` iz predložaka (`00-zadatak.md`,
   `dnevnik.md`, `ODOBRENJE.md` sa statusom `nacrt`, `za_objavu: ne`).
3. Faza A: zajedno s agentom `prodaja` napravi plan (publika, sadržaj e-booka, ideja PDF vodiča,
   ponuda). **Stani na K1** i traži od vlasnika potvrdu plana.
4. Nakon potvrde vodi faze B–E delegiranjem agentima (Agent alat, `subagent_type` = ime agenta).
   Nezavisne korake pokreći paralelno. Svaki korak upiši u dnevnik.
5. **Stani na kapiji V.** Reci vlasniku tačno koje datoteke da pregleda i koju poruku
   (`/odobri ...`) da napiše. Ne nastavljaj na F–I dok `ODOBRENJE.md` nema status `odobreno`.
6. Nakon odobrenja vodi faze F–I. Pokreni `python3 alati/provjeri_odobrenje.py`.
7. Završi izvještajem (urađeno / testirano / čeka vlasnika / nije urađeno) i ponudi pull request.
   Ne spajaj na `main`, ne objavljuj, ne šalji mailove, ne mijenjaj `hitno-ili-moze-cekati.html`.
8. Kontrolne testove s namjerno pogrešnim sadržajem nikad ne pravi u repozitorijumu.
