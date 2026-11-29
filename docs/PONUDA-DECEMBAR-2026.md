# Konačna ponuda: decembarska kampanja 2026

**Izvor istine** za cijene, proizvode i marketinške poruke. Svi agenti (prodaja, marketing, pisac,
graditelj-stranica, dizajner) koriste samo ovaj dokument. Kad se ponuda promijeni, mijenja se samo ovdje.
Odluka vlasnika: 2026-11-29.

## 1. Proizvodi

### Proizvod 1: besplatni e-book „Hitno ili može da sačeka?“
| | |
|---|---|
| Cijena | **0 EUR, trajno besplatan** |
| Format | PDF, A4, oko 15 strana (osnova: Canva dizajn „Hitno ili može da sačeka? … (korigovano)“) |
| Pristup | direktno preuzimanje sa landing stranice; prijava na mail listu je opciona, nije uslov |
| Status | ⏳ medicinski sadržaj ide na provjeru i veterinarsko odobrenje prije objave |

### Proizvod 2: Dr. Škrbić Vet, interaktivni veterinarski vodič
| | |
|---|---|
| Cijena | **49 EUR** (ranije planiranih 39 EUR se više ne koristi) |
| Plaćanje | **jednokratno**, bez pretplate |
| Pristup | višekratno korištenje preko **ličnog korisničkog naloga** |
| Sadržaj (planirano) | interaktivni vodič za **pse** · interaktivni vodič za **mačke** · procjena hitnosti prema simptomima · checklist za frižider · vodič za kućnu veterinarsku apoteku |
| Status | ⏳ u izradi; medicinski sadržaj čeka istraživanje, recenziju i odobrenje |

**Dvije opcije kupovine:**
1. **Kupujem za sebe**, 49 EUR: pristup se odmah veže za nalog kupca.
2. **Kupujem kao poklon**, 49 EUR: kupac dobija **PDF vaučer** s jedinstvenim aktivacionim kodom.
   Kod se može iskoristiti **samo jednom**. Primalac ga aktivira u **svom** nalogu, a pravo
   pristupa provjerava server.

### Decembarski bonus: „Praznici bez opasnosti“
| | |
|---|---|
| Važi za kupovine | **od 1. 12. do 31. 12. 2026.** (po datumu uspješne uplate, vrijeme Europe/Sarajevo) |
| Sadržaj | PDF vodič (8–12 strana) · 10 interaktivnih edukativnih kliničkih scenarija · praznična checklista |
| Status | ⏳ u izradi. **Ne oglašava se kao dostupan** dok nije završen i odobren (na stranici je skriven prekidačem). |

### Kasnije
Paketi od **69 i 89 EUR** prelaze u narednu fazu. Ne spominju se u kampanji.

## 2. Poruke

| Namjena | Tekst |
|---|---|
| Glavna poruka | **„Veterinarsko znanje uvijek pri ruci.“** |
| Poklon-kampanja | **„Poklonite znanje. Poklonite sigurnost.“** |

## 3. Pravila za sve marketinške materijale

**Dozvoljeno:**
- Opis sadržaja proizvoda (šta korisnik dobija).
- „Pomaže ti da procijeniš koliko brzo treba reagovati i šta da pripremiš za veterinara.“
- Poređenje s cijenom pregleda u ordinaciji (54 EUR), **tek kad vlasnik potvrdi cijenu**. Do tada
  u tekstovima stoji `[ČEKA POTVRDU CIJENE PREGLEDA]` i poređenje se ne objavljuje.
  - Dozvoljena formulacija nakon potvrde: „Za cijenu manju od jednog pregleda (54 EUR) imaš
    vodič koji možeš koristiti uvijek iznova.“
  - Formulacija ne smije implicirati da vodič zamjenjuje pregled ili da štedi novac.

**Zabranjeno:**
- da vodič **zamjenjuje veterinara** ili pregled;
- da vodič **garantuje uštedu** veterinarskih troškova;
- **neprovjerene evropske cijene hitnih pregleda** kao činjenice;
- oglašavanje bonusa, mačjeg vodiča ili drugih dijelova **kao dostupnih** prije završetka i odobrenja;
- lažna hitnost, izmišljene recenzije, brojevi kupaca, obećanja ishoda liječenja (CLAUDE.md, pravilo 8).

Obavezno u svakom materijalu: „Vodič ne zamjenjuje pregled kod veterinara.“

## 4. Tehnička pravila

- Naplata ide preko **Stripe**. Do izričite odluke vlasnika radi **isključivo testni način**
  (`sk_test_…`). Ključ za stvarnu naplatu (`sk_live_…`) aplikacija **odbija** (provjera u kodu).
- Pristup plaćenom sadržaju **uvijek provjerava server**. Provjera u pregledniku nije zaštita.
- Poklon-kod: najmanje 60 bita slučajnosti, u bazi se čuva samo **hash**, jedna upotreba
  (atomska provjera), aktivacija samo uz prijavljen nalog primaoca, ograničen broj pokušaja.
- U produkcijskom načinu server **ne pokreće** sadržaj koji nema veterinarsko odobrenje
  (provjera preko `alati/provjeri_odobrenje.py` logike).

## 5. Rokovi (realno)

| Dio | Do 1. 12. | Napomena |
|---|---|---|
| Landing stranica (nacrt) | ✅ moguće | objava tek nakon tvog odobrenja |
| Stripe testna naplata + nalozi + vaučeri | ✅ moguće, uz lokalnu simulaciju Stripea; stvarni Stripe test traži tvoj test ključ | |
| Besplatni e-book | ⏳ zavisi od tvog odobrenja | provjera teksta iz Canve |
| Interaktivni vodič (psi) | ⏳ postojeći sadržaj ide kroz provjeru (faza 1, etapa 1.1) | |
| Vodič za mačke, apoteka, checklist | ⏳ više dana | istraživanje, recenzija, tvoje odobrenje |
| Bonus „Praznici bez opasnosti“ | ⏳ paralelno | ne oglašava se dok nije gotov |
| Hosting za server (nalozi, naplata) | ❌ odluka vlasnika | GitHub Pages ne može pokretati server |
