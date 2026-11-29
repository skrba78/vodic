// Adapter za pretvaranje HTML-a u PDF. Podrazumijevano: Playwright (Chromium).
// Zamjena: napravi objekat { uPdf(html) -> Promise<Buffer>, zatvori() } i proslijedi ga serveru
// (opcije.pdfAdapter). Server ne zavisi od Playwrighta nigdje drugdje.
import { createRequire } from 'node:module';

export function napraviPlaywrightAdapter() {
  let preglednik = null;
  let pokretanje = null;

  async function dajPreglednik() {
    if (preglednik) return preglednik;
    if (!pokretanje) {
      pokretanje = (async () => {
        const require = createRequire(import.meta.url);
        let pw;
        try { pw = require('playwright'); } catch {
          throw new Error('Playwright nije dostupan: PDF vaučer se ne može generisati (vidi README, odjeljak PDF).');
        }
        preglednik = await pw.chromium.launch();
        return preglednik;
      })().catch((e) => { pokretanje = null; throw e; });
    }
    return pokretanje;
  }

  async function uPdf(html) {
    const b = await dajPreglednik();
    const kontekst = await b.newContext({ javaScriptEnabled: false });
    try {
      const stranica = await kontekst.newPage();
      // Bez eksternih resursa: blokiraj sve mrežne zahtjeve osim data: URL-ova.
      await stranica.route('**/*', (r) => (r.request().url().startsWith('data:') ? r.continue() : r.abort()));
      await stranica.setContent(html, { waitUntil: 'load', timeout: 20000 });
      return await stranica.pdf({ format: 'A4', printBackground: true, preferCSSPageSize: true });
    } finally {
      await kontekst.close();
    }
  }

  async function zatvori() {
    const b = preglednik;
    preglednik = null; pokretanje = null;
    if (b) await b.close().catch(() => {});
  }

  return { uPdf, zatvori };
}
