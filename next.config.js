/** @type {import('next').NextConfig} */
const nextConfig = {
  env: { PUBLISHED_AT: new Date().toISOString() },
  images: {
    // Next 16 only accepts quality values listed here; the site uses 95.
    qualities: [75, 95],
  },
};

module.exports = nextConfig;
