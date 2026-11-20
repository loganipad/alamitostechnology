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
            {site.base}
            <br />
            Will respond within 1 full business day.
          </p>
        </div>

        <div className="footer-col">
          <h2 className="eyebrow">Pages</h2>
          <Link href="/services">Services</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/privacy">Privacy</Link>
        </div>

        <div className="footer-col footer-areas">
          <h2 className="eyebrow">Areas served</h2>
          <p>{areas.join(', ')}, and the rest of {site.area}.</p>
        </div>
      </div>
      <div className="wrap footer-legal">
        <p>
          &copy; {year} {site.copyrightName}. {site.base}.
        </p>
      </div>
    </footer>
  );
}
