/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export; Vercel (or any static host) serves the files in out/.
  // No basePath: the site lives at the domain root.
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: false,
};

export default nextConfig;
