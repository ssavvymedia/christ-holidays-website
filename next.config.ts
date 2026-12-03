import type { NextConfig } from "next";

// Old URLs from the previous website that are still indexed or linked.
// Trailing-slash versions are covered because Next.js first strips the slash
// (308) and then applies these rules, so each old URL lands on a live page.
// Add any further old URLs from Search Console's "Not found (404)" report here.
const legacyRedirects: { source: string; destination: string }[] = [
  { source: "/home", destination: "/" },
  { source: "/index.php", destination: "/" },
  { source: "/about-us", destination: "/about" },
  { source: "/aboutus", destination: "/about" },
  { source: "/contact-us", destination: "/contact" },
  { source: "/contactus", destination: "/contact" },
  { source: "/services", destination: "/travel-services" },
  { source: "/our-services", destination: "/travel-services" },
  { source: "/visa", destination: "/travel-services" },
  { source: "/packages", destination: "/tour-packages" },
  { source: "/holiday-packages", destination: "/tour-packages" },
  { source: "/domestic-packages", destination: "/domestic-tour-packages" },
  { source: "/domestic-tours", destination: "/domestic-tour-packages" },
  { source: "/international-packages", destination: "/international-tour-packages" },
  { source: "/international-tours", destination: "/international-tour-packages" },
  { source: "/honeymoon-packages", destination: "/travel-experiences/honeymoon-packages" },
  { source: "/group-tours", destination: "/travel-experiences/group-tours" },
  { source: "/corporate-tours", destination: "/travel-experiences/corporate-tours" },
  { source: "/gallery", destination: "/destinations" },
  { source: "/privacy-policy", destination: "/legal/privacy-policy" },
  { source: "/terms-and-conditions", destination: "/legal/terms-and-conditions" },
];

const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
];

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return legacyRedirects.map((rule) => ({ ...rule, permanent: true }));
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
