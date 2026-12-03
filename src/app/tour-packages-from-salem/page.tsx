import type { Metadata } from "next";
import CatalogView from "@/components/CatalogView";
import { packagesFromSalem } from "@/data/seo-pages";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(packagesFromSalem);

export default function Page() {
  return <CatalogView page={packagesFromSalem} />;
}
