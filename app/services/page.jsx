import Link from 'next/link';
import { site, services } from '../../lib/site';

export const metadata = {
  alternates: { canonical: '/services' },
  title: 'Services',
  description:
    'Websites, office technology, logos and cards, and help choosing computers and phones for small businesses in Los Angeles and Orange County.',
};

export default function Services() {
  return (
    <>
      <section className="page-head">
        <div className="wrap narrow">
          <p className="eyebrow">Services</p>
          <h1>Everything a small office needs to get its technology working.</h1>
          <p className="lead">
            Websites and office technology are the heart of the work. Logos, cards, and help with new devices
            round it out. Every job is handled by one person, at your office, at a price agreed before work
            starts.
          </p>
        </div>
      </section>

      {services.map((s, i) => (
        <section key={s.slug} id={s.slug} className={'section service' + (i % 2 ? ' quiet' : '')}>
          <div className="wrap split">
            <div>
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
            Websites and office setups are quoted as a fixed price for the project. Support after that is
            billed by the hour or on a simple monthly plan, whichever fits how often you need help. You will
            see the number before any work begins.
          </p>
          <p>
            For phone, internet, and meeting room systems, we help you choose the right equipment and
            provider and coordinate the work with them, so you never have to deal with the vendor yourself.
          </p>
        </div>
      </section>

      <section className="section cta">
        <div className="wrap narrow center">
          <h2>Not sure which of these you need?</h2>
          <p className="lead">Call and describe the problem. Sorting that out is part of the job.</p>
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
