import './globals.css';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import JsonLd from '../components/JsonLd';
import { site, legalName } from '../lib/site';

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${legalName} | Websites and technology for home and work, Long Beach`,
    template: `%s | ${site.name}`,
  },
  description:
    `Alamitos Technology helps people at home and small businesses in ${site.area} get their websites and technology working and keep them working.`,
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
    images: [{ url: '/og.png', width: 1200, height: 630, alt: `${legalName}. ${site.base}` }],
  },
  twitter: { card: 'summary_large_image', images: ['/og.png'] },
};

export const viewport = {
  themeColor: '#143528',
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
      </body>
    </html>
  );
}
