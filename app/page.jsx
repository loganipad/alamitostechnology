import Link from 'next/link';
import Mark from '../components/Mark';
import { site, services, clients, faq, problems } from '../lib/site';

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-text">
            <p className="eyebrow">Long Beach, California</p>
            <h1>Technology that works, from one person who handles all of it.</h1>
            <p className="lead">
              Alamitos Technology helps small businesses in Los Angeles and Orange County get their websites
              and office technology working and keep them working. We come to you, explain things in plain
              language, and take care of the details so you can get back to running your business.
            </p>
            <p className="reassure">
              You do not need to know the technical words. Just tell us what is not working.
            </p>
            <div className="actions">
              <a href={site.phoneHref} className="btn btn-primary btn-lg">
                Call or text {site.phone}
              </a>
              <Link href="/services" className="btn btn-ghost btn-lg">
                See what we do
              </Link>
            </div>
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
            We fix all of that. Call, describe the problem in your own words, and we take it from there.
          </p>
        </div>
      </section>

      <section className="section" id="services">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">What we do</p>
            <h2>Websites, and the technology an office runs on.</h2>
            <p className="lead">Four things we do. Most clients start with one and add the others later.</p>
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
            <h2>Three steps, no handoffs.</h2>
          </div>
          <ol className="steps">
            <li>
              <span className="step-num">1</span>
              <h3>Call</h3>
              <p>
                Tell us what is not working, or what you want to build, in your own words. You get a straight
                answer on whether we can help and roughly what it will cost.
              </p>
            </li>
            <li>
              <span className="step-num">2</span>
              <h3>Visit</h3>
              <p>
                We come to your office, look at what you have, and agree on a plan and a price before any
                work starts.
              </p>
            </li>
            <li>
              <span className="step-num">3</span>
              <h3>Done, and kept that way</h3>
              <p>
                The work gets finished by the same person you first spoke with. Afterward you have one number
                to call when anything changes.
              </p>
            </li>
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div>
            <p className="eyebrow">Why Alamitos</p>
            <h2>One accountable person, start to finish.</h2>
          </div>
          <ul className="reasons">
            <li>
              <h3>No call centers</h3>
              <p>You talk to the person doing the work, every time. No tickets, no queue, no handoffs.</p>
            </li>
            <li>
              <h3>On site, in plain language</h3>
              <p>
                We work at your office and explain things the way you would explain them to a friend. You
                will always know what was done and why.
              </p>
            </li>
            <li>
              <h3>Website and office tech from the same hands</h3>
              <p>
                When the same person builds your website and sets up your email, computers, and accounts,
                everything fits together and nothing falls between two vendors.
              </p>
            </li>
          </ul>
        </div>
      </section>

      <section className="section quiet">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Who we help</p>
            <h2>Small offices that want one person to call.</h2>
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
            A new website, business email, and the office technology behind it: computers, a conference room
            system, and phones chosen and coordinated so the whole office works together and the owner has one
            person to call.
          </p>
        </div>
      </section>

      <section className="section quiet">
        <div className="wrap split">
          <div>
            <p className="eyebrow">Common questions</p>
            <h2>Before you call.</h2>
            <p className="lead">Short answers to what most owners ask first.</p>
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

      <section className="section cta">
        <div className="wrap narrow center">
          <h2>Start with a call.</h2>
          <p className="lead">
            Serving {site.area}. Most questions get a clear answer in the first conversation.
          </p>
          <div className="actions center">
            <a href={site.phoneHref} className="btn btn-primary">
              Call {site.phone}
            </a>
            <Link href="/contact" className="btn btn-ghost">
              Send a message
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
