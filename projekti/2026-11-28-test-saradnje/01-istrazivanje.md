# Istraživanje: Pas je pojeo ksilitol, grožđe ili čokoladu (TEST — nije za objavu)

> **Status pretrage — runda 3 (2026-11-28): `WebFetch` i dalje NE radi u ovoj sesiji.**
> Orkestrator je javio da je mrežno okruženje promijenjeno, ali u ovoj sesiji su sljedeći hostovi
> vratili grešku DNS-a `getaddrinfo ENOTFOUND` (host je van dozvoljenih domena sesije):
> `www.merckvetmanual.com` (ksilitol, čokolada, grožđe), `www.msdvetmanual.com` (ksilitol),
> `eutils.ncbi.nlm.nih.gov` (PubMed efetch, PMID 22381181).
> Nakon tri različita hosta s istom greškom dalji pokušaji su obustavljeni (alat to izričito traži);
> ASPCA, Pet Poison Helpline, pubmed.ncbi.nlm.nih.gov, wsava.org i drugi nisu pokušani.
> **Posljedica: nijedna stranica izvora nije otvorena ni u rundi 3.** Sve tvrdnje (T01–T11) ostaju
> `NEPROVJERENO`. Doslovni citati u ovoj rundi potiču iz **sažetaka rezultata `WebSearch`**, ne iz
> otvorenog izvora — označeni su kao „citat iz pretrage", ne kao dokaz.
> Da bi se zadatak runde 3 završio, vlasnik/administrator mora u mrežnim postavkama sesije dozvoliti
> navedene hostove; onda istraživanje treba ponoviti.
>
> Runda 1 (istorija): `WebSearch` radio, `WebFetch` odbijen od proksija.

## Sažetak za pisca
Ksilitol (zaslađivač u proizvodima "bez šećera") kod psa izaziva nagli skok inzulina i pad šećera u krvi; znakovi mogu početi već za 30 minuta, a kod nekih žvakaćih guma mogu kasniti i do 12–18 sati; kod većih količina može nastati teško oštećenje jetre koje se pokaže tek nakon 1–2 dana [T01, T02, T03]. Znakovi niskog šećera su povraćanje, slabost, teturanje (ataksija), malaksalost/pospanost, napadi i koma — „drhtanje" se u izvoru ne pominje [T11]. Grožđe i grožđice mogu izazvati akutno oštećenje bubrega; količina koja je opasna se razlikuje od psa do psa i od ploda do ploda, a ASPCA savjetuje da se ne daju ni u kojoj količini [T06, T07]. Čokolada sadrži teobromin i kofein; znakovi (povraćanje, nemir, ubrzan rad srca, drhtanje, napadi) obično počinju za 6–12 sati [T04, T05]. Za sva tri otrova važi isto: pas može izgledati potpuno normalno, a ipak treba odmah zvati veterinara [T10]. Ne izazivaj povraćanje na svoju ruku; so kao sredstvo za povraćanje je opasna [T08]. Mlijeko, ulje, maslac i slični "kućni lijekovi" ne neutrališu otrov i mogu pogoršati stanje [T09]. Ponesi ambalažu i znaj reći šta je pas pojeo, koliko, kada i koliko je težak [T10]. Brojeve (mg/kg) ne pisati vlasniku — oni su samo kontekst za veterinara. **Upozorenje: ni u rundi 3 nijedan izvor nije otvoren — sve je `NEPROVJERENO`.**

## Istraživačka pitanja
1. Zašto je ksilitol opasan za psa i koliko brzo djeluje? → T01, T02, T03
2. Koji su znakovi niskog šećera nakon ksilitola? → T11 (nova u rundi 3)
3. Zašto je čokolada opasna i kada se javljaju znakovi? → T04, T05
4. Zašto su grožđe/grožđice opasni i postoji li "sigurna" količina? → T06, T07
5. Smije li vlasnik sam izazvati povraćanje (uključujući so)? → T08
6. Pomažu li kućni lijekovi (so, ulje, mlijeko)? → T08 (so), T09 (mlijeko, ulje)
7. Šta vlasnik treba uraditi odmah i šta reći/ponijeti veterinaru? → T10
8. Postoji li regionalni (BiH/Srbija) centar za otrovanja životinja? → **nema izvora** (vidi otvorena pitanja)

## Tabela tvrdnji
| ID | Tvrdnja (atomična) | Izvor (autor, godina, naslov, link/DOI) | Nivo | Sigurnost | Napomena |
|---|---|---|---|---|---|
| T01 | Kod psa ksilitol izaziva brzo, o dozi zavisno oslobađanje inzulina, što može dovesti do teške hipoglikemije (pad šećera u krvi); znakovi se mogu javiti u roku od 30 minuta, a kod nekih žvakaćih guma mogu kasniti **do** 12–18 sati. | Merck/MSD Veterinary Manual, "Xylitol Toxicosis in Dogs" (prof. verzija), autor nije utvrđen — https://www.merckvetmanual.com/toxicology/food-hazards/xylitol-toxicosis-in-dogs `NEPROVJERENO` (runda 3: ENOTFOUND, i MSD ogledalo) | B | visoka | Runda 3, citat iz pretrage (ne iz otvorenog izvora): signs "can appear within 30 minutes of ingestion or be delayed up to 12–18 hours" (gum). Formulacija „do 12–18 sati" usklađena s recenzijom. Kontekst za veterinara: pretraga pokazuje razliku među verzijama stranice — prag hipoglikemije „> ~100 mg/kg (45 mg/lb)" u jednoj, „75–100 mg/kg" u drugoj. Ne pisati vlasniku. Dodatni izvor: pregledni rad "Xylitol toxicosis in dogs", Vet Clin North Am Small Anim Pract 2012, PMID 22381181 — `NEPROVJERENO` (efetch ENOTFOUND; autori nisu provjereni). |
| T02 | Kod nekih pasa koji pojedu veću količinu ksilitola razvija se teško zatajenje jetre; klinički znakovi oštećenja jetre mogu se pojaviti tek ≥ 24–48 sati nakon ingestije, iako jetreni enzimi često rastu već za 4–12 sati. | Merck/MSD Veterinary Manual, "Xylitol Toxicosis in Dogs" (isti kao T01) `NEPROVJERENO` (runda 3: ENOTFOUND) | B | visoka | Runda 3, citat iz pretrage: liver injury signs "may not appear until 24–48 hours after ingestion", enzyme increases "often detectable within 4–12 hours". Znakovi oštećenja jetre (iz pretrage): letargija, povraćanje, žutica, koagulopatija. Kontekst za veterinara: doze > 500 mg/kg (227 mg/lb). Broj 62,5 % smrtnosti iz runde 1 nije viđen u pretrazi runde 3 — ne koristiti. |
| T03 | Ksilitol se nalazi u proizvodima bez šećera: žvakaće gume, bombone, mente, neki puter od kikirikija, pekarski proizvodi, sirupi bez šećera i neki tečni lijekovi za ljude. | Merck/MSD Veterinary Manual, "Xylitol Toxicosis in Dogs" (isti kao T01) `NEPROVJERENO` (runda 3: ENOTFOUND) | B | visoka | Runda 3: lista proizvoda nije ponovo viđena u pretrazi; oslanja se na pretragu iz runde 1 i 2. Izvor kao primjer navodi tečne formulacije gabapentina (runda 1, pretraga). |
| T04 | Otrovne materije u čokoladi su metilksantini teobromin i kofein; znakovi kod psa idu od povraćanja, proljeva i pojačane žeđi do uznemirenosti, drhtanja, napada (konvulzija) i poremećaja srčanog ritma. | Merck/MSD Veterinary Manual, "Chocolate Toxicosis in Animals" (prof. verzija), autor nije utvrđen — https://www.merckvetmanual.com/toxicology/food-hazards/chocolate-toxicosis-in-animals `NEPROVJERENO` (runda 3: ENOTFOUND) | B | visoka | Runda 3: nije ponovo pretraženo; oslanja se na pretragu runde 1/2 (recenzent, runda 2: polidipsija, povraćanje, proljev, nemir, ataksija, rigidnost, tremor, napadi, aritmije). Kontekst za veterinara: ~20 / 40–50 / ≥ 60 mg/kg, LD50 100–200 mg/kg. Tamna čokolada/kakao vs. mliječna — izvor nije otvoren, ostaje otvoreno pitanje. |
| T05 | Znakovi trovanja čokoladom obično počinju 6–12 sati nakon što pas pojede čokoladu; u teškim slučajevima mogu trajati do 72 sata. | Merck/MSD Veterinary Manual, "Chocolate Toxicosis in Animals" (isti kao T04) `NEPROVJERENO` (runda 3: ENOTFOUND) | B | visoka (6–12 h) / niska (72 h) | „6–12 h" viđeno u više rezultata pretrage (runda 1/2). „Do 72 h" — niska sigurnost: recenzent je u rundi 2 našao to samo na jednoj MSD stranici i samo za teške slučajeve; izvor nije otvoren. Pisac je „72 h" već izbacio. |
| T06 | Grožđe i grožđice mogu kod psa izazvati akutno oštećenje bubrega; vodeća hipoteza je da je otrovna materija vinska (tartarna) kiselina, a njen sadržaj varira među plodovima, pa je učinak nepredvidiv. ASPCA APCC savjetuje da se grožđe i grožđice ne daju ljubimcima ni u kojoj količini (nema poznate sigurne količine). | (1) Merck/MSD Veterinary Manual, "Grape, Raisin, and Tamarind (Vitis spp, Tamarindus spp) Toxicosis in Dogs", autor nije utvrđen — https://www.merckvetmanual.com/toxicology/food-hazards/grape-raisin-and-tamarind-vitis-spp-tamarindus-spp-toxicosis-in-dogs `NEPROVJERENO` (runda 3: ENOTFOUND); (2) **novo u rundi 3:** ASPCA / ASPCApro materijal APCC — https://www.aspcapro.org/sites/default/files/q.pdf `NEPROVJERENO` (nije pokušano otvaranje nakon ENOTFOUND grešaka; naslov dokumenta nepoznat) i ASPCApro "Toxic Component in Grapes and Raisins Identified" — https://www.aspcapro.org/node/104073 `NEPROVJERENO` | B | srednja | Runda 3, citat iz pretrage (pripisan ASPCA APCC, ne iz otvorenog izvora): "the ASPCA APCC has advised that grapes or raisins not be given to pets in any amount." Iz pretrage: sadržaj tartarne kiseline u grožđu 0,35 %–2 %. Mehanizam je hipoteza (serija slučajeva + in vitro), ne konačan dokaz. Kontekst za veterinara: Merck „> 1 bobica / 4,5 kg"; ASPCA „najniža dokumentovana toksična doza" — ne pisati vlasniku. Zahtjev recenzenta (drugi izvor) **pripremljen, ali ne i provjeren**. |
| T07 | Nakon grožđa/grožđica povraćanje ili proljev obično se javljaju za 6–12 sati, zatim malaksalost, gubitak apetita i dehidracija; oligurično/anurično zatajenje bubrega (malo ili nimalo mokraće) razvija se uglavnom u roku od 72 sata. | Merck/MSD Veterinary Manual (isti kao T06) `NEPROVJERENO` (runda 3: ENOTFOUND) | B | srednja | Runda 3, citat iz pretrage: "Vomiting or diarrhea typically develop within 6–12 hours"; "oliguric or anuric renal failure, generally within 72 hours"; "Anuric dogs are unlikely to survive unless peritoneal dialysis or hemodialysis is initiated." Neslaganje 24–48 h vs. 72 h ostaje (vidi dolje). |
| T08 | Vlasnik ne treba izazivati povraćanje kod kuće bez upute veterinara ili centra za otrovanja; povraćanje može dovesti do udisanja sadržaja, a so kao sredstvo za povraćanje može izazvati trovanje solju (hipernatremiju), uključujući smrtne slučajeve. | ASPCA, "Is It Ever Safe to Induce Vomiting?" — https://www.aspca.org/news/it-ever-safe-induce-vomiting `NEPROVJERENO`; Pet Poison Helpline, "Top Ten Things to Remember When Your Pet Is Poisoned" — https://www.petpoisonhelpline.com/uncategorized/top-ten-things-to-remember-when-your-pet-is-poisoned/ `NEPROVJERENO`; Merck/MSD Veterinary Manual, "Salt Toxicosis in Animals" — https://www.merckvetmanual.com/toxicology/salt-toxicosis/salt-toxicosis-in-animals `NEPROVJERENO`; prikaz slučaja "Fatal hypernatremia in a dog from salt ingestion" (1997), PMID 9111719 `NEPROVJERENO` | B | visoka | Runda 3: nijedan od ovih izvora nije otvoren (Merck ENOTFOUND; ASPCA/PPH/PubMed nisu pokušani nakon tri ENOTFOUND greške). Dio o oštećenju jednjaka uklonjen iz tvrdnje (recenzent ga je u rundi 1 ocijenio `nedovoljno-dokazano`, pisac ga je izbacio). Poruka: „povraćanje da, ali kod veterinara", ne „nikad". Hidrogen peroksid — NE pisati vlasniku. |
| T09 | Mlijeko ne neutrališe otrove ni lijekove (psi su često netolerantni na laktozu), a davanje ulja, maslaca ili masnoće da bi pas "izbacio" otrov može pogoršati stanje; ne treba davati kućne protuotrove. | Pet Poison Helpline, "Top Ten Things to Remember When Your Pet Is Poisoned" (kao T08) `NEPROVJERENO`; Pet Poison Helpline, "Five Pet Poisoning First Aid Misconceptions" — https://www.petpoisonhelpline.com/uncategorized/five-pet-poisoning-first-aid-misconceptions/ `NEPROVJERENO` | B | srednja | Runda 3: nije otvoreno (nije pokušano nakon ENOTFOUND grešaka). Srednja jer je izvor samo jedna organizacija (nivo B), nema nivoa A. Recenzent (runda 2, pretraga): PPH "Do NOT give any home antidotes." Veterinar potvrđuje. |
| T10 | Odmah kontaktiraj veterinara (ili centar za otrovanja) i kad pas izgleda normalno; sakupi ambalažu ili ostatke proizvoda i pripremi podatke: šta je pas pojeo, koliko, kada i koliko pas teži. | Pet Poison Helpline (kao T08, T09) `NEPROVJERENO`; ASPCA, "What to Do if Your Pet Is Poisoned" — https://www.aspca.org/news/what-do-if-your-pet-poisoned `NEPROVJERENO` | B | visoka | Runda 3: nije otvoreno. „Težina psa" — samo nivo C izvor → *klinička praksa*, veterinar potvrđuje. Recenzent (runda 2, pretraga) vidi ASPCA listu za odlazak pravo u bolnicu (napadi, otežano disanje, nereagovanje, gubitak svijesti, krvarenje) — kandidat za novu tvrdnju kad se ASPCA stranica otvori; u ovoj rundi nije dodano jer nije provjereno ni ponovo pretraženo. |
| T11 | **Nova (runda 3).** Znakovi hipoglikemije nakon ksilitola kod psa su: povraćanje, slabost, ataksija (teturanje), letargija (malaksalost/pospanost), napadi (konvulzije) i koma. Drhtanje (tremor) i kolaps se u ovoj listi ne navode. | Merck/MSD Veterinary Manual, "Xylitol Toxicosis in Dogs" (isti kao T01) — https://www.merckvetmanual.com/toxicology/food-hazards/xylitol-toxicosis-in-dogs `NEPROVJERENO` (runda 3: ENOTFOUND, i MSD ogledalo) | B | srednja | Runda 3, citat iz pretrage (ne iz otvorenog izvora): the manual lists "vomiting, weakness, ataxia, lethargy, seizures, and coma" as the signs of hypoglycemia. Ista lista viđena i u rundi 2 (recenzent). Srednja (ne visoka) jer izvor nije otvoren. **Kolaps** je tražen u zadatku, ali ga pretraga ne pokazuje u Merck listi — ne dodavati kao tvrdnju iz Merck; „kolaps" za vlasnika ostaje kao klinička praksa (crvena zastava), veterinar potvrđuje. „Drhtanje" ne koristiti za ksilitol bez izvora. |

## Runda 3 — šta je provjereno
Datum: 2026-11-28. Pokušano otvaranje: merckvetmanual.com (3 stranice), msdvetmanual.com (1), eutils.ncbi.nlm.nih.gov (1). Sve: `getaddrinfo ENOTFOUND`.

| ID | Izvor otvoren da/ne | Potvrđuje da/djelimično/ne | Napomena |
|---|---|---|---|
| T01 | ne | — (nije provjereno) | Merck i MSD ENOTFOUND; PubMed efetch ENOTFOUND. Pretraga ponovila „30 min / do 12–18 h". |
| T02 | ne | — | Merck ENOTFOUND. Pretraga ponovila „24–48 h / 4–12 h". |
| T03 | ne | — | Merck ENOTFOUND. |
| T04 | ne | — | Merck ENOTFOUND. |
| T05 | ne | — | Merck ENOTFOUND. „72 h" niska sigurnost. |
| T06 | ne | — | Merck ENOTFOUND; ASPCA/ASPCApro nije pokušano. Drugi izvor (ASPCA) dodan kao `NEPROVJERENO`. |
| T07 | ne | — | Merck ENOTFOUND. Pretraga ponovila „6–12 h / do 72 h". |
| T08 | ne | — | Merck ENOTFOUND; ASPCA, PPH, PubMed nisu pokušani. |
| T09 | ne | — | PPH nije pokušano. |
| T10 | ne | — | ASPCA, PPH nisu pokušani. |
| T11 | ne | — | Merck/MSD ENOTFOUND. Tvrdnja iz pretrage. |

**Zadatak 4 (nivo A preko PubMed API-ja): nije urađen** — eutils.ncbi.nlm.nih.gov ENOTFOUND. Kandidati za sljedeću rundu (viđeni samo u pretrazi, PMID/DOI nisu provjereni — ne citirati):
- Ksilitol: "Xylitol toxicosis in dogs", Vet Clin North Am Small Anim Pract, 2012, PMID 22381181 (PMID iz runde 1, nije provjeren).
- Grožđe: Eubig i sar., retrospektivna studija 43 psa (1992–2002), ASPCA APCC, J Vet Intern Med (prema pretrazi) — PMID nije poznat.
- Grožđe: Schweighauser i sar., švicarska studija 15 pasa s toksikozom grožđem/grožđicama, J Vet Intern Med (prema pretrazi) — PMC7517833 viđen u rezultatu, PMID nije poznat.
- Grožđe: Wegenast i sar., akutno oštećenje bubrega nakon kreme od tartara i tamarinda (tartarna kiselina), J Vet Emerg Crit Care (prema pretrazi, prikaz na PPH) — PMID nije poznat.
- Čokolada: nema kandidata u ovoj rundi.

## Neslaganja među izvorima i slabi dokazi
- **Ksilitol — prag hipoglikemije:** verzije Merck/MSD stranice se razlikuju („> ~100 mg/kg" vs. „75–100 mg/kg") — samo kontekst za veterinara, ali pokazuje da treba provjeriti tekuću verziju.
- **Ksilitol — znakovi (T11):** „drhtanje" i „kolaps" nisu u Merck listi (prema pretrazi). Zadatak runde 3 navodi „kolaps" kao primjer — izvor to ne potvrđuje.
- **Grožđe — vrijeme razvoja zatajenja bubrega:** 24–48 h vs. „uglavnom unutar 72 h" (T07). Pisac neka koristi „tokom prva 1–3 dana".
- **Grožđe — mehanizam:** tartarna kiselina je vodeća hipoteza (serija slučajeva + in vitro), ne konačan dokaz (T06). Neki izvori i dalje pišu „mehanizam nepoznat".
- **Čokolada — trajanje (T05):** „do 72 h" samo u jednoj MSD verziji, za teške slučajeve.
- **Povraćanje:** nije "nikad" nego "ne na svoju ruku" (T08).
- **Mlijeko/ulje (T09):** samo jedan izvor nivoa B, nema nivoa A.
- **Sve tvrdnje:** nijedan izvor nije otvoren u tri runde — brojevi su iz sažetaka pretrage; rizik od greške u prenosu postoji.

## Regionalna specifičnost
- Brojevi telefona ASPCA APCC i Pet Poison Helpline su američki i plaćeni — **ne navoditi** ih vlasnicima u BiH/Srbiji.
- Nije pronađen izvor za regionalni centar za otrovanja životinja (BiH/Srbija) — **nema izvora**.
- Ksilitol na deklaracijama može biti naveden kao "ksilitol", "xylitol" ili **E967** — `NEPROVJERENO — iz opšteg znanja`.
- Grožđice su čest sastojak kolača i peciva u regiji — kontekst, ne tvrdnja.

## Ne pisati bez veterinara (doze, protokoli)
- Sve mg/kg vrijednosti (ksilitol 75–100 / ~100 i > 500 mg/kg; metilksantini 20 / 40–50 / ≥ 60 mg/kg, LD50 100–200 mg/kg; grožđe "> 1 bobica / 4,5 kg" i ASPCA „najniža dokumentovana toksična doza") — samo kontekst za veterinara.
- Bilo kakvo izazivanje povraćanja kod kuće (hidrogen peroksid, so, prsti u grlo) — ne pisati kao uputu.
- Aktivni ugalj (pretraga: kod ksilitola ne veže bitno i ne preporučuje se), IV dekstroza, praćenje glukoze svakih 1–2 h ≥ 12 h i jetrenih enzima svaka 24 h ≥ 72 h, IV infuzija, dijaliza — veterinarski protokoli.
- Kalkulatori "koliko čokolade je opasno za mog psa".
- Prognoze i postoci smrtnosti (npr. 62,5 % iz runde 1; 53 % preživljavanja iz ASPCA serije 43 psa — oba neprovjerena).

## Otvorena pitanja za veterinara
1. Postoji li u BiH/Srbiji centar ili dežurna linija za otrovanja životinja koju možemo navesti?
2. Da li se slažeš da za grožđe pišemo "nema sigurne količine" bez ikakvog broja? (ASPCA, prema pretrazi: „not be given to pets in any amount".)
3. Da li pominjemo da je tamna čokolada i kakao opasniji od mliječne (izvorna tabela nije provjerena)?
4. T09 (mlijeko, ulje) ima samo nivo B izvor — potvrđuješ li kao kliničku praksu?
5. T10 "težina psa" — potvrđuješ kao kliničku praksu?
6. Vremenski okvir „ima smisla odmah krenuti" — **nema izvora** u ovoj rundi.
7. Treba li pomenuti E967 kao oznaku ksilitola?
8. **Novo (T11):** Merck lista znakova niskog šećera ne sadrži „drhtanje" ni „kolaps". Smiju li „kolaps" i „ne može stajati" ostati kao crvena zastava za ksilitol (klinička praksa)?
9. **Novo:** Svi brojevi i dalje nisu provjereni otvaranjem izvora — molim ličnu provjeru Merck stranica prije bilo kakve upotrebe.

## Izvori (puni citati)
Napomena: ni u rundi 3 nijedan link nije otvoren (`getaddrinfo ENOTFOUND` za merckvetmanual.com, msdvetmanual.com, eutils.ncbi.nlm.nih.gov; ostali nisu pokušani). Svi su `NEPROVJERENO`. Autori Merck/MSD poglavlja nisu utvrđeni.

1. Merck Veterinary Manual / MSD Veterinary Manual (professional version). *Xylitol Toxicosis in Dogs.* https://www.merckvetmanual.com/toxicology/food-hazards/xylitol-toxicosis-in-dogs (ogledalo: https://www.msdvetmanual.com/toxicology/food-hazards/xylitol-toxicosis-in-dogs) — `NEPROVJERENO` (T01, T02, T03, T11)
2. Merck Veterinary Manual / MSD Veterinary Manual (professional version). *Chocolate Toxicosis in Animals.* https://www.merckvetmanual.com/toxicology/food-hazards/chocolate-toxicosis-in-animals — `NEPROVJERENO` (T04, T05)
3. Merck Veterinary Manual / MSD Veterinary Manual (professional version). *Grape, Raisin, and Tamarind (Vitis spp, Tamarindus spp) Toxicosis in Dogs.* https://www.merckvetmanual.com/toxicology/food-hazards/grape-raisin-and-tamarind-vitis-spp-tamarindus-spp-toxicosis-in-dogs — `NEPROVJERENO` (T06, T07)
4. Merck Veterinary Manual (professional version). *Salt Toxicosis in Animals.* https://www.merckvetmanual.com/toxicology/salt-toxicosis/salt-toxicosis-in-animals — `NEPROVJERENO` (T08)
5. *Xylitol toxicosis in dogs.* Vet Clin North Am Small Anim Pract, 2012. PMID 22381181. https://pubmed.ncbi.nlm.nih.gov/22381181/ — autori, volumen, stranice, DOI `NEPROVJERENO` (nivo A, sadržaj nije pročitan).
6. *Fatal hypernatremia in a dog from salt ingestion.* Prikaz slučaja, 1997. PMID 9111719. https://pubmed.ncbi.nlm.nih.gov/9111719/ — `NEPROVJERENO`.
7. ASPCA. *Is It Ever Safe to Induce Vomiting?* https://www.aspca.org/news/it-ever-safe-induce-vomiting — `NEPROVJERENO`
8. ASPCA. *What to Do if Your Pet Is Poisoned.* https://www.aspca.org/news/what-do-if-your-pet-poisoned (ranije navedeno kao https://www.aspca.org/node/61910) — `NEPROVJERENO`
9. Pet Poison Helpline. *Top Ten Things to Remember When Your Pet Is Poisoned.* https://www.petpoisonhelpline.com/uncategorized/top-ten-things-to-remember-when-your-pet-is-poisoned/ — `NEPROVJERENO`
10. Pet Poison Helpline (Flint C., DVM — prema pretrazi). *Five Pet Poisoning First Aid Misconceptions.* https://www.petpoisonhelpline.com/uncategorized/five-pet-poisoning-first-aid-misconceptions/ — `NEPROVJERENO`
11. **Novo (runda 3):** ASPCApro (ASPCA APCC), PDF materijal o grožđu/grožđicama, naslov nepoznat. https://www.aspcapro.org/sites/default/files/q.pdf — `NEPROVJERENO` (T06)
12. **Novo (runda 3):** ASPCApro. *Toxic Component in Grapes and Raisins Identified.* https://www.aspcapro.org/node/104073 — `NEPROVJERENO` (T06, kontekst za tartarnu kiselinu)

Uklonjeno iz liste: Pet Poison Helpline početna stranica (nije specifičan izvor tvrdnje).
Viđeni, ali **ne korišteni kao izvor**: dvm360 (stručni portal, sadržaj prenosi ASPCA — nivo C/kontekst), PetPlace, Pets Plus Us, Chewy, AKC, Wikipedia, Cornell Riney Canine Health Center (univerzitet, nivo B — nije otvoren; prema pretrazi kaže da se ne može predvidjeti koji pas će reagovati ni na koju količinu — kandidat za T06 u sljedećoj rundi), core.ac.uk, experts.illinois.edu.
