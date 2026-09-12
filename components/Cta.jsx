import Link from 'next/link';
import { site } from '../lib/site';

// The closing band on the home, services, and about pages. One primary
// action (phone while public, otherwise email) and a link to the contact page.
export default function Cta({ title, lead, contactLabel = 'Contact page' }) {
  const primary = site.phoneLive
    ? { href: site.phoneHref, label: `Call ${site.phone}` }
    : { href: site.emailHref, label: 'Send an email' };
  return (
    <section className="section cta">
      <div className="wrap narrow center">
        <h2>{title}</h2>
        {lead && <p className="lead">{lead}</p>}
        <div className="actions center">
          <a href={primary.href} className="btn btn-primary btn-lg">
            {primary.label}
          </a>
          <Link href="/contact" className="btn btn-ghost btn-lg">
            {contactLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
