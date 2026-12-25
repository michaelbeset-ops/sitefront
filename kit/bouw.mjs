#!/usr/bin/env node
// Bouwt één demo uit demos/<slug>/ naar ../<slug>/ (de root van de sitefront-repo = voorstel.sitefront.nl).
//
//   node bouw.mjs <slug>            controleren, bouwen, uitvoer naar ../<slug>/
//   node bouw.mjs <slug> --check    alleen demo.json en foto's controleren
//   node bouw.mjs <slug> --uit dist bouwen naar een andere map (bv. om te testen)
//
// Waarom zo: vroeger had elke demo een eigen Astro-project met ~285 MB node_modules. Nu delen alle demo's
// deze ene kit; per demo bestaan alleen demo.json en de foto's.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const KIT = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const slug = args.find((a) => !a.startsWith('--'));
const alleenCheck = args.includes('--check');
const uitArg = args.includes('--uit') ? args[args.indexOf('--uit') + 1] : null;

if (!slug || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
  console.error('Gebruik: node bouw.mjs <slug>   (slug: kleine letters, cijfers en streepjes)');
  process.exit(1);
}

const map = path.join(KIT, 'demos', slug);
const jsonPad = path.join(map, 'demo.json');
if (!fs.existsSync(jsonPad)) {
  console.error(`Niet gevonden: demos/${slug}/demo.json. Kopieer demos/_voorbeeld/demo.json als start.`);
  process.exit(1);
}

let d;
try { d = JSON.parse(fs.readFileSync(jsonPad, 'utf8')); }
catch (e) { console.error(`demo.json is geen geldige JSON: ${e.message}`); process.exit(1); }

// ---------- Controle ----------
const fouten = [];
const waarschuwingen = [];
const moet = (pad, wat) => {
  const v = pad.split('.').reduce((o, k) => (o == null ? o : o[k]), d);
  if (v === undefined || v === null || v === '' || (Array.isArray(v) && !v.length)) fouten.push(`${pad} ontbreekt (${wat})`);
  return v;
};
moet('naam', 'bedrijfsnaam');
moet('branche', 'bijv. "Garage" of "Meubelmaker"');
moet('plaats', 'plaatsnaam');
moet('straat', 'straat + huisnummer');
if (!d.kort) moet('tel', 'telefoonnummer zoals op hun site');
if (d.kort) moet('tijdenKort', 'korte regel met openingstijden voor onderin de hero');
moet('stijl', `een van: ${Object.keys(STIJLEN()).join(', ')}`);
moet('kleuren.accent', 'merkkleur, bv. uit het logo');
moet('kleuren.donker', 'bijna-zwart voor tekst');
moet('hero.foto', 'bestandsnaam in fotos/ (hero is altijd een foto)');
moet('hero.titel', 'de h1');
moet('hero.intro', 'een of twee zinnen');
moet('diensten.items', 'minstens 3 diensten');
if (!d.kort) moet('over.tekst', 'alinea\'s over het bedrijf');
if (!d.kort) moet('over.titel', 'een korte, eigen uitspraak over de zaak, bv. "Geen webshop, maar een vakbedrijf."');
moet('diensten.titel', 'kop boven de diensten, specifiek voor deze zaak');
if (!d.kort) moet('over.foto', 'eigen foto van de zaak of het werk');
if (!d.tijdenOnbekend) moet('tijden', 'openingstijden, 7 dagen (of tijdenOnbekend met een zin als "Bel of app voor de openingstijden.")');
if (d.stijl && !STIJLEN()[d.stijl]) fouten.push(`stijl "${d.stijl}" bestaat niet. Kies uit: ${Object.keys(STIJLEN()).join(', ')}`);
if (d.diensten?.items && d.diensten.items.length < 3) fouten.push('diensten.items: minstens 3 diensten');
if (!d.tijdenOnbekend && d.tijden && d.tijden.length !== 7) fouten.push('tijden: precies 7 regels (dag 0 = zondag t/m 6 = zaterdag)');
if (!d.whatsapp && !d.mail) waarschuwingen.push('geen whatsapp en geen mail: alleen bellen als contact');
if (!d.kort && !d.reviews?.length) waarschuwingen.push('geen reviews: reviewsectie valt weg');
if (d.uitgelicht && !d.reviews?.length) fouten.push('uitgelicht heeft een review nodig (reviews is leeg)');
if (!d.kort && !d.afsluiter) waarschuwingen.push('geen afsluiter: de slotvraag onderaan valt weg');
if (d.google && !d.google.url) waarschuwingen.push('google.url ontbreekt: score is dan niet klikbaar');

// Foto's: elke genoemde foto moet bestaan, en geen enkele dienst zonder foto (vaste regel: geen lege fotovlakken).
// Sinds 11-12-2026 staan de bronfoto's in sitefront-leads/kit-fotos/<slug>/ (naast deze repo), niet meer in
// kit/demos/<slug>/fotos: alles in sitefront komt op GitHub Pages en die mag niet boven 1 GB.
// Staan ze toch in kit/demos/<slug>/fotos, dan verplaatsen we ze daarheen (als sitefront-leads ernaast staat).
const leadsFotos = path.resolve(KIT, '..', '..', 'sitefront-leads', 'kit-fotos', slug);
const oudFotos = path.join(map, 'fotos');
if (fs.existsSync(oudFotos) && fs.existsSync(path.dirname(leadsFotos))) {
  fs.mkdirSync(leadsFotos, { recursive: true });
  for (const f of fs.readdirSync(oudFotos)) fs.renameSync(path.join(oudFotos, f), path.join(leadsFotos, f));
  fs.rmSync(oudFotos, { recursive: true, force: true });
  console.log(`  foto's verplaatst naar sitefront-leads/kit-fotos/${slug}/ (commit ze daar, niet in sitefront)`);
}
const fotoMap = fs.existsSync(leadsFotos) ? leadsFotos : oudFotos;
const fotoBestaat = (f) => f && fs.existsSync(path.join(fotoMap, f));
const genoemd = [d.hero?.foto, d.hero?.fotoMobiel, d.over?.foto, d.logo, d.uitgelicht?.foto, d.bezoek?.foto, ...(d.diensten?.items || []).map((i) => i.foto)].filter(Boolean);
for (const f of genoemd) if (!fotoBestaat(f)) fouten.push(`foto niet gevonden: demos/${slug}/fotos/${f}`);
(d.diensten?.items || []).forEach((i, n) => { if (!i.foto) fouten.push(`diensten.items[${n}] "${i.titel}" heeft geen foto`); });
for (const [k, v] of [['hero', d.hero], ['over', d.over], ['uitgelicht', d.uitgelicht], ['bezoek', d.bezoek], ...(d.diensten?.items || []).map((i) => ['dienst ' + i.titel, i])]) {
  if (v?.foto && !v.alt) fouten.push(`${k}: alt-tekst ontbreekt bij de foto`);
}

// Te grote originelen maken de repo zwaar. Astro verkleint bij het bouwen, maar het origineel staat ook in git.
if (fs.existsSync(fotoMap)) {
  for (const f of fs.readdirSync(fotoMap)) {
    const kb = fs.statSync(path.join(fotoMap, f)).size / 1024;
    if (kb > 900) waarschuwingen.push(`fotos/${f} is ${Math.round(kb)} kB: verklein naar max 2000 px breed (bv. sharp of squoosh)`);
  }
}

// Kleurcontrast: de accentkleur moet als knopkleur werken (tekst erop >= 4.5:1). Lukt dat niet met wit of donker,
// dan is de kleur onbruikbaar. Voor tekst op wit maken we automatisch een donkerdere variant als dat nodig is.
const kleur = {};
if (d.kleuren?.accent && d.kleuren?.donker) {
  const a = d.kleuren.accent, dk = d.kleuren.donker;
  if (!isHex(a) || !isHex(dk)) fouten.push('kleuren: gebruik hex, bv. "#1f6b52"');
  else {
    const opWit = contrast(a, '#ffffff'), opDonker = contrast(a, dk);
    kleur.accentTekst = opWit >= 4.5 ? '#ffffff' : opDonker >= 4.5 ? dk : null;
    if (!kleur.accentTekst) fouten.push(`accent ${a} geeft te weinig contrast met wit (${opWit.toFixed(1)}) en met donker (${opDonker.toFixed(1)}). Kies een donkerdere of lichtere tint.`);
    kleur.accentOpWit = opWit >= 4.5 ? a : verdonker(a, '#ffffff');
    if (contrast(dk, '#ffffff') < 7) waarschuwingen.push(`donker ${dk} is wat licht voor lopende tekst (${contrast(dk, '#ffffff').toFixed(1)}:1)`);
  }
}

for (const w of waarschuwingen) console.warn('  let op: ' + w);
if (fouten.length) {
  console.error(`\n${fouten.length} probleem/problemen in demos/${slug}:`);
  for (const f of fouten) console.error('  - ' + f);
  process.exit(1);
}
console.log(`demos/${slug} is in orde.`);
if (alleenCheck) process.exit(0);

// ---------- Voorbereiden ----------
const gen = path.join(KIT, 'src', 'gen');
fs.rmSync(gen, { recursive: true, force: true });
fs.mkdirSync(path.join(gen, 'fotos'), { recursive: true });
for (const f of fs.readdirSync(fotoMap)) fs.copyFileSync(path.join(fotoMap, f), path.join(gen, 'fotos', f));
fs.writeFileSync(path.join(gen, 'demo.json'), JSON.stringify({ ...d, slug }, null, 2));

const s = STIJLEN()[d.stijl];
// Neutraal licht vlak uit de donkere kleur: een getinte achtergrond uit de accentkleur werkt bij geel of rood niet.
const licht = d.kleuren.licht || mix(d.kleuren.donker, '#ffffff', 0.955);
fs.writeFileSync(path.join(gen, 'thema.css'), `/* Gemaakt door bouw.mjs voor ${slug}. Niet met de hand aanpassen: pas demo.json aan. */
@import "${s.display.pkg}${s.display.css || ''}";
@import "${s.body.pkg}";
@theme {
  /* Het standaardpalet van Tailwind eerst leeg, zodat alleen deze kleuren bestaan. */
  --color-*: initial;
  --color-accent: ${d.kleuren.accent};
  --color-accent-tekst: ${kleur.accentTekst};
  --color-accent-op-wit: ${kleur.accentOpWit};
  --color-donker: ${d.kleuren.donker};
  --color-donker-zacht: ${mix(d.kleuren.donker, '#ffffff', 0.28)};
  --color-licht: ${licht};
  --font-display: "${s.display.naam}", ui-sans-serif, system-ui, sans-serif;
  --font-body: "${s.body.naam}", ui-sans-serif, system-ui, sans-serif;
}
:root {
  --kop-gewicht: ${s.gewicht};
  --kop-spatie: ${s.spatie};
  --kop-hoofdletters: ${s.hoofdletters ? 'uppercase' : 'none'};
  --kop-variatie: ${s.variatie || 'normal'};
  --kop-regel: ${s.regel || 0.98};
  --kop-schaal: ${s.schaal || 1};
  /* Ronde, zachte vormen: rechte hoeken voelden te vierkant. */
  --r-kaart: 24px;
  --r-knop: 999px;
}
`);

// ---------- Bouwen ----------
const uit = path.resolve(KIT, uitArg || path.join('..', slug));
const r = spawnSync('npx', ['astro', 'build'], {
  cwd: KIT, stdio: 'inherit', shell: process.platform === 'win32',
  env: { ...process.env, KIT_SLUG: slug, KIT_UIT: uit, PUBLIC_VOORSTEL: '1' },
});
if (r.status !== 0) process.exit(r.status || 1);

// ---------- Voorvertoning in WhatsApp en mail (og:image) ----------
// og.jpg = screenshot van de hero zoals de klant hem ziet (naam, kop, foto), zonder voorstelbalk. Michael 10-12:
// in WhatsApp moet je de hero zien, niet alleen een foto. Lukt de screenshot niet, dan de hero-foto als noodoplossing.
const og = path.join(uit, 'og.jpg');
const py = process.platform === 'win32' ? 'python' : 'python3';
const shot = spawnSync(py, [path.join(KIT, 'tools', 'og.py'), path.dirname(uit), path.basename(uit), og], { stdio: 'inherit' });
if (shot.status !== 0 || !fs.existsSync(og)) {
  console.warn('  let op: hero-screenshot mislukt, og.jpg is nu alleen de hero-foto. Draai tools/og.py opnieuw.');
  const sharp = (await import('sharp')).default;
  await sharp(path.join(fotoMap, d.hero.foto)).rotate()
    .resize(1200, 630, { fit: 'cover', position: sharp.strategy.attention })
    .jpeg({ quality: 78, mozjpeg: true }).toFile(og);
}
console.log(`og.jpg: ${Math.round(fs.statSync(og).size / 1024)} kB (voorvertoning in WhatsApp)`);
// GitHub Pages slaat mappen met een _ over zonder .nojekyll in de root; die staat al in de repo.
console.log(`\nKlaar: ${path.relative(process.cwd(), uit) || '.'}  ->  https://voorstel.sitefront.nl/${slug}/`);

// ---------- Hulpjes ----------
function STIJLEN() {
  // Vijf moderne lettertypeparen, allemaal schreefloos en zonder hoofdletterkoppen (schreef- en smalle
  // hoofdletterkoppen lazen als AI/gedateerd). Samen met eigen kleuren en foto's maakt dit elke demo anders.
  return {
    stevig:     { display: { pkg: '@fontsource-variable/archivo', css: '/wdth.css', naam: 'Archivo Variable' }, body: { pkg: '@fontsource-variable/dm-sans', naam: 'DM Sans Variable' }, gewicht: 800, spatie: '-0.035em', variatie: '"wdth" 118', regel: 0.96, schaal: 0.86 },
    modern:     { display: { pkg: '@fontsource-variable/schibsted-grotesk', naam: 'Schibsted Grotesk Variable' }, body: { pkg: '@fontsource-variable/hanken-grotesk', naam: 'Hanken Grotesk Variable' }, gewicht: 800, spatie: '-0.04em', regel: 0.98 },
    vriendelijk:{ display: { pkg: '@fontsource-variable/funnel-display', naam: 'Funnel Display Variable' }, body: { pkg: '@fontsource-variable/funnel-sans', naam: 'Funnel Sans Variable' }, gewicht: 750, spatie: '-0.035em', regel: 1.0 },
    karakter:   { display: { pkg: '@fontsource-variable/bricolage-grotesque', naam: 'Bricolage Grotesque Variable' }, body: { pkg: '@fontsource-variable/figtree', naam: 'Figtree Variable' }, gewicht: 750, spatie: '-0.04em', regel: 0.98 },
    breed:      { display: { pkg: '@fontsource-variable/unbounded', naam: 'Unbounded Variable' }, body: { pkg: '@fontsource-variable/onest', naam: 'Onest Variable' }, gewicht: 650, spatie: '-0.03em', regel: 1.05, schaal: 0.74 },
  };
}
function isHex(h) { return /^#[0-9a-f]{6}$/i.test(h); }
function rgb(h) { return [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); }
function hex(c) { return '#' + c.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join(''); }
function lum(h) { return rgb(h).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0); }
function contrast(a, b) { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); }
function mix(a, b, t) { const [p, q] = [rgb(a), rgb(b)]; return hex(p.map((v, i) => v + (q[i] - v) * t)); }
function verdonker(a, bg) { let c = a; for (let i = 0; i < 40 && contrast(c, bg) < 4.5; i++) c = mix(c, '#000000', 0.06); return c; }
