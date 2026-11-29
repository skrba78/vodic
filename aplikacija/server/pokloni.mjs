// Poklon-kodovi (DSV-XXXX-XXXX-XXXX), jednokratna aktivacija i PDF vaučer.
import { randomInt } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync, mkdirSync, renameSync } from 'node:fs';
import { resolve } from 'node:path';
import { sha256 } from './nalozi.mjs';
import { transakcija } from './baza.mjs';
import { APP_DIR } from './konfiguracija.mjs';

// Crockford base32 bez I, L, O, U.
export const ABECEDA = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
const DUZINA = 12; // 12 * 5 = 60 bita
export const LIMIT_KORISNIK = 10; // neuspjelih pokušaja na sat po korisniku (docs/API.md)
export const LIMIT_IP = 30;       // neuspjelih pokušaja na sat po IP adresi
const PROZOR_MS = 3600e3;

export function generisiKod() {
  let s = '';
  for (let i = 0; i < DUZINA; i++) s += ABECEDA[randomInt(ABECEDA.length)];
  return `DSV-${s.slice(0, 4)}-${s.slice(4, 8)}-${s.slice(8, 12)}`;
}

/** Normalizacija unosa: velika slova, bez razmaka/crtica, prefiks DSV opcion, O→0, I/L→1. Vraća 12 znakova ili null. */
export function normalizujKod(unos) {
  if (typeof unos !== 'string' || unos.length > 64) return null;
  let s = unos.toUpperCase().replace(/[\s\-_.]/g, '');
  if (s.length === 15 && s.startsWith('DSV')) s = s.slice(3);
  s = s.replace(/O/g, '0').replace(/[IL]/g, '1');
  if (s.length !== DUZINA) return null;
  for (const z of s) if (!ABECEDA.includes(z)) return null;
  return s;
}

export const hashKoda = (normalizovan) => sha256(`DSV:${normalizovan}`);

export function escapeHtml(s) {
  return String(s ?? '').replace(/[&<>"']/g, (z) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[z]));
}

/** Uklanja kontrolne znakove (osim novog reda), skraćuje. */
export function ocistiTekst(s, max, dozvoliNoviRed = false) {
  if (s === undefined || s === null) return '';
  if (typeof s !== 'string') return null;
  let t = s.replace(/\r\n?/g, '\n');
  t = dozvoliNoviRed ? t.replace(/[\u0000-\u0009\u000B-\u001F\u007F\u2028\u2029]/g, '') : t.replace(/[\u0000-\u001F\u007F\u2028\u2029]/g, ' ');
  t = t.replace(/\n{3,}/g, '\n\n').trim();
  if ([...t].length > max) return null;
  return t;
}

export function formatDatum(iso) {
  const d = new Date(iso);
  const dijelovi = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Sarajevo', day: '2-digit', month: '2-digit', year: 'numeric' }).formatToParts(d);
  const g = (t) => dijelovi.find((p) => p.type === t).value;
  return `${g('day')}. ${g('month')}. ${g('year')}.`;
}

export function dodajMjesece(datum, mjeseci) {
  const d = new Date(datum.getTime());
  const dan = d.getUTCDate();
  d.setUTCDate(1);
  d.setUTCMonth(d.getUTCMonth() + mjeseci);
  const zadnji = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate();
  d.setUTCDate(Math.min(dan, zadnji));
  return d;
}

const PRIVREMENI_SABLON = `<!doctype html><html lang="bs"><head><meta charset="utf-8"><title>Poklon-vaučer</title>
<style>body{font-family:system-ui,"DejaVu Sans",Arial,sans-serif;margin:40px;color:#1d2b2a}
.kod{font-size:28px;font-weight:700;letter-spacing:2px;border:2px dashed #2b6d63;padding:12px;display:inline-block}
.poruka:empty,.ime:empty,.bonus:empty{display:none}</style></head><body>
<p><strong>NACRT ŠABLONA</strong> (privremeni)</p>
<h1>Poklon-vaučer: Dr. Škrbić Vet, interaktivni veterinarski vodič</h1>
<p class="ime">{{IME_PRIMAOCA}}</p><p class="poruka">{{PORUKA}}</p>
<p class="kod">{{KOD}}</p>
<p>Datum kupovine: {{DATUM_KUPOVINE}} · Važi do: {{VAZI_DO}}</p>
<p>Aktivacija: {{AKTIVACIJA_URL}}</p><div class="bonus">{{BONUS_BLOK}}</div>
<p>Vodič ne zamjenjuje pregled kod veterinara.</p></body></html>`;

export function ucitajSablon() {
  for (const ime of ['vaucer.html', 'vaucer-privremeni.html']) {
    const p = resolve(APP_DIR, 'sablon', ime);
    if (existsSync(p)) return readFileSync(p, 'utf8');
  }
  return PRIVREMENI_SABLON;
}

/** Popunjava šablon. Sve vrijednosti osim bonusBlokHtml se HTML-escapuju. */
export function popuniSablon(sablon, { kod, imePrimaoca, poruka, datumKupovine, vaziDo, aktivacijaUrl, bonusBlokHtml }) {
  const vrijednosti = {
    KOD: escapeHtml(kod),
    IME_PRIMAOCA: escapeHtml(imePrimaoca),
    PORUKA: escapeHtml(poruka).replace(/\n/g, '<br>'),
    DATUM_KUPOVINE: escapeHtml(datumKupovine),
    VAZI_DO: escapeHtml(vaziDo),
    AKTIVACIJA_URL: escapeHtml(aktivacijaUrl),
    BONUS_BLOK: bonusBlokHtml || '',
  };
  // Jedan prolaz: ubačene vrijednosti se ne obrađuju ponovo (nema ubacivanja placeholdera kroz unos).
  return sablon.replace(/\{\{([A-Z_]+)\}\}/g, (cijelo, ime) => (ime in vrijednosti ? vrijednosti[ime] : cijelo));
}

export const BONUS_BLOK_HTML = '<h3>Decembarski bonus uključen</h3><p>Uz vodič dobijaš i bonus „Praznici bez opasnosti“. Pristup se otvara na tvom nalogu nakon aktivacije koda.</p>';

export function napraviPoklone(db, konfig, sat, pdfAdapter) {
  const vauceriDir = resolve(konfig.PODACI_DIR, 'vauceri');
  const putanjaHtml = (id) => resolve(vauceriDir, `vaucer-${Number(id)}.html`);
  const putanjaPdf = (id) => resolve(vauceriDir, `vaucer-${Number(id)}.pdf`);

  /** Unutar transakcije ispunjenja: upisuje poklon, vraća { poklonId, kod } (kod samo u memoriji). */
  function kreirajPoklonRed({ kupovinaId, imePrimaoca, poruka, ukljucujeBonus, placenoU }) {
    for (let pokusaj = 0; pokusaj < 5; pokusaj++) {
      const kod = generisiKod();
      const norm = normalizujKod(kod);
      const vaziDo = dodajMjesece(new Date(placenoU), konfig.VAUCER_VAZI_MJESECI).toISOString();
      try {
        const rez = db.prepare(`INSERT INTO pokloni (kupovina_id, kod_hash, kod_zadnja4, ukljucuje_bonus, ime_primaoca, poruka, kreiran, vazi_do)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?)`).run(kupovinaId, hashKoda(norm), norm.slice(-4), ukljucujeBonus ? 1 : 0,
          imePrimaoca || null, poruka || null, placenoU, vaziDo);
        return { poklonId: Number(rez.lastInsertRowid), kod, vaziDo };
      } catch (e) {
        if (!/UNIQUE constraint failed: pokloni\.kod_hash/.test(e.message)) throw e; // kolizija: novi kod
      }
    }
    throw new Error('Nije uspjelo generisanje jedinstvenog koda');
  }

  /** Nakon commita: popunjen HTML se upisuje odmah (sinhrono), PDF zatim asinhrono. */
  function sacuvajHtmlVaucera(poklonId, kod) {
    const p = db.prepare('SELECT * FROM pokloni WHERE id = ?').get(poklonId);
    const html = popuniSablon(ucitajSablon(), {
      kod,
      imePrimaoca: p.ime_primaoca || '',
      poruka: p.poruka || '',
      datumKupovine: formatDatum(p.kreiran),
      vaziDo: formatDatum(p.vazi_do),
      aktivacijaUrl: `${konfig.JAVNI_URL}/aktiviraj.html`,
      bonusBlokHtml: p.ukljucuje_bonus && konfig.BONUS_OBJAVLJEN === 'da' ? BONUS_BLOK_HTML : '',
    });
    mkdirSync(vauceriDir, { recursive: true, mode: 0o700 });
    writeFileSync(putanjaHtml(poklonId), html, { mode: 0o600 });
  }

  async function generisiPdf(poklonId) {
    const html = readFileSync(putanjaHtml(poklonId), 'utf8');
    const pdf = await pdfAdapter.uPdf(html);
    const privremena = `${putanjaPdf(poklonId)}.tmp`;
    writeFileSync(privremena, pdf, { mode: 0o600 });
    renameSync(privremena, putanjaPdf(poklonId));
  }

  /** PDF za preuzimanje; ako ga nema (npr. pao Playwright), pokušaj ponovo iz sačuvanog HTML-a. */
  async function dajPdf(poklonId) {
    if (!existsSync(putanjaPdf(poklonId))) {
      if (!existsSync(putanjaHtml(poklonId))) return null;
      await generisiPdf(poklonId);
    }
    return readFileSync(putanjaPdf(poklonId));
  }

  function brojNeuspjelih(kljuc) {
    const od = new Date(sat().getTime() - PROZOR_MS).toISOString();
    return db.prepare('SELECT COUNT(*) AS n FROM pokusaji_aktivacije WHERE kljuc = ? AND vrijeme > ?').get(kljuc, od).n;
  }

  function zabiljeziNeuspjeh(korisnikId, ip) {
    const t = sat().toISOString();
    db.prepare('INSERT INTO pokusaji_aktivacije (kljuc, vrijeme) VALUES (?, ?)').run(`k:${korisnikId}`, t);
    db.prepare('INSERT INTO pokusaji_aktivacije (kljuc, vrijeme) VALUES (?, ?)').run(`ip:${ip}`, t);
  }

  /**
   * Aktivacija koda. Vraća { status, tijelo }.
   * 429 kad je prekoračen limit; 400 (ista poruka) za pogrešan, iskorišten ili istekao kod;
   * 409 ako primalac već ima sve što kod donosi (kod se tada NE troši).
   */
  function aktiviraj(korisnikId, unos, ip) {
    if (brojNeuspjelih(`k:${korisnikId}`) >= LIMIT_KORISNIK || brojNeuspjelih(`ip:${ip}`) >= LIMIT_IP)
      return { status: 429, tijelo: { greska: 'Previše neuspjelih pokušaja. Pokušaj ponovo za sat vremena.' } };
    const norm = normalizujKod(unos);
    const NEISPRAVAN = { status: 400, tijelo: { greska: 'Kod nije ispravan, istekao je ili je već iskorišten.' } };
    if (!norm) { zabiljeziNeuspjeh(korisnikId, ip); return NEISPRAVAN; }
    const h = hashKoda(norm);
    const sada = sat().toISOString();
    const rez = transakcija(db, () => {
      const p = db.prepare('SELECT id, kupovina_id, ukljucuje_bonus FROM pokloni WHERE kod_hash = ? AND iskoristen_u IS NULL AND vazi_do > ?').get(h, sada);
      if (!p) return null;
      const ima = (proizvod) => !!db.prepare('SELECT 1 FROM prava WHERE korisnik_id = ? AND proizvod = ?').get(korisnikId, proizvod);
      if (ima('vodic') && (!p.ukljucuje_bonus || ima('bonus_praznici'))) return 'vec-ima';
      const upd = db.prepare(`UPDATE pokloni SET iskoristen_u = ?, iskoristio_korisnik_id = ?
        WHERE kod_hash = ? AND iskoristen_u IS NULL AND vazi_do > ?`).run(sada, korisnikId, h, sada);
      if (upd.changes !== 1) return null;
      const dodaj = db.prepare('INSERT OR IGNORE INTO prava (korisnik_id, proizvod, izvor_kupovina_id, dodijeljeno) VALUES (?, ?, ?, ?)');
      dodaj.run(korisnikId, 'vodic', p.kupovina_id, sada);
      if (p.ukljucuje_bonus) dodaj.run(korisnikId, 'bonus_praznici', p.kupovina_id, sada);
      return 'ok';
    });
    if (rez === 'vec-ima') return { status: 409, tijelo: { greska: 'Tvoj nalog već ima pristup koji ovaj kod donosi. Kod nije iskorišten, možeš ga pokloniti dalje.' } };
    if (rez !== 'ok') { zabiljeziNeuspjeh(korisnikId, ip); return NEISPRAVAN; }
    return { status: 200, tijelo: { ok: true } };
  }

  return { kreirajPoklonRed, sacuvajHtmlVaucera, generisiPdf, dajPdf, aktiviraj, putanjaHtml, putanjaPdf };
}
