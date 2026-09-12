import Link from 'next/link';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <section className="section">
      <div className="wrap narrow">
        <p className="eyebrow">404</p>
        <h1>That page is not here.</h1>
        <p className="lead">The address may be out of date. The home page has everything.</p>
        <p>
          <Link href="/" className="btn btn-primary">
            Back to the home page
          </Link>
        </p>
      </div>
    </section>
  );
}
