import './globals.css';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import JsonLd from '../components/JsonLd';
import { site, legalName } from '../lib/site';

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${legalName} | Websites and office technology, Long Beach`,
    template: `%s | ${site.name}`,
  },
  description:
    'Alamitos Technology helps small businesses in Los Angeles and Orange County get their websites and office technology working and keep them working.',
  robots: site.indexable ? { index: true, follow: true } : { index: false, follow: false },
  manifest: '/site.webmanifest',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-touch-icon.png',
  },
  alternates: { canonical: '/' },
  openGraph: {
    siteName: site.name,
    type: 'website',
    locale: 'en_US',
    url: '/',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Alamitos Technology, LLC, Long Beach, California' }],
  },
  twitter: { card: 'summary_large_image', images: ['/og.png'] },
};

export const viewport = {
  themeColor: '#06333d',
  viewportFit: 'cover',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <JsonLd />
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        {/* Phones only (see .callbar in globals.css): one big button, always
            on screen, for readers who would rather not hunt for it. */}
        <div className="callbar">
          {site.phoneLive ? (
            <a href={site.phoneHref} className="btn btn-primary btn-lg">
              Call {site.phone}
            </a>
          ) : (
            <a href={site.emailHref} className="btn btn-primary btn-lg">
              Email us
            </a>
          )}
        </div>
      </body>
    </html>
  );
}
