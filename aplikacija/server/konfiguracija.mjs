// Konfiguracija aplikacije: čita aplikacija/.env (nije u gitu) i varijable okruženja.
// Varijable okruženja imaju prednost nad .env datotekom.
import { readFileSync, existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const SERVER_DIR = dirname(fileURLToPath(import.meta.url));
export const APP_DIR = resolve(SERVER_DIR, '..');
export const REPO_DIR = resolve(APP_DIR, '..');

const PODRAZUMIJEVANO = {
  PORT: '8080',
  JAVNI_URL: 'http://localhost:8080',
  STRIPE_SECRET_KEY: '',
  STRIPE_WEBHOOK_SECRET: '',
  STRIPE_API_URL: 'https://api.stripe.com',
  CIJENA_CENTI: '4900',
  VALUTA: 'eur',
  BONUS_OD: '2026-11-30T23:00:00Z',
  BONUS_DO: '2026-12-31T22:59:59Z',
  BONUS_OBJAVLJEN: 'ne',
  VAUCER_VAZI_MJESECI: '24',
  NACIN: 'razvoj',
  DOZVOLI_STVARNU_NAPLATU: 'ne',
  // Dodatni (opcioni) ključevi, korisni za testove i hosting:
  PODACI_DIR: resolve(APP_DIR, 'podaci'),
  PROJEKTI_DIR: resolve(REPO_DIR, 'projekti'),
  SADRZAJ_ODOBRENJA: resolve(APP_DIR, 'sadrzaj-odobrenja.json'),
};

/** Parser jednostavne .env datoteke: KLJUC=vrijednost, # komentari, opcioni navodnici. */
export function procitajEnv(putanja) {
  const rez = {};
  if (!existsSync(putanja)) return rez;
  for (const red of readFileSync(putanja, 'utf8').split(/\r?\n/)) {
    const linija = red.trim();
    if (!linija || linija.startsWith('#')) continue;
    const i = linija.indexOf('=');
    if (i < 1) continue;
    const k = linija.slice(0, i).trim();
    let v = linija.slice(i + 1).trim();
    if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) v = v.slice(1, -1);
    rez[k] = v;
  }
  return rez;
}

export class GreskaKonfiguracije extends Error {}

/**
 * Vraća objekat konfiguracije. Baca GreskaKonfiguracije ako je podešavanje opasno
 * (npr. sk_live_ ključ bez DOZVOLI_STVARNU_NAPLATU=da).
 */
export function ucitajKonfiguraciju({ env = process.env, envDatoteka = resolve(APP_DIR, '.env') } = {}) {
  const izDatoteke = envDatoteka ? procitajEnv(envDatoteka) : {};
  const sirovo = { ...PODRAZUMIJEVANO };
  for (const k of Object.keys(PODRAZUMIJEVANO)) {
    if (izDatoteke[k] !== undefined) sirovo[k] = izDatoteke[k];
    if (env[k] !== undefined && env[k] !== '') sirovo[k] = env[k];
  }
  return provjeriKonfiguraciju(sirovo);
}

export function provjeriKonfiguraciju(k) {
  const konfig = { ...k };
  konfig.PORT = Number(konfig.PORT);
  konfig.CIJENA_CENTI = Number(konfig.CIJENA_CENTI);
  konfig.VAUCER_VAZI_MJESECI = Number(konfig.VAUCER_VAZI_MJESECI);
  konfig.VALUTA = String(konfig.VALUTA).toLowerCase();
  konfig.JAVNI_URL = String(konfig.JAVNI_URL).replace(/\/+$/, '');
  konfig.STRIPE_API_URL = String(konfig.STRIPE_API_URL).replace(/\/+$/, '');
  // Relativne putanje se računaju od korijena repozitorijuma.
  for (const kl of ['PODACI_DIR', 'PROJEKTI_DIR', 'SADRZAJ_ODOBRENJA']) konfig[kl] = resolve(REPO_DIR, String(konfig[kl]));

  if (!['razvoj', 'produkcija'].includes(konfig.NACIN)) throw new GreskaKonfiguracije(`NACIN mora biti 'razvoj' ili 'produkcija'`);
  if (!Number.isInteger(konfig.PORT) || konfig.PORT < 0 || konfig.PORT > 65535) throw new GreskaKonfiguracije('PORT nije ispravan');
  if (!Number.isInteger(konfig.CIJENA_CENTI) || konfig.CIJENA_CENTI <= 0) throw new GreskaKonfiguracije('CIJENA_CENTI nije ispravna');
  if (!Number.isInteger(konfig.VAUCER_VAZI_MJESECI) || konfig.VAUCER_VAZI_MJESECI <= 0) throw new GreskaKonfiguracije('VAUCER_VAZI_MJESECI nije ispravan');
  if (!/^[a-z]{3}$/.test(konfig.VALUTA)) throw new GreskaKonfiguracije('VALUTA nije ispravna');
  for (const kl of ['BONUS_OD', 'BONUS_DO']) {
    if (Number.isNaN(Date.parse(konfig[kl]))) throw new GreskaKonfiguracije(`${kl} nije ispravan datum (ISO 8601)`);
  }
  try { new URL(konfig.JAVNI_URL); new URL(konfig.STRIPE_API_URL); } catch { throw new GreskaKonfiguracije('JAVNI_URL ili STRIPE_API_URL nije ispravan URL'); }

  // Stripe ključ: samo testni, osim uz izričitu dozvolu vlasnika.
  const kljuc = konfig.STRIPE_SECRET_KEY || '';
  if (kljuc.startsWith('sk_live_') || kljuc.startsWith('rk_live_')) {
    if (konfig.DOZVOLI_STVARNU_NAPLATU !== 'da') {
      throw new GreskaKonfiguracije('Stripe ključ za STVARNU naplatu (sk_live_) je odbijen. Dozvoljen je samo testni ključ (sk_test_) dok vlasnik ne postavi DOZVOLI_STVARNU_NAPLATU=da.');
    }
  } else if (kljuc && !kljuc.startsWith('sk_test_') && !kljuc.startsWith('rk_test_')) {
    throw new GreskaKonfiguracije('STRIPE_SECRET_KEY mora počinjati sa sk_test_');
  }
  if (konfig.NACIN === 'produkcija' && (!kljuc || !konfig.STRIPE_WEBHOOK_SECRET)) {
    throw new GreskaKonfiguracije('U produkciji su obavezni STRIPE_SECRET_KEY i STRIPE_WEBHOOK_SECRET');
  }
  konfig.STVARNA_NAPLATA = kljuc.startsWith('sk_live_') || kljuc.startsWith('rk_live_');
  return konfig;
}
