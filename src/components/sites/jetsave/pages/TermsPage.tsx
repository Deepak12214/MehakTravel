import { termsConditions } from "@/data/legal/terms-conditions";
import { LegalLayout } from "./legal/LegalLayout";

export function TermsPage() {
  return <LegalLayout doc={termsConditions} />;
}
