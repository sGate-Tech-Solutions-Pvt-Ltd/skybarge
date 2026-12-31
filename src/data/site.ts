// All site content lives here, so text changes never require touching layout code.
// Source: SkyBarge company presentation (SBF PPT, 2026) and the brand sheet.

export const company = {
  name: 'Sky-Barge Freight Pvt Ltd',
  brand: 'SkyBarge',
  tagline: 'We buy problems and sell solutions',
  promise: 'Large enough to handle, small enough to care.',
  founded: 2004,
  foundedDate: '18 January 2004',
  founders: ['Nishchal Bahl', 'Mayank Gupta'],
  email: 'india@skybarge.in',
  hours: 'Mon to Sat, 9:30 AM to 6:30 PM',
  phoneDisplay: '+91-11-43158900',
  phoneHref: '+911143158900',
  address: ['2nd Floor, 06 Club Drive Road', 'Ghitorni, New Delhi 110030', 'India'],
  social: [
    { label: 'Facebook', href: 'https://www.facebook.com/skybargefreightindia' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/sky-barge-freight-pvt-ltd---india/' },
    { label: 'Instagram', href: 'https://www.instagram.com/skybarge/' },
    // Add X here when the account link is available:
    // { label: 'X', href: 'https://x.com/...' },
  ],
};

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'About us', href: '/about-us/', sub: [{ label: 'Our vision/mission', href: '/about-us/#vision' }] },
  { label: 'Services', href: '/all-services/' },
  { label: 'News & events', href: '/news-events/' },
  { label: 'Contact us', href: '/contact-us/' },
];

// `labelFirst` shows the label above the number; `unit` is a smaller word after it.
// Shown in the home page banner (either side of the logo) and on the About page.
export const stats = [
  { value: '20+', unit: 'Years', label: 'Serving for', labelFirst: true },
  { value: '1,500+', label: 'Satisfied Customers', labelFirst: true },
];

// Slide 3: logistics services, with the PPT's own icons.
// `page` is the service page each one opens from the header menu.
export const logisticsServices = [
  { title: 'Air freight', icon: 'air', page: 'international-freight-forwarding' },
  { title: 'Sea freight', icon: 'sea', page: 'international-freight-forwarding' },
  { title: 'Land freight', icon: 'land', page: 'international-freight-forwarding' },
  { title: 'Project cargo', icon: 'project', page: 'international-freight-forwarding' },
  { title: 'Warehousing', icon: 'warehousing', page: 'warehousing-distribution' },
  { title: 'Consolidation & distribution', icon: 'consolidation', page: 'international-freight-forwarding' },
  { title: 'Customs clearance', icon: 'customs', page: 'custom-clearance' },
  { title: 'Door to door', icon: 'door', page: 'international-freight-forwarding' },
];

export const services = [
  {
    slug: 'international-freight-forwarding',
    title: 'International Freight Forwarding',
    short: 'Freight forwarding',
    seoTitle: 'International Freight Forwarding from India | SkyBarge',
    seoDescription: 'Air and sea freight forwarding from India: exports, imports, charters, cross-country shipments, consolidation and time-critical cargo. Get a quote from SkyBarge.',
    summary: 'Air and sea exports and imports, charters, cross-country shipments and project logistics.',
    photo: 'oceanShip',
    icon: 'sea',
    items: [
      'Project logistics',
      'Charter arrangements',
      'Third-country / cross-country shipments',
      'Door deliveries and pick-ups',
      'Air and sea exports and imports',
      'Shipment consolidation services at origin',
      'Inland domestic transportation of all kinds',
      'Time-critical shipments and holiday clearances in customs',
    ],
  },
  {
    slug: 'warehousing-distribution',
    title: 'Warehousing & Distribution',
    short: 'Warehousing',
    seoTitle: 'Warehousing & Distribution Services in India | SkyBarge',
    seoDescription: 'Warehousing, indent deliveries, route surveys and heavy-lift and over-dimensional cargo transport across India. Talk to SkyBarge Freight about your storage needs.',
    summary: 'Warehousing, indent deliveries and the movement of heavy-lift and over-dimensional cargo.',
    photo: 'warehouse',
    icon: 'warehousing',
    items: [
      'Warehousing',
      'Route surveys',
      'Indent deliveries',
      'Deployment of heavy-lift cranes',
      'Transportation of heavy-lift and over-dimensional cargo',
    ],
  },
  {
    slug: 'custom-clearance',
    title: 'Customs Clearance',
    short: 'Customs clearance',
    seoTitle: 'Customs Clearance Services in India | SkyBarge Freight',
    seoDescription: 'Customs clearance for FTA, EOU, SEZ, ATA Carnet, project imports, second-hand capital goods, Advance Licence and EPCG shipments, from offices in Delhi, Mumbai and Chennai.',
    summary: 'Clearance under FTA, EOU, SEZ and licence schemes, plus classification consultancy.',
    photo: 'customs',
    icon: 'customs',
    items: [
      'Clearance under FTA',
      '100% EOU, SEZ, STPI etc.',
      'Second-hand capital goods',
      'ATA Carnet and exhibition goods',
      'SVB assessments for joint ventures',
      'In-bond / ex-bond and high-sea sales',
      'Project imports registration and clearance',
      'Consultancy on customs classification and government schemes',
      'Exports, imports, re-exports and re-imports, including Advance Licence and EPCG shipments',
    ],
  },
  {
    slug: 'additional-services',
    title: 'Additional Services',
    short: 'Additional services',
    seoTitle: 'Certificate of Origin & Fumigation Services | SkyBarge',
    seoDescription: 'Certificate of origin, phytosanitary certificates, palletisation, fumigation and chartered engineer certificates for Indian exporters and importers. Ask SkyBarge.',
    summary: 'Certificates of origin, phytosanitary services, palletisation and fumigation.',
    photo: 'forklift',
    icon: 'door',
    items: [
      'Certificate of origin',
      'Phytosanitary services',
      'Palletisation and fumigation',
      'Chartered engineer certificate',
      'Other services in the scope of exports and imports',
    ],
  },
] as const;

// Simple process graphic (home page).
export const process = [
  { title: 'Enquiry', text: 'Share your cargo, route and timeline.' },
  { title: 'Quote', text: 'A clear rate with the right mode and route.' },
  { title: 'Booking & documents', text: 'Space booked, paperwork prepared.' },
  { title: 'Customs At Origin', text: 'Export clearance at origin.' },
  { title: 'Transit', text: 'Tracked by air, sea or road.' },
  { title: 'Customs At Destination', text: 'Import clearance at destination.' },
  { title: 'Delivery', text: 'Handed over at the door, on time.' },
];

// Slide 8: product portfolio. `icon` keys map to src/components/icons.ts.
export const specializations = [
  { title: 'Apparel, garments & made-ups', icon: 'shirt' },
  { title: 'Bio-medical equipment', icon: 'medical' },
  { title: 'Carpets', note: 'Privileged agents for the industry', icon: 'carpet' },
  { title: 'Handicrafts & furniture', note: 'Stone, glass, metal and more', icon: 'vase' },
  { title: 'Automobiles & parts', note: 'Harnesses and accessories', icon: 'car' },
  { title: 'Heavy machinery & ODC', note: 'Tools for all types of industry', icon: 'machine' },
  { title: 'Food products', icon: 'food' },
  { title: 'Pharma\u00ADceuticals', icon: 'pill' },   // soft hyphen: breaks cleanly on narrow phones only
  { title: 'Dangerous goods', icon: 'hazard' },
  { title: 'Exhibition goods', note: 'Specialised in ATA Carnet', icon: 'carnet' },
  { title: 'Electronic goods', icon: 'chip' },
];

// Slide 11.
export const beyondCargo = ['Project imports', 'Heavy lifts and ODCs', 'Vessel chartering and break bulk'];

// Slide 10.
export const clients = [
  { name: 'Minda Industries Ltd.', logo: 'uno-minda', color: '#079cd8' },
  { name: 'Minda Corporation Ltd.', logo: 'spark-minda', color: '#0497d4' },
  { name: 'Royal Enfield', logo: 'royal-enfield', color: '#e52e13' },
  { name: 'Ralson', logo: 'ralson', color: '#e2050f' },
  { name: 'Mahle Anand Filters', logo: 'mahle', color: '#1d2962' },
  { name: 'Hyva Trucks', logo: 'hyva', color: '#ed2e38' },
  { name: 'Apollo Tyres Ltd.', logo: 'apollo', color: '#5b2d90' },
  { name: 'Avon Cycle', logo: 'avon', color: '#d3252a' },
  { name: 'Kinetic', logo: 'kinetic', color: '#d40405' },
  { name: 'Troikaa', logo: 'Troikaa', color: '#ec174f' },
  { name: 'Tynor Orthopedics', logo: 'tynor', color: '#b42896' },
  { name: 'Nahar Group of Companies', logo: 'nahar', color: '#b40d2e' },
  { name: 'Frozen Music', logo: 'frozen-music', color: '#c6b797' },
];

// Slide 12. `color` is the main colour of the logo, used for the tile hover.
export const networks = [
  { name: 'Lognet Global', detail: 'Member of Lognet, a global forwarders subsidiary of WCA World', logo: 'LognetGlobal', color: '#f69821' },
  { name: 'WCA Inter Global', detail: 'Member of WCA Inter Global, a subsidiary of WCA World', logo: 'WCAInterGlobal', color: '#c127b8' },
  { name: 'The Cooperative Logistics Network', detail: 'Partnering member of the COOP', logo: 'TheCooperativeLogisticsNetwork', color: '#428ec8' },
  { name: 'Geo Cargo Alliance', detail: 'Member of Geo Cargo Alliance', logo: 'GeoCargoAlliance', color: '#d92810' },
];

// Slide 9. `logo: null` shows a name tile instead of a logo.
export const affiliations = [
  { name: 'IATA', detail: 'IATA accredited agents', logo: 'iata', color: '#0e4771' },
  { name: 'FIATA', detail: 'Member, Fédération Internationale des Associations de Transitaires et Assimilés', logo: 'fiata', color: '#0878aa' },
  { name: 'MTO registered NVOCC', detail: 'Reg. No. MTO/DGS/1442/JUL/2027', logo: 'mto', color: '#102d71' },
  { name: 'FMC', detail: 'Federal Maritime Commission', logo: 'fmc', color: '#3a87c0' },
  { name: 'ISO 9001:2015', detail: 'ISO 9001:2015 certified', logo: 'iso', color: '#123455' },
  { name: 'SEPC', detail: 'Services Export Promotion Council', logo: 'sepc', color: '#0c3b75' },
  { name: 'FICCI', detail: 'Member, Federation of Indian Chambers of Commerce & Industry', logo: 'ficci', color: '#028b3a' },
  { name: 'ACAAI', detail: 'Member, Air Cargo Agents Association of India', logo: 'acaai', color: '#08bbee' },
  { name: 'ACFI', detail: 'Air Cargo Forum India', logo: 'acfi', color: '#0074b8' },
];

// Slides 6 and 7. `logo: null` shows the name only (no logo in the PPT).
export const airlines = [
  { name: 'Air India', logo: 'air-india', color: '#d1154d' },
  { name: 'Lufthansa', logo: 'lufthansa', color: '#feb301' },
  { name: 'Swiss', logo: 'swiss', color: '#cc0303' },
  { name: 'Finnair', logo: 'finnair', color: '#0b2e72' },
  { name: 'Gulf Air', logo: 'gulf-air', color: '#a69568' },
  { name: 'Malaysia Airlines', logo: 'malaysia', color: '#022b5c' },
  { name: 'SpiceJet', logo: 'spicejet', color: '#eb1c24' },
  { name: 'China Airlines', logo: 'china-airlines', color: '#162852' },
  { name: 'United Airlines', logo: 'united', color: '#0534a1' },
  { name: 'LOT Polish Airlines', logo: 'lot', color: '#1a3171' },
  { name: 'Air Canada', logo: 'air-canada', color: '#ff0d25' },
  { name: 'Vietnam Airlines', logo: 'vietnam', color: '#025696' },
  { name: 'Emirates', logo: null },
  { name: 'Qatar Airways', logo: 'qatar', color: '#73023a' },
  { name: 'Saudia', logo: 'saudia', color: '#303578' },
  { name: 'American Airlines', logo: 'american', color: '#45596a' },
  { name: 'Virgin Atlantic', logo: 'virgin-atlantic', color: '#6c2979' },
];

export const shippingLines = [
  { name: 'Maersk', logo: 'maersk', color: '#4dc7e4' },
  { name: 'Hapag-Lloyd', logo: 'hapag-lloyd', color: '#111465' },
  { name: 'MSC', logo: 'msc', color: '#090d44' },
  { name: 'CMA CGM', logo: 'cma-cgm', color: '#080f38' },
  { name: 'ANL', logo: 'anl', color: '#ff0101' },
  { name: 'COSCO Shipping', logo: 'cosco', color: '#154b83' },
  { name: 'OOCL', logo: 'oocl', color: '#e11e2e' },
  { name: 'ONE', logo: 'one', color: '#bc0f71' },
];

// Slide 17.
// "Open in Google Maps" uses `mapUrl` if there is one, otherwise it searches for `map`.
export const branches = [
  {
    city: 'Delhi',
    role: 'Head office',
    address: '2nd Floor, 06 Club Drive Road, Ghitorni, New Delhi 110030',
    phones: [{ display: '+91-11-43158900', href: '+911143158900' }],
    email: 'india@skybarge.in',
    map: '06 Club Drive Road, Ghitorni, New Delhi 110030',
    mapUrl: 'https://maps.app.goo.gl/HMf98ywGJ6dC1HLS6',
  },
  {
    city: 'Mumbai',
    role: 'Branch',
    address: '213, 2nd Floor, Shivai Plaza, Gamdevi, Marol, behind Time Square Building, Andheri East, Mumbai 400059',
    phones: [{ display: '+91 22 4617 1294', href: '+912246171294' }],
    email: 'india@skybarge.in',
    map: 'Shivai Plaza, Marol, Andheri East, Mumbai 400059',
  },
  {
    city: 'Chennai',
    role: 'Branch',
    address: '2nd Floor, #11 TG Nagar 26th Street, Nanganallur, Chennai 600061',
    phones: [{ display: '+91 44 4859 3838', href: '+914448593838' }],
    email: 'india@skybarge.in',
    map: 'TG Nagar 26th Street, Nanganallur, Chennai 600061',
    mapUrl: 'https://maps.app.goo.gl/QXGTx5R39jDbJC3Q9',
  },
];

export const subOffices = ['Ahmedabad', 'Bangalore', 'Hyderabad', 'Jaipur', 'Kolkata', 'Kochi', 'Ludhiana'];

export const coreValues = [
  { title: 'Industry expertise', text: 'Two decades of knowledge and leadership in freight logistics, for efficient and reliable service.' },
  { title: 'Customer-centric approach', text: 'Personalised solutions and round-the-clock support that build lasting relationships.' },
  { title: 'Global reach', text: 'A vast network and strategic partnerships that deliver logistics solutions worldwide.' },
];

export const vision = [
  'Deliver with diligence, serve with integrity',
  'Build a global network through powerful collaborations',
  'Embrace a futuristic vision with advanced digital technology',
  'Deliver seamless, enhanced logistics solutions worldwide',
  'Foster empowered leaders, not just a workforce',
];

export const mission =
  'To provide seamless, efficient logistics services tailored to the specific demands of our clients, and to create long-term partnerships through continual innovation, outstanding customer service and a dedication to sustainability.';

export const freightTypes = ['Air freight', 'Sea freight', 'Road transportation', 'Warehousing', 'Project cargo', 'Customs clearance only'];
export const incoterms = ['EXW', 'FCA', 'CPT', 'CIP', 'DAP', 'DPU', 'DDP', 'FAS', 'FOB', 'CFR', 'CIF'];
