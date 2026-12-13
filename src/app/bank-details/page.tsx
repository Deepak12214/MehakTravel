import type { Metadata } from "next";
import { BankDetailsPage } from "@/components/sites/jetsave/pages/BankDetailsPage";

export const metadata: Metadata = { title: "Bank Details - Jetsave" };

export default function Page() {
  return <BankDetailsPage />;
}
