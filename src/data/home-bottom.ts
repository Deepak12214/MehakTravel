// Content for the bottom half of the home page (certifications, destinations,
// testimonials, newsletter). Text and file names are verbatim from
// source-mirror/jetsavetours.in/index.html (home page, Elementor post 3779).

const U = "/sites/jetsave/uploads";

export const homeAssets = {
  certMountain: `${U}/2024/04/Mask-group-2.png`,
  certClouds: `${U}/2024/04/Group-48098137.svg`,
  certLine: `${U}/2024/04/Vector-10.svg`,
  certOverlay: `${U}/2024/03/Group-1000006666.png`,
  diamond: `${U}/2024/03/Group-9-1.svg`,
  curvesDestinations: `${U}/2024/03/Vector-1.png`,
  curvesTestimonials: `${U}/2024/03/Group-1000006661.png`,
  vLine: `${U}/2024/04/Vector-16-1.svg`,
} as const;

export type Certificate = {
  /** Elementor popup id that the source opens for this certificate */
  popupId: string;
  /** thumbnail shown on the page (180 x 230) */
  thumb: string;
  /** full image shown in the popup */
  full: string;
  fullWidth: number;
  fullHeight: number;
  /** desktop position inside the 1140px row: left in % and top in px (below the heading) */
  left: string;
  top: number;
  /** height of the thin vertical line that hangs below the card */
  lineHeight: number;
  /** mobile position */
  mobileLeft: string;
  mobileTop: number;
  /** staggered fade-in-up delay in ms (from data-settings) */
  delay: number;
};

export const certificates: Certificate[] = [
  {
    popupId: "2262",
    thumb: `${U}/2024/03/Rectangle-959.png`,
    full: `${U}/2024/04/Certificate-ISO-9001-2015-1.jpg`,
    fullWidth: 934,
    fullHeight: 1321,
    left: "0%",
    top: 0,
    lineHeight: 299,
    mobileLeft: "2%",
    mobileTop: 0,
    delay: 0,
  },
  {
    popupId: "2244",
    thumb: `${U}/2024/04/Rectangle-962.png`,
    full: `${U}/2024/04/Rectangle-956-1.png`,
    fullWidth: 485,
    fullHeight: 620,
    left: "25%",
    top: 160,
    lineHeight: 119,
    mobileLeft: "26%",
    mobileTop: 150,
    delay: 100,
  },
  {
    popupId: "2266",
    thumb: `${U}/2024/04/Rectangle-960.png`,
    full: `${U}/2024/04/Certificate-ISO-23026-2015-Website-and-Software-Mgt-1.jpg`,
    fullWidth: 933,
    fullHeight: 1321,
    left: "54.3%",
    top: 80,
    lineHeight: 160,
    mobileLeft: "52%",
    mobileTop: 30,
    delay: 200,
  },
  {
    popupId: "2276",
    thumb: `${U}/2024/04/Rectangle-961.png`,
    full: `${U}/2024/04/Ministry-of-Tourism-Approval-Letter_page-0001-1.jpg`,
    fullWidth: 1060,
    fullHeight: 1280,
    left: "calc(100% - 180px)",
    top: 8,
    lineHeight: 234,
    mobileLeft: "76%",
    mobileTop: 180,
    delay: 400,
  },
];

export type Destination = {
  city: string;
  country: string;
  image: string;
  rating: number;
};

/** Premium Addons vertical carousel (1 slide per view, autoplay 5000ms, speed 300ms, dots). */
export const carouselDestinations: Destination[] = [
  { city: "Positano", country: "Italy", image: `${U}/2024/04/iStock-1354506350-1.jpg`, rating: 4.5 },
  { city: "Bali", country: "Indonesia", image: `${U}/2024/04/iStock-1496568726-1.jpg`, rating: 4.5 },
  { city: "Paris", country: "France", image: `${U}/2024/04/652ba8e2cd65dbdcceb50dc26deabdd9.jpg`, rating: 4.5 },
  { city: "Cappadocia", country: "Turkey", image: `${U}/2024/03/iStock-1339815361-1.jpg`, rating: 4.5 },
  { city: "Cairo", country: "Egypt", image: `${U}/2024/04/94d7e9b8f532642bfd0fa9f44733bb88.jpg`, rating: 4.5 },
  { city: "London", country: "United Kingdom", image: `${U}/2024/04/cab48bee6c61c08dcb3d4a42812c8ec4.jpg`, rating: 4.5 },
];

/** Static card beside the carousel; its "Book now" button opens the "Query form" popup (1526). */
export const featuredDestination: Destination = {
  city: "New York",
  country: "United States",
  image: `${U}/2024/04/4d87305d2c24af33796712f29f836832.jpg`,
  rating: 4.5,
};

export const bookNowPopupId = "1526";
export const leaveCommentPopupId = "851";

export const reviewSummary = {
  average: 4.7,
  count: 109,
  categories: [
    { label: "Comfort", score: 4.5 },
    { label: "Hygiene", score: 5 },
    { label: "Staff", score: 5 },
    { label: "Hospitality", score: 4.5 },
  ],
} as const;

export type Review = { name: string; text: string };

/** The 8 approved WordPress comments on the home page, newest first. */
export const reviews: Review[] = [
  {
    name: "Akshay Gupta",
    text: "Incredible service! Jetsave India took the confusion out of the visa process and provided clear, step-by-step guidance. I’m beyond grateful for their expertise. Made my UK visa process so easy.",
  },
  {
    name: "Neha Sharma",
    text: "Absolutely phenomenal! Jetsave went above and beyond to ensure my Schengen visa application was submitted accurately and on time. Their meet and assist service in the visa center was really helpful. Couldn’t have done it without them!",
  },
  {
    name: "Vidhi Sethi",
    text: "Unmatched support! Jetsave not only helped me obtain my Singapore visa but also provided valuable insights and advice along the journey. Grateful for their dedication. They are truly the masters of visa.",
  },
  {
    name: "Devansh Malhotra",
    text: "Hands down Jetsave is India’s number one visa facilitation company. They delivered on their promise of a hassle-free visa experience. I’m impressed by their attention to detail and commitment to client satisfaction.",
  },
  {
    name: "Mohammad Faiz",
    text: "Thanks to Jetsave, we got to witness the Northern Lights during our visit to Norway and Finland. It was on my bucket list for such a long time. We also visited Lapland and stayed in a Glass Resort. The rooms were made of glass so we got to see the northern lights from our room. Thank you for recommending such an amazing hotel.",
  },
  {
    name: "Rachita Mittal",
    text: "I always wanted to have unique travel experiences and stay in the best possible hotels. With Jetsave I was able to find what I wanted in no time. They have so much knowledge about every destination. I have never experienced Europe like I did with Jetsave.",
  },
  {
    name: "Tanishk Verma",
    text: "Jetsave orchestrated the ultimate luxury getaway in Bali for me and my loved ones. From private villa stays to exclusive dining experiences, every aspect of the trip was flawlessly executed, leaving us with memories to cherish for a lifetime",
  },
  {
    name: "Tina Thomas",
    text: "Our honeymoon In Italy was nothing short of a fairytale. From gondola rides in Venice to wine tasting in Tuscany to stunning Amalfi Coast, every detail was perfection. Thank You Jetsave for creating the perfect start to our forever.",
  },
];

export const newsletter = {
  heading: "Sign Up for Our Newsletter",
  helper: "Get amazing travel deals & discounts shipped to your inbox!",
  placeholder: "enter you email here...",
  button: "Subscribe",
  success: "Your submission was successful.",
  invalid: "Please enter a valid email address.",
} as const;

const R = (n: number) => `${U}/2024/04/Rectangle-${n}.png`;

/**
 * Three vertical auto-scrolling columns. Each column has three "slides" of four 630x420
 * photos (12 in total). `seconds` is the time to move one slide (60s / 75s per full loop
 * in the source: speed 20000 / 25000 / 20000 ms per slide); the middle column runs the
 * other way (the widget is rotated 180deg in the source).
 */
export const newsletterColumns: { slides: string[][]; secondsPerSlide: number; reverse: boolean }[] = [
  {
    slides: [
      [R(919), R(1036), R(1037), R(1038)],
      [R(1039), R(1040), R(1041), R(1042)],
      [R(1043), R(1044), R(1070), R(1071)],
    ],
    secondsPerSlide: 18.3,
    reverse: false,
  },
  {
    slides: [
      [R(1045), R(1046), R(1047), R(1048)],
      [R(1049), R(1050), R(1051), R(1052)],
      [R(1053), R(1054), R(1068), R(1069)],
    ],
    secondsPerSlide: 22.7,
    reverse: true,
  },
  {
    slides: [
      [R(1055), R(1056), R(1057), R(1058)],
      [R(1059), R(1060), R(1061), R(1062)],
      [R(1063), R(1064), R(1065), R(1066)],
    ],
    secondsPerSlide: 18.3,
    reverse: false,
  },
];
