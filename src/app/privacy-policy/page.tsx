import type { Metadata } from "next";
import { PrivacyPage } from "@/components/sites/jetsave/pages/PrivacyPage";

export const metadata: Metadata = { title: "Privacy Policy - Jetsave" };

export default function Page() {
  return <PrivacyPage />;
}
