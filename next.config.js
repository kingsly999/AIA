/** @type {import('next').NextConfig} */
const nextConfig = {
  basePath: "/AIA",
  reactStrictMode: false,

  async headers() {
    const cspHeader = `
      default-src 'self' http: https: data: blob: 'unsafe-inline';
      connect-src
        'self'
        http://localhost:4005
        http://localhost:8445
        ws://localhost:8052;
    `.replace(/\s{2,}/g, ' ').trim();

    return [
      {
        source: '/AIA/:path*',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: cspHeader,
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
