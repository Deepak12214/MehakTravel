import { refundPolicy } from "@/data/legal/refund-policy";
import { LegalLayout } from "./legal/LegalLayout";

export function RefundPage() {
  return <LegalLayout doc={refundPolicy} margins />;
}
