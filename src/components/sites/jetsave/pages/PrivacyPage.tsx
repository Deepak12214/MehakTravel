import { privacyPolicy } from "@/data/legal/privacy-policy";
import { LegalLayout } from "./legal/LegalLayout";

export function PrivacyPage() {
  return <LegalLayout doc={privacyPolicy} />;
}
