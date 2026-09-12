// The one place that knows the business facts and the wording. Every page
// reads from here, so a change of status or copy is a single edit. The
// audience is small business owners who do not know the technical words:
// write the way you would explain it across a desk, and put the technical
// term in parentheses only when they may have heard it before.

export const site = {
  name: 'Alamitos Technology',

  // Logan chose on 2026-09-12 to show "LLC" everywhere the legal name
  // appears, ahead of the January 2027 filing (see README copy rules).
  llcActive: true,

  phone: '562-343-3990',
  phoneHref: 'tel:+15623433990',
  smsHref: 'sms:+15623433990',

  // Shown on the contact page, the about page, the footer, and in the
  // structured data. Logan chose on 2026-09-12 to show it before the Google
  // Workspace mailbox exists; mail to it bounces until that is set up.
  email: 'logan@alamitostechnology.com',
  emailLive: true,

  // Static Forms delivers the contact form. Register at staticforms.dev with
  // the address that should receive enquiries and paste the key here. While
  // empty, the contact page shows the phone only and no form is rendered.
  staticFormsKey: '',

  // Search engines are told to stay away until this is true. Flip at launch.
  indexable: false,

  // www is the primary address on Vercel; the bare domain redirects to it.
  url: 'https://www.alamitostechnology.com',

  // Footer copyright line; kept in step with legalName below.
  copyrightName: 'Alamitos Technology, LLC',

  owner: 'Logan Thomas',
  ownerTitle: 'Principal',
  base: 'Long Beach, California',
  area: 'Los Angeles County and Orange County',
};

export const legalName = site.llcActive ? `${site.name}, LLC` : site.name;

// Order matters: websites and office technology lead, branding supports,
// devices come last and stay short. Nothing here describes installation
// work (California treats phone, cable and camera installs as licensed
// contractor work) and nothing offers to buy or trade in used devices (that
// needs a secondhand dealer license first). Keep it that way.
export const services = [
  {
    slug: 'websites',
    title: 'Websites',
    lead: 'A website that looks right on a phone, is easy to find on Google, and is simple to keep current.',
    items: [
      'A new website, designed and built for your business',
      'Fixing, updating, or refreshing the site you already have',
      'Your web address and email at your own business name',
      'Getting your business on Google Maps so nearby customers can find you',
      'Keeping the site online, backed up, and up to date',
    ],
    examples: [
      'A new five-page site for a contractor, with photos of the work and a way to get in touch',
      'Moving an old site somewhere reliable and fixing what broke along the way',
      'Setting up a Google listing so the office shows up when people search nearby',
    ],
  },
  {
    slug: 'office-it',
    title: 'Office technology',
    lead: 'The computers, Wi-Fi, printers, email, phones, and TVs an office uses every day, set up and looked after.',
    items: [
      'Computers and printers that work together',
      'Wi-Fi that reaches every room',
      'Email at your own business name, with shared calendars and files',
      'Help choosing phone, internet, and meeting room systems, and coordinating with the provider or a licensed installer',
      'Backups, passwords, and updates handled for you',
      'One number to call when something stops working',
    ],
    examples: [
      'Setting up computers, a printer, and shared files for a new six-person office',
      'Moving a business off free Gmail addresses to email at its own name',
      'Choosing a phone and meeting room system and coordinating the provider',
    ],
    // Detailed breakdown, shown on the services page. Wording rule: we
    // choose, set up, and coordinate. Wiring, mounting, and physical
    // installs are done by a licensed installer we coordinate with.
    detail: [
      {
        title: 'Computers and printers',
        items: [
          'Choosing and buying the right computers for the work you do',
          'Setting up new computers and moving everything over from the old ones',
          'Printing and scanning that works from every computer and phone',
          'Cleaning up computers that have become slow',
        ],
      },
      {
        title: 'Wi-Fi and internet',
        items: [
          'Choosing the right internet plan for the office',
          'Wi-Fi that reaches every room, with a separate one for visitors',
          'Setting up the equipment, and coordinating any new wiring with a licensed installer',
        ],
      },
      {
        title: 'Email and shared files',
        items: [
          'Email at your own business name instead of a free Gmail or Yahoo address',
          'Shared calendars, contacts, and files the whole office can see',
          'Adding and removing accounts as people join and leave',
        ],
      },
      {
        title: 'Phone lines',
        items: [
          'Choosing a business phone service and keeping your existing number',
          'Desk phones, the app on your cell phone, and voicemail, all set up',
          'Which phone rings when, extensions, and the after-hours greeting',
          'Coordinating any physical work with the provider or a licensed installer',
        ],
      },
      {
        title: 'TVs and meeting rooms',
        items: [
          'Choosing the screen, camera, and speaker for a meeting room or lobby',
          'Video calls and showing your screen on the TV, working on the first try',
          'A waiting room TV showing what you want it to show',
          'Coordinating mounting and wiring with a licensed installer',
        ],
      },
      {
        title: 'Backups, passwords, and updates',
        items: [
          'Automatic backups, so a lost laptop or a bad click is not a disaster',
          'A safe way to keep passwords, and extra protection on the accounts that matter',
          'Keeping computers up to date without interrupting your day',
        ],
      },
      {
        title: 'When something breaks',
        items: [
          'One number to call, and a real person answers',
          'Quick problems fixed remotely, bigger ones in person',
          'Pay by the hour, or a simple monthly plan',
        ],
      },
    ],
  },
  {
    slug: 'branding',
    title: 'Logos and business cards',
    lead: 'A logo, cards, and letterhead that match your website and look like they belong together.',
    items: [
      'A new logo, or a cleanup of the one you have',
      'Business cards, letterhead, and email signatures',
      'The colors and fonts written down, so everything matches going forward',
    ],
    examples: [
      'A logo, cards, and letterhead to go with a new website',
      'Cleaning up an old logo so it prints and displays clearly',
    ],
  },
  {
    slug: 'computers-and-phones',
    title: 'Computers and phones',
    lead: 'Help choosing, buying, and setting up new computers and phones, with your files and accounts moved over.',
    items: [
      'Advice on what to buy, and what not to',
      'Setting up the new device so it is ready to use on day one',
      'Moving your files, photos, contacts, and accounts from the old one',
    ],
    examples: [
      'Picking laptops for a small office and setting them up before the first day',
      'Moving everything from an old phone to a new one, accounts included',
    ],
  },
];

// Everyday problems in the owner's own words. Shown on the home page.
export const problems = [
  'Our website looks old and does not work on phones.',
  'Nobody can get the printer to work.',
  'The Wi-Fi drops out in the back office.',
  'We still use a free Gmail address for the business.',
  'The TV in the meeting room never connects.',
  'Something broke and we do not know who to call.',
];

// Types of business that call. Plain categories, no industry jargon.
export const clients = [
  { title: 'Contractors and trades', text: 'A website that shows the work, and office email and computers that just run.' },
  { title: 'Medical and dental offices', text: 'Computers, printers, and Wi-Fi that work every day, with backups and passwords handled.' },
  { title: 'Law and accounting firms', text: 'Email at your own name, shared files, and a website clients trust.' },
  { title: 'Real estate and property management', text: 'A fast website, a Google listing, and phones and email that work from anywhere.' },
  { title: 'Shops, restaurants, and salons', text: 'Hours, menus, and booking on a site that looks right on a phone.' },
  { title: 'Nonprofits and churches', text: 'Simple websites and shared accounts a volunteer can keep up with.' },
];

// Cities across both counties, for the footer and the contact page. Long
// Beach first, then roughly by distance. No addresses, only cities.
export const areas = [
  'Long Beach', 'Signal Hill', 'Lakewood', 'Los Alamitos', 'Seal Beach', 'Cypress',
  'Cerritos', 'Bellflower', 'Downey', 'Carson', 'Torrance', 'Huntington Beach',
  'Garden Grove', 'Westminster', 'Anaheim', 'Costa Mesa',
];

// Answers a busy owner wants before calling. Keep each to three sentences.
export const faq = [
  {
    q: 'Do you come to our office?',
    a: 'Yes. Most work happens at your office, anywhere in Los Angeles County or Orange County. Small fixes and website updates can be done remotely so you are not waiting on a visit.',
  },
  {
    q: 'How much does a website cost?',
    a: 'You get one fixed price after a short call about what you need, so you know the number before any work starts. Updates afterward are by the hour or on a simple monthly plan.',
  },
  {
    q: 'How long does a website take?',
    a: 'Most small business websites are done two to four weeks after the first meeting. The biggest factor is how quickly the photos and words come together on your side.',
  },
  {
    q: 'Can you fix what we already have?',
    a: 'Yes. An old website, email that stopped working, a printer nobody can reach, a slow computer. You do not need to start over to get help.',
  },
  {
    q: 'We are not technical. Is that a problem?',
    a: 'Not at all. Most clients are not. You describe the problem in your own words, and everything gets explained in plain language. You are never handed a manual or a support ticket.',
  },
  {
    q: 'What happens when something breaks later?',
    a: 'You call the same person who did the work. Help is available by the hour or on a monthly plan, whichever fits how often you need it.',
  },
];
