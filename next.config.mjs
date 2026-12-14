import bundleAnalyzer from '@next/bundle-analyzer';

/** @type {import('next').NextConfig} */

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
});

// WordPress (Cloudways) server that holds the blogs and case studies.
// This address is set here on purpose and ignores WORDPRESS_GRAPHQL_ENDPOINT in Vercel,
// because the Vercel setting still points to a server that no longer exists.
// When WordPress moves (for example after a Cloudways restore), update WORDPRESS_HOST.
// The GraphQL path comes from WordPress → GraphQL → Settings → "GraphQL Endpoint".
// For local dummy data, set WORDPRESS_LOCAL_ENDPOINT in .env.local (see .env.mock).
const WORDPRESS_HOST = 'wordpress-1690066-6794284.cloudwaysapps.com';
const WORDPRESS_GRAPHQL_ENDPOINT =
  process.env.WORDPRESS_LOCAL_ENDPOINT || `https://${WORDPRESS_HOST}/hiveminds-graphql`;


const securityHeaders = [
  {
    key: "Content-Security-Policy",
    value: `
      default-src 'self';
      script-src 
        'self' 
        'unsafe-inline' 
        'unsafe-eval' 
        https://www.googletagmanager.com 
        https://www.google-analytics.com 
        https://vercel.live 
        https://va.vercel-scripts.com 
        https://hiveminds.keka.com;
      style-src 'self' 
        'unsafe-inline' https://fonts.googleapis.com https://cdn.keka.com;
      font-src 'self' https://fonts.gstatic.com data: https://cdn.keka.com;
      img-src 'self' data: https:;
      connect-src 'self'
        https://www.google-analytics.com
        https://vercel.live
        https://va.vercel-scripts.com
        https://hiveminds.keka.com;
      frame-src 'self' https://snazzymaps.com;
    `.replace(/\s{2,}/g, ' ').trim()
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin"
  },
  {
    key: "X-Frame-Options",
    value: "SAMEORIGIN"
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff"
  }
];

const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: WORDPRESS_HOST,
      }
    ]
  },
  env: {
    CASESTUDY_PER_PAGE: process.env.CASESTUDY_PER_PAGE,
    NEXT_FRONTEND_URL: process.env.NEXT_FRONTEND_URL,
    POSTS_PRERENDER_COUNT: "10",
    WORDPRESS_PLUGIN_SEO: process.env.WORDPRESS_PLUGIN_SEO,
    WORDPRESS_GRAPHQL_ENDPOINT,
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
};

export default withBundleAnalyzer(nextConfig);
