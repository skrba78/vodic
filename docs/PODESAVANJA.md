# Tehnička podešavanja: korak po korak

Svaki korak radiš jednom. Uz svaki je napisano **da li je već urađen**. Ne treba programersko znanje.

| # | Podešavanje | Status |
|---|---|---|
| 1 | Mrežni pristup naučnim izvorima (okruženje „vodic“) | ✅ urađeno 2026-11-28 (ti si odobrio) |
| 2 | Dozvola za automatsku provjeru odobrenja + zabrana spajanja za agente | ⏳ čeka tvoje odobrenje |
| 3 | Zaštita `main` grane na GitHubu | ⏳ radiš ti na GitHubu |
| 4 | Provjera GitHub Pages izvora | ⏳ radiš ti na GitHubu (2 minute) |
| 5 | Pokretanje sesija u okruženju „vodic“ | ℹ️ svaki put pri novoj sesiji |
| 6 | Stripe testni ključ | ⏳ ti (bez stvarne naplate) |
| 7 | Hosting za aplikaciju | ⏳ tvoja odluka |

---

## Korak 1 — Mrežni pristup izvorima ✅

Napravljeno je lično okruženje **vodic**, sa 20 dozvoljenih domena (lista u `docs/IZVORI.md`).
Tvoje okruženje „Default“ ostalo je nepromijenjeno.

**Ako ikad trebaš dodati novu domenu:**
1. Otvori sesiju na claude.ai/code.
2. U naslovnoj traci sesije klikni na **naziv okruženja** (piše „vodic“).
3. Klikni **Edit** pored okruženja „vodic“.
4. U dijelu **Network access** ostavi nivo **Limited**.
5. U polje **Allowed domains** upiši tačnu domenu, npr. `www.vet.cornell.edu`, bez `https://` i bez `/`.
6. Ostavi uključeno **Allow package managers**.
7. Klikni **Save**.

Ili samo napiši Claude-u: *„Dodaj domenu X u okruženje vodic“*. Dobićeš karticu za odobrenje.

**Ne biraj „Unrestricted / Full“ pristup.** Lista tačnih domena je sigurnija.

Službena uputstva: https://code.claude.com/docs/en/cloud-environments#network-access

---

## Korak 2 — Dozvola za skriptu provjere i zabrana spajanja ⏳

### Šta skripta radi (pregledaj prije odobrenja)
Datoteka: `alati/provjeri_odobrenje.py`
- **samo čita** datoteke `projekti/*/ODOBRENJE.md` i datoteke navedene u njima;
- računa SHA-256 otiske i ispisuje rezultat;
- **ništa ne zapisuje, ne briše, ne šalje na internet** i ne koristi dodatne pakete.

### Tačne dozvole koje predlažem
Datoteka `.claude/settings.json` u repozitorijumu:

```json
{
  "permissions": {
    "allow": [
      "Bash(python3 alati/provjeri_odobrenje.py)",
      "Bash(python3 alati/provjeri_odobrenje.py --otisci:*)",
      "Bash(python3 alati/preuzmi_izvor.py:*)"
    ],
    "deny": [
      "mcp__github__merge_pull_request",
      "mcp__github__enable_pr_auto_merge",
      "mcp__github__push_files",
      "mcp__github__create_or_update_file",
      "mcp__github__delete_file"
    ]
  }
}
```

**`allow`: samo tri konkretne komande.**
1. `python3 alati/provjeri_odobrenje.py` tačno tako, bez ičega dodatnog.
2. `python3 alati/provjeri_odobrenje.py --otisci <folder>` za ispis otisaka.
3. `python3 alati/preuzmi_izvor.py ...` (opcionalno, možeš je izostaviti) preuzima stručni izvor
   kao tekst u `izvori-cache/`. Ide **samo** kroz mrežni proksi okruženja, dakle samo do domena
   koje si dozvolio u koraku 1, i ne zaobilazi zaštite sajtova. Bez ove dozvole Claude će te
   pitati prije svakog preuzimanja izvora.

Nijedna druga komanda ne dobija dozvolu. Sigurnosna ograničenja ostaju ista.

**`deny`: tehnička zabrana za agente.** Claude Code agentima u ovom repozitorijumu potpuno
blokira:
- spajanje pull requesta;
- uključivanje automatskog spajanja;
- direktno pisanje i brisanje datoteka na GitHubu, mimo grane.

`deny` samo **dodaje** ograničenja i ništa ne olakšava.

### Kako odobravaš
Napiši u chat: **„Odobravam dozvole iz koraka 2“** (ili „…bez preuzmi_izvor“ ako treću ne želiš). Claude tada upisuje datoteku tačno
kako je prikazana, šalje je na radnu granu i javlja ti. Dozvole važe od sljedeće sesije.

---

## Korak 3 — Zaštita `main` grane na GitHubu ⏳

Cilj: niko osim tebe ne može staviti sadržaj na `main`, odnosno na javnu stranicu.

1. Otvori https://github.com/skrba78/vodic i prijavi se.
2. Klikni **Settings** (zupčanik, gore desno u traci repozitorijuma).
3. U lijevom meniju: **Rules → Rulesets**.
4. Klikni **New ruleset → New branch ruleset**.
5. **Ruleset name:** `Zaštita main`.
6. **Enforcement status:** `Active`.
7. **Bypass list:** ostavi **prazno**. Ne dodaji nikoga, ni Claude aplikaciju.
8. **Target branches:** klikni **Add target → Include default branch**.
9. U dijelu **Rules** označi:
   - ✅ **Restrict deletions**: niko ne može obrisati `main`;
   - ✅ **Block force pushes**: niko ne može prepisati historiju `main`-a;
   - ✅ **Require a pull request before merging**, sa **Required approvals: 0**. Svaka izmjena
     ide kroz pull request, koji pregledaš i spajaš ti.
10. Klikni **Create**.

**Šta ovo stvarno postiže (iskreno):**

| Prijetnja | Zaštita |
|---|---|
| Agent pokuša `git push` direktno na `main` | **GitHub odbija** (ruleset) |
| Agent pokuša prepisati ili obrisati `main` | **GitHub odbija** (ruleset) |
| Agent pokuša spojiti pull request | **Claude Code blokira** (`deny` iz koraka 2) + pravilo u `CLAUDE.md` |
| Ti spajaš pull request | dozvoljeno: klikneš **Merge pull request** na GitHubu |

Zašto „Required approvals: 0“: na GitHubu ne možeš odobriti vlastiti pull request. Sa
vrijednošću 1 ne bi mogao spojiti ni ti. Kontrola je to što spajanje radiš samo ti, ručno.

**Napomena:** nakon ovoga više nećeš moći dodavati datoteke direktno na `main` („Add files via
upload“). GitHub će ti automatski ponuditi novu granu i pull request, a to je ispravno.

---

## Korak 4 — Provjera GitHub Pages ⏳

Repozitorijum je **javan** i GitHub Pages je **uključen**, pa sve što je na `main` može biti
javno na webu.

1. GitHub → **Settings → Pages**.
2. Provjeri **Source**: treba da piše **Deploy from a branch**, grana `main`, folder `/ (root)`.
3. Zapiši adresu sajta koju Pages prikazuje (npr. `https://skrba78.github.io/vodic/`).

Šta je već urađeno za sigurnost:
- datoteka `_config.yml` zabranjuje da Pages pretvori interne foldere (`projekti/`, `docs/`,
  `predlosci/`, `alati/`) u web stranice;
- kontrolni testovi s namjerno opasnim tekstom **nikad** ne idu u repozitorijum (pravilo 10 u
  `CLAUDE.md`, `.gitignore`).

**Važno:** dok je repozitorijum javan, svako može na github.com pročitati i nacrte na radnim
granama, iako nisu na web stranici. Dvije opcije za kasnije (odluka je tvoja):
- **(a)** ostaviti javno: nacrti nose oznaku „TEST / NACRT — NIJE ZA OBJAVU“, a opasnog sadržaja nema;
- **(b)** napraviti repozitorijum **privatnim**. GitHub Pages iz privatnog repozitorijuma traži
  plaćeni plan (GitHub Pro), ili se javni sajt seli u poseban javni repozitorijum. To planiramo u fazi 1.

---

## Korak 5 — Svaka nova sesija

1. Na claude.ai/code izaberi repozitorijum **skrba78/vodic**.
2. Izaberi okruženje **vodic** (ne „Default“), da istraživač ima pristup izvorima.
3. Radi na radnoj grani; spajanje na `main` radiš samo ti (korak 3).

---

## Korak 6: Stripe, samo testni način ⏳ (decembarska kampanja)

Aplikacija je napravljena tako da **odbija ključ za stvarnu naplatu** (`sk_live_…`). Treba ti samo testni ključ.

1. Prijavi se na https://dashboard.stripe.com (ili napravi nalog; za testni način ne trebaju podaci o firmi ni banci).
2. Gore desno uključi **Test mode** („Testni način“, narandžasta oznaka).
3. Lijevo: **Developers → API keys**.
4. Kopiraj **Secret key** koji počinje sa `sk_test_`. **Nikad ga ne lijepi u chat.**
5. Kad ti Claude ponudi siguran obrazac („credential“ za `api.stripe.com`), zalijepi ključ tamo.
   Ključ tada čuva okruženje „vodic“ i ubacuje ga u pozive prema Stripeu. Claude ga nikad ne vidi,
   a nema ga ni u repozitorijumu.
6. Testne kartice: `4242 4242 4242 4242`, bilo koji budući datum, bilo koji CVC.

**Webhook** (Stripe javlja serveru da je plaćeno) radi tek kad aplikacija ima javnu adresu (hosting, korak 7).
Do tada aplikacija potvrđuje plaćanje provjerom sesije nakon povratka sa Stripea.

## Korak 7: Hosting aplikacije ⏳ (odluka)

GitHub Pages služi samo statične stranice. **Nalozi, naplata i poklon-kodovi traže server.** Opcije
(sve su novi eksterni servisi, pa je odluka tvoja; ništa nije aktivirano):

| Opcija | Za | Protiv |
|---|---|---|
| Mali VPS u EU (npr. Hetzner) | puna kontrola, podaci u EU, jeftino | održavanje servera |
| Render / Railway / Fly.io | jednostavno postavljanje Node aplikacije | podaci često van EU, mjesečni trošak |
| Prepisati na „serverless“ (Cloudflare Workers + D1) | skoro besplatno, brzo | dodatni posao programiranja |

Preporuka za početak: VPS u EU. Aplikacija tada radi bez promjena i podaci kupaca ostaju u EU (GDPR).
