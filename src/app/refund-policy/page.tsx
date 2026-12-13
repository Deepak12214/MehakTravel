import type { Metadata } from "next";
import { RefundPage } from "@/components/sites/jetsave/pages/RefundPage";

export const metadata: Metadata = { title: "Refund and Cancellation policy - Jetsave" };

export default function Page() {
  return <RefundPage />;
}
