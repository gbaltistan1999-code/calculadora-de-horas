import path from "node:path";
import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
];

// Files in public/ keep their name when edited, so they get a day of caching
// plus a week of stale-while-revalidate instead of "immutable".
const publicAssetCache = { key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" };

const nextConfig: NextConfig = {
  // Every route is static; no server runtime features are used.
  poweredByHeader: false,
  // Pin the project root (avoids picking up a lockfile from a parent folder).
  turbopack: { root: path.resolve(".") },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/blog/:file(.+\\.svg)", headers: [publicAssetCache] },
      { source: "/ilustracoes/:file(.+\\.svg)", headers: [publicAssetCache] },
      { source: "/logo.png", headers: [publicAssetCache] },
      { source: "/autor/:file*", headers: [publicAssetCache] },
    ];
  },
};

export default nextConfig;
