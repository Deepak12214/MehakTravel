import type { Metadata } from "next";
import { ContactPage } from "@/components/sites/jetsave/pages/ContactPage";

export const metadata: Metadata = { title: "Contact us - Jetsave" };

export default function Page() {
  return <ContactPage />;
}
