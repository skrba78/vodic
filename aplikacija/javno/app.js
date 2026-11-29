/* Dr. Škrbić Vet — zajednička skripta javnih stranica (nacrt).
 * Bez eksternih biblioteka i bez praćenja.
 *
 * ======================================================================
 *  KONFIG — JEDINO MJESTO ZA PODEŠAVANJE (mijenja vlasnik / uz njegovu odluku)
 * ======================================================================
 *  Prekidači služe samo za PRIKAZ. Pravo pristupa uvijek provjerava server
 *  (docs/API.md). Uključiti prekidač = objaviti tvrdnju da je dio dostupan,
 *  zato svaki prekidač ide na "true" tek nakon veterinarskog odobrenja.
 */
var KONFIG = {
  // Besplatni e-book: false = dugme "uskoro — čeka stručnu provjeru".
  EBOOK_DOSTUPAN: false,
  // Putanja do PDF-a e-booka (koristi se samo kad je EBOOK_DOSTUPAN=true). [PLACEHOLDER]
  EBOOK_URL: '/ebook/hitno-ili-moze-da-saceka.pdf',
  // Endpoint za prijavu na mail listu. null = obrazac se ne prikazuje (server ga još nema u docs/API.md).
  LISTA_ENDPOINT: null,

  // Decembarski bonus "Praznici bez opasnosti": false = sekcija i pomen bonusa se uopšte ne ubacuju u stranicu.
  BONUS_PRIKAZAN: false,

  // Poređenje s cijenom pregleda (54 EUR): false dok vlasnik ne potvrdi cijenu.
  POREDJENJE_PREGLED: false,

  // Dijelovi vodiča: false = oznaka "uskoro". "procjena" = Procjena hitnosti prema simptomima.
  DIJELOVI_DOSTUPNI: { psi: false, macke: false, procjena: false, checklist: false, apoteka: false },

  // API rute (docs/API.md). Relativne putanje: stranice i API su na istom serveru.
  API: {
    JA: '/api/nalog/ja',
    REGISTRACIJA: '/api/nalog/registracija',
    PRIJAVA: '/api/nalog/prijava',
    ODJAVA: '/api/nalog/odjava',
    KUPOVINA: '/api/kupovina',
    AKTIVIRAJ: '/api/poklon/aktiviraj'
  },
  // Stranica naloga i zaštićeni vodič.
  NALOG_STRANICA: 'nalog.html',
  VODIC_URL: '/vodic/',
  PORUKA_MAX: 300
};
/* ====================================================================== */

(function () {
  'use strict';

  var TIPOVI = ['sebe', 'poklon'];
  var PORUKA_OTKAZANO = 'Plaćanje je otkazano. Ništa nije naplaćeno. Možeš pokušati ponovo kad želiš.';

  /** Uklanja parametar iz adrese (History API) da se poruka ne ponavlja pri osvježavanju. */
  function ukloniParametar(ime) {
    try {
      var u = new URL(window.location.href);
      u.searchParams.delete(ime);
      window.history.replaceState(null, '', u.pathname + u.search + u.hash);
    } catch (e) { /* bez History API-ja poruka samo ostaje */ }
  }

  // ---------- Pomoćne funkcije ----------

  /**
   * Poziv API-ja. Uvijek vraća objekat {ok, status, data} — nikad ne baca izuzetak.
   * status 0 = mreža/server nedostupan.
   */
  function api(metod, putanja, tijelo) {
    var opcije = {
      method: metod,
      credentials: 'same-origin',
      headers: { 'Accept': 'application/json' }
    };
    if (tijelo !== undefined) {
      opcije.headers['Content-Type'] = 'application/json';
      opcije.body = JSON.stringify(tijelo);
    } else if (metod !== 'GET') {
      // CSRF zaštita servera traži Content-Type: application/json na svim POST rutama.
      opcije.headers['Content-Type'] = 'application/json';
      opcije.body = '{}';
    }
    return fetch(putanja, opcije).then(function (odg) {
      return odg.text().then(function (tekst) {
        var data = null;
        if (tekst) { try { data = JSON.parse(tekst); } catch (e) { data = null; } }
        return { ok: odg.ok, status: odg.status, data: data };
      });
    }).catch(function () {
      return { ok: false, status: 0, data: null };
    });
  }

  /** Poruka greške: prvo poruka servera (ako postoji), inače naša poruka po statusu. */
  function porukaGreske(res, posebne) {
    posebne = posebne || {};
    if (res.status === 0) return 'Server nije dostupan. Provjeri internet vezu i pokušaj ponovo.';
    var d = res.data;
    var odServera = d && (typeof d.greska === 'string' ? d.greska
      : typeof d.poruka === 'string' ? d.poruka
      : typeof d.error === 'string' ? d.error : null);
    if (odServera) return odServera;
    if (posebne[res.status]) return posebne[res.status];
    if (res.status === 429) return 'Previše pokušaja. Sačekaj malo pa pokušaj ponovo.';
    if (res.status === 401) return 'Nisi prijavljen/a. Prijavi se pa pokušaj ponovo.';
    if (res.status === 403) return 'Zahtjev je odbijen. Osvježi stranicu i pokušaj ponovo.';
    if (res.status >= 500) return 'Greška na serveru. Pokušaj ponovo za nekoliko minuta.';
    return 'Zahtjev nije uspio (kod ' + res.status + '). Pokušaj ponovo.';
  }

  /** Prikaz poruke u aria-live elementu. vrsta: 'greska' | 'uspjeh' | 'info' */
  function poruka(el, tekst, vrsta) {
    if (!el) return;
    el.classList.remove('greska', 'uspjeh', 'info');
    el.textContent = '';
    if (!tekst) return;
    el.classList.add(vrsta || 'info');
    // Kratko odlaganje da čitači ekrana pouzdano objave istu poruku dvaput zaredom.
    window.setTimeout(function () { el.textContent = tekst; }, 30);
  }

  function zauzeto(dugme, da) {
    if (!dugme) return;
    dugme.disabled = !!da;
    if (da) dugme.setAttribute('aria-busy', 'true'); else dugme.removeAttribute('aria-busy');
  }

  /** Dozvoljeno preusmjerenje samo na http(s) adresu (Stripe Checkout ili isti server). */
  function sigurnaAdresa(url) {
    if (typeof url !== 'string' || !url) return null;
    try {
      var u = new URL(url, window.location.href);
      if (u.protocol === 'https:' || u.protocol === 'http:') return u.href;
    } catch (e) { /* neispravna adresa */ }
    return null;
  }

  function parametar(ime) {
    try { return new URLSearchParams(window.location.search).get(ime); } catch (e) { return null; }
  }

  function datum(v) {
    if (v === null || v === undefined || v === '') return '—';
    var d = new Date(typeof v === 'number' ? v : String(v));
    if (isNaN(d.getTime())) return String(v);
    try {
      var dijelovi = {};
      new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Sarajevo', day: 'numeric', month: 'numeric', year: 'numeric' })
        .formatToParts(d).forEach(function (x) { dijelovi[x.type] = x.value; });
      return dijelovi.day + '. ' + dijelovi.month + '. ' + dijelovi.year + '.';
    } catch (e) { return d.toISOString().slice(0, 10); }
  }

  function el(oznaka, svojstva, tekst) {
    var e = document.createElement(oznaka);
    if (svojstva) Object.keys(svojstva).forEach(function (k) { e.setAttribute(k, svojstva[k]); });
    if (tekst !== undefined) e.textContent = tekst;
    return e;
  }

  /** Kreira Stripe Checkout sesiju na serveru i preusmjerava na vraćeni url. */
  function zapocniKupovinu(tijelo, dugme, porukaEl) {
    zauzeto(dugme, true);
    poruka(porukaEl, 'Pripremam plaćanje…', 'info');
    return api('POST', KONFIG.API.KUPOVINA, tijelo).then(function (res) {
      if (res.status === 401) {
        window.location.href = KONFIG.NALOG_STRANICA + '?next=kupovina&tip=' + encodeURIComponent(tijelo.tip);
        return;
      }
      var url = res.ok && res.data ? sigurnaAdresa(res.data.url) : null;
      if (!url) {
        zauzeto(dugme, false);
        poruka(porukaEl, res.ok ? 'Server nije vratio adresu za plaćanje. Pokušaj ponovo.' : porukaGreske(res), 'greska');
        return;
      }
      poruka(porukaEl, 'Preusmjeravam na stranicu za plaćanje…', 'info');
      window.location.assign(url);
    });
  }

  // ---------- Landing ----------

  function landing() {
    // Dijelovi vodiča
    var dijelovi = KONFIG.DIJELOVI_DOSTUPNI || {};
    var imaUskoro = false;
    document.querySelectorAll('[data-dio]').forEach(function (li) {
      if (dijelovi[li.getAttribute('data-dio')] === true) {
        var u = li.querySelector('[data-uskoro]');
        if (u) u.remove();
      } else {
        imaUskoro = true;
      }
    });
    var napomena = document.getElementById('napomena-uskoro');
    if (napomena && !imaUskoro) napomena.remove();

    // E-book
    if (KONFIG.EBOOK_DOSTUPAN === true) {
      var mjesto = document.getElementById('ebook-akcija');
      var tpl = document.getElementById('tpl-ebook-dostupan');
      if (mjesto && tpl) {
        mjesto.textContent = '';
        mjesto.appendChild(tpl.content.cloneNode(true));
        var link = mjesto.querySelector('[data-ebook-link]');
        if (link) link.setAttribute('href', KONFIG.EBOOK_URL);
        if (KONFIG.LISTA_ENDPOINT) {
          var tplL = document.getElementById('tpl-lista');
          if (tplL) { mjesto.appendChild(tplL.content.cloneNode(true)); obrazacListe(); }
        }
      }
    }

    // Bonus i poređenje: ubacuju se iz <template> samo kad je prekidač uključen.
    umetni(KONFIG.BONUS_PRIKAZAN === true, 'tpl-bonus', 'mjesto-bonus');
    umetni(KONFIG.POREDJENJE_PREGLED === true, 'tpl-poredjenje', 'mjesto-poredjenje');

    // Kupovina
    var porukaKup = document.getElementById('poruka-kupovina');
    var obrazac = document.getElementById('obrazac-poklon');
    document.querySelectorAll('[data-kupi]').forEach(function (dugme) {
      dugme.addEventListener('click', function () {
        var tip = dugme.getAttribute('data-kupi');
        if (TIPOVI.indexOf(tip) < 0) return;
        zauzeto(dugme, true);
        poruka(porukaKup, '', null);
        api('GET', KONFIG.API.JA).then(function (res) {
          if (res.status === 401) {
            window.location.href = KONFIG.NALOG_STRANICA + '?next=kupovina&tip=' + encodeURIComponent(tip);
            return;
          }
          if (!res.ok) {
            zauzeto(dugme, false);
            poruka(porukaKup, porukaGreske(res), 'greska');
            return;
          }
          if (tip === 'sebe') {
            zapocniKupovinu({ tip: 'sebe' }, dugme, porukaKup);
          } else {
            zauzeto(dugme, false);
            otvoriPoklon();
          }
        });
      });
    });

    function otvoriPoklon() {
      if (!obrazac) return;
      obrazac.hidden = false;
      document.querySelectorAll('[data-kupi="poklon"]').forEach(function (d) { d.setAttribute('aria-expanded', 'true'); });
      var ime = document.getElementById('ime-primaoca');
      obrazac.scrollIntoView({ block: 'start' });
      if (ime) ime.focus({ preventScroll: true });
    }

    if (obrazac) {
      var tekst = document.getElementById('poruka-poklon');
      var brojac = document.getElementById('poruka-brojac');
      var osvjezi = function () {
        var ostalo = KONFIG.PORUKA_MAX - tekst.value.length;
        brojac.textContent = 'Najviše ' + KONFIG.PORUKA_MAX + ' znakova. Preostalo: ' + Math.max(0, ostalo) + '.';
      };
      tekst.addEventListener('input', osvjezi);
      osvjezi();

      obrazac.addEventListener('submit', function (ev) {
        ev.preventDefault();
        var porukaEl = document.getElementById('poruka-poklon-obrazac');
        var ime = document.getElementById('ime-primaoca').value.trim();
        var por = tekst.value.trim();
        if (por.length > KONFIG.PORUKA_MAX) {
          poruka(porukaEl, 'Poruka može imati najviše ' + KONFIG.PORUKA_MAX + ' znakova.', 'greska');
          tekst.focus();
          return;
        }
        var tijelo = { tip: 'poklon' };
        if (ime) tijelo.ime_primaoca = ime;
        if (por) tijelo.poruka = por;
        zapocniKupovinu(tijelo, obrazac.querySelector('button[type="submit"]'), porukaEl);
      });
    }

    // Stripe cancel_url servera vodi na /?kupovina=otkazano (aplikacija/server/stripe.mjs).
    if (parametar('kupovina') === 'otkazano') {
      poruka(porukaKup, PORUKA_OTKAZANO, 'info');
      ukloniParametar('kupovina');
    }

    // Povratak s naloga nakon prijave: ?nastavi=poklon otvara obrazac (ako je korisnik prijavljen).
    if (parametar('nastavi') === 'poklon') {
      api('GET', KONFIG.API.JA).then(function (res) { if (res.ok) otvoriPoklon(); });
    }

    // Štampa: otvori sve odgovore FAQ-a.
    window.addEventListener('beforeprint', function () {
      document.querySelectorAll('details').forEach(function (d) { d.open = true; });
    });
  }

  function umetni(ukljuceno, tplId, mjestoId) {
    if (!ukljuceno) return;
    var tpl = document.getElementById(tplId);
    var mjesto = document.getElementById(mjestoId);
    if (tpl && mjesto) mjesto.appendChild(tpl.content.cloneNode(true));
  }

  function obrazacListe() {
    var f = document.getElementById('obrazac-lista');
    if (!f) return;
    f.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var p = f.querySelector('[data-poruka]');
      var email = f.email.value.trim();
      if (!email || !f.email.checkValidity()) { poruka(p, 'Upiši ispravnu e-mail adresu.', 'greska'); f.email.focus(); return; }
      if (!f.saglasnost.checked) { poruka(p, 'Za prijavu označi saglasnost.', 'greska'); f.saglasnost.focus(); return; }
      var dugme = f.querySelector('button[type="submit"]');
      zauzeto(dugme, true);
      api('POST', KONFIG.LISTA_ENDPOINT, { email: email, saglasnost: true }).then(function (res) {
        zauzeto(dugme, false);
        if (res.ok) poruka(p, 'Prijava je zaprimljena.', 'uspjeh');
        else poruka(p, porukaGreske(res), 'greska');
      });
    });
  }

  // ---------- Nalog ----------

  function nalog() {
    var stranicaAktivacije = document.body.getAttribute('data-stranica') === 'aktivacija';
    var glavna = document.getElementById('poruka-glavna');
    var odjavljen = document.getElementById('odjavljen');
    var prijavljen = document.getElementById('prijavljen');
    var ucitavanje = document.getElementById('ucitavanje');
    var next = parametar('next');
    var tip = parametar('tip');
    if (TIPOVI.indexOf(tip) < 0) tip = null;
    var kupovinaNastavak = next === 'kupovina' && tip;

    // Poruke povratka sa Stripea. Parametar se uklanja iz adrese da se ne ponavlja pri osvježavanju.
    var kup = parametar('kupovina');
    if (kup === 'ok') {
      poruka(glavna, 'Hvala! Vratio/la si se sa stranice za plaćanje. Stanje tvog naloga ispod je učitano sa servera: ako kupovina tamo još nije vidljiva, osvježi stranicu za minutu.', 'uspjeh');
    } else if (kup === 'otkazano') {
      poruka(glavna, PORUKA_OTKAZANO, 'info');
    } else if (kup === 'ceka') {
      poruka(glavna, 'Uplata još nije potvrđena. Ako si platio/la, osvježi stranicu za minutu. Ako se stanje ne promijeni, javi se podršci.', 'info');
    } else if (kup === 'greska') {
      poruka(glavna, 'Nismo mogli provjeriti uplatu. Ako si platio/la, osvježi stranicu za minutu. Ako se stanje ne promijeni, javi se podršci.', 'greska');
    }
    if (kup) ukloniParametar('kupovina');

    // Tabovi prijava/registracija preko hash-a: dugme "nazad" vraća prethodni tab, ne izbacuje sa stranice.
    function prikaziTab() {
      var h = (window.location.hash || '').replace('#', '');
      var aktivan = h === 'registracija' ? 'registracija' : 'prijava';
      document.querySelectorAll('[data-panel]').forEach(function (p) {
        p.hidden = p.getAttribute('data-panel') !== aktivan;
      });
      document.querySelectorAll('[data-tab]').forEach(function (a) {
        if (a.getAttribute('data-tab') === aktivan) a.setAttribute('aria-current', 'page');
        else a.removeAttribute('aria-current');
      });
      return aktivan;
    }
    window.addEventListener('hashchange', function () {
      if (!odjavljen.hidden) {
        var a = prikaziTab();
        var polje = document.querySelector('[data-panel="' + a + '"] input');
        if (polje) polje.focus();
      } else if (window.location.hash === '#aktiviraj') {
        document.getElementById('a-kod').focus();
      }
    });
    prikaziTab();

    function porukaStanja() {
      var e = document.getElementById('poruka-stanje');
      if (!e) {
        e = el('div', { id: 'poruka-stanje', 'class': 'poruka', 'aria-live': 'polite' });
        glavna.parentNode.insertBefore(e, glavna.nextSibling);
      }
      return e;
    }

    function ucitaj() {
      return api('GET', KONFIG.API.JA).then(function (res) {
        ucitavanje.hidden = true;
        if (res.ok && res.data) {
          var ps = document.getElementById('poruka-stanje');
          if (ps) poruka(ps, '', null);
          prikaziPrijavljen(res.data);
          return true;
        }
        prijavljen.hidden = true;
        odjavljen.hidden = false;
        var nk = document.getElementById('napomena-kupovina');
        if (nk) nk.hidden = !kupovinaNastavak;
        // Greška provjere prijave ide u zaseban element, da ne obriše poruku povratka sa Stripea u #poruka-glavna.
        if (res.status !== 401) poruka(porukaStanja(), 'Ne mogu provjeriti prijavu. ' + porukaGreske(res), 'greska');
        return false;
      });
    }

    function prikaziPrijavljen(ja) {
      odjavljen.hidden = true;
      prijavljen.hidden = false;
      document.getElementById('moj-email').textContent = ja.email || '';

      var prava = ja.prava || {};
      var lista = document.getElementById('lista-prava');
      lista.textContent = '';
      var li = el('li');
      li.appendChild(document.createTextNode('Interaktivni veterinarski vodič: '));
      li.appendChild(prava.vodic ? el('span', { 'class': 'da' }, 'imaš pristup') : el('span', { 'class': 'ne' }, 'nemaš pristup'));
      lista.appendChild(li);
      // Bonus se prikazuje tek kad ga vlasnik objavi (pravo se na serveru bilježi uvijek).
      if (KONFIG.BONUS_PRIKAZAN === true && prava.bonus_praznici) {
        var lb = el('li');
        lb.appendChild(document.createTextNode('Decembarski bonus „Praznici bez opasnosti“: '));
        lb.appendChild(el('span', { 'class': 'da' }, 'imaš pristup'));
        lista.appendChild(lb);
      }
      var otvori = document.getElementById('otvori-vodic');
      otvori.hidden = !prava.vodic;
      otvori.querySelector('a').setAttribute('href', KONFIG.VODIC_URL);

      if (document.getElementById('pokloni')) prikaziPoklone(Array.isArray(ja.pokloni) ? ja.pokloni : []);

      // Nastavak kupovine nakon prijave
      var box = document.getElementById('nastavak-kupovine');
      if (!box) {
        /* stranica aktiviraj.html nema nastavak kupovine */
      } else if (kupovinaNastavak) {
        box.hidden = false;
        var akcija = document.getElementById('nastavak-akcija');
        akcija.textContent = '';
        if (tip === 'sebe') {
          document.getElementById('nastavak-opis').textContent = 'Izabrao/la si: Kupujem za sebe — 49 EUR.';
          var d = el('button', { 'class': 'dugme', type: 'button' }, 'Nastavi na plaćanje — 49 EUR');
          d.addEventListener('click', function () { zapocniKupovinu({ tip: 'sebe' }, d, box.querySelector('[data-poruka]')); });
          akcija.appendChild(d);
        } else {
          document.getElementById('nastavak-opis').textContent = 'Izabrao/la si: Kupujem kao poklon — 49 EUR. Sljedeći korak su podaci za vaučer.';
          akcija.appendChild(el('a', { 'class': 'dugme', href: 'index.html?nastavi=poklon#kupovina' }, 'Nastavi: podaci za poklon'));
        }
      } else {
        box.hidden = true;
      }

      if (window.location.hash === '#aktiviraj' || stranicaAktivacije) document.getElementById('a-kod').focus();
    }

    var STATUSI = {
      aktivan: 'nije iskorišten', vazeci: 'nije iskorišten', neiskoristen: 'nije iskorišten', nov: 'nije iskorišten',
      iskoristen: 'iskorišten', aktiviran: 'iskorišten', istekao: 'istekao'
    };

    function prikaziPoklone(pokloni) {
      var mjesto = document.getElementById('pokloni');
      mjesto.textContent = '';
      if (!pokloni.length) {
        mjesto.appendChild(el('p', null, 'Nemaš kupljenih poklona.'));
        return;
      }
      var omot = el('div', { 'class': 'tabela-omot' });
      var t = el('table');
      var cap = el('caption', { 'class': 'skriveno-vizuelno' }, 'Kupljeni poklon-vaučeri');
      t.appendChild(cap);
      var th = el('thead'); var r = el('tr');
      ['Kod', 'Status', 'Važi do', 'Vaučer'].forEach(function (n) { r.appendChild(el('th', { scope: 'col' }, n)); });
      th.appendChild(r); t.appendChild(th);
      var tb = el('tbody');
      pokloni.forEach(function (p) {
        var red = el('tr');
        red.appendChild(el('td', { 'class': 'kod' }, '…' + String(p.zadnja4 || '????')));
        var s = String(p.status || '');
        red.appendChild(el('td', null, STATUSI[s] || s || '—'));
        red.appendChild(el('td', null, datum(p.vazi_do)));
        var td = el('td');
        var pdf = (typeof p.pdf === 'string' && p.pdf.charAt(0) === '/' && p.pdf.charAt(1) !== '/')
          ? p.pdf : '/api/poklon/' + encodeURIComponent(String(p.id)) + '/vaucer.pdf';
        td.appendChild(el('a', { href: pdf, download: '' }, 'PDF vaučer (…' + String(p.zadnja4 || '') + ')'));
        red.appendChild(td);
        tb.appendChild(red);
      });
      t.appendChild(tb); omot.appendChild(t); mjesto.appendChild(omot);
    }

    // Prijava i registracija
    function obrazacNaloga(id, ruta, posebne) {
      var f = document.getElementById(id);
      f.addEventListener('submit', function (ev) {
        ev.preventDefault();
        var p = f.querySelector('[data-poruka]');
        var email = f.email.value.trim();
        var lozinka = f.lozinka.value;
        if (!email || !f.email.checkValidity()) { poruka(p, 'Upiši ispravnu e-mail adresu.', 'greska'); f.email.focus(); return; }
        if (id === 'obrazac-registracija') {
          if (lozinka.length < 10) { poruka(p, 'Lozinka mora imati najmanje 10 znakova.', 'greska'); f.lozinka.focus(); return; }
          if (!f.saglasnost.checked) { poruka(p, 'Označi da si pročitao/la politiku privatnosti i uslove.', 'greska'); f.saglasnost.focus(); return; }
        } else if (!lozinka) { poruka(p, 'Upiši lozinku.', 'greska'); f.lozinka.focus(); return; }
        var dugme = f.querySelector('button[type="submit"]');
        zauzeto(dugme, true);
        poruka(p, 'Šaljem…', 'info');
        api('POST', ruta, { email: email, lozinka: lozinka }).then(function (res) {
          if (!res.ok) {
            zauzeto(dugme, false);
            poruka(p, porukaGreske(res, posebne), 'greska');
            return;
          }
          // Uspjeh potvrđujemo tek kad server vrati podatke naloga.
          return ucitaj().then(function (ok) {
            zauzeto(dugme, false);
            f.lozinka.value = '';
            if (ok) {
              poruka(p, '', null);
              poruka(glavna, id === 'obrazac-registracija' ? 'Nalog je napravljen i prijavljen/a si.' : 'Prijavljen/a si.', 'uspjeh');
              document.getElementById(stranicaAktivacije ? 'a-kod' : 'naslov').focus();
            } else {
              poruka(p, 'Server je prihvatio zahtjev, ali prijava nije potvrđena. Provjeri da preglednik dozvoljava kolačiće i pokušaj ponovo.', 'greska');
            }
          });
        });
      });
    }
    obrazacNaloga('obrazac-prijava', KONFIG.API.PRIJAVA, { 400: 'Pogrešan e-mail ili lozinka.', 401: 'Pogrešan e-mail ili lozinka.' });
    obrazacNaloga('obrazac-registracija', KONFIG.API.REGISTRACIJA, { 409: 'Nalog s ovom e-mail adresom već postoji. Prijavi se.' });

    // Odjava
    document.getElementById('dugme-odjava').addEventListener('click', function () {
      var d = this;
      zauzeto(d, true);
      api('POST', KONFIG.API.ODJAVA).then(function (res) {
        zauzeto(d, false);
        if (res.ok || res.status === 401) {
          prijavljen.hidden = true;
          odjavljen.hidden = false;
          prikaziTab();
          poruka(glavna, 'Odjavljen/a si.', 'info');
        } else {
          poruka(glavna, 'Odjava nije uspjela. ' + porukaGreske(res), 'greska');
        }
      });
    });

    // Aktivacija poklon-koda
    var fa = document.getElementById('obrazac-aktiviraj');
    fa.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var p = fa.querySelector('[data-poruka]');
      var kod = fa.kod.value.trim().toUpperCase();
      if (!kod) { poruka(p, 'Upiši kod s vaučera.', 'greska'); fa.kod.focus(); return; }
      var dugme = fa.querySelector('button[type="submit"]');
      zauzeto(dugme, true);
      poruka(p, 'Provjeravam kod…', 'info');
      api('POST', KONFIG.API.AKTIVIRAJ, { kod: kod }).then(function (res) {
        if (!res.ok) {
          zauzeto(dugme, false);
          // Rezervne poruke prate server (aplikacija/server/pokloni.mjs); poruka servera ima prednost.
          poruka(p, porukaGreske(res, {
            400: 'Kod nije ispravan, istekao je ili je već iskorišten. Provjeri da je upisan tačno.',
            409: 'Tvoj nalog već ima pristup koji ovaj kod donosi. Kod nije iskorišten, možeš ga pokloniti dalje.',
            429: 'Previše neuspjelih pokušaja. Pokušaj ponovo za sat vremena.'
          }), res.status === 409 ? 'info' : 'greska');
          if (res.status === 401) { poruka(glavna, 'Sesija je istekla. Prijavi se ponovo pa upiši kod.', 'info'); ucitaj(); }
          return;
        }
        return ucitaj().then(function () {
          zauzeto(dugme, false);
          fa.kod.value = '';
          poruka(p, 'Kod je aktiviran. Vodič je dodan u tvoj nalog.', 'uspjeh');
        });
      });
    });

    ucitaj();
  }

  // ---------- Pokretanje ----------
  var stranica = document.body && document.body.getAttribute('data-stranica');
  if (stranica === 'landing') landing();
  else if (stranica === 'nalog' || stranica === 'aktivacija') nalog();
})();
