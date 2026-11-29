// Stripe: Checkout Session preko fetch (form-urlencoded), provjera potpisa webhooka.
import { createHmac, timingSafeEqual } from 'node:crypto';

export const TOLERANCIJA_S = 300;

/** Pretvara ugniježđen objekat u Stripe form-urlencoded parove (a[b][0][c]=v). */
export function uForm(obj, prefiks = '', izlaz = new URLSearchParams()) {
  for (const [k, v] of Object.entries(obj)) {
    if (v === undefined || v === null) continue;
    const kljuc = prefiks ? `${prefiks}[${k}]` : k;
    if (typeof v === 'object') uForm(v, kljuc, izlaz);
    else izlaz.append(kljuc, String(v));
  }
  return izlaz;
}

export class GreskaStripe extends Error {
  constructor(poruka, status) { super(poruka); this.status = status; }
}

export function napraviStripe(konfig) {
  async function zahtjev(metod, putanja, tijelo, idempotencyKey) {
    if (!konfig.STRIPE_SECRET_KEY) throw new GreskaStripe('Stripe ključ nije podešen', 503);
    const zaglavlja = { Authorization: `Bearer ${konfig.STRIPE_SECRET_KEY}` };
    if (tijelo) zaglavlja['Content-Type'] = 'application/x-www-form-urlencoded';
    if (idempotencyKey) zaglavlja['Idempotency-Key'] = idempotencyKey;
    let odg;
    try {
      odg = await fetch(`${konfig.STRIPE_API_URL}${putanja}`, {
        method: metod, headers: zaglavlja, body: tijelo ? tijelo.toString() : undefined,
        signal: AbortSignal.timeout(15000),
      });
    } catch (e) {
      throw new GreskaStripe(`Stripe nije dostupan (${e.name})`, 502);
    }
    const tekst = await odg.text();
    let json;
    try { json = JSON.parse(tekst); } catch { throw new GreskaStripe('Neispravan odgovor Stripea', 502); }
    if (!odg.ok) throw new GreskaStripe(`Stripe greška ${odg.status}: ${json?.error?.message || ''}`.trim(), 502);
    return json;
  }

  async function kreirajSesiju({ korisnikId, tip, kupovinaKljuc }) {
    const tijelo = uForm({
      mode: 'payment',
      line_items: [{
        quantity: 1,
        price_data: {
          currency: konfig.VALUTA,
          unit_amount: konfig.CIJENA_CENTI,
          product_data: {
            name: tip === 'poklon'
              ? 'Dr. Škrbić Vet, interaktivni veterinarski vodič (poklon-vaučer)'
              : 'Dr. Škrbić Vet, interaktivni veterinarski vodič',
          },
        },
      }],
      client_reference_id: String(korisnikId),
      metadata: { korisnik_id: String(korisnikId), tip },
      success_url: `${konfig.JAVNI_URL}/api/kupovina/potvrda?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${konfig.JAVNI_URL}/?kupovina=otkazano`,
    });
    return zahtjev('POST', '/v1/checkout/sessions', tijelo, kupovinaKljuc);
  }

  async function dohvatiSesiju(id) {
    if (typeof id !== 'string' || !/^cs_[A-Za-z0-9_]{1,250}$/.test(id)) throw new GreskaStripe('Neispravan session_id', 400);
    return zahtjev('GET', `/v1/checkout/sessions/${encodeURIComponent(id)}`);
  }

  return { kreirajSesiju, dohvatiSesiju };
}

/**
 * Provjera zaglavlja Stripe-Signature: "t=<unix>,v1=<hex>[,v1=...]".
 * HMAC-SHA256(secret, `${t}.${sirovoTijelo}`), tolerancija 300 s, poređenje timingSafeEqual.
 */
export function provjeriPotpis(sirovoTijelo, zaglavlje, tajna, sadaMs = Date.now()) {
  if (!tajna || typeof zaglavlje !== 'string' || zaglavlje.length > 2000) return false;
  let t = null;
  const potpisi = [];
  for (const dio of zaglavlje.split(',')) {
    const i = dio.indexOf('=');
    if (i < 1) continue;
    const k = dio.slice(0, i).trim(), v = dio.slice(i + 1).trim();
    if (k === 't') t = v;
    else if (k === 'v1') potpisi.push(v);
  }
  if (!t || !/^\d{1,12}$/.test(t) || potpisi.length === 0) return false;
  if (Math.abs(sadaMs / 1000 - Number(t)) > TOLERANCIJA_S) return false;
  const ocekivano = createHmac('sha256', tajna).update(`${t}.`).update(sirovoTijelo).digest();
  return potpisi.some((p) => {
    if (!/^[0-9a-f]{64}$/i.test(p)) return false;
    const b = Buffer.from(p, 'hex');
    return b.length === ocekivano.length && timingSafeEqual(b, ocekivano);
  });
}

/** Pravi zaglavlje potpisa (koristi lažni Stripe u testovima). */
export function potpisi(sirovoTijelo, tajna, tSek = Math.floor(Date.now() / 1000)) {
  const h = createHmac('sha256', tajna).update(`${tSek}.`).update(sirovoTijelo).digest('hex');
  return `t=${tSek},v1=${h}`;
}
