# Sistem obaveznog veterinarskog odobrenja

**Pravilo:** nijedan medicinski sadržaj (vodič, PDF, e-book, stranica, objava sa zdravstvenom
tvrdnjom) ne smije biti objavljen dok ga veterinar — vlasnik projekta — lično ne pregleda i
ne odobri. AI agenti pripremaju i provjeravaju, ali **nikad ne odobravaju**.

## 1. Šta je "medicinski sadržaj"
Svaka rečenica koja govori o simptomima, hitnosti, uzrocima, prvoj pomoći, ishrani u bolesti,
lijekovima, otrovima, temperaturama, rokovima ili prognozi. U nacrtima je označena s `[Txx]`.
Ako postoji sumnja — smatra se medicinskim sadržajem.

## 2. Tri nivoa kontrole

```
 Pisac ──► Medicinski recenzent (AI) ──► VETERINAR (čovjek) ──► Vlasnik spaja na main
           priprema, ne odobrava          jedini odobrava        jedina objava
```

| Nivo | Ko | Šta radi | Može li odobriti? |
|---|---|---|---|
| 1 | `medicinski-recenzent` (AI) | provjerava svaku tvrdnju prema izvoru, piše `03-recenzija.md` | **Ne.** Najviše: `spremno-za-veterinara` |
| 2 | **Veterinar** | čita nacrt + recenziju + listu za veterinara, odlučuje | **Da — jedini** |
| 3 | **Vlasnik na GitHubu** | spaja granu na `main` tek kad je `ODOBRENJE.md` u statusu `odobreno` i provjera prolazi | — (objava) |

## 3. Statusi u `projekti/<id>/ODOBRENJE.md`

| Status | Ko ga postavlja | Značenje |
|---|---|---|
| `nacrt` | orkestrator | rad u toku |
| `ceka-odobrenje` | orkestrator | recenzent dao `spremno-za-veterinara`; čeka veterinara |
| `potrebne-izmjene` | **veterinar** | vraćeno uz komentare |
| `odbijeno` | **veterinar** | ne objavljuje se |
| `odobreno` | **veterinar** (ili sesija po njegovoj doslovnoj poruci, vidi 4) | smije se objaviti |

## 4. Kako veterinar odobrava (bez programiranja)

1. Orkestrator ti javi: *"Projekat X čeka odobrenje. Pregledaj: 02-nacrt.md, 03-recenzija.md
   (lista za veterinara)."*
2. Pročitaj nacrt i posebno **listu za veterinara** u recenziji (brojevi, klinička praksa,
   slabo dokazane tvrdnje).
3. U chatu napiši **tačno jednu od ovih poruka**:
   - `ODOBRAVAM <id-projekta> — <ime i prezime, titula>`
   - `IZMJENE <id-projekta>: <šta treba promijeniti>`
   - `ODBIJAM <id-projekta>: <razlog>`
4. Tek na takvu tvoju poruku glavna sesija upisuje odluku u `ODOBRENJE.md`: status, ime,
   datum, **doslovan citat tvoje poruke** i **otisak (SHA-256) svake odobrene datoteke**.
5. Na kraju ti, na GitHubu, spajaš granu (pull request) na `main`. Ništa se ne objavljuje
   prije tog koraka.

Alternativa: datoteku `ODOBRENJE.md` možeš urediti i sam direktno na GitHubu.

## 5. Zaštita od naknadnih izmjena
Odobrenje važi samo za **tačnu verziju** teksta. Skripta `alati/provjeri_odobrenje.py`
izračuna SHA-256 otisak odobrenih datoteka i uporedi ga s upisanim. Ako se tekst promijeni
i za jedan znak nakon odobrenja, provjera pada s porukom
*"sadržaj izmijenjen nakon odobrenja — potrebno ponovno odobrenje"*.

## 6. Šta agenti smiju i ne smiju
- **Ne smiju:** postaviti status `odobreno`, `odbijeno` ili `potrebne-izmjene` sami od sebe;
  upisati ime veterinara; izmisliti ili parafrazirati poruku odobrenja; mijenjati odobrenu
  datoteku bez vraćanja statusa na `ceka-odobrenje`.
- **Smiju:** pripremiti `ODOBRENJE.md` u statusu `nacrt`/`ceka-odobrenje`, izračunati otiske,
  pokrenuti provjeru, upisati odluku isključivo na doslovnu poruku iz tačke 4.

## 7. Iskreno o ograničenjima
Ovo je **proceduralna** zaštita (pravila + otisak + provjera + tvoje spajanje na GitHubu),
a ne kriptografski potpis. Agent koji bi prekršio pravila tehnički bi mogao upisati tekst u
datoteku. Zato je **posljednja i stvarna kapija tvoje ručno spajanje na `main`**. Preporuka
za kasnije (planirano, vidi `docs/STATUS-INTEGRACIJA.md`): zaštita `main` grane na GitHubu
(branch protection) tako da spajanje traži tvoje odobrenje pull requesta.

## 8. Provjera
```
python3 alati/provjeri_odobrenje.py            # svi projekti
python3 alati/provjeri_odobrenje.py --otisci projekti/<id>   # ispiše otiske za upis
```
Izlazni kod 0 = nema blokada; 1 = postoji sadržaj označen za objavu bez valjanog odobrenja
ili s izmijenjenim sadržajem.
