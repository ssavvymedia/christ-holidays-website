import type { Metadata } from "next";
import CatalogView from "@/components/CatalogView";
import JsonLd from "@/components/JsonLd";
import { carRental } from "@/data/seo-pages";
import { pageMetadata, serviceLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(carRental);

export default function Page() {
  return (
    <>
      <JsonLd
        data={serviceLd({
          name: "Car and cab rental in Salem and Madurai",
          serviceType: "Car rental",
          description: carRental.description,
          path: carRental.path,
        })}
      />
      <CatalogView page={carRental} />
    </>
  );
}
