// Lažni Stripe server za testove (bez interneta). Podržava:
//   POST /v1/checkout/sessions      (form-urlencoded, Authorization: Bearer sk_test_...)
//   GET  /v1/checkout/sessions/:id
// i iz testa: zavrsiPlacanje(id) i posaljiWebhook(appUrl, id, opcije) s potpisom.
import { createServer } from 'node:http';
import { randomBytes } from 'node:crypto';
import { potpisi } from '../server/stripe.mjs';

/** "a[b][0][c]=v" → { a: { b: { 0: { c: 'v' } } } } */
function izForme(tekst) {
  const rez = {};
  for (const [k, v] of new URLSearchParams(tekst)) {
    const dijelovi = k.split(/\[|\]\[|\]/).filter((d) => d !== '');
    let cvor = rez;
    dijelovi.forEach((d, i) => {
      if (i === dijelovi.length - 1) cvor[d] = v;
      else cvor = cvor[d] ??= {};
    });
  }
  return rez;
}

export async function pokreniLazniStripe({ webhookTajna, sat = () => new Date() }) {
  const sekunde = () => Math.floor(sat().getTime() / 1000);
  const sesije = new Map();
  const zahtjevi = [];
  let osnova = '';

  const server = createServer((req, res) => {
    const dijelovi = [];
    req.on('data', (d) => dijelovi.push(d));
    req.on('end', () => {
      const tijelo = Buffer.concat(dijelovi).toString('utf8');
      const auth = req.headers.authorization || '';
      zahtjevi.push({ metod: req.method, putanja: req.url, auth, contentType: req.headers['content-type'], tijelo });
      const json = (s, o) => { res.writeHead(s, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(o)); };
      if (!/^Bearer sk_test_\S+$/.test(auth)) return json(401, { error: { message: 'Invalid API Key provided' } });

      if (req.method === 'POST' && req.url === '/v1/checkout/sessions') {
        if (req.headers['content-type'] !== 'application/x-www-form-urlencoded') return json(400, { error: { message: 'bad content type' } });
        const p = izForme(tijelo);
        const stavka = p.line_items?.['0'];
        if (p.mode !== 'payment' || !stavka?.price_data?.unit_amount) return json(400, { error: { message: 'missing params' } });
        const id = `cs_test_${randomBytes(12).toString('hex')}`;
        const sesija = {
          id, object: 'checkout.session', created: sekunde(), mode: p.mode, status: 'open', payment_status: 'unpaid',
          amount_total: Number(stavka.price_data.unit_amount) * Number(stavka.quantity || 1),
          currency: stavka.price_data.currency, metadata: p.metadata || {},
          client_reference_id: p.client_reference_id || null,
          success_url: p.success_url, cancel_url: p.cancel_url,
          url: `${osnova}/placanje/${id}`, _parametri: p,
        };
        sesije.set(id, sesija);
        return json(200, javno(sesija));
      }
      const m = /^\/v1\/checkout\/sessions\/([^/?]+)$/.exec(req.url);
      if (req.method === 'GET' && m) {
        const s = sesije.get(decodeURIComponent(m[1]));
        return s ? json(200, javno(s)) : json(404, { error: { message: 'No such checkout.session' } });
      }
      return json(404, { error: { message: 'Unrecognized request URL' } });
    });
  });

  const javno = (s) => { const { _parametri, ...ostalo } = s; return ostalo; };

  await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
  osnova = `http://127.0.0.1:${server.address().port}`;

  function zavrsiPlacanje(id) {
    const s = sesije.get(id);
    if (!s) throw new Error(`nema sesije ${id}`);
    s.status = 'complete';
    s.payment_status = 'paid';
    return javno(s);
  }

  /**
   * Šalje checkout.session.completed na aplikaciju.
   * opcije.potpis: 'ispravan' | 'lazan' | 'bez' | 'star'; opcije.tajna za drugačiji ključ.
   */
  async function posaljiWebhook(appUrl, id, { potpis = 'ispravan', tip = 'checkout.session.completed' } = {}) {
    const s = sesije.get(id);
    const dogadjaj = { id: `evt_${randomBytes(8).toString('hex')}`, object: 'event', type: tip, created: sekunde(), data: { object: javno(s) } };
    const tijelo = JSON.stringify(dogadjaj);
    const zaglavlja = { 'Content-Type': 'application/json' };
    if (potpis === 'ispravan') zaglavlja['Stripe-Signature'] = potpisi(tijelo, webhookTajna);
    else if (potpis === 'lazan') zaglavlja['Stripe-Signature'] = potpisi(tijelo, 'whsec_pogresna_tajna');
    else if (potpis === 'star') zaglavlja['Stripe-Signature'] = potpisi(tijelo, webhookTajna, Math.floor(Date.now() / 1000) - 301);
    else if (potpis === 'izmijenjen') {
      zaglavlja['Stripe-Signature'] = potpisi(tijelo, webhookTajna);
      return fetch(`${appUrl}/api/stripe/webhook`, { method: 'POST', headers: zaglavlja, body: tijelo.replace('"paid"', '"paid" ') });
    }
    return fetch(`${appUrl}/api/stripe/webhook`, { method: 'POST', headers: zaglavlja, body: tijelo });
  }

  return {
    url: osnova, sesije, zahtjevi, zavrsiPlacanje, posaljiWebhook,
    parametri: (id) => sesije.get(id)?._parametri,
    zatvori: () => new Promise((ok) => { server.closeAllConnections?.(); server.close(() => ok()); }),
  };
}
