// All business facts come from the visiting card. Edit here, not in components.

export const PHONE_DISPLAY = '99596 88558';
export const PHONE_E164 = '+919959688558';
export const WHATSAPP_NUMBER = '919959688558';
export const EMAIL = 'jdr.gorantala@gmail.com';

export const ENGINEER = {
  name: 'Er. Gorantala Jagadeeshwar',
  initials: 'GJ',
  role: 'GWMC, KUDA Licensed Technical Person (LTP)',
  // Square head crop (avatar) and wide portrait (hero card cover), both in /public.
  photo: '/images/engineer.jpg',
  cover: '/images/engineer-cover.jpg',
  coverWebp: '/images/engineer-cover.webp',
};

export const ADDRESS = {
  line1: '# 5-9-25, Lashkar Bazar',
  line2: 'Dist. Hanumakonda 506001',
  state: 'Telangana',
  oneLine: '# 5-9-25, Lashkar Bazar, Hanumakonda 506001',
  query: '5-9-25, Lashkar Bazar, Hanumakonda, Telangana 506001',
};

export const MAP_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(ADDRESS.query)}&z=16&output=embed`;
export const MAP_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS.query)}`;
export const MAP_DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(ADDRESS.query)}`;

export const whatsappLink = (text) =>
  `https://wa.me/${WHATSAPP_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

export const DEFAULT_WA_TEXT = 'Namaskaram sir, I would like to book a site consultation for my plot.';

/** Plain wa.me link used as the no JavaScript fallback for template buttons. */
export const waHref = () => whatsappLink(DEFAULT_WA_TEXT);

export const AREAS = ['Hanumakonda', 'Warangal', 'Kazipet', 'GWMC limits', 'KUDA area', 'Gram Panchayat plots'];

export const LEAD_ROLES = [
  { icon: 'SealCheck', title: 'GWMC and KUDA Licensed Technical Person', text: 'Authorised to prepare and sign plans for both authorities' },
  { icon: 'UsersThree', title: 'General Secretary', text: 'GWMC Licensed Technical Persons Association' },
  { icon: 'Flag', title: 'State Joint Secretary', text: "Telangana Municipal Licensed Technical Person's (LTP) Association" },
];

export const MEMBERSHIPS = [
  { icon: 'HardHat', title: 'Life Member', text: 'Association of Consulting Civil Engineers (India)' },
  { icon: 'Cube', title: 'Life Member', text: 'Indian Concrete Institute' },
  { icon: 'Scales', title: 'Life Member', text: 'Telangana Valuers Association' },
  { icon: 'HandHeart', title: 'Member', text: 'Lions Club of Hanamkonda Royals' },
];

export const SERVICE_GROUPS = [
  {
    icon: 'Stamp',
    illus: 'approvals',
    title: 'Approvals and regularisation',
    text: 'Plans that need sanction from GWMC, KUDA or the Gram Panchayat.',
    four: true,
    items: [
      { icon: 'Buildings', title: 'Building permissions', wa: 'precheck', text: 'Sanction plans for new houses, apartments and commercial buildings, drawn to current building rules.' },
      { icon: 'MapPinArea', title: 'LRS plans', wa: 'lrs', text: 'Layout Regularisation Scheme plans to bring plots in unapproved layouts on record.' },
      { icon: 'HouseLine', title: 'BRS plans', wa: 'brs', text: 'Building Regularisation Scheme plans for structures built without or beyond permission.' },
      { icon: 'TreeEvergreen', title: 'GP plans', wa: 'permission', text: 'Building plans for plots under Gram Panchayat limits around Warangal.' },
    ],
  },
  {
    icon: 'CompassTool',
    illus: 'survey',
    title: 'Land survey',
    text: 'Know exactly what you own before you buy, build or settle a boundary.',
    items: [
      { icon: 'FlagBanner', title: 'Demarcations', wa: 'survey', text: 'Plot corners and boundaries marked on the ground from your documents.' },
      { icon: 'Footprints', title: 'Enjoyment survey', wa: 'survey', text: 'Measures the land as it is actually held and compares it with the deed.' },
      { icon: 'Scroll', title: 'Revenue survey', wa: 'survey', text: 'Survey sketches matched to revenue records and survey numbers.' },
    ],
  },
  {
    icon: 'Blueprint',
    illus: 'planning',
    title: 'Planning and drawings',
    text: 'Drawings for selling, dividing land, or building on it.',
    items: [
      { icon: 'GridFour', title: 'Layout plans', wa: 'layout', text: 'Plot division, roads and open spaces planned for layout approval.' },
      { icon: 'FileText', title: 'Registration plans', wa: 'registration', text: 'Plot and building sketches for sale deed registration.' },
      { icon: 'HardHat', title: 'Construction plans', wa: 'layout', text: 'Working drawings your builder and mason can follow on site.' },
    ],
  },
];

// ---------------------------------------------------------------------------
// Building permission plot check (from Er. Jagadeeshwar's own checklist)
// ---------------------------------------------------------------------------
export const PRECHECK = {
  // Charges are never shown on the site; they are discussed personally.
  chargesNote: 'Charges are discussed personally on a call or at the office.',
  send: [
    { icon: 'MapPin', title: 'Geo coordinates of the plot', text: 'Share a WhatsApp location pin from the plot, or send its latitude and longitude.' },
    { icon: 'FilePdf', title: 'Full document as a PDF', text: 'Every page of the registered document, front and back, in full shape.' },
    { icon: 'Stamp', title: 'LRS plan and proceedings', text: 'Only if available for your plot.' },
  ],
  checks: [
    { title: 'Master Plan 2041', text: 'Land use and zoning regulations for your site' },
    { title: 'FTL and water body', text: 'Whether the plot falls within a Full Tank Level or water body' },
    { title: 'Buffer zones and nalas', text: 'Required buffers from nalas and water channels' },
    { title: 'Master Plan road', text: 'Whether a planned road affects the plot' },
    { title: 'Floors permissible', text: 'How many floors you are allowed to build' },
    { title: 'Survey number status', text: 'Whether the survey number is prohibited or safe' },
    { title: 'Fee calculation', text: 'Permission fees worked out, with the market value certificate' },
  ],
  cutoff: 'For non layout plots, the registered document must be dated on or before 26 August 2020.',
};

export const SERVICE_OPTIONS = [
  'Building permission plot check', 'Building permission', 'LRS plan', 'BRS plan', 'Registration plan', 'GP plan', 'Layout plan',
  'Demarcation', 'Enjoyment survey', 'Revenue survey', 'Construction plan', 'Not sure yet',
];

export const STEPS = [
  {
    title: 'Share your documents',
    text: 'Send the plot geo coordinates, the full document as a PDF (every page, front and back) and any LRS plan and proceedings on WhatsApp, or bring them to the Lashkar Bazar office.',
    icon: 'FolderSimple',
    detail: 'The plot check tells you what is permissible before you apply.',
  },
  {
    title: 'Site visit and drawings',
    text: 'We measure the plot, mark setbacks and road width, then prepare the plan to GWMC, KUDA or Panchayat rules.',
    icon: 'Ruler',
    detail: 'You review the drawing before anything is filed.',
  },
  {
    title: 'Filing and follow up',
    text: 'The plan is signed by a licensed technical person and filed. We answer queries and shortfalls until the file is cleared.',
    icon: 'BellRinging',
    detail: 'You get updates by phone at each stage.',
  },
];

export const FAQS = [
  {
    q: 'What is a Licensed Technical Person (LTP)?',
    a: 'An LTP is an engineer licensed by the local authority to prepare, sign and submit building plans and related drawings. Er. Gorantala Jagadeeshwar holds this licence with both GWMC and KUDA, so plans for either authority can be filed under one signature.',
  },
  {
    q: 'Which areas do you cover?',
    a: 'Properties under the Greater Warangal Municipal Corporation, including Hanumakonda, Warangal and Kazipet, and the wider Kakatiya Urban Development Authority area. We also prepare GP plans for plots under Gram Panchayat limits.',
  },
  {
    q: 'What is the difference between LRS and BRS?',
    a: 'LRS (Layout Regularisation Scheme) is for plots in layouts that were never approved. BRS (Building Regularisation Scheme) is for buildings constructed without permission or beyond the sanctioned plan. Both run under government notifications, so we first check whether your property qualifies under the current one.',
  },
  {
    q: 'What do I need to send for a building permission?',
    a: 'Three things: the geo coordinates of the plot, the full registered document as a PDF with every page front and back, and the LRS plan and proceedings if you have them. You can send all of them on WhatsApp.',
  },
  {
    q: 'What does the plot check cover?',
    a: 'Seven checks before you apply: Master Plan 2041 land use and zoning, FTL and water body limits, buffer zones and nalas, whether a Master Plan road affects the plot, the number of floors permissible, whether the survey number is prohibited or safe, and the fee calculation with the market value certificate.',
  },
  {
    q: 'Can a non layout plot get building permission?',
    a: 'Yes, if the registered document is dated on or before 26 August 2020. Send the document and we will confirm during the plot check.',
  },
  {
    q: 'What is an enjoyment survey?',
    a: 'It measures the land as it is actually occupied on the ground and maps it against the boundaries in your documents. It is useful before buying land, before building, and when neighbours disagree about a boundary.',
  },
  {
    q: 'How long does approval take?',
    a: 'It depends on the authority, the type of plan and how complete the file is. Our part is to file a complete, correct plan the first time and respond to any query quickly, which is what keeps the timeline short.',
  },
  {
    q: 'How are your fees decided?',
    a: 'Charges are discussed personally. Call, WhatsApp or visit the office and we will explain them after seeing your documents. Government fees and charges are paid separately to the authority.',
  },
  {
    q: 'Can I send my documents on WhatsApp?',
    a: `Yes. Send clear photos of your documents to ${PHONE_DISPLAY} on WhatsApp for a first look. A site visit is still needed before any plan is drawn, since every plan starts from actual measurements.`,
  },
];

// ---------------------------------------------------------------------------
// WhatsApp message templates
// Parts in [square brackets] are for the visitor to fill in before sending.
// Telugu is modern spoken style. Have a native speaker read it before going live.
// ---------------------------------------------------------------------------
export const WA_LANGUAGES = [
  { id: 'en', label: 'English' },
  { id: 'te', label: 'తెలుగు' },
];

export const WA_TEMPLATES = [
  {
    id: 'consult',
    label: 'Site consultation',
    icon: 'CalendarCheck',
    en: 'Namaskaram sir, I would like to book a site consultation. My plot is at [colony or village]. Please let me know a convenient time.',
    te: 'నమస్తే సార్, నా ప్లాట్ కోసం సైట్ కన్సల్టేషన్ బుక్ చేయాలి. ప్లాట్ [కాలనీ / ఊరు] లో ఉంది. మీకు ఏ టైమ్ కుదురుతుందో చెప్పండి.',
  },
  {
    id: 'precheck',
    label: 'Building permission plot check',
    icon: 'ClipboardText',
    en: 'Namaskaram sir, I want to apply for building permission for my plot at [location]. I am sending the geo coordinates of the plot, the full document as a PDF (every page, front and back) and the LRS plan and proceedings [if available]. Please do the plot check.',
    te: 'నమస్తే సార్, [ఏరియా] లో ఉన్న నా ప్లాట్‌కి బిల్డింగ్ పర్మిషన్ అప్లై చేయాలి. ప్లాట్ లొకేషన్, ఫుల్ డాక్యుమెంట్ PDF (ప్రతి పేజీ ముందు వెనక), LRS ప్లాన్ & ప్రొసీడింగ్స్ [ఉంటే] పంపిస్తున్నాను. ప్లాట్ చెక్ చేసి చెప్పండి.',
  },
  {
    id: 'permission',
    label: 'Building permission',
    icon: 'Buildings',
    en: 'Namaskaram sir, I want to apply for building permission for a [G+1 / G+2] house on my plot at [location]. The plot is about [size] square yards. Which documents should I keep ready?',
    te: 'నమస్తే సార్, [ఏరియా] లో నా ప్లాట్ మీద [G+1 / G+2] ఇల్లు కట్టాలి, బిల్డింగ్ పర్మిషన్ కావాలి. ప్లాట్ సుమారు [సైజ్] గజాలు. ఏ డాక్యుమెంట్స్ రెడీ చేసుకోవాలి?',
  },
  {
    id: 'lrs',
    label: 'LRS for my plot',
    icon: 'MapPinArea',
    en: 'Namaskaram sir, my plot at [location] is in an unapproved layout. Can you check whether it qualifies for LRS and explain the process?',
    te: 'నమస్తే సార్, [ఏరియా] లో నా ప్లాట్ అప్రూవ్ కాని లేఅవుట్‌లో ఉంది. LRS కి ఎలిజిబుల్ అవుతుందా, ప్రాసెస్ ఏంటో చెప్పగలరా?',
  },
  {
    id: 'brs',
    label: 'BRS for my building',
    icon: 'HouseLine',
    en: 'Namaskaram sir, my building at [location] was constructed [without permission / with deviations from the plan]. Can you check whether it can be regularised under BRS?',
    te: 'నమస్తే సార్, [ఏరియా] లో నా బిల్డింగ్ [పర్మిషన్ లేకుండా / ప్లాన్ కంటే ఎక్కువ] కట్టింది. BRS లో రెగ్యులరైజ్ అవుతుందా చెక్ చేయగలరా?',
  },
  {
    id: 'survey',
    label: 'Land survey',
    icon: 'CompassTool',
    en: 'Namaskaram sir, I need a [demarcation / enjoyment survey / revenue survey] for my land at [location], survey number [number]. When can you visit the site?',
    te: 'నమస్తే సార్, [ఏరియా] లో నా భూమికి, సర్వే నంబర్ [నంబర్], [డీమార్కేషన్ / ఎంజాయ్‌మెంట్ సర్వే / రెవెన్యూ సర్వే] కావాలి. సైట్‌కి ఎప్పుడు రాగలరు?',
  },
  {
    id: 'registration',
    label: 'Registration plan',
    icon: 'FileText',
    en: 'Namaskaram sir, I need a registration plan for the [sale / gift] of a property at [location]. How soon can it be prepared?',
    te: 'నమస్తే సార్, [ఏరియా] లో ప్రాపర్టీ [సేల్ / గిఫ్ట్] రిజిస్ట్రేషన్ కోసం ప్లాన్ కావాలి. ఎంత త్వరగా రెడీ అవుతుంది?',
  },
  {
    id: 'layout',
    label: 'Layout or construction plan',
    icon: 'GridFour',
    en: 'Namaskaram sir, I need a [layout plan / construction plan] for my land at [location]. Can we discuss the details?',
    te: 'నమస్తే సార్, [ఏరియా] లో నా ల్యాండ్‌కి [లేఅవుట్ ప్లాన్ / కన్‌స్ట్రక్షన్ ప్లాన్] కావాలి. డీటెయిల్స్ మాట్లాడదామా?',
  },
  {
    id: 'quote',
    label: 'Discuss charges',
    icon: 'Receipt',
    en: 'Namaskaram sir, I would like to discuss the charges for [service] for my property at [location]. When can I call or visit the office?',
    te: 'నమస్తే సార్, [ఏరియా] లో నా ప్రాపర్టీకి [సర్వీస్] ఛార్జెస్ గురించి మాట్లాడాలి. ఎప్పుడు కాల్ చేయొచ్చు, లేదా ఆఫీస్‌కి రావొచ్చు?',
  },
  {
    id: 'custom',
    label: 'Write my own',
    icon: 'PencilSimple',
    en: 'Namaskaram sir, ',
    te: 'నమస్తే సార్, ',
  },
];

export const WA_PLACEHOLDER = /\[[^\]]+\]/;
export const waTemplate = (id) => WA_TEMPLATES.find((t) => t.id === id) || WA_TEMPLATES[0];
