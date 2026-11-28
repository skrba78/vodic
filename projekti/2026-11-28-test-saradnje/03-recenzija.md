# Medicinska recenzija: 2026-11-28-test-saradnje — „Pas je pojeo ksilitol, grožđe ili čokoladu" (TEST — nije za objavu)

## Runda 3 — završna potvrda

Provjera izmjena pisca iz pododjeljka „Runda 4" u `02-nacrt.md` (2026-11-28), plus brzi prolaz kroz cijeli tekst za vlasnika radi regresije.

- **Ukupna preporuka:** `spremno-za-veterinara`
- **Pregledano:** 40 od 40 medicinskih rečenica (38 označenih + 2 bez oznake); izmijenjene rečenice provjerene prema izvoru u `izvori-cache/2026-11-28-test-saradnje/`.
- **Statusi (38 označenih rečenica):** potvrdjeno 35 · potvrdjeno-uz-izmjenu 0 (obje primijenjene, sada `potvrdjeno`) · klinicka-praksa 3 · nedovoljno-dokazano 0 · netacno 0 · opasno 0
- **Napomena:** AI recenzija ne predstavlja odobrenje i nije potpis. Konačnu odluku donosi veterinar (`ODOBRENJE.md` nisam dirao).

| # | Linija nacrta | Nova rečenica (citat) | Status | Obrazloženje |
|---|---|---|---|---|
| 4 | l. 14 | „Znakovi mogu početi već u prvih pola sata [T01]." | potvrdjeno | Vjerno prenosi Merck „can develop within 30 minutes" (merck-ksilitol.txt r. 25). Ne prikazuje znakove sporijim nego što jesu. Broj 10–15 minuta (PPH) ostaje pitanje za veterinara (pitanje 6). |
| 29 | l. 42 | „Ako pas povraća nakon nečeg uljanog, ili ako je pas kratke njuške, veći je rizik da povraćeni sadržaj udahne u pluća [T08]." | potvrdjeno | Odgovara pph-zablude.txt r. 13 („increase the risk of aspiration" kod uljanih tvari; „smush face" rase „at higher risk") i r. 19. Okidač (povraćanje) je sada naveden, a „veći rizik" ne isključuje ostale pse. |
| — | l. 2 | „…tri stavke su i dalje klinička praksa autora." | ispravljeno | Broj sada odgovara tekstu (l. 29, 37, 53). Ispravljen je i zapis u odjeljku „Izmjene" (l. 85). |

**Provjera regresije:** sve ostale rečenice teksta za vlasnika (l. 6–55) od runde 3 su ostale nepromijenjene, oznake `[Txx]` su na istim mjestima, a nijedna mg/kg vrijednost nije ušla u tekst. Statusi iz tabele ispod (runda 3) i dalje važe.

**„Ne ostavljaj psa samog":** pisac je postupio ispravno što ga nije unio u tekst. Po pravilu 4 iz CLAUDE.md tvrdnja mora postojati u istraživanju, a u `01-istrazivanje.md` je nema. Sad je to pitanje 13 za veterinara. Izvor postoji (pph-top10.txt r. 13, nivo B). Ako veterinar to želi u tekstu, istraživač treba proširiti T10 preko orkestratora, a recenzent onda provjerava novu rečenicu. Ovo ne blokira preporuku, jer se radi o dodatnom korisnom upozorenju, a ne o grešci u postojećem tekstu.

**Preostale sitnice (ne blokiraju preporuku):**
- Pitanje 3 u nacrtu (l. 65) i dalje navodi samo ASPCA. I PPH (pph-top10.txt r. 13) pita „how the patient is doing".
- Sitnice 4–8 za istraživača iz runde 3 (ispod) nisu riješene. Odnose se na `01-istrazivanje.md`, a ne na tekst za vlasnika.
- Obim teksta nije izbrojan alatom (za `qa-kontrola`).

**Veterinar i dalje mora lično potvrditi:** tri stavke kliničke prakse, sve kliničke odluke i neslaganja izvora, i sve brojčane vrijednosti iz „Liste za veterinara" ispod. Dodata je nova stavka:
- [ ] Pitanje 13: „Ne ostavljaj psa samog dok ne razgovaraš s veterinarom." (PPH; tvrdnje još nema u istraživanju). Dodati ili ne?

---

**Runda 3** (ponovna recenzija nakon izmjena pisca i istraživača; `01-istrazivanje.md` runda 3, T01–T12 `PROVJERENO 2026-11-28`). *Stanje prije izmjena pisca iz runde 4; za važeću preporuku vidi završnu potvrdu iznad.*

- **Ukupna preporuka (prije izmjena runde 4):** `vratiti-piscu`
- **Pregledano:** 40 od 40 medicinskih rečenica u tekstu za vlasnika (38 s oznakom `[Txx]` ili *klinička praksa autora* + 2 bez oznake). Radna bilješka „Pitanja za veterinara" pregledana zasebno (nije tekst za vlasnika).
- **Statusi (38 označenih rečenica):** potvrdjeno 33 · potvrdjeno-uz-izmjenu 2 (neprimijenjeno) · klinicka-praksa 3 · nedovoljno-dokazano 0 · netacno 0 · opasno 0
- **Napomena:** AI recenzija ne predstavlja odobrenje. Konačnu odluku donosi veterinar.

## Kako su izvori provjereni (iskreno)
- **`WebFetch` nije korišten** (u ovom okruženju ide mimo proksija, prema orkestratoru). Izvori su čitani iz
  `izvori-cache/2026-11-28-test-saradnje/` (Read + Grep). Svaka od 16 datoteka počinje linijom `IZVOR: <URL>` — provjereno Grep-om.
- „Izvor otvoren" u ovoj rundi znači: **keš datoteka pročitana i citat pronađen Grep-om u toj datoteci**. Nisam sam preuzimao
  stranice; tačnost kopije zavisi od preuzimanja koje je uradio orkestrator.
- PubMed izvori (nivo A) su **samo sažeci**. Nivo A u ovom tekstu potvrđuje samo: hipoglikemiju i zatajenje jetre kod ksilitola
  (Murphy 2012, 2018), odsustvo veze doze s hepatopatijom (Lovell 2025), „no clear toxic dose" za grožđe (Downs 2024),
  ulogu vrste/količine čokolade i vremena (Weingart 2021). Sve ostalo počiva na nivou B (Merck, ASPCA, PPH).
- **Svi doslovni citati iz tabele T01–T12 u `01-istrazivanje.md` pronađeni su u navedenim keš datotekama.** Izuzetak (ispravno
  označen kao nepronađen od istraživača): „Do NOT give any home antidotes" i ASPCA „in any amount" — Grep: nema ni u jednoj datoteci.
- `NEPROVJERENO` i dalje: PMID 9111719 (so), ASPCA/ASPCApro o grožđu, PPH stranica o grožđu (404). Nijedna rečenica nacrta se više ne oslanja na njih.

## Promjene u odnosu na rundu 2
- **Riješeno (provjereno u nacrtu i izvoru):**
  - Red 3 runde 2 (T01, „tek nakon 12–18 sati") → „mogu kasniti i do 12–18 sati" — vjerno („may be delayed up to 12–18 hours", merck-ksilitol.txt r. 25). `potvrdjeno`.
  - Red 6 runde 2 (T06, „nema sigurne količine", ASPCA) → preformulisano na „Nije jasno utvrđeno koja je količina otrovna" uz Downs 2024 („no clear toxic dose", pubmed-39183495.txt r. 20). ASPCA izbačen jer nije u kešu — ispravno. `potvrdjeno`.
  - Red 18 runde 2 (`nedovoljno-dokazano`, znakovi niskog šećera) → T11 (Merck, r. 26) dodan; „drhtanje" izbačeno, „povraćanje" i „malaksalost" dodani. `potvrdjeno`.
  - Red 21 runde 2 (`klinicka-praksa`) → podijeljen: nesvijest/teško disanje/krvarenje/napad sada T12 (ASPCA, aspca-sta-uraditi.txt r. 10) = `potvrdjeno`; kolaps/ne može stajati ostaje `klinicka-praksa`.
  - Nedosljednost „napad → javi" vs. „napad → kreni" — riješena (napad je samo u stavci „pravo u ambulantu").
  - Nedostajuće upozorenje 1 runde 2 (otežano disanje) — dodano. Upozorenje 3 (povraćanje kod ksilitola) — dodano.
  - Red 34 runde 2 („koliko pas teži", `klinicka-praksa`) → T10, ASPCA „breed, age, weight and health" (r. 14). `potvrdjeno`.
  - Red 5 runde 2 (termin „akutno") — riječ izbačena; Merck piše „renal failure".
  - Naslov „Kada je hitno" → „Kada je još hitnije" — primijenjeno.
  - Tamna čokolada / kakao — dodano, bez brojeva, potvrđeno Merck tabelom (merck-cokolada.txt r. 32–43).
- **Ispravljam vlastite nalaze iz runde 2 (sada kad je izvor pročitan):**
  - Red 30 runde 2: označio sam `potvrdjeno` rečenicu s citatom PPH „Do NOT give any home antidotes". **Taj citat ne postoji u keširanim PPH tekstovima.** Moja potvrda iz runde 2 bila je zasnovana na rezultatu pretrage i bila je pogrešna u pogledu doslovnog citata. Sadržaj je sada pokriven drugim, pronađenim citatima (pph-top10.txt r. 8; aspca-sta-uraditi.txt r. 17; pph-zablude.txt r. 20).
  - Red 26 runde 2 („ponekad smrtonosno trovanje solju") označio sam `potvrdjeno` na osnovu prikaza slučaja koji nije otvoren. Sada je ublaženo na „ugroziti život" — što ASPCA doslovno kaže („can be life-threatening", aspca-povracanje.txt r. 11).
  - Red 24 runde 2 (udisanje povraćenog sadržaja) prihvatio sam kao opštu tvrdnju. Izvor (pph-zablude.txt r. 13) rizik veže za uljane tvari i rase kratke njuške — opšta tvrdnja je bila preširoka. Pisac je suzio; vidi red 29 ispod.
  - Red 33 runde 2 („kada se desilo"): tvrdio sam da ASPCA navodi vrijeme od ingestije. **U dvije keširane ASPCA stranice to ne piše.** „Kada" je sada potvrđeno preko Weingart 2021 (samo čokolada, nivo A) i PPH „very soon after" (pph-zablude.txt r. 12). Status ostaje `potvrdjeno`, s tim ograničenjem.
- **Novo u ovoj rundi:** dva `potvrdjeno-uz-izmjenu` (red 4: „za 30 minuta"; red 29: udisanje) i nekoliko sitnica (vidi dolje).
- **Nije urađeno (svjesno, zbog obima):** T05 „do 72 sata", „prsti u grlo" (T08) — pitanja za veterinara 9 i 11. Nije greška.

## Razlog za `vratiti-piscu` (runda 3 — riješeno u rundi 4, vidi završnu potvrdu)
1. **Red 4 — `potvrdjeno-uz-izmjenu`:** „Znakovi mogu početi za 30 minuta" — izvor kaže *within* 30 minutes (u roku od), a PPH čak „even within 10-15 minutes". „Za 30 minuta" se može čitati kao „nakon pola sata" — blago ublažavanje brzine.
2. **Red 29 — `potvrdjeno-uz-izmjenu`:** udisanje — izvor govori o *povećanom riziku* pri povraćanju, rečenica je bez konteksta („kad?").
3. **Sitnica u zaglavlju:** „dvije stavke su i dalje klinička praksa" — u nacrtu su **tri** (redovi 29, 37, 53 nacrta).
- Nema `opasno`, nema `netacno`, nema `nedovoljno-dokazano`. Obje izmjene su jezičke i pisac ih može riješiti bez novog istraživanja.
- Nakon primjene, tekst ispunjava uslov za `spremno-za-veterinara` (ostaju samo `potvrdjeno` i `klinicka-praksa`).

## Tvrdnje
Linija = broj linije u `02-nacrt.md` (runda 3). Datoteke su u `izvori-cache/2026-11-28-test-saradnje/`. Redovi 4 i 29: vidi završnu potvrdu na vrhu (sada `potvrdjeno`).

| # | ID | Rečenica iz nacrta (citat) | Status | Obrazloženje | Prijedlog izmjene |
|---|---|---|---|---|---|
| 1 | T03 | „Ksilitol je zaslađivač u proizvodima „bez šećera": žvakaćim gumama, bombonama, nekim puterima od kikirikija, kolačima, pasti za zube i nekim tečnim lijekovima." (l. 12) | potvrdjeno | merck-ksilitol.txt r. 18–19: „gums, candies, mints, peanut butter, and baked goods … toothpastes … Sugar-free syrups and elixirs used as medicinal bases". PPH r. 17 isto (toothpastes, gum). „Nekim puterima" je preciznost, ne pojačavanje. Izvor otvoren (keš). | Opciono: „mentama" vratiti nije potrebno. |
| 2 | T03 | „Provjeri sastav na deklaraciji." (l. 12) | potvrdjeno | merck-ksilitol.txt r. 49: „indicates it is "sugar-free," the ingredient list should be checked". | — |
| 3 | T01 | „Kod psa može naglo oboriti šećer u krvi (hipoglikemija)." (l. 14) | potvrdjeno | merck-ksilitol.txt r. 22: „rapid, dose-dependent insulin release that can result in profound hypoglycemia"; nivo A: pubmed-22381181.txt r. 19 „severe hypoglycemia". Termin objašnjen. | — |
| 4 | T01 | „Znakovi mogu početi za 30 minuta." (l. 14) | **potvrdjeno-uz-izmjenu** | merck-ksilitol.txt r. 25: „can develop **within** 30 minutes". „Za 30 minuta" je dvosmisleno i može se čitati kao „tek nakon pola sata"; PPH (pph-ksilitol.txt r. 17) kaže „even within 10-15 minutes". Blago ublažava brzinu; sigurnosni rizik nizak jer tekst kaže „zovi odmah", ali formulacija nije vjerna. | „Znakovi mogu početi već u prvih pola sata." (bez broja 10–15 dok veterinar ne odluči — vidi listu). |
| 5 | T01 | „Kod nekih žvakaćih guma mogu kasniti i do 12–18 sati." (l. 14) | potvrdjeno | merck-ksilitol.txt r. 25: „may be delayed up to 12–18 hours if … (eg, some gum products)". Prijedlog runde 2 primijenjen, vjerno. | — |
| 6 | T02 | „Kod nekih pasa može teško oštetiti jetru, a znakovi ponekad kasne 1–2 dana ili duže." (l. 14) | potvrdjeno | merck-ksilitol.txt r. 19 („less commonly, hepatic injury or failure"), r. 23 („Some dogs … severe hepatic insufficiency or failure"), r. 27 („may not occur until ≥ 24–48 hours"); nivo A: pubmed-30064708.txt r. 20. Izostavljanje „veće količine" opravdano: Lovell 2025 (pubmed-41056358.txt r. 35–36) „dose … was not associated with development of hepatopathy". Napomena: Lovell mjeri *hepatopatiju*, Merck *zatajenje* — različiti ishodi (vidi listu). | — |
| 7 | T06 | „Kod nekih pasa mogu izazvati zatajenje bubrega." (l. 18) | potvrdjeno | merck-grozdje.txt r. 19 („occasionally been associated with development of renal failure in dogs"), r. 45 („in some dogs"). Vjerno, „akutno" izbačeno. | — |
| 8 | T06 | „Nije jasno utvrđeno koja je količina otrovna, a učinak je nepredvidiv." (l. 18) | potvrdjeno | pubmed-39183495.txt r. 20 „no clear toxic dose", r. 32 „toxic dose was difficult to ascertain" (nivo A); merck-grozdje.txt r. 22 „variable effects following ingestion". „Nepredvidiv" je blago jače od „variable" (T06 u istraživanju kaže „promjenljiv"), ali za vlasnika smisleno i sigurno. Merck za veterinare ipak daje okvirni prag (r. 22) — to nije u suprotnosti s „nije jasno utvrđeno". | Opciono: „…a učinak se razlikuje od psa do psa." |
| 9 | T07 | „Povraćanje ili proljev obično počnu u prvih 6–12 sati." (l. 20) | potvrdjeno | merck-grozdje.txt r. 24: „Most dogs … develop vomiting or diarrhea within 6–12 hours". | — |
| 10 | T07 | „Zatim pas može biti malaksao, ne jede i manje mokri." (l. 20) | potvrdjeno | merck-grozdje.txt r. 24 („lethargy, anorexia, abdominal pain, weakness, dehydration, polydipsia"), r. 25 („Oliguric or anuric renal failure"). Vjerno. | — |
| 11 | T07 | „Bubrezi mogu otkazati tokom prva 1–3 dana." (l. 20) | potvrdjeno | merck-grozdje.txt r. 10 („within 24–48 hours"), r. 21 („generally within 72 hours"), r. 25 („within 24–72 hours"). „1–3 dana" pokriva sva tri navoda iste stranice. | — |
| 12 | T04 | „Sadrži teobromin i kofein." (l. 24) | potvrdjeno | merck-cokolada.txt r. 24: „primary toxic principles … theobromine … and caffeine". | — |
| 13 | T04 | „Može izazvati povraćanje, proljev, nemir, drhtanje, napade i poremećaj rada srca." (l. 24) | potvrdjeno | merck-cokolada.txt r. 60–61 (vomiting, diarrhea, restlessness, tremors, seizures, tachycardia, PVCs), r. 20 („cardiac arrhythmias"). Nivo A: pubmed-33788297.txt r. 23 (agitation, tremor, vomiting). | — |
| 14 | T04 | „Kakao prah i tamna čokolada imaju mnogo više tih tvari od mliječne." (l. 24) | potvrdjeno | merck-cokolada.txt r. 32–39: kakao 28,5 mg/g, tamna 5,3–5,6 mg/g, mliječna 2,3 mg/g (tamna ~2,3–2,4×, kakao ~12×). „Mnogo više" je opravdano; bijela čokolada izostavljena, što je sigurnija strana. | Opciono (regionalno korisno): „Kakao prah, čokolada za kuhanje i tamna čokolada…" (nezaslađena 15,5 mg/g, r. 34–35). |
| 15 | T05 | „Znakovi obično počnu u prvih 6–12 sati." (l. 24) | potvrdjeno | merck-cokolada.txt r. 60: „usually occur within 6–12 hours". „Do 72 h" (r. 85) potvrđeno ali nije u tekstu — pitanje za veterinara 9. | — |
| 16 | T10 | „Zovi veterinara odmah, i kad pas izgleda dobro." (l. 28) | potvrdjeno | aspca-sta-uraditi.txt r. 15: „Even if your pet is acting normal, don't wait…". pph-ksilitol.txt r. 18 („as soon as possible"). | — |
| 17 | T01, T02, T05, T07, T10 | „Znakovi mogu kasniti satima ili danima." (l. 28) | potvrdjeno | aspca-sta-uraditi.txt r. 15 („Many poisons can have a delayed effect"); „satima" = guma do 12–18 h, čokolada 6–12 h; „danima" = jetra ≥ 24–48 h, bubrezi 24–72 h. Vjerna sinteza. | — |
| 18 | KP | „Ako se tvoj veterinar ne javlja, zovi najbližu dežurnu veterinarsku ambulantu." (l. 29) | klinicka-praksa | Nema izvora za regionalnu mrežu ni centar za otrovanja (BiH/Srbija). Savjet bezopasan i razuman; američki brojevi ispravno nisu navedeni. | Veterinar potvrđuje. |
| 19 | T10 | „Ponesi ambalažu ili ostatke proizvoda, ako je to sigurno za tebe." (l. 30) | potvrdjeno | aspca-sta-uraditi.txt r. 12 („Gather any leftover packaging or pills"); pph-top10.txt r. 11 („bring it along to the vet"), r. 17 („protect yourself"). | — |
| 20 | T11 | „Nakon ksilitola: povraćanje, slabost, teturanje ili malaksalost mogu biti znak niskog šećera." (l. 34) | potvrdjeno | merck-ksilitol.txt r. 26: „vomiting, weakness, ataxia, lethargy, seizures, and coma". Napadi i koma pokriveni su redom 24 (T12 „bez svijesti … napad"). Drhtanje ispravno izbačeno (nije u listi). | — |
| 21 | T10 | „Javi odmah." (ksilitol, l. 34) | potvrdjeno | T10 (aspca-sta-uraditi.txt r. 13, 15). **Klinička napomena:** kod ksilitola sa znakovima Merck (r. 40, 42) predviđa hospitalizaciju i mjerenje glukoze; hipoglikemija može brzo napredovati do napada. „Javi odmah" nije pogrešno (izvor kaže kontaktiraj), ali da li je primjerenije „kreni odmah" — odluka veterinara. Nije `opasno`, jer red 24 pokriva napad i nesvijest. | Veterinar odlučuje: „Javi odmah" ili „Javi odmah i kreni prema ambulanti". |
| 22 | T07 | „Nakon grožđa: pas mokri malo ili nimalo." (l. 35) | potvrdjeno | merck-grozdje.txt r. 25 (oligurija/anurija). | — |
| 23 | T10 | „Javi odmah." (grožđe, l. 35) | potvrdjeno | T10. Napomena kao u rundi 2: anurija je kasni, težak znak (merck-grozdje.txt r. 25 „most dogs die or are euthanized"; r. 43 „unlikely to survive unless … dialysis"). „Javi" vs. „kreni" — klinička odluka. | Veterinar odlučuje. |
| 24 | T12 | „Bez svijesti, teško diše, krvari ili ima napad: odvezi ga pravo u najbližu ambulantu." (l. 36) | potvrdjeno | aspca-sta-uraditi.txt r. 10: „unconscious, having difficulty breathing, bleeding or having seizures … take your pet directly to a veterinary clinic". Vjerno; „najbližu" je razumna preciznost. | — |
| 25 | T12 | „Ne čekaj povratni poziv." (l. 36) | potvrdjeno | Doslovno nije u izvoru; logična posljedica „directly to a veterinary clinic". Ne pojačava tvrdnju. | Opciono (klinička praksa, ne izvor): „Usput nazovi ambulantu da znaju da dolaziš." |
| 26 | KP | „Isto vrijedi ako se sruši ili ne može stajati." (l. 37) | klinicka-praksa | Nije u T11 (Merck) ni u T12 (ASPCA) — Grep „collapse" u merck-ksilitol.txt: nema. Ispravno označeno. Medicinski razumno, bezopasno. | Veterinar potvrđuje. |
| 27 | T08 | „Ne izazivaj povraćanje na svoju ruku." (l. 41) | potvrdjeno | pph-top10.txt r. 8 („Don't induce vomiting before you call…"); aspca-povracanje.txt r. 8 („can be dangerous"); merck-ksilitol.txt r. 40 („only under veterinary supervision"). | — |
| 28 | T08 | „To radi veterinar kad procijeni da treba." (l. 41) | potvrdjeno | Merck (ksilitol r. 40, čokolada r. 73). Napomena: ASPCA (r. 17) i PPH (r. 9) dopuštaju hidrogen peroksid kod kuće *po uputi stručnjaka* — rečenica je uža od izvora, u skladu s pravilom 3 CLAUDE.md. Sigurnija strana; veterinar zna za razliku. | — |
| 29 | T08 | „Kod pasa kratke njuške i nakon uljanih tvari pas može udahnuti povraćeni sadržaj." (l. 42) | **potvrdjeno-uz-izmjenu** | pph-zablude.txt r. 13: „Inducing vomiting with oily substances can **increase the risk** of aspiration … "smush face" breeds … at higher risk"; pph-zablude.txt r. 19 i aspca-povracanje.txt r. 13 (ulje dato kod kuće → udisanje). Rečenica (a) nema okidač — ne kaže da se rizik odnosi na *povraćanje*, pa stoji nepovezano ispod „ne izazivaj povraćanje"; (b) „može udahnuti" umjesto „veći rizik" implicira da kod ostalih pasa rizika nema. Nije opasno, ali nije vjerno ni jasno. | „Ako pas povraća nakon nečeg uljanog, ili ako je pas kratke njuške, veći je rizik da povraćeni sadržaj udahne u pluća." |
| 30 | T08 | „Ne daj so." (l. 43) | potvrdjeno | merck-so.txt r. 23 („salt as an emetic (no longer recommended)"); pph-zablude.txt r. 17; aspca-povracanje.txt r. 11. | — |
| 31 | T08 | „Može opasno povisiti so u krvi i ugroziti život." (l. 43) | potvrdjeno | aspca-povracanje.txt r. 11: „dangerously high salt levels in your pet's blood … can be life-threatening". Gotovo doslovno. | — |
| 32 | T09 | „Ne daj mlijeko, ulje ni maslac: ne neutrališu otrov, a mogu pogoršati stanje." (l. 44) | potvrdjeno | pph-zablude.txt r. 9 („nothing magical in milk that neutralizes … can sometimes make things worse"), r. 19 („mineral oil, butter, oil, or grease can make a bad situation worse"); pph-top10.txt r. 12; aspca-povracanje.txt r. 13. Napomena: „ne neutrališu" izvor kaže izričito samo za mlijeko; za ulje kaže da šteti — spoj je prihvatljiv. Dvije organizacije nivoa B, nema nivoa A. | — |
| 33 | T09 | „Ne daj nikakav kućni tretman prije razgovora s veterinarom." (l. 45) | potvrdjeno | pph-top10.txt r. 8 („don't administer any sort of treatment before calling…"); aspca-sta-uraditi.txt r. 17; pph-zablude.txt r. 20. | — |
| 34 | T10 | „Šta je pas pojeo — naziv i sastav s ambalaže." (l. 49) | potvrdjeno | pph-top10.txt r. 11 („specific AI, percentage and volume ingested are imperative"); aspca-sta-uraditi.txt r. 12. | — |
| 35 | T10 | „Koliko je otprilike pojeo." (l. 50) | potvrdjeno | aspca-sta-uraditi.txt r. 12 („what and how much"); aspca-povracanje.txt r. 17 („the amount ingested"). | — |
| 36 | T10 | „Kada se to desilo." (l. 51) | potvrdjeno | pubmed-33788297.txt r. 33 („the time of ingestion are important factors", samo čokolada, nivo A); pph-zablude.txt r. 12 („only … helpful if performed very soon after"). ASPCA keširane stranice vrijeme **ne** navode (ispravka runde 2). | — |
| 37 | T10 | „Koliko pas teži." (l. 52) | potvrdjeno | aspca-sta-uraditi.txt r. 14: „breed, age, weight and health". Ranije `klinicka-praksa`, sada potvrđeno. | — |
| 38 | KP | „Šta si primijetio od tada." (l. 53) | klinicka-praksa | Ispravno označeno, bezopasno. **Napomena:** izvor postoji — aspca-sta-uraditi.txt r. 14 („how they are doing") i pph-top10.txt r. 13 („we will ask you how the patient is doing"). Istraživač može proširiti T10 i tada ovo postaje `potvrdjeno`; nije uslov za objavu. | Istraživač (opciono): dodati u T10. |

## Medicinske rečenice bez oznake
- **Naslov „Kada je još hitnije"** (l. 32) — primijenjeno prema rundi 2; više ne implicira da je ostalo „manje hitno". Bez prigovora.
- **„Ovaj vodič ne zamjenjuje pregled kod veterinara."** (l. 55) — disclaimer, ne traži izvor; za `uskladjenost`.
- **Zaglavlje (l. 2)** — nije medicinska tvrdnja, ali sadrži **netačan broj**: „dvije stavke su i dalje klinička praksa autora". U tekstu su **tri**: l. 29 (dežurna ambulanta), l. 37 (sruši se / ne može stajati), l. 53 (šta si primijetio). Isto netačno ponovljeno u odjeljku „Izmjene nakon recenzije" (l. 84). Prijedlog: „tri stavke". *(Ispravljeno u rundi 4.)*
- **„Pitanja za veterinara"** (l. 59–74) — radna bilješka sa brojkama (> 500 mg/kg, 10–15 minuta, „within 2 hours"). Označena za uklanjanje; mora biti uklonjena prije objave.

## Sitnice (ne mijenjaju status, ali ih treba ispraviti)
1. **Nacrt, l. 2 i l. 84:** „dvije" stavke kliničke prakse → **tri** (vidi gore). *(Ispravljeno u rundi 4.)*
2. **Nacrt, l. 82:** obim „oko 314 riječi … nije provjereno alatom" — iskreno navedeno; QA treba izbrojati alatom.
3. **Nacrt, pitanje 3 (l. 65):** pisac navodi samo ASPCA „how they are doing"; i PPH (pph-top10.txt r. 13) pita isto — argument za `potvrdjeno` je jači nego što piše.
4. **Istraživanje, T05 napomena:** „„72 h" je u rundi 3 bilo `niska`" — trebalo bi „u rundi 2" (runda 3 je ova u kojoj je ispravljeno).
5. **Istraživanje, sažetak za pisca vs. T06:** sažetak kaže „učinak je nepredvidiv", tabela T06 kaže „promjenljiv" (Merck: „variable"). Neusklađeno; za vlasnika nije štetno.
6. **Istraživanje, neslaganja (Downs 2026):** „vrsta i količina faktori rizika — hipoteza, nije potvrđeno" blago umanjuje sažetak: u rezultatima piše „Risk factors **significantly associated** … type of VVF (fresh vs. dry), the amount ingested and age of the dog" (pubmed-43054498.txt r. 35–37); hipoteza je u zaključku i ograničenjima („hypotheses generated need further testing", r. 40). Tačnije: „statistički povezano u retrospektivnim podacima, treba potvrditi".
7. **Istraživanje, T02 / neslaganja (Lovell 2025):** „Lovell 2025 to ne potvrđuje" (vezu s > 500 mg/kg) — Lovell mjeri **hepatopatiju**, a Merckov prag se odnosi na **teško oštećenje / zatajenje**; u Lovellu niko nije imao zatajenje. Ishodi nisu isti, pa „neslaganje" nije direktno. Zaključak za vlasnika („kod nekih pasa") ostaje ispravan.
8. **Istraživanje, Downs 2026:** 4,6 % smrtnosti odnosi se samo na slučajeve koje su prijavili veterinari *i* koji su imali praćenje (744 od 3150 imalo je praćenje uopšte, r. 32–34); autor Bates je zaposlenik VPIS (r. 52–53). Bitno za veterinara pri tumačenju „pozitivne prognoze".

## Nedostajuća upozorenja
1. **Ne ostavljaj psa samog / prati ga** — pph-top10.txt r. 13: „Don't leave your pet alone after a potential intoxication … Someone should be watching your dog at all times". Izvor postoji (nivo B), relevantno za odložene znakove (guma 12–18 h, jetra, bubrezi). **Preporučujem dodati** (npr. „Ne ostavljaj psa samog dok ne razgovaraš s veterinarom."). Nije uslov za `spremno-za-veterinara`, ali je sigurnosno korisno. *(Runda 4: upisano kao pitanje 13 za veterinara; za tekst treba prvo tvrdnja u istraživanju.)*
2. **Ukloni psa od izvora** i provjeri druge ljubimce — aspca-sta-uraditi.txt r. 10. Opciono.
3. **Ako je pas povratio, pogledaj ima li ostataka proizvoda** (pomaže proceni količine) — aspca-sta-uraditi.txt r. 12. Opciono.
4. **Čokoladni kolači mogu sadržavati grožđice ili ksilitol** — PPH (pph-cokolada.txt r. 17). Regionalno korisno (praznični kolači). Opciono.
5. **Prsti u grlo** — izvor potvrđuje (aspca-povracanje.txt r. 12; pph-top10.txt r. 9: psi „are more likely to bite you than vomit"). Bezbjedno dodati; pitanje 11 je za veterinara.
6. **Brojevi ASPCA/PPH** — ispravno nisu navedeni (američki, PPH naplaćuje). Zadržati tako i u marketingu.

## Lista za veterinara (obavezno lično potvrditi)

**Klinička praksa autora (3):**
- [ ] l. 29 — „Ako se tvoj veterinar ne javlja, zovi najbližu dežurnu veterinarsku ambulantu." Postoji li regionalni centar/linija za otrovanja životinja (BiH/Srbija)? (nema izvora)
- [ ] l. 37 — „Isto vrijedi ako se sruši ili ne može stajati." (kolaps nije u Merck listi T11 ni u ASPCA listi T12)
- [ ] l. 53 — „Šta si primijetio od tada." (izvor zapravo postoji: ASPCA, PPH — vidi red 38)

**Kliničke odluke o formulaciji:**
- [ ] Red 21 — ksilitol sa znakovima niskog šećera: „Javi odmah" ili „kreni odmah"? (Merck: kod znakova hospitalizacija; povraćanje izaziva samo veterinar i samo kod psa bez znakova)
- [ ] Red 23 — grožđe, malo/nimalo mokraće: „Javi odmah" ili „kreni odmah"? (Merck: kad nastane anurija, većina pasa ugine bez dijalize)
- [ ] Red 28 — tekst ne prenosi da ASPCA/PPH dopuštaju hidrogen peroksid kod kuće po uputi stručnjaka (pravilo 3). Potvrdi da je to željeni stav; ako veterinar telefonom kaže drugačije, vlasnik ima kontradikciju.
- [ ] T05 — vratiti „do 72 sata u teškim slučajevima" (sada potvrđeno, merck-cokolada.txt r. 85)?
- [ ] T08 — dodati „prsti u grlo ne pomažu i pas te može ujesti" (potvrđeno)?
- [ ] Ranije javljanje je bolje (Merck čokolada: povraćanje „within 2 hours"; PPH „very soon after") — dodati bez broja?
- [ ] E967 kao oznaka ksilitola — `NEPROVJERENO — iz opšteg znanja`; nema u kešu (Grep). Pominjati ili ne?
- [ ] Pitanje 13 — „Ne ostavljaj psa samog dok ne razgovaraš s veterinarom." (PPH; tvrdnja još nije u istraživanju) — dodati ili ne?

**Neslaganja izvora:**
- [ ] **Ksilitol, početak — PPH „even within 10-15 minutes" (pph-ksilitol.txt r. 17) vs. Merck „within 30 minutes" (merck-ksilitol.txt r. 25).** Nisu kontradiktorni (oba su gornja granica „u roku od"), ali vlasniku treba jedna poruka. Tekst sada: „već u prvih pola sata".
- [ ] **Ksilitol, jetra — Lovell 2025 vs. Merck prag.** Merck: teško oštećenje/zatajenje kod nekih pasa > 500 mg/kg (r. 23, 48). Lovell 2025 (95 pasa, retrospektivno, sažetak): hepatopatija kod 49,5 %, doza nije povezana s hepatopatijom, nijedno zatajenje; povezanost s znakovima prije dolaska, izostankom izazvanog povraćanja i hipokalemijom. Različiti ishodi (hepatopatija vs. zatajenje). Nacrt piše „kod nekih pasa", bez veze s količinom — potvrdi.
- [ ] **Grožđe, prognoza — Downs 2026 vs. Merck.** Merck: kad nastane anurija, većina pasa ugine ili bude eutanazirana. Downs 2026 (VPIS, UK): 4,6 % smrtnosti među slučajevima veterinara s praćenjem, „commonly associated with a positive prognosis"; vrsta (svježe/suho), količina i dob statistički povezani s mogućim oštećenjem bubrega. Selektivno praćenje (744/3150), autor iz VPIS. Nacrt ne navodi prognozu ni jedne strane — potvrdi da tako ostaje.
- [ ] **Grožđe, vrijeme zatajenja bubrega** — ista Merck stranica: 24–48 h, 24–72 h, „within 72 hours". Nacrt: „tokom prva 1–3 dana".
- [ ] **T09 (mlijeko, ulje, maslac, kućni tretman)** — dvije organizacije nivoa B (PPH, ASPCA), nema nivoa A. Potvrđuješ?

**Sve brojčane vrijednosti u tekstu za vlasnika:**
- [ ] Ksilitol: znakovi „već u prvih pola sata" (Merck: within 30 min; PPH: within 10–15 min).
- [ ] Ksilitol, žvakaće gume: „i do 12–18 sati" (Merck: delayed up to 12–18 h).
- [ ] Ksilitol, jetra: „1–2 dana ili duže" (Merck: ≥ 24–48 h; enzimi rastu već za 4–12 h — nije u tekstu).
- [ ] Grožđe: povraćanje/proljev „u prvih 6–12 sati" (Merck: within 6–12 h).
- [ ] Grožđe: zatajenje bubrega „tokom prva 1–3 dana" (Merck: 24–48 / 24–72 / within 72 h).
- [ ] Čokolada: znakovi „u prvih 6–12 sati" (Merck: within 6–12 h).
- [ ] „Satima ili danima" (sinteza T01, T02, T05, T07).
- [ ] **Ne smije ući u tekst za vlasnika** (potvrđeno u izvorima, samo kontekst): ksilitol > ~100 mg/kg i > 500 mg/kg; metilksantini po vrsti čokolade (28,5 / 15,5 / 5,3–5,6 / 2,3 / 0,04 mg/g); 20 / 40–50 / ≥ 60 mg/kg, LD50; grožđe „> 1 bobica / 4,5 kg"; so ~4 g/kg (znakovi 2–3 g/kg); postoci 62,5 %, 49,5 %, 4,6 %; protokoli i lijekovi iz Merck.
