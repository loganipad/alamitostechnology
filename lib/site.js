// The one place that knows the business facts and the wording. Every page
// reads from here, so a change of status or copy is a single edit. The
// audience is people at home and small business owners who do not know the
// technical words:
// write the way you would explain it across a desk, and put the technical
// term in parentheses only when they may have heard it before.

export const site = {
  name: 'Alamitos Technology',

  // Logan chose on 2026-09-12 to show "LLC" everywhere the legal name
  // appears, ahead of the January 2027 filing (see README copy rules).
  llcActive: true,

  // Logan asked on 2026-09-12 to take his personal number off the site for
  // now. phoneLive false hides it everywhere and makes email the contact.
  phone: '562-343-3990',
  phoneHref: 'tel:+15623433990',
  smsHref: 'sms:+15623433990',
  phoneLive: false,

  // Shown on the contact page, the about page, the footer, and in the
  // structured data. Logan chose on 2026-09-12 to show it before the Google
  // Workspace mailbox exists; mail to it bounces until that is set up.
  email: 'contact@alamitostechnology.com',
  emailHref: 'mailto:contact@alamitostechnology.com',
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

  // Two people run the practice. Public pages say "the two of us" and do not
  // use either name. Do not add names, a title, or a bio.
  // Short label for the small uppercase eyebrows. The sentence form is base.
  place: 'Long Beach',
  city: 'Long Beach, California',
  base: 'Based out of Long Beach, California',
  area: 'Los Angeles County and Orange County',
};

export const legalName = site.llcActive ? `${site.name}, LLC` : site.name;

// Order matters: websites and office technology lead, devices come last
// and stay short. Logo and print work is not offered. Nothing here describes installation
// work (California treats phone, cable and camera installs as licensed
// contractor work) and nothing offers to buy or trade in used devices (that
// needs a secondhand dealer license first). Keep it that way.
export const services = [
  {
    slug: 'websites',
    title: 'Websites',
    lead: 'A website that looks right on a phone, is easy to find on Google, and is simple to keep current.',
    items: [
      'A new website, for a business or for yourself',
      'Fixing, updating, or refreshing the site you already have',
      'Your web address and email at your own name',
      'A Google listing so a business shows up when people search nearby',
      'Keeping the site online, backed up, and up to date',
    ],
    examples: [
      'A new five-page site for a contractor, with photos of the work and a way to get in touch',
      'A simple personal site, with a way for people to reach you',
      'Moving an old site somewhere reliable and fixing what broke along the way',
    ],
  },
  {
    slug: 'office-it',
    title: 'Home and office technology',
    lead: 'The computers, Wi-Fi, email, phones, and TVs a home or an office uses every day, set up and looked after.',
    // Shown as short groups on the services page. Two lines each, no more.
    // Wording rule: we choose and set up. The site does not mention wiring,
    // mounting, installs, or installers at all (Logan's call, 2026-09-12).
    detail: [
      {
        title: 'Computers and printers',
        items: [
          'Choosing, setting up, and moving your files over',
          'Printing that works from every computer and phone',
        ],
      },
      {
        title: 'Wi-Fi and internet',
        items: [
          'The right internet plan, and Wi-Fi that reaches every room',
          'Visitor Wi-Fi kept separate from everything else',
        ],
      },
      {
        title: 'Email and shared files',
        items: [
          'Email at your own name, not a free Gmail address',
          'Shared calendars and files for the household or the office',
        ],
      },
      {
        title: 'Phone lines',
        items: [
          'A business phone service that keeps your number',
          'Desk phones, the cell phone app, voicemail, and extensions set up',
        ],
      },
      {
        title: 'TVs and meeting rooms',
        items: [
          'Screens, cameras, and video calls that work on the first try',
          'A TV at home or in a waiting room, showing what you want it to show',
        ],
      },
      {
        title: 'Backups and support',
        items: [
          'Automatic backups, passwords, and updates handled',
          'Email us when something breaks',
        ],
      },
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
      'Setting up a new computer at home and moving your files over',
      'Picking laptops for a small office and setting them up before the first day',
      'Moving everything from an old phone to a new one, accounts included',
    ],
  },
  {
    slug: 'software-engineering',
    title: 'Software engineering',
    lead: 'Custom programs, website features, and AI tools that take repetitive work off your plate.',
    items: [
      'Custom programming for a task or tool your business needs',
      'Automating repetitive work with AI, like email sorting, forms, and reports',
      'Connecting the apps and accounts you already use so they work together',
      'Adding features to a website, like a calculator, a booking form, or a customer login',
    ],
    examples: [
      'A small tool that turns a weekly spreadsheet chore into one click',
      'An AI helper that drafts replies to the questions a business gets every day',
    ],
  },
];

// Current hourly rate. One flat rate for all IT work. Raise the number later.
// Do not say that on the site. Website development is always a fixed quote,
// never hourly.
export const rates = [
  {
    slug: 'it-work',
    title: 'IT work',
    amount: '$65',
    unit: 'an hour',
    lead: 'Getting something working again, setting something up, or changing how the home or office works.',
    items: [
      'A password, an email login, or an account you cannot get into',
      'A printer that stopped, or a computer that is slow',
      'Desktop computer repair, and Apple, iOS, and Windows help',
      'Office setup for a home or a small office',
      'Email and Microsoft 365, with shared files and calendars',
      'Computer hardware, chosen and set up',
      'Home networking, when Wi-Fi drops in a room or across the house',
      'A new computer, with files and accounts moved over',
      'Phones, a meeting room, or video calls',
      'A walkthrough so you can do it yourself next time',
    ],
  },
];

// Trip fee from downtown Long Beach. Within 7 miles of driving is a flat $5.
// Each mile of driving past that adds $1. A 12 mile drive is $10. Miles are
// the driving route from Long Beach Blvd and 3rd Street, not a straight line.
export const drive = {
  origin: 'the corner of Long Beach Boulevard and 3rd Street',
  // Downtown Long Beach, where Long Beach Boulevard meets 3rd Street.
  originLng: -118.1895,
  originLat: 33.7706,
  withinMiles: 7,
  withinDollars: 5,
  perMileDollars: 1,
};

export function driveFee(miles) {
  const extra = Math.max(0, miles - drive.withinMiles);
  return drive.withinDollars + extra * drive.perMileDollars;
}

// Everyday problems in the owner's own words. Shown on the home page.
export const problems = [
  'Our website looks old and does not work on phones.',
  'Nobody can get the printer to work.',
  'The Wi-Fi drops out at home, or in the back office.',
  'I still use a free Gmail address and want my own.',
  'The TV never connects.',
  'Something broke and I do not know who to ask.',
];

// Kinds of business. Homes and personal use are already covered in the
// service cards, so they are not repeated here.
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
    q: 'Do you come to the house or the office?',
    a: 'Yes. Most work happens at your home or office, across Los Angeles County and Orange County. Small fixes and website updates can be done remotely so you are not waiting on a visit.',
  },
  {
    q: 'Do you charge to drive out?',
    a: 'A drive within 7 miles of downtown Long Beach is $5. Each mile past that is $1. That is driving distance from the corner of Long Beach Boulevard and 3rd Street, not a straight line on the map.',
  },
  {
    q: 'How much does a website cost?',
    a: 'Website development is a fixed price, not an hourly rate. You get that number after a short conversation, before any work starts. A later change is priced before that work starts too.',
  },
  {
    q: 'What do you charge for support?',
    a: 'IT work is $65 an hour. That covers fixing what stopped working, office setup, email and Microsoft, computer hardware, and home networking. Website development is a fixed price instead.',
  },
  {
    q: 'How long does a website take?',
    a: 'Most websites are done two to four weeks after the first meeting. The biggest factor is how quickly the photos and words come together on your side.',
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
    q: 'Can you automate some of my work using AI?',
    a: 'Often, yes. Repetitive jobs like sorting email, filling in forms, writing first drafts, and moving numbers between spreadsheets can usually be handed to AI tools. We learn how you do the work today, set up something that fits, and show you how to use it.',
  },
  {
    q: 'Can you do some custom programming for me?',
    a: 'Yes. We build small custom tools, scripts, and website features for businesses and individuals, like a calculator, a booking form, or a program that connects two things you already use. Tell us what you are trying to do and you will see the price before any work begins.',
  },
  {
    q: 'What happens when something breaks later?',
    a: 'You email us, the same two people who did the work. Help is available by the hour or on a monthly plan, whichever fits how often you need it.',
  },
];
