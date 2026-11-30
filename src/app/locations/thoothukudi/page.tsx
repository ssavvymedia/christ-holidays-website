import type { Metadata } from "next";
import LocationView from "@/components/LocationView";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Thoothukudi (Tuticorin) Travel Agency Office",
  description: "Christ Holidays & Travels in Thoothukudi (Tuticorin). Call +91 77081 04235 to plan a domestic or international holiday.",
  path: "/locations/thoothukudi",
});

export default function ThoothukudiPage() {
  return <LocationView id="thoothukudi" />;
}
