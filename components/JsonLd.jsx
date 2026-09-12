import { site, areas, legalName } from '../lib/site';

// LocalBusiness structured data for local search. City and region only,
// never a street address (the business runs from home and the address is
// deliberately unpublished). Email is included only once the mailbox works.
export default function JsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: site.name,
    legalName,
    url: site.url,
    telephone: '+1-562-343-3990',
    ...(site.emailLive ? { email: site.email } : {}),
    image: `${site.url}/og.png`,
    logo: `${site.url}/alamitos-mark.png`,
    description:
      'Websites and office technology for small businesses in Los Angeles County and Orange County. One person, on site, in plain language.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Long Beach',
      addressRegion: 'CA',
      addressCountry: 'US',
    },
    areaServed: areas.map((a) => ({ '@type': 'City', name: a })),
    founder: { '@type': 'Person', name: site.owner, jobTitle: site.ownerTitle },
    priceRange: '$$',
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '18:00',
    },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
