import type { Metadata } from "next";
import { AboutPage } from "@/components/sites/jetsave/pages/AboutPage";

export const metadata: Metadata = { title: "About us - Jetsave" };

export default function Page() {
  return <AboutPage />;
}
