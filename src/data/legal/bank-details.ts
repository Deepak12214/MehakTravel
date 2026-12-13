// Bank Details page content (source: source-mirror/jetsavetours.in/bank-details/index.html,
// the "jetsave-bank-page" HTML widget). Values copied verbatim from the source.
export interface BankDetailRow {
  label: string;
  value: string;
}

export const bankDetails = {
  title: "Bank Details",
  rows: [
    { label: "Account Name:", value: "JETSAVE INDIA TOURS PVT LTD" },
    { label: "Bank:", value: "ICICI Bank" },
    { label: "Account No:", value: "072205000464" },
    { label: "IFSC Code:", value: "ICIC0000722" },
    { label: "Branch:", value: "Pahar Ganj Branch, New Delhi." },
  ] satisfies BankDetailRow[],
  companyTitle: "Company Details",
  companyRows: [
    { label: "PAN Number:", value: "AAACJ0751E" },
    { label: "GST Number:", value: "07AAACJ0751E1Z1" },
  ] satisfies BankDetailRow[],
} as const;
