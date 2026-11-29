# CLAUDE.md — projekat Digitalni veterinar

Ovaj dokument je **ustav projekta**. Svaka Claude Code sesija i svaki agent ga čitaju prvi.
Kad se pravila u drugim dokumentima razlikuju od ovih, važi ovaj dokument.

---

## 1. Šta je projekat

**Digitalni veterinar** pravi edukativne digitalne proizvode za vlasnike pasa (kasnije i mačaka)
na jezicima regije (bosanski / srpski / hrvatski, ijekavica kao osnovna varijanta):

- besplatni interaktivni alati (npr. `hitno-ili-moze-cekati.html`),
- besplatni PDF vodiči (lead magneti),
- e-bookovi i kursevi koji se prodaju,
- landing i prodajne stranice, mail sekvence i objave.

Autor i stručni nosilac sadržaja je **veterinar — vlasnik projekta**. AI agenti pripremaju,
provjeravaju i oblikuju sadržaj. **Konačnu stručnu odluku uvijek donosi veterinar.**

## 2. Neprekršiva pravila (važe za svaku sesiju i svakog agenta)

1. **Nijedan medicinski sadržaj se ne objavljuje bez pisanog veterinarskog odobrenja.**
   Postupak je u `docs/odobrenje/SISTEM-ODOBRENJA.md`. AI nikad ne odobrava, ne potpisuje
   i ne popunjava odobrenje umjesto veterinara.
2. **Nema podataka iz veterinarske ordinacije.** Ne tražimo, ne čitamo i ne čuvamo kartone,
   imena vlasnika, brojeve telefona, fotografije pacijenata, račune ni bilo šta iz ordinacijskog
   softvera. Primjeri slučajeva su izmišljeni ili potpuno anonimizirani i označeni kao takvi.
3. **Nema dijagnoze ni terapije na daljinu.** Sadržaj pomaže vlasniku da procijeni hitnost i
   pripremi se za veterinara. Ne navodimo doze lijekova za samostalnu primjenu kod kuće.
4. **Svaka medicinska tvrdnja ima izvor** iz liste odobrenih izvora (odjeljak 5) ili je
   eksplicitno označena kao *klinička praksa autora* i čeka potvrdu veterinara.
5. **`main` grana je javna.** Agenti rade isključivo na radnim granama i nikad ne spajaju
   (merge) na `main`. Spajanje radi samo vlasnik, nakon odobrenja.
6. **Postojeća javna stranica `hitno-ili-moze-cekati.html` se ne mijenja** bez izričitog
   zadatka vlasnika za tu datoteku.
7. **Bez novih eksternih servisa i plaćenih API-ja.** Agenti ne instaliraju programe, ne
   otvaraju naloge, ne aktiviraju pretplate, ne šalju mailove i ne objavljuju na mrežama.
   Pripremaju materijal; objavu radi vlasnik.
8. **Bez lažnih tvrdnji u marketingu:** bez izmišljenih recenzija, brojeva kupaca, "garancija
   izlječenja", lažne hitnosti ("još samo 2 mjesta") i obećanja ishoda liječenja.
9. **Iskreno izvještavanje.** Ako nešto nije urađeno, testirano ili nije sigurno — to se kaže.
10. **Repozitorijum je javan.** Ništa što ne smije biti javno ne ide u commit: kontrolni
    testovi s namjerno pogrešnim ili opasnim savjetima prave se isključivo u privremenom folderu
    sesije (scratchpad) i nikad se ne commituju; u repozitorijum ide samo sažetak rezultata bez
    opasnog teksta. Isto važi za lične podatke, ključeve i lozinke.

## 3. Uloge (agenti)

| Agent (datoteka u `.claude/agents/`) | Uloga |
|---|---|
| `orkestrator` | Master Orchestrator — planira, delegira, prati, organizuje QA. |
| `istrazivac` | Naučno istraživanje i izvori. |
| `pisac` | Vodiči, e-bookovi, tekstovi stranica. |
| `medicinski-recenzent` | Stručna provjera tvrdnji prema izvorima (priprema za veterinara). |
| `lektor` | Jezik, pravopis, ton, terminologija. |
| `dizajner` | Vizuelni identitet, PDF/e-book prelom, grafike. |
| `graditelj-stranica` | HTML landing i SEO stranice. |
| `marketing` | Mail sekvence, objave, oglasi (samo nacrti). |
| `prodaja` | Ponuda, cijene, prodajni lijevak (samo prijedlozi). |
| `qa-kontrola` | Tehnička i završna kontrola kvaliteta. |
| `uskladjenost` | Pravna i etička usklađenost, privatnost, disclaimeri. |
| `programer` | Server aplikacije: nalozi, Stripe (samo test), vaučeri, provjera pristupa (`docs/API.md`). |

**Važno o koordinaciji:** podagenti u Claude Code **ne mogu pozivati druge podagente**.
Koordinaciju radi glavna sesija u ulozi orkestratora (vidi odjeljak 7). Agenti međusobno
"razgovaraju" kroz datoteke u folderu projekta (`projekti/<id>/`).

## 4. Struktura repozitorijuma

```
CLAUDE.md                     ← ovaj dokument
.claude/agents/               ← definicije 12 agenata
.claude/commands/             ← komande za vlasnika (/novi-projekat, /status, ...)
docs/PRIRUCNIK.md             ← korisnički priručnik (bez programiranja)
docs/procesi/                 ← 7 ponovljivih radnih procesa
docs/odobrenje/               ← sistem veterinarskog odobrenja
docs/STATUS-INTEGRACIJA.md    ← šta radi, šta je planirano
predlosci/                    ← obrasci (zadatak, istraživanje, recenzija, odobrenje...)
projekti/<id>/                ← jedan folder po zadatku/proizvodu (radni prostor agenata)
alati/                        ← skripte bez zavisnosti (provjera odobrenja i sl.)
aplikacija/                   ← web aplikacija (server, stranice, zaštićeni sadržaj) — docs/API.md
docs/PONUDA-DECEMBAR-2026.md  ← izvor istine za cijene, proizvode i poruke
hitno-ili-moze-cekati.html    ← postojeća javna stranica (ne dirati bez zadatka)
```

## 5. Izvori za medicinske tvrdnje

**Nivo A (prednost):** recenzirani časopisi (JVECC, JVIM, JAVMA, JSAP, Vet Clinics of North
America), konsenzus izjave i smjernice (ACVIM, WSAVA, RECOVER, AAHA, ISFM), udžbenici
(BSAVA Manuals, Ettinger *Textbook of Veterinary Internal Medicine*, Silverstein & Hopper
*Small Animal Critical Care Medicine*, Plumb's).

**Nivo B:** Merck / MSD Veterinary Manual, Veterinary Information Network (javni dio),
ASPCA Animal Poison Control, Pet Poison Helpline, univerzitetski veterinarski fakulteti.

**Nivo C (samo kontekst, nikad jedini izvor tvrdnje):** stručni blogovi klinika, VCA Hospitals
članci za vlasnike.

**Nije izvor:** forumi, društvene mreže, AI odgovori, prodavci proizvoda, Wikipedia
(može poslužiti samo da se nađe primarni izvor).

Regionalna relevantnost (BiH / Srbija / Hrvatska / CG): babezioza, dirofilarioza,
lišmanijaza, leptospiroza, ujed poskoka, otrovni mamci, toplotni udar — prioritetne teme.

## 6. Jezik i ton

- Osnovna varijanta: **ijekavica**, obraćanje na **ti**, jasno i mirno, bez panike i bez
  umanjivanja ozbiljnosti.
- Kratke rečenice, aktivni glagoli, konkretne radnje ("Zovi veterinara danas").
- Imperativ: *ne daj* (ne "ne daji"), *ne maži*, *ne isteži*.
- Stručni termin + objašnjenje pri prvom pomenu: "torzija želuca (želudac se okrene oko svoje ose)".
- Terminološki rječnik se vodi u `docs/terminologija.md`.

## 7. Kako glavna sesija radi s agentima

Glavna Claude Code sesija **preuzima ulogu orkestratora** kad vlasnik zatraži projekat,
proces ili komandu iz `.claude/commands/`. Tada:

1. Pročita `.claude/agents/orkestrator.md` i odgovarajući proces iz `docs/procesi/`.
2. Otvori folder `projekti/<YYYY-MM-DD-kratki-naziv>/` sa `00-zadatak.md` (iz predloška).
3. Delegira korake agentima kroz Agent alat (`subagent_type` = ime agenta). Ako agent nije
   registrovan u toj sesiji, koristi `general-purpose` agenta s uputom:
   *"Pročitaj `.claude/agents/<ime>.md` i radi isključivo prema toj definiciji."*
4. Nakon svakog koraka provjeri izlaz prema kriterijumima završetka tog agenta i upiše red u
   `projekti/<id>/dnevnik.md`.
5. Zaustavi se na **kapiji veterinarskog odobrenja** i jasno kaže vlasniku šta treba da pregleda.

## 8. Git pravila

- Rad na radnoj grani (npr. `claude/...` ili `projekat/<id>`), commit poruke na našem jeziku.
- Nikad `push` na `main`, nikad `merge` bez vlasnikove izričite poruke.
- Prije commita pokreni `python3 alati/provjeri_odobrenje.py`.

## 9. Definicija "gotovo"

Zadatak je gotov kad: (1) svi izlazi postoje u `projekti/<id>/`, (2) QA izvještaj nema
blokirajućih grešaka, (3) medicinski sadržaj ima status `odobreno` s potpisom veterinara ili je
jasno označen kao `ceka-odobrenje`, (4) vlasniku je dat kratak izvještaj: šta je urađeno,
šta je testirano, šta čeka njega.
