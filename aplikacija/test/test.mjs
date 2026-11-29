// Automatski testovi aplikacije (bez interneta): node aplikacija/test/test.mjs
// Pokreće lažni Stripe server i aplikaciju u privremenom direktoriju.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'node:net';
import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';

import { pokreniLazniStripe } from './lazni-stripe.mjs';
import { napraviAplikaciju } from '../server/server.mjs';
import { provjeriKonfiguraciju, ucitajKonfiguraciju, GreskaKonfiguracije } from '../server/konfiguracija.mjs';
import { jeBonusPeriod, vrijemeZaBonus } from '../server/pristup.mjs';
import { generisiKod, normalizujKod, hashKoda, popuniSablon, ABECEDA } from '../server/pokloni.mjs';
import { provjeriPotpis, potpisi } from '../server/stripe.mjs';
import { provjeriProjekat } from '../server/odobrenje.mjs';

const OVDJE = dirname(fileURLToPath(import.meta.url));
const APP = resolve(OVDJE, '..');
const REPO = resolve(APP, '..');
const SERVER_MJS = resolve(APP, 'server', 'server.mjs');
const WHSEC = 'whsec_test_lokalni_' + 'x'.repeat(16);

let tmp, stripe, app, BASE, konfig;
let trenutno = new Date('2026-11-29T12:00:00Z');
const sat = () => trenutno;
const tiho = { error: () => {}, log: () => {} };

async function slobodanPort() {
  return new Promise((ok) => {
    const s = createServer();
    s.listen(0, '127.0.0.1', () => { const p = s.address().port; s.close(() => ok(p)); });
  });
}

/** HTTP klijent s kolačićima (jedan "preglednik" po korisniku). */
function klijent() {
  let kolacic = '';
  async function zahtjev(metod, putanja, { json, origin = BASE, ct = 'application/json', bezKolacica = false } = {}) {
    const zaglavlja = {};
    if (json !== undefined) { zaglavlja['Content-Type'] = ct; }
    if (metod === 'POST' && origin) zaglavlja.Origin = origin;
    if (kolacic && !bezKolacica) zaglavlja.Cookie = kolacic;
    const odg = await fetch(BASE + putanja, { method: metod, headers: zaglavlja, body: json !== undefined ? JSON.stringify(json) : undefined, redirect: 'manual' });
    const sc = odg.headers.get('set-cookie');
    if (sc) { const v = sc.split(';')[0]; kolacic = v.endsWith('=') ? '' : v; }
    return odg;
  }
  return {
    get: (p, o) => zahtjev('GET', p, o),
    post: (p, json = {}, o = {}) => zahtjev('POST', p, { json, ...o }),
    get kolacic() { return kolacic; },
  };
}

async function noviKorisnik(email) {
  const k = klijent();
  const r = await k.post('/api/nalog/registracija', { email, lozinka: 'dugacka-lozinka-123' });
  assert.equal(r.status, 201);
  return k;
}

/** Kupovina kroz lažni Stripe; vraća session id. nacin: 'webhook' | 'potvrda' */
async function kupi(k, tijelo, nacin = 'webhook') {
  const r = await k.post('/api/kupovina', tijelo);
  assert.equal(r.status, 200, await r.clone().text());
  const { url } = await r.json();
  const id = url.split('/').pop();
  stripe.zavrsiPlacanje(id);
  if (nacin === 'webhook') {
    const w = await stripe.posaljiWebhook(BASE, id);
    assert.equal(w.status, 200);
  } else {
    const p = await k.get(`/api/kupovina/potvrda?session_id=${id}`);
    assert.equal(p.status, 303);
    assert.equal(p.headers.get('location'), '/nalog.html?kupovina=ok');
  }
  return id;
}

const ja = async (k) => (await k.get('/api/nalog/ja')).json();
const izvuciKod = (poklonId) => {
  const html = readFileSync(resolve(tmp, 'podaci', 'vauceri', `vaucer-${poklonId}.html`), 'utf8');
  const m = html.match(/<p class="kod">\s*(DSV-[0-9A-Z]{4}-[0-9A-Z]{4}-[0-9A-Z]{4})/) || html.match(/DSV-[0-9A-Z]{4}-[0-9A-Z]{4}-[0-9A-Z]{4}/);
  return m[1] || m[0];
};

before(async () => {
  tmp = mkdtempSync(resolve(tmpdir(), 'dsv-test-'));
  stripe = await pokreniLazniStripe({ webhookTajna: WHSEC, sat });
  const port = await slobodanPort();
  BASE = `http://127.0.0.1:${port}`;
  konfig = provjeriKonfiguraciju({
    PORT: String(port), JAVNI_URL: BASE, STRIPE_SECRET_KEY: 'sk_test_lokalni', STRIPE_WEBHOOK_SECRET: WHSEC,
    STRIPE_API_URL: stripe.url, CIJENA_CENTI: '4900', VALUTA: 'eur',
    BONUS_OD: '2026-11-30T23:00:00Z', BONUS_DO: '2026-12-31T22:59:59Z', BONUS_OBJAVLJEN: 'ne',
    VAUCER_VAZI_MJESECI: '24', NACIN: 'razvoj', DOZVOLI_STVARNU_NAPLATU: 'ne',
    PODACI_DIR: resolve(tmp, 'podaci'), PROJEKTI_DIR: resolve(REPO, 'projekti'), SADRZAJ_ODOBRENJA: resolve(APP, 'sadrzaj-odobrenja.json'),
  });
  app = napraviAplikaciju(konfig, { sat, log: tiho });
  await new Promise((ok) => app.server.listen(port, '127.0.0.1', ok));
});

after(async () => {
  await app?.zatvori();
  await stripe?.zatvori();
  if (tmp) rmSync(tmp, { recursive: true, force: true });
});

// ---------------------------------------------------------------- nalozi
test('registracija: validacija, kolačić HttpOnly + SameSite=Lax, duplikat', async () => {
  const k = klijent();
  let r = await k.post('/api/nalog/registracija', { email: 'ana@primjer.test', lozinka: 'kratka' });
  assert.equal(r.status, 400);
  r = await k.post('/api/nalog/registracija', { email: 'nije-email', lozinka: 'dugacka-lozinka-123' });
  assert.equal(r.status, 400);
  r = await k.post('/api/nalog/registracija', { email: 'Ana@Primjer.test', lozinka: 'dugacka-lozinka-123' });
  assert.equal(r.status, 201);
  const sc = r.headers.get('set-cookie');
  assert.match(sc, /^sid=[A-Za-z0-9_-]{43};/);
  assert.match(sc, /HttpOnly/);
  assert.match(sc, /SameSite=Lax/);
  assert.doesNotMatch(sc, /Secure/, 'u razvoju nema Secure');
  assert.equal((await ja(k)).email, 'ana@primjer.test');
  r = await klijent().post('/api/nalog/registracija', { email: 'ana@primjer.test', lozinka: 'dugacka-lozinka-123' });
  assert.equal(r.status, 409);
  // u bazi nema lozinke ni tokena u čistom obliku
  const red = app.db.prepare('SELECT lozinka_hash FROM korisnici WHERE email = ?').get('ana@primjer.test');
  assert.match(red.lozinka_hash, /^scrypt\$16384\$8\$1\$/);
  const token = k.kolacic.split('=')[1];
  assert.equal(app.db.prepare('SELECT COUNT(*) n FROM sesije WHERE token_hash = ?').get(token).n, 0);
});

test('prijava: ista greška za pogrešan email i pogrešnu lozinku; odjava', async () => {
  const a = await klijent().post('/api/nalog/prijava', { email: 'ana@primjer.test', lozinka: 'pogresna-lozinka-1' });
  const b = await klijent().post('/api/nalog/prijava', { email: 'nepostojeci@primjer.test', lozinka: 'pogresna-lozinka-1' });
  assert.equal(a.status, 401);
  assert.equal(b.status, 401);
  assert.deepEqual(await a.json(), await b.json());
  const k = klijent();
  const r = await k.post('/api/nalog/prijava', { email: 'ana@primjer.test', lozinka: 'dugacka-lozinka-123' });
  assert.equal(r.status, 200);
  assert.equal((await k.get('/api/nalog/ja')).status, 200);
  const stari = k.kolacic;
  assert.equal((await k.post('/api/nalog/odjava', {})).status, 200);
  assert.equal((await k.get('/api/nalog/ja')).status, 401);
  // stari token više ne važi ni kad se ponovo pošalje
  const odg = await fetch(BASE + '/api/nalog/ja', { headers: { Cookie: stari } });
  assert.equal(odg.status, 401);
});

test('CSRF: POST bez Origin, s tuđim Origin ili bez JSON Content-Type se odbija', async () => {
  const k = klijent();
  assert.equal((await k.post('/api/nalog/registracija', { email: 'x@primjer.test', lozinka: 'dugacka-lozinka-123' }, { origin: null })).status, 403);
  assert.equal((await k.post('/api/nalog/registracija', { email: 'x@primjer.test', lozinka: 'dugacka-lozinka-123' }, { origin: 'https://zlo.example' })).status, 403);
  assert.equal((await k.post('/api/nalog/registracija', { email: 'x@primjer.test', lozinka: 'dugacka-lozinka-123' }, { ct: 'text/plain' })).status, 415);
  assert.equal(app.db.prepare('SELECT COUNT(*) n FROM korisnici WHERE email = ?').get('x@primjer.test').n, 0);
});

// ---------------------------------------------------------------- pristup
test('pristup /vodic/: bez prijave 401, bez prava 403, /bonus/ skriven (404); /api/nalog/ja bez prijave 401', async () => {
  assert.equal((await klijent().get('/vodic/')).status, 401);
  assert.equal((await klijent().get('/api/nalog/ja')).status, 401);
  const k = await noviKorisnik('bez-prava@primjer.test');
  assert.equal((await k.get('/vodic/')).status, 403);
  assert.equal((await k.get('/vodic/index.html')).status, 403);
  assert.equal((await k.get('/bonus/')).status, 404);
  assert.deepEqual((await ja(k)).prava, { vodic: false, bonus_praznici: false });
});

test('kupovina za sebe (novembar): parametri Checkout sesije, webhook ispunjenje, pristup /vodic/, bez bonusa', async () => {
  trenutno = new Date('2026-11-29T12:00:00Z');
  const k = await noviKorisnik('kupac1@primjer.test');
  const id = await kupi(k, { tip: 'sebe' });
  const p = stripe.parametri(id);
  assert.equal(p.mode, 'payment');
  assert.equal(p.line_items['0'].price_data.unit_amount, '4900');
  assert.equal(p.line_items['0'].price_data.currency, 'eur');
  assert.equal(p.line_items['0'].quantity, '1');
  assert.equal(p.metadata.tip, 'sebe');
  const kid = app.db.prepare('SELECT id FROM korisnici WHERE email = ?').get('kupac1@primjer.test').id;
  assert.equal(p.metadata.korisnik_id, String(kid));
  assert.equal(p.success_url, `${BASE}/api/kupovina/potvrda?session_id={CHECKOUT_SESSION_ID}`);
  const zahtjev = stripe.zahtjevi.find((z) => z.metod === 'POST');
  assert.equal(zahtjev.contentType, 'application/x-www-form-urlencoded');
  assert.equal(zahtjev.auth, 'Bearer sk_test_lokalni');

  assert.deepEqual((await ja(k)).prava, { vodic: true, bonus_praznici: false });
  const v = await k.get('/vodic/');
  assert.equal(v.status, 200);
  assert.match(v.headers.get('cache-control'), /no-store/);
  assert.match(await v.text(), /NACRT/);
  assert.equal(app.db.prepare("SELECT COUNT(*) n FROM prava WHERE korisnik_id = ? AND proizvod = 'bonus_praznici'").get(kid).n, 0);
  // path traversal i skrivene datoteke
  assert.equal((await k.get('/vodic/..%2f..%2fserver%2fserver.mjs')).status, 404);
  assert.equal((await k.get('/vodic/%2e%2e/bonus/index.html')).status, 404);
});

test('idempotentnost: ponovljen webhook i potvrda ne dupliraju ispunjenje', async () => {
  const k = await noviKorisnik('kupac2@primjer.test');
  const id = await kupi(k, { tip: 'sebe' });
  for (let i = 0; i < 3; i++) assert.equal((await stripe.posaljiWebhook(BASE, id)).status, 200);
  const p = await k.get(`/api/kupovina/potvrda?session_id=${id}`);
  assert.equal(p.status, 303);
  assert.equal(p.headers.get('location'), '/nalog.html?kupovina=ok');
  // istovremeno: webhook i potvrda paralelno
  await Promise.all([stripe.posaljiWebhook(BASE, id), k.get(`/api/kupovina/potvrda?session_id=${id}`), stripe.posaljiWebhook(BASE, id)]);
  const kup = app.db.prepare("SELECT COUNT(*) n, MIN(status) s FROM kupovine WHERE stripe_session_id = ?").get(id);
  assert.equal(kup.n, 1);
  assert.equal(kup.s, 'placeno');
  const kid = app.db.prepare('SELECT id FROM korisnici WHERE email = ?').get('kupac2@primjer.test').id;
  assert.equal(app.db.prepare('SELECT COUNT(*) n FROM prava WHERE korisnik_id = ?').get(kid).n, 1);
});

test('potvrda bez webhooka ispunjava kupovinu; neplaćena sesija se ne ispunjava', async () => {
  const k = await noviKorisnik('kupac3@primjer.test');
  // neplaćeno
  const r = await k.post('/api/kupovina', { tip: 'sebe' });
  const id = (await r.json()).url.split('/').pop();
  let p = await k.get(`/api/kupovina/potvrda?session_id=${id}`);
  assert.equal(p.headers.get('location'), '/nalog.html?kupovina=ceka');
  assert.equal((await stripe.posaljiWebhook(BASE, id)).status, 200);
  assert.equal((await ja(k)).prava.vodic, false);
  // potvrda bez prijave
  assert.equal((await klijent().get(`/api/kupovina/potvrda?session_id=${id}`)).status, 401);
  // neispravan session_id
  assert.equal((await k.get('/api/kupovina/potvrda?session_id=../../v1/x')).status, 400);
  // plaćeno → potvrda
  stripe.zavrsiPlacanje(id);
  p = await k.get(`/api/kupovina/potvrda?session_id=${id}`);
  assert.equal(p.headers.get('location'), '/nalog.html?kupovina=ok');
  assert.equal((await ja(k)).prava.vodic, true);
});

test('webhook: lažan, star, izmijenjen ili nedostajući potpis se odbija (400) i ništa ne ispunjava', async () => {
  const k = await noviKorisnik('kupac4@primjer.test');
  const r = await k.post('/api/kupovina', { tip: 'sebe' });
  const id = (await r.json()).url.split('/').pop();
  stripe.zavrsiPlacanje(id);
  for (const potpis of ['lazan', 'star', 'izmijenjen', 'bez']) {
    const w = await stripe.posaljiWebhook(BASE, id, { potpis });
    assert.equal(w.status, 400, `potpis ${potpis}`);
  }
  assert.equal((await ja(k)).prava.vodic, false);
  assert.equal(app.db.prepare('SELECT status FROM kupovine WHERE stripe_session_id = ?').get(id).status, 'otvorena');
  // ispravan potpis tek sada ispunjava
  assert.equal((await stripe.posaljiWebhook(BASE, id)).status, 200);
  assert.equal((await ja(k)).prava.vodic, true);
});

test('provjeriPotpis: jedinični slučajevi (tolerancija 300 s, više v1, neispravan format)', () => {
  const tijelo = Buffer.from('{"a":1}');
  const t = Math.floor(Date.now() / 1000);
  assert.equal(provjeriPotpis(tijelo, potpisi(tijelo, WHSEC, t), WHSEC), true);
  assert.equal(provjeriPotpis(tijelo, potpisi(tijelo, WHSEC, t - 299), WHSEC), true);
  assert.equal(provjeriPotpis(tijelo, potpisi(tijelo, WHSEC, t - 301), WHSEC), false);
  assert.equal(provjeriPotpis(tijelo, potpisi(tijelo, WHSEC, t + 301), WHSEC), false);
  const dobar = potpisi(tijelo, WHSEC, t).split('v1=')[1];
  assert.equal(provjeriPotpis(tijelo, `t=${t},v1=${'0'.repeat(64)},v1=${dobar}`, WHSEC), true);
  assert.equal(provjeriPotpis(tijelo, `t=${t},v1=abc`, WHSEC), false);
  assert.equal(provjeriPotpis(tijelo, `v1=${dobar}`, WHSEC), false);
  assert.equal(provjeriPotpis(tijelo, potpisi(tijelo, WHSEC, t), ''), false);
});

// ---------------------------------------------------------------- pokloni
let poklonKod, poklonId;

test('kupovina poklona (decembar): PDF vaučer, escape unosa, u bazi samo hash koda', async () => {
  trenutno = new Date('2026-12-05T10:00:00Z');
  const kupac = await noviKorisnik('poklon-kupac@primjer.test');
  let r = await kupac.post('/api/kupovina', { tip: 'poklon', ime_primaoca: 'x'.repeat(81) });
  assert.equal(r.status, 400);
  r = await kupac.post('/api/kupovina', { tip: 'poklon', poruka: 'y'.repeat(301) });
  assert.equal(r.status, 400);
  r = await kupac.post('/api/kupovina', { tip: 'nesto' });
  assert.equal(r.status, 400);

  const ime = '<script>alert(1)</script>Mila';
  const poruka = 'Sretni & <b>praznici</b> "{{KOD}}"\nDrugi red';
  await kupi(kupac, { tip: 'poklon', ime_primaoca: ime, poruka });
  const podaci = await ja(kupac);
  assert.deepEqual(podaci.prava, { vodic: false, bonus_praznici: false }, 'kupac poklona ne dobija pristup');
  assert.equal(podaci.pokloni.length, 1);
  const p = podaci.pokloni[0];
  poklonId = p.id;
  assert.equal(p.status, 'aktivan');
  assert.match(p.zadnja4, /^[0-9A-Z]{4}$/);
  assert.equal(p.pdf, `/api/poklon/${p.id}/vaucer.pdf`);
  assert.equal(p.vazi_do, '2028-12-05T10:00:00.000Z');

  const pdf = await kupac.get(p.pdf);
  assert.equal(pdf.status, 200);
  assert.equal(pdf.headers.get('content-type'), 'application/pdf');
  assert.match(pdf.headers.get('content-disposition'), /attachment/);
  const buf = Buffer.from(await pdf.arrayBuffer());
  assert.equal(buf.subarray(0, 5).toString(), '%PDF-');
  assert.ok(buf.length > 5000, `PDF veličina ${buf.length}`);

  // escape: HTML vaučera ne sadrži sirov unos, a unos ne može ubaciti placeholder
  const html = readFileSync(resolve(tmp, 'podaci', 'vauceri', `vaucer-${p.id}.html`), 'utf8');
  assert.ok(!html.includes('<script>alert(1)</script>'));
  assert.ok(html.includes('&lt;script&gt;alert(1)&lt;/script&gt;Mila'));
  assert.ok(html.includes('Sretni &amp; &lt;b&gt;praznici&lt;/b&gt; &quot;{{KOD}}&quot;<br>Drugi red'));
  assert.ok(!/\{\{(IME_PRIMAOCA|PORUKA|DATUM_KUPOVINE|VAZI_DO|BONUS_BLOK|AKTIVACIJA_URL)\}\}/.test(html.replace(/<!--[\s\S]*?-->/g, '')));
  assert.ok(html.includes('05. 12. 2026.'));
  assert.ok(html.includes('05. 12. 2028.'));
  assert.ok(html.includes(`${BASE}/aktiviraj.html`));

  poklonKod = izvuciKod(p.id);
  assert.match(poklonKod, /^DSV-[0-9A-HJKMNP-TV-Z]{4}-[0-9A-HJKMNP-TV-Z]{4}-[0-9A-HJKMNP-TV-Z]{4}$/);
  assert.equal(poklonKod.slice(-4), p.zadnja4);
  // baza: nigdje pun kod, samo sha256 hash
  const red = app.db.prepare('SELECT * FROM pokloni WHERE id = ?').get(p.id);
  assert.equal(red.kod_hash, hashKoda(normalizujKod(poklonKod)));
  assert.equal(red.ukljucuje_bonus, 1, 'decembarska kupovina uključuje bonus');
  const sveIzBaze = JSON.stringify(app.db.prepare('SELECT * FROM pokloni').all()) + JSON.stringify(app.db.prepare('SELECT * FROM kupovine').all());
  assert.ok(!sveIzBaze.includes(poklonKod.replace(/-/g, '').slice(3)), 'pun kod nije u bazi');
  assert.ok(!sveIzBaze.includes(poklonKod));

  // tuđi nalog ne može preuzeti vaučer
  const drugi = await noviKorisnik('radoznali@primjer.test');
  assert.equal((await drugi.get(p.pdf)).status, 404);
  assert.equal((await klijent().get(p.pdf)).status, 401);
});

test('aktivacija poklona kod drugog korisnika: dobija vodič i (zabilježen) bonus; bonus vidljiv tek nakon objave', async () => {
  trenutno = new Date('2027-02-10T10:00:00Z'); // primalac aktivira kasnije, bonus prati vaučer
  const primalac = await noviKorisnik('primalac@primjer.test');
  assert.equal((await primalac.post('/api/poklon/aktiviraj', { kod: poklonKod.toLowerCase().replace(/-/g, ' ') })).status, 200);
  assert.deepEqual((await ja(primalac)).prava, { vodic: true, bonus_praznici: false });
  assert.equal((await primalac.get('/vodic/')).status, 200);
  assert.equal((await primalac.get('/bonus/')).status, 404, 'bonus skriven dok BONUS_OBJAVLJEN != da');
  const pid = app.db.prepare('SELECT id FROM korisnici WHERE email = ?').get('primalac@primjer.test').id;
  assert.equal(app.db.prepare("SELECT COUNT(*) n FROM prava WHERE korisnik_id = ? AND proizvod = 'bonus_praznici'").get(pid).n, 1);

  konfig.BONUS_OBJAVLJEN = 'da';
  try {
    assert.deepEqual((await ja(primalac)).prava, { vodic: true, bonus_praznici: true });
    assert.equal((await primalac.get('/bonus/')).status, 200);
    const bez = await noviKorisnik('bez-bonusa@primjer.test');
    assert.equal((await bez.get('/bonus/')).status, 403);
  } finally { konfig.BONUS_OBJAVLJEN = 'ne'; }

  const kupac = klijent();
  await kupac.post('/api/nalog/prijava', { email: 'poklon-kupac@primjer.test', lozinka: 'dugacka-lozinka-123' });
  assert.equal((await ja(kupac)).pokloni[0].status, 'iskoristen');
});

test('druga upotreba istog koda se odbija', async () => {
  const treci = await noviKorisnik('treci@primjer.test');
  const r = await treci.post('/api/poklon/aktiviraj', { kod: poklonKod });
  assert.equal(r.status, 400);
  assert.equal((await ja(treci)).prava.vodic, false);
  const iskoristio = app.db.prepare('SELECT iskoristio_korisnik_id FROM pokloni WHERE id = ?').get(poklonId).iskoristio_korisnik_id;
  assert.equal(iskoristio, app.db.prepare('SELECT id FROM korisnici WHERE email = ?').get('primalac@primjer.test').id);
});

test('pogrešan kod, kod bez prijave, istekao kod; korisnik koji već ima pristup ne troši kod (409)', async () => {
  const k = await noviKorisnik('pogresan@primjer.test');
  assert.equal((await k.post('/api/poklon/aktiviraj', { kod: 'DSV-0000-0000-0000' })).status, 400);
  assert.equal((await k.post('/api/poklon/aktiviraj', { kod: 'nesto' })).status, 400);
  assert.equal((await klijent().post('/api/poklon/aktiviraj', { kod: 'DSV-0000-0000-0000' })).status, 401);

  // novi poklon (novembar, bez bonusa); vlasnik vodiča ga ne troši
  trenutno = new Date('2026-11-29T12:00:00Z');
  const kupac = await noviKorisnik('kupac-poklon2@primjer.test');
  await kupi(kupac, { tip: 'poklon' }, 'potvrda');
  const id = (await ja(kupac)).pokloni[0].id;
  assert.equal(app.db.prepare('SELECT ukljucuje_bonus b FROM pokloni WHERE id = ?').get(id).b, 0);
  const kod = izvuciKod(id);
  const vlasnik = klijent();
  await vlasnik.post('/api/nalog/prijava', { email: 'kupac1@primjer.test', lozinka: 'dugacka-lozinka-123' });
  assert.equal((await vlasnik.post('/api/poklon/aktiviraj', { kod })).status, 409);
  assert.equal(app.db.prepare('SELECT iskoristen_u FROM pokloni WHERE id = ?').get(id).iskoristen_u, null);

  // istekao: 24 mjeseca + 1 dan kasnije
  trenutno = new Date('2028-11-30T12:00:00Z');
  const kasni = await noviKorisnik('kasni@primjer.test');
  assert.equal((await kasni.post('/api/poklon/aktiviraj', { kod })).status, 400);
  assert.equal((await kupac.get('/api/nalog/ja')).status, 401, 'sesija starija od 30 dana je istekla');
  const ponovo = klijent();
  await ponovo.post('/api/nalog/prijava', { email: 'kupac-poklon2@primjer.test', lozinka: 'dugacka-lozinka-123' });
  assert.equal((await ja(ponovo)).pokloni[0].status, 'istekao');
  trenutno = new Date('2026-11-29T12:00:00Z');
});

test('ograničenje pokušaja: nakon 10 neuspjelih na sat → 429 (i za ispravan kod)', async () => {
  trenutno = new Date('2026-12-10T10:00:00Z');
  const kupac = await noviKorisnik('kupac-poklon3@primjer.test');
  await kupi(kupac, { tip: 'poklon' });
  const kod = izvuciKod((await ja(kupac)).pokloni[0].id);

  const napadac = await noviKorisnik('napadac@primjer.test');
  for (let i = 0; i < 10; i++) {
    const kriv = 'DSV-' + 'ZZZZ-ZZZZ-' + ABECEDA[i].repeat(4);
    assert.equal((await napadac.post('/api/poklon/aktiviraj', { kod: kriv })).status, 400, `pokušaj ${i + 1}`);
  }
  assert.equal((await napadac.post('/api/poklon/aktiviraj', { kod: 'DSV-ZZZZ-ZZZZ-YYYY' })).status, 429);
  assert.equal((await napadac.post('/api/poklon/aktiviraj', { kod })).status, 429, 'ni ispravan kod ne prolazi tokom blokade');
  // nakon sat vremena ponovo može
  trenutno = new Date('2026-12-10T11:00:01Z');
  assert.equal((await napadac.post('/api/poklon/aktiviraj', { kod })).status, 200);
});

test('ograničenje neuspjelih prijava (10 po emailu u 15 min) → 429', async () => {
  trenutno = new Date('2026-12-11T10:00:00Z');
  await noviKorisnik('meta@primjer.test');
  for (let i = 0; i < 10; i++) assert.equal((await klijent().post('/api/nalog/prijava', { email: 'meta@primjer.test', lozinka: `pogresna-${i}-xxxx` })).status, 401);
  assert.equal((await klijent().post('/api/nalog/prijava', { email: 'meta@primjer.test', lozinka: 'dugacka-lozinka-123' })).status, 429);
  trenutno = new Date('2026-12-11T10:15:01Z');
  assert.equal((await klijent().post('/api/nalog/prijava', { email: 'meta@primjer.test', lozinka: 'dugacka-lozinka-123' })).status, 200);
});

test('poklon-kod: format, 60 bita, normalizacija', () => {
  const vidjeni = new Set();
  for (let i = 0; i < 2000; i++) {
    const k = generisiKod();
    assert.match(k, /^DSV-[0-9A-HJKMNP-TV-Z]{4}-[0-9A-HJKMNP-TV-Z]{4}-[0-9A-HJKMNP-TV-Z]{4}$/);
    vidjeni.add(k);
  }
  assert.equal(vidjeni.size, 2000);
  assert.equal(ABECEDA.length, 32);
  assert.equal(12 * Math.log2(ABECEDA.length), 60);
  assert.equal(normalizujKod('dsv-abcd-efgh-jkmn'), 'ABCDEFGHJKMN');
  assert.equal(normalizujKod('ABCD EFGH JKMN'), 'ABCDEFGHJKMN');
  assert.equal(normalizujKod('DSV-OOOO-IIII-LLLL'), '000011111111');
  assert.equal(normalizujKod('DSV-UUUU-0000-0000'), null);
  assert.equal(normalizujKod('DSV-0000-0000'), null);
  assert.equal(normalizujKod(12345), null);
});

test('popuniSablon: escape svih korisničkih polja, BONUS_BLOK kao HTML', () => {
  const s = popuniSablon('<a>{{IME_PRIMAOCA}}|{{PORUKA}}|{{KOD}}|{{BONUS_BLOK}}|{{NEPOZNAT}}</a>', {
    kod: 'DSV-1', imePrimaoca: `"'<>&`, poruka: '{{KOD}}', bonusBlokHtml: '<h3>B</h3>',
  });
  assert.equal(s, '<a>&quot;&#39;&lt;&gt;&amp;|{{KOD}}|DSV-1|<h3>B</h3>|{{NEPOZNAT}}</a>');
});

// ---------------------------------------------------------------- bonus
test('bonus samo u decembru (1.–31. 12. 2026. Europe/Sarajevo), granice uključivo', async () => {
  assert.equal(jeBonusPeriod('2026-11-30T22:59:59.999Z', konfig), false);
  assert.equal(jeBonusPeriod('2026-11-30T23:00:00Z', konfig), true);   // 1. 12. 00:00 Sarajevo
  assert.equal(jeBonusPeriod('2026-12-31T22:59:59Z', konfig), true);   // 31. 12. 23:59:59 Sarajevo
  assert.equal(jeBonusPeriod('2026-12-31T23:00:00Z', konfig), false);  // 1. 1. 2027. Sarajevo
  assert.equal(jeBonusPeriod('2027-01-15T12:00:00Z', konfig), false);

  const prava = async (email, vrijeme) => {
    trenutno = new Date(vrijeme);
    const k = await noviKorisnik(email);
    await kupi(k, { tip: 'sebe' });
    const kid = app.db.prepare('SELECT id FROM korisnici WHERE email = ?').get(email).id;
    return app.db.prepare('SELECT proizvod FROM prava WHERE korisnik_id = ? ORDER BY proizvod').all(kid).map((r) => r.proizvod);
  };
  assert.deepEqual(await prava('b1@primjer.test', '2026-11-30T22:59:59Z'), ['vodic']);
  assert.deepEqual(await prava('b2@primjer.test', '2026-11-30T23:00:00Z'), ['bonus_praznici', 'vodic']);
  assert.deepEqual(await prava('b3@primjer.test', '2026-12-31T22:59:59Z'), ['bonus_praznici', 'vodic']);
  assert.deepEqual(await prava('b4@primjer.test', '2027-01-01T08:00:00Z'), ['vodic']);
  trenutno = new Date('2026-11-29T12:00:00Z');
});

test('bonus u korist kupca: mjerodavno je najranije od Stripe created i vremena ispunjenja', async () => {
  assert.equal(vrijemeZaBonus('2027-01-01T00:05:00.000Z', Date.parse('2026-12-31T22:58:00Z') / 1000), '2026-12-31T22:58:00.000Z');
  assert.equal(vrijemeZaBonus('2026-12-10T10:00:00.000Z', undefined, 'x'), '2026-12-10T10:00:00.000Z');
  const kid = (email) => app.db.prepare('SELECT id FROM korisnici WHERE email = ?').get(email).id;
  const pravaOf = (email) => app.db.prepare('SELECT proizvod FROM prava WHERE korisnik_id = ? ORDER BY proizvod').all(kid(email)).map((r) => r.proizvod);
  const kasna = async (email, kreirano, ispunjeno, nacin) => {
    trenutno = new Date(kreirano);
    const k = await noviKorisnik(email);
    const r = await k.post('/api/kupovina', { tip: 'sebe' });
    const id = (await r.json()).url.split('/').pop();
    assert.equal(stripe.sesije.get(id).created, Math.floor(Date.parse(kreirano) / 1000));
    trenutno = new Date(ispunjeno);
    stripe.zavrsiPlacanje(id);
    if (nacin === 'webhook') assert.equal((await stripe.posaljiWebhook(BASE, id)).status, 200);
    else assert.equal((await k.get(`/api/kupovina/potvrda?session_id=${id}`)).headers.get('location'), '/nalog.html?kupovina=ok');
    return pravaOf(email);
  };
  // sesija 31. 12. 23:58 Sarajevo, ispunjena 1. 1. 01:05 Sarajevo → ima bonus (potvrda i webhook)
  assert.deepEqual(await kasna('kasno1@primjer.test', '2026-12-31T22:58:00Z', '2027-01-01T00:05:00Z', 'potvrda'), ['bonus_praznici', 'vodic']);
  assert.deepEqual(await kasna('kasno2@primjer.test', '2026-12-31T22:58:00Z', '2027-01-01T00:05:00Z', 'webhook'), ['bonus_praznici', 'vodic']);
  // sesija kreirana 1. 1. → nema bonusa
  assert.deepEqual(await kasna('kasno3@primjer.test', '2027-01-01T00:01:00Z', '2027-01-01T00:05:00Z', 'webhook'), ['vodic']);
  // poklon: ukljucuje_bonus prati isto pravilo
  trenutno = new Date('2026-12-31T22:58:00Z');
  const kp = await noviKorisnik('kasno-poklon@primjer.test');
  const id = (await (await kp.post('/api/kupovina', { tip: 'poklon' })).json()).url.split('/').pop();
  trenutno = new Date('2027-01-01T00:05:00Z');
  stripe.zavrsiPlacanje(id);
  await stripe.posaljiWebhook(BASE, id);
  const p = app.db.prepare('SELECT p.ukljucuje_bonus b FROM pokloni p JOIN kupovine k ON k.id = p.kupovina_id WHERE k.stripe_session_id = ?').get(id);
  assert.equal(p.b, 1);
  trenutno = new Date('2026-11-29T12:00:00Z');
});

// ---------------------------------------------------------------- konfiguracija i produkcija
test('sk_live_ ključ se odbija bez DOZVOLI_STVARNU_NAPLATU=da; nepoznat ključ se odbija', () => {
  const osnova = { ...konfig, PORT: '0' };
  assert.throws(() => provjeriKonfiguraciju({ ...osnova, STRIPE_SECRET_KEY: 'sk_live_abc' }), GreskaKonfiguracije);
  assert.throws(() => provjeriKonfiguraciju({ ...osnova, STRIPE_SECRET_KEY: 'sk_live_abc', DOZVOLI_STVARNU_NAPLATU: 'DA' }), GreskaKonfiguracije);
  assert.throws(() => provjeriKonfiguraciju({ ...osnova, STRIPE_SECRET_KEY: 'pk_test_abc' }), GreskaKonfiguracije);
  assert.equal(provjeriKonfiguraciju({ ...osnova, STRIPE_SECRET_KEY: 'sk_live_abc', DOZVOLI_STVARNU_NAPLATU: 'da' }).STVARNA_NAPLATA, true);
  assert.equal(provjeriKonfiguraciju({ ...osnova, STRIPE_SECRET_KEY: 'sk_test_abc' }).STVARNA_NAPLATA, false);
  // .env datoteka i okruženje
  const envF = resolve(tmp, 'test.env');
  writeFileSync(envF, 'STRIPE_SECRET_KEY=sk_live_iz_datoteke\nPORT=9999\n');
  assert.throws(() => ucitajKonfiguraciju({ env: {}, envDatoteka: envF }), /sk_live_/);
  assert.equal(ucitajKonfiguraciju({ env: { STRIPE_SECRET_KEY: 'sk_test_okruzenje' }, envDatoteka: envF }).PORT, 9999);
});

/** Pokreće stvarni ulaz server.mjs kao zaseban proces. Vraća { kod, izlaz } ili { slusa, proces, izlaz }. */
function pokreniProces(env, cekajMs = 15000) {
  return new Promise((ok, ne) => {
    const proces = spawn(process.execPath, ['--no-warnings', SERVER_MJS], {
      env: { PATH: process.env.PATH, NODE_PATH: process.env.NODE_PATH || '', HOME: process.env.HOME || tmp, ...env },
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    let izlaz = '';
    const tajmer = setTimeout(() => { proces.kill(); ne(new Error(`proces nije odgovorio: ${izlaz}`)); }, cekajMs);
    const naIzlaz = (d) => {
      izlaz += d;
      if (/Server sluša/.test(izlaz)) { clearTimeout(tajmer); ok({ slusa: true, proces, izlaz }); }
    };
    proces.stdout.on('data', naIzlaz);
    proces.stderr.on('data', naIzlaz);
    proces.on('exit', (kod) => { clearTimeout(tajmer); ok({ slusa: false, kod, izlaz }); });
  });
}

const produkcijskiEnv = (port, projektiDir) => ({
  NACIN: 'produkcija', PORT: String(port), JAVNI_URL: `http://127.0.0.1:${port}`,
  STRIPE_SECRET_KEY: 'sk_test_lokalni', STRIPE_WEBHOOK_SECRET: WHSEC, STRIPE_API_URL: stripe.url,
  PODACI_DIR: resolve(tmp, `podaci-prod-${port}`), PROJEKTI_DIR: projektiDir,
});

test('proces se ne pokreće sa sk_live_ ključem (izlazni kod 2)', async () => {
  const r = await pokreniProces({ ...produkcijskiEnv(await slobodanPort(), resolve(REPO, 'projekti')), NACIN: 'razvoj', STRIPE_SECRET_KEY: 'sk_live_nesto' });
  assert.equal(r.slusa, false);
  assert.equal(r.kod, 2);
  assert.match(r.izlaz, /KONFIGURACIJA ODBIJENA.*sk_live_/);
});

test('kapija odobrenja: produkcija odbija start dok stvarni sadržaj nije odobren', async () => {
  const stvarno = resolve(REPO, 'projekti', '2026-11-29-interaktivni-vodic', 'ODOBRENJE.md');
  const prije = readFileSync(stvarno);
  const r = await pokreniProces(produkcijskiEnv(await slobodanPort(), resolve(REPO, 'projekti')));
  assert.equal(r.slusa, false);
  assert.equal(r.kod, 3);
  assert.match(r.izlaz, /KAPIJA ODOBRENJA/);
  assert.match(r.izlaz, /2026-11-29-interaktivni-vodic: status je '(?!odobreno)[a-z-]+', a za serviranje mora biti 'odobreno'/);
  assert.deepEqual(readFileSync(stvarno), prije, 'stvarni ODOBRENJE.md nije diran');
});

test('kapija odobrenja: prolazi na privremenoj kopiji s ispravnim odobrenjem (Secure kolačić); pada kad se sadržaj izmijeni', async () => {
  // Privremena kopija projekta s TESTNIM odobrenjem (samo u temp folderu, nikad u repozitorijumu).
  const projekti = resolve(tmp, 'projekti-kopija');
  const folder = resolve(projekti, '2026-11-29-interaktivni-vodic');
  mkdirSync(folder, { recursive: true });
  const nacrt = '# Testni sadržaj (privremena kopija za automatski test)\n';
  writeFileSync(resolve(folder, '02-nacrt.md'), nacrt);
  const otisak = createHash('sha256').update(nacrt).digest('hex');
  writeFileSync(resolve(folder, 'ODOBRENJE.md'), [
    '---', 'projekat: 2026-11-29-interaktivni-vodic', 'status: odobreno', 'medicinski_sadrzaj: da', 'za_objavu: da',
    'odobrene_datoteke:', `  - 02-nacrt.md = ${otisak}`,
    'veterinar: TESTNI-PODATAK (automatski test, nije stvarno odobrenje)', 'datum_odobrenja: 2026-11-29',
    'izjava_veterinara: "TESTNI-PODATAK"', '---', '', '# Testna kopija', '',
  ].join('\n'));
  assert.deepEqual(provjeriProjekat(folder), []);

  const port = await slobodanPort();
  const r = await pokreniProces(produkcijskiEnv(port, projekti));
  try {
    assert.equal(r.slusa, true, r.izlaz);
    const odg = await fetch(`http://127.0.0.1:${port}/api/nalog/registracija`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', Origin: `http://127.0.0.1:${port}` },
      body: JSON.stringify({ email: 'prod@primjer.test', lozinka: 'dugacka-lozinka-123' }),
    });
    assert.equal(odg.status, 201);
    assert.match(odg.headers.get('set-cookie'), /; Secure/);
    assert.match(odg.headers.get('strict-transport-security'), /max-age/);
  } finally {
    r.proces?.kill();
  }

  writeFileSync(resolve(folder, '02-nacrt.md'), nacrt + 'izmjena nakon odobrenja\n');
  const r2 = await pokreniProces(produkcijskiEnv(await slobodanPort(), projekti));
  assert.equal(r2.slusa, false);
  assert.equal(r2.kod, 3);
  assert.match(r2.izlaz, /izmijenjen nakon odobrenja/);
});

test('javni dio i nepostojeće rute', async () => {
  assert.equal((await fetch(BASE + '/.gitkeep')).status, 404);
  assert.equal((await fetch(BASE + '/api/nepostojece')).status, 404);
  assert.equal((await fetch(BASE + '/api/nalog/prijava')).status, 405);
  assert.equal((await fetch(BASE + '/vodic', { redirect: 'manual' })).status, 301);
  const r = await fetch(BASE + '/nepostojece.html');
  assert.equal(r.status, 404);
  assert.equal(r.headers.get('x-content-type-options'), 'nosniff');
  assert.ok(existsSync(resolve(tmp, 'podaci', 'baza.sqlite')), 'baza je u privremenom direktoriju');
  assert.ok(readdirSync(resolve(tmp, 'podaci', 'vauceri')).some((f) => f.endsWith('.pdf')));
});
