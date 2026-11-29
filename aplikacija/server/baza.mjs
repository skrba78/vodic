// SQLite šema i pomoćne funkcije (node:sqlite, bez npm paketa). SQL samo s parametrima.
import { DatabaseSync } from 'node:sqlite';
import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';

const SEMA = `
PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS korisnici (
  id INTEGER PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  lozinka_hash TEXT NOT NULL,
  kreiran TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS sesije (
  token_hash TEXT PRIMARY KEY,
  korisnik_id INTEGER NOT NULL REFERENCES korisnici(id) ON DELETE CASCADE,
  istice TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS kupovine (
  id INTEGER PRIMARY KEY,
  stripe_session_id TEXT NOT NULL UNIQUE,
  korisnik_id INTEGER NOT NULL REFERENCES korisnici(id),
  tip TEXT NOT NULL CHECK (tip IN ('sebe','poklon')),
  iznos_centi INTEGER NOT NULL,
  valuta TEXT NOT NULL,
  placeno_u TEXT,
  status TEXT NOT NULL,                -- 'otvorena' | 'placeno'
  poklon_ime TEXT,                     -- privremeno do ispunjenja (prelazi u pokloni)
  poklon_poruka TEXT
);
CREATE TABLE IF NOT EXISTS prava (
  korisnik_id INTEGER NOT NULL REFERENCES korisnici(id),
  proizvod TEXT NOT NULL CHECK (proizvod IN ('vodic','bonus_praznici')),
  izvor_kupovina_id INTEGER REFERENCES kupovine(id),
  dodijeljeno TEXT NOT NULL,
  UNIQUE (korisnik_id, proizvod)
);
CREATE TABLE IF NOT EXISTS pokloni (
  id INTEGER PRIMARY KEY,
  kupovina_id INTEGER NOT NULL UNIQUE REFERENCES kupovine(id),
  kod_hash TEXT NOT NULL UNIQUE,
  kod_zadnja4 TEXT NOT NULL,
  ukljucuje_bonus INTEGER NOT NULL DEFAULT 0,
  ime_primaoca TEXT,
  poruka TEXT,
  kreiran TEXT NOT NULL,
  vazi_do TEXT NOT NULL,
  iskoristen_u TEXT,
  iskoristio_korisnik_id INTEGER REFERENCES korisnici(id)
);
CREATE TABLE IF NOT EXISTS pokusaji_aktivacije (
  kljuc TEXT NOT NULL,                 -- 'k:<korisnik_id>' ili 'ip:<adresa>'
  vrijeme TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS pokusaji_aktivacije_idx ON pokusaji_aktivacije(kljuc, vrijeme);
CREATE TABLE IF NOT EXISTS pokusaji_prijave (
  kljuc TEXT NOT NULL,                 -- 'e:<email>' ili 'ip:<adresa>'
  vrijeme TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS pokusaji_prijave_idx ON pokusaji_prijave(kljuc, vrijeme);
`;

export function otvoriBazu(putanja) {
  if (putanja !== ':memory:') mkdirSync(dirname(putanja), { recursive: true });
  const db = new DatabaseSync(putanja);
  db.exec('PRAGMA journal_mode = WAL; PRAGMA busy_timeout = 5000;');
  db.exec(SEMA);
  return db;
}

/** Izvrši fn u transakciji (BEGIN IMMEDIATE). fn mora biti sinhrona. */
export function transakcija(db, fn) {
  db.exec('BEGIN IMMEDIATE');
  try {
    const rez = fn();
    db.exec('COMMIT');
    return rez;
  } catch (e) {
    try { db.exec('ROLLBACK'); } catch { /* već zatvorena */ }
    throw e;
  }
}

/** Briše istekle sesije i stare pokušaje. */
export function pocisti(db, sada) {
  const iso = sada.toISOString();
  const satRanije = new Date(sada.getTime() - 24 * 3600e3).toISOString();
  db.prepare('DELETE FROM sesije WHERE istice <= ?').run(iso);
  db.prepare('DELETE FROM pokusaji_aktivacije WHERE vrijeme < ?').run(satRanije);
  db.prepare('DELETE FROM pokusaji_prijave WHERE vrijeme < ?').run(satRanije);
}
