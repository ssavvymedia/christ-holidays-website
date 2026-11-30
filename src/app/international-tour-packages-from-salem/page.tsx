import type { Metadata } from "next";
import CatalogView from "@/components/CatalogView";
import { internationalFromSalem } from "@/data/seo-pages";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(internationalFromSalem);

export default function Page() {
  return <CatalogView page={internationalFromSalem} />;
}
