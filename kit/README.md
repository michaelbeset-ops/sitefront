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

## Wat er op de pagina staat (vaste opbouw, naar voorbeeld van zbnridderkerk.nl)

1. Balk "Ontwerpvoorstel van Sitefront" (altijd, plus noindex)
2. Zwevende navigatiebalk over de foto. Telefoon: logo, ronde belknop en een Menu-knop met paneel
3. Hero over het hele scherm: altijd een foto, belofte linksonder, witte kaart rechtsonder (vandaag open,
   Google-score, nummer). Op de telefoon staan de feiten onder de knoppen
4. Punten: een strook met vinkjes (op de telefoon opzij te swipen)
5. Aanbod: grote fotokaarten met de tekst op de foto. Telefoon: swipen met teller en pijltjes.
   Desktop: rijen van twee met wisselende breedte. Optioneel chips met alles wat ze doen (`diensten.alles`)
6. Over: een korte, eigen uitspraak als kop (zoals "Geen webshop, maar een vakbedrijf."), eigen foto, knoppen.
   Daaronder de werkwijze: tijdlijn op de telefoon, stappen op één lijn op desktop
7. Uitgelicht (optioneel): één echte review groot over een foto van de zaak
8. Reviews: kaarten om opzij te swipen, ook op desktop met pijltjes
9. Bezoek: "Kom langs aan de <straat>." met pandfoto en routeknop, openingstijden met "vandaag", contact
10. Afsluiter (optioneel): de vraag van hun klant, bv. "APK bijna verlopen?", met WhatsApp en bellen
11. Donkere voet met alles op een rij en de naam van de zaak zo breed als de pagina
12. Belbalk onderin op de telefoon

Geen formulier: een demo verstuurt niets.

## Zo lijken demo's niet op elkaar

- `stijl` kiest het lettertypepaar (allemaal modern en schreefloos):
  - `stevig` (Archivo breed + DM Sans): bouw, techniek, metaal, garages, de ZBN-lijn
  - `modern` (Schibsted Grotesk + Hanken Grotesk): strak en zakelijk, installateurs, B2B
  - `vriendelijk` (Funnel Display + Funnel Sans): zacht en toegankelijk, interieur, lunchroom, beauty
  - `karakter` (Bricolage Grotesque + Figtree): eigenwijs, creatief, horeca, ambacht
  - `breed` (Unbounded + Onest): opvallend en stoer, sport, auto's, events
- `kleuren.accent`: de merkkleur, het liefst uit hun logo of pand. `kleuren.donker`: bijna-zwart voor tekst.
  `kleuren.licht` (optioneel) is de achtergrond van "Over ons"; standaard een neutraal lichtgrijs.
- Eigen foto's van het bedrijf maken het grootste verschil.
- Geen of te weinig eigen foto's (ook voor de hero): gebruik passende stock van Unsplash of Pexels
  (fotoregel 09-12 in sitefront-leads/docs/handboek/HANDBOEK.md). Nooit een bijschrift of alt alsof stock van hen is.

bouw.mjs controleert het contrast en maakt zelf een donkerdere tekstvariant van de accentkleur als dat
nodig is. Is de kleur onbruikbaar, dan stopt de build met uitleg.

## demo.json in het kort

Verplicht: `naam`, `branche`, `plaats`, `straat`, `tel`, `stijl`, `kleuren.accent`, `kleuren.donker`,
`hero` (foto, alt, titel, intro), `diensten.titel`, `diensten.items` (minstens 3, elk met titel, tekst,
foto en alt), `over` (titel, tekst, foto, alt) en `tijden` (7 regels, dag 0 = zondag, `"open": ""` = gesloten).

Optioneel:
- `postcode`, `whatsapp` (dan wordt WhatsApp de hoofdknop), `mail`, `kvk`, `logo`, `werkgebied`
- `kort: true` + `tijdenKort` (alleen hero, aanbod en voet; mockups bij de brieven per post; `tel` mag dan leeg, de knoppen worden route), `hero.maxVw` (lang woord in de kop op de telefoon)
- `google` (score, aantal, url), `punten` (2 tot 4 korte regels), `cta` (tekst hoofdknop, WhatsApp-bericht)
- `hero.kicker` (standaard "<branche> aan de <straat>, <plaats>"), `hero.focus` (bv. `"50% 30%"`)
- `diensten.intro`, `diensten.alles` (lijst voor de chips)
- `over.stappen` (titel, tekst), `over.stappenTitel`
- `reviews` (tekst, naam, wanneer, `sterren` alleen als je ze op Google zag), `reviewsTitel`
- `uitgelicht` (foto, alt, `review`: welke review, standaard de eerste). Gebruik een foto die nog niet elders staat.
- `bezoek` (titel, tekst, foto van het pand, alt, label), `tijdenNotitie`, `tijdenOnbekend` (zin zoals "Bel of app voor de openingstijden." als de weektijden niet bekend zijn; `tijden` mag dan leeg en er komt geen "vandaag open")
- `afsluiter` (titel, tekst): de vraag van hun klant

Koppen schrijf je zelf per zaak, concreet en in hun woorden. Geen "Welkom bij", "Onze diensten" of
"Wat klanten zeggen". Verzin geen feiten, cijfers of reviews.

Zie `demos/voorbeeld/demo.json` voor een volledig ingevuld voorbeeld.

## Hero (Michael 10-12)
De hero is weer zoals de eerdere demo's: foto van rand tot rand, navigatie doorzichtig erover (donkere balk na
scrollen), links een regel in hoofdletters (`hero.kicker`, standaard "branche · straat · plaats"), grote kop met
een accentstreep, intro, twee knoppen (WhatsApp/bellen) en onderin een strook met adres, Google-score en vandaag open.
Optioneel `hero.accent`: een woord uit de titel dat in de accentkleur komt (bijv. "maat" in "Staal, op maat gelast.").

## Foto's en bron staan in sitefront-leads (11-12-2026)
Zet bronfoto's in `sitefront-leads/kit-fotos/<slug>/` en bronmateriaal in `sitefront-leads/bron-demos/<slug>/`.
In deze repo alleen `kit/demos/<slug>/demo.json` en de gebouwde `<slug>/`. Reden: GitHub Pages publiceert deze
hele repo en stopt boven 1 GB; dan gaat er geen enkele nieuwe demo meer live.

