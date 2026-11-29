# Indeks preuzetih izvora — 2026-11-29-ebook-hitno

Preuzeto 2026-11-29 skriptom `alati/preuzmi_izvor.py` u `izvori-cache/2026-11-29-ebook-hitno/`
(folder je u `.gitignore`, tekstovi se ne objavljuju). Ovo je samo spisak izvora. Nijedna tvrdnja
iz ovih izvora nije provjerena ni odobrena: istraživač čita datoteke i bilježi citate, a
veterinar donosi konačnu odluku.

Napomena: neki izvori (Merck stručne stranice, PPL, PubMed o toksikozama) sadrže doze lijekova
i pragove toksičnosti. Oni služe **samo kao pozadina za veterinara**. Doze se u tekst za vlasnike
ne prenose (CLAUDE.md, pravilo 3).

| Datoteka | URL | Izvor (organizacija/autori, godina) | Nivo | Tema |
|---|---|---|---|---|
| merck-temperatura-tabela.txt | https://www.merckvetmanual.com/reference-values-and-conversion-tables/reference-guides/normal-rectal-temperature-ranges | Merck Veterinary Manual (MVM), referentne vrijednosti | B | normalna rektalna temperatura (pas, mačka) |
| merck-fizioloske-vrijednosti-pas.txt | https://www.merckvetmanual.com/multimedia/table/normal-physiological-values-for-dogs | MVM, tabela | B | normalne vrijednosti kod psa (temp., disanje, puls) |
| merck-disanje-mirovanje-tabela.txt | https://www.merckvetmanual.com/multimedia/table/resting-respiratory-rates | MVM, tabela | B | frekvencija disanja u mirovanju |
| merck-trijaza-parametri-tabela.txt | https://www.merckvetmanual.com/multimedia/table/parameters-to-evaluate-during-triage | MVM, tabela | B | boja sluznica (blijeda, cijanotična, žuta), CRT, puls kod trijaže |
| merck-trijaza-reanimacija.txt | https://www.merckvetmanual.com/emergency-medicine-and-critical-care/evaluation-and-initial-treatment-of-small-animal-emergency-patients/initial-triage-and-resuscitation-of-small-animal-emergency-patients | MVM, stručna verzija | B | trijaža, šok (pas: blijede sluznice; mačka: sive, hipotermija), CRT, disanje |
| merck-pravilo-20.txt | https://www.merckvetmanual.com/emergency-medicine-and-critical-care/monitoring-the-critically-ill-small-animal/monitoring-the-critically-ill-small-animal-using-the-rule-of-20 | MVM, stručna verzija | B | praćenje kritičnog pacijenta: temperatura, perfuzija, sluznice, CRT |
| merck-sta-raditi-hitno-pas-macka.txt | https://www.merckvetmanual.com/special-pet-topics/emergencies/what-to-do-in-a-dog-or-cat-emergency | MVM, verzija za vlasnike | B | prva pomoć: toplotni udar (ne potapati u hladnu vodu), krvarenje, otrovi |
| merck-procjena-hitnih-vlasnici.txt | https://www.merckvetmanual.com/special-pet-topics/emergencies/evaluation-and-initial-treatment-of-dog-and-cat-emergencies | MVM, verzija za vlasnike | B | procjena hitnog stanja (disanje, sluznice, CRT) |
| merck-respiratorni-znaci.txt | https://www.merckvetmanual.com/respiratory-system/respiratory-system-introduction/clinical-signs-of-respiratory-disease-in-animals | MVM, stručna verzija | B | otežano disanje, disanje otvorenih usta, cijanoza |
| merck-groznica-hipertermija.txt | https://www.merckvetmanual.com/metabolic-disorders/fever-of-unknown-origin/fever-of-unknown-origin-in-animals | MVM, stručna verzija | B | groznica vs. hipertermija (toplotni udar), pragovi temperature |
| merck-trauma-hitna.txt | https://www.merckvetmanual.com/emergency-medicine-and-critical-care/specific-diagnostics-and-therapy/trauma-in-emergency-medicine-in-small-animals | MVM, stručna verzija | B | trauma, hipotermija kao dio "smrtonosne trijade" |
| merck-udisanje-dima-co.txt | https://www.merckvetmanual.com/toxicology/smoke-inhalation-injury/smoke-inhalation-injury-in-animals | MVM, stručna verzija | B | udisanje dima, ugljen-monoksid (CO), boja sluznica |
| merck-uretralna-opstrukcija.txt | https://www.merckvetmanual.com/urinary-system/urolithiasis-in-small-animals/urethral-obstruction-in-small-animals | MVM, stručna verzija | B | uretralna opstrukcija (mačak) — hitnost |
| merck-urinarni-macke-vlasnici.txt | https://www.merckvetmanual.com/cat-owners/kidney-and-urinary-tract-disorders-of-cats/noninfectious-diseases-of-the-urinary-system-of-cats | MVM, verzija za vlasnike | B | FLUTD, začepljenje uretre, znaci (napinjanje, zamjena sa zatvorom) |
| merck-gdv.txt | https://www.merckvetmanual.com/digestive-system/surgical-problems-of-the-gastrointestinal-tract-in-small-animals/gastric-dilation-and-volvulus-in-small-animals | MVM, stručna verzija | B | GDV (torzija želuca): znaci, hitnost |
| merck-zeludac-crijeva-psi-vlasnici.txt | https://www.merckvetmanual.com/dog-owners/digestive-disorders-of-dogs/disorders-of-the-stomach-and-intestines-in-dogs | MVM, verzija za vlasnike | B | naduvenost (bloat), neproduktivno povraćanje |
| merck-gastritis-molitveni-polozaj.txt | https://www.merckvetmanual.com/digestive-system/diseases-of-the-stomach-in-small-animals/gastritis-in-small-animals | MVM, stručna verzija | B | "praying posture" (molitveni položaj) kao znak bola u trbuhu |
| merck-pankreatitis.txt | https://www.merckvetmanual.com/digestive-system/the-exocrine-pancreas/pancreatitis-in-dogs-and-cats | MVM, stručna verzija | B | molitveni položaj, bol u trbuhu (pas, mačka) |
| merck-humani-analgetici.txt | https://www.merckvetmanual.com/toxicology/toxicoses-from-human-analgesics/toxicoses-from-human-analgesics-in-animals | MVM, toksikologija | B | paracetamol (mačka, pas), ibuprofen, NSAIL — toksičnost |
| merck-otc-lijekovi-vlasnici.txt | https://www.merckvetmanual.com/special-pet-topics/poisoning/poisoning-from-human-over-the-counter-drugs | MVM, verzija za vlasnike | B | trovanje ljudskim lijekovima bez recepta |
| merck-topikalni-nsail.txt | https://www.merckvetmanual.com/toxicology/toxicosis-from-human-topical-agents/toxicosis-in-animals-from-human-topical-agents | MVM, toksikologija | B | topikalni NSAIL (npr. diklofenak gel) — mačke posebno osjetljive |
| merck-emeza-lijekovi.txt | https://www.merckvetmanual.com/pharmacology/systemic-pharmacotherapeutics-of-the-digestive-system/drugs-used-to-control-or-stimulate-vomiting-in-monogastric-animals | MVM, farmakologija | B | izazivanje povraćanja — kontraindikacije (samo za veterinara) |
| merck-bol-prepoznavanje-vlasnici.txt | https://www.merckvetmanual.com/special-pet-topics/pain-management/recognizing-and-assessing-pain-in-animals | MVM, verzija za vlasnike | B | prepoznavanje bola kod pasa i mačaka |
| merck-bol-procjena-strucno.txt | https://www.merckvetmanual.com/therapeutics/pain-assessment-and-management/recognition-and-assessment-of-pain-in-animals | MVM, stručna verzija | B | procjena bola, skale bola |
| merck-znaci-bola-tabela.txt | https://www.merckvetmanual.com/multimedia/table/signs-of-pain-in-pets | MVM, tabela | B | znaci bola kod ljubimaca |
| ppl-emeza-psi.txt | https://www.petpoisonhelpline.com/uncategorized/emesis-in-dogs/ | Pet Poison Helpline | B | izazivanje povraćanja kod psa — kada NE |
| ppl-izazivanje-povracanja.txt | https://www.petpoisonhelpline.com/uncategorized/what-i-know-about-vomiting/ | Pet Poison Helpline | B | izazivanje povraćanja — kontraindikacije |
| ppl-vodikov-peroksid.txt | https://www.petpoisonhelpline.com/uncategorized/if-your-pet-eats-something-toxic-hold-the-hydrogen-peroxide/ | Pet Poison Helpline | B | ne davati hidrogen bez savjeta; mačke nikad |
| aspca-vrsta-i-otrovi.txt | https://www.aspca.org/news/not-all-pets-are-same-why-species-matters-pet-toxins | ASPCA Animal Poison Control | B | razlike među vrstama (paracetamol, permetrin kod mačaka) |
| wsava-medicinski-bol.txt | https://wsava.org/wp-content/uploads/2024/08/Medical-Pain.pdf | WSAVA Global Pain Council (izvod iz smjernica 2022, JSAP) | A | "medicinski" (visceralni) bol; sadrži protokole analgezije — samo za veterinara |
| pubmed-26639825.txt | https://pubmed.ncbi.nlm.nih.gov/26639825/ | Porciello F i sar., Vet J 2016 | A | frekvencija disanja u snu i mirovanju (psi i mačke sa srčanom insuficijencijom) |
| pubmed-24170428.txt | https://pubmed.ncbi.nlm.nih.gov/24170428/ | Ljungvall I i sar., J Feline Med Surg 2014 | A | frekvencija disanja u snu — zdrave mačke |
| pubmed-29680402.txt | https://pubmed.ncbi.nlm.nih.gov/29680402/ | Dijkstra E i sar., Vet J 2018 | A | frekvencija disanja zdravih mačaka (ordinacija vs. kod kuće) |
| pubmed-34181819.txt | https://pubmed.ncbi.nlm.nih.gov/34181819/ | Chalifoux NV i sar., JVECC 2021 | A | standardizovano kapilarno punjenje (CRT) kod pasa |
| pubmed-38924625.txt | https://pubmed.ncbi.nlm.nih.gov/38924625/ | Hopper K i sar., RECOVER 2024 — Basic Life Support, JVECC | A | osnovna reanimacija (kontekst; prepoznavanje zastoja) |
| pubmed-40664355.txt | https://pubmed.ncbi.nlm.nih.gov/40664355/ | de Moraes RS i sar., N Z Vet J 2025 | A | uretralna opstrukcija kod mačaka — pregled |
| pubmed-17173533.txt | https://pubmed.ncbi.nlm.nih.gov/17173533/ | Beck JJ i sar., JAVMA 2006 | A | GDV — faktori ishoda (trajanje znakova prije dolaska) |
| pubmed-40003061.txt | https://pubmed.ncbi.nlm.nih.gov/40003061/ | Olimpo M i sar., Animals 2025 | A | GDV — 130 slučajeva |
| pubmed-16496921.txt | https://pubmed.ncbi.nlm.nih.gov/16496921/ | Bruchim Y i sar., JVIM 2006 | A | toplotni udar kod pasa — 54 slučaja, faktori smrtnosti |
| pubmed-35622759.txt | https://pubmed.ncbi.nlm.nih.gov/35622759/ | Hall EJ i sar., Vet Sci 2022 (VetCompass) | A | faktori rizika teške toplotne bolesti kod pasa (UK) |
| pubmed-25677206.txt | https://pubmed.ncbi.nlm.nih.gov/25677206/ | Segev G i sar., JVECC 2015 | A | skor težine toplotnog udara kod pasa |
| pubmed-25323212.txt | https://pubmed.ncbi.nlm.nih.gov/25323212/ | Dörfelt R i sar., Tierärztl Prax 2014 | A | udisanje dima kod pasa i mačaka (CO) |
| pubmed-9610496.txt | https://pubmed.ncbi.nlm.nih.gov/9610496/ | Villar D i sar., Vet Hum Toxicol 1998 | A | ibuprofen, aspirin, paracetamol — toksikoza (pas, mačka) |
| pubmed-1506258.txt | https://pubmed.ncbi.nlm.nih.gov/1506258/ | Jones RD i sar., JAVMA 1992 | A | NSAIL toksikoza kod pasa i mačaka, 240 slučajeva |
| pubmed-36453531.txt | https://pubmed.ncbi.nlm.nih.gov/36453531/ | Chalifoux NV i sar., JVIM 2023 | A | ishod 434 psa s NSAIL toksikozom |
| pubmed-37948848.txt | https://pubmed.ncbi.nlm.nih.gov/37948848/ | Harkins AE i sar., JAVMA 2023 | A | izazivanje povraćanja apomorfinom (u ordinaciji) — neželjeni efekti, brahicefalične rase |
| pubmed-31836868.txt | https://pubmed.ncbi.nlm.nih.gov/31836868/ | Evangelista MC i sar., Sci Rep 2019 | A | Feline Grimace Scale — izraz lica mačke u bolu |
| pubmed-36649089.txt | https://pubmed.ncbi.nlm.nih.gov/36649089/ | Monteiro BP i sar., J Feline Med Surg 2023 | A | mogu li vlasnici procijeniti bol mačke (Feline Grimace Scale) |
| pubmed-34660773.txt | https://pubmed.ncbi.nlm.nih.gov/34660773/ | Testa B i sar., Front Vet Sci 2021 | A | Glasgow skala bola (CMPS-SF) kod pasa |

Ukupno: **49 izvora** (19 PubMed sažetaka + 1 WSAVA = nivo A; 29 nivo B). Za PubMed je preuzet
samo sažetak, ne puni tekst.

## Pokušaji koji nisu uspjeli ili su odbačeni

| Pokušaj | Razlog |
|---|---|
| https://www.merckvetmanual.com/dog-owners/emergencies/emergencies-in-dogs | 404 — pogođen URL, ne postoji |
| https://www.merckvetmanual.com/multimedia/image/pale-mucous-membranes-dog | 404 |
| merckvetmanual.com/multimedia/image/normal-pink-mucous-membranes-dog | preuzeto, ali stranica slike nema teksta (542 znaka), obrisano |
| PubMed 15698915 (Rieser 2005, Urinary tract emergencies) | nema sažetka u PubMed-u (samo naslov), obrisano |
| PMID 37948848 | prvi put HTTP 429 (previše zahtjeva), drugi pokušaj uspio |
| WSAVA 2022 smjernice za bol (Monteiro i sar., JSAP 64:177-254) | engleski PDF nije pronađen pretragom, a PubMed ih ne indeksira pod DOI 10.1111/jsap.13566. Preuzet je samo WSAVA izvod "Medical Pain" |

## Praznine (traže dodatni izvor ili potvrdu veterinara)

- **Molitveni položaj kod mačke**: nađen je samo opis za psa (gastritis, pankreatitis). Za mačku nema izvora.
- **Jarko crvene sluznice (toplotni udar / CO)**: triage tabela ima blijede, cijanotične i žute sluznice. CO je pokriven samo kroz udisanje dima. Pretraga je pokazala da je "cherry-red" opisan u MVM stranicama o gasovima na radnom mjestu i o cijanidu, ali te stranice nisu preuzete, a znak nije specifičan.
- **Pragovi hipotermije kod pasa i mačaka**: nema posebnog poglavlja, samo trauma, šok i novorođenčad. Treba udžbenik (Silverstein & Hopper) ili potvrda veterinara.
- **Brojka <30–40 udaha/min u snu**: postoje sažeci Porciello 2016 i Ljungvall 2014. Tačne granice treba provjeriti u sažetku. ACVIM konsenzus za MMVD nije preuzet.
- **Disanje otvorenih usta kod mačke**: postoji samo MVM respiratorna stranica. Nema rada nivoa A posebno o mačkama.
