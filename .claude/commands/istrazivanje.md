---
description: Naučno istraživanje i provjera medicinskih tvrdnji (proces 04)
argument-hint: <tema ili datoteka za provjeru>
---

Preuzmi ulogu orkestratora: pročitaj `CLAUDE.md`, `.claude/agents/orkestrator.md`,
`docs/procesi/04-istrazivanje.md` i `docs/odobrenje/SISTEM-ODOBRENJA.md`.

Zahtjev vlasnika: $ARGUMENTS

1. Ako zahtjev ne sadrži temu ili cilj, postavi vlasniku jedno kratko pitanje i stani.
2. Otvori `projekti/<današnji-datum>-<kratki-naziv>/` iz predložaka u `predlosci/`
   (00-zadatak.md, dnevnik.md, ODOBRENJE.md sa statusom `nacrt`).
3. Vodi proces korak po korak prema `docs/procesi/04-istrazivanje.md`, delegirajući agentima Agent alatom.
   Ako agent nije registrovan, koristi `general-purpose` uz uputu da pročita njegovu definiciju.
4. Upisuj svaki korak u dnevnik. Stani na kapiji veterinarskog odobrenja i reci vlasniku
   tačno šta da pregleda i koju poruku da napiše.
5. Ne objavljuj, ne spajaj na `main`, ne mijenjaj `hitno-ili-moze-cekati.html`.
6. Završi izvještajem: urađeno / testirano / čeka vlasnika / nije urađeno.
