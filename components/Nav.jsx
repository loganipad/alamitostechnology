'use client';

import { useRef } from 'react';
import Link from 'next/link';
import Mark from './Mark';
import { site } from '../lib/site';

const links = [
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

// The small-screen menu is a native details element, so it opens without
// JavaScript; the only enhancement is closing it once a route is chosen.
export default function Nav() {
  const menuRef = useRef(null);
  const closeMenu = () => menuRef.current?.removeAttribute('open');

  return (
    <header className="nav">
      <div className="wrap nav-row">
        <Link href="/" className="brand" onClick={closeMenu}>
          <Mark className="brand-mark" />
          <span className="wordmark">Alamitos Technology</span>
        </Link>

        <nav className="navlinks" aria-label="Main">
          {links.map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="navside">
          <a href={site.phoneHref} className="btn btn-primary btn-sm nav-call">
            {site.phone}
          </a>
          <details className="menu" ref={menuRef}>
            <summary aria-label="Menu">
              <span className="mo">Menu</span>
              <span className="mc">Close</span>
            </summary>
            <div className="menu-panel">
              {links.map((l) => (
                <Link key={l.href} href={l.href} onClick={closeMenu}>
                  {l.label}
                </Link>
              ))}
              <a href={site.phoneHref} onClick={closeMenu}>
                Call {site.phone}
              </a>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
