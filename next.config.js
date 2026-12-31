/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2560, 3840],
    qualities: [75, 90],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "github.com",
        pathname: "/Sidd-underscore/**",
        search: "?raw=true",
      },
      {
        protocol: "https",
        hostname: "i.ytimg.com",
        pathname: "/vi/**",
      },
    ],
  },
  experimental: {
    authInterrupts: true,
  },
  async redirects() {
    return [{ source: "/500", destination: "/projects", permanent: false }];
  },
};

module.exports = nextConfig;
