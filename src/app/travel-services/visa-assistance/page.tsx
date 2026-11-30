import type { Metadata } from "next";
import CatalogView from "@/components/CatalogView";
import JsonLd from "@/components/JsonLd";
import { visaAssistance } from "@/data/seo-pages";
import { pageMetadata, serviceLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(visaAssistance);

export default function Page() {
  return (
    <>
      <JsonLd
        data={serviceLd({
          name: "Visa assistance in Salem and Madurai",
          serviceType: "Visa assistance",
          description: visaAssistance.description,
          path: visaAssistance.path,
        })}
      />
      <CatalogView page={visaAssistance} />
    </>
  );
}
