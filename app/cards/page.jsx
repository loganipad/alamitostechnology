import { legalName, site } from '../../lib/site';

export const metadata = {
  title: 'Business cards',
  robots: { index: false, follow: false },
  alternates: { canonical: '/cards' },
};

const domain = 'alamitostechnology.com';

export default function Cards() {
  return (
    <section className="card-studio">
      <div className="wrap">
        <p className="eyebrow">Print</p>
        <h1>Three business cards.</h1>
        <p className="lead card-studio-lead">
          Each one is 3.5 by 2 inches, the standard US size. They use the public facts only:
          the palm, {legalName}, {site.city}, and {site.email}. The phone stays off, the same as the website.
        </p>

        <ol className="card-list">
          <li>
            <figure>
              <div className="card-scale">
              <article className="bc bc-paper" aria-label="Paper, a cream card with the wordmark and a short line of work">
                <div className="bc-paper-top">
                  <img src="/palm-logo.png" alt="" width="512" height="512" />
                  <div>
                    <p className="bc-word">Alamitos Technology</p>
                    <p className="bc-llc">LLC</p>
                  </div>
                </div>
                <p className="bc-paper-line">Websites, computers, and Wi-Fi for your home or office.</p>
                <div className="bc-paper-foot">
                  <p>{site.email}</p>
                  <p>{domain}</p>
                  <p>{site.city}</p>
                </div>
              </article>
              </div>
              <figcaption>
                <strong>Paper.</strong> The website, shrunk to a card. Cream ground, trunk rule, letterspaced name.
              </figcaption>
            </figure>
          </li>

          <li>
            <figure>
              <div className="card-scale">
              <article className="bc bc-field" aria-label="Field, a dark green card with a large name and the palm">
                <div className="bc-field-copy">
                  <p className="bc-place">Long Beach</p>
                  <p className="bc-name">
                    Alamitos
                    <br />
                    Technology
                  </p>
                  <p className="bc-rule" aria-hidden="true" />
                  <p className="bc-meta">{site.email}</p>
                  <p className="bc-meta">{domain}</p>
                </div>
                <img src="/palm-logo.png" alt="" width="512" height="512" />
              </article>
              </div>
              <figcaption>
                <strong>Field.</strong> The name does the work. Deep frond green, with the palm at the right.
              </figcaption>
            </figure>
          </li>

          <li>
            <figure>
              <div className="card-scale">
              <article className="bc bc-band" aria-label="Band, a split card with the palm in a green column">
                <div className="bc-band-mark">
                  <img src="/palm-logo.png" alt="" width="512" height="512" />
                </div>
                <div className="bc-band-copy">
                  <p className="bc-word">Alamitos Technology</p>
                  <p className="bc-band-line">Websites and technology for home and office.</p>
                  <p className="bc-meta">{site.email}</p>
                  <p className="bc-meta">{domain}</p>
                  <p className="bc-meta">{site.city}</p>
                </div>
              </article>
              </div>
              <figcaption>
                <strong>Band.</strong> A green column holds the palm. The contact lines sit on the cream side.
              </figcaption>
            </figure>
          </li>
        </ol>
      </div>
    </section>
  );
}
