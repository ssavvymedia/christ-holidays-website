import type { NextConfig } from "next";
import { legacyRedirects } from "./src/lib/legacy-routes";

// Trailing-slash copies are listed too. skipTrailingSlashRedirect is on so a
// request such as /about-us/ can 301 in one hop, and spam paths can 410
// before a generic slash strip sends them somewhere else.
const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
  {
    key: "Content-Security-Policy-Report-Only",
    value: [
      "default-src 'self'",
      "base-uri 'self'",
      "object-src 'none'",
      "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob: https://www.google-analytics.com https://www.googletagmanager.com https://*.google.com https://*.gstatic.com",
      "font-src 'self' data:",
      "connect-src 'self' https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com https://*.google.com https://wa.me",
      "frame-src 'self' https://www.google.com https://maps.google.com",
      "form-action 'self' https://wa.me",
    ].join("; "),
  },
];

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  skipTrailingSlashRedirect: true,
  async redirects() {
    const exact = legacyRedirects.flatMap(({ source, destination }) => [
      { source, destination, statusCode: 301 as const },
      { source: `${source}/`, destination, statusCode: 301 as const },
    ]);
    // Spam slugs must reach the proxy and return 410, not a 301 to /destinations.
    const safeSlug = ":slug((?!.*(?:casino|crypto|roulette|bitcoin|betting)).*)";
    const fallback = [
      { source: `/destinations/${safeSlug}`, destination: "/destinations", statusCode: 301 as const },
      { source: `/destinations/${safeSlug}/`, destination: "/destinations", statusCode: 301 as const },
    ];
    return [...exact, ...fallback];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
