import Link from 'next/link';
import Mark from './Mark';
import { site, areas } from '../lib/site';

export default function Footer() {
  const year = new Date().getFullYear();
  const [emailName, emailDomain] = site.email.split('@');
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <Mark className="footer-mark" reversed />
          <div className="wordmark on-dark">Alamitos Technology</div>
        </div>

        <div className="footer-col">
          <h2 className="eyebrow">Contact</h2>
          {site.emailLive && (
            <a href={site.emailHref} className="footer-email">
              {emailName}@<wbr />
              {emailDomain}
            </a>
          )}
          {site.phoneLive && <a href={site.phoneHref}>{site.phone}</a>}
          <p>
            {site.city}
            <br />
            Will respond within 1 full business day.
          </p>
        </div>

        <div className="footer-col footer-areas">
          <h2 className="eyebrow">Areas served</h2>
          <p>{areas.join(', ')}, and the rest of {site.area}.</p>
        </div>
      </div>
      <div className="wrap footer-legal">
        <p>
          <span>&copy; {year} {site.copyrightName}.</span>
          <Link href="/privacy">Privacy</Link>
        </p>
      </div>
    </footer>
  );
}
