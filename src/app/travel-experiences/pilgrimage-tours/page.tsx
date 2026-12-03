import type { Metadata } from "next";
import CatalogView from "@/components/CatalogView";
import JsonLd from "@/components/JsonLd";
import { pilgrimageTours } from "@/data/seo-pages";
import { pageMetadata, serviceLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(pilgrimageTours);

export default function Page() {
  return (
    <>
      <JsonLd
        data={serviceLd({
          name: "Pilgrimage tours from Salem and Madurai",
          serviceType: "Pilgrimage tour",
          description: pilgrimageTours.description,
          path: pilgrimageTours.path,
        })}
      />
      <CatalogView page={pilgrimageTours} />
    </>
  );
}
