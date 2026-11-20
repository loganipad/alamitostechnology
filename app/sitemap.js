import { site } from '../lib/site';

export const dynamic = 'force-static';

export default function sitemap() {
  const now = new Date();
  return ['', '/services', '/pricing', '/about', '/contact', '/privacy'].map((p) => ({
    url: `${site.url}${p}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: p === '' ? 1 : 0.7,
  }));
}
