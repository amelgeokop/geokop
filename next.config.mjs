/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  compress: true,
  images: { formats: ["image/avif", "image/webp"], minimumCacheTTL: 31536000 },
  async redirects() {
    return [{ source: "/:path*", has: [{ type: "host", value: "geo-kop.com" }], destination: "https://www.geo-kop.com/:path*", permanent: true }]
  },
}

export default nextConfig
