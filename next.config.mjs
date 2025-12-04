/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  eslint: {
    // Ignore ESLint errors during builds to prevent deployment failures
    ignoreDuringBuilds: true
  },
  // Output configuration
  output: 'standalone',
  experimental: {
    outputFileTracingIncludes: {
      '/portfolio/**/*': ['./_legacy_static_site_backup/**/*'],
    },
  },
  // Image optimization - enabled for performance
  images: {
    // unoptimized: false, // Default is false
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
