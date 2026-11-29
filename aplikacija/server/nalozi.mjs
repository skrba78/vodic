// Registracija, prijava i sesije: scrypt, slučajni tokeni (u bazi samo hash), HttpOnly kolačić.
import { scryptSync, randomBytes, timingSafeEqual, createHash } from 'node:crypto';

const SCRYPT = { N: 16384, r: 8, p: 1, maxmem: 64 * 1024 * 1024 };
const DUZINA_KLJUCA = 64;
export const SESIJA_DANA = 30;
export const IME_KOLACICA = 'sid';
export const MIN_LOZINKA = 10;
const MAX_LOZINKA = 1024;
const PRIJAVA_LIMIT_EMAIL = 10;   // neuspjelih pokušaja po emailu u 15 min
const PRIJAVA_LIMIT_IP = 50;      // neuspjelih pokušaja po IP-u u 15 min
const PRIJAVA_PROZOR_MS = 15 * 60e3;

export const PORUKA_PRIJAVA = 'Pogrešan email ili lozinka.';

export function hashLozinke(lozinka) {
  const so = randomBytes(16);
  const h = scryptSync(lozinka, so, DUZINA_KLJUCA, SCRYPT);
  return `scrypt$${SCRYPT.N}$${SCRYPT.r}$${SCRYPT.p}$${so.toString('base64')}$${h.toString('base64')}`;
}

export function provjeriLozinku(lozinka, zapis) {
  const dijelovi = String(zapis).split('$');
  if (dijelovi.length !== 6 || dijelovi[0] !== 'scrypt') return false;
  const [, N, r, p, so, h] = dijelovi;
  const ocekivano = Buffer.from(h, 'base64');
  const izracunato = scryptSync(lozinka, Buffer.from(so, 'base64'), ocekivano.length,
    { N: Number(N), r: Number(r), p: Number(p), maxmem: SCRYPT.maxmem });
  return ocekivano.length === izracunato.length && timingSafeEqual(ocekivano, izracunato);
}

// Lažni hash za izjednačavanje vremena odgovora kad email ne postoji.
const LAZNI_HASH = hashLozinke(randomBytes(16).toString('hex'));

export const sha256 = (s) => createHash('sha256').update(s).digest('hex');

export function normalizujEmail(email) {
  if (typeof email !== 'string') return null;
  const e = email.trim().toLowerCase();
  if (e.length > 254 || !/^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']+$/.test(e)) return null;
  return e;
}

export class GreskaNaloga extends Error {
  constructor(status, poruka) { super(poruka); this.status = status; }
}

export function napraviNaloge(db, konfig, sat) {
  const sada = () => sat();

  function novaSesija(korisnikId) {
    const token = randomBytes(32).toString('base64url');
    const istice = new Date(sada().getTime() + SESIJA_DANA * 86400e3);
    db.prepare('INSERT INTO sesije (token_hash, korisnik_id, istice) VALUES (?, ?, ?)')
      .run(sha256(token), korisnikId, istice.toISOString());
    return { token, istice };
  }

  function kolacic(token, istice) {
    const dijelovi = [`${IME_KOLACICA}=${token}`, 'Path=/', 'HttpOnly', 'SameSite=Lax'];
    if (token) dijelovi.push(`Max-Age=${Math.floor((istice.getTime() - sada().getTime()) / 1000)}`);
    else dijelovi.push('Max-Age=0');
    if (konfig.NACIN === 'produkcija') dijelovi.push('Secure');
    return dijelovi.join('; ');
  }

  function provjeriLozinkuUnos(lozinka) {
    if (typeof lozinka !== 'string' || lozinka.length < MIN_LOZINKA)
      throw new GreskaNaloga(400, `Lozinka mora imati najmanje ${MIN_LOZINKA} znakova.`);
    if (lozinka.length > MAX_LOZINKA) throw new GreskaNaloga(400, 'Lozinka je predugačka.');
  }

  function registracija({ email, lozinka }) {
    const e = normalizujEmail(email);
    if (!e) throw new GreskaNaloga(400, 'Email adresa nije ispravna.');
    provjeriLozinkuUnos(lozinka);
    const postoji = db.prepare('SELECT 1 FROM korisnici WHERE email = ?').get(e);
    if (postoji) throw new GreskaNaloga(409, 'Nalog s ovom email adresom već postoji. Prijavi se.');
    const rez = db.prepare('INSERT INTO korisnici (email, lozinka_hash, kreiran) VALUES (?, ?, ?)')
      .run(e, hashLozinke(lozinka), sada().toISOString());
    const id = Number(rez.lastInsertRowid);
    return { korisnik: { id, email: e }, ...novaSesija(id) };
  }

  function brojPokusaja(kljuc) {
    const od = new Date(sada().getTime() - PRIJAVA_PROZOR_MS).toISOString();
    return db.prepare('SELECT COUNT(*) AS n FROM pokusaji_prijave WHERE kljuc = ? AND vrijeme > ?').get(kljuc, od).n;
  }

  function prijava({ email, lozinka }, ip) {
    const e = normalizujEmail(email) || '';
    if (brojPokusaja(`e:${e}`) >= PRIJAVA_LIMIT_EMAIL || brojPokusaja(`ip:${ip}`) >= PRIJAVA_LIMIT_IP)
      throw new GreskaNaloga(429, 'Previše neuspjelih pokušaja prijave. Pokušaj ponovo za 15 minuta.');
    const lozinkaStr = typeof lozinka === 'string' ? lozinka.slice(0, MAX_LOZINKA) : '';
    const red = e ? db.prepare('SELECT id, email, lozinka_hash FROM korisnici WHERE email = ?').get(e) : undefined;
    // Uvijek računamo scrypt (i kad korisnik ne postoji) da vrijeme odgovora ne otkriva postojanje naloga.
    const ok = provjeriLozinku(lozinkaStr, red ? red.lozinka_hash : LAZNI_HASH) && !!red;
    if (!ok) {
      const t = sada().toISOString();
      db.prepare('INSERT INTO pokusaji_prijave (kljuc, vrijeme) VALUES (?, ?)').run(`e:${e}`, t);
      db.prepare('INSERT INTO pokusaji_prijave (kljuc, vrijeme) VALUES (?, ?)').run(`ip:${ip}`, t);
      throw new GreskaNaloga(401, PORUKA_PRIJAVA);
    }
    return { korisnik: { id: red.id, email: red.email }, ...novaSesija(red.id) };
  }

  function korisnikIzTokena(token) {
    if (!token || typeof token !== 'string' || token.length > 200) return null;
    const red = db.prepare(`SELECT k.id, k.email FROM sesije s JOIN korisnici k ON k.id = s.korisnik_id
      WHERE s.token_hash = ? AND s.istice > ?`).get(sha256(token), sada().toISOString());
    return red ? { id: red.id, email: red.email } : null;
  }

  function odjava(token) {
    if (token) db.prepare('DELETE FROM sesije WHERE token_hash = ?').run(sha256(token));
  }

  return { registracija, prijava, odjava, korisnikIzTokena, kolacic };
}

export function procitajKolacice(zaglavlje) {
  const rez = {};
  for (const dio of String(zaglavlje || '').split(';')) {
    const i = dio.indexOf('=');
    if (i < 1) continue;
    rez[dio.slice(0, i).trim()] = dio.slice(i + 1).trim();
  }
  return rez;
}
