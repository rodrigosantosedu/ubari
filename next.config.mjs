/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  images: {
    formats: ["image/webp"],
    deviceSizes: [640, 1080, 1200],
    imageSizes: [64, 96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  async redirects() {
    return [
      {
        source: "/equipe",
        destination: "/",
        permanent: true,
      },
      {
        source: "/equipe/:slug*",
        destination: "/",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "ubari220.com.br" }],
        destination: "https://ubari.com.br/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.ubari220.com.br" }],
        destination: "https://ubari.com.br/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
