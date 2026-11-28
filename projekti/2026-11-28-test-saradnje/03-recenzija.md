# Medicinska recenzija: 2026-11-28-test-saradnje — „Pas je pojeo ksilitol, grožđe ili čokoladu" (TEST — nije za objavu)

**Runda 2** (ponovna recenzija nakon izmjena pisca; `01-istrazivanje.md` nepromijenjen)

- **Ukupna preporuka:** `vratiti-piscu`
- **Pregledano:** 37 od 37 medicinskih rečenica (35 s oznakom `[Txx]` / `[NEDOSTAJE]` / klinička praksa + 2 bez oznake)
- **Statusi (35 označenih rečenica):** potvrdjeno 28 · potvrdjeno-uz-izmjenu 2 (neprimijenjeno) · nedovoljno-dokazano 1 · klinicka-praksa 4 · netacno 0 · opasno 0
- **Napomena:** AI recenzija ne predstavlja odobrenje. Konačnu odluku donosi veterinar.

## Promjene u odnosu na rundu 1
- **Primijenjeno (provjereno u nacrtu):** redovi 2, 4, 7, 10, 12, 15, 18, 20, 22, 26, 27 iz runde 1; zaglavlje
  („Status: vidi `ODOBRENJE.md`"); nedostajuća upozorenja 1–5 dodana; „Pitanja za veterinara" označena
  kao radna bilješka za uklanjanje.
- **Riješeno izbacivanjem:** T05 „do 3 dana" (bilo `nedovoljno-dokazano`) i „povraćanje oštećuje jednjak"
  (bilo `nedovoljno-dokazano`) — oba više nisu u tekstu.
- **Primijenjeno, ali moj prijedlog iz runde 1 bio je neprecizan (ispravljam se):** za žvakaće gume
  predložio sam „i tek nakon 12–18 sati". Izvor kaže „may be delayed **up to** 12–18 hours" (do 12–18 h).
  „Tek nakon" se može čitati kao „kod gume imaš 12 sati" — vidi red 3.
- **Novo:** stavka o znakovima niskog šećera kod ksilitola označena `[NEDOSTAJE]` → `nedovoljno-dokazano`
  (red 18); nedosljednost „napad → javi" vs. „napad → kreni" (red 18 vs. 21).
- **Nije urađeno (istraživač):** dopune a–e iz runde 1. Red 6 (T06, ASPCA za „nema sigurne količine")
  zato ostaje `potvrdjeno-uz-izmjenu` (neprimijenjeno).
- **Status `kada se to desilo` (T10):** iz `potvrdjeno-uz-izmjenu` u `potvrdjeno` — u ovoj rundi pretraga
  je pokazala ASPCA (nivo B) stranicu koja vrijeme od ingestije navodi kao podatak bitan za odluku
  veterinara (izvor nije otvoren).

## Kako su izvori provjereni (iskreno)
- **`WebFetch`: ponovo odbijen od proksija** („proxy refused the connection") — pokušano
  merckvetmanual.com (ksilitol, čokolada). **Izvor nije otvoren** ni za jednu tvrdnju.
- **`WebSearch`: radio.** Sve potvrde ispod oslanjaju se na citate iz rezultata pretrage
  (Merck/MSD Veterinary Manual prof. verzija, ASPCA, Pet Poison Helpline). `potvrdjeno` znači:
  *citat iz izvora nivoa B viđen u rezultatu pretrage; izvor nije otvoren*. Svi izvori ostaju `NEPROVJERENO`.
- Nijedna tvrdnja nema direktnu potvrdu izvora nivoa A.

## Razlog za `vratiti-piscu`
1. **Red 18 — `nedovoljno-dokazano`:** znakovi niskog šećera kod ksilitola nemaju tvrdnju u istraživanju;
   „drhtanje" nije u listi znakova koju Merck navodi (prema pretrazi), a izostavljeni su povraćanje,
   pospanost/malaksalost i kolaps. Rješivo: istraživač dodaje T11 (Merck), pisac usklađuje listu.
2. **Red 3 — `potvrdjeno-uz-izmjenu`, neprimijenjeno:** „tek nakon 12–18 sati" → „i do 12–18 sati".
3. **Red 6 — `potvrdjeno-uz-izmjenu`, neprimijenjeno:** dopuna izvora u T06 (istraživač).
4. **Nedosljednost kod napada** (red 18 „Javi odmah" vs. red 21 „kreni odmah") — pisac.
- Nema statusa `opasno`. Nema `netacno`.

## Tvrdnje
| # | ID | Rečenica iz nacrta (citat) | Status | Obrazloženje | Prijedlog izmjene |
|---|---|---|---|---|---|
| 1 | T03 | „Ksilitol je zaslađivač u proizvodima „bez šećera": žvakaćim gumama, bombonama, mentama, nekim puterima od kikirikija, kolačima i nekim tečnim lijekovima za ljude." | potvrdjeno | Merck (pretraga): gume, bombone, puter od kikirikija, pekarski proizvodi, sirupi/eliksiri kao osnova lijekova (npr. tečni gabapentin). Vjerno. Izvor nije otvoren. | Opciono (nepromijenjeno od runde 1): „Provjeri deklaraciju." |
| 2 | T01 | „Kod psa može naglo oboriti šećer u krvi (hipoglikemija)." | potvrdjeno | Prijedlog runde 1 primijenjen; „može" odgovara „o dozi zavisno". Termin objašnjen. Izvor nije otvoren. | — |
| 3 | T01 | „Znakovi mogu početi već za 30 minuta, a kod žvakaćih guma i tek nakon 12–18 sati." | potvrdjeno-uz-izmjenu | Merck (pretraga): „within 30 minutes … or may be delayed **up to** 12–18 hours" kod nekih guma. „Tek nakon 12–18 sati" znači da znakovi dolaze tek tada — pojačavanje; laik može zaključiti „kod gume imam vremena". Sigurnosni rizik nizak (tekst kaže „zovi odmah"), ali formulacija nije vjerna. Greška potiče iz mog prijedloga u rundi 1. | „Znakovi mogu početi već za 30 minuta. Kod žvakaćih guma mogu kasniti i do 12–18 sati." |
| 4 | T02 | „Kod veće količine može teško oštetiti jetru, a to se ponekad vidi tek nakon 1–2 dana ili kasnije." | potvrdjeno | Merck: „may not occur until ≥ 24–48 hours". Primijenjeno, vjerno. Izvor nije otvoren. | — |
| 5 | T06 | „Mogu izazvati akutno oštećenje bubrega." | potvrdjeno | Merck (pretraga). Vjerno. Termin „akutno" i dalje bez objašnjenja (CLAUDE.md odj. 6) — jezično, ne medicinsko. | Za lektora: „nagli (akutni) prestanak rada bubrega" ili „naglo, teško oštećenje bubrega". |
| 6 | T06 | „Nema količine za koju se pouzdano zna da je sigurna." | potvrdjeno-uz-izmjenu | Razumna parafraza T06 („sadržaj varira, učinak nepredvidiv"), ali Merck to ne kaže doslovno. ASPCA (nivo B) to kaže direktno — dopuna izvora iz runde 1 nije urađena. Tekst je dobar; izmjena se odnosi na izvor. | Istraživač: dodati ASPCA/ASPCApro u T06. Tekst ne mijenjati. |
| 7 | T07 | „Povraćanje ili proljev obično počnu u prvih 6–12 sati." | potvrdjeno | Merck: „within 6–12 hours". Primijenjeno. Izvor nije otvoren. | — |
| 8 | T07 | „Zatim pas može biti malaksao, ne jede i manje mokri." | potvrdjeno | T07: malaksalost, gubitak apetita, dehidracija, zatim oligurija. Vjerno. | — |
| 9 | T07 | „Bubrezi mogu otkazati tokom prva 1–3 dana." | potvrdjeno | Merck: 24–48 h / do 72 h zavisno od verzije; „1–3 dana" je formulacija koju preporučuje istraživanje. Izvor nije otvoren. | — |
| 10 | T04 | „Sadrži teobromin i kofein." | potvrdjeno | Merck (pretraga). | — |
| 11 | T04 | „Može izazvati povraćanje, proljev, nemir, drhtanje, napade i poremećaj rada srca." | potvrdjeno | Merck (pretraga, ova runda): polidipsija, povraćanje, proljev, nemir → hiperaktivnost, ataksija, rigidnost, tremor, napadi; aritmije. Vjerno. | Opciono: „napade (grčeve)". |
| 12 | T05 | „Znakovi obično počnu u prvih 6–12 sati." | potvrdjeno | Merck: „usually occur within 6–12 hours". „Do 72 h" izbačeno — ova runda: pretraga to vidi samo na jednoj MSD stranici i samo „u teškim slučajevima"; izbacivanje je ispravno. | — |
| 13 | T10 | „Zovi veterinara odmah, i kad pas izgleda dobro." | potvrdjeno | PPH i ASPCA (pretraga): kontaktiraj odmah i kad je ljubimac normalan; mnogi otrovi djeluju sa zakašnjenjem. | — |
| 14 | KP | „Ako se tvoj veterinar ne javlja, zovi najbližu dežurnu veterinarsku ambulantu." | klinicka-praksa | Oznaka ispravljena prema rundi 1. Nema izvora za regionalnu mrežu; savjet razuman i bezopasan. | Veterinar potvrđuje. Razmotriti: „…ne čekaj — zovi ili kreni u najbližu dežurnu ambulantu." |
| 15 | T10 | „Ponesi ambalažu ili ostatke proizvoda, ako je to sigurno za tebe." | potvrdjeno | PPH (pretraga). | — |
| 16 | T10 | „Ne čekaj da se pojave znakovi." | potvrdjeno | Kao red 13. | — |
| 17 | T02, T05, T07 | „Pas se može pogoršati i kad u početku izgleda dobro." | potvrdjeno | Vjerna sinteza (kašnjenje kod ksilitola, jetre, čokolade, grožđa). Oznaka proširena prema rundi 1. | Opciono dodati i T01 (kašnjenje kod guma). |
| 18 | NEDOSTAJE | „**Nakon ksilitola:** slabost, teturanje, drhtanje ili napad mogu biti znak niskog šećera. Javi odmah." | nedovoljno-dokazano | (a) Tvrdnje nema u `01-istrazivanje.md` — pisac je to pošteno označio. Ovo je činjenična lista simptoma (crvena zastava), ne klinička praksa, i ima poznat izvor nivoa B. Zato je ne prebacujem na veterinara bez izvora. (b) Merck (pretraga, izvor nije otvoren): „vomiting, weakness, ataxia, lethargy, seizures, and coma". **„Drhtanje" nije u toj listi.** Izostavljeni su povraćanje (često prvi znak), pospanost/malaksalost i kolaps. (c) **Nedosljednost:** napad ovdje vodi u „Javi odmah", a u redu 21 u „kreni odmah, ne čekaj povratni poziv". Hipoglikemijski napad je hitan; vlasnik koji pročita samo prvu stavku može zvati i čekati. Nije `opasno` jer red 21 to pokriva izričito, ali mora se uskladiti. | Istraživač: T11 iz Merck „Xylitol Toxicosis in Dogs" (znakovi hipoglikemije). Pisac, nakon T11: „**Nakon ksilitola:** povraćanje, slabost, pospanost ili teturanje mogu biti znak niskog šećera. Javi odmah. Kod napada ili kolapsa vidi ispod." „Drhtanje" zadržati samo ako ga izvor potvrdi. |
| 19 | T07 | „**Nakon grožđa:** pas mokri malo ili nimalo." | potvrdjeno | T07: oligurija/anurija. Primijenjeno prema rundi 1. | — |
| 20 | T10 | „Javi odmah." (grožđe) | potvrdjeno | T10: odmah kontaktiraj veterinara. Napomena: malo ili nimalo mokraće je kasni, ozbiljan znak (T07: anurični psi rijetko prežive bez dijalize) — možda je primjerenije „kreni odmah". To je klinička odluka. | Veterinar odlučuje: „Javi odmah" ili „Kreni odmah veterinaru". |
| 21 | KP | „**Napad, kolaps, ne može stajati ili ne reaguje:** kreni odmah u najbližu ambulantu. Ne čekaj povratni poziv." | klinicka-praksa | Primijenjeno nedostajuće upozorenje 3. Medicinski ispravno i bezopasno. Ova runda: ASPCA (pretraga, nivo B, izvor nije otvoren) navodi napade, otežano disanje, nereagovanje, gubitak svijesti i krvarenje kao razlog za odlazak pravo u najbližu bolnicu — istraživač može dodati kao izvor; tada postaje `potvrdjeno`. | Dodati „teško diše" (ASPCA). Veterinar potvrđuje. |
| 22 | T08 | „Ne izazivaj povraćanje na svoju ruku." | potvrdjeno | ASPCA, PPH (pretraga). | — |
| 23 | T08 | „To radi veterinar kad procijeni da treba." | potvrdjeno | Merck: dekontaminacija je dio veterinarskog zbrinjavanja. | — |
| 24 | T08 | „Pas može udahnuti povraćeni sadržaj u pluća." | potvrdjeno | T08: udisanje sadržaja; ASPCA/ASPCApro. Dio o jednjaku izbačen prema rundi 1 — ispravno. | Opciono, radi jasnoće uzroka: „Ako povraća kod kuće, pas može udahnuti povraćeni sadržaj u pluća." |
| 25 | T08 | „Ne daj so." | potvrdjeno | ASPCA, Merck „Salt Toxicosis". | — |
| 26 | T08 | „Može izazvati teško, ponekad smrtonosno trovanje solju." | potvrdjeno | Primijenjeno; T08 (smrtni slučajevi). | — |
| 27 | T09 | „Ne daj mlijeko, ulje ni maslac." | potvrdjeno | PPH (jedna organizacija, nivo B, sigurnost „srednja"). Na listi za veterinara. | — |
| 28 | T09 | „Ne neutrališu ove otrove." | potvrdjeno | Primijenjeno sužavanje na „ove otrove". | — |
| 29 | T09 | „Mlijeko može izazvati proljev, a ulje i masnoća mogu pogoršati stanje." | potvrdjeno | T09: česta netolerancija na laktozu; ulje/masnoća mogu pogoršati. „Proljev" je izravna posljedica netolerancije — prihvatljivo. | — |
| 30 | T09 | „Ne daj nikakve kućne „protuotrove" bez upute veterinara." | potvrdjeno | PPH: „Do NOT give any home antidotes." Uže od mog prijedloga „ništa na usta", ali vjerno izvoru — prihvatam obrazloženje pisca. | — |
| 31 | T10 | „Šta je pas pojeo — naziv i sastav s ambalaže." | potvrdjeno | PPH. | — |
| 32 | T10 | „Koliko je otprilike pojeo." | potvrdjeno | PPH. | — |
| 33 | T10 | „Kada se to desilo." | potvrdjeno | T10 eksplicitno navodi „kada"; ova runda: ASPCA (nivo B, pretraga) navodi da odluka o povraćanju zavisi od vremena proteklog od ingestije. Izvor nije otvoren. | Opciono: „(što tačnije)". |
| 34 | KP | „Koliko pas teži." | klinicka-praksa | Samo nivo C izvor; medicinski logično (doze po kg). Ispravno označeno. | Veterinar potvrđuje. |
| 35 | KP | „Šta si primijetio od tada, npr. povraćanje, nemir, slabost ili teturanje." | klinicka-praksa | Ispravno označeno, bezopasno, korisno. | Veterinar potvrđuje. |

## Medicinske rečenice bez oznake
- **„Ovaj kratki vodič pomaže ti u prvim minutama."** (red 8) — implicitna poruka hitnosti; ne traži izvor. Bez prigovora.
- **„Ovaj vodič ne zamjenjuje pregled kod veterinara. Služi da brže i mirnije reaguješ."** (red 55) — disclaimer; za `uskladjenost`.
- **Naslov „Kada je hitno"** (red 33) — nije rečenica, ali nosi medicinsku implikaciju: čitalac može
  zaključiti da je bez tih znakova stanje „manje hitno", što je u suprotnosti s „Zovi odmah, i kad pas
  izgleda dobro". Prijedlog: „Kada je **još hitnije**" ili „Crvene zastave — kreni odmah".
- **„Pitanja za veterinara"** (redovi 59–75) — radna bilješka s brojkama bez oznaka; mora se ukloniti
  prije objave (pisac je to označio).

## Nedostajuća upozorenja
1. **Otežano disanje** nije među razlozima za „kreni odmah" (red 21) — ASPCA ga navodi (pretraga). Dodati.
2. **Usklađivanje napada** (red 18 vs. 21) — vidi red 18.
3. **Povraćanje kao rani znak kod ksilitola** — nedostaje u stavci o crvenim zastavama (Merck: prvi u listi).
4. **Grožđice u kolačima/pecivu** (regionalno) — opciono, nepromijenjeno od runde 1.
5. **Tamna čokolada / kakao** — otvoreno pitanje veterinaru; „zovi odmah" pokriva rizik.
6. **Brojevi ASPCA/PPH** — ispravno nisu navedeni; zadržati tako i u marketingu.

## Šta treba uraditi prije runde 3
- **Istraživač (preko orkestratora):** T11 — znakovi hipoglikemije kod ksilitola (Merck); ASPCA za
  „nema sigurne količine" (T06); opciono ASPCA za „kreni odmah" (napad, otežano disanje, ne reaguje) —
  tada red 21 može postati `potvrdjeno`.
- **Pisac:** red 3 („i do 12–18 sati"); red 18 (lista znakova prema T11, uskladiti s redom 21);
  dodati „teško diše" u red 21; razmotriti naslov „Kada je hitno".
- **Lektor:** objašnjenje termina „akutno".

## Lista za veterinara (obavezno lično potvrditi)
**Klinička praksa / nedovoljno dokazano:**
- [ ] Red 18 — znakovi niskog šećera kod ksilitola (`nedovoljno-dokazano`; „drhtanje" nije u Merck listi prema pretrazi).
- [ ] Red 14 — „ako se veterinar ne javlja, zovi najbližu dežurnu ambulantu" — dovoljno za BiH/Srbiju? Postoji li regionalna linija?
- [ ] Red 21 — „kreni odmah" kod napada, kolapsa, ne može stajati, ne reaguje (+ prijedlog: teško diše).
- [ ] Red 20 — grožđe, malo/nimalo mokraće: „javi odmah" ili „kreni odmah"?
- [ ] Red 34 — „koliko pas teži".
- [ ] Red 35 — „šta si primijetio od tada".
- [ ] Red 6 (T06) — „nema sigurne količine" za grožđe, bez ijednog broja.
- [ ] Redovi 27–30 (T09) — mlijeko/ulje/maslac/kućni protuotrovi: samo jedna organizacija nivoa B.
- [ ] Tamna čokolada / kakao — dodati ili ne?
- [ ] E967 na deklaraciji (`NEPROVJERENO — iz opšteg znanja`).
- [ ] Trajanje znakova kod čokolade (izbačeno; MSD „do 72 h u teškim slučajevima" viđeno samo u pretrazi) — vratiti ili ne?

**Sve brojčane vrijednosti u nacrtu (izvori nisu otvoreni — potvrditi lično):**
- [ ] Ksilitol: znakovi „već za 30 minuta" (Merck: within 30 min).
- [ ] Ksilitol, žvakaće gume: „12–18 sati" (Merck: delayed **up to** 12–18 h) — predloženo „i do 12–18 sati".
- [ ] Ksilitol, jetra: „1–2 dana ili kasnije" (Merck: ≥ 24–48 h).
- [ ] Grožđe: povraćanje/proljev „u prvih 6–12 sati" (Merck: within 6–12 h).
- [ ] Grožđe: zatajenje bubrega „tokom prva 1–3 dana" (Merck: 24–48 h / do 72 h).
- [ ] Čokolada: znakovi „u prvih 6–12 sati" (Merck: within 6–12 h).
- [ ] Ne smije ući u tekst za vlasnika: mg/kg vrijednosti, „> 1 bobica / 4,5 kg", 62,5 % smrtnosti, količine soli, trajanje IV terapije — samo kontekst za veterinara.

## Izvori viđeni u ovoj recenziji (samo kroz WebSearch — izvor nije otvoren)
- Merck Veterinary Manual: [Xylitol Toxicosis in Dogs](https://www.merckvetmanual.com/toxicology/food-hazards/xylitol-toxicosis-in-dogs) · [MSD ogledalo](https://www.msdvetmanual.com/toxicology/food-hazards/xylitol-toxicosis-in-dogs)
- Merck Veterinary Manual: [Chocolate Toxicosis in Animals](https://www.merckvetmanual.com/toxicology/food-hazards/chocolate-toxicosis-in-animals) · [MSD: Chocolate Toxicosis in Animals](https://www.msdvetmanual.com/toxicology/food-hazards/chocolate-toxicosis-in-animals)
- Merck Veterinary Manual: [Grape, Raisin, and Tamarind Toxicosis in Dogs](https://www.merckvetmanual.com/toxicology/food-hazards/grape-raisin-and-tamarind-vitis-spp-tamarindus-spp-toxicosis-in-dogs)
- ASPCA: [What to Do if Your Pet Is Poisoned](https://www.aspca.org/news/what-do-if-your-pet-poisoned) · [Is It Ever Safe to Induce Vomiting?](https://aspca.org/news/it-ever-safe-induce-vomiting) · [What to Expect at the Emergency Veterinarian After a Toxin Exposure](https://www.aspca.org/news/what-expect-emergency-veterinarian-after-toxin-exposure)
- Pet Poison Helpline: [Top Ten Things…](https://www.petpoisonhelpline.com/uncategorized/top-ten-things-to-remember-when-your-pet-is-poisoned/) · [Five Pet Poisoning First Aid Misconceptions](https://www.petpoisonhelpline.com/uncategorized/five-pet-poisoning-first-aid-misconceptions/)
