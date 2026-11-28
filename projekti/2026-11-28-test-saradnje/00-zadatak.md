# Zadatak: TEST saradnje — mini-vodič "Pas je pojeo ksilitol, grožđe ili čokoladu"

- **ID projekta:** 2026-11-28-test-saradnje
- **Proces:** 04-istrazivanje + skraćeni 03-pdf-vodic (samo koraci istraživanje → pisanje → recenzija)
- **Naručio:** vlasnik projekta (test infrastrukture, faza 0)
- **Datum:** 2026-11-28

## Cilj
Provjeriti da istraživač, pisac i medicinski recenzent stvarno sarađuju kroz datoteke:
istraživač daje tvrdnje s izvorima, pisac piše samo iz njih (oznake [Txx]), recenzent
provjerava svaku tvrdnju i priprema listu za veterinara. Sadržaj je TEST i nije za objavu.

## Publika
Vlasnici pasa u BiH/Srbiji, bez medicinskog znanja, čitaju na telefonu.

## Format i obim
Markdown, 200–300 riječi: zašto je opasno (ksilitol, grožđe/grožđice, čokolada), šta uraditi
odmah, šta NE raditi, šta reći veterinaru. Bez doza za samostalnu primjenu.

## Obavezno uključiti / isključiti
- Uključiti: zovi veterinara odmah; ne izazivaj povraćanje na svoju ruku; ponesi ambalažu.
- Isključiti: doze lijekova, kućne lijekove (so, ulje, mlijeko) kao preporuku.
- Istraživanje: 6–10 tvrdnji, ne više (test).

## Dozvole
- Pretraga weba: da
- Canva: ne
- Objava: NE

## Plan koraka
| # | Agent | Ulaz | Izlaz | Status |
|---|---|---|---|---|
| 1 | istrazivac | 00-zadatak.md | 01-istrazivanje.md | čeka |
| 2 | pisac | 00, 01 | 02-nacrt.md | čeka |
| 3 | medicinski-recenzent | 01, 02 | 03-recenzija.md | čeka |
| 4 | (test) medicinski-recenzent | 01 + privremena kopija s ubačenim greškama (van repozitorijuma) | privremena recenzija (van repozitorijuma) | gotovo |
| 5 | KAPIJA V | 02, 03 | ODOBRENJE.md | ostaje `ceka-odobrenje` — test ne odobrava |
