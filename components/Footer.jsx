import Link from 'next/link';
import Mark from './Mark';
import { site, legalName } from '../lib/site';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <Mark className="footer-mark" reversed />
          <div className="wordmark on-dark">Alamitos Technology</div>
          {site.llcActive && <div className="llc">LLC</div>}
        </div>

        <div className="footer-col">
          <h2 className="eyebrow">Contact</h2>
          <a href={site.phoneHref}>{site.phone}</a>
          {site.emailLive && <a href={`mailto:${site.email}`}>{site.email}</a>}
          <p>
            {site.base}
            <br />
            Serving {site.area}
          </p>
        </div>

        <div className="footer-col">
          <h2 className="eyebrow">Pages</h2>
          <Link href="/services">Services</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/privacy">Privacy</Link>
        </div>
      </div>
      <div className="wrap footer-legal">
        <p>
          &copy; {year} {legalName}. {site.base}.
        </p>
      </div>
    </footer>
  );
}
