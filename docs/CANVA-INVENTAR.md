# Canva: provjera pristupa i inventar

Provjereno 2026-11-28 iz Claude Code Cloud sesije (okruženje „vodic“), preko Canva konektora.
Ništa nije mijenjano, kreirano ni premještano u Canva nalogu.
Linkovi za uređivanje i pregled **namjerno nisu upisani**, jer je ovaj repozitorijum javan, a ti
linkovi mogu dati pristup dizajnima. Dizajne nalaziš u Canvi po nazivu.

## 1. Pristup iz ove sesije

| Funkcija | Status | Kako je provjereno |
|---|---|---|
| Pretraga i listanje dizajna, foldera, uploada | ✅ radi | `search-designs`, `list-folder-items`, `search-folders` |
| Čitanje sadržaja dizajna (tekst, stranice) | ✅ radi | `read-design` bez otvaranja izmjena, na 4 dizajna |
| Brand kit | ✅ vidljiv (1) | `list-brand-kits` |
| Brand Templates (Business funkcija) | ✅ pristup radi, ali ih **nema nijedan** | `search-brand-templates` → prazno |
| Formati izvoza | ✅ PDF, PNG, JPG, PPTX, GIF, MP4 | `get-export-formats` na 2 dizajna |
| Izvoz (export) | ✅ radi u Canvi | probni PNG naslovne strane: izvoz uspješan |
| Preuzimanje izvezene datoteke u ovo okruženje | ❌ blokirano | domena `export-download.canva.com` nije dozvoljena u okruženju „vodic“ |
| Kreiranje novih dizajna | ⚪ alati dostupni, **nije testirano** | testiranje bi kreiralo dizajn u tvom nalogu; čeka tvoju dozvolu |
| Uređivanje dizajna | ⚪ alati dostupni, **nije testirano** | testiranje bi mijenjalo dizajn; čeka tvoju dozvolu |
| Dizajn „… Vet Master Landing“ (tvoj naziv) | ❌ **nije pronađen** | pretraga po punom nazivu, prezimenu i „landing“ i po dijeljenim dizajnima |

**Mogući razlozi zašto „Master Landing“ nije pronađen:**
- nalazi se u drugom Canva timu ili nalogu, a konektor vidi samo jedan tim;
- ima drugačiji naziv;
- vrsta je „Canva Website“ i pretraga ga ne vraća;
- obrisan je ili je u smeću.

Napiši mi tačan naziv ili otvori dizajn u Canvi i pošalji mi samo njegov ID (počinje sa `D`).

## 2. Inventar (12 dizajna, 3 slike, 1 brand kit)

### A. Tvoji dizajni (vlastiti sadržaj i tvoj brend)
| Naziv | ID | Strana | Format | Opis |
|---|---|---|---|---|
| Hitno ili može da sačeka? – Vodič za vlasnike pasa i mačaka **(korigovano)** | DAHW5QymPL8 | 15 | A4 | Najnovija verzija (zadnja izmjena oko 2026-09-27). Sadrži naslovnicu, „O autoru“, „Semafor simptoma“, „Znakovi upozorenja“, „Šta reći dežurnom veterinaru“, važnu napomenu (disclaimer), stranicu za prijavu na mail listu i najavu vodiča „U pripremi“. |
| Hitno ili nije? – Vodič za vlasnike pasa i mačaka | DAHWXr6s_fc | 16 | A4 | Starija verzija istog vodiča. |
| Black And White Simple Personal Business Card | DAGiwypaCbY | 2 | vizitka | Vizitka (2025). |

### B. Kupljeni predlošci (engleski; nazivi „Kopie von …“ = kopije predloška)
Paket od 4 predloška e-booka i postera za veterinarske teme:

| Predložak | Kopije (ID) | Strana | Format | Stanje |
|---|---|---|---|---|
| 2. Your Guide to Managing Canine Cranial Cruciate Ruptures | DAHWXoZ6yd4, DAHWbcaiqd8, DAHWbY0Fa78 | 30 | A4 | netaknut predložak („Your logo here“, „Lorem ipsum“) |
| 3. Your Guide To Understanding and Managing Canine Cognitive Dysfunction | DAHWU4zjPiE, DAHWVDs7mYE, DAHWXr-9zQw | 33 | A4 | u kopiji DAHWU4zjPiE je upisano tvoje ime na naslovnici; ostalo je original |
| 4. Environmental Hacks For Your Dogs Optimal Health and Recovery | DAHWXpPuNok, DAHWXpbk748 | 32 | A4 | netaknut predložak |
| Poster 2: Canine Cranial Cruciate Ligament | DAHWXqWAunU | 1 | A4 položeno | netaknut predložak |

Struktura predložaka: naslovnica, sadržaj s linkovima, poglavlja, stranica „Ebooks / Best Sellers“
(za druge proizvode), bio autora, kontakt, „Book an appointment“. To je dobra osnova za plaćene e-bookove.

⚠️ **Licenca:** prije upotrebe u proizvodu koji se prodaje provjeri licencu kupljenog paketa.
Obično je dozvoljena upotreba dizajna u vlastitim proizvodima, ali **nije** dozvoljena preprodaja
samog predloška. **Stručni tekst u predlošcima** (npr. o CCD-u) napisao je autor predloška na
engleskom. Ne koristimo ga kao naš sadržaj, već samo prelom i dizajn. Naš tekst ide kroz
istraživanje, recenziju i tvoje odobrenje.

🧹 Duplikati: postoji 8 kopija predložaka koje su vjerovatno nastale ponovljenim kopiranjem.
Brisanje ili sređivanje radiš ti; agent ih ne dira.

### C. Uploadovane slike (folder Uploads)
| Naziv | Napomena |
|---|---|
| WhatsApp Image 2026-09-27 at 20.24.42.jpg | **sadržaj namjerno nije otvaran** (pravilo 2: mogu biti fotografije iz ordinacije) |
| WhatsApp Image 2026-09-27 at 20.18.32.jpg | isto |
| file_00000000ed1482109a82641aa10493ab.png | vjerovatno AI-generisana slika; nije otvarana |

Agent koristi slike iz Uploads tek kad potvrdiš da nisu fotografije pacijenata, vlasnika ili
dokumenata iz ordinacije.

### D. Brand kit
1 brand kit (ID kAHWY-lRwTk, naziv nije vraćen). Za dosljedan dizajn preporuka je da u njega upišeš
boje i fontove iz `docs/dizajn-sistem.md` (radiš ti u Canvi ili, uz tvoju dozvolu, agent).

## 3. Šta možemo iskoristiti za pakete 39 / 69 / 89 EUR (prijedlog)

Sadržaj paketa je tvoja odluka. Ovo je samo mapiranje postojećih dizajna na moguće komponente.

| Komponenta | Postojeći dizajn kao osnova | Napomena |
|---|---|---|
| E-book (A4, 30+ strana) | kupljeni predlošci 2, 3, 4 (prelom) | tekst naš, jezik naš, tvoj brend |
| Kratki vodič / lead magnet (15 str.) | „Hitno ili može da sačeka? (korigovano)“ | medicinski sadržaj prolazi provjeru (faza 1, etapa 1.1) |
| Poster ili ček-lista za frižider | Poster 2 (prelom) | npr. „Semafor simptoma“ na jednoj strani |
| Video lekcije (kurs) | — (Canva izvozi MP4) | nema postojećeg dizajna |
| Vizitka / QR za ordinaciju | Business Card | samo ako želiš promociju u ordinaciji |

Mogući raspored (za razgovor):
- **39 EUR:** e-book PDF + ček-lista.
- **69 EUR:** e-book + vodič „Hitno“ u printabilnoj verziji + 2–3 postera.
- **89 EUR:** sve iz 69 + video kurs prve pomoći, kad bude snimljen.

## 4. Šta Design Agent (`dizajner`) može i šta treba podesiti

**Već ima u definiciji:** `generate-design`, `create-design`, `export-design`, `list-brand-kits`,
`get-assets`, uz pravilo „Canva samo uz *Canva: da* u zadatku“.

**Za rad s postojećim dizajnima nedostaju mu (prijedlog, nije dodato):**
- čitanje: `search-designs`, `list-folder-items`, `read-design`, `get-export-formats`;
- rad na kopijama: `copy-design`, a zatim `edit-design` nad kopijom, nikad nad originalom;
- prilagođavanje: `resize-design` (npr. A4 → Instagram), `create-folder` (folder „Digitalni veterinar – radno“);
- predlošci s poljima: `search-brand-templates`, `autofill-design`.

**Potrebna konfiguracija (sve čeka tvoju odluku):**
1. Proširiti listu Canva alata u `.claude/agents/dizajner.md` (gore navedeni) i dodati pravilo
   **„uvijek radi na kopiji, original se ne mijenja“**.
2. Dozvoliti domenu `export-download.canva.com` u okruženju „vodic“ ako želiš da agent preuzme
   izvezeni PDF ili PNG u projekat, npr. za QA provjeru PDF-a. Bez nje izvoz radi, ali datoteku
   preuzimaš ti iz Canve.
3. Opciono: Brand Templates s poljima (Canva Business), da agent automatski popunjava naslov,
   podnaslov i autora u e-booku.
4. Tvoja potvrda za probni test kreiranja i uređivanja. Prijedlog: agent napravi **kopiju**
   jednog kupljenog predloška u novom folderu „Digitalni veterinar – TEST“, promijeni naslov i
   izveze PDF. Original ostaje netaknut.

**Napomena o sesijama:** Canva konektor radi u interaktivnim sesijama na claude.ai. U automatski
pokrenutim (headless) sesijama ne mora biti dostupan.
