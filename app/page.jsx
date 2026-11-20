import Link from 'next/link';
import Mark from '../components/Mark';
import Cta from '../components/Cta';
import { site, services, clients, faq, problems } from '../lib/site';

export default function Home() {
  const primary = site.phoneLive
    ? { href: site.phoneHref, label: `Call or text ${site.phone}` }
    : { href: site.emailHref, label: 'Send an email' };

  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-text">
            <p className="eyebrow">{site.place}</p>
            <h1>Technology that works, handled by {site.ownerFirst} and {site.partnerFirst}.</h1>
            <p className="lead">
              {site.base}, Alamitos Technology helps people at home and small businesses in {site.area} get
              their websites and technology working and keep them working. We come to you, explain things in
              plain language, and take care of the details so you can get back to what you were doing.
            </p>
            <p className="reassure">
              You do not need to know the technical words. Just tell us what is not working.
            </p>
            <div className="actions">
              <a href={primary.href} className="btn btn-primary btn-lg">
                {primary.label}
              </a>
              <Link href="/services" className="btn btn-ghost btn-lg">
                See what we do
              </Link>
            </div>
            {!site.phoneLive && site.emailLive && (
              <p className="hero-email">
                <a href={site.emailHref}>{site.email}</a>
              </p>
            )}
          </div>
          <div className="hero-mark" aria-hidden="true">
            <Mark className="hero-sun" title="" />
          </div>
        </div>
      </section>

      <section className="section problems-band">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Sound familiar?</p>
            <h2>Things we hear every week.</h2>
          </div>
          <ul className="problems">
            {problems.map((t) => (
              <li key={t}>
                <span className="quote-mark" aria-hidden="true">&ldquo;</span>
                {t}
              </li>
            ))}
          </ul>
          <p className="problems-answer">
            We fix all of that. Describe the problem in your own words, and we take it from there.
          </p>
        </div>
      </section>

      <section className="section" id="services">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">What we do</p>
            <h2>Websites, and the technology a home or office runs on.</h2>
            <p className="lead">Three things we do. Most clients start with one and add the others later.</p>
          </div>
          <div className="cards">
            {services.map((s) => (
              <Link key={s.slug} href={`/services#${s.slug}`} className="card">
                <h3>{s.title}</h3>
                <p>{s.lead}</p>
                <span className="card-more">Details</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section band">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow on-dark">How it works</p>
            <h2>Three steps, and you stay with us.</h2>
          </div>
          <ol className="steps">
            <li>
              <span className="step-num">1</span>
              <h3>Get in touch</h3>
              <p>
                Tell us what is not working, or what you want to build, in your own words. You get a straight
                answer on whether we can help and roughly what it will cost.
              </p>
            </li>
            <li>
              <span className="step-num">2</span>
              <h3>Visit</h3>
              <p>
                We come to your home or office, look at what you have, and agree on a plan and a price before any
                work starts.
              </p>
            </li>
            <li>
              <span className="step-num">3</span>
              <h3>Done, and kept that way</h3>
              <p>
                We finish the work ourselves. Afterward you write to the two of us when anything changes.
              </p>
            </li>
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div>
            <p className="eyebrow">Why Alamitos</p>
            <h2>Two people, start to finish.</h2>
          </div>
          <ul className="reasons">
            <li>
              <h3>No call centers</h3>
              <p>You talk to {site.ownerFirst} or {site.partnerFirst}, every time. No tickets, no queue, and no one else in the middle.</p>
            </li>
            <li>
              <h3>On site, in plain language</h3>
              <p>
                We work at your home or office and explain things the way you would explain them to a friend. You
                will always know what was done and why.
              </p>
            </li>
            <li>
              <h3>Website and technology from the same practice</h3>
              <p>
                We build your website and set up your email, computers, and accounts. Everything fits
                together, and nothing falls between two vendors.
              </p>
            </li>
          </ul>
        </div>
      </section>

      <section className="section quiet">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Who we help</p>
            <h2>Homes, personal use, and small offices.</h2>
          </div>
          <ul className="clients">
            {clients.map((c) => (
              <li key={c.title}>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap narrow">
          <p className="eyebrow">Recent work</p>
          <h2>A construction management firm in Los Angeles</h2>
          <p>
            A new website, business email, and the office technology behind it: computers, a meeting room
            system, and phones chosen and set up so the whole office works together. When something changes,
            the owner writes to us.
          </p>
        </div>
      </section>

      <section className="section quiet">
        <div className="wrap split">
          <div>
            <p className="eyebrow">Common questions</p>
            <h2>Before you get in touch.</h2>
            <p className="lead">Short answers to what people ask first.</p>
          </div>
          <div className="faq">
            {faq.map((f) => (
              <details key={f.q} className="faq-item">
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Cta
        title="Start with an email."
        lead={`Serving ${site.area}. Most questions get a clear answer in the first reply.`}
      />
    </>
  );
}
