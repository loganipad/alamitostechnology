import Link from 'next/link';
import Mark from './Mark';
import { site, areas } from '../lib/site';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <Mark className="footer-mark" reversed />
          <div className="wordmark on-dark">Alamitos Technology</div>
          <p className="footer-tag">One person, on site, in plain language.</p>
        </div>

        <div className="footer-col">
          <h2 className="eyebrow">Contact</h2>
          <a href={site.phoneHref}>{site.phone}</a>
          {site.emailLive && <a href={`mailto:${site.email}`}>{site.email}</a>}
          <p>
            {site.base}
            <br />
            Monday to Friday, 9 am to 6 pm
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
