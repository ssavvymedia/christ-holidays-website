/** Old WordPress paths that should permanently move to the current site. */
export const legacyRedirects: { source: string; destination: string }[] = [
  { source: "/about-us", destination: "/about" },
  { source: "/destinations/bali", destination: "/international-tour-packages/asia/bali" },
  { source: "/destinations/dubai", destination: "/international-tour-packages/middle-east/dubai" },
  { source: "/destinations/thailand", destination: "/international-tour-packages/asia/thailand" },
  { source: "/domestic-packages", destination: "/domestic-tour-packages" },
  { source: "/trips", destination: "/tour-packages" },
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
  if (slug) return "/destinations";
  return null;
}

export function isGonePath(pathname: string) {
  const path = normalizePath(pathname);
  return gonePaths.some((item) => item === path) || spamPathPattern.test(path);
}
