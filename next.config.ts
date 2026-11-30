import type { NextConfig } from "next";
import { legacyRedirects } from "./src/lib/legacy-routes";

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
    // Skip slugs that are spam. Those requests must reach the proxy and return 410.
    const safeSlug = ":slug((?!.*(?:casino|crypto|roulette|bitcoin|betting)).*)";
    const fallback = [
      { source: `/destinations/${safeSlug}`, destination: "/destinations", statusCode: 301 as const },
      { source: `/destinations/${safeSlug}/`, destination: "/destinations", statusCode: 301 as const },
    ];
    return [...exact, ...fallback];
  },
};

export default nextConfig;
