import type { Metadata } from "next";
import CatalogView from "@/components/CatalogView";
import JsonLd from "@/components/JsonLd";
import OfficeDetails from "@/components/OfficeDetails";
import { maduraiLocation } from "@/data/location-pages";
import { locationLd, pageMetadata } from "@/lib/seo";
import { branches } from "@/lib/site";

const branch = branches.find((item) => item.id === "madurai");

export const metadata: Metadata = pageMetadata(maduraiLocation);

export default function MaduraiPage() {
  if (!branch) return null;
  return (
    <>
      <JsonLd data={locationLd(branch)} />
      <CatalogView page={maduraiLocation} insert={<OfficeDetails id="madurai" />} />
    </>
  );
}
