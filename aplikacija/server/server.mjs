// Ulaz aplikacije Dr. Škrbić Vet: HTTP server i rute prema docs/API.md.
// Pokretanje: node aplikacija/server/server.mjs   (konfiguracija: aplikacija/.env, vidi .env.primjer)
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, realpathSync } from 'node:fs';
import { resolve, extname, sep } from 'node:path';
import { randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';

import { ucitajKonfiguraciju, GreskaKonfiguracije, APP_DIR } from './konfiguracija.mjs';
import { otvoriBazu, pocisti } from './baza.mjs';
import { napraviNaloge, procitajKolacice, IME_KOLACICA, GreskaNaloga } from './nalozi.mjs';
import { napraviStripe, provjeriPotpis, GreskaStripe } from './stripe.mjs';
import { napraviPoklone, ocistiTekst } from './pokloni.mjs';
import { napraviPristup } from './pristup.mjs';
import { provjeriKapiju } from './odobrenje.mjs';
import { napraviPlaywrightAdapter } from './pdf.mjs';

const TIPOVI = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon',
  '.pdf': 'application/pdf', '.txt': 'text/plain; charset=utf-8', '.woff2': 'font/woff2', '.xml': 'application/xml',
  '.webmanifest': 'application/manifest+json',
};
const MAX_JSON = 16 * 1024;
const MAX_WEBHOOK = 512 * 1024;

class HttpGreska extends Error {
  constructor(status, poruka) { super(poruka); this.status = status; }
}

function citajTijelo(req, limit) {
  return new Promise((ok, ne) => {
    const dijelovi = [];
    let ukupno = 0;
    req.on('data', (d) => {
      ukupno += d.length;
      if (ukupno > limit) { ne(new HttpGreska(413, 'Zahtjev je prevelik.')); req.destroy(); return; }
      dijelovi.push(d);
    });
    req.on('end', () => ok(Buffer.concat(dijelovi)));
    req.on('error', ne);
  });
}

function posaljiJson(res, status, obj, zaglavlja = {}) {
  const tijelo = JSON.stringify(obj);
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...zaglavlja });
  res.end(tijelo);
}

function posaljiTekst(res, status, tekst, zaglavlja = {}) {
  res.writeHead(status, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store', ...zaglavlja });
  res.end(tekst);
}

/** Bezbjedno serviranje statičke datoteke iz korijena (bez izlaska iz foldera, bez skrivenih datoteka). */
function servirajStaticno(req, res, korijen, relativno, { privatno = false } = {}) {
  let rel;
  try { rel = decodeURIComponent(relativno); } catch { return posaljiTekst(res, 400, 'Neispravna adresa.'); }
  if (rel.includes('\0') || rel.split('/').some((d) => d.startsWith('.'))) return posaljiTekst(res, 404, 'Nije pronađeno.');
  if (!existsSync(korijen)) return posaljiTekst(res, 404, 'Nije pronađeno.');
  const pravi = realpathSync(korijen);
  let putanja = resolve(pravi, '.' + (rel.startsWith('/') ? rel : '/' + rel));
  if (putanja !== pravi && !putanja.startsWith(pravi + sep)) return posaljiTekst(res, 404, 'Nije pronađeno.');
  if (existsSync(putanja) && statSync(putanja).isDirectory()) putanja = resolve(putanja, 'index.html');
  if (!existsSync(putanja) || !statSync(putanja).isFile()) return posaljiTekst(res, 404, 'Nije pronađeno.');
  const stvarna = realpathSync(putanja); // zaštita od simboličkih linkova van korijena
  if (!stvarna.startsWith(pravi + sep)) return posaljiTekst(res, 404, 'Nije pronađeno.');
  const sadrzaj = readFileSync(stvarna);
  res.writeHead(200, {
    'Content-Type': TIPOVI[extname(stvarna).toLowerCase()] || 'application/octet-stream',
    'Content-Length': sadrzaj.length,
    'Cache-Control': privatno ? 'private, no-store' : 'public, max-age=300',
  });
  res.end(req.method === 'HEAD' ? undefined : sadrzaj);
}

/**
 * Pravi aplikaciju (bez pokretanja). opcije: { sat: () => Date, pdfAdapter, log, javnoDir, zasticenoDir }.
 */
export function napraviAplikaciju(konfig, opcije = {}) {
  const sat = opcije.sat || (() => new Date());
  const log = opcije.log || console;
  const pdfAdapter = opcije.pdfAdapter || napraviPlaywrightAdapter();
  const javnoDir = opcije.javnoDir || resolve(APP_DIR, 'javno');
  const zasticenoDir = opcije.zasticenoDir || resolve(APP_DIR, 'zasticeno');

  const db = otvoriBazu(resolve(konfig.PODACI_DIR, 'baza.sqlite'));
  const nalozi = napraviNaloge(db, konfig, sat);
  const stripe = napraviStripe(konfig);
  const pokloni = napraviPoklone(db, konfig, sat, pdfAdapter);
  const pristup = napraviPristup(db, konfig, sat, pokloni, log);
  const origin = new URL(konfig.JAVNI_URL).origin;

  pocisti(db, sat());
  const cistac = setInterval(() => { try { pocisti(db, sat()); } catch { /* sljedeći put */ } }, 3600e3);
  cistac.unref();

  function trenutniKorisnik(req) {
    const token = procitajKolacice(req.headers.cookie)[IME_KOLACICA];
    return { korisnik: nalozi.korisnikIzTokena(token), token };
  }

  function trazikorisnika(req) {
    const { korisnik, token } = trenutniKorisnik(req);
    if (!korisnik) throw new HttpGreska(401, 'Potrebna je prijava.');
    return { korisnik, token };
  }

  function provjeriCsrf(req) {
    const ct = String(req.headers['content-type'] || '').toLowerCase();
    if (!ct.startsWith('application/json')) throw new HttpGreska(415, 'Očekuje se Content-Type: application/json.');
    if (req.headers.origin !== origin) throw new HttpGreska(403, 'Zahtjev nije dozvoljen (Origin).');
  }

  async function jsonTijelo(req) {
    provjeriCsrf(req);
    const sirovo = await citajTijelo(req, MAX_JSON);
    if (!sirovo.length) return {};
    try {
      const o = JSON.parse(sirovo.toString('utf8'));
      if (!o || typeof o !== 'object' || Array.isArray(o)) throw new Error();
      return o;
    } catch { throw new HttpGreska(400, 'Neispravan JSON.'); }
  }

  const ruteApi = {
    'POST /api/nalog/registracija': async (req, res) => {
      const t = await jsonTijelo(req);
      const r = nalozi.registracija(t);
      posaljiJson(res, 201, { email: r.korisnik.email }, { 'Set-Cookie': nalozi.kolacic(r.token, r.istice) });
    },
    'POST /api/nalog/prijava': async (req, res, ip) => {
      const t = await jsonTijelo(req);
      const r = nalozi.prijava(t, ip);
      posaljiJson(res, 200, { email: r.korisnik.email }, { 'Set-Cookie': nalozi.kolacic(r.token, r.istice) });
    },
    'POST /api/nalog/odjava': async (req, res) => {
      provjeriCsrf(req);
      const { token } = trazikorisnika(req);
      nalozi.odjava(token);
      posaljiJson(res, 200, { ok: true }, { 'Set-Cookie': nalozi.kolacic('', sat()) });
    },
    'GET /api/nalog/ja': async (req, res) => {
      const { korisnik } = trazikorisnika(req);
      const sada = sat().toISOString();
      const pokl = db.prepare(`SELECT p.id, p.kod_zadnja4, p.vazi_do, p.iskoristen_u FROM pokloni p
        JOIN kupovine k ON k.id = p.kupovina_id WHERE k.korisnik_id = ? ORDER BY p.id`).all(korisnik.id);
      posaljiJson(res, 200, {
        email: korisnik.email,
        prava: pristup.pravaZaPrikaz(korisnik.id),
        pokloni: pokl.map((p) => ({
          id: p.id,
          zadnja4: p.kod_zadnja4,
          status: p.iskoristen_u ? 'iskoristen' : (p.vazi_do <= sada ? 'istekao' : 'aktivan'),
          vazi_do: p.vazi_do,
          pdf: `/api/poklon/${p.id}/vaucer.pdf`,
        })),
      });
    },
    'POST /api/kupovina': async (req, res) => {
      const t = await jsonTijelo(req);
      const { korisnik } = trazikorisnika(req);
      if (t.tip !== 'sebe' && t.tip !== 'poklon') throw new HttpGreska(400, "tip mora biti 'sebe' ili 'poklon'.");
      let ime = null, poruka = null;
      if (t.tip === 'poklon') {
        ime = ocistiTekst(t.ime_primaoca, 80);
        poruka = ocistiTekst(t.poruka, 300, true);
        if (ime === null) throw new HttpGreska(400, 'Ime primaoca može imati najviše 80 znakova.');
        if (poruka === null) throw new HttpGreska(400, 'Poruka može imati najviše 300 znakova.');
      }
      const sesija = await stripe.kreirajSesiju({ korisnikId: korisnik.id, tip: t.tip, kupovinaKljuc: randomUUID() });
      if (!sesija?.id || !sesija?.url) throw new GreskaStripe('Stripe nije vratio sesiju', 502);
      db.prepare(`INSERT INTO kupovine (stripe_session_id, korisnik_id, tip, iznos_centi, valuta, status, poklon_ime, poklon_poruka)
        VALUES (?, ?, ?, ?, ?, 'otvorena', ?, ?)`).run(sesija.id, korisnik.id, t.tip, konfig.CIJENA_CENTI, konfig.VALUTA, ime || null, poruka || null);
      posaljiJson(res, 200, { url: sesija.url });
    },
    'GET /api/kupovina/potvrda': async (req, res, ip, url) => {
      trazikorisnika(req);
      const id = url.searchParams.get('session_id');
      const sesija = await stripe.dohvatiSesiju(id);
      const r = await pristup.ispuni(sesija);
      const stanje = r.ishod === 'ispunjeno' || r.ishod === 'vec-ispunjeno' ? 'ok' : (r.ishod === 'nije-placeno' ? 'ceka' : 'greska');
      res.writeHead(303, { Location: `/nalog.html?kupovina=${stanje}`, 'Cache-Control': 'no-store' });
      res.end();
    },
    'POST /api/stripe/webhook': async (req, res) => {
      const sirovo = await citajTijelo(req, MAX_WEBHOOK);
      if (!provjeriPotpis(sirovo, req.headers['stripe-signature'], konfig.STRIPE_WEBHOOK_SECRET)) {
        return posaljiJson(res, 400, { greska: 'Neispravan potpis.' });
      }
      let dogadjaj;
      try { dogadjaj = JSON.parse(sirovo.toString('utf8')); } catch { return posaljiJson(res, 400, { greska: 'Neispravan JSON.' }); }
      if (dogadjaj?.type === 'checkout.session.completed' || dogadjaj?.type === 'checkout.session.async_payment_succeeded') {
        const r = await pristup.ispuni(dogadjaj.data?.object, { eventCreated: dogadjaj.created });
        if (r.ishod === 'nepoznata') log.error('[webhook] sesija nije pronađena u bazi; zanemareno');
      }
      posaljiJson(res, 200, { received: true });
    },
    'POST /api/poklon/aktiviraj': async (req, res, ip) => {
      const t = await jsonTijelo(req);
      const { korisnik } = trazikorisnika(req);
      const r = pokloni.aktiviraj(korisnik.id, t.kod, ip);
      if (r.status === 200) r.tijelo.prava = pristup.pravaZaPrikaz(korisnik.id);
      posaljiJson(res, r.status, r.tijelo);
    },
  };

  async function vaucerPdf(req, res, id) {
    const { korisnik } = trazikorisnika(req);
    const p = db.prepare(`SELECT p.id, p.kod_zadnja4 FROM pokloni p JOIN kupovine k ON k.id = p.kupovina_id
      WHERE p.id = ? AND k.korisnik_id = ?`).get(id, korisnik.id);
    if (!p) throw new HttpGreska(404, 'Nije pronađeno.');
    const pdf = await pokloni.dajPdf(p.id);
    if (!pdf) throw new HttpGreska(404, 'Vaučer nije pronađen.');
    res.writeHead(200, {
      'Content-Type': 'application/pdf', 'Content-Length': pdf.length, 'Cache-Control': 'private, no-store',
      'Content-Disposition': `attachment; filename="poklon-vaucer-${p.kod_zadnja4}.pdf"`,
    });
    res.end(pdf);
  }

  function zasticeno(req, res, putanja, proizvod, folder) {
    const { korisnik } = trenutniKorisnik(req);
    if (!korisnik) return posaljiTekst(res, 401, 'Potrebna je prijava.');
    if (!pristup.imaPravo(korisnik.id, proizvod)) return posaljiTekst(res, 403, 'Tvoj nalog nema pristup ovom sadržaju.');
    return servirajStaticno(req, res, resolve(zasticenoDir, folder), putanja, { privatno: true });
  }

  async function obradi(req, res) {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    if (konfig.NACIN === 'produkcija') res.setHeader('Strict-Transport-Security', 'max-age=31536000');
    const ip = req.socket.remoteAddress || '?';
    let url;
    try { url = new URL(req.url, 'http://lokalno'); } catch { return posaljiTekst(res, 400, 'Neispravna adresa.'); }
    const put = url.pathname;

    if (put.startsWith('/api/')) {
      const rukovalac = ruteApi[`${req.method} ${put}`];
      if (rukovalac) return rukovalac(req, res, ip, url);
      const m = /^\/api\/poklon\/(\d{1,12})\/vaucer\.pdf$/.exec(put);
      if (m && req.method === 'GET') return vaucerPdf(req, res, Number(m[1]));
      const postoji = Object.keys(ruteApi).some((k) => k.endsWith(' ' + put)) || m;
      return posaljiJson(res, postoji ? 405 : 404, { greska: postoji ? 'Metod nije dozvoljen.' : 'Nije pronađeno.' });
    }
    if (req.method !== 'GET' && req.method !== 'HEAD') return posaljiTekst(res, 405, 'Metod nije dozvoljen.');
    if (put === '/vodic' || put === '/bonus') { res.writeHead(301, { Location: put + '/' }); return res.end(); }
    if (put.startsWith('/vodic/')) return zasticeno(req, res, put.slice('/vodic'.length), 'vodic', 'vodic');
    if (put.startsWith('/bonus/')) {
      if (konfig.BONUS_OBJAVLJEN !== 'da') return posaljiTekst(res, 404, 'Nije pronađeno.');
      return zasticeno(req, res, put.slice('/bonus'.length), 'bonus_praznici', 'bonus');
    }
    return servirajStaticno(req, res, javnoDir, put);
  }

  const server = createServer((req, res) => {
    obradi(req, res).catch((e) => {
      if (res.headersSent) { res.destroy(); return; }
      if (e instanceof HttpGreska || e instanceof GreskaNaloga) return posaljiJson(res, e.status, { greska: e.message });
      if (e instanceof GreskaStripe) {
        log.error(`[stripe] ${e.message}`);
        return posaljiJson(res, e.status === 400 ? 400 : 502, { greska: e.status === 400 ? e.message : 'Naplata trenutno nije dostupna. Pokušaj ponovo.' });
      }
      log.error(`[server] ${e?.stack || e}`);
      return posaljiJson(res, 500, { greska: 'Greška na serveru.' });
    });
  });

  async function zatvori() {
    clearInterval(cistac);
    await new Promise((ok) => server.close(() => ok()));
    server.closeAllConnections?.();
    await pdfAdapter.zatvori?.();
    db.close();
  }

  return { server, db, pristup, pokloni, nalozi, zatvori };
}

async function glavni() {
  let konfig;
  try {
    konfig = ucitajKonfiguraciju();
  } catch (e) {
    if (e instanceof GreskaKonfiguracije) { console.error(`KONFIGURACIJA ODBIJENA: ${e.message}`); process.exit(2); }
    throw e;
  }
  if (konfig.NACIN === 'produkcija') {
    const kapija = provjeriKapiju(konfig);
    if (!kapija.ok) {
      console.error('KAPIJA ODOBRENJA: server se NE pokreće u produkciji. Sadržaj bez veterinarskog odobrenja se ne servira.');
      for (const r of kapija.izvjestaj) for (const b of r.blokade) console.error(`  ✕ ${r.id}: ${b}`);
      process.exit(3);
    }
    if (!konfig.JAVNI_URL.startsWith('https://')) console.error('UPOZORENJE: JAVNI_URL u produkciji treba biti https:// (kolačići su Secure).');
  }
  if (konfig.STVARNA_NAPLATA) console.error('UPOZORENJE: uključena je STVARNA naplata (DOZVOLI_STVARNU_NAPLATU=da).');
  const app = napraviAplikaciju(konfig);
  app.server.listen(konfig.PORT, () => {
    console.log(`Server sluša na portu ${app.server.address().port} (način: ${konfig.NACIN}, Stripe: ${konfig.STVARNA_NAPLATA ? 'STVARNI' : 'testni'})`);
  });
  const kraj = () => { app.zatvori().finally(() => process.exit(0)); };
  process.on('SIGINT', kraj);
  process.on('SIGTERM', kraj);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  glavni();
}
