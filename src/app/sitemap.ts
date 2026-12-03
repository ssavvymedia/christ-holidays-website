import type { MetadataRoute } from "next";
import { pages } from "@/data/catalog";
import { packages } from "@/data/packages";
import { SITE_URL } from "@/lib/site";

// No lastModified: stamping every URL with the build time tells search engines
// that all pages changed on every deploy, so they learn to ignore the field.
// Add a real per-page date here once content carries an "updated" field.
export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    "/",
    "/about",
    "/contact",
    "/faq",
    "/destinations",
    "/travel-services",
    "/tour-packages",
    "/locations",
    "/locations/salem",
    "/locations/madurai",
    "/locations/thoothukudi",
    "/tour-packages-from-salem",
    "/tour-packages-from-madurai",
    "/international-tour-packages-from-salem",
    "/international-tour-packages-from-madurai",
    "/travel-services/visa-assistance",
    "/travel-services/flight-booking",
    "/travel-services/car-rental",
    "/travel-experiences/pilgrimage-tours",
    "/legal/privacy-policy",
    "/legal/terms-and-conditions",
  ];
  const paths = [
    ...staticPaths,
    ...Object.values(pages).map((page) => page.path),
    ...packages.map((pkg) => `/tour-packages/${pkg.slug}`),
  ];
  const unique = [...new Set(paths)];

  return unique.map((path) => ({
    url: path === "/" ? SITE_URL : `${SITE_URL}${path}`,
  }));
}
