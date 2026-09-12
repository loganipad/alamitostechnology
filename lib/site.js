// The one place that knows the business facts. Every page reads from here,
// so a change of status (mailbox live, LLC formed, site launched) is a single
// edit. See README.md for the launch checklist that walks these flags.

export const site = {
  name: 'Alamitos Technology',

  // Logan chose on 2026-09-12 to show "LLC" everywhere the legal name
  // appears, ahead of the January 2027 filing (see README copy rules).
  llcActive: true,

  phone: '562-343-3990',
  phoneHref: 'tel:+15623433990',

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

// Order matters: websites and office IT lead, branding supports, devices
// come last and stay short. Nothing here describes installation work
// (California treats phone, cable and camera installs as licensed contractor
// work) and nothing offers to buy or trade in used devices (that needs a
// secondhand dealer license first). Keep it that way.
export const services = [
  {
    slug: 'websites',
    title: 'Websites',
    lead: 'A site that looks right, loads fast, and is easy to keep current.',
    items: [
      'Custom website design and builds',
      'Updates, maintenance, and hosting management',
      'Domains, business email, and Google Business Profile setup',
      'Mobile-friendly, fast pages with local search basics',
    ],
    examples: [
      'A new five-page site for a contractor, with a project gallery and a contact form',
      'Moving an old site to modern hosting and fixing what broke',
      'Setting up a Google Business Profile so the office shows up on Maps',
    ],
  },
  {
    slug: 'office-it',
    title: 'Office IT',
    lead: 'The everyday technology an office runs on, set up and looked after.',
    items: [
      'Setup for computers, printers, Wi-Fi, and networks',
      'Business email, accounts, and file sharing (Google Workspace, Microsoft 365)',
      'Help choosing phone, internet, and conference room systems, and coordinating with the provider or installer',
      'Ongoing tech support and troubleshooting',
      'Security basics: backups, passwords, and updates',
    ],
    examples: [
      'Setting up computers, printers, and shared files for a new six-person office',
      'Moving a business from personal Gmail to Google Workspace on its own domain',
      'Choosing a phone and conference room system and coordinating the provider',
    ],
    // Detailed breakdown, shown on the services page. Wording rule: we
    // choose, set up, configure, and coordinate. Wiring, mounting, and
    // physical installs are done by a licensed installer we coordinate with.
    detail: [
      {
        title: 'Computers and printers',
        items: [
          'Choosing and buying the right computers for the work',
          'Setting up new machines, moving files from old ones, and getting rid of the old ones safely',
          'Printers and scanners working from every computer and phone in the office',
          'Speeding up or cleaning up computers that have slowed down',
        ],
      },
      {
        title: 'Wi-Fi and internet',
        items: [
          'Choosing the right internet plan and provider for the office',
          'Wi-Fi that reaches every room, with a separate network for guests',
          'Setting up routers and network equipment, and coordinating any new wiring with a licensed installer',
        ],
      },
      {
        title: 'Email and accounts',
        items: [
          'Business email on your own domain (Google Workspace or Microsoft 365)',
          'Shared calendars, contacts, and file storage the whole office can use',
          'Adding and removing staff accounts as people come and go',
        ],
      },
      {
        title: 'Phone lines',
        items: [
          'Choosing a business phone service and moving your existing number over',
          'Setting up desk phones, the mobile app, voicemail, and call routing',
          'Main line, extensions, and after-hours greetings that make sense for how you work',
          'Coordinating any physical work with your provider or a licensed installer',
        ],
      },
      {
        title: 'TVs and conference rooms',
        items: [
          'Choosing screens, cameras, and speakers for a meeting room or lobby',
          'Screen sharing and video calls (Zoom, Teams, Google Meet) that work on the first try',
          'A lobby or waiting room TV showing what you want it to',
          'Coordinating mounting and wiring with a licensed installer',
        ],
      },
      {
        title: 'Backups, passwords, and updates',
        items: [
          'Automatic backups so a lost laptop or a bad click is not a disaster',
          'A password manager and two-step sign-in for the accounts that matter',
          'Keeping computers and software up to date without interrupting work',
        ],
      },
      {
        title: 'Ongoing support',
        items: [
          'One number to call when something stops working',
          'Remote fixes for quick problems, on-site visits when needed',
          'Hourly or a simple monthly plan, whichever fits',
        ],
      },
    ],
  },
  {
    slug: 'branding',
    title: 'Branding',
    lead: 'Simple, consistent identity work that matches the website.',
    items: [
      'Logos and business cards',
      'Simple brand kits: colors, type, and templates',
      'Email signatures and letterhead',
    ],
    examples: [
      'A logo, cards, and letterhead that match a new website',
      'Cleaning up an existing logo for print and web use',
    ],
  },
  {
    slug: 'computers-and-phones',
    title: 'Computers and phones',
    lead: 'The right devices for the work, ready to use on day one.',
    items: [
      'Help choosing and buying new computers and phones',
      'Setup, data transfer, and accounts on new devices',
    ],
    examples: [
      'Picking the right laptops for a small office and setting them up before the first day',
      'Moving everything from an old phone to a new one, accounts included',
    ],
  },
];

// Types of business that call. Plain categories, no industry jargon.
export const clients = [
  { title: 'Contractors and trades', text: 'Websites that show the work, plus office email and computers that just run.' },
  { title: 'Medical and dental offices', text: 'Reliable computers, printers, and Wi-Fi, with backups and passwords handled.' },
  { title: 'Law and accounting firms', text: 'Business email, file sharing, and a professional site clients can trust.' },
  { title: 'Real estate and property management', text: 'A fast site, a Google listing, and phones and email that work from anywhere.' },
  { title: 'Shops, restaurants, and salons', text: 'Hours, menus, booking links, and a site that looks right on a phone.' },
  { title: 'Nonprofits and churches', text: 'Simple sites and shared accounts a volunteer can keep up with.' },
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
    a: 'Yes. Most work happens on site, anywhere in Los Angeles County or Orange County. Quick fixes and website updates can be done remotely so you are not waiting on a visit.',
  },
  {
    q: 'How much does a website cost?',
    a: 'It is quoted as a fixed price after a short call about what you need, so you know the number before any work starts. Ongoing updates are billed by the hour or on a simple monthly plan.',
  },
  {
    q: 'How long does a website take?',
    a: 'Most small business sites launch two to four weeks after the first meeting. The biggest factor is how quickly photos and text come together on your side.',
  },
  {
    q: 'Can you fix what we already have?',
    a: 'Yes. Existing websites, email that stopped working, a printer nobody can reach, a slow computer. You do not need to start over to get help.',
  },
  {
    q: 'We are not technical. Is that a problem?',
    a: 'Not at all. Most clients are not. Everything gets explained in plain language, and you are never handed a manual or a support ticket.',
  },
  {
    q: 'What happens when something breaks later?',
    a: 'You call the same person who did the work. Support is available by the hour or on a monthly plan, whichever fits how often you need it.',
  },
];
