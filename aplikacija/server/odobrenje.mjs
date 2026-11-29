// Produkcijska kapija odobrenja: ista logika kao alati/provjeri_odobrenje.py,
// uz strože pravilo da sadržaj za serviranje MORA imati status 'odobreno'.
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { createHash } from 'node:crypto';

const STATUSI = new Set(['nacrt', 'ceka-odobrenje', 'potrebne-izmjene', 'odbijeno', 'odobreno']);
const ID_PROJEKTA = /^\d{4}-\d{2}-\d{2}-[a-z0-9-]{1,80}$/;

/** Jednostavan parser YAML zaglavlja (identičan onom u provjeri_odobrenje.py). */
export function procitajZaglavlje(tekst) {
  const linije = tekst.split(/\r?\n/);
  if (!linije.length || linije[0].trim() !== '---') throw new Error('nedostaje zaglavlje (--- na prvoj liniji)');
  const podaci = {};
  let kljuc = null;
  for (const linija of linije.slice(1)) {
    if (linija.trim() === '---') return podaci;
    if (!linija.trim() || linija.trimStart().startsWith('#')) continue;
    if (linija.startsWith('  - ') && kljuc) {
      if (!Array.isArray(podaci[kljuc])) podaci[kljuc] = [];
      podaci[kljuc].push(linija.slice(4).split(' #')[0].trim());
      continue;
    }
    const i = linija.indexOf(':');
    if (i >= 0) {
      kljuc = linija.slice(0, i).trim();
      const v = linija.slice(i + 1).split(' #')[0].trim().replace(/^"+|"+$/g, '');
      podaci[kljuc] = v ? v : [];
    }
  }
  throw new Error('zaglavlje nije zatvoreno (---)');
}

function parovi(lista) {
  const rez = new Map();
  for (const s of Array.isArray(lista) ? lista : []) {
    const i = s.indexOf('=');
    if (i >= 0) rez.set(s.slice(0, i).trim(), s.slice(i + 1).trim());
    else rez.set(s.trim(), '');
  }
  return rez;
}

/** Vraća listu blokada za jedan projekat (prazna lista = odobreno i neizmijenjeno). */
export function provjeriProjekat(folder) {
  const fajl = resolve(folder, 'ODOBRENJE.md');
  if (!existsSync(fajl)) return ['nema ODOBRENJE.md'];
  let z;
  try { z = procitajZaglavlje(readFileSync(fajl, 'utf8')); } catch (e) { return [`ODOBRENJE.md: ${e.message}`]; }
  const status = typeof z.status === 'string' ? z.status : '';
  if (!STATUSI.has(status)) return [`nepoznat status '${status}'`];
  if (status !== 'odobreno') return [`status je '${status}', a za serviranje mora biti 'odobreno'`];
  const blokade = [];
  for (const polje of ['veterinar', 'datum_odobrenja', 'izjava_veterinara']) {
    if (!z[polje] || Array.isArray(z[polje])) blokade.push(`status 'odobreno' bez polja '${polje}'`);
  }
  const otisci = parovi(z.odobrene_datoteke);
  if (!otisci.size) blokade.push("status 'odobreno' bez liste 'odobrene_datoteke'");
  for (const [ime, ocekivan] of otisci) {
    const p = resolve(folder, ime);
    // Dozvoljeno: datoteke unutar repozitorijuma (projekti/<id>/ je dva nivoa ispod korijena), npr.
    // ../../aplikacija/zasticeno/vodic/sadrzaj/psi.json. Sve van korijena repozitorijuma se odbija.
    const korijen = resolve(folder, '..', '..');
    if (!p.startsWith(korijen + '/')) { blokade.push(`nedozvoljena putanja: ${ime}`); continue; }
    if (!existsSync(p)) blokade.push(`odobrena datoteka ne postoji: ${ime}`);
    else if (!ocekivan) blokade.push(`nema upisanog otiska za ${ime}`);
    else if (createHash('sha256').update(readFileSync(p)).digest('hex') !== ocekivan)
      blokade.push(`${ime}: sadržaj izmijenjen nakon odobrenja — potrebno ponovno odobrenje`);
  }
  return blokade;
}

/** Provjerava sve projekte iz sadrzaj-odobrenja.json. Vraća { ok, izvjestaj: [{id, blokade}] }. */
export function provjeriKapiju(konfig) {
  let lista;
  try {
    lista = JSON.parse(readFileSync(konfig.SADRZAJ_ODOBRENJA, 'utf8'));
  } catch (e) {
    return { ok: false, izvjestaj: [{ id: '(sadrzaj-odobrenja.json)', blokade: [`ne može se pročitati: ${e.message}`] }] };
  }
  if (!Array.isArray(lista) || lista.length === 0) {
    return { ok: false, izvjestaj: [{ id: '(sadrzaj-odobrenja.json)', blokade: ['mora biti neprazna lista ID-jeva projekata'] }] };
  }
  const izvjestaj = lista.map((id) => {
    if (typeof id !== 'string' || !ID_PROJEKTA.test(id)) return { id: String(id), blokade: ['neispravan ID projekta'] };
    return { id, blokade: provjeriProjekat(resolve(konfig.PROJEKTI_DIR, id)) };
  });
  return { ok: izvjestaj.every((r) => r.blokade.length === 0), izvjestaj };
}
