# Pouzdani veterinarski izvori i pristup iz Cloud okruženja

Pristup provjeren 2026-11-28 iz okruženja **vodic** (Claude Code Cloud).
Legenda: ✅ agent može otvoriti stranicu · 🛡️ sajt sam blokira automatski pristup (bot-zaštita;
**ne zaobilazimo**, koristimo PubMed sažetak ili ti ručno provjeriš) · ➕ nije na listi (dodaje se po potrebi)

## Nivo A — recenzirana literatura, smjernice, konsenzusi

| Izvor | Čemu služi | Domena | Pristup |
|---|---|---|---|
| **PubMed** (NIH) | pretraga i sažeci recenziranih radova, PMID | pubmed.ncbi.nlm.nih.gov | ✅ |
| PubMed API (E-utilities) | automatsko preuzimanje sažetaka po PMID | eutils.ncbi.nlm.nih.gov | ✅ |
| PubMed Central / NCBI Bookshelf | besplatni puni tekstovi | www.ncbi.nlm.nih.gov | ✅ |
| **WSAVA** smjernice | vakcinacija, ishrana, bol, parazitologija | wsava.org | ✅ |
| **ESCCAP** | evropske smjernice za parazite (babezioza, dirofilarioza, lišmanijaza) | www.esccap.org | ✅ |
| **FECAVA** | evropska federacija udruženja veterinara malih životinja | www.fecava.org | ✅ |
| **AAHA** smjernice | američke smjernice za male životinje | www.aaha.org | 🛡️ |
| Wiley (JVECC, JVIM, JSAP, Vet Dermatology) | časopisi | onlinelibrary.wiley.com | 🛡️ (sažetak preko PubMed) |
| AVMA (JAVMA, AJVR) | časopisi | avmajournals.avma.org | 🛡️ (sažetak preko PubMed) |
| Europe PMC | alternativa PubMedu | europepmc.org | 🛡️ |
| DOI razrješavanje | link na izvorni članak | doi.org | ✅ (dalje vodi na izdavača) |
| ACVIM konsenzus izjave | interna medicina | (objavljene u JVIM → Wiley / PubMed) | preko PubMed |
| RECOVER (CPR smjernice) | reanimacija | (objavljene u JVECC → PubMed) | preko PubMed |

## Nivo B — stručni priručnici i specijalizovane službe

| Izvor | Domena | Pristup |
|---|---|---|
| **Merck Veterinary Manual** | www.merckvetmanual.com | ✅ |
| MSD Veterinary Manual (isti sadržaj, evropska verzija) | www.msdvetmanual.com | ✅ |
| **IVIS** (International Veterinary Information Service) | www.ivis.org | 🛡️ (traži i besplatnu registraciju) |
| ASPCA Animal Poison Control | www.aspca.org | ✅ |
| Pet Poison Helpline | www.petpoisonhelpline.com | ✅ |

## Univerziteti

| Univerzitet | Domena | Pristup |
|---|---|---|
| Veterinarski fakultet Univerziteta u Sarajevu | www.vfs.unsa.ba | ✅ |
| Fakultet veterinarske medicine Univerziteta u Beogradu | www.vet.bg.ac.rs | ✅ |
| Veterinarski fakultet Sveučilišta u Zagrebu | www.vef.unizg.hr | ✅ |
| UC Davis School of Veterinary Medicine | vetmed.ucdavis.edu | 🛡️ |
| Cornell University College of Veterinary Medicine | www.vet.cornell.edu | ➕ |

## Kako agenti koriste izvore
1. Traže preko pretrage (`WebSearch`). Orkestrator **preuzima** izvor kroz dozvoljeni mrežni proksi
   (`python3 alati/preuzmi_izvor.py`, u `izvori-cache/`, koji se ne objavljuje), a istraživač ga
   čita i bilježi kratak doslovni citat kao dokaz → oznaka `PROVJERENO <datum>`.
   (`WebFetch` u Cloud okruženju ide mimo proksija i ne vidi dozvoljene domene — zato skripta.)
2. Za časopise sa bot-zaštitom: PubMed sažetak (PMID). Ako tvrdnja zavisi od punog teksta koji
   agent ne može otvoriti → `NEPROVJERENO` i stavka ide na **listu za veterinara**.
3. Udžbenici (BSAVA, Ettinger, Silverstein & Hopper, Plumb's) nisu slobodno dostupni online:
   agent ih može navesti samo ako ih nađe citirane u dostupnom izvoru, inače ti potvrđuješ.

## Kako dodati novu domenu (korak po korak)
Vidi `docs/PODESAVANJA.md`, korak 1.
