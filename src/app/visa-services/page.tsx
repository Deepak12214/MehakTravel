import type { Metadata } from "next";
import { VisaServicesPage } from "@/components/sites/jetsave/pages/VisaServicesPage";

export const metadata: Metadata = { title: "Visa Services - Jetsave" };

export default function Page() {
  return <VisaServicesPage />;
}
