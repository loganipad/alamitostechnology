import Link from 'next/link';
import Cta from '../../components/Cta';
import DriveCalculator from '../../components/DriveCalculator';
import { drive, driveFee, rates, site } from '../../lib/site';

export const metadata = {
  alternates: { canonical: '/pricing' },
  title: 'Pricing',
  description:
    'Basic tech support is $35 an hour. IT work is $65 an hour. Website development is a fixed quote. A drive within 7 miles of downtown Long Beach is $5, then $1 a mile.',
};

export default function Pricing() {
  return (
    <>
      <section className="page-head">
        <div className="wrap narrow">
          <p className="eyebrow">Pricing</p>
          <h1>Straightforward hourly rates.</h1>
          <p className="lead">
            Basic tech support is {rates[0].amount} {rates[0].unit}. IT work is {rates[1].amount} {rates[1].unit}.
            Both rates are flat. If a support visit turns into setup work, we stop and tell you the higher rate
            before continuing. Website development is a fixed quote, not an hourly rate.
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
              the driving route from {drive.origin}, not a straight line on the map. The calculator
              gives an estimate of the drive fee.
            </p>
          </div>
          <DriveCalculator />
        </div>
      </section>

      <section className="section quiet">
        <div className="wrap narrow prose">
          <p className="eyebrow">Projects</p>
          <h2>A website is one fixed price.</h2>
          <p>
            Website development is never billed by the hour. The quote covers the whole site and comes after a
            short conversation, before any work starts. A full setup of a home or office is quoted the same way
            when the job is too large for a single hourly visit.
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
