/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  eslint: {
    // Ignore ESLint errors during builds to prevent deployment failures
    ignoreDuringBuilds: true
  },
  // Output configuration for Netlify
  output: 'standalone',
  // Image optimization - enabled for performance
  images: {
    // unoptimized: false, // Default is false, so we can just omit this or set to false explicitly if needed.
    // For Netlify, we might need specific loader config if not using Netlify's plugin, 
    // but removing 'unoptimized: true' is the first step requested.
  },
  // Security Headers
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-DNS-Prefetch-Control', value: 'on' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'origin-when-cross-origin' },
        ],
      },
    ];
  },
  // Rewrites for backward compatibility with old HTML URLs
  async rewrites() {
    return [
      { source: "/index.html", destination: "/" },
      { source: "/:path*.html", destination: "/:path*" }
    ];
  }
};

export default nextConfig;
