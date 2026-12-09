# Sitefront demo-kit

Eén gedeelde Astro-kit voor alle demo's op voorstel.sitefront.nl. Per demo schrijf je alleen een
`demo.json` en zet je de foto's erbij. De kit maakt er een complete one-pager van.

Waarom: vroeger had elke demo een eigen Astro-project met ~285 MB aan node_modules. Dat liet de pc
vastlopen. Nu is er één keer `npm install` voor alle demo's, en een build duurt een paar seconden.

## Een demo maken

```
cd kit
npm install                      # alleen de eerste keer
mkdir -p demos/<slug>/fotos      # foto's erin, max 2000 px breed
cp demos/voorbeeld/demo.json demos/<slug>/demo.json   # en invullen
node bouw.mjs <slug> --check     # controleert alles, bouwt nog niks
node bouw.mjs <slug>             # bouwt naar ../<slug>/  ->  voorstel.sitefront.nl/<slug>/
python3 tools/screens.py .. <slug> /tmp/shots   # screenshots 1440, 390, 320
```

Daarna `kit/demos/<slug>/` en `<slug>/` committen en pushen.

## Wat er op de pagina staat (vaste opbouw)

1. Balk "Ontwerpvoorstel van Sitefront" (altijd, plus noindex)
2. Kop met naam of logo en belknop
3. Hero: altijd een foto over de volle breedte, kop, intro, WhatsApp- of belknop, vandaag open, Google-score
4. Punten (optioneel, 2 tot 4 korte regels onder de hero)
5. Aanbod: fototegels, elke dienst moet een foto hebben
6. Over ons: eigen foto, tekst, optioneel stappen
7. Reviews: score plus echte Google-reviews (letterlijk, nooit verzinnen)
8. Contact: openingstijden met "vandaag", bellen, WhatsApp, mail, route
9. Belbalk onderin op de telefoon

Geen formulier: een demo verstuurt niets.

## Zo lijken demo's niet op elkaar

- `stijl` kiest het lettertypepaar:
  - `stevig` (Archivo + DM Sans): techniek, bouw, metaal
  - `eigentijds` (Bricolage + Figtree): jong, creatief, horeca met een twist
  - `warm` (Fraunces + Instrument Sans): ambacht, meubels, bakker, lunchroom
  - `robuust` (Big Shoulders + Public Sans, hoofdletters): garage, grondverzet, transport
  - `krachtig` (Oswald + Source Sans, hoofdletters): installateur, sport, industrie
  - `chic` (Playfair + Manrope): interieur, keukens, mode, beauty
- `kleuren.accent`: de merkkleur, het liefst uit hun logo of pand. `kleuren.donker`: bijna-zwart voor tekst.
  `kleuren.licht` (optioneel) is de achtergrond van "Over ons"; standaard een neutraal lichtgrijs.
- Eigen foto's van het bedrijf maken het grootste verschil.

bouw.mjs controleert het contrast en maakt zelf een donkerdere tekstvariant van de accentkleur als dat
nodig is. Is de kleur onbruikbaar, dan stopt de build met uitleg.

## demo.json in het kort

Verplicht: `naam`, `branche`, `plaats`, `straat`, `tel`, `stijl`, `kleuren.accent`, `kleuren.donker`,
`hero` (foto, alt, titel, intro), `diensten.items` (minstens 3, elk met foto en alt), `over` (tekst,
foto, alt) en `tijden` (7 regels, dag 0 = zondag, `"open": ""` = gesloten).

Optioneel: `postcode`, `whatsapp` (dan wordt WhatsApp de hoofdknop), `mail`, `kvk`, `logo`, `google`
(score, aantal, url), `punten`, `cta` (tekst van de hoofdknop en het WhatsApp-bericht; laat de tekst
passen bij WhatsApp of bellen), `reviews`, `reviewsTitel`, `tijdenNotitie`, `contact` (titel, tekst),
`hero.kicker`, `hero.focus` (bv. `"50% 30%"` om de foto te verschuiven).

Zie `demos/voorbeeld/demo.json` voor een volledig ingevuld voorbeeld.
