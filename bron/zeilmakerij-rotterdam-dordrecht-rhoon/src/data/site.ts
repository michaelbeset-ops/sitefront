// Alle feiten komen uit het dagbestand van 09-12-2026 (lead zeilmakerij-rotterdam-dordrecht-rhoon)
// en de bronnen daarin: de homepage https://zeilmakerij-rotterdam-dordrecht.nl/, de pagina over UV-bestendig garen
// en het Trustindex-profiel (adres en reviews). Geen openingstijden en geen prijzen bekend, dus die staan er niet.
export const site = {
  naam: 'Zeilmakerij Rotterdam Dordrecht',
  kort: 'Zeilmakerij',
  eigenaar: 'Arne Smit',
  voornaam: 'Arne',
  straat: 'Havendam 12',
  postcode: '3161 XB',
  plaats: 'Rhoon',
  mobiel: '06 25060583',
  mobielHref: 'tel:+31625060583',
  whatsapp: 'https://wa.me/31625060583',
  email: 'arne@zeilmakerij-rotterdam-dordrecht.nl',
  mailPrijs: 'mailto:arne@zeilmakerij-rotterdam-dordrecht.nl?subject=Prijsopgave%20kap%20op%20maat',
  route: 'https://www.google.com/maps/search/?api=1&query=Havendam+12+3161+XB+Rhoon',
  reviewsUrl: 'https://www.trustindex.io/reviews/www.zeilmakerij-rotterdam-dordrecht.nl',
  voorstel: import.meta.env.PUBLIC_VOORSTEL === '1',
};

// Producten zoals ze op de homepage genoemd worden.
export const producten = [
  'Bootkappen',
  'Cabrioletkappen',
  'Sprayhoods',
  "Bimini's",
  'Buiskappen',
  'Afdekzeilen en dekzeilen',
  'Kuiptenten en dektenten',
  'Bootzeilen',
];

// Letterlijke citaten uit de reviews op Trustindex en Google (dagbestand). Geen citaat met een dubbele punt erin.
export const reviews = [
  { naam: 'Wieger Jan', tekst: 'Arne is een vakman, met persoonlijke aandacht' },
  { naam: 'Dane van Putten', tekst: 'Een heel vriendelijke en super meedenkende vakman.' },
  { naam: 'Debby de heus', tekst: 'Hij komt altijd zijn afspraken na' },
  { naam: 'Allard Bogers', tekst: 'Arne denkt heel goed mee' },
  { naam: 'J Rt', tekst: 'Hoge kwaliteit voor een goede prijs' },
];

// Materialen zoals beschreven op de homepage en de pagina over UV-bestendig garen.
export const materialen = [
  {
    nr: '01',
    kop: 'Het frame',
    tekst: 'Vrijwel elk frame is van 25 mm dikwandig, zeewaterbestendig RVS. Soms van 25 mm aluminium. Heeft een groot schip een grote overspanning, dan kan het 30 of 35 mm RVS worden.',
  },
  {
    nr: '02',
    kop: 'Het doek',
    tekst: 'Acryl of PVC. Zwart, navy blauw, beige en antraciet liggen standaard op voorraad. De voordeligste baanbreedte is 1,50 meter. Vaak wordt het 2,10 of 2,50 meter, want dan heb je minder naden.',
  },
  {
    nr: '03',
    kop: 'De ramen',
    tekst: 'Alleen 100 procent UV-bestendig raamzeil van Japans fabricaat. De dikte kies je in overleg. De randen worden naar binnen gevouwen en netjes afgewerkt.',
  },
  {
    nr: '04',
    kop: 'Het garen',
    tekst: 'UV-bestendig garen, waarop de fabrikant minstens 15 jaar garantie geeft. Een kap gaat er 2 tot 5 keer langer mee dan met gewoon garen, en het kost niet meer.',
  },
];

// Sfeerbeelden van Unsplash (adressen uit de zoekpagina's boat, marina en sew, en twee losse fotopagina's).
// Nooit als eigen werk van de zeilmakerij presenteren.
const u = (id: string, w: number) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;
export const foto = {
  hero: (w: number) => u('photo-1763151426912-92383702ab3f', w),
  touw: (w: number) => u('photo-1467999234657-c053f9433bf2', w),
  naad: (w: number) => u('photo-1497997092403-f091fcf5b6c4', w),
  haven: (w: number) => u('photo-1686000037534-85de479352dd', w),
};

export const url = (p = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${p.replace(/^\//, '')}`;
