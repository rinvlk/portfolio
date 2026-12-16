export default {
  nuxtSiteConfig: {
    name: 'Julia Kupina',
    description:
      'Graphic designer in Belgrade: gift certificates, print and websites in the style of your brand. Works, services and contacts.',
  },
  seo: {
    title: 'Julia Kupina, gift certificate designer',
    description:
      'Graphic designer in Belgrade: gift certificates, print and websites in the style of your brand. Works, services and contacts.',
  },
  nav: { label: 'Page sections', menu: 'Menu', close: 'Close', works: 'Works', about: 'About', contact: 'Contact' },
  localeSwitch: 'Site language',
  mood: { soft: '♡ Tender version', dark: '✝ Daring version' },
  hero: {
    titleStart: 'From tender',
    titleEnd: 'to daring',
    lead: '{services}, print and websites in the style of your brand.',
    services: 'Gift certificates',
    works: 'See the works',
    contact: 'Discuss a project',
  },
  marquee: {
    certificates: 'Gift certificates',
    print: 'Print',
    sites: 'Websites',
    menus: 'Menus',
    envelopes: 'Envelopes',
    landings: 'Landing pages',
  },
  works: {
    title: 'Works',
    titleAccent: 'on the desk',
    lead: 'The certificates lie here like real ones: pick them up, move them, take a closer look. Each has its own brand, paper and character.',
    hint: 'Drag or tap to take a closer look',
    open: '{brand}: open large',
    back: '{brand}, back side',
    items: {
      ksuqkq: 'Tattoo artist · 2,000 ₽ certificate with a QR code to book',
      mujoGift: 'Tattoo studio, Belgrade · 5,000 RSD gift certificate',
      blueSun: 'Tattoo artist, Belgrade · “dark ink, soft heart”, print 210×148',
      mujoTarot: 'Tattoo studio, Belgrade · tarot card certificate',
    },
  },
  viewer: {
    label: 'Certificate, large',
    close: 'Close',
    previous: 'Previous',
    next: 'Next',
    turn: '↻ Turn over',
    turnHint: 'Tap to turn over',
  },
  skills: {
    certificates: {
      label: 'main thing',
      title: 'Certificates',
      text: 'Printed and digital, series of values, envelopes. I think through how a certificate looks in hand, in an envelope and in stories.',
    },
    print: {
      label: 'also',
      title: 'Print',
      text: 'Menus, flyers, business cards, booklets. Files ready for the print shop, with no surprises in print.',
    },
    sites: {
      label: 'and also',
      title: 'Websites',
      text: 'Landing pages and business card sites: design and interface so that a client sees at once what to buy and how.',
    },
  },
  about: {
    quote: 'A certificate is a {promise} in your hands. Let it have character.',
    promise: 'promise',
    intro:
      'Hi, I’m Julia Kupina, a graphic designer. Most of all I love certificates: a small object that has to hold the whole mood of a brand.',
    more: 'I also do print and websites, so I can put together everything for a business in one style, from the certificate to the page where it is sold.',
  },
  intro: {
    turn: 'Introduction certificate: turn over',
    hint: 'Tap to turn over',
    kicker: 'Introduction certificate',
    name: 'Julia Kupina',
    role: 'graphic designer',
    valueLabel: 'value',
    value: 'any style',
    heading: 'What’s included',
    validity: 'never expires',
    use: 'Redeem →',
    services: {
      certificates: {
        title: 'Certificates',
        text: 'Printed and digital, series of values, envelopes and tags. I think through how a gift looks in hand, in an envelope and in stories.',
        short: 'printed and digital, series and envelopes',
      },
      print: {
        title: 'Print',
        text: 'Menus, business cards, booklets, stickers and packaging. Files ready for the print shop, with no surprises in print.',
        short: 'menus, cards, booklets, packaging',
      },
      sites: {
        title: 'Websites',
        text: 'Landing pages and business card sites: a clear interface where a certificate can be chosen, bought and given at once.',
        short: 'landing pages to buy a certificate',
      },
      style: {
        title: 'Style',
        text: 'I bring everything into one brand character, from tender to daring, from the certificate to the page where it is sold.',
        short: 'everything in one brand character',
      },
    },
  },
  contact: { titleStart: 'Let’s make it', titleAccent: 'together', dark: 'daring', soft: 'tender', email: 'Email' },
  footer: {
    services: 'Certificates · print · websites',
    credit: 'Development — {developer}',
    developer: 'Gennadiy Tretyakov',
  },
  error: { notFound: 'This page does not exist', generic: 'Something went wrong', home: 'Go to the home page' },
}
