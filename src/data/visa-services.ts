/** Text and links for the Visa Services page, copied from the source HTML (visa-services/index.html). */

export type ServiceRow = {
  /** Heading split on the source's <br> tags. */
  title: string[];
  text: string;
  /** Desktop heading column width in px (from the Elementor CSS). */
  headingWidth: number;
  /** Elementor popup opened by the mobile "Know more..." link. */
  popupId: string;
};

export type Testimonial = { name: string; text: string };

export const visaHero = {
  eyebrow: "Our services",
  title: "Visa Facilitation Services",
  subtitle: "Simplifying visa journeys since decades",
} as const;

export const visaIntro = {
  heading: "Plan Your Travel Hassle-Free With Us",
  text: "At Jetsave India Tours, we redefine global travel facilitation, ensuring hassle-free journeys. From simplifying paperwork to on-site assistance, we handle the details, making your travel experience smooth and stress-free.",
  image: "/sites/jetsave/uploads/2024/03/Group-48098140.png",
} as const;

export const visaSteps = {
  heading: "Get Your Visas in Just 3 Steps",
  steps: ["Submit documents & pay visa fees", "Documents verified & visa processed", "Get your Visa"],
} as const;

export const visaServices = {
  heading: "Our Visa Services",
  rows: [
    {
      title: ["Visa", "Facilitation"],
      text: "Obtaining a visa seems a hassle? Not anymore! Jetsave India Tours’ expertise in comprehensive visa facilitation services for all countries with Embassies, Consulates, or High Commissions in India makes obtaining a visa a cakewalk.",
      headingWidth: 220,
      popupId: "1526",
    },
    {
      title: ["Online", "Visa Forms"],
      text: "Simplify your visa application process with our expert online form-filling service. Our expert online visa form-filling service is designed to take the hassle out of visa applications, ensuring accuracy, efficiency, and peace of mind for our clients.",
      headingWidth: 205,
      popupId: "1526",
    },
    {
      title: ["Meet", "and Assist"],
      text: "Our expert team assists you at every step, from documentation to airport support, ensuring a stress-free visa process and travel experience. Our meet and assist services include personalised assistance, ensuring a seamless journey.",
      headingWidth: 220,
      popupId: "1526",
    },
    {
      title: ["Attestation", "and Legalisation"],
      text: "Our visa experts specialise in the systematic attestation and legalisation of various documents—commercial and non-commercial—at every level, from State to MEA to Embassy, ensuring seamless international acceptance.",
      headingWidth: 300,
      popupId: "1526",
    },
    {
      title: ["Onsite", "Support & Implant"],
      text: "Experience the pinnacle of visa facilitation with our Onsite Support & Implant service. Our highly skilled executives, equipped with extensive visa expertise, are strategically stationed at your office to provide unparalleled assistance, ensuring efficient visa processes for your team.",
      headingWidth: 350,
      popupId: "1526",
    },
    {
      title: ["Indian", "E-Visa"],
      text: "Our expert team streamlines travel to India with expert facilitation of Indian E-Visas for foreign nationals. Simplify your journey for business or leisure; Jetsave India Tours ensures a seamless online visa application process, making travel hassle-free.",
      headingWidth: 350,
      popupId: "1526",
    },
  ] satisfies ServiceRow[],
} as const;

/** Mobile accordion titles are the headings without the line breaks. */
export const visaAccordionTitles = [
  "Visa Facilitation",
  "Online Visa Forms",
  "Meet and Assist",
  "Attestation and Legalisation",
  "Onsite Support & Implant",
  "Indian E-Visa",
] as const;

export const visaWhy = {
  heading: "Why our services?",
  text: "Experience seamless visa solutions with our commitment to end-to-end assistance, tailored to diverse needs. Benefit from our proven track record and enjoy timely visa processes for your convenience.",
  /** Each inner array is one carousel slide (two cards side by side). */
  testimonials: [
    [
      {
        name: "Akshay Gupta",
        text: "Incredible service! Jetsave India took the confusion out of the visa process and provided clear, step-by-step guidance. I'm beyond grateful for their expertise. Made my UK visa process so easy.",
      },
      {
        name: "Neha Sharma",
        text: "Absolutely phenomenal! Jetsave went above and beyond to ensure my Schengen visa application was submitted accurately and on time. Their meet and assist service in the visa center was really helpful. Couldn't have done it without them!",
      },
    ],
    [
      {
        name: "Vidhi Sethi ",
        text: "Unmatched support! Jetsave not only helped me obtain my Singapore visa but also provided valuable insights and advice along the journey. Grateful for their dedication. They are truly the masters of visa.",
      },
      {
        name: "Devansh Malhotra",
        text: "Hands down Jetsave is India’s number one visa facilitation company. They delivered on their promise of a hassle-free visa experience. I'm impressed by their attention to detail and commitment to client satisfaction. ",
      },
    ],
  ] satisfies Testimonial[][],
} as const;

export const visaFeatures = [
  "Diverse Visa Needs Catered",
  "Access to India’s No. 1 Visa Portal",
  "Timely Visa Processes",
  "End to End Visa Assistance",
] as const;

export type PaymentOption = {
  key: string;
  image: string;
  caption: string;
  /** External payment page, or null when the source opens an Elementor popup instead. */
  href: string | null;
  /** Elementor popup id opened by the option when href is null. */
  popupId?: string;
};

export const visaPayNow = {
  id: "visa_paynow",
  heading: "Pay now",
  outline: "Pay now...",
  text: "Secure your visa journey effortlessly. Click ‘Pay Now’ to access our trusted payment gateways for a seamless transaction and swift processing of your visa application.",
  options: [
    { key: "gpay", image: "/sites/jetsave/uploads/2024/04/GooglePay.svg", caption: "click to make payment...", href: null, popupId: "2884" },
    { key: "amex", image: "/sites/jetsave/uploads/2024/04/Amex.svg", caption: "click to make payment...", href: "https://jetsavetours.net/AmexPayment" },
    { key: "visa", image: "/sites/jetsave/uploads/2024/04/Visa.svg", caption: "click to make payment...", href: "https://pages.razorpay.com/pl_GP6VVsFxTEhgmj/view" },
    { key: "mastercard", image: "/sites/jetsave/uploads/2024/04/MasterCard.svg", caption: "click to make payment...", href: "https://pages.razorpay.com/pl_GP6VVsFxTEhgmj/view" },
  ] satisfies PaymentOption[],
} as const;
