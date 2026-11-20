import Link from 'next/link';
import ContactForm from '../../components/ContactForm';
import { drive, site } from '../../lib/site';

export const metadata = {
  alternates: { canonical: '/contact' },
  title: 'Contact',
  description: `Email ${site.email}. Alamitos Technology comes to homes and offices across ${site.area}. ${site.base}.`,
};

export default function Contact() {
  const hasForm = Boolean(site.staticFormsKey);
  return (
    <>
      <section className="page-head">
        <div className="wrap narrow">
          <p className="eyebrow">Contact</p>
          <h1>{site.phoneLive ? 'The fastest way to reach us is to call.' : 'Send an email.'}</h1>
          <p className="lead">
            You will hear back within one full business day, with a straight answer about whether we can
            help and what it might cost.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="contact-top">
            <div className="contact-card">
              {site.emailLive && (
                <>
                  <p className="eyebrow">Email</p>
                  <a href={site.emailHref} className="contact-big contact-email">
                    {site.email.split('@')[0]}@<wbr />
                    {site.email.split('@')[1]}
                  </a>
                  <p>Write in your own words. No need for the technical terms.</p>
                </>
              )}

              {site.phoneLive && (
                <>
                  <p className="eyebrow">Phone</p>
                  <a href={site.phoneHref} className="contact-big">
                    {site.phone}
                  </a>
                  <p>Call or text. If it goes to voicemail, leave your name and number and you will hear back the same business day.</p>
                </>
              )}
            </div>

            {hasForm ? (
              <div>
                <p className="eyebrow">Or send a message here</p>
                <ContactForm />
              </div>
            ) : (
              <div className="contact-note">
                <p className="eyebrow">What to put in the email</p>
                <p>
                  Your name, and what you need. A business name if you have one. That is all. If you have a website already,
                  include the address.
                </p>
              </div>
            )}
          </div>

          <div className="contact-facts">
            <div>
              <p className="eyebrow">Service area</p>
              <p>
                {site.base}. We come to homes and offices across {site.area}.
              </p>
            </div>
            <div>
              <p className="eyebrow">Drive fee</p>
              <p>
                A drive within {drive.withinMiles} miles is ${drive.withinDollars}. Each mile of driving past
                that is ${drive.perMileDollars}.{' '}
                <Link href="/pricing#calculator">Check an address.</Link>
              </p>
            </div>
            <div>
              <p className="eyebrow">Reply time</p>
              <p>Within one full business day.</p>
            </div>
          </div>

          <div className="contact-follow">
            <div>
              <p className="eyebrow">What happens next</p>
              <ol className="mini-steps">
                <li>A short reply, in plain language, about what you need.</li>
                <li>A visit to your home or office to look at what you have, if the job needs one.</li>
                <li>A price in writing before any work starts.</li>
                <li>The two of us finish the work, and you write to us if something changes.</li>
              </ol>
            </div>
            <div>
              <p className="eyebrow">Helpful to have ready</p>
              <ul className="mini-list">
                <li>Your current website address, if you have one</li>
                <li>Who you pay for your web address and email, if you know</li>
                <li>How many people and computers, at home or in the office</li>
                <li>What is not working, or what you want to build</li>
              </ul>
              <p className="small">None of this is required. A short email with none of it is fine.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
