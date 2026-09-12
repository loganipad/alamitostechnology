// The one place that knows the business facts. Every page reads from here,
// so a change of status (mailbox live, LLC formed, site launched) is a single
// edit. See README.md for the launch checklist that walks these flags.

export const site = {
  name: 'Alamitos Technology',

  // Flip to true on or after January 1, 2027, once the Secretary of State
  // has accepted the Articles. Until then the site must not say "LLC".
  llcActive: false,

  phone: '562-343-3990',
  phoneHref: 'tel:+15623433990',

  // The mailbox does not exist yet (Google Workspace setup pending), so mail
  // to it bounces. Flip emailLive once it works; the address is then shown
  // on the contact page, in the footer, and as the form's fallback.
  email: 'logan@alamitostechnology.com',
  emailLive: false,

  // Static Forms delivers the contact form. Register at staticforms.dev with
  // the address that should receive enquiries and paste the key here. While
  // empty, the contact page shows the phone only and no form is rendered.
  staticFormsKey: '',

  // Search engines are told to stay away until this is true. Flip at launch.
  indexable: false,

  url: 'https://alamitostechnology.com',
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
  },
  {
    slug: 'computers-and-phones',
    title: 'Computers and phones',
    lead: 'The right devices for the work, ready to use on day one.',
    items: [
      'Help choosing and buying new computers and phones',
      'Setup, data transfer, and accounts on new devices',
    ],
  },
];
