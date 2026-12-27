import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // WebP only: our photos are already WebP, and Vercel resizes WebP several times faster than AVIF,
    // so a photo nobody has opened yet still appears quickly. Fewer variants also stay within Hobby limits.
    formats: ["image/webp"],
    deviceSizes: [640, 828, 1080, 1280, 1600, 1920],
    // Keep resized photos cached on Vercel for a year (they never change under the same file name).
    minimumCacheTTL: 31536000,
  },
  poweredByHeader: false,
  // The local test database (admin panel in `npm run dev`) must never be bundled into the live site.
  serverExternalPackages: ["@electric-sql/pglite"],
  outputFileTracingExcludes: { "*": ["node_modules/@electric-sql/pglite/**"] },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
      {
        source: "/(images|video)/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
