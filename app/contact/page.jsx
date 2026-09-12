import ContactForm from '../../components/ContactForm';
import { site } from '../../lib/site';

export const metadata = {
  title: 'Contact',
  description: `Call ${site.phone} or send a message. Alamitos Technology serves Los Angeles County and Orange County from Long Beach.`,
};

export default function Contact() {
  const hasForm = Boolean(site.staticFormsKey);
  return (
    <>
      <section className="page-head">
        <div className="wrap narrow">
          <p className="eyebrow">Contact</p>
          <h1>The fastest way to reach us is to call.</h1>
          <p className="lead">
            Describe what you need in a sentence or two. You will get a straight answer about whether we can
            help and what it might cost.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap split contact-grid">
          <div className="contact-card">
            <p className="eyebrow">Phone</p>
            <a href={site.phoneHref} className="contact-big">
              {site.phone}
            </a>
            <p>Calls and texts. If it goes to voicemail, leave your name and number and you will hear back the same business day.</p>

            {site.emailLive && (
              <>
                <p className="eyebrow">Email</p>
                <a href={`mailto:${site.email}`} className="contact-mid">
                  {site.email}
                </a>
              </>
            )}

            <p className="eyebrow">Service area</p>
            <p>
              Based in {site.base}.
              <br />
              On-site work across {site.area}.
            </p>

            <p className="eyebrow">Hours</p>
            <p>Monday to Friday, 9 am to 6 pm. Evenings and weekends by arrangement.</p>
          </div>

          <div>
            {hasForm ? (
              <>
                <p className="eyebrow">Or send a message</p>
                <ContactForm />
              </>
            ) : (
              <div className="contact-note">
                <p className="eyebrow">Prefer to write?</p>
                <p>
                  Send a text to <a href="sms:+15623433990">{site.phone}</a> with your name, your business,
                  and what you need. Texts are answered as quickly as calls.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
