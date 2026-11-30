import type { Metadata } from "next";
import CatalogView from "@/components/CatalogView";
import JsonLd from "@/components/JsonLd";
import { flightBooking } from "@/data/seo-pages";
import { pageMetadata, serviceLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(flightBooking);

export default function Page() {
  return (
    <>
      <JsonLd
        data={serviceLd({
          name: "Flight and air ticket booking in Salem and Madurai",
          serviceType: "Flight booking",
          description: flightBooking.description,
          path: flightBooking.path,
        })}
      />
      <CatalogView page={flightBooking} />
    </>
  );
}
