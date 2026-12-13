/**
 * Popups that are not plain text lists. Values come from the Elementor popup markup/CSS in
 * source-mirror (post-2244/2262/2266/2276 = certificate viewers, post-2884 = UPI payment steps).
 */
const U = "/sites/jetsave/uploads/2024/04";

export type CertificatePopup = { src: string; alt: string };

/** Image-only popups: 500px grey card, gold glow, one full-width image. */
export const certificatePopups: Record<string, CertificatePopup> = {
  "2244": { src: `${U}/Rectangle-956-1.png`, alt: "Certificate" },
  "2262": { src: `${U}/Certificate-ISO-9001-2015-1.jpg`, alt: "ISO 9001:2015 certificate" },
  "2266": {
    src: `${U}/Certificate-ISO-23026-2015-Website-and-Software-Mgt-1.jpg`,
    alt: "ISO 23026:2015 certificate",
  },
  "2276": { src: `${U}/Ministry-of-Tourism-Approval-Letter_page-0001-1.jpg`, alt: "Ministry of Tourism approval letter" },
};

export const upiPopup = {
  id: "2884",
  title: "Steps to pay to UPI QR Code",
  steps: ["Open UPI app", "Enter ‘Tap to Pay’", "Scan QR Code", "Enter amount"],
  merchantName: "Jetsave India Tours Private Limited",
  mobile: "7290928759",
  appLogos: [`${U}/pngwing-1.svg`, `${U}/pngwing-2.svg`],
  qr: `${U}/image_19-removebg-preview.png`,
  poweredBy: `${U}/pngegg-1.svg`,
  background: `${U}/Vector-11.svg`,
};
