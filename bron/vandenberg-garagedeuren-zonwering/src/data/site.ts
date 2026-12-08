// Alle feiten komen uit hun eigen bronnen (verzameld 02-12-2026): eigen site vandenberggaragedeurenenzonwering.nl,
// Google-bedrijfsprofiel (adres, 06, 4,9 uit 12 reviews, openingstijden, foto's) en hun Werkspot-omschrijving
// (eigenaar Michael van den Berg, diensten, 4,6 uit 58). Geen prijzen: die staan nergens.
export const site = {
  naam: 'vandenBerg Garagedeuren en Zonwering',
  kort: 'vandenBerg',
  eigenaar: 'Michael van den Berg',
  straat: 'Industrieweg 1-27, unit 27',
  postcode: '2712 LA',
  plaats: 'Zoetermeer',
  tel: '06 24 16 83 47',
  telHref: 'tel:+31624168347',
  wa: '31624168347',
  mail: 'info@mvdbservice.nl',
  kvk: '71982620',
  btw: 'NL002274728B50',
  route: 'https://www.google.com/maps/dir/?api=1&destination=vandenBerg+Garagedeuren+en+Zonwering+Industrieweg+1-27+2712+LA+Zoetermeer',
  google: { score: '4,9', aantal: 12, url: 'https://www.google.com/maps/search/?api=1&query=vandenBerg+Garagedeuren+en+Zonwering+Zoetermeer' },
  werkspot: { score: '4,6', aantal: 58, url: 'https://www.werkspot.nl/profiel/vandenberg-garagedeuren-en-zonwering' },
  voorstel: import.meta.env.PUBLIC_VOORSTEL === '1',
};

export const waLink = (tekst: string) => `https://wa.me/${site.wa}?text=${encodeURIComponent(tekst)}`;
export const waStandaard = waLink('Hallo vandenBerg, ik heb een vraag.');
export const waStoring = waLink('Hallo vandenBerg, er is iets mis met mijn garagedeur of rolluik. Ik stuur een foto mee.');

// Openingstijden (Google). Index = getDay(), 0 = zondag.
export const dagen: [string, string, number, number][] = [
  ['Zondag', 'Gesloten', -1, -1],
  ['Maandag', '09:00 - 17:00', 540, 1020],
  ['Dinsdag', '09:00 - 17:00', 540, 1020],
  ['Woensdag', '09:00 - 17:00', 540, 1020],
  ['Donderdag', '09:00 - 17:00', 540, 1020],
  ['Vrijdag', '09:00 - 17:00', 540, 1020],
  ['Zaterdag', 'Gesloten', -1, -1],
];

// Google-reviews, letterlijk (ingekort met …), allemaal 5 sterren.
export const reviews = {
  anna: { naam: 'Anna', over: 'montage garagedeur', tekst: 'Wij zijn heel tevreden over de montage van onze garagedeur! Vanaf het eerste contact verliep alles heel prettig en professioneel. Ze kwamen netjes op tijd, hielden zich aan alle gemaakte afspraken en hebben het werk snel en zeer netjes uitgevoerd.' },
  cornelis: { naam: 'Cornelis', over: 'overheaddeur', tekst: 'We hadden gebeld omdat we een overhead deur hadden zonder afstandsbediening. Op afstand bestelde Michael het juiste onderdeel en plaatste deze enkele werkdagen later.' },
  esther: { naam: 'Esther N.', over: 'rolluiken', tekst: 'Ik heb heel snel een email ontvangen om een afspraak te maken voor het plaatsen van de rolluiken. Monteurs waren op tijd, professioneel en werkten netjes. … Er is goed werk geleverd.' },
  arnold: { naam: 'Arnold v. G. S.', over: 'schuurdeur', tekst: 'Wij hebben eerst bij andere bedrijven offertes opgevraagd en nav prijs en kwaliteit Van den Berg gekozen. … Het was in een ochtend geplaatst en de oude deur etc hebben ze meegenomen.' },
  miranda: { naam: 'Miranda V.', over: 'rolluik', tekst: 'Fijn bedrijf, service is goed. Prachtig rolluik laten plaatsen, heel vakkundig gemonteerd. Ben er erg blij mee, dankjewel' },
};
export type ReviewKey = keyof typeof reviews;

export type Spec = { titel: string; regels: [string, string][] };
export type Product = {
  slug: string; naam: string; menu: string; kort: string; kop: string; intro: string[];
  punten: string[]; specs?: Spec[]; fotos: string[]; reviews: ReviewKey[]; title: string; description: string;
};

// Teksten per product: herschreven uit hun eigen productpagina's, met hun eigen maten en kleuren.
export const producten: Product[] = [
  {
    slug: 'garagedeuren', naam: 'Garagedeuren', menu: 'Garagedeuren',
    kort: 'Op maat, met tien jaar garantie.',
    kop: 'Op maat is onze standaard.',
    intro: [
      'De vandenBerg garagedeur past u aan de buitenkant helemaal aan uw wensen aan. Zo krijgt uw woning precies de uitstraling die u wilt.',
      'Aan de binnenkant zit betrouwbare techniek, voor een eenvoudige en veilige werking. En op al dat moois krijgt u tien jaar garantie.',
    ],
    punten: ['Uiterlijk volledig naar uw wens', 'Betrouwbare techniek aan de binnenkant', 'Tien jaar garantie op de vandenBerg garagedeur', 'Ook onderhoud, service en demontage van uw oude deur'],
    fotos: ['deur-mvdb', 'deur-blauw', 'deur-wit', 'deur-antraciet', 'werkplaats-2'],
    reviews: ['anna', 'arnold'],
    title: 'Garagedeuren op maat in Zoetermeer | vandenBerg',
    description: 'Garagedeuren op maat, met tien jaar garantie op de vandenBerg garagedeur. Montage, onderhoud en service vanuit Zoetermeer.',
  },
  {
    slug: 'rolluiken', naam: 'Rolluiken', menu: 'Rolluiken',
    kort: 'Verduisteren en isoleren, ook op zonne-energie.',
    kop: 'Rolluiken die het donker en de warmte buiten houden.',
    intro: [
      'Een rolluik zorgt voor optimale verduistering en een betere isolatie van uw raam. De kast is compact, zodat er overdag zoveel mogelijk licht binnenkomt.',
      'Elektrisch kan ook, met een Somfy Solar motor die werkt op zonne-energie.',
    ],
    punten: ['Optimale verduistering', 'Betere thermische isolatie', 'Compacte kast met kleine oproldiameter', 'Met autonome motor, ook Somfy Solar op zonne-energie', 'Scheidingssysteem voor grote ramen tot 4 m breed', 'In 3 groottes, ook met coating voor aan de kust'],
    fotos: ['rolluik-dakkapel', 'rolluik-wit', 'rolluik-geel', 'rolluik-rij', 'rolluik-rood'],
    reviews: ['esther', 'miranda'],
    title: 'Rolluiken in Zoetermeer, ook op zonne-energie | vandenBerg',
    description: 'Rolluiken voor optimale verduistering en isolatie, elektrisch met Somfy Solar motor. Gemonteerd door vandenBerg uit Zoetermeer.',
  },
  {
    slug: 'zonwering', naam: 'Screens en zonneschermen', menu: 'Zonwering',
    kort: 'Ritsscreens tot 7 meter en slanke zonneschermen.',
    kop: 'Zonwering voor buiten, op maat.',
    intro: [
      'Een ritsscreen werkt als een warmteschild voor uw raam. Het filtert tot 97% van het zonlicht en u houdt uw uitzicht naar buiten. Is het doek dicht, dan werkt het ook als hor.',
      'Voor het terras hebben we een super slank, kantelbaar zonnescherm en het uitvalscherm Carre, waarbij het opgerolde doek veilig in de kast zit.',
    ],
    punten: ['Ritsscreens tot 7 m breed, ook voor veranda en pergola', 'Tot 97% van het zonlicht gefilterd', 'Motor op zonne-energie, zonder breekwerk in huis', 'Zonneschermen handmatig of elektrisch'],
    specs: [
      { titel: 'Zonnescherm', regels: [['Breedte', '250 t/m 500 cm'], ['Uitval', '150, 200, 250 of 300 cm'], ['Kleur kast en armen', 'Roomwit RAL 9001, Antraciet RAL 7016, Stargrey RAL 9007, Sparkling Black RAL 9005'], ['Bediening', 'Handmatig, of elektrisch met schakelaar of handzender']] },
      { titel: 'Uitvalscherm Carre', regels: [['Breedte', '100 t/m 500 cm, gekoppeld breder'], ['Uitval', '80, 100, 115 of 130 cm'], ['Kleur kast en armen', 'Zilver geanodiseerd, of RAL 9001, 9010, 7016, 9007, 9005'], ['Bediening', 'Handmatig, of elektrisch met schakelaar of handzender']] },
      { titel: 'Ritsscreen', regels: [['Breedte', 'Tot 7 m'], ['Zonlicht', 'Tot 97% gefilterd'], ['Bediening', 'Met motor, ook op zonne-energie']] },
    ],
    fotos: ['zonnescherm', 'ritsscreen', 'uitvalscherm'],
    reviews: [],
    title: 'Ritsscreens en zonneschermen in Zoetermeer | vandenBerg',
    description: 'Ritsscreens tot 7 meter breed, slanke zonneschermen en uitvalschermen. Maten en kleuren op een rij, gemonteerd door vandenBerg.',
  },
  {
    slug: 'markiezen', naam: 'Markiezen', menu: 'Markiezen',
    kort: 'Eigentijdse nostalgie voor uw gevel.',
    kop: 'Markiezen, eigentijdse nostalgie.',
    intro: [
      'Van welke kant de zon ook komt, een markies beschermt altijd. En door de fraaie kap is hij ook een verfraaiing van uw gevel.',
      'U kiest een frame van aluminium, hardhout of grenen. Het houtwerk kan ook in de kleur van het schilderwerk van uw woning.',
    ],
    punten: ['Frame van aluminium, hardhout of grenen', 'Standaard in 4 kleuren', 'Houtwerk in de kleur van uw schilderwerk kan', 'Afwerking met biesband en nagels'],
    specs: [
      { titel: 'Standaardkleuren', regels: [['Creme-wit', 'RAL 9001'], ['Wit', 'RAL 9010'], ['Antiek groen', 'RAL 6009'], ['Beige', 'RAL 1015']] },
    ],
    fotos: ['markies', 'markies-2', 'markies-3'],
    reviews: [],
    title: 'Markiezen in Zoetermeer | vandenBerg Garagedeuren en Zonwering',
    description: 'Markiezen met een frame van aluminium, hardhout of grenen, in 4 standaardkleuren of in de kleur van uw schilderwerk.',
  },
  {
    slug: 'bedrijfsdeuren', naam: 'Overheaddeuren en bedrijfsdeuren', menu: 'Bedrijfsdeuren',
    kort: 'Overheaddeuren, laad- en lossystemen, snelroldeuren.',
    kop: 'Deuren voor bedrijfspanden en hallen.',
    intro: [
      'Voor bedrijven plaatsen we industriële overheaddeuren, laad- en lossystemen en snelroldeuren.',
      'Ook voor onderhoud, service en reparatie kunt u bij ons terecht. Bijvoorbeeld als een afstandsbediening ontbreekt of een deur hapert.',
    ],
    punten: ['Industriële overheaddeuren', 'Laad- en lossystemen', 'Snelroldeuren', 'Onderhoud, service en demontage'],
    fotos: ['overhead-blauw', 'overhead-hal', 'overhead-wit', 'laadkuilen'],
    reviews: ['cornelis'],
    title: 'Overheaddeuren en bedrijfsdeuren | vandenBerg Zoetermeer',
    description: 'Industriële overheaddeuren, laad- en lossystemen en snelroldeuren. Plaatsen, onderhoud en service door vandenBerg uit Zoetermeer.',
  },
];

export const url = (p = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${p.replace(/^\//, '')}`;
