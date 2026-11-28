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
