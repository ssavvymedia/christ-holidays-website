import type { Metadata } from "next";
import CatalogView from "@/components/CatalogView";
import { internationalFromMadurai } from "@/data/seo-pages";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(internationalFromMadurai);

export default function Page() {
  return <CatalogView page={internationalFromMadurai} />;
}
