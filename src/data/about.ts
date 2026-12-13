/** About-us page content, copied from source-mirror/jetsavetours.in/about-us/index.html (post-37). */
const U = "/sites/jetsave/uploads";

export type Hotspot = {
  label: string;
  title: string;
  address: string;
  /** percent from the left edge of the map */
  left: number;
  /** percent from the top (vertical "top") or from the bottom (vertical "bottom") */
  y: number;
  vertical: "top" | "bottom";
};

export const aboutIntro = {
  eyebrow: "About us",
  title: "Crafting unique travel stories",
  subtitle: "Making journeys bespoke and memorable",
};

export const milestone = {
  year: "1989",
  mapImage: `${U}/2024/03/Layer-1.svg`,
  since: "Since 1989",
  heading: "Enhancing tours beyond borders",
  body: "Visa ease; travel bliss – Jetsave India Tours has been knitting memorable travel experiences easing countless travel plans. Our visa facilitation and international tour packages have made hassle-free tours a reality. Explore the wonders of the world stress-free with packages completely customised for your satisfaction.",
};

export const hotspots: Hotspot[] = [
  { label: "Kolkata", title: "Kolkata, IND", address: "Suit no - 310, 3rd floor, Krishna Building 224, AJC Bose Road - 700017", left: 70, y: 40, vertical: "top" },
  { label: "Hyderabad", title: "Hyderabad, IND", address: "Surya Towers, Office No. B-1, 4th Floor Door No. 1-7-4 to 19, Sardar Patel Road Secunderabad - 500 003", left: 38, y: 27, vertical: "bottom" },
  { label: "Bangalore", title: "Bangalore, IND", address: "No 11, 2nd Floor, Royal Park Building, No 34, Park Road, Tusker Town, Shivaji Nagar, Bangalore : 560001", left: 30, y: 25, vertical: "bottom" },
  { label: "Chennai", title: "Chennai, IND", address: "102, Marshalls Road, Tripti Apartments, Ground Floor, B Block, Egmore, Chennai - 600008", left: 33, y: 6, vertical: "bottom" },
  { label: "Pune", title: "Pune, IND", address: "Office no. 201 Gulmohar Centre Point, Opp. Viman Nagar Entrance, Off Nagar Road, Pune - 411014", left: 33, y: 36, vertical: "bottom" },
  { label: "Mumbai", title: "Mumbai, IND", address: "801/802 , 8th Floor , Crystal Tower , Maruti Lane ,Fort , Mumbai - 400 001", left: 22, y: 36, vertical: "bottom" },
  { label: "Ahmedabad", title: "Ahmedabad, IND", address: "Office No. 204, Devshruti Complex, Nr. Medisurge Hospital, Mithakhali Six Roads, Navrangpura, Ahmedabad –380009", left: 14, y: 52, vertical: "bottom" },
  { label: "Gurgaon", title: "Gurgaon, IND", address: "Suit no - 310, 3rd floor, Krishna Building 224, AJC Bose Road - 700017", left: 26, y: 24, vertical: "top" },
  { label: "Delhi", title: "Delhi, IND", address: "30/28, IIIrd Floor, Above Bandhan Bank, East Patel Nagar, New Delhi, Delhi 110008", left: 34, y: 30, vertical: "top" },
];

export const missionRows = [
  { title: "MIssion", text: "To enhance and simplify travel experiences with customisation and expertise.", image: `${U}/2024/03/Rectangle-965.png`, imageWidth: 135, rounded: true, border: "top" },
  { title: "Vision", text: "To be the gateway to unforgettable journeys coupled with affordability.", image: `${U}/2024/04/Rectangle-965.png`, imageWidth: 169, rounded: true, border: "top" },
  { title: "Values", text: "We prioritise your visa and tour needs offering solutions that exceed expectations.", image: `${U}/2024/04/Rectangle-965-1.png`, imageWidth: 135, rounded: false, border: "both" },
] as const;

export const teamIntro = {
  eyebrow: "Our team",
  title: "Meet Our Visionary Leaders",
  subtitle: "Turning travel dreams into a reality",
};

/** The whole "Our team" block carries elementor-hidden-desktop/tablet/mobile in the source. */
export const team = [
  { name: "Anil Sharma", role: "Managing Director", photo: `${U}/2024/03/Rectangle-967.png` },
  { name: "Aseem Sharma", role: "CEO", photo: `${U}/2024/03/Rectangle-968.png` },
  { name: "Kartik Sharma", role: "Director", photo: `${U}/2024/03/Rectangle-969.png` },
  { name: "Karan Sharma", role: "Director", photo: `${U}/2024/03/Rectangle-970.png` },
];

export const authorisation = {
  title: "Authorisation",
  body: "Jetsave India Tours is authorised to handle visas for various diplomatic offices and holds special accreditations with select Embassies, High Commissions, and Consulates, ensuring efficient and reliable services.",
  image: `${U}/2024/03/authorisation-png-1.png`,
  countries: [
    { name: "Singapore", src: `${U}/2024/04/Rectangle-1010.svg` },
    { name: "Malaysia", src: `${U}/2024/04/Rectangle-1011.svg` },
    { name: "Nigeria", src: `${U}/2024/04/Rectangle-1012.svg` },
    { name: "Algeria", src: `${U}/2024/04/Rectangle-1013.svg` },
    { name: "Philippines", src: `${U}/2024/04/Rectangle-1014.svg` },
  ],
};

export const tradeAssociations = {
  title: "Trade Associations",
  body: "Jetsave India Tours Pvt Ltd is actively engaged with key trade associations in the travel industry, underscoring our commitment to staying connected and informed.",
  logos: [
    { alt: "iata", src: `${U}/2024/04/iata.svg` },
    { alt: "skal", src: `${U}/2024/04/skal.svg` },
    { alt: "etaa", src: `${U}/2024/04/etaa.svg` },
    { alt: "image 21", src: `${U}/2024/04/image-21.svg` },
    { alt: "tafi", src: `${U}/2024/04/tafi.svg` },
    { alt: "taai", src: `${U}/2024/04/taai.svg` },
    { alt: "ADTOI", src: `${U}/2024/04/ADTOI.svg` },
    { alt: "otoai", src: `${U}/2024/04/otoai.svg` },
    { alt: "Incredible-India", src: `${U}/2024/03/Incredible-India.png` },
    { alt: "image 11", src: `${U}/2024/03/image-11.png` },
    { alt: "image 13", src: `${U}/2024/03/image-13.png` },
  ],
};

/** Query form (Elementor popup 1526). */
export const queryForm = {
  title: "Query form",
  fields: [
    { name: "name", label: "Name", type: "text", required: true },
    { name: "company", label: "Company name", type: "text", required: false },
    { name: "email", label: "E-mail Id", type: "email", required: true },
    { name: "mobile", label: "Mobile no.", type: "text", required: true },
    { name: "message", label: "Comment", type: "textarea", required: true },
  ],
  placeholder: "Type here...",
  note: "All the information shared with Jetsave India Tours will remain completely confidential.",
  submit: "Send",
  success: "Your submission was successful.",
} as const;
