# Ponovljivi radni procesi

| # | Proces | Komanda | Medicinsko odobrenje |
|---|---|---|---|
| 00 | [**Kompletan proizvod iz jedne teme**](00-kompletan-proizvod.md) | `/novi-proizvod` | obavezno (jedna kapija za sve materijale) |
| 01 | [Profesionalni veterinarski e-book](01-ebook.md) | `/ebook` | obavezno |
| 02 | [Landing stranica](02-landing-stranica.md) | `/landing-stranica` | obavezno ako ima zdravstvenih tvrdnji |
| 03 | [Besplatni PDF vodič](03-pdf-vodic.md) | `/pdf-vodic` | obavezno |
| 04 | [Naučno istraživanje i provjera tvrdnji](04-istrazivanje.md) | `/istrazivanje` | rezultat ide veterinaru |
| 05 | [Dizajn digitalnih proizvoda](05-dizajn.md) | `/dizajn` | ne (tekst je već odobren) |
| 06 | [Marketing i prodaja](06-marketing-i-prodaja.md) | `/marketing-prodaja` | za svaku zdravstvenu tvrdnju |
| 07 | [Završna kontrola kvaliteta](07-zavrsna-kontrola.md) | `/zavrsna-kontrola` | provjerava da postoji |

Zajednička pravila za sve procese:
- Svaki proces počinje folderom `projekti/<YYYY-MM-DD-naziv>/` i datotekom `00-zadatak.md`.
- Svaki korak se upisuje u `dnevnik.md`.
- **Kapija V** = veterinarsko odobrenje (`docs/odobrenje/SISTEM-ODOBRENJA.md`). Proces se tu
  zaustavlja dok veterinar ne odluči.
- Ništa se ne objavljuje; objava = vlasnik spaja na `main` i/ili sam postavlja materijal.
