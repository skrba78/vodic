# Status: šta stvarno radi, a šta je planirano

Stanje provjereno 2026-11-28 u Claude Code Cloud okruženju (Claude Code 2.1.332).

## ✅ Funkcionalno i provjereno

| Element | Kako je provjereno |
|---|---|
| 11 podagenata u `.claude/agents/` | Nova Claude Code sesija u ovom repozitorijumu je izlistala svih 11 (`istrazivac`, `pisac`, `medicinski-recenzent`, `orkestrator`, `lektor`, `dizajner`, `graditelj-stranica`, `marketing`, `prodaja`, `qa-kontrola`, `uskladjenost`) uz ugrađene agente. |
| Orkestrator kao glavna sesija | `claude -p --agent orkestrator ...` je pokrenuo orkestratora koji je Agent alatom pozvao `istrazivac` → `pisac` → `medicinski-recenzent` (vidi test u `projekti/2026-11-28-test-saradnje/`). |
| Saradnja kroz datoteke | Svaki agent je čitao izlaz prethodnog (`01` → `02` → `03`) i koristio iste ID-jeve tvrdnji. |
| Provjera odobrenja | `alati/provjeri_odobrenje.py` testiran na 5 scenarija: ispravno odobreno (OK), izmijenjeno nakon odobrenja (BLOKADA), za objavu bez odobrenja (BLOKADA), "odobreno" bez imena veterinara (BLOKADA), čeka odobrenje (PAŽNJA). |
| Komande `/ebook`, `/pdf-vodic`, `/landing-stranica`, `/istrazivanje`, `/dizajn`, `/marketing-prodaja`, `/zavrsna-kontrola`, `/status`, `/odobri` | Datoteke postoje u `.claude/commands/`; učitavaju se na početku nove sesije. |

## ⚠️ Važna ograničenja (kako Claude Code radi)

1. **Podagent ne može pozvati drugog podagenta.** Zato orkestrator radi kao **glavna sesija**:
   - u cloud sesiji: glavna sesija preuzima ulogu orkestratora (pravilo u `CLAUDE.md`, komande);
   - iz terminala: `claude --agent orkestrator`.
   Ako bi se orkestrator pozvao kao podagent, ne bi mogao delegirati.
2. **Agenti se učitavaju na početku sesije.** Izmjena agenta važi tek u novoj sesiji.
   (U sesiji u kojoj su napravljeni, poziv `istrazivac` je vratio "not found".)
   Rezervni put: `general-purpose` agent koji pročita definiciju iz `.claude/agents/<ime>.md`.
3. **Odobrenje je proceduralno, ne kriptografsko** (vidi `docs/odobrenje/SISTEM-ODOBRENJA.md`, odjeljak 7).
   Stvarna posljednja kapija je tvoje ručno spajanje na `main`.
4. **Pretraga weba:** u testu je `WebSearch` radio, a `WebFetch` (otvaranje stranica izvora,
   npr. merckvetmanual.com, pubmed) **odbija mrežni proksi okruženja**. Posljedica: istraživač i
   recenzent provjeravaju izvore samo preko sažetaka pretrage, pa su svi linkovi `NEPROVJERENO`.
   Rješenje (tvoja odluka): dozvoliti te domene u mrežnim postavkama cloud okruženja.
5. **Dozvole za komande:** u automatskom (headless) pokretanju orkestrator nije mogao pokrenuti
   `provjeri_odobrenje.py` bez dozvole. U interaktivnoj sesiji Claude će tražiti tvoju potvrdu.
   Trajnu dozvolu (`.claude/settings.json`) nisam dodao, jer izmjenu dozvola treba da odobriš ti.

Detaljan izvještaj testa: `projekti/2026-11-28-test-saradnje/IZVJESTAJ-TESTA.md`.

## 🟡 Dostupno, ali zahtijeva tvoju odluku (nije aktivirano)

| Integracija | Status | Šta treba |
|---|---|---|
| Canva (dizajner) | Konektor je povezan u tvom claude.ai nalogu; alati su navedeni u `dizajner.md` | Koristi se samo kad u zadatku piše "Canva: da". Radi u tvom Canva nalogu. |
| Playwright (QA, dizajner) | Već instaliran u cloud okruženju; korišten za snimke ekrana | Ništa. Lokalno na tvom računaru ga nema dok se ne instalira. |
| GitHub pull requestovi | Rade kroz GitHub konektor | Agent otvara PR samo kad ti to izričito tražiš. |

## ⏳ Planirano (nije napravljeno)

| Planirano | Zašto još nije |
|---|---|
| Zaštita `main` grane na GitHubu (obavezno odobrenje PR-a) | Podešava vlasnik u GitHub Settings → Branches; ne mijenjamo podešavanja repozitorijuma bez tebe. |
| GitHub Actions: automatska `provjeri_odobrenje.py` + QA na svaki PR | Troši GitHub Actions minute; čeka tvoju odluku. |
| Servis za mail listu (Mailerlite/Brevo/…) | Eksterni servis, zabranjen u fazi 0. |
| Naplata (platni servis) | Eksterni servis, zabranjen u fazi 0. |
| Objavljivanje stranica (GitHub Pages ili hosting) | Nije dozvoljeno bez tvoje odluke. |
| Analitika posjeta | Eksterni servis + pitanje privatnosti. |
| Automatsko zakazivanje objava na mrežama | Eksterni servis; agenti prave samo nacrte. |
| Zakazani (periodični) zadaci agenata | Moguće kroz Claude Code scheduled tasks; nije potrebno u fazi 0. |
