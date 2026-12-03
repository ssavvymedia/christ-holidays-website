/**
 * Old website paths that should permanently move to a live page.
 * PR #4's list and the earlier WordPress map are combined here once,
 * so next.config and the proxy do not each keep a copy.
 */
export const legacyRedirects: { source: string; destination: string }[] = [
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
  { source: "/trips", destination: "/tour-packages" },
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
  { source: "/destinations/bali", destination: "/international-tour-packages/asia/bali" },
  { source: "/destinations/dubai", destination: "/international-tour-packages/middle-east/dubai" },
  { source: "/destinations/thailand", destination: "/international-tour-packages/asia/thailand" },
  { source: "/trip/thailand", destination: "/international-tour-packages/asia/thailand" },
];

/** Removed WordPress posts. Any other path containing the spam words is gone too. */
export const gonePaths = [
  "/top-12-best-online-casinos-in-2024-tested-approve",
  "/9-best-vpn-friendly-crypto-casinos-in-202",
  "/7-most-successful-roulette-strategies-a-complete-guid",
  "/20-best-bitcoin-crypto-casinos-united-states-of-america-2024-our-leading-picks-reviewed",
  "/sweet-bienestar-app-review",
  "/an-olympics-landscape-draws-scorn-performed-it-really-parody-the-last-supper-the-new-york-times",
] as const;

export const spamPathPattern = /casino|crypto|roulette|bitcoin|betting/i;

export function normalizePath(pathname: string) {
  if (pathname.length > 1 && pathname.endsWith("/")) return pathname.slice(0, -1);
  return pathname;
}

export function legacyDestination(pathname: string) {
  const path = normalizePath(pathname);
  const exact = legacyRedirects.find((item) => item.source === path);
  if (exact) return exact.destination;
  const slug = path.match(/^\/destinations\/([^/]+)$/);
  if (slug && !spamPathPattern.test(slug[1])) return "/destinations";
  return null;
}

export function isGonePath(pathname: string) {
  const path = normalizePath(pathname);
  return gonePaths.some((item) => item === path) || spamPathPattern.test(path);
}
