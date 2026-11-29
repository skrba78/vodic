# Plan faze 1: „Hitno ili može čekati?“ kao profesionalni digitalni proizvod

**Ažurirano 2026-11-29:** faza 1 je sada dio decembarske ponude (`docs/PONUDA-DECEMBAR-2026.md`):
sadržaj alata postaje dio plaćenog interaktivnog vodiča (49 EUR, psi i mačke), a etapa 1.1 se izvodi u
`projekti/2026-11-29-interaktivni-vodic/`.

**Status:** prijedlog, čeka tvoju potvrdu. Postojeća javna stranica `hitno-ili-moze-cekati.html`
se ne mijenja dok ne odobriš plan i konačnu verziju.

## 1. Cilj
Od postojećeg alata napraviti **vodeći besplatni proizvod** Digitalnog veterinara koji:
1. daje stručno provjerenu procjenu hitnosti (svaka tvrdnja ima izvor i tvoje odobrenje);
2. izgleda i radi vrhunski na telefonu, pa i u 2 ujutro, u panici;
3. dovodi posjetioce s Googlea (SEO) i gradi povjerenje u autora;
4. pretvara posjetioce u pretplatnike (PDF vodič), a pretplatnike u kupce (e-book/kurs).

## 2. Polazno stanje (iz analize, 2026-11-28)
| Oblast | Ključni problemi |
|---|---|
| Medicinski sadržaj | 10 crvenih zastava i 16 simptoma bez navedenih izvora; nekoliko tvrdnji za stručnu provjeru; nedostaju regionalne teme (babezioza, poskok, otrovni mamci, porođaj) |
| Funkcionalnost | forma za mail prikazuje lažan uspjeh; link kursa `#`; PDF ne postoji; „nazad“ izbacuje iz alata; štampa vjerovatno nečitljiva |
| Mobilni prikaz | na 320 px glavno dugme je ispod prvog ekrana; fokus se ne pomjera pri promjeni koraka |
| Dizajn | 3 kontrasta ispod AA (siva 3,97; narandžasta 3,74; placeholder 3,88); nema brenda „Digitalni veterinar“ ni favicona |
| SEO | sadržaj 16 simptoma nevidljiv Googleu (iza klikova); nema canonical, OG, schema, sitemap; anoniman autor (problem za zdravstvene teme) |
| Pravno | nema saglasnosti za obradu podataka ni politike privatnosti |
| Jezik | „ne daji“, „obične konjunktivitisa“, „ne mažeš“, miješanje ti/vi |

## 3. Etape

### Etapa 1.1 — Stručna baza (agenti: istrazivac, medicinski-recenzent; ti)
- Izvući **sve** medicinske tvrdnje iz postojeće stranice (bez mijenjanja datoteke) u
  `projekti/<id>/01-istrazivanje.md`, oko 150–200 tvrdnji, svaka s ID-jem.
- Za svaku tvrdnju: izvor (Merck/MSD, PubMed, WSAVA, ESCCAP…), doslovni citat, status.
- Recenzija i **lista za veterinara**: sporne granice (npr. 37,5 °C kao hitnost), tvrdnje iz
  kliničke prakse, regionalne dopune.
- **Kapija V:** odobravaš stručnu bazu. Sve kasnije etape koriste samo odobrene tvrdnje.

### Etapa 1.2 — Sadržaj i struktura (pisac, lektor, prodaja)
- Prerada tekstova ishoda (jezik, ti-obraćanje, terminologija).
- Novi simptomi s regionalnim prioritetom: krpelj i babezioza (crvena mokraća), ujed zmije,
  otrovni mamci, otežan porođaj, štene s povraćanjem i proljevom.
- Stranica „O autoru“: ime, titula, iskustvo, bez podataka iz ordinacije. **Tvoja odluka:**
  da li se ime navodi.
- Ponuda i lijevak: alat → PDF → e-book.

### Etapa 1.3 — Dizajn sistem v2 (dizajner)
- Brend „Digitalni veterinar“: logotip (znak + naziv), favicon, OG slika.
- Ispravljeni kontrasti (siva → `#56646B` 5,47:1; narandžasta → `#9A5A08` 5,47:1).
- Nivoi hitnosti: boja + riječ + simbol (za štampu i daltonizam).
- Stil za štampu „nalaza“ (crno-bijelo čitljiv, jedna A4 strana).

### Etapa 1.4 — Izrada (graditelj-stranica)
Nova verzija se gradi u `projekti/<id>/06-stranica/`, a **ne** preko javne datoteke.
- **Arhitektura:** sadržaj u JSON-u (`simptomi.json`), jedna kodna baza. Iz istog JSON-a nastaju
  i interaktivni alat i **16+ statičnih SEO stranica** (npr. `/pas-povraca/`,
  `/pas-tesko-dise/`), vidljivih Googleu.
- Interaktivni alat: History API (dugme „nazad“ radi), fokus na novo pitanje, `aria-live`,
  ispravna štampa, rad bez interneta nakon prvog učitavanja (opcija).
- SEO: title/description po stranici, canonical, Open Graph, `schema.org` (MedicalWebPage,
  FAQPage, Organization/Person za autora, datum stručne provjere), `sitemap.xml`, `robots.txt`.
- Forma: stvarna provjera slanja, saglasnost, politika privatnosti; endpoint ostaje prazan
  dok ne izabereš servis (faza 2).
- Performanse: fontovi samo potrebnih težina, bez skripti trećih strana.

### Etapa 1.5 — Kontrola (uskladjenost, qa-kontrola)
- QA na 320/375/768/1280 px, Lighthouse cilj ≥ 95 (performanse, pristupačnost, SEO), kontrast AA,
  tastatura, čitač ekrana, štampa, „nazad“.
- Usklađenost: disclaimer, privatnost, etika, uslovi.
- Medicinski test regresije: za svaki simptom provjera da odgovori daju očekivani nivo hitnosti
  (automatski test nad JSON-om, npr. „napinje se bez rezultata + tvrd stomak → crveno“).

### Etapa 1.6 — Objava (samo ti)
- Pull request → tvoj pregled → merge.
- Prije toga odluka o javnom sajtu (vidi 4).

## 4. Odluke koje donosiš ti
1. Ime i titula autora na stranici (da/ne).
2. Domena (npr. vlastita `.ba` / `.rs` / `.com`) ili ostaje `skrba78.github.io/vodic`.
3. Repozitorijum javan ili privatan, uz poseban javni repozitorijum samo za sajt.
4. Naziv: zadržati „Hitno ili može čekati?“ (preporuka, prepoznatljivo) ili promijeniti.
5. Servis za mail listu i naplatu (faza 2, ne sada).
6. Koje nove simptome dodajemo prve.

## 5. Kriterijumi uspjeha
- 100 % medicinskih tvrdnji ima izvor i tvoje odobrenje (`provjeri_odobrenje.py` prolazi).
- 0 blokirajućih QA nalaza; Lighthouse ≥ 95 u sve četiri kategorije na mobilnom.
- Glavni CTA vidljiv bez skrolanja na 320×568.
- Svaki simptom ima svoju indeksiranu stranicu.
- Nijedna forma ne prikazuje uspjeh bez potvrde servera.

## 6. Redoslijed i tvoje vrijeme
| Etapa | Tvoj angažman |
|---|---|
| 1.1 Stručna baza | **najveći**: pregled liste za veterinara (2–4 h, može u više navrata) |
| 1.2 Sadržaj | potvrda novih simptoma i stranice „O autoru“ (30 min) |
| 1.3 Dizajn | izbor između 2 smjera (15 min) |
| 1.4 Izrada | — |
| 1.5 Kontrola | pregled izvještaja (15 min) |
| 1.6 Objava | pregled i merge (20 min) |

Kad potvrdiš plan, start je jedna komanda: `/istrazivanje provjeri sve medicinske tvrdnje u hitno-ili-moze-cekati.html (faza 1, etapa 1.1)`.
