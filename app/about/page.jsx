import Link from 'next/link';
import Mark from '../../components/Mark';
import { site } from '../../lib/site';

export const metadata = {
  alternates: { canonical: '/about' },
  title: 'About',
  description:
    'Alamitos Technology, LLC is run by Logan Thomas in Long Beach, California. One person, on site, for small businesses across Los Angeles and Orange County.',
};

export default function About() {
  return (
    <>
      <section className="page-head">
        <div className="wrap narrow">
          <p className="eyebrow">About</p>
          <h1>A small technology practice in Long Beach.</h1>
          <p className="lead">
            Alamitos Technology is run by {site.owner}, {site.ownerTitle.toLowerCase()}. The name comes from
            Alamitos Bay and Alamitos Avenue in Long Beach and Los Alamitos in Orange County, the two counties
            the business serves.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div>
            <p className="eyebrow">The idea</p>
            <h2>Most small businesses do not need an IT department. They need one good person.</h2>
          </div>
          <div className="prose">
            <p>
              Most of the owners we work with are busy, and many would rather not think about technology at
              all. They want their website to look right, their email to work, their computers to turn on,
              and one number to call when something breaks.
            </p>
            <p>
              That is the whole model. One person takes your call, comes to your office, does the work, and
              stays reachable afterward. Nothing gets handed to a help desk, and nothing gets explained in
              jargon.
            </p>
            <p>
              Because the same person builds the website and sets up the office, the pieces fit. Your web
              address, email, Google listing, computers, and accounts all get set up to work with each other,
              instead of by three companies who never talk.
            </p>
          </div>
        </div>
      </section>

      <section className="section quiet">
        <div className="wrap split">
          <div>
            <p className="eyebrow">Principal</p>
            <h2>{site.owner}</h2>
          </div>
          <div className="prose">
            <p>
              Logan builds websites and sets up office technology for small businesses in Los Angeles and
              Orange County, and lives in downtown Long Beach. He has built and now maintains the website and
              office setup for a Los Angeles construction management firm, and works with owners who prefer
              things explained plainly and done once.
            </p>
            <p>
              Reach him directly at <a href={site.phoneHref}>{site.phone}</a>
              {site.emailLive && (
                <>
                  {' '}
                  or <a href={`mailto:${site.email}`}>{site.email}</a>
                </>
              )}
              .
            </p>
          </div>
        </div>
      </section>

      <section className="section band">
        <div className="wrap about-mark">
          <Mark className="about-sun" reversed />
          <div>
            <p className="eyebrow on-dark">The mark</p>
            <p>
              A sun setting on the water, with its reflection reaching toward you. Long Beach faces the
              sunset, and so does the work: steady, calm, and finished by the end of the day.
            </p>
          </div>
        </div>
      </section>

      <section className="section cta">
        <div className="wrap narrow center">
          <h2>Talk to Logan.</h2>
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
