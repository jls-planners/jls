// Text for the privacy, terms and 404 pages. {phone} and {email} are filled in by the page.

export const PAGES = {
  en: {
    privacy: {
      title: 'Privacy policy',
      intro: "This website does not use cookies, analytics or tracking, and it does not store anything you type. The embedded Google map is loaded from Google and is covered by Google's own privacy policy.",
      sections: [
        { h: 'What happens when you use the form', p: ['The consultation form only prepares a message in WhatsApp or in your own email app, addressed to {phone} or {email}. Nothing is sent until you press send there.'] },
        { h: 'How we use your details', list: ['To call you back about the consultation you asked for', 'To prepare the plans or surveys you engage us for', 'To file those plans with the relevant authority, which needs owner and property details'], p: ['We do not sell or share your details for marketing.'] },
        { h: 'Your documents', p: ['Copies or photos of property documents you give us are used only for your file and the authority submission.'] },
        { h: 'Contact', p: ['To ask what we hold about you, or to have it removed, call {phone} or write to {email}.'] },
      ],
    },
    terms: {
      title: 'Terms of use',
      intro: 'This website describes the services of JLS Planners & Constructions, Hanumakonda.',
      sections: [
        { h: 'Information only', p: ['Explanations of LRS, BRS, building permission and survey processes are general guidance. Rules and government notifications change, so the advice that applies to your property is given at consultation.'] },
        { h: 'Approvals', p: ["Approval, sanction and regularisation decisions are made by the relevant authority (GWMC, KUDA or the Gram Panchayat). We prepare and file plans to the applicable rules but cannot guarantee an authority's decision or timeline."] },
        { h: 'Fees', p: ['Professional charges are discussed and agreed with you personally before work begins. Government fees and charges are separate and paid to the authority.'] },
        { h: 'Contact', p: ['Questions about these terms: {phone} or {email}.'] },
      ],
    },
    notFound: {
      code: 'Error 404',
      title: 'This plot is not on our map',
      text: 'The page you followed does not exist or has moved. Head back home to see our plans and surveys.',
      home: 'Back to home',
      logoAlt: 'JLS logo',
    },
  },
  te: {
    privacy: {
      title: 'ప్రైవసీ పాలసీ',
      intro: 'ఈ వెబ్‌సైట్ కుకీస్, అనలిటిక్స్, ట్రాకింగ్ ఏవీ వాడదు. మీరు టైప్ చేసింది ఏదీ ఇక్కడ సేవ్ అవ్వదు. పేజీలో ఉన్న Google Map, Google నుంచే లోడ్ అవుతుంది, దానికి Google ప్రైవసీ పాలసీ అప్లై అవుతుంది.',
      sections: [
        { h: 'ఫారం ఫిల్ చేస్తే ఏం అవుతుంది', p: ['కన్సల్టేషన్ ఫారం మీ మెసేజ్‌ని WhatsApp లో లేదా మీ ఈమెయిల్ యాప్‌లో {phone} / {email} కి రెడీ చేస్తుంది, అంతే. మీరు అక్కడ సెండ్ నొక్కే వరకు ఏదీ వెళ్ళదు.'] },
        { h: 'మీ డీటెయిల్స్ దేనికి వాడతాం', list: ['మీరు అడిగిన కన్సల్టేషన్ కోసం తిరిగి కాల్ చేయడానికి', 'మీరు ఇచ్చిన ప్లాన్ లేదా సర్వే వర్క్ రెడీ చేయడానికి', 'ఆ ప్లాన్స్ ఆఫీస్‌లో ఫైల్ చేయడానికి, దానికి ఓనర్, ప్రాపర్టీ డీటెయిల్స్ కావాలి'], p: ['మీ డీటెయిల్స్ మార్కెటింగ్ కోసం ఎవరికీ అమ్మం, షేర్ చేయం.'] },
        { h: 'మీ డాక్యుమెంట్స్', p: ['మీరు ఇచ్చే ప్రాపర్టీ డాక్యుమెంట్స్ కాపీలు, ఫోటోలు మీ ఫైల్ కోసం, ఆఫీస్ సబ్మిషన్ కోసం మాత్రమే వాడతాం.'] },
        { h: 'కాంటాక్ట్', p: ['మీ గురించి మా దగ్గర ఏం ఉందో తెలుసుకోవాలన్నా, డిలీట్ చేయమన్నా {phone} కి కాల్ చేయండి, లేదా {email} కి మెయిల్ చేయండి.'] },
      ],
    },
    terms: {
      title: 'టర్మ్స్ ఆఫ్ యూజ్',
      intro: 'ఈ వెబ్‌సైట్ హనుమకొండలోని JLS ప్లానర్స్ & కన్‌స్ట్రక్షన్స్ సర్వీసెస్ గురించి.',
      sections: [
        { h: 'ఇన్ఫర్మేషన్ కోసం మాత్రమే', p: ['LRS, BRS, బిల్డింగ్ పర్మిషన్, సర్వే గురించి ఇక్కడ ఉన్నది జనరల్ గైడెన్స్ మాత్రమే. రూల్స్, గవర్నమెంట్ నోటిఫికేషన్స్ మారుతుంటాయి, కాబట్టి మీ ప్రాపర్టీకి ఏం అప్లై అవుతుందో కన్సల్టేషన్‌లో చెప్తాం.'] },
        { h: 'అప్రూవల్స్', p: ['అప్రూవల్, శాంక్షన్, రెగ్యులరైజేషన్ డెసిషన్ ఆ ఆఫీస్‌దే (GWMC, KUDA లేదా గ్రామ పంచాయతీ). రూల్స్ ప్రకారం ప్లాన్ రెడీ చేసి ఫైల్ చేస్తాం, కానీ ఆఫీస్ డెసిషన్‌కి, టైమ్‌కి మేము గ్యారంటీ ఇవ్వలేం.'] },
        { h: 'ఛార్జెస్', p: ['వర్క్ స్టార్ట్ చేసే ముందు మా ఛార్జెస్ మీతో పర్సనల్‌గా మాట్లాడి ఫిక్స్ చేస్తాం. గవర్నమెంట్ ఫీజులు సెపరేట్‌గా ఆఫీస్‌కే కట్టాలి.'] },
        { h: 'కాంటాక్ట్', p: ['ఈ టర్మ్స్ గురించి డౌట్స్ ఉంటే: {phone} లేదా {email}.'] },
      ],
    },
    notFound: {
      code: 'ఎర్రర్ 404',
      title: 'ఈ ప్లాట్ మా మ్యాప్‌లో లేదు',
      text: 'మీరు ఓపెన్ చేసిన పేజ్ లేదు, లేదా వేరే చోటికి మారింది. మా ప్లాన్స్, సర్వేస్ చూడటానికి హోమ్‌కి వెళ్ళండి.',
      home: 'హోమ్‌కి వెళ్ళండి',
      logoAlt: 'JLS లోగో',
    },
  },
};
