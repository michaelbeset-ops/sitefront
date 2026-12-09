// Alle feiten komen uit het dagbestand van 09-12-2026 (lead jebo-bouw-breda) en de bronnen daarin:
// de homepage https://www.jebobouw.nl/, de dienstenpagina's (soorten voegen, gevel voegen, schoorsteen voegen,
// gevel reinigen, lood vervangen, impregneren), de pagina referenties, Trustoo (reviews, bereikbaarheid,
// medewerkers, certificaat) en Stagemarkt (contactpersoon, leerbedrijf).
// Telefoon en adres van de eigen homepage. Stagemarkt en Trustoo noemen andere varianten, die gebruiken we niet.
// Geen prijzen bekend, dus die staan er niet.
export const site = {
  naam: 'Jebo Bouw',
  eigenaar: 'Jeroen Boot',
  voornaam: 'Jeroen',
  straat: 'Cantrijnhof 17',
  postcode: '4816 AH',
  plaats: 'Breda',
  mobiel: '06 25053112',
  mobielHref: 'tel:+31625053112',
  whatsapp: 'https://wa.me/31625053112',
  email: 'info@jebobouw.nl',
  mailOfferte: 'mailto:info@jebobouw.nl?subject=Offerte%20aanvragen',
  route: 'https://www.google.com/maps/search/?api=1&query=Cantrijnhof+17+4816+AH+Breda',
  reviewsUrl: 'https://trustoo.nl/noord-brabant/breda/metselaar/jebo-bouw/',
  voorstel: import.meta.env.PUBLIC_VOORSTEL === '1',
};

// Letterlijke citaten uit de Google-reviews zoals Trustoo ze toont (dagbestand). Datum erbij, die staat op Trustoo.
export const reviews = {
  groot: { naam: 'Bjorn Romer', datum: '16 juni 2026', tekst: 'Jebo bouw heeft een gescheurde voeg heel netjes gerepareerd.' },
  rest: [
    { naam: 'Bernard de Roy', datum: '9 mei 2026', tekst: 'Zeer tevreden over Jebo Bouw. Betrouwbaar, goede communicatie en topkwaliteit werk!', klus: '' },
    { naam: 'Jan Smit', datum: '14 mei 2026', tekst: '... de werkzaamheden onze verwachtingen hebben overtroffen.', klus: 'Voorgevel gevoegd en geïmpregneerd' },
    { naam: 'Soon-Kit Lai', datum: '3 november 2025', tekst: 'Wij hebben Jeroen onze gevel laten herstellen.', klus: 'Gevelherstel aan een jaren-30-woning' },
  ],
};

// De diensten uit het menu van de homepage, met wat de eigen dienstenpagina's erover zeggen.
export const diensten = [
  {
    id: 'gevel-voegen',
    kop: 'Gevel voegen',
    tekst: 'Voegen gaan op den duur niet meer mee. Er komen scheuren in of de muur houdt geen water meer tegen, met vocht en vorstschade als gevolg. Dan gaan de oude voegen eruit en komt er nieuw voegwerk in.',
  },
  {
    id: 'schoorsteen-voegen',
    kop: 'Schoorsteen voegen',
    tekst: 'Een natte muur rond de schoorsteen komt vaak door versleten voegwerk. Het vocht loopt dan achter het lood langs naar binnen. Nieuwe voegen lossen dat op. Laat de schoorsteen meenemen als de gevel toch gevoegd wordt.',
  },
  {
    id: 'gevel-reinigen',
    kop: 'Gevel reinigen',
    tekst: 'Met stoom, chemisch of door zandstralen. Wat het beste is hangt af van de ondergrond en hoe vuil de gevel is. Jebo Bouw helpt u kiezen en maakt er een offerte voor.',
  },
  {
    id: 'lood-vervangen',
    kop: 'Lood vervangen',
    tekst: 'Lood maakt de aansluiting van het metselwerk op dakpannen en lateien waterdicht. Het slijt, wordt dunner en kan scheuren, een veel voorkomende oorzaak van vocht. Bij de inspectie wordt het lood gecontroleerd en hoort u of vervangen nodig is.',
  },
  {
    id: 'impregneren',
    kop: 'Impregneren',
    tekst: 'Een ademend middel, met de vloeimethode op de gevel gebracht. Regen parelt eraf, vocht van binnen kan nog weg. Zo blijft de gevel droger en schoner. Laat de gevel wel eerst reinigen, behalve bij nieuwbouw.',
  },
  {
    id: 'metselwerk',
    kop: 'Metselwerk en herstel',
    tekst: 'Voeg- en metselwerken in de ruimste zin van het woord. Ook scheurherstel, doorslaand vocht en reparaties aan de buitenmuur.',
  },
];

// De zeven voegen van de pagina soorten voegen. Knip en snij is waar het bedrijf in gespecialiseerd is.
export const voegen = [
  { naam: 'Knipvoeg', specialiteit: true },
  { naam: 'Snijvoeg', specialiteit: true },
  { naam: 'Geborstelde voeg', specialiteit: false },
  { naam: 'Holle voeg', specialiteit: false },
  { naam: 'Verdiepte voeg', specialiteit: false },
  { naam: 'Terug gehouden voeg', specialiteit: false },
  { naam: 'Schaduwvoeg', specialiteit: false },
];

// Werkwijze bij gevel voegen, in de volgorde van de pagina gevel voegen.
export const stappen = [
  { nr: '1', kop: 'Oude voegen eruit', tekst: 'Door uithakken of uitslijpen. Wat het wordt hangt af van hoe hard de oude voeg is en van de situatie.' },
  { nr: '2', kop: 'Scheuren herstellen', tekst: 'Zit er een scheur in het metselwerk, dan wordt die eerst hersteld.' },
  { nr: '3', kop: 'Eerst een proefstuk', tekst: 'Voordat de hele gevel gevoegd wordt, maakt Jebo Bouw altijd een proefstuk. Zo ziet u vooraf hoe het wordt.' },
  { nr: '4', kop: 'Nieuw voegwerk', tekst: 'Daarna gaat de nieuwe voeg erin. Tip, laat de gevel tijdens het voegen reinigen en daarna impregneren.' },
];

// Referenties zoals ze op de pagina referenties staan.
export const referenties = [
  { naam: 'Van Milligen metselwerken', plaats: 'Hardinxveld-Giessendam' },
  { naam: 'Bodima', plaats: 'Breda' },
  { naam: 'Dhr. Bol', plaats: 'Hendrik-Ido-Ambacht' },
];

// Bereikbaarheid zoals Trustoo die noemt. Dit zijn geen openingstijden van een winkel.
export const bereikbaar = [
  { dag: 'Maandag tot en met vrijdag', tijd: '7.00 tot 21.00' },
  { dag: 'Zaterdag', tijd: '8.00 tot 17.00' },
  { dag: 'Zondag', tijd: '9.00 tot 17.00' },
];

// Sfeerbeelden van Unsplash, adressen uit de pagina's die via WebSearch gevonden zijn.
// Nooit als eigen werk van Jebo Bouw presenteren.
const u = (id: string, w: number) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;
export const foto = {
  hero: (w: number) => u('photo-1762942715822-222c4f8d3fcd', w),
  steen: (w: number) => u('photo-1507747018941-2d0d0773947e', w),
  verweerd: (w: number) => u('photo-1533738630286-f1f4a61705f8', w),
  gevel: (w: number) => u('photo-1626866305157-ab47beebe428', w),
};

export const url = (p = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${p.replace(/^\//, '')}`;
