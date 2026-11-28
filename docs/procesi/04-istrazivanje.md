# Proces 04 — Naučno istraživanje i provjera medicinskih tvrdnji

Koristi se samostalno (npr. "provjeri sve tvrdnje u postojećem vodiču") ili kao dio procesa 01–03.

## Koraci
| # | Agent | Ulaz | Izlaz |
|---|---|---|---|
| 1 | orkestrator | pitanje ili postojeći tekst | `00-zadatak.md` (opseg: koje tvrdnje / koja tema) |
| 2 | istrazivac | zadatak (+ tekst) | `01-istrazivanje.md`: atomične tvrdnje `T01…` s izvorima |
| 3 | medicinski-recenzent | tekst + istraživanje | `03-recenzija.md`: status svake tvrdnje |
| 4 | orkestrator | recenzija | sažetak za veterinara: šta je potvrđeno, sporno, opasno |
| 5 | **KAPIJA V** | sažetak | odluka veterinara po spornim tvrdnjama |

## Provjera postojećeg teksta (npr. `hitno-ili-moze-cekati.html`)
1. Istraživač izvuče sve medicinske tvrdnje iz teksta (bez mijenjanja datoteke) i dodijeli ID.
2. Za svaku traži izvor; recenzent daje status.
3. Rezultat je lista za veterinara i prijedlog izmjena — izmjena same stranice je poseban zadatak.

## Hijerarhija dokaza
Konsenzus/smjernica > sistematski pregled > prospektivna studija > retrospektivna studija >
udžbenik > priručnik (Merck) > mišljenje stručnjaka > klinička praksa autora.
Detalji izvora: `CLAUDE.md` odjeljak 5.

## Pravilo
Bez izvora → `nedovoljno-dokazano` ili `klinicka-praksa`. Nikad izmišljen citat.
