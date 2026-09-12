import ContactForm from '../../components/ContactForm';
import { site, areas } from '../../lib/site';

export const metadata = {
  alternates: { canonical: '/contact' },
  title: 'Contact',
  description: `Email ${site.email}. Alamitos Technology serves Los Angeles County and Orange County from Long Beach.`,
};

export default function Contact() {
  const hasForm = Boolean(site.staticFormsKey);
  return (
    <>
      <section className="page-head">
        <div className="wrap narrow">
          <p className="eyebrow">Contact</p>
          <h1>{site.phoneLive ? 'The fastest way to reach us is to call.' : 'Send an email. You will hear back within a business day.'}</h1>
          <p className="lead">
            Describe what you need in a sentence or two. You will get a straight answer about whether we can
            help and what it might cost.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap split contact-grid">
          <div className="contact-card">
            {site.emailLive && (
              <>
                <p className="eyebrow">Email</p>
                <a href={site.emailHref} className="contact-big contact-email">
                  {site.email}
                </a>
                <p>Write in your own words. No need for the technical terms. Replies come within one business day.</p>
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

            <p className="eyebrow">Service area</p>
            <p>
              Based in {site.base}. On-site work across {site.area}, including {areas.slice(0, 8).join(', ')}, and nearby cities.
            </p>

            <p className="eyebrow">Hours</p>
            <p>Monday to Friday, 9 am to 6 pm. Evenings and weekends by arrangement.</p>
          </div>

          <div>
            {hasForm ? (
              <>
                <p className="eyebrow">Or send a message here</p>
                <ContactForm />
              </>
            ) : (
              <div className="contact-note">
                <p className="eyebrow">What to put in the email</p>
                <p>
                  Your name, your business, and what you need. That is all. If you have a website already,
                  include the address.
                </p>
              </div>
            )}

            <div className="next-steps">
              <p className="eyebrow">What happens next</p>
              <ol className="mini-steps">
                <li>A short reply, in plain language, about what you need.</li>
                <li>A visit to your office to look at what you have, if the job needs one.</li>
                <li>A fixed price in writing before any work starts.</li>
                <li>The work, done by the same person you first spoke with.</li>
              </ol>

              <p className="eyebrow">Helpful to have ready</p>
              <ul className="mini-list">
                <li>Your current website address, if you have one</li>
                <li>Who you pay for your web address and email, if you know</li>
                <li>How many people and computers are in the office</li>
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
