import Mark from '../../components/Mark';
import Cta from '../../components/Cta';
import { site } from '../../lib/site';

export const metadata = {
  alternates: { canonical: '/about' },
  title: 'About',
  description:
    'Alamitos Technology, LLC is run by Logan Thomas, based out of Long Beach, California, for small businesses across Los Angeles County and Orange County.',
};

export default function About() {
  return (
    <>
      <section className="page-head">
        <div className="wrap narrow">
          <p className="eyebrow">About</p>
          <h1>A small technology practice in Long Beach.</h1>
          <p className="lead">
            Alamitos Technology is run by {site.owner}, based out of Long Beach, California. The name comes from
            Alamitos Bay and Alamitos Avenue in Long Beach, and from the city of Los Alamitos in Orange
            County, a nod to both counties the business serves.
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
              That is the whole model. One person reads your email, comes to your office, does the work, and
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
              Logan lives in downtown Long Beach and works with small businesses across Los Angeles County
              and Orange County. He builds their websites and sets up the technology their offices run on. His
              recent work includes the website and full office setup for a construction management firm in
              Los Angeles. Most of his clients are owners who want things explained plainly and done once.
            </p>
            <p>
              Reach him at{' '}
              {site.emailLive && <a href={site.emailHref}>{site.email}</a>}
              {site.emailLive && site.phoneLive && ' or '}
              {site.phoneLive && <a href={site.phoneHref}>{site.phone}</a>}.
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
              The logo is a sun setting over the water, with its reflection on the surface below. It is the
              view from Long Beach at the end of the day, and it stands for how the work should feel: calm,
              steady, and finished.
            </p>
          </div>
        </div>
      </section>

      <Cta title="Talk to Logan." />
    </>
  );
}
