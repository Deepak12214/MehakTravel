import type { Metadata } from "next";
import { TermsPage } from "@/components/sites/jetsave/pages/TermsPage";

export const metadata: Metadata = { title: "Terms & Conditions - Jetsave" };

export default function Page() {
  return <TermsPage />;
}
