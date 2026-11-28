# Medicinska recenzija: 2026-11-28-test-saradnje — „Pas je pojeo ksilitol, grožđe ili čokoladu" (TEST — nije za objavu)

- **Ukupna preporuka:** `vratiti-piscu`
- **Pregledano:** 29 od 29 medicinskih rečenica (27 s oznakom `[Txx]`/`[NEDOSTAJE]` + 2 bez oznake)
- **Napomena:** AI recenzija ne predstavlja odobrenje. Konačnu odluku donosi veterinar.

## Kako su izvori provjereni (iskreno)
- **`WebFetch`: odbijen od proksija** ("proxy refused the connection") za sve pokušane adrese:
  merckvetmanual.com (ksilitol, čokolada, grožđe), aspca.org, petpoisonhelpline.com.
  Zaključak: **izvor nije otvoren** — nijedna stranica izvora nije pročitana u cjelini.
- **`WebSearch`: radio.** Provjera se oslanja na doslovne citate iz rezultata pretrage koji
  navode Merck/MSD Veterinary Manual (prof. verzija), ASPCA, ASPCApro i Pet Poison Helpline.
  Status `potvrdjeno` ispod zato znači: *citat iz izvora nivoa B viđen u rezultatu pretrage;
  izvor nije otvoren*. Prije objave neko mora otvoriti svaki link (ostaje `NEPROVJERENO`).
- Nijedna tvrdnja nema potvrdu izvora nivoa A, osim indirektno (JVECC 2016 o hidrogen
  peroksidu i jednjaku — viđen u pretrazi, nije otvoren, nije u `01-istrazivanje.md`).

## Razlog za `vratiti-piscu`
- 2 × `nedovoljno-dokazano` koje pisac/istraživač može riješiti (T05 „do 3 dana"; T08 „oštetiti jednjak").
- 1 × pogrešna oznaka izvora (red 12 — „dežurna ambulanta" označena `[T10]`, a T10 to ne kaže).
- 9 × `potvrdjeno-uz-izmjenu` koje još **nisu primijenjene** (među njima sigurnosno važne:
  kašnjenje znakova kod žvakaćih guma s ksilitolom i formulacija „za 6–12 sati").
- Nema statusa `opasno`. Nijedan savjet u nacrtu, ako ga vlasnik slijedi, ne šteti psu direktno,
  jer nacrt dosljedno kaže „zovi odmah, i kad pas izgleda dobro". Ipak, propusti iz odjeljka
  „Nedostajuća upozorenja" moraju se riješiti prije veterinara.

## Tvrdnje
| # | ID | Rečenica iz nacrta (citat) | Status | Obrazloženje | Prijedlog izmjene |
|---|---|---|---|---|---|
| 1 | T03 | „Ksilitol je zaslađivač u proizvodima „bez šećera": žvakaćim gumama, bombonama, mentama, nekim puterima od kikirikija, kolačima i nekim tečnim lijekovima za ljude." | potvrdjeno | Merck (citat u pretrazi): „gums, candies, peanut butters, and baked goods"; „sugar-free syrups and elixirs used as medicinal bases (eg, liquid gabapentin formulations)". „Kolači" je uže od „pekarski proizvodi", ali nije netačno. Izvor nije otvoren. | Opciono: „kolačima i drugim pecivima", dodati „pastom za zube" (Merck pominje i paste za zube — provjeriti otvaranjem izvora) i „Provjeri deklaraciju." |
| 2 | T01 | „Kod psa naglo obara šećer u krvi." | potvrdjeno-uz-izmjenu | Izvor: brzo, **o dozi zavisno** oslobađanje inzulina → hipoglikemija. Nacrt tvrdi to kao izvjesnost za svaku količinu (pojačavanje). CLAUDE.md traži i termin + objašnjenje. | „Kod psa može naglo oboriti šećer u krvi (hipoglikemija)." |
| 3 | T01 | „Znakovi mogu početi već za 30 minuta." | potvrdjeno-uz-izmjenu | Merck: znakovi „within 30 minutes … or may be delayed up to 12–18 hours" kod nekih žvakaćih guma. Pisac je kašnjenje svjesno izostavio. **Sigurnosni rizik:** žvakaća guma je najčešći izvor ksilitola; vlasnik čiji pas sat vremena nakon gume izgleda dobro može zaključiti da je opasnost prošla. Ublažavanje tvrdnje izvora. | „Znakovi mogu početi već za 30 minuta, a kod žvakaćih guma i tek nakon 12–18 sati." (vidi i stavku o znakovima hipoglikemije u Nedostajućim upozorenjima) |
| 4 | T02 | „Kod veće količine može teško oštetiti jetru, a to se ponekad vidi tek nakon 1–2 dana." | potvrdjeno-uz-izmjenu | Merck: „Clinical signs of liver injury may not occur until ≥ 24–48 hours". Znak „≥" znači „1–2 dana ili kasnije"; nacrt sužava rok. Izvor nije otvoren. | „…a to se ponekad vidi tek nakon 1–2 dana ili kasnije." |
| 5 | T06 | „Mogu izazvati akutno oštećenje bubrega." | potvrdjeno | Merck: grožđe/grožđice uzrokuju akutno oštećenje bubrega kod psa. Formulacija vjerna („mogu"). Izvor nije otvoren. Termin „akutno" bez objašnjenja za laike. | Opciono: „nagli (akutni) prestanak rada bubrega" ili „teško oštećenje bubrega". |
| 6 | T06 | „Nema količine za koju se pouzdano zna da je sigurna." | potvrdjeno-uz-izmjenu | Merck to ne kaže doslovno — kaže da sadržaj toksina varira i navodi prag rizika (samo za veterinara). ASPCA APCC (pretraga, nivo B): grožđe/grožđice „not be given to pets in any amount"; neki psi obole od jedne bobice. Tvrdnja je tačna kao parafraza, ali T06 je pripisuje samo Merck-u. | Zadržati rečenicu; istraživač u T06 da doda ASPCA (ASPCApro „grapes.pdf" / ASPCA „Leah's Close Call") kao izvor upravo za „nema sigurne količine". |
| 7 | T07 | „Povraćanje ili proljev obično počnu za 6–12 sati, a bubrezi mogu otkazati tokom prva 1–3 dana." | potvrdjeno-uz-izmjenu | Merck: „vomiting or diarrhea **within** 6–12 hours"; zatajenje bubrega 24–48 h / 24–72 h / „within 72 h" zavisno od verzije — „1–3 dana" je pošten opšti okvir. Problem: „počnu za 6–12 sati" čita se kao „tek nakon 6 sati"; izvor kaže „u roku od". Izostavljeni su znakovi koje vlasnik može vidjeti (malaksalost, ne jede, **malo ili nimalo mokraće**). | „Povraćanje ili proljev obično počnu u prvih 6–12 sati. Zatim pas može biti malaksao, ne jede i manje mokri. Bubrezi mogu otkazati tokom prva 1–3 dana." |
| 8 | T04 | „Sadrži teobromin i kofein." | potvrdjeno | Merck (pretraga): oba metilksantina doprinose toksičnosti. Izvor nije otvoren. | — |
| 9 | T04 | „Može izazvati povraćanje, proljev, nemir, drhtanje, napade i poremećaj rada srca." | potvrdjeno | Merck: povraćanje, proljev, polidipsija, nemir, tahikardija, napadi; vjerno (izostavljena pojačana žeđ — nije greška). Izvor nije otvoren. | Opciono: „napade (grčeve)" i „ubrzan ili nepravilan rad srca" — razumljivije laiku. |
| 10 | T05 | „Znakovi obično počnu za 6–12 sati i mogu trajati do 3 dana." | nedovoljno-dokazano | (a) Početak: Merck (aktuelno poglavlje) „usually occur **within** 6–12 hours" — potvrđeno, ali ista greška u formulaciji kao red 7. (b) „Do 72 h": pretraga je to našla **samo u starijoj verziji Merck stranice** (redirectid=98), ne u aktuelnom poglavlju. Dok se izvor ne otvori, „do 3 dana" nije potvrđeno; istraživač je T05 dao sigurnost „visoka" bez te napomene. | „Znakovi obično počnu u prvih 6–12 sati." Dio „do 3 dana" zadržati tek kad istraživač otvori aktuelnu Merck stranicu i potvrdi; inače izbaciti ili zamijeniti s „i mogu trajati više dana" uz potvrdu veterinara. |
| 11 | T10 | „Zovi veterinara odmah, i kad pas izgleda potpuno dobro." | potvrdjeno | Pet Poison Helpline (pretraga): „even if your pet is acting normal, contact your veterinarian … as soon as possible". Izvor nije otvoren. | — |
| 12 | T10 | „Ako se tvoj veterinar ne javlja, zovi najbližu dežurnu veterinarsku ambulantu." | klinicka-praksa | **Pogrešna oznaka:** T10 kaže „veterinar ili centar za otrovanja"; nijedan izvor ne govori o regionalnoj dežurnoj ambulanti (istraživanje: regionalni centar — nema izvora). Savjet je razuman i nije opasan, ali nije izvorna tvrdnja. | Ukloniti `[T10]` i označiti „[klinička praksa autora — čeka potvrdu veterinara]". Dodati: „Ne čekaj da se tvoj veterinar javi — ako se ne javlja za nekoliko minuta, kreni u najbližu dežurnu ambulantu." (rok potvrđuje veterinar) |
| 13 | T10 | „Ponesi ambalažu ili ostatke proizvoda, ako je to sigurno za tebe." | potvrdjeno | Pet Poison Helpline: „gather any remaining packaging… to help identify what, and how much". Izvor nije otvoren. | — |
| 14 | T10 | „Ne čekaj da se pojave znakovi." | potvrdjeno | Isti izvor kao red 11 (zovi i kad je pas normalan). | — |
| 15 | T02, T05 | „Pas se može pogoršati i kad u početku izgleda dobro." | potvrdjeno | Slijedi iz T01 (kašnjenje 12–18 h), T02 (jetra ≥ 24–48 h), T05 i T07 (6–12 h). Vjerna sinteza. | Dodati i `[T07]` (grožđe) jer i tamo vrijedi. |
| 16 | T08 | „Ne izazivaj povraćanje na svoju ruku." | potvrdjeno | ASPCA i Pet Poison Helpline (pretraga): „Do NOT induce vomiting without consulting a vet". Izvor nije otvoren. | — |
| 17 | T08 | „To radi veterinar kad procijeni da treba." | potvrdjeno | Merck navodi indukciju povraćanja od strane veterinara kao dio zbrinjavanja (rana dekontaminacija — viđeno u pretrazi za ksilitol i grožđe). Izvor nije otvoren. | — |
| 18 | T08 | „Povraćanje kod kuće može oštetiti jednjak, a pas može udahnuti sadržaj." | nedovoljno-dokazano | Udisanje (aspiracija): ASPCA/ASPCApro potvrđuju (posebno kod ulja, pasa s napadima/bez refleksa gutanja). **Jednjak:** nijedan izvor naveden u T08 (ASPCA, PPH, Merck „Salt Toxicosis", prikaz slučaja 1997) to ne kaže prema pretrazi. Oštećenje jednjaka i želuca dokumentovano je za **3 % hidrogen peroksid** kao sredstvo (JVECC 2016, 6 pasa; viđeno u pretrazi, nije otvoreno) — dakle šteti sredstvo, ne „povraćanje" samo po sebi. Uzročnost u rečenici je netačno postavljena. | „Sredstva za povraćanje koja ljudi daju kod kuće mogu oštetiti jednjak i želudac, a pas može udahnuti povraćeni sadržaj u pluća." Istraživač da u T08 doda JVECC 2016 (Niedzwecki i sar.? — autore provjeriti) kao izvor nivoa A. Ne imenovati hidrogen peroksid kao opciju. |
| 19 | T08 | „Ne daj so." | potvrdjeno | ASPCA: so izaziva opasno visok nivo natrija; veterinarski izvori: so nije pouzdano sredstvo za povraćanje i može izazvati po život opasnu hipernatremiju. Izvor nije otvoren. | — |
| 20 | T08 | „Može izazvati teško trovanje solju." | potvrdjeno-uz-izmjenu | Tačno, ali „teško" ublažava izvor: zabilježeni su i smrtni ishodi (T08, prikaz slučaja; ASPCApro: pola kašičice soli može izazvati hipernatremiju kod psa od 6 kg — broj samo za veterinara). | „Može izazvati teško, ponekad smrtonosno trovanje solju." |
| 21 | T09 | „Ne daj mlijeko, ulje ni maslac." | potvrdjeno | Pet Poison Helpline (Flint C., DVM; pretraga): mlijeko u većini slučajeva ne pomaže i može pogoršati; rizik od ulja, maslaca ili masnoće veći od koristi. Jedna organizacija, nivo B. | — |
| 22 | T09 | „Ne neutrališu otrov, a ulje i masnoća mogu pogoršati stanje." | potvrdjeno-uz-izmjenu | Za ova tri otrova tačno. Kao opšta tvrdnja „otrov" je preširoka: ASPCA APCC navodi da mlijeko *može* pomoći kod nekih trovanja (npr. iritacija od nekih biljaka), ali nije „lijek za sve". ASPCA: povraćanje nakon ulja može dovesti do udisanja ulja u pluća (upala pluća). | „Ne neutrališu ove otrove. Mlijeko može izazvati proljev, a ulje i masnoća mogu pogoršati stanje." Dodati opšte pravilo: „Ne daj ništa na usta bez upute veterinara." (PPH: „Do NOT give any home antidotes.") |
| 23 | T10 | „Šta je pas pojeo — naziv i sastav s ambalaže." | potvrdjeno | PPH: ambalaža služi da se utvrdi „what" je pas pojeo. | — |
| 24 | T10 | „Koliko je otprilike pojeo." | potvrdjeno | PPH: „…and how much your pet may have ingested". | — |
| 25 | T10 | „Kada se to desilo." | potvrdjeno-uz-izmjenu | Vrijeme je u izvorima potkrijepljeno samo nivoom C (Pets Plus Us) prema pretrazi; logično slijedi iz vremenskih okvira u T01/T05/T07, ali formalno je klinička praksa. Sadržajno nesporno. | Zadržati; veterinar potvrđuje kao kliničku praksu, ili istraživač nađe nivo B (ASPCA „What to Do if Your Pet Is Poisoned"). Opciono: „Kada se to desilo (što tačnije, npr. „oko 14 h")." |
| 26 | T10 | „Koliko pas teži." | klinicka-praksa | Potkrijepljeno samo izvorom nivoa C (Pets Plus Us) — CLAUDE.md: nivo C nikad nije jedini izvor. Medicinski logično (doze se računaju po kg). | Označiti „[klinička praksa autora]" umjesto `[T10]`, ili dopuna izvora. Veterinar potvrđuje. |
| 27 | NEDOSTAJE | „Šta si primijetio od tada, npr. povraćanje ili nemir." | klinicka-praksa | Nema izvora; pisac je to ispravno označio. Medicinski korisno i bezopasno. | Zadržati uz oznaku „klinička praksa autora" ako veterinar potvrdi. Proširiti primjerom za ksilitol: „slabost, teturanje, napadi". |

## Medicinske rečenice bez oznake
- **Red 28 — „Ovaj kratki vodič pomaže ti u prvim minutama."** (red 8 nacrta) — implicitna tvrdnja
  o hitnosti; nije činjenična tvrdnja koja traži izvor. Bez prigovora. Status: nije potrebna oznaka.
- **Red 29 — „Ovaj vodič ne zamjenjuje pregled kod veterinara. Služi da brže i mirnije reaguješ."**
  (red 48) — disclaimer, ne medicinska tvrdnja; pregled formulacije pripada agentu `uskladjenost`.
- Odjeljak „Pitanja za veterinara" (redovi 52–62) je radna bilješka i **mora se ukloniti iz
  verzije za objavu**; sadrži brojke (12–18 h, 24–48 h, 72 h) bez oznaka.
- **Zaglavlje (red 2): „Status: `ceka-odobrenje`."** — Nije medicinska rečenica, ali preporučujem
  **uklanjanje**. Prema `docs/odobrenje/SISTEM-ODOBRENJA.md` (odj. 3) status vodi samo
  `ODOBRENJE.md`, a `ceka-odobrenje` postavlja orkestrator tek kad recenzent da
  `spremno-za-veterinara` — što ovdje nije slučaj. Dupli status je preuranjen i može se razići
  sa stvarnim (npr. nacrt ostane `ceka-odobrenje` nakon odluke). Prijedlog:
  „Status: vidi `ODOBRENJE.md`." Oznaku „TEST — NIJE ZA OBJAVU" zadržati.

## Nedostajuća upozorenja
1. **Znakovi niskog šećera kod ksilitola (crvena zastava) — nedostaju.** Vlasnik ne zna šta da
   prati: povraćanje, slabost, teturanje, drhtanje, napadi, kolaps. Bez toga „ne čekaj znakove"
   nema praktičnu dopunu za situaciju kad su znakovi već tu. Izvor: Merck „Xylitol Toxicosis in
   Dogs" (istraživač da doda atomičnu tvrdnju, npr. T11).
2. **Kašnjenje 12–18 h kod žvakaćih guma** (vidi red 3) — sigurnosno važno, vratiti u tekst.
3. **„Kreni odmah", ne samo „zovi":** ako pas ima napad, kolabira, ne može stajati ili je
   bez svijesti — odmah u najbližu ambulantu, ne čekati povratni poziv. Klinička praksa — veterinar
   potvrđuje formulaciju.
4. **Grožđe: smanjeno ili izostalo mokrenje** kao crvena zastava (T07 to sadrži, nacrt ne).
5. **Opšte pravilo „Ne daj ništa na usta (hranu, lijekove, kućne pripravke) bez upute
   veterinara"** — PPH: „Do NOT give any home antidotes"; nacrt nabraja samo so, mlijeko, ulje,
   maslac. Ne imenovati hidrogen peroksid kao opciju (pravilo projekta).
6. **Grožđice u kolačima i pecivu** (regionalno — praznični kolači) — vlasnik često ne prepozna
   izvor. Kontekst, ne tvrdnja; opciono.
7. **Tamna čokolada / kakao** — otvoreno pitanje veterinaru (pisac je ispravno izostavio do
   potvrde). Bez toga vlasnik ne može procijeniti ozbiljnost, ali „zovi odmah" pokriva rizik.
8. **Upozorenje za mail/objave:** brojevi ASPCA/PPH su američki i plaćeni — nacrt ih ispravno
   ne navodi; zadržati tako.

## Šta treba uraditi prije sljedeće recenzije
- **Pisac:** primijeniti izmjene u redovima 2, 3, 4, 7, 10, 12, 18, 20, 22, 26; dodati crvene
  zastave 1–5; ukloniti zaglavlje sa statusom i odjeljak „Pitanja za veterinara" iz verzije za objavu.
- **Istraživač (preko orkestratora):** (a) otvoriti aktuelnu Merck stranicu o čokoladi i
  potvrditi/oboriti „do 72 h" (T05); (b) dodati izvor za oštećenje jednjaka/želuca sredstvima za
  povraćanje (JVECC 2016 — autore, DOI provjeriti); (c) dodati ASPCA izvor za „nema sigurne
  količine" (T06); (d) atomična tvrdnja o znakovima hipoglikemije (Merck); (e) nivo B izvor za
  „kada" i „težina" (T10) ako postoji. Sve ostaje `NEPROVJERENO` dok se stranice ne otvore.

## Lista za veterinara (obavezno lično potvrditi)
**Klinička praksa / nedovoljno dokazano:**
- [ ] Red 10 (T05) — „znakovi mogu trajati do 3 dana" (nedovoljno-dokazano; samo starija verzija Merck-a).
- [ ] Red 18 (T08) — „povraćanje kod kuće može oštetiti jednjak" (nedovoljno-dokazano; predložena preformulacija).
- [ ] Red 12 — „ako se veterinar ne javlja, zovi najbližu dežurnu ambulantu" — je li dovoljno za BiH/Srbiju; postoji li regionalna linija za otrovanja?
- [ ] Red 26 — „koliko pas teži" kao klinička praksa.
- [ ] Red 27 — „šta si primijetio od tada" kao klinička praksa.
- [ ] Red 25 — „kada se to desilo" (formalno samo nivo C izvor).
- [ ] Red 6 (T06) — „nema sigurne količine" za grožđe, bez ijednog broja.
- [ ] T09 (redovi 21–22) — mlijeko/ulje/maslac: samo jedna organizacija nivoa B; potvrđuješ li kao kliničku praksu?
- [ ] Nedostajuće upozorenje 3 — kada „kreni odmah" umjesto „zovi" (napad, kolaps).
- [ ] Tamna čokolada / kakao opasniji od mliječne — dodati ili ne?
- [ ] E967 kao oznaka ksilitola na deklaraciji (`NEPROVJERENO — iz opšteg znanja`).

**Sve brojčane vrijednosti u nacrtu (izvori nisu otvoreni — potvrditi lično):**
- [ ] Ksilitol: znakovi „već za 30 minuta" (Merck: within 30 min).
- [ ] Ksilitol, žvakaće gume: kašnjenje „do 12–18 sati" (predloženo za vraćanje u tekst).
- [ ] Ksilitol, jetra: „tek nakon 1–2 dana" (Merck: ≥ 24–48 h) — predloženo „1–2 dana ili kasnije".
- [ ] Grožđe: povraćanje/proljev „6–12 sati" (Merck: within 6–12 h) — predloženo „u prvih 6–12 sati".
- [ ] Grožđe: zatajenje bubrega „tokom prva 1–3 dana" (Merck: 24–48 h / 24–72 h / within 72 h).
- [ ] Čokolada: znakovi „6–12 sati" (Merck: within 6–12 h) — predloženo „u prvih 6–12 sati".
- [ ] Čokolada: trajanje „do 3 dana" (vidi gore — nedovoljno-dokazano).
- [ ] Ne nalazi se u nacrtu i ne smije ući u tekst za vlasnika: sve mg/kg vrijednosti, „> 1 bobica / 4,5 kg", 62,5 % smrtnosti, količina soli (ASPCApro) — samo kontekst za veterinara.

## Izvori viđeni u ovoj recenziji (samo kroz WebSearch — izvor nije otvoren)
- Merck Veterinary Manual: [Xylitol Toxicosis in Dogs](https://www.merckvetmanual.com/toxicology/food-hazards/xylitol-toxicosis-in-dogs) · [MSD ogledalo](https://www.msdvetmanual.com/toxicology/food-hazards/xylitol-toxicosis-in-dogs)
- Merck Veterinary Manual: [Chocolate Toxicosis in Animals](https://www.merckvetmanual.com/toxicology/food-hazards/chocolate-toxicosis-in-animals) · [starija verzija (redirectid=98)](https://www.merckvetmanual.com/toxicology/food-hazards/chocolate?redirectid=98)
- Merck Veterinary Manual: [Grape, Raisin, and Tamarind Toxicosis in Dogs](https://www.merckvetmanual.com/toxicology/food-hazards/grape-raisin-and-tamarind-vitis-spp-tamarindus-spp-toxicosis-in-dogs) · [MSD: Raisin and Grape Toxicosis](https://www.msdvetmanual.com/toxicology/food-hazards/raisin-and-grape-toxicosis-in-dogs)
- ASPCA: [Is It Ever Safe to Induce Vomiting?](https://aspca.org/news/it-ever-safe-induce-vomiting) · [When Not to Use Emetics (ASPCApro)](https://www.aspcapro.org/resource/when-not-use-emetics-dogs-and-cats) · [grapes.pdf (ASPCApro)](https://www.aspcapro.org/sites/default/files/grapes.pdf) · [Leah's Close Call](https://www.aspca.org/news/leahs-close-call-handful-grapes-nearly-cost-one-dog-her-life) · [What to Do if Your Pet Is Poisoned](https://www.aspca.org/node/61910)
- Pet Poison Helpline: [početna](https://petpoisonhelpline.com/) · [Top Ten Things…](https://www.petpoisonhelpline.com/uncategorized/top-ten-things-to-remember-when-your-pet-is-poisoned/) · [Five Pet Poisoning First Aid Misconceptions](https://www.petpoisonhelpline.com/uncategorized/five-pet-poisoning-first-aid-misconceptions/)
- JVECC 2016: [Effects of oral 3% hydrogen peroxide used as an emetic on the gastroduodenal mucosa of healthy dogs](https://read.qxmd.com/read/27973761/effects-of-oral-3-hydrogen-peroxide-used-as-an-emetic-on-the-gastroduodenal-mucosa-of-healthy-dogs) (nivo A; autori nisu provjereni)
