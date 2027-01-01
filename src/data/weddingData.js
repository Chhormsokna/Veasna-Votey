/**
 * WEDDING DETAILS - the only file you need to edit to personalise the invitation.
 * Replace image files in /public/images/ with your own photos (keep the same names,
 * or change the paths below). Every event, photo caption and name lives here.
 */
export const weddingData = {
  groom: 'Veasna',
  bride: 'Somavatey',
  initials: 'V & S',
  // Human-readable date displayed across the invitation
  weddingDate: 'February 13, 2027',
  // Local date & time used by the live countdown (YYYY-MM-DDTHH:MM:SS)
  weddingDateTime: '2027-02-13T08:00:00',

  venue: 'WEDDING CEREMONY LOCATION',
  address: 'National Road 2, Tonle Bati, Takeo, Cambodia',
  // Leave empty to open a Google Maps search for `address` automatically
  googleMapsUrl: 'https://maps.app.goo.gl/7ew1UDHNnftUAhrW7?g_st=ifm',

  groomParents: 'Mr. Sokha & Mrs. Rithy',
  brideParents: 'Mr. Piseth & Mrs. Chanthan',

  groomImage: '/images/3.JPG',
  brideImage: '/images/4.JPG',
  coverImage: '/images/cover.jpg',
  coupleImage: '/images/2.JPG',
  countdownImage: '/images/countdown-bg.jpg',
  venueImage: '/images/6.JPG',
  giftQrImage: '/images/aba-qr.jpg',
  fallbackImage: '/images/placeholder.svg',

  // Optional short biography shown beneath each portrait
  groomBio: {
    en: 'The steady heart of our story, always leading with kindness and a quiet smile.',
    km: 'បេះដូងដ៏រឹងមាំនៃរឿងរ៉ាវរបស់យើង ជានរណាមុនគេដែលដឹកនាំដោយភាពកក់ក្ដៅ និងស្នាមញញឹមដ៏ស្ងប់ស្ងាត់។',
  },
  brideBio: {
    en: 'The light of our days, whose warmth turns every moment into a cherished memory.',
    km: 'ពន្លឺនៃថ្ងៃរបស់យើង ដែលភាពកក់ក្ដៅរបស់នាងបានបម្លែងគ្រប់ពេលវេលាឱ្យក្លាយជាអនុស្សាវរីយ៍ដ៏មានតម្លៃ។',
  },

  // Add, remove or reorder gallery photos freely (only files that exist in /public/images)
  gallery: [
    { src: '/images/1.JPG', caption: { en: 'Our Wedding Day', km: 'ថ្ងៃមង្គលការរបស់យើង' } },
    { src: '/images/2.JPG', caption: { en: 'Our Forever Begins', km: 'ការចាប់ផ្តើមជារៀងរហូត' } },
    { src: '/images/3.JPG', caption: { en: 'The Groom', km: 'កូនប្រុស' } },
    { src: '/images/4.JPG', caption: { en: 'The Bride', km: 'កូនស្រី' } },
    { src: '/images/5.JPG', caption: { en: 'A Beautiful Moment', km: 'គ្រាដ៏ស្រស់ស្អាត' } },
    { src: '/images/6.JPG', caption: { en: 'Together in Love', km: 'ជាមួយគ្នាដោយក្ដីស្រឡាញ់' } },
    { src: '/images/7.JPG', caption: { en: 'Hand in Hand', km: 'ដៃក្នុងដៃ' } },
    { src: '/images/8.JPG', caption: { en: 'Quiet Moments', km: 'គ្រាដ៏ស្ងប់ស្ងាត់' } },
    { src: '/images/9.JPG', caption: { en: 'Joyful Celebration', km: 'អបអរដោយរីករាយ' } },
    { src: '/images/10.JPG', caption: { en: 'A Day to Remember', km: 'ថ្ងៃដ៏មិនអាចបំភ្លេច' } },
    { src: '/images/11.JPG', caption: { en: 'Forever & Always', km: 'ជារៀងរហូត' } },
  ],

  // Timeline: all times, titles and descriptions come from here
  events: [
    {
      time: '07:00 AM',
      icon: 'bi-balloon-heart',
      title: { en: 'Dowry procession', km: 'ពិធីហែរជំនូន' },
      description: {
        en: 'Welcome refreshments and a warm greeting from our families.',
        km: 'ការស្វាគមន៍ដោយក្តីរីករាយ និងភេសជ្ជៈស្វាគមន៍ពីគ្រួសាររបស់យើង។',
      },
    },
    {
      time: '08:00 AM',
      icon: 'bi-flower1',
      title: { en: 'Ring-wearing ceremony', km: 'ពិធីបំពាក់ជញ្ជៀន' },
      description: {
        en: 'The sacred candle-lighting, blessing, and exchange of vows.',
        km: 'ពិធីដុតទៀន បំពាក់ចិញ្ចៀន និងការផ្តល់ពរជ័យ។',
      },
    },
    {
      time: '10:00 AM',
      icon: 'bi-hearts',
      title: { en: 'Hair cutting ceremony', km: 'ពិធីកាត់សក់' },
      description: {
        en: 'Portraits, music, and joyful moments with everyone we love.',
        km: 'ថតរូបអនុស្សាវរីយ៍ តន្ត្រី និងគ្រារីករាយជាមួយអ្នកដែលយើងស្រឡាញ់។',
      },
    },
    {
      time: '11:00 AM',
      icon: 'bi-stars',
      title: { en: 'The knot-tying ceremony', km: 'ពិធីសំពះផ្ទឹម' },
      description: {
        en: 'An evening toast and heartfelt words from our families and friends.',
        km: 'ពេលល្ងាចដ៏ពិសេស ជាមួយពាក្យជូនពរ និងមិត្តភក្តិ។',
      },
    },
    {
      time: '05:00 PM',
      icon: 'bi-cup-hot',
      title: { en: 'Dinner Party', km: 'ពិធីអាហារពេលល្ងាច' },
      description: {
        en: 'A candlelit feast, dancing, and celebrating together into the night.',
        km: 'អាហារពេលល្ងាច របាំ និងការអបអរជាមួយគ្នា។',
      },
    },
  ],
};

/** Path to the local background music. Missing file is handled gracefully. */
export const musicSrc = '/music/wedding-music.mp3';

/** LocalStorage key used for frontend-only RSVP responses. */
export const rsvpStorageKey = 'wedding_rsvp_responses';
