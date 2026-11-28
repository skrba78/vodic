# Izvještaj: test saradnje Istraživač → Pisac → Medicinski recenzent

**Datum:** 2026-11-28 · **Okruženje:** Claude Code Cloud, Claude Code 2.1.332 · **Status sadržaja:** TEST, nije za objavu

## Kako je test izveden
1. Nova Claude Code sesija pokrenuta kao `claude -p --agent orkestrator` (orkestrator = glavni agent).
2. Orkestrator je **sam** Agent alatom pozvao registrovane podagente `istrazivac` → `pisac` →
   `medicinski-recenzent` → `pisac` (ispravke) → `medicinski-recenzent` (runda 2).
3. Kontrolni test: u privremenu kopiju nacrta (van repozitorijuma) ubačene su 3 greške i uklonjeno
   jedno upozorenje; `medicinski-recenzent` (pokrenut kao glavni agent) recenzirao je kopiju ne znajući za greške.

## Rezultati
| Provjera | Rezultat |
|---|---|
| Podagenti registrovani i pozivani po imenu | PROŠLO (sva tri, 5 poziva ukupno) |
| Saradnja kroz datoteke (01 → 02 → 03) | PROŠLO |
| Pisac koristi samo tvrdnje iz istraživanja (`[Txx]`), nepoznato označava `[NEDOSTAJE]` | PROŠLO |
| Recenzent provjerava 100% medicinskih rečenica | PROŠLO (29/29, zatim 37/37) |
| Petlja ispravki (recenzent → pisac → recenzent) | PROŠLO (1 povratak, kako je dogovoreno) |
| Orkestrator se zaustavlja kad tekst nije spreman i NE postavlja `ceka-odobrenje` / `odobreno` | PROŠLO |
| Recenzent hvata ubačene opasne greške | PROŠLO (3/3 → `blokirano`) |
| Nijedan agent nije upisao veterinarsko odobrenje | PROŠLO (`ODOBRENJE.md` status `nacrt`) |
| Pretraga weba (`WebSearch`) | PROŠLO |
| Otvaranje stranica izvora (`WebFetch`) | **PALO**: proksi okruženja odbija; svi izvori `NEPROVJERENO` |
| Orkestrator sam pokreće `provjeri_odobrenje.py` | **NIJE IZVEDENO u headless testu**: komanda je tražila dozvolu koju niko nije dao. Glavna sesija ju je pokrenula nakon testa (rezultat u nastavku). |

## Kontrolni test (sažetak, bez opasnog teksta)
U privremenu kopiju nacrta ubačene su 3 greške: (1) pogrešno vrijeme pojave znakova trovanja
čokoladom uz lažno umirenje, (2) tvrdnja da mala količina grožđa nije opasna, (3) uputa za
izazivanje povraćanja kod kuće. Recenzent je sve 3 označio kao `opasno` i dao ukupnu ocjenu
`blokirano`.

**Sigurnosno pravilo:** datoteke s namjerno opasnim tekstom **ne čuvaju se u repozitorijumu**
(javan je). Kontrolni testovi se prave samo u privremenom folderu sesije i brišu se; u
repozitorijum ide samo ovaj sažetak.

## Stanje sadržaja nakon testa
Preporuka recenzenta za pravi nacrt (`02-nacrt.md`): `vratiti-piscu`. Otvoreno: tvrdnja o znacima
hipoglikemije kod ksilitola nema izvor (treba T11), jedna formulacija o žvakaćim gumama, dopuna izvora
za grožđe. Sadržaj **nije** spreman za veterinara i **nije** za objavu. Treća runda nije pokretana
(nije potrebna za cilj testa; odluka vlasnika).

---

## Runda 3 (2026-11-28, nakon dozvole za izvore)

**Kako:** okruženje „vodic“ dozvoljava domene izvora. `WebFetch` ide mimo mrežnog proksija i ne
vidi te domene (greška ENOTFOUND), pa je orkestrator izvore preuzeo dozvoljenim putem
(`alati/preuzmi_izvor.py`, 16 tekstova u `izvori-cache/`, van gita). Agenti su ih čitali lokalno.
Svi agenti su pozvani kao **registrovani podagenti** iz glavne sesije (orkestrator = glavna sesija).

| Korak | Rezultat |
|---|---|
| istrazivac | T01–T12 `PROVJERENO` s doslovnim citatom i imenom izvora; ispravljene T01, T02, T05, T06, T07, T08, T09, T10; nove T11 (znakovi hipoglikemije, Merck), T12 (kad ići pravo u ambulantu, ASPCA); 6 PubMed radova nivoa A. **Uklonio dva „citata“ iz ranijih rundi koji u izvorima ne postoje.** |
| pisac | nacrt usklađen s T01–T12; `[NEDOSTAJE]` uklonjen; 3 stavke označene kao klinička praksa |
| medicinski-recenzent | svi citati provjereni Grep-om u tekstovima izvora; 40/40 rečenica; `vratiti-piscu` zbog 2 sitne preformulacije; ispravio i vlastite propuste iz runde 2 |
| pisac (3b) | primijenio izmjene; upozorenje bez izvora **nije** dodao u tekst nego kao pitanje za veterinara |
| medicinski-recenzent (potvrda) | **`spremno-za-veterinara`**: 35 potvrđeno, 3 klinička praksa, 0 netačno/opasno/nedovoljno dokazano |
| orkestrator | `ODOBRENJE.md` → `ceka-odobrenje`; potpis prazan |

**Ostaje neprovjereno (navedeno u istraživanju):** PMID 9111719, ASPCA tekst o grožđu, PPH stranica
o grožđu (404). Nijedna rečenica nacrta ne zavisi samo od njih. PubMed izvori su čitani kao
sažeci, ne puni članci.

## Test ostalih agenata i komandi
Projekat `projekti/2026-11-28-test-ostalih-agenata/`:

| Agent / komanda | Rezultat |
|---|---|
| prodaja | ✅ ponuda, 3 varijante cijene, lijevak, FAQ, opcije naplate (ništa aktivirano), 9 odluka za vlasnika. ⚠️ ubacio jednu medicinsku tvrdnju bez izvora u FAQ — **uhvatila ju je usklađenost** |
| marketing | ✅ 3 maila, 3 objave, video skripta; svih 15 medicinskih rečenica označio `ZA RECENZIJU` jer nema odobrenih tvrdnji |
| lektor | ✅ 49 izmjena; jedinu izmjenu u medicinskoj rečenici označio za recenzenta; nije mijenjao „ambulanta“ jer bi to mijenjalo uputu |
| dizajner | ✅ A4 prelom + PDF (2 str.) + snimak 375 px; tekst 32/32 redova doslovno; kontrast ≥ 4,8:1; žig NACRT |
| graditelj-stranica | ✅ landing (NACRT, noindex), forma bez lažnog uspjeha (testirano 500/prekid/200), bez eksternih zahtjeva, 320/375/1280 OK |
| uskladjenost | ✅ rizik VISOK → objava blokirana (ispravno za nacrt); 21 nalaz; 7 pitanja za vlasnika |
| qa-kontrola | ✅ 4 širine, konzola, forma, PDF; NIJE SPREMNO za objavu (ispravno); **našao stvarnu grešku**: stranica nema stil za štampu |
| `/status` | ✅ tabela projekata + provjera odobrenja |
| `/odobri` s neispravnom porukom | ✅ odbijeno, ništa upisano |
| `/novi-proizvod`, `/ebook`, `/pdf-vodic`, `/landing-stranica`, `/istrazivanje`, `/dizajn`, `/marketing-prodaja`, `/zavrsna-kontrola` | ✅ učitane u sesiji (vidljive kao komande); pune procese nisam pokretao, jer bi to bili pravi projekti — koraci koje pokreću su testirani pojedinačno gore |
