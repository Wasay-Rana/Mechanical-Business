import type { NextConfig } from "next";

// Static media is not content-hashed, so cache for a month and revalidate in the background.
const longCache = [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=604800" }];
const config: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  images: { formats: ["image/avif", "image/webp"], minimumCacheTTL: 2592000 },
  experimental: { optimizePackageImports: ["@react-three/drei", "gsap"] },
  async headers() {
    return ["/work/:path*", "/video/:path*", "/hdr/:path*", "/tex/:path*", "/images/:path*"].map((source) => ({ source, headers: longCache }));
  },
};
export default config;
