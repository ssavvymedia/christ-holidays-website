import type { Metadata } from "next";
import CatalogView from "@/components/CatalogView";
import { packagesFromMadurai } from "@/data/seo-pages";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(packagesFromMadurai);

export default function Page() {
  return <CatalogView page={packagesFromMadurai} />;
}
