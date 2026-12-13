import type { Metadata } from "next";
import { InternationalToursPage } from "@/components/sites/jetsave/pages/InternationalToursPage";

export const metadata: Metadata = { title: "International Tours - Jetsave" };

export default function Page() {
  return <InternationalToursPage />;
}
