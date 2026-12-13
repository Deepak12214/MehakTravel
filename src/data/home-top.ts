export const UPLOADS = "/sites/jetsave/uploads";

export type HeroSlide = { small: string[]; big: string[]; last: string };

export const heroSlides: HeroSlide[] = [
  { small: ["INDIA’S", "LEADING"], big: ["VISA", "FACILITATION"], last: "COMPANY" },
  { small: ["WITNESS", "YOUR"], big: ["TRAVEL", "EXPERIENCES"], last: "UPLIFTED" },
];

export const heroCtas = [
  { label: "VISA SERVICES", href: "/visa-services/", marginBottom: "-mb-2" },
  { label: "INTERNATIONAL TOURS", href: "/international-tours/", marginBottom: "-mb-[5px]" },
] as const;

export const introTitle = "Jetsave India Tours";
export const introLeft =
  "Jetsave India Tours has been facilitating travel visas and memorable travel experiences for over 35 years. Headquartered in Delhi, with over 7 branches nationwide, Jetsave India Tours has always aimed at making travels bespoke and memorable. Established with a passion for simplifying international travel, we have emerged as a reliable source for visa assistance and comprehensive tour packages.";
export const introRight =
  "Our team of dedicated professionals strives to make your travel dreams a reality, ensuring a hassle-free and memorable journey.";

export type Stat = {
  title: string;
  value: number;
  suffix: string;
  lineW: number;
  lineH: number;
  lineId: string;
};

/** Order: left column (35 Years, 12 Awards), right column (visas, travel agents). */
export const stats: Stat[] = [
  { title: "EXPERIENCE", value: 35, suffix: " Years", lineW: 2, lineH: 133, lineId: "a" },
  { title: "RECEIVED", value: 12, suffix: " Awards", lineW: 1, lineH: 174, lineId: "b" },
  { title: "VISAS ASSISTED", value: 1001717, suffix: "", lineW: 1, lineH: 224, lineId: "c" },
  { title: "TRAVEL AGENTS", value: 4000, suffix: "", lineW: 1, lineH: 401, lineId: "d" },
];

export const services = [
  {
    title: "Visa Services",
    href: "/visa-services/",
    image: `${UPLOADS}/2024/05/iStock-1452132519-1-1.jpg`,
    items: [
      "visa facilitation",
      "online visa forms",
      "Meet and Assist",
      "Attestation and Legalisation",
      "Onsite Support & implant",
      "Indian E-Visa",
    ],
  },
  {
    title: "International Tours",
    href: "/international-tours/",
    image: `${UPLOADS}/2024/03/image-20.jpg`,
    items: ["International tour packages", "Sightseeing", "air tickets", "hotels", "train tickets", "cruise", "travel insurance"],
  },
] as const;
