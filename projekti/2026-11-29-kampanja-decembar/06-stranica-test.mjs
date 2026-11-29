import { createRequire } from 'module'; const require=createRequire('/opt/node22/lib/node_modules/');
const { chromium } = require('playwright');
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const ROOT='/home/user/vodic/aplikacija/javno';
const SNIM='/home/user/vodic/projekti/2026-11-29-kampanja-decembar/06-stranica-snimci';
fs.mkdirSync(SNIM,{recursive:true});
const MIME={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.png':'image/png'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(new URL(q.url,'http://x').pathname);if(u==='/')u='/index.html';
 const f=path.join(ROOT,u); if(!f.startsWith(ROOT)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end('nema');}
 r.writeHead(200,{'Content-Type':MIME[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r);});
await new Promise(s=>srv.listen(0,'127.0.0.1',s)); const B='http://127.0.0.1:'+srv.address().port;
const b=await chromium.launch();
let fails=0; const R=[]; const ok=(c,m)=>{R.push((c?'PASS ':'FAIL ')+m); if(!c)fails++;};

async function nova(vp, mocks={}, appOverride){
  const ctx=await b.newContext({viewport:vp}); const p=await ctx.newPage(); p.errs=[]; p.reqs=[];
  p.on('console',m=>{if(m.type()==='error'||m.type()==='warning')p.errs.push(m.type()+': '+m.text())});
  p.on('pageerror',e=>p.errs.push('pageerror: '+e.message));
  await p.route('**/api/**',async rt=>{const u=new URL(rt.request().url()).pathname; p.reqs.push({u,m:rt.request().method(),h:rt.request().headers(),b:rt.request().postData()});
    const h=mocks[rt.request().method()+' '+u]; if(!h) return rt.fulfill({status:404,contentType:'application/json',body:'{"greska":"nema rute u testu"}'});
    const [s,body]=typeof h==='function'?h(rt.request()):h; return rt.fulfill({status:s,contentType:'application/json',body:JSON.stringify(body)});});
  if(appOverride) await p.route('**/app.js',async rt=>{let t=fs.readFileSync(ROOT+'/app.js','utf8');t=appOverride(t);rt.fulfill({status:200,contentType:'text/javascript',body:t});});
  return p;
}
const ja401={'GET /api/nalog/ja':[401,{greska:'Nisi prijavljen/a.'}]};
const JA={email:'test@primjer.example',prava:{vodic:true,bonus_praznici:true},pokloni:[{id:7,zadnja4:'K7QZ',status:'aktivan',vazi_do:'2028-12-15T00:00:00Z',pdf:'/api/poklon/7/vaucer.pdf'},{id:8,zadnja4:'M3TR',status:'iskoristen',vazi_do:'2028-12-16T00:00:00Z',pdf:'/api/poklon/8/vaucer.pdf'}]};
const ja200={'GET /api/nalog/ja':[200,JA]};

// 1. Širine, konzola, snimci
for(const stranica of ['index.html','nalog.html','privatnost.html','uslovi.html','impresum.html','aktiviraj.html']){
  for(const w of [320,375,768,1280]){
    const p=await nova({width:w,height:w<700?667:900}, ja401);
    await p.goto(B+'/'+stranica); await p.waitForLoadState('networkidle');
    const [sw,cw]=await p.evaluate(()=>[document.documentElement.scrollWidth,document.documentElement.clientWidth]);
    ok(sw<=cw, `${stranica} @${w}: bez horizontalnog skrola (${sw}<=${cw})`);
    const errs=p.errs.filter(e=>!/401/.test(e));
    ok(errs.length===0, `${stranica} @${w}: konzola bez grešaka ${errs.length?JSON.stringify(errs):''} ${p.errs.length-errs.length? '(očekivana 401 mrežna poruka: '+(p.errs.length-errs.length)+')':''}`);
    if(['index.html','nalog.html'].includes(stranica)) await p.screenshot({path:`${SNIM}/${stranica.replace('.html','')}-${w}.png`,fullPage:true});
    await p.context().close();
  }
}
// 2. CTA iznad pregiba + meta + bonus nije u DOM-u
{
  const p=await nova({width:375,height:667});
  await p.goto(B+'/'); await p.waitForLoadState('networkidle');
  const bb=await p.locator('.hero a.dugme').first().boundingBox();
  const bb2=await p.locator('.hero a.dugme').nth(1).boundingBox();
  ok(bb && bb.y+bb.height<=667, `CTA "Preuzmi besplatni e-book" iznad pregiba 375x667 (dno ${Math.round(bb.y+bb.height)}px)`);
  ok(bb2 && bb2.y+bb2.height<=667, `CTA "Pogledaj vodič (49 EUR)" iznad pregiba 375x667 (dno ${Math.round(bb2.y+bb2.height)}px)`);
  await p.screenshot({path:`${SNIM}/index-375x667-pregib.png`});
  const m=await p.evaluate(()=>({
    title:document.title, desc:document.querySelector('meta[name=description]')?.content, robots:document.querySelector('meta[name=robots]')?.content,
    can:document.querySelector('link[rel=canonical]')?.href, og:['og:title','og:description','og:url','og:image','og:type'].every(k=>document.querySelector(`meta[property="${k}"]`)),
    icon:!!document.querySelector('link[rel=icon]'), lang:document.documentElement.lang, h1:document.querySelectorAll('h1').length,
    ld:[...document.querySelectorAll('script[type="application/ld+json"]')].map(s=>JSON.parse(s.textContent)['@type']),
    offer:JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent).offers,
    ext:[...document.querySelectorAll('[src],[href]')].map(e=>e.getAttribute('src')||e.getAttribute('href')).filter(u=>/^(https?:)?\/\//.test(u)&&!/primjer\.example/.test(u)),
    traka:document.querySelector('.traka-nacrt')?.innerText,
    vis:document.body.innerText, txt:document.body.textContent, ids:!!document.getElementById('bonus'),
    uskoro:document.querySelectorAll('[data-dio] [data-uskoro]').length,
    ebook:document.querySelector('#ebook-akcija button')?.innerText, ebookDis:document.querySelector('#ebook-akcija button')?.disabled,
    poredj:!!document.getElementById('poredjenje')
  }));
  ok(m.title&&m.desc&&m.can&&m.og&&m.icon&&m.lang==='bs'&&m.h1===1,'index: title, description, canonical, OG, favicon, lang, jedan h1');
  ok(/noindex/.test(m.robots),'index: meta robots noindex');
  ok(m.ld.includes('Product')&&m.ld.includes('FAQPage')&&m.offer.price==='49.00'&&m.offer.priceCurrency==='EUR','index: schema.org Product + Offer 49 EUR + FAQPage');
  ok(m.ext.length===0,'index: bez eksternih resursa '+JSON.stringify(m.ext));
  ok(/NACRT — NIJE ZA OBJAVU · TESTNI NAČIN PLAĆANJA/.test(m.traka),'index: traka nacrta vidljiva');
  const bonusRx=/Praznici bez opasnosti|bonus|8–12 strana|kliničkih scenarija|checklistu/i;
  ok(!bonusRx.test(m.vis)&&!bonusRx.test(m.txt)&&!m.ids,'BONUS_PRIKAZAN=false: bonus tekst nije u prikazanom DOM-u (innerText i textContent body-ja, nema #bonus)');
  ok(!/54 EUR/.test(m.txt)&&!m.poredj,'POREDJENJE_PREGLED=false: poređenje (54 EUR) nije u DOM-u');
  ok(m.uskoro===5,'DIJELOVI_DOSTUPNI: svih 5 dijelova ima oznaku "uskoro"');
  ok(m.ebookDis&&/uskoro — čeka stručnu provjeru/.test(m.ebook),'EBOOK_DOSTUPAN=false: dugme "uskoro — čeka stručnu provjeru", onemogućeno');
  ok(!bonusRx.test(m.desc),'meta description ne pominje bonus');
  // tastatura
  await p.keyboard.press('Tab'); const f1=await p.evaluate(()=>document.activeElement.className+'|'+getComputedStyle(document.activeElement).outlineStyle);
  ok(/preskoci\|solid/.test(f1),'tastatura: prvi Tab = "Preskoči na sadržaj", fokus vidljiv ('+f1+')');
  await p.context().close();
}
// 3. Prekidači uključeni (provjera da rade) — samo test, ne mijenja datoteku
{
  const p=await nova({width:375,height:667},{}, t=>t.replace('BONUS_PRIKAZAN: false','BONUS_PRIKAZAN: true').replace('POREDJENJE_PREGLED: false','POREDJENJE_PREGLED: true').replace('EBOOK_DOSTUPAN: false','EBOOK_DOSTUPAN: true').replace('psi: false','psi: true'));
  await p.goto(B+'/'); await p.waitForLoadState('networkidle');
  const r=await p.evaluate(()=>({b:!!document.getElementById('bonus'),po:!!document.getElementById('poredjenje'),e:document.querySelector('[data-ebook-link]')?.getAttribute('href'),u:document.querySelectorAll('[data-dio] [data-uskoro]').length,h1:document.querySelectorAll('h1').length}));
  ok(r.b&&r.po&&r.e&&r.u===4&&r.h1===1,'prekidači true (simulacija): bonus i poređenje se ubacuju, e-book link, 4 "uskoro"');
  await p.context().close();
}
// 4. Kupovina — neprijavljen
for(const tip of ['sebe','poklon']){
  const p=await nova({width:375,height:667}, ja401);
  await p.goto(B+'/'); await p.click(`#kupovina [data-kupi="${tip}"]`); await p.waitForURL(/nalog\.html/);
  ok(p.url().endsWith(`nalog.html?next=kupovina&tip=${tip}`),`neprijavljen + "${tip}" → ${new URL(p.url()).pathname+new URL(p.url()).search}`);
  await p.waitForSelector('#odjavljen:not([hidden])');
  ok(await p.isVisible('#napomena-kupovina'),'nalog: napomena "Za kupovinu se prvo prijavi"');
  await p.context().close();
}
// 5. Kupovina — prijavljen, za sebe
{
  const p=await nova({width:375,height:667},{...ja200,'POST /api/kupovina':[200,{url:B+'/lazni-stripe?s=1'}]});
  await p.goto(B+'/'); await p.click('#kupovina [data-kupi="sebe"]'); await p.waitForURL(/lazni-stripe/);
  const q=p.reqs.find(r=>r.u==='/api/kupovina');
  ok(q&&JSON.parse(q.b).tip==='sebe'&&/application\/json/.test(q.h['content-type']),'prijavljen + "sebe": POST /api/kupovina {tip:"sebe"} (JSON) → preusmjeren na vraćeni url');
  await p.context().close();
}
// 6. Kupovina — prijavljen, poklon
{
  const p=await nova({width:375,height:667},{...ja200,'POST /api/kupovina':[200,{url:B+'/lazni-stripe?s=2'}]});
  await p.goto(B+'/'); await p.click('#poklon [data-kupi="poklon"]');
  await p.waitForSelector('#obrazac-poklon:not([hidden])');
  ok(await p.evaluate(()=>document.activeElement.id==='ime-primaoca'),'poklon: obrazac otvoren, fokus na imenu primaoca');
  await p.fill('#ime-primaoca','Ana'); await p.fill('#poruka-poklon','x'.repeat(350));
  ok((await p.inputValue('#poruka-poklon')).length===300,'poklon: poruka ograničena na 300 znakova');
  ok(/Preostalo: 0/.test(await p.textContent('#poruka-brojac')),'poklon: brojač znakova');
  await p.screenshot({path:`${SNIM}/index-375-poklon-obrazac.png`});
  await p.click('#obrazac-poklon button[type=submit]'); await p.waitForURL(/lazni-stripe/);
  const body=JSON.parse(p.reqs.find(r=>r.u==='/api/kupovina').b);
  ok(body.tip==='poklon'&&body.ime_primaoca==='Ana'&&body.poruka.length===300,'poklon: POST {tip, ime_primaoca, poruka} → preusmjeren');
  await p.context().close();
}
// 7. Greška servera pri kupovini — nema lažnog uspjeha
{
  const p=await nova({width:375,height:667},{...ja200,'POST /api/kupovina':[500,{}]});
  await p.goto(B+'/'); await p.click('#kupovina [data-kupi="sebe"]');
  await p.waitForFunction(()=>/Greška na serveru/.test(document.getElementById('poruka-kupovina').textContent));
  ok(true,'kupovina 500: prikazana greška, bez preusmjerenja');
  const p2=await nova({width:375,height:667},{...ja200,'POST /api/kupovina':[200,{url:'javascript:alert(1)'}]});
  await p2.goto(B+'/'); await p2.click('#kupovina [data-kupi="sebe"]');
  await p2.waitForFunction(()=>/adresu za plaćanje/.test(document.getElementById('poruka-kupovina').textContent));
  ok(true,'kupovina: url sa javascript: shemom se odbija');
  await p.context().close(); await p2.context().close();
}
// 8. Nalog — prijavljen
{
  const p=await nova({width:375,height:667},{...ja200,
    'POST /api/poklon/aktiviraj':(q)=>JSON.parse(q.postData()).kod==='DSV-AAAA-BBBB-CCCC'?[200,{ok:true}]:[409,{}],
    'POST /api/nalog/odjava':[200,{}]});
  await p.goto(B+'/nalog.html?kupovina=ok'); await p.waitForSelector('#prijavljen:not([hidden])');
  const r=await p.evaluate(()=>({v:!document.getElementById('otvori-vodic').hidden,href:document.querySelector('#otvori-vodic a').getAttribute('href'),
    redovi:document.querySelectorAll('#pokloni tbody tr').length,t:document.body.innerText,url:location.search}));
  ok(r.v&&r.href==='/vodic/','nalog: "Otvori vodič" vidljiv uz pravo vodic');
  ok(r.redovi===2&&/K7QZ/.test(r.t)&&/nije iskorišten/.test(r.t)&&/\tiskorišten/.test(r.t),'nalog: lista poklona (zadnja 4, status, PDF)');
  ok(!/bonus|Praznici/i.test(r.t),'nalog: bonus se ne prikazuje (BONUS_PRIKAZAN=false) iako server vraća pravo');
  await p.waitForFunction(()=>/Vratio\/la si se sa stranice za plaćanje/.test(document.getElementById('poruka-glavna').textContent));
  ok(r.url==='','nalog: ?kupovina=ok poruka prikazana, parametar uklonjen iz adrese');
  await p.screenshot({path:`${SNIM}/nalog-375-prijavljen.png`,fullPage:true});
  await p.fill('#a-kod','dsv-zzzz-zzzz-zzzz'); await p.click('#obrazac-aktiviraj button');
  await p.waitForFunction(()=>/već iskorišten/.test(document.querySelector('#obrazac-aktiviraj [data-poruka]').textContent));
  ok(true,'aktivacija 409: poruka "već iskorišten"');
  await p.fill('#a-kod','dsv-aaaa-bbbb-cccc'); await p.click('#obrazac-aktiviraj button');
  await p.waitForFunction(()=>/Kod je aktiviran/.test(document.querySelector('#obrazac-aktiviraj [data-poruka]').textContent));
  ok(true,'aktivacija 200: uspjeh tek nakon odgovora servera (kod normalizovan u velika slova)');
  await p.click('#dugme-odjava'); await p.waitForSelector('#odjavljen:not([hidden])');
  ok(true,'odjava: POST /api/nalog/odjava → prikaz prijave');
  await p.context().close();
}
// 9. Nalog — bez prava, otkazano, prijava + nastavak, tabovi i "nazad"
{
  let prijavljen=false;
  const p=await nova({width:375,height:667},{
    'GET /api/nalog/ja':()=>prijavljen?[200,{email:'a@primjer.example',prava:{vodic:false,bonus_praznici:false},pokloni:[]}]:[401,{}],
    'POST /api/nalog/prijava':(q)=>{const d=JSON.parse(q.postData()); if(d.lozinka==='dobra-lozinka'){prijavljen=true;return [200,{}]} return [401,{greska:'Pogrešan e-mail ili lozinka.'}]},
    'POST /api/kupovina':[200,{url:B+'/lazni-stripe?s=3'}]});
  await p.goto(B+'/nalog.html?next=kupovina&tip=sebe&kupovina=otkazano'); await p.waitForSelector('#odjavljen:not([hidden])');
  await p.waitForFunction(()=>/otkazano/.test(document.getElementById('poruka-glavna').textContent));
  ok(true,'nalog: ?kupovina=otkazano poruka');
  await p.click('[data-tab="registracija"]'); await p.waitForSelector('#obrazac-registracija:not([hidden])',{timeout:3000}).catch(()=>{}); ok(await p.isVisible('#obrazac-registracija')&&!(await p.isVisible('#obrazac-prijava')),'tab registracija');
  await p.screenshot({path:`${SNIM}/nalog-375-registracija.png`,fullPage:true});
  await p.goBack(); await p.waitForTimeout(100);
  ok(await p.isVisible('#obrazac-prijava')&&p.url().includes('nalog.html'),'History: "nazad" vraća na tab prijave, ostaje na stranici');
  await p.fill('#p-email','a@primjer.example'); await p.fill('#p-lozinka','pogresna'); await p.click('#obrazac-prijava button');
  await p.waitForFunction(()=>/Pogrešan/.test(document.querySelector('#obrazac-prijava [data-poruka]').textContent));
  ok(true,'prijava 401: greška, bez poruke o uspjehu');
  await p.fill('#p-lozinka','dobra-lozinka'); await p.click('#obrazac-prijava button');
  await p.waitForSelector('#prijavljen:not([hidden])');
  ok(await p.isHidden('#otvori-vodic'),'bez prava: "Otvori vodič" skriven');
  ok(await p.isVisible('#nastavak-kupovine'),'nakon prijave: "Nastavi kupovinu" prikazan');
  await p.click('#nastavak-akcija button'); await p.waitForURL(/lazni-stripe/);
  ok(true,'nastavak kupovine "sebe" → POST /api/kupovina → preusmjeren');
  await p.context().close();
}
// 10. Registracija — validacija
{
  const p=await nova({width:320,height:640},{...ja401,'POST /api/nalog/registracija':[201,{}]});
  await p.goto(B+'/nalog.html#registracija'); await p.waitForSelector('#odjavljen:not([hidden])');
  await p.fill('#r-email','a@primjer.example'); await p.fill('#r-lozinka','kratka'); await p.click('#obrazac-registracija button');
  await p.waitForFunction(()=>/10 znakova/.test(document.querySelector('#obrazac-registracija [data-poruka]').textContent));
  await p.fill('#r-lozinka','dovoljno-duga'); await p.click('#obrazac-registracija button');
  await p.waitForFunction(()=>/politiku privatnosti/.test(document.querySelector('#obrazac-registracija [data-poruka]').textContent));
  ok(!p.reqs.some(r=>r.u==='/api/nalog/registracija'),'registracija: lozinka <10 i bez saglasnosti se ne šalje');
  await p.check('#r-saglasnost'); await p.click('#obrazac-registracija button');
  await p.waitForFunction(()=>/prijava nije potvrđena/.test(document.querySelector('#obrazac-registracija [data-poruka]').textContent));
  ok(true,'registracija 201 ali /ja i dalje 401: NEMA poruke o uspjehu, prikazano upozorenje');
  await p.context().close();
}
// 10b. Povratak sa Stripea: otkazano na landing, ceka/greska na nalogu
{
  const p=await nova({width:375,height:667});
  await p.goto(B+'/?kupovina=otkazano');
  await p.waitForFunction(()=>/otkazano/.test(document.getElementById('poruka-kupovina').textContent));
  ok(!p.url().includes('kupovina='),'landing ?kupovina=otkazano: poruka, parametar uklonjen');
  for(const k of ['ceka','greska']){ await p.goto(B+'/nalog.html?kupovina='+k); await p.waitForFunction(()=>/nije potvrđena|Nismo mogli/.test(document.getElementById('poruka-glavna').textContent)); ok(true,'nalog ?kupovina='+k+': poruka bez tvrdnje o uspjehu'); }
  await p.context().close();
}
// 11. Štampa
{
  const p=await nova({width:1280,height:900}); await p.goto(B+'/'); await p.emulateMedia({media:'print'});
  const r=await p.evaluate(()=>({d:getComputedStyle(document.querySelector('.dugme')).display,t:getComputedStyle(document.querySelector('.traka-nacrt')).display}));
  ok(r.d==='none'&&r.t!=='none','štampa: dugmad skrivena, oznaka NACRT ostaje');
  await p.pdf({path:SNIM+'/index-stampa.pdf'}).catch(()=>{});
  await p.context().close();
}

function lum(h){const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*c[0]+.7152*c[1]+.0722*c[2]}
function kon(a,b){const [x,y]=[lum(a),lum(b)].sort((m,n)=>n-m);return (x+.05)/(y+.05)}
for(const [a,bb,n] of [['#16232B','#F4F2EE','tekst/papir'],['#56646B','#F4F2EE','siva/papir'],['#56646B','#FFFFFF','siva/bijela'],['#FFFFFF','#0E1F29','dugme'],['#0E1F29','#F4F2EE','sekundarno dugme'],['#FFFFFF','#B92B22','traka nacrta'],['#FFFFFF','#8A5007','uskoro'],['#C3D2D8','#152C38','sitno na tamnom'],['#C3D2D8','#0E1F29','podnožje napomena'],['#4A3500','#FFF1C2','oznaka nacrta/testna traka'],['#3D4950','#E4E2DE','onemogućeno dugme'],['#2C6E52','#FFFFFF','"imaš pristup"'],['#5E1510','#FBECEA','greška'],['#14382A','#E7F2EC','uspjeh'],['#0B5CAD','#F4F2EE','fokus (3:1)']]){const k=kon(a,bb);ok(k>=(n.startsWith('fokus')?3:4.5),`kontrast ${n}: ${k.toFixed(2)}:1`)}
await b.close(); srv.close();
console.log(R.join('\n')); console.log(`\n${R.length-fails}/${R.length} PASS`); process.exit(fails?1:0);
