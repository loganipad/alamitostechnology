import Link from 'next/link';
import Cta from '../../components/Cta';
import { drive, rates, services, site } from '../../lib/site';

export const metadata = {
  alternates: { canonical: '/services' },
  title: 'Services',
  description:
    `Websites, home and office technology, and help choosing computers and phones for homes and small businesses in ${site.area}.`,
};

export default function Services() {
  return (
    <>
      <section className="page-head">
        <div className="wrap narrow">
          <p className="eyebrow">Services</p>
          <h1>Technology that works at home, and in a small office.</h1>
          <p className="lead">
            Websites and home technology are the heart of the work, along with the technology an office runs
            on. Help choosing and setting up computers and phones rounds it out. The two of us handle every
            job, at your home or office, at a price agreed before work starts.
          </p>
        </div>
      </section>

      {services.map((s, i) => (
        <section key={s.slug} id={s.slug} className={'section service' + (i % 2 ? ' quiet' : '') + (s.detail ? ' service-stack' : '')}>
          <div className={s.detail ? 'wrap' : 'wrap split'}>
            <div className="service-intro">
              <p className="eyebrow">0{i + 1}</p>
              <h2>{s.title}</h2>
              <p className="lead">{s.lead}</p>
            </div>
            <div>
              {s.items && (
                <ul className="checklist">
                  {s.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              )}
              {s.detail && (
                <div className="detail">
                  {s.detail.map((d) => (
                    <div key={d.title} className="detail-group">
                      <h3>{d.title}</h3>
                      <ul>
                        {d.items.map((it) => (
                          <li key={it}>{it}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
              {s.examples && (
                <div className="examples">
                  <p className="eyebrow">For example</p>
                  <ul>
                    {s.examples.map((ex) => (
                      <li key={ex}>{ex}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </section>
      ))}

      <section className="section band">
        <div className="wrap narrow">
          <p className="eyebrow on-dark">Good to know</p>
          <h2>How pricing works</h2>
          <p>
            Basic tech support is {rates[0].amount} {rates[0].unit}. IT work starts at {rates[1].amount} an hour,
            and the rate depends on the job. Websites and home or office setups are quoted as a fixed price for the
            project. A drive within {drive.withinMiles} miles of downtown Long Beach is ${drive.withinDollars},
            then ${drive.perMileDollars} a mile. Miles are driving distance, not a straight line. You
            will see the number before any work begins.{' '}
            <Link href="/pricing">See the general rates.</Link>
          </p>
          <p>
            For phone, internet, and meeting room systems, we help you choose the right equipment and
            provider and deal with them on your behalf, so you never have to.
          </p>
        </div>
      </section>

      <Cta
        title="Not sure which of these you need?"
        lead="Describe the problem in your own words. Sorting that out is part of the job."
      />
    </>
  );
}
