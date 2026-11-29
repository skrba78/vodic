#!/usr/bin/env python3
"""Provjera veterinarskog odobrenja za projekte Digitalni veterinar.

Samo standardna biblioteka Pythona; ništa se ne instalira.

Upotreba:
    python3 alati/provjeri_odobrenje.py                 # provjeri sve projekte
    python3 alati/provjeri_odobrenje.py --otisci <dir>  # ispiši SHA-256 datoteka iz ODOBRENJE.md

Pravila (vidi docs/odobrenje/SISTEM-ODOBRENJA.md):
  * status 'odobreno' traži: veterinar, datum_odobrenja, izjava_veterinara i ispravne otiske
    svih datoteka iz 'odobrene_datoteke'.
  * 'za_objavu: da' bez valjanog odobrenja = BLOKADA (izlazni kod 1).
  * izmijenjen sadržaj nakon odobrenja = BLOKADA.
"""
import hashlib
import sys
from pathlib import Path

KORIJEN = Path(__file__).resolve().parent.parent
PROJEKTI = KORIJEN / "projekti"
STATUSI = {"nacrt", "ceka-odobrenje", "potrebne-izmjene", "odbijeno", "odobreno"}


def otisak(putanja: Path) -> str:
    return hashlib.sha256(putanja.read_bytes()).hexdigest()


def procitaj_zaglavlje(putanja: Path) -> dict:
    """Jednostavan parser YAML zaglavlja: ključ: vrijednost i liste '  - stavka'."""
    linije = putanja.read_text(encoding="utf-8").splitlines()
    if not linije or linije[0].strip() != "---":
        raise ValueError("nedostaje zaglavlje (--- na prvoj liniji)")
    podaci, kljuc = {}, None
    for linija in linije[1:]:
        if linija.strip() == "---":
            return podaci
        if not linija.strip() or linija.lstrip().startswith("#"):
            continue
        if linija.startswith("  - ") and kljuc:
            podaci.setdefault(kljuc, [])
            if not isinstance(podaci[kljuc], list):
                podaci[kljuc] = []
            podaci[kljuc].append(linija[4:].split(" #")[0].strip())
            continue
        if ":" in linija:
            k, v = linija.split(":", 1)
            kljuc = k.strip()
            v = v.split(" #")[0].strip().strip('"')
            podaci[kljuc] = v if v else []
    raise ValueError("zaglavlje nije zatvoreno (---)")


def parovi_otisaka(lista) -> dict:
    """'02-nacrt.md = abc123' -> {'02-nacrt.md': 'abc123'}"""
    rez = {}
    for stavka in lista or []:
        if "=" in stavka:
            ime, h = stavka.split("=", 1)
            rez[ime.strip()] = h.strip()
        else:
            rez[stavka.strip()] = ""
    return rez


def provjeri_projekat(folder: Path):
    """Vraća (blokade, upozorenja, status)."""
    blokade, upozorenja = [], []
    fajl = folder / "ODOBRENJE.md"
    if not fajl.exists():
        return [], ["nema ODOBRENJE.md"], "—"
    try:
        z = procitaj_zaglavlje(fajl)
    except ValueError as e:
        return [f"ODOBRENJE.md: {e}"], [], "?"

    status = z.get("status") or ""
    za_objavu = (z.get("za_objavu") or "ne") == "da"
    medicinski = (z.get("medicinski_sadrzaj") or "da") == "da"
    if status not in STATUSI:
        blokade.append(f"nepoznat status '{status}'")
        return blokade, upozorenja, status

    if status == "odobreno":
        for polje in ("veterinar", "datum_odobrenja", "izjava_veterinara"):
            if not z.get(polje):
                blokade.append(f"status 'odobreno' bez polja '{polje}'")
        otisci = parovi_otisaka(z.get("odobrene_datoteke"))
        if not otisci:
            blokade.append("status 'odobreno' bez liste 'odobrene_datoteke'")
        for ime, ocekivan in otisci.items():
            p = (folder / ime).resolve()
            if KORIJEN.resolve() not in p.parents:
                blokade.append(f"nedozvoljena putanja (van repozitorijuma): {ime}")
                continue
            if not p.exists():
                blokade.append(f"odobrena datoteka ne postoji: {ime}")
            elif not ocekivan:
                blokade.append(f"nema upisanog otiska za {ime}")
            elif otisak(p) != ocekivan:
                blokade.append(
                    f"{ime}: sadržaj izmijenjen nakon odobrenja — potrebno ponovno odobrenje")
    elif za_objavu and medicinski:
        blokade.append(f"označeno za objavu, a status je '{status}' (nije odobreno)")
    elif status == "ceka-odobrenje":
        upozorenja.append("čeka veterinarsko odobrenje")
    return blokade, upozorenja, status


def ispisi_otiske(folder: Path) -> int:
    z = procitaj_zaglavlje(folder / "ODOBRENJE.md")
    otisci = parovi_otisaka(z.get("odobrene_datoteke"))
    if not otisci:
        print("U ODOBRENJE.md nema liste 'odobrene_datoteke'.")
        return 1
    print("odobrene_datoteke:")
    for ime in otisci:
        p = folder / ime
        print(f"  - {ime} = {otisak(p) if p.exists() else 'NE POSTOJI'}")
    return 0


def main(argv) -> int:
    if len(argv) >= 3 and argv[1] == "--otisci":
        return ispisi_otiske(Path(argv[2]).resolve())
    if not PROJEKTI.exists():
        print("Nema foldera projekti/ — nema šta da se provjeri.")
        return 0
    ukupno_blokada = 0
    for folder in sorted(p for p in PROJEKTI.iterdir() if p.is_dir()):
        blokade, upozorenja, status = provjeri_projekat(folder)
        oznaka = "BLOKADA" if blokade else ("PAZNJA " if upozorenja else "OK     ")
        print(f"[{oznaka}] {folder.name}  (status: {status})")
        for b in blokade:
            print(f"    ✕ {b}")
        for u in upozorenja:
            print(f"    ! {u}")
        ukupno_blokada += len(blokade)
    print()
    print("REZULTAT:", "nema blokada" if not ukupno_blokada else f"{ukupno_blokada} blokada")
    return 1 if ukupno_blokada else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
