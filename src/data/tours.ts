/** Text, images and links for the International Tours page, copied from international-tours/index.html. */

const U = "/sites/jetsave/uploads";

export const tourHero = {
  video: `${U}/2024/05/jetsave-international-tours-new-video.mp4`,
  poster: `${U}/2024/05/Rectangle-1035.png`,
  eyebrow: "Our services",
  title: "International Tours",
  subtitle: "Tailored tours for unforgettable memories",
} as const;

export type StripImage = { src: string; radius?: "none" | "top" | "bottom" };
/** Each inner array is one carousel slide (images stacked). `pt` is the slide's top padding in px (desktop). */
export type StripSlide = { pt: number; images: StripImage[] };

export const tourStrip: StripSlide[] = [
  { pt: 45, images: [{ src: `${U}/2024/04/f15cb8cd018ac6616f3d480476f8ea5e.jpg` }, { src: `${U}/2024/04/8d5daabe08c9fc3b402efd4c3980ae81.jpg` }] },
  { pt: 0, images: [{ src: `${U}/2024/04/fe758a94b825fa81cafe17750dff98cb.jpg` }] },
  { pt: 45, images: [{ src: `${U}/2024/04/5e55b727bb236fe9e33558be286bd69a.jpg` }, { src: `${U}/2024/04/d4c7113a15ac0e39ece1a7f1e25da345.jpg`, radius: "bottom" }] },
  { pt: 0, images: [{ src: `${U}/2024/04/c83690b2d0e9dcceaa6d4e6e81492a47.jpg`, radius: "top" }, { src: `${U}/2024/04/c02c7ac6bfd449d7f6bb8e6195b2308c.jpg` }] },
  { pt: 70, images: [{ src: `${U}/2024/04/d06dec5226d943f3acd07fb392bef007.jpg` }, { src: `${U}/2024/04/1add0446dfb5cf56d7cb0c6eb1d15893.jpg` }] },
  { pt: 45, images: [{ src: `${U}/2024/04/fb867be131a45f2da9b9d2903ca96833.jpg`, radius: "top" }] },
  { pt: 45, images: [{ src: `${U}/2024/04/d0548e21804d347c796913fd946aebf1.jpg` }, { src: `${U}/2024/04/b3f7285ff9b901b08453dd0dcb4eaeb1.jpg` }] },
  { pt: 0, images: [{ src: `${U}/2024/04/0951fa73896f1f1b552856e12183246c.jpg`, radius: "top" }, { src: `${U}/2024/04/d2dc2ebb281d4f90319362ec5aee5c58.jpg` }] },
  { pt: 0, images: [{ src: `${U}/2024/04/f248de3d41a46e19ff9301cff6f48afc.jpg` }] },
  { pt: 45, images: [{ src: `${U}/2024/04/28787eef49c67370041aa526cef81dba.jpg` }, { src: `${U}/2024/04/79df263177361bb89d4e7d3d240b1fdf.jpg`, radius: "bottom" }] },
];

export const tourGlobal = {
  heading: "Global Tour Experiences",
  text: "Jet into a world of bespoke travel with Jetsave India Tours. From flying, to accommodation and sightseeing, we take care of everything. We are your gateway to affordable and memorable international tour experiences.",
  popupId: "1526",
  /** Rows of destination cards; corner = which outer corner of the card block is rounded (20px). */
  rows: [
    [
      { title: "Africa", image: `${U}/2024/05/d805278a8997cdcd84f4aca28b31786f.jpg`, alt: "He is watching the wildebeest and they come closer and closer.", corner: "tl" },
      { title: "Middle East", image: `${U}/2024/05/46dc6a023f0067169dae93f91a45d11c.jpg`, alt: "Full view of illuminated red sandstone monolith also known as Jabal Alfil, shaped for millions of years by wind and rain." },
      { title: "Asia", image: `${U}/2024/04/084e7cdf9bb9e21df5141b22761831c6.jpg`, alt: "https://unsplash.com/photos/JqT2Wp5S0Dk" },
      { title: "Exotic Islands", image: `${U}/2024/04/9424d8a51a4a426f058ab19c4f79258d.jpg`, alt: "https://unsplash.com/photos/JGbWyXvPXa4", corner: "tr" },
    ],
    [
      { title: "UK & Ireland", image: `${U}/2024/04/d7d07c47a421e5e8269bcb4449d67b45.jpg`, alt: "https://unsplash.com/photos/Q6UehpkBSnQ" },
      { title: "Classic Europe", image: `${U}/2024/04/c2bcf47e1a2e0309359066f7538a0cff.jpg`, alt: "https://unsplash.com/photos/3lxrM5yvkcI" },
      { title: "Polar Regions", image: `${U}/2024/04/a91ce0e96883a61b987fc20d5c23776c.jpg`, alt: "https://unsplash.com/photos/8aVYkPi84AY" },
    ],
    [
      { title: "The Americas", image: `${U}/2024/04/ae23e54496a22a5bb0de122667d9b843.jpg`, alt: "https://unsplash.com/photos/SVVTZtTGyaU", corner: "bl" },
      { title: "Australia & New Zealand", image: `${U}/2024/04/ca6961328fda6ff1fe493811bc11071e.jpg`, alt: "https://unsplash.com/photos/7Zb7kUyQg1E", corner: "br" },
    ],
  ],
} as const;

export const tourServices = {
  heading: "Our International Tour Services",
  rows: [
    { title: ["International Tour Packages"], accordionTitle: "International Tour Packages", paragraph: true, headingWidth: 335, text: "Discover a world of bespoke adventures with our meticulously crafted international tour packages. Uncover the beauty of diverse destinations as we ensure your journey is nothing short of extraordinary." },
    { title: ["Sightseeing "], accordionTitle: "Sightseeing", headingWidth: 205, text: "Elevate your travel experience with Jetsave India Tours’ immersive sightseeing excursions. From iconic landmarks to hidden gems, we design unforgettable journeys that capture the essence of each destination." },
    { title: ["Air tickets "], accordionTitle: "Air Tickets", paragraph: true, headingWidth: 220, text: "Seamless travel begins with Jetsave India Tours. Whether domestic or international, fly stress-free as we navigate through a plethora of options to secure the best air tickets, ensuring a smooth takeoff to your dream destination." },
    { title: ["Hotels "], accordionTitle: "Hotels", paragraph: true, headingWidth: 300, text: "Indulge in luxury and comfort with Jetsave India Tours’ handpicked hotels. From boutique stays to lavish resorts, our curated accommodations promise an unforgettable sojourn tailored to your preferences." },
    { title: ["Train Tickets "], accordionTitle: "Train Tickets", paragraph: true, headingWidth: 350, text: "Embark on scenic rail journeys with Jetsave India Tours. We streamline the process, ensuring hassle-free bookings for train tickets that add a touch of nostalgia and charm to your travel experience." },
    { title: ["Cruise"], accordionTitle: "Cruise", paragraph: true, headingWidth: 350, text: "Sail into the extraordinary with Jetsave India Tours’ cruise experiences. Explore the high seas, unwind in luxurious cabins, and relish gourmet dining – let every moment aboard redefine your understanding of opulent travel." },
    { title: ["Travel Insurance "], accordionTitle: "Travel Insurance", paragraph: true, headingWidth: 350, text: "Travel with confidence. We boast a direct tie-up with top insurance companies, ensuring international coverage tailored to Embassies/Consulates requirements. Travel confidently, knowing every adventure is safeguarded." },
  ],
  popupId: "1526",
} as const;

export const tourWhy = {
  heading: "Why our services?",
  text: "When it comes to experiencing the world, Jetsave India Tours is your trusted partner. With us, every step of your travel is meticulously planned and executed.",
  testimonials: [
    [
      { name: "Rachita Mittal ", text: "I always wanted to have unique travel experiences and stay in the best possible hotels. With Jetsave I was able to find what I wanted in no time. They have so much knowledge about every destination. I have never experienced Europe like I did with Jetsave. " },
      { name: "Tanishk Verma ", text: "Jetsave orchestrated the ultimate luxury getaway in Bali for me and my loved ones. From private villa stays to exclusive dining experiences, every aspect of the trip was flawlessly executed, leaving us with memories to cherish for a lifetime" },
    ],
    [
      { name: "Tina Thomas", text: "Our honeymoon In Italy was nothing short of a fairytale. From gondola rides in Venice to wine tasting in Tuscany to stunning Amalfi Coast, every detail was perfection. Thank You Jetsave for creating the perfect start to our forever. " },
      { name: "Mohammad Faiz", text: "Thanks to Jetsave, we got to witness the Northern Lights during our visit to Norway and Finland. It was on my bucket list for such a long time. We also visited Lapland and stayed in a Glass Resort. The rooms were made of glass so we got to see the northern lights from our room. Thank you for recommending such an amazing hotel. " },
    ],
  ],
  features: ["Instant Ticketing Services", "Customised Tour Packages", "Best Rates Guaranteed", "Round the Clock Assistance"],
} as const;
