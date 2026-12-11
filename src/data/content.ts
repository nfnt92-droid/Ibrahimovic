// Sav sadržaj preuzet s postojećeg sajta ibrahimovic.ba — bez izmišljenih podataka.

export const company = {
  name: 'IBRAHIMOVIĆ d.o.o.',
  founded: '28.02.1996.',
  foundedYear: 1996,
  address: 'Ljusina bb',
  city: 'Bosanska Krupa',
  country: 'Bosna i Hercegovina',
  phone: '+387 37 477 091',
  phoneHref: 'tel:+38737477091',
  email: 'ibrahimovic.doo@hotmail.com',
  facebook: 'https://www.facebook.com/profile.php?id=100063636363700',
  mapQuery: 'Ljusina, Bosanska Krupa',
}

export const people = [
  {
    name: 'Đevida Džajić, ecc',
    role: 'Direktor',
    phones: ['+387 61 815 273', '+387 37 477 091'],
    email: 'ibrahimovicbp@gmail.com',
  },
  {
    name: 'Mirsad Šabić',
    role: 'Komercijala',
    phones: ['+387 61 810 215', '+387 37 475 030'],
    email: 'mirso61.sabic@gmail.com',
  },
  {
    name: 'Anita Muratagić',
    role: 'Računovodstvo',
    phones: ['+387 62 232 050'],
    email: 'racunovodstvo.ibrahimovic@gmail.com',
  },
]

export const tel = (p: string) => 'tel:' + p.replace(/[^\d+]/g, '')

export type Service = {
  slug: string
  index: string
  title: string
  short: string
  lead: string
  body: string[]
  points: string[]
  image: string
  imageAlt: string
  secondary?: { image: string; alt: string }
  cta: { label: string; to: string }
}

export const services: Service[] = [
  {
    slug: 'benzinske-pumpe',
    index: '01',
    title: 'Benzinska pumpa',
    short: 'Maloprodaja goriva, motornih ulja i prateće robe na pumpi u Ljusini.',
    lead:
      'Na benzinskoj pumpi IBRAHIMOVIĆ u Ljusini kupcima nudimo maloprodaju goriva, motornih ulja i ostalih proizvoda — uz visokokvalitetna ISOMAX goriva.',
    body: [
      'Pumpa je izgrađena po savremenim standardima, kodeksima i propisima tržišta Evropske unije, s tehnološkim rješenjima koja su usmjerena na čistije i kvalitetnije gorivo.',
      'Cijene formiramo na osnovu analize tržišta i konkurencije, kako bi kupci uvijek dobili korektnu ponudu.',
    ],
    points: ['Gorivo i motorna ulja', 'ISOMAX goriva — ovlašteni partner HIFA-OIL', 'Potrošačka kartica „Naš kupac“'],
    image: 'bp-ljusina-noc',
    imageAlt: 'Benzinska pumpa IBRAHIMOVIĆ-OIL noću',
    secondary: { image: 'bp-dan', alt: 'Benzinska pumpa IBRAHIMOVIĆ-OIL i caffe' },
    cta: { label: 'Kvaliteta goriva', to: '/kvaliteta-goriva' },
  },
  {
    slug: 'tranzit',
    index: '02',
    title: 'Distribucija i prodaja u tranzitu',
    short: 'Dostava, nabavka i prodaja goriva u tranzitu, uz fleksibilne kombinacije narudžbi.',
    lead:
      'Za firme i veće potrošače organizujemo dostavu, nabavku i prodaju goriva u tranzitu — uz mogućnost različitih kombinacija narudžbi.',
    body: [
      'Brza i pouzdana distribucija naftnih derivata osnovna je djelatnost kompanije od njenog osnivanja 1996. godine.',
      'Količine, termine i način isporuke dogovaramo direktno s komercijalnom službom.',
    ],
    points: ['Prodaja naftnih derivata u tranzitu', 'Transport naftnih derivata', 'Fleksibilne kombinacije narudžbi'],
    image: 'cisterne',
    imageAlt: 'Autocisterne IBRAHIMOVIĆ za transport naftnih derivata',
    cta: { label: 'Kontakt komercijale', to: '/kontakt' },
  },
  {
    slug: 'loz-ulje',
    index: '03',
    title: 'Dostava lož ulja',
    short: 'Dostava lož ulja na kućnu adresu — narudžbe telefonom, lično ili online.',
    lead:
      'Lož ulje dostavljamo na kućnu adresu. Narudžbu možete izvršiti telefonom, lično ili online, a dostava se obavlja prema planu termina.',
    body: [
      'Usluga je dostupna kupcima iz regiona, ali i našoj dijaspori — koja može naručiti lož ulje za svoje bližnje uz plaćanje putem bankovne transakcije.',
    ],
    points: ['Narudžba telefonom, lično ili online', 'Dostava prema planu termina', 'Za region i dijasporu — plaćanje bankovnom transakcijom'],
    image: 'cisterne-detalj',
    imageAlt: 'Autocisterna IBRAHIMOVIĆ za dostavu derivata',
    cta: { label: 'Naruči lož ulje', to: '/kontakt' },
  },
  {
    slug: 'autopraonice',
    index: '04',
    title: 'Samoposlužne autopraonice',
    short: 'Samoposlužna autopraonica u Ljusini, otvorena 00–24.',
    lead:
      'Uz novootvorenu pumpu u Ljusini radi samoposlužna autopraonica IBRAHIMOVIĆ CAR WASH — dostupna 00–24.',
    body: ['Za stalne kupce pripremili smo pogodnost: žetoni za pranje odobravaju se kao kredit.'],
    points: ['Radno vrijeme 00–24', 'Više boksova za pranje', 'Žetoni kao kredit za stalne kupce'],
    image: 'praona-noc',
    imageAlt: 'IBRAHIMOVIĆ CAR WASH samoposlužna autopraonica noću',
    secondary: { image: 'praona-dan', alt: 'IBRAHIMOVIĆ CAR WASH danju' },
    cta: { label: 'Lokacija', to: '/kontakt' },
  },
  {
    slug: 'market-caffe',
    index: '05',
    title: 'Mini market i caffe bar',
    short: 'Pića i roba široke potrošnje — idealno mjesto za vašu pauzu.',
    lead:
      'U sklopu pumpe u Ljusini nalaze se mini market i caffe bar — s pićima i robom široke potrošnje. Idealno mjesto za vašu pauzu.',
    body: ['Uređen enterijer, terasa i bogat asortiman na jednom mjestu, uz točenje goriva.'],
    points: ['Mini market', 'Caffe bar s terasom', 'Roba široke potrošnje'],
    image: 'market',
    imageAlt: 'Mini market na BP IBRAHIMOVIĆ Ljusina',
    secondary: { image: 'caffe', alt: 'Caffe bar na BP IBRAHIMOVIĆ' },
    cta: { label: 'Galerija', to: '/galerija' },
  },
]

export const isomaxBenefits = [
  'Održava mlaznice za ubrizgavanje čistim i uklanja postojeće naslage (efekt „clean-up“), zadržavajući originalni dizajn i efikasnost spreja goriva u komori za sagorijevanje.',
  'Sprječava nastajanje unutrašnjih naslaga na dizelskim ubrizgačima (IDID, „lacquering“).',
  'Štiti sistem goriva od korozije.',
  'Povećava oksidacijsku stabilnost biodizela i poboljšava filtrabilnost.',
  'Znatno smanjuje sklonost dizel goriva ka pjenjenju.',
  'Održava sposobnost odvajanja vode od goriva.',
  'Produžava radni vijek motora, poboljšava vozna svojstva vozila i smanjuje troškove održavanja.',
  'Sprječava porast potrošnje goriva tokom vremena i štetnih emisija.',
]

export const qualityPillars = [
  {
    k: 'PVC',
    title: 'Cjevovod bez korozije',
    text: 'Cjevovod od rezervoara do pumpi izrađen je od PVC materijala njemačkog proizvođača. Čelični cjevovodi s vremenom mogu korodirati, a korozija u kontaktu s gorivom narušava kvalitet derivata i povećava potrošnju.',
  },
  {
    k: '6',
    title: 'Filtera do pištolja',
    text: 'Sistem ima šest filtera — od rezervoara do pištolja za točenje — kako bi gorivo u vaš rezervoar stiglo čisto.',
  },
  {
    k: '↺',
    title: 'Povrat para',
    text: 'Agregati s povratom para sprječavaju isparavanje goriva pri točenju i gubitak oktana — motor ne gubi snagu, a dizne i ubrizgavanje rade kvalitetnije.',
  },
]

export const gallery = [
  { src: 'bp-ljusina-noc', alt: 'Benzinska pumpa IBRAHIMOVIĆ-OIL, Ljusina', w: 1498, h: 725, cat: 'Benzinska pumpa' },
  { src: 'praona-noc', alt: 'IBRAHIMOVIĆ CAR WASH noću', w: 1024, h: 618, cat: 'Autopraonica' },
  { src: 'market', alt: 'Mini market BP IBRAHIMOVIĆ', w: 1024, h: 592, cat: 'Mini market' },
  { src: 'cisterne', alt: 'Autocisterne IBRAHIMOVIĆ', w: 1024, h: 744, cat: 'Distribucija' },
  { src: 'praona-dan', alt: 'Samoposlužna autopraonica danju', w: 1280, h: 720, cat: 'Autopraonica' },
  { src: 'caffe', alt: 'Caffe bar', w: 800, h: 600, cat: 'Caffe bar' },
  { src: 'market-unutra', alt: 'Asortiman mini marketa', w: 800, h: 600, cat: 'Mini market' },
  { src: 'terasa', alt: 'Terasa caffe bara', w: 800, h: 450, cat: 'Caffe bar' },
  { src: 'bp-dan', alt: 'Benzinska pumpa IBRAHIMOVIĆ-OIL i caffe', w: 1600, h: 900, cat: 'Benzinska pumpa' },
]
