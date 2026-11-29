// Prava pristupa (entitlements), idempotentno ispunjenje kupovine i bonus pravilo.
import { transakcija } from './baza.mjs';

/** Bonus: placeno_u unutar [BONUS_OD, BONUS_DO] (uključivo). */
export function jeBonusPeriod(placenoU, konfig) {
  const t = new Date(placenoU).getTime();
  return t >= Date.parse(konfig.BONUS_OD) && t <= Date.parse(konfig.BONUS_DO);
}

/**
 * Vrijeme mjerodavno za bonus (u korist kupca): najranije od vremena ispunjenja, Stripe `created`
 * vremena Checkout sesije (kupac je započeo plaćanje) i, za webhook, `event.created`.
 * Vrijednosti dolaze od Stripea (potpisan webhook ili API odgovor), ne od kupca.
 */
export function vrijemeZaBonus(sadaIso, sesijaCreated, eventCreated) {
  let t = new Date(sadaIso).getTime();
  for (const s of [sesijaCreated, eventCreated]) {
    const n = Number(s);
    if (Number.isFinite(n) && n > 0) t = Math.min(t, n * 1000);
  }
  return new Date(t).toISOString();
}

export function napraviPristup(db, konfig, sat, pokloni, log = console) {
  function imaPravo(korisnikId, proizvod) {
    return !!db.prepare('SELECT 1 FROM prava WHERE korisnik_id = ? AND proizvod = ?').get(korisnikId, proizvod);
  }

  /** Prava za prikaz: bonus se prikazuje tek kad je BONUS_OBJAVLJEN=da (dodjela se bilježi uvijek). */
  function pravaZaPrikaz(korisnikId) {
    return {
      vodic: imaPravo(korisnikId, 'vodic'),
      bonus_praznici: konfig.BONUS_OBJAVLJEN === 'da' && imaPravo(korisnikId, 'bonus_praznici'),
    };
  }

  /**
   * Ispunjenje plaćene Checkout sesije. Idempotentno po stripe_session_id:
   * samo prvi poziv mijenja status 'otvorena' → 'placeno' i dodjeljuje pravo / pravi poklon.
   * Vraća { ishod: 'ispunjeno'|'vec-ispunjeno'|'nije-placeno'|'nepoznata'|'neslaganje', kupovinaId? }.
   */
  async function ispuni(sesija, { eventCreated } = {}) {
    if (!sesija || typeof sesija.id !== 'string') return { ishod: 'nepoznata' };
    if (sesija.payment_status !== 'paid') return { ishod: 'nije-placeno' };
    const kupovina = db.prepare('SELECT * FROM kupovine WHERE stripe_session_id = ?').get(sesija.id);
    if (!kupovina) return { ishod: 'nepoznata' };
    if (String(sesija.metadata?.korisnik_id) !== String(kupovina.korisnik_id)
      || (sesija.metadata?.tip && sesija.metadata.tip !== kupovina.tip)
      || Number(sesija.amount_total) !== kupovina.iznos_centi
      || String(sesija.currency).toLowerCase() !== kupovina.valuta) {
      log.error(`[ispunjenje] neslaganje podataka za kupovinu ${kupovina.id}; ispunjenje odbijeno`);
      return { ishod: 'neslaganje', kupovinaId: kupovina.id };
    }

    const placenoU = sat().toISOString();
    const bonus = jeBonusPeriod(vrijemeZaBonus(placenoU, sesija.created, eventCreated), konfig);
    const rez = transakcija(db, () => {
      const upd = db.prepare(`UPDATE kupovine SET status = 'placeno', placeno_u = ?, poklon_ime = NULL, poklon_poruka = NULL
        WHERE id = ? AND status = 'otvorena'`).run(placenoU, kupovina.id);
      if (upd.changes !== 1) return { ishod: 'vec-ispunjeno' };
      if (kupovina.tip === 'sebe') {
        const dodaj = db.prepare('INSERT OR IGNORE INTO prava (korisnik_id, proizvod, izvor_kupovina_id, dodijeljeno) VALUES (?, ?, ?, ?)');
        dodaj.run(kupovina.korisnik_id, 'vodic', kupovina.id, placenoU);
        if (bonus) dodaj.run(kupovina.korisnik_id, 'bonus_praznici', kupovina.id, placenoU);
        return { ishod: 'ispunjeno' };
      }
      const p = pokloni.kreirajPoklonRed({
        kupovinaId: kupovina.id, imePrimaoca: kupovina.poklon_ime, poruka: kupovina.poklon_poruka,
        ukljucujeBonus: bonus, placenoU,
      });
      // Popunjen HTML (s kodom) se upisuje unutar transakcije: ako upis padne, ništa se ne commituje
      // i kod nije izgubljen (Stripe/potvrda će pokušati ponovo).
      pokloni.sacuvajHtmlVaucera(p.poklonId, p.kod);
      return { ishod: 'ispunjeno', poklonId: p.poklonId };
    });
    if (rez.poklonId) {
      try { await pokloni.generisiPdf(rez.poklonId); } catch (e) {
        log.error(`[vaučer] PDF za poklon ${rez.poklonId} nije generisan (${e.message}); biće generisan pri preuzimanju`);
      }
    }
    return { ...rez, kupovinaId: kupovina.id };
  }

  return { imaPravo, pravaZaPrikaz, ispuni };
}
