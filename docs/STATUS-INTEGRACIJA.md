# Status: šta stvarno radi, a šta je planirano

Stanje provjereno 2026-11-28 u Claude Code Cloud okruženju (Claude Code 2.1.332), okruženje **vodic**.

## ✅ Funkcionalno i provjereno

| Element | Kako je provjereno |
|---|---|
| 11 podagenata u `.claude/agents/` | Nova Claude Code sesija u ovom repozitorijumu je izlistala svih 11 (`istrazivac`, `pisac`, `medicinski-recenzent`, `orkestrator`, `lektor`, `dizajner`, `graditelj-stranica`, `marketing`, `prodaja`, `qa-kontrola`, `uskladjenost`) uz ugrađene agente. |
| Orkestrator kao glavna sesija | `claude -p --agent orkestrator ...` je pokrenuo orkestratora koji je Agent alatom pozvao `istrazivac` → `pisac` → `medicinski-recenzent` (vidi test u `projekti/2026-11-28-test-saradnje/`). |
| Saradnja kroz datoteke | Svaki agent je čitao izlaz prethodnog (`01` → `02` → `03`) i koristio iste ID-jeve tvrdnji. |
| Provjera odobrenja | `alati/provjeri_odobrenje.py` testiran na 5 scenarija: ispravno odobreno (OK), izmijenjeno nakon odobrenja (BLOKADA), za objavu bez odobrenja (BLOKADA), "odobreno" bez imena veterinara (BLOKADA), čeka odobrenje (PAŽNJA). |
| Svih 11 agenata u praksi | Svaki je odradio stvarni zadatak u testnim projektima (vidi `projekti/2026-11-28-test-saradnje/IZVJESTAJ-TESTA.md`). |
| Pristup izvorima | Okruženje „vodic“ (20 domena). Preuzimanje kroz proksi `alati/preuzmi_izvor.py` — testirano na 16 izvora (Merck, ASPCA, Pet Poison Helpline, PubMed API). |
| Komande `/ebook`, `/pdf-vodic`, `/landing-stranica`, `/istrazivanje`, `/dizajn`, `/marketing-prodaja`, `/zavrsna-kontrola`, `/status`, `/odobri`, `/novi-proizvod` | Učitane u sesiji; `/status` i odbijanje neispravnog `/odobri` testirani. |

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
4. **Otvaranje izvora:** `WebFetch` ide **mimo** mrežnog proksija i ne vidi domene dozvoljene u
   okruženju (ENOTFOUND). Rješenje: orkestrator preuzima izvore skriptom `alati/preuzmi_izvor.py`
   kroz proksi (radi), a agenti ih čitaju iz `izvori-cache/` (van gita, autorska prava).
   Sajtovi s vlastitom bot-zaštitom (AAHA, IVIS, Wiley, AVMA, Europe PMC, UC Davis) vraćaju 403 —
   ne zaobilazimo; koristimo PubMed sažetke.
5. **Dozvole za komande:** u automatskom (headless) pokretanju orkestrator nije mogao pokrenuti
   `provjeri_odobrenje.py` bez dozvole. Prijedlog tačnih dozvola je u `docs/PODESAVANJA.md`,
   korak 2 — čeka tvoje odobrenje.
6. **Repozitorijum je javan:** sve na granama je vidljivo na github.com. Opasan testni sadržaj se
   zato nikad ne commituje (pravilo 10); Pages ne objavljuje interne foldere (`_config.yml`).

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
| Zaštita `main` grane na GitHubu | Upute korak po korak: `docs/PODESAVANJA.md`, korak 3 — radi vlasnik. |
| GitHub Actions: automatska `provjeri_odobrenje.py` + QA na svaki PR | Troši GitHub Actions minute; čeka tvoju odluku. |
| Servis za mail listu (Mailerlite/Brevo/…) | Eksterni servis, zabranjen u fazi 0. |
| Naplata (platni servis) | Eksterni servis, zabranjen u fazi 0. |
| Objavljivanje stranica (GitHub Pages ili hosting) | Nije dozvoljeno bez tvoje odluke. |
| Analitika posjeta | Eksterni servis + pitanje privatnosti. |
| Automatsko zakazivanje objava na mrežama | Eksterni servis; agenti prave samo nacrte. |
| Zakazani (periodični) zadaci agenata | Moguće kroz Claude Code scheduled tasks; nije potrebno u fazi 0. |
