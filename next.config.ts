import type { NextConfig } from 'next';

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'geolocation=(), microphone=(), camera=()' },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Keep `next dev` from writing an AGENTS.md into the repo.
  agentRules: false,
  experimental: { agentUpgrade: false, globalNotFound: true },
  async headers() {
    return [
      { source: '/(.*)', headers: securityHeaders },
      {
        // Long-cache immutable static images.
        source: '/assets/(.*)',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
      { source: '/clips/(.*)', headers: [{ key: 'Cache-Control', value: 'public, max-age=604800' }] },
    ];
  },
  async redirects() {
    // Keep old URLs working.
    return [
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/about.html', destination: '/about', permanent: true },
      // The gallery on the home page took the place of the archive.
      { source: '/archive', destination: '/#projects', permanent: true },
      { source: '/archive.html', destination: '/#projects', permanent: true },
    ];
  },
};

export default nextConfig;
