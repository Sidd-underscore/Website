/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    qualities: [75, 100],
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
