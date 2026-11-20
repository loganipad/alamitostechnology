import Link from 'next/link';
import Cta from '../../components/Cta';
import { site, services } from '../../lib/site';

export const metadata = {
  alternates: { canonical: '/about' },
  title: 'About',
  description:
    `Alamitos Technology helps people at home and small businesses in ${site.area} with websites and technology. ${site.base}.`,
};

export default function About() {
  return (
    <>
      <section className="page-head">
        <div className="wrap narrow">
          <p className="eyebrow">About</p>
          <h1>A small technology practice, based out of Long Beach.</h1>
          <p className="lead">
            {site.name} helps people at home and small businesses in {site.area} get their websites and
            technology working, and keep them working. The name comes from Alamitos Bay and Alamitos Avenue in Long
            Beach, and from the city of Los Alamitos in Orange County.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div>
            <p className="eyebrow">The idea</p>
            <h2>Most people do not need an IT department.</h2>
          </div>
          <div className="prose">
            <p>
              They need the work done, explained in plain language, and finished. You send an email. You get
              a straight answer, a price before anything starts, and the work itself. Nothing is handed to a
              help desk.
            </p>
            <p>
              That is true for a house and for a small business. The website, the email, the computers, and
              the accounts are set up to work together, instead of by three companies who never talk.
            </p>
          </div>
        </div>
      </section>

      <section className="section quiet">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">The work</p>
            <h2>Websites, home and office technology, and computers and phones.</h2>
            <p className="lead">That is the practice. Most clients start with one and add the others later.</p>
          </div>
          <div className="cards">
            {services.map((service) => (
              <Link key={service.slug} href={`/services#${service.slug}`} className="card">
                <h3>{service.title}</h3>
                <p>{service.lead}</p>
                <span className="card-more">Details</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div>
            <p className="eyebrow">Who</p>
            <h2>{site.ownerFirst} and {site.partnerFirst}.</h2>
          </div>
          <div className="prose">
            <p>
              Alamitos Technology is the two of us, based out of Long Beach. We work with people at home and
              with small businesses across {site.area}. Recent work includes the website and full office setup for a construction
              management firm in Los Angeles.
            </p>
            <p>
              Write to <a href={site.emailHref}>{site.email}</a>. You will hear back within one full business
              day.
            </p>
          </div>
        </div>
      </section>

      <Cta
        title="Tell us what you need."
        lead="A sentence or two is enough. You will get a straight answer about whether we can help and what it might cost."
      />
    </>
  );
}
