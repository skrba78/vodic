# Priručnik: kako da upravljaš AI agentima projekta Digitalni veterinar

Ovaj priručnik je za tebe kao vlasnika i veterinara. Ne treba ti programersko znanje:
sve radiš tako što **pišeš poruke u Claude Code** (u pregledniku na claude.ai/code ili u
aplikaciji), kao u običnom chatu.

---

## 1. Ukratko: kako sistem radi

Imaš tim od 11 AI saradnika ("agenata"). Svaki ima svoj posao:

| Agent | Šta radi za tebe |
|---|---|
| **Orkestrator** | Glavni urednik. Prima tvoj zadatak, dijeli ga ostalima, prati rad i javlja ti se. |
| **Istraživač** | Traži stručne izvore i pravi listu provjerenih činjenica. |
| **Pisac** | Piše vodiče, e-bookove i tekstove stranica, samo iz provjerenih činjenica. |
| **Medicinski recenzent** | Strogo provjerava svaku medicinsku rečenicu i pravi ti listu za pregled. |
| **Lektor** | Pravopis, gramatika, ton. |
| **Dizajner** | Izgled PDF-a, e-booka, korica, grafika. |
| **Graditelj stranica** | Pravi web stranice. |
| **Marketing** | Nacrti mailova, objava i oglasa. |
| **Prodaja** | Ponuda, cijene, prodajni put kupca. |
| **QA kontrola** | Tehnička provjera: telefon, forme, linkovi, štampa. |
| **Usklađenost** | Disclaimeri, privatnost, pravila oglašavanja. |

Ti razgovaraš samo s **orkestratorom**. On poziva ostale.

**Najvažnije pravilo:** ništa medicinsko ne ide u javnost dok ti lično ne napišeš
`ODOBRAVAM`. I tada se objavljuje tek kad ti na GitHubu spojiš izmjene.

---

## 2. Kako započeti sesiju

1. Otvori **claude.ai/code** i pokreni novu sesiju na repozitorijumu **skrba78/vodic**.
2. Izaberi okruženje **vodic** (ne „Default“) — samo ono ima pristup stručnim izvorima.
3. Izaberi radnu granu (ne `main`). Ako ne znaš koju, napiši: *"Napravi novu radnu granu za ovaj projekat."*
4. Sesija automatski čita pravila projekta (`CLAUDE.md`) i vidi svih 11 agenata.

> Agenti se učitavaju **na početku sesije**. Ako su agenti mijenjani u toku sesije,
> otvori novu sesiju da bi izmjene važile.

---

## 3. Komande (kucaš ih u chat)

Komanda počinje kosom crtom. Iza nje napišeš šta želiš, običnim riječima.

| Komanda | Kada je koristiš | Primjer |
|---|---|---|
| `/novi-proizvod` | **sve iz jedne teme**: e-book, PDF, stranica, marketing | `/novi-proizvod Babezioza kod pasa` |
| `/pdf-vodic` | besplatni PDF za mail listu | `/pdf-vodic 17 znakova kod psa koje nikad ne treba ignorisati` |
| `/ebook` | e-book za prodaju | `/ebook Prva pomoć za psa kod kuće, 50 strana` |
| `/landing-stranica` | nova web stranica | `/landing-stranica stranica za prijavu na PDF 17 znakova` |
| `/istrazivanje` | provjera tvrdnji ili nova tema | `/istrazivanje provjeri sve tvrdnje u hitno-ili-moze-cekati.html` |
| `/dizajn` | izgled proizvoda | `/dizajn korice za e-book Prva pomoć` |
| `/marketing-prodaja` | ponuda, cijena, mailovi, objave | `/marketing-prodaja e-book Prva pomoć` |
| `/zavrsna-kontrola` | provjera prije objave | `/zavrsna-kontrola 2026-12-05-pdf-17-znakova` |
| `/status` | pregled svih projekata | `/status` |
| `/odobri` | tvoja odluka veterinara | `/odobri ODOBRAVAM 2026-12-05-pdf-17-znakova — dr. Ime Prezime, DVM` |

Ne moraš koristiti komande: možeš napisati i običnu rečenicu, npr.
*"Napravi mi besplatni PDF o 10 otrova u kući za pse."* Orkestrator će izabrati proces.

---

## 4. Tipičan tok jednog proizvoda (primjer: PDF vodič)

1. **Ti:** `/pdf-vodic 17 znakova kod psa koje nikad ne treba ignorisati`
2. **Orkestrator** otvori folder projekta, npr. `projekti/2026-12-05-pdf-17-znakova/`, i
   možda ti postavi jedno kratko pitanje (publika, obim).
3. **Istraživač → Pisac → Medicinski recenzent** rade redom. Ovo traje nekoliko minuta.
4. **Orkestrator se zaustavlja i javlja ti:** *"Čeka tvoje odobrenje. Pregledaj 02-nacrt.md i
   listu za veterinara u 03-recenzija.md."*
5. **Ti čitaš** (vidi poglavlje 5) i odgovaraš jednom porukom.
6. Nakon odobrenja: lektor, dizajner, usklađenost, QA.
7. **Orkestrator ti daje završni izvještaj:** urađeno / testirano / čeka tebe.
8. **Ti** pregledaš PDF i, ako je sve u redu, spajaš izmjene na GitHubu (poglavlje 7).

---

## 5. Kako pregledaš i odobriš medicinski sadržaj

U folderu projekta otvori:
- **`02-nacrt.md`**: tekst. Brojevi u uglastim zagradama, npr. `[T03]`, pokazuju iz koje
  provjerene činjenice dolazi rečenica.
- **`03-recenzija.md`**: nalaz recenzenta. Najvažniji je odjeljak **"Lista za veterinara"**:
  tvrdnje koje AI ne može potvrditi sa sigurnošću, brojevi (temperature, rokovi) i stvari
  iz kliničke prakse.

Zatim napiši **tačno jednu** od ovih poruka:

```
/odobri ODOBRAVAM <id-projekta> — <ime i prezime, titula>
/odobri IZMJENE <id-projekta>: <šta treba promijeniti>
/odobri ODBIJAM <id-projekta>: <razlog>
```

Sistem će te još jednom pitati za potvrdu i tek onda upisati odluku.

**Šta znači "otisak"?** Kad odobriš tekst, sistem zapamti njegov digitalni otisak. Ako se
kasnije promijeni ijedan znak, provjera to otkrije i traži ponovno odobrenje. Tako niko,
ni čovjek ni agent, ne može neprimjetno izmijeniti odobren tekst.

---

## 6. Kako vidiš šta se dešava

- Napiši `/status`: dobijaš tabelu svih projekata i šta čeka tebe.
- U svakom projektu postoji **`dnevnik.md`**: ko je šta i kada uradio.
- Možeš pitati bilo šta običnim jezikom: *"Šta je recenzent zamjerio u PDF-u?"*

---

## 7. Objava (samo ti)

Agenti **nikad** ne objavljuju, ne šalju mailove i ne spajaju izmjene na `main`.

Kad je projekat gotov i odobren:
1. Reci: *"Pripremi pull request za ovaj projekat."*
2. Na GitHubu otvori pull request, pogledaj izmjene i klikni **Merge**.
3. Tek tada je sadržaj na glavnoj grani. Postavljanje na web, slanje mailova i objave na
   mrežama radiš ti (ili kasnije, kad to podesimo zajedno).

---

## 8. Šta agenti nikad ne rade

- ne odobravaju medicinski sadržaj umjesto tebe;
- ne traže i ne koriste podatke iz tvoje ordinacije;
- ne daju doze lijekova za samostalnu primjenu kod kuće;
- ne objavljuju, ne šalju mailove, ne pokreću oglase, ne troše novac;
- ne instaliraju nove servise i ne otvaraju naloge;
- ne mijenjaju javnu stranicu `hitno-ili-moze-cekati.html` bez tvog zadatka.

---

## 9. Kad nešto ne radi

| Problem | Šta uradiš |
|---|---|
| Komanda `/ebook` (i ostale) se ne pojavljuje | Otvori novu sesiju; provjeri da si na grani koja sadrži `.claude/`. |
| Agent "nije pronađen" | Ista stvar: nova sesija. Orkestrator ionako ima rezervni način (čita definiciju agenta). |
| Recenzent stalno vraća tekst | Pitaj: *"Šta tačno fali?"* Često treba tvoje mišljenje o kliničkoj praksi. |
| Provjera odobrenja kaže "BLOKADA" | Tekst je izmijenjen nakon odobrenja ili odobrenje nije potpuno: ponovo pregledaj i odobri. |
| Pretraga weba ne radi | Istraživač će to napisati; tvrdnje su tada "NEPROVJERENO" i ne smiju se objaviti bez tvoje provjere. |

---

## 10. Tehnička podešavanja
Sva jednokratna podešavanja (mreža, dozvole, zaštita `main` grane, GitHub Pages) su korak po korak
u `docs/PODESAVANJA.md`.

## 11. Rječnik

- **Grana (branch):** odvojena radna kopija projekta. `main` je javna verzija.
- **Pull request / Merge:** zahtjev da se radna grana spoji u `main`, i samo spajanje.
- **Agent / podagent:** AI saradnik s jednim poslom.
- **Orkestrator:** glavni agent koji vodi ostale.
- **Kapija V:** tačka na kojoj proces čeka tvoje veterinarsko odobrenje.
- **[T03]:** oznaka provjerene tvrdnje broj 3 iz istraživanja.
