import { site } from '../lib/site';

export const dynamic = 'force-static';

// Follows the indexable flag: everything disallowed until launch, then open
// with a sitemap pointer.
export default function robots() {
  return site.indexable
    ? { rules: { userAgent: '*', allow: '/' }, sitemap: `${site.url}/sitemap.xml` }
    : { rules: { userAgent: '*', disallow: '/' } };
}
