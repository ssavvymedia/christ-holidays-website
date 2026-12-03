import type { Metadata } from "next";
import CatalogView from "@/components/CatalogView";
import JsonLd from "@/components/JsonLd";
import OfficeDetails from "@/components/OfficeDetails";
import { salemLocation } from "@/data/location-pages";
import { locationLd, pageMetadata } from "@/lib/seo";
import { branches } from "@/lib/site";

const branch = branches.find((item) => item.id === "salem");

export const metadata: Metadata = pageMetadata(salemLocation);

export default function SalemPage() {
  if (!branch) return null;
  return (
    <>
      <JsonLd data={locationLd(branch)} />
      <CatalogView page={salemLocation} insert={<OfficeDetails id="salem" />} />
    </>
  );
}
