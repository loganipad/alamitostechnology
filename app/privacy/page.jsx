import { site, legalName } from '../../lib/site';

export const metadata = { title: 'Privacy', alternates: { canonical: '/privacy' } };

export default function Privacy() {
  return (
    <section className="section">
      <div className="wrap narrow prose">
        <p className="eyebrow">Privacy</p>
        <h1>What this site collects, and what it does not.</h1>
        <p>
          This website does not use advertising cookies, analytics trackers, or embedded social media. Our
          hosting provider keeps ordinary server logs (page requested, time, and IP address) for security and
          troubleshooting.
        </p>
        <p>
          If you send a message through the contact form, the name, phone number, email, and message you enter
          are delivered to us by a form service and used only to reply to you. They are not sold or shared for
          marketing.
        </p>
        <p>
          To ask what we hold about you or to have it deleted, email <a href={site.emailHref}>{site.email}</a>.
        </p>
        <p className="small">{legalName}, {site.base}.</p>
      </div>
    </section>
  );
}
