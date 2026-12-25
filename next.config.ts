import type { NextConfig } from "next";

/** Rules the browser must follow on every page. They stop some common attacks. */
const securityHeaders = [
  // Nobody may show our site inside their own page to trick visitors.
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
  { key: "X-Frame-Options", value: "DENY" },
  // The browser must trust our file types and not guess.
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Other sites learn only our address, not which page the visitor was on.
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // This website never needs the camera, microphone or location.
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  headers: async () => [{ source: "/:path*", headers: securityHeaders }],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
