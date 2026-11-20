import Link from 'next/link';
import Cta from '../../components/Cta';
import DriveCalculator from '../../components/DriveCalculator';
import { drive, driveFee, rates, site } from '../../lib/site';

export const metadata = {
  alternates: { canonical: '/pricing' },
  title: 'Pricing',
  description:
    'Basic tech support is $35 an hour. IT work starts at $65 an hour. A drive within 7 miles of downtown Long Beach is $5, then $1 a mile. Miles are driving distance.',
};

export default function Pricing() {
  return (
    <>
      <section className="page-head">
        <div className="wrap narrow">
          <p className="eyebrow">Pricing</p>
          <h1>Straightforward hourly rates.</h1>
          <p className="lead">
            Basic tech support is $35 an hour. IT work starts at $65 an hour, and the rate depends on the job.
            You hear the number before any work begins.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="rates">
            {rates.map((rate) => (
              <article key={rate.slug} className="rate">
                <h2>{rate.title}</h2>
                <p className="price">
                  {rate.amount}
                  <span>{rate.unit}</span>
                </p>
                <p>{rate.lead}</p>
                <ul className="checklist">
                  {rate.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section quiet">
        <div className="wrap narrow prose">
          <p className="eyebrow">Driving out</p>
          <h2>A drive within {drive.withinMiles} miles is ${drive.withinDollars}.</h2>
          <p>
            That is driving distance, not a straight line on the map, and it is on top of the hourly rate.
            Each mile of driving past {drive.withinMiles} is ${drive.perMileDollars} more. The route starts at {drive.origin}.
          </p>
          <p>A 4 mile drive is ${driveFee(4)}. A 12 mile drive is ${driveFee(12)}.</p>
        </div>
      </section>

      <section className="section" id="calculator">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Calculator</p>
            <h2>Enter an address. See the drive fee.</h2>
            <p className="lead">
              Type a street and city in {site.area}, or click the map. The number is
              the driving route from {drive.origin}, not a straight line on the map.
            </p>
          </div>
          <DriveCalculator />
        </div>
      </section>

      <section className="section quiet">
        <div className="wrap narrow prose">
          <p className="eyebrow">Projects</p>
          <h2>Websites are quoted as one price.</h2>
          <p>
            A new website, or a full setup at home or in the office, is a fixed price for the whole project. The quote comes
            after a short conversation, before any work starts.
          </p>
          <p>
            <Link href="/services">See what the work includes.</Link>
          </p>
        </div>
      </section>

      <Cta
        title="Tell us what you need."
        lead="A sentence or two is enough to say whether it is basic support or a larger job, and what it might cost."
      />
    </>
  );
}
