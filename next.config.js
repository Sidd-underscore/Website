/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
      qualities: [75, 85, 95, 100],
        remotePatterns: [
          {
            protocol: 'https',
            hostname: 'github.com',
            port: '',
            pathname: '/Sidd-underscore/**',
            search: '?raw=true',
          },
          // Show posters on P300's projector.
          {
            protocol: 'https',
            hostname: 'i.ytimg.com',
            port: '',
            pathname: '/vi/**',
          },
        ],
      },
    // forbidden() and unauthorized() power the 403 and 401 screens (P403, P401).
    experimental: {
      authInterrupts: true,
    },
    async redirects() {
      return [
        // P500 is Projects, but Next keeps /500 for its own error page, so
        // the number is sent on before the filesystem sees it.
        { source: '/500', destination: '/projects', permanent: false },
      ];
    },
};

module.exports = nextConfig;
