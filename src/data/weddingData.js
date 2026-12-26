export const WEDDING_DATA = {
  groom: {
    firstName: 'Akash',
    // Lines printed under the groom's name in the invocation
    lines: [
      'G/S/o. Shri. Rajmani Pathak & Smt. Ambika Pathak',
      'S/o. Shri. Rajmani Pathak & Smt. Ambika Pathak',
    ],
  },
  bride: {
    firstName: 'Drashti',
    lines: [
      'G/D/o. Shri. Rajmani Pathak & Smt. Ambika Pathak',
      'D/o. Shri. Rajmani Pathak & Smt. Ambika Pathak',
    ],
  },

  heroDate: {
    day: '29',
    monthYear: 'August 2026',
  },

  heroBlessing: {
    mantra: '॥ ॐ नमः शिवाय ॥',
    line: 'With the blessings of Shiv and Parvati, two souls become one',
  },

  handsLine: 'Two hands, one promise, for every lifetime',

  // Live countdown target. Set this to the real ceremony date & time.
  countdownTargetISO: '2027-02-03T18:00:00+05:30',

  invocation: {
    header: '॥ श्री गणेशाय नमः ॥',
    shlokaLine1: 'वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।',
    shlokaLine2: 'निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥',
    blessingsTitle: 'With The Heavenly Blessings From',
    blessingsLines: [
      'Late Shri. Rajmani Pathak & Smt. Ambika Pathak',
      'S/o. Shri. Rajmani Pathak & Smt. Ambika Pathak',
    ],
    inviteParagraph: [
      'With immense joy and happiness,',
      'the Pathak Family invites you and your family to',
      'celebrate the wedding of their beloved son',
    ],
  },

  eventsHeading: {
    line1: 'A Journey of',
    line2: 'Celebration',
    subtitle: "Mark Your Calendars, We Can't Wait to Celebrate",
  },

  events: [
    { id: 'ring-ceremony', title: 'Ring Ceremony', date: '29th Aug 2026, Friday', location: 'Pune, Maharashtra', time: '6 Pm Onwards', mapTabId: 'wedding' },
    { id: 'haldi-mehendi', title: 'Haldi & Mehendi', date: '29th Aug 2026, Friday', location: 'Pune, Maharashtra', time: '6 Pm Onwards', mapTabId: 'haldi' },
    { id: 'mayra', title: 'Mayra', date: '29th Aug 2026, Friday', location: 'Pune, Maharashtra', time: '6 Pm Onwards', mapTabId: 'wedding' },
    { id: 'sangeet', title: 'Sangeet Night', date: '29th Aug 2026, Friday', location: 'Pune, Maharashtra', time: '6 Pm Onwards', mapTabId: 'sangeet' },
    { id: 'wedding', title: 'Wedding', date: '29th Aug 2026, Friday', location: 'Pune, Maharashtra', time: '6 Pm Onwards', mapTabId: 'wedding' },
    { id: 'reception', title: 'Reception', date: '29th Aug 2026, Friday', location: 'Pune, Maharashtra', time: '6 Pm Onwards', mapTabId: 'reception' },
  ],

  // Karpura Gauram: the traditional prayer to Shiva together with Bhavani (Parvati)
  shivShloka: {
    lines: ['कर्पूरगौरं करुणावतारं', 'संसारसारं भुजगेन्द्रहारम् ।', 'सदा वसन्तं हृदयारविन्दे', 'भवं भवानीसहितं नमामि ॥'],
    meaning:
      'Pure as camphor, compassion itself, garlanded by the king of serpents: I bow to Shiva who, together with Bhavani, dwells forever in the lotus of the heart.',
  },

  coupleStory: {
    eyebrow: 'Meet the',
    heading: 'BRIDE & GROOM',
    note: "Our hearts are full and our smiles wide, we can hardly believe our dreamy eyed teen selves made it here! We're ready to make memories that last a lifetime, and they'll be incomplete without you by our side. Come celebrate our love, share our joy, eat till you can't move and help us make this day a beautiful, laughter-filled blur we'll never forget!",
  },

  galleryHeading: {
    line1: 'A little glimpse of',
    line2: 'our forever',
  },

  venuesHeading: 'Looking forward to seeing you',

  venues: [
    {
      id: 'wedding',
      label: 'Wedding',
      name: 'The Westin Pune Koregaon Park',
      address: '36/3-B Koregaon Park Annexe, Mundhwa Road, Pune, Maharashtra 411036',
      coords: [18.5398, 73.9065],
      directionsUrl: 'https://www.google.com/maps/search/?api=1&query=The+Westin+Pune+Koregaon+Park',
    },
    {
      id: 'reception',
      label: 'Reception',
      name: 'JW Marriott Hotel Pune',
      address: 'Senapati Bapat Road, Shivajinagar, Pune, Maharashtra 411053',
      coords: [18.5322, 73.8299],
      directionsUrl: 'https://www.google.com/maps/search/?api=1&query=JW+Marriott+Hotel+Pune',
    },
    {
      id: 'haldi',
      label: 'Haldi & Mehendi',
      name: 'The Corinthians Resort & Club',
      address: 'Nyati County, NIBM Annexe, South Pune, Maharashtra 411060',
      coords: [18.4589, 73.9136],
      directionsUrl: 'https://www.google.com/maps/search/?api=1&query=The+Corinthians+Resort+Pune',
    },
    {
      id: 'sangeet',
      label: 'Sangeet',
      name: 'Conrad Pune',
      address: '7 Mangaldas Road, Sangamwadi, Pune, Maharashtra 411001',
      coords: [18.5364, 73.8834],
      directionsUrl: 'https://www.google.com/maps/search/?api=1&query=Conrad+Pune',
    },
  ],

  rsvp: {
    heading: 'Please confirm your presence',
    buttonLabel: 'Send on WhatsApp',
    // WhatsApp number (country code + number, digits only) that receives RSVPs
    whatsappNumber: '919999999999',
  },

  closing: {
    message: 'Your presence and blessings will make our day complete.',
  },

  countdown: {
    heading: 'The Countdown to forever begins',
    subtitle: [
      'Our families are excited that you',
      'are able to join us in celebrating',
      'what we hope will be one of',
      'the happiest days of our lives',
    ],
  },
};
