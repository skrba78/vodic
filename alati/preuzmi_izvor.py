#!/usr/bin/env python3
"""Preuzimanje stručnog izvora kao čistog teksta (samo standardna biblioteka).

Ide kroz mrežni proksi okruženja (HTTPS_PROXY), pa radi samo za domene dozvoljene u okruženju
(lista: docs/IZVORI.md). Ne zaobilazi zaštite sajtova: ako sajt vrati 403 ili "challenge",
skripta to prijavi i stane.

Upotreba:
    python3 alati/preuzmi_izvor.py <URL> <izlazna-datoteka.txt>
    python3 alati/preuzmi_izvor.py pubmed <PMID> <izlazna-datoteka.txt>

Preuzeti tekstovi idu u folder izvori-cache/ (u .gitignore), jer su autorski zaštićeni i
ne objavljuju se u javnom repozitorijumu.
"""
import html
import re
import ssl
import sys
import urllib.request
from datetime import date
from pathlib import Path

ZAGLAVLJE = {"User-Agent": "Mozilla/5.0 (compatible; istrazivanje-izvora/1.0)"}


def preuzmi(url: str) -> str:
    kontekst = ssl.create_default_context()
    zahtjev = urllib.request.Request(url, headers=ZAGLAVLJE)
    with urllib.request.urlopen(zahtjev, timeout=30, context=kontekst) as odgovor:
        sirovo = odgovor.read().decode(odgovor.headers.get_content_charset() or "utf-8", "replace")
    if "Just a moment..." in sirovo[:2000] or "cf-challenge" in sirovo[:5000]:
        raise RuntimeError("sajt traži provjeru protiv botova (challenge) — ne zaobilazimo")
    return sirovo


def u_tekst(sirovo: str) -> str:
    sirovo = re.sub(r"(?is)<(script|style|noscript|svg|nav|footer|header)[^>]*>.*?</\1>", " ", sirovo)
    sirovo = re.sub(r"(?i)<br\s*/?>|</(p|div|li|h[1-6]|tr|section)>", "\n", sirovo)
    tekst = html.unescape(re.sub(r"<[^>]+>", " ", sirovo))
    linije = [re.sub(r"[ \t]+", " ", l).strip() for l in tekst.splitlines()]
    return "\n".join(l for l in linije if l)


def main(argv) -> int:
    if len(argv) == 4 and argv[1] == "pubmed":
        pmid = argv[2]
        url = ("https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi"
               f"?db=pubmed&id={pmid}&rettype=abstract&retmode=text")
        izlaz = Path(argv[3])
        sirovo, cisto = None, None
        try:
            cisto = preuzmi(url)
        except Exception as e:  # noqa: BLE001
            print(f"GREŠKA: {e}")
            return 1
    elif len(argv) == 3:
        url, izlaz = argv[1], Path(argv[2])
        try:
            cisto = u_tekst(preuzmi(url))
        except Exception as e:  # noqa: BLE001
            print(f"GREŠKA: {e}")
            return 1
    else:
        print(__doc__)
        return 2
    izlaz.parent.mkdir(parents=True, exist_ok=True)
    izlaz.write_text(f"IZVOR: {url}\nPREUZETO: {date.today().isoformat()}\n\n{cisto}\n", encoding="utf-8")
    print(f"OK: {izlaz} ({len(cisto)} znakova)")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
