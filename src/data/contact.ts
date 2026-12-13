/** Contact-us page content, copied from source-mirror contact-us/index.html (post-42 and popups). */
export type Block = { heading?: string; lines: string[]; upper?: boolean };
export type LinkItem = { text: string; href: string };
export type PopupRow = { c1?: Block[]; c2?: Block[]; c3?: LinkItem[]; map?: string; mapHref?: string };
export type ContactPopup = { id: string; label: string; rows: PopupRow[] };
export type ExecRow = { lines: string[]; contactFor: string };

export const executiveRows: ExecRow[] = [
  {
    "lines": [
      "Mr. Anil Sharma (M.D)",
      "Mobile: +(91)-9810797299",
      "anil.sharma@jetsavetours.com"
    ],
    "contactFor": ""
  },
  {
    "lines": [
      "Mr. Aseem Sharma (CEO)",
      "Mobile: +(91)-9811796968",
      "aseem.sharma@jetsavetours.com"
    ],
    "contactFor": "New Business Development, Service Feedback,Ticketing / Tour Packages, Attestation and Legalization etc."
  },
  {
    "lines": [
      "Mr. Karan Sharma",
      "Mobile: +(91)-9899916699",
      "karan.sharma@jetsavetours.com"
    ],
    "contactFor": "New Business Development , Ticketing / Tour Packages"
  },
  {
    "lines": [
      "Mr. Kartik Sharma",
      "Mobile: +(91)-9810211095",
      "kartik.sharma@jetsavetours.com"
    ],
    "contactFor": "Ticketing / Tour Packages"
  },
  {
    "lines": [
      "Mr. Ashish Tyagi",
      "Mobile: +(91)-7290963943",
      "ashish.tyagi@jetsavetours.com",
      "Phone: +91-11-41199100 Ext. 209"
    ],
    "contactFor": "Attestation"
  },
  {
    "lines": [
      "Mr. Amit Rastogi",
      "Mobile: +(91)-8130681155",
      "amit@jetsavetours.com",
      "Phone: +91-11-41199100 Ext. 230"
    ],
    "contactFor": "Brunei darussalam, Belgium, Angola, Burkina, Columbia, Vietnam, Croatia, China"
  },
  {
    "lines": [
      "Mr. Harmeet Singh",
      "Mobile: +(91)-9871002982",
      "harmeet.singh@jetsavetours.com",
      "Phone: +91-11-41199100 Ext. 205"
    ],
    "contactFor": "Singapore, Malaysia, Thailand, Austria, Kenya, Uzbekistan, Guinea, Kenya, Rwanda"
  },
  {
    "lines": [
      "Mr. Mahesh Kumar",
      "Mobile: +(91)-8800395360",
      "mahesh.kumar@jetsavetours.com",
      "Phone: +91-11-41199100 Ext. 208"
    ],
    "contactFor": "Gambia, Japan, Ivory coast, Philippines, Mozambique, Portugal, Zambia"
  },
  {
    "lines": [
      "Mr. Sameer Aggarwal",
      "Mobile: +(91)-9958096655",
      "sameer.aggarwal@jetsavetours.com",
      "Phone: +91-11-41199100 Ext. 207"
    ],
    "contactFor": "Ethiopia, Bangladesh, Russia, Egypt, Romania, Iraq, Iran, Libya"
  },
  {
    "lines": [
      "Ms. Priti",
      "Mobile: +(91)-7669681499",
      "priti.aggarwal@jetsavetours.com",
      "Phone: +91-11-41199100 Ext. 213"
    ],
    "contactFor": "Malaysia, Thailand, Brazil, Germany, Tanzania, Bulgaria, Ghana, United states of america, Hungary, Finland, Mongolia, United kingdom, Myanmar, Afghanistan, Belarus"
  },
  {
    "lines": [
      "Mr. Saurabh Pathak",
      "Mobile: +(91)-8800717937",
      "saurabh.pathak@jetsavetours.com",
      "Phone: +91-11-41199100 Ext. 233"
    ],
    "contactFor": "Turkey, Israel, Netherlands, Luxembourg, Taiwan, Cuba, France, Kazakistan, Sweden, Madagascar, South africa, Burundi,Spain"
  },
  {
    "lines": [
      "Ms. Rama Muthupandi",
      "Mobile: +(91)-8800395446",
      "rama@jetsavetours.com",
      "Phone: +91-11-41199100 Ext. 203"
    ],
    "contactFor": "Djibouti, Laos p. d. r., Morocco, Switzerland, Nigeria, Slovenia, Uganda, Djibouti, China"
  },
  {
    "lines": [
      "Mr. Sushil Kumar",
      "Mobile: +(91)-8800395359",
      "sushil.kumar@jetsavetours.com",
      "Phone: +91-11-41199100 Ext. 210"
    ],
    "contactFor": "Argentina, Benin, Cambodia, Chile, Congo, Costa rica, Cyprus, Malawi, Mexico, Niger, Saudi arabia, Tunisia, Vatican city, Republic of congo, Dominican republic, Botswana, Algeria, China"
  },
  {
    "lines": [
      "Mr. Hardeep",
      "Mobile: +(91)-7669680900",
      "hardeep.singh@jetsavetours.com",
      "Phone: +91-11-41199100 Ext."
    ],
    "contactFor": "Italy, Paraguay, Macedonia, Panama, Lithuania"
  },
  {
    "lines": [
      "Mr. Diwan Singh",
      "Mobile: +(91)-8800395358",
      "diwan.singh@jetsavetours.com",
      "Phone: +91-11-41199100 Ext. 202"
    ],
    "contactFor": "Czech, Indonesia, Poland, South korea, Namibia, Peru, Norway, Slovak, Greece"
  },
  {
    "lines": [
      "Mr. Ishwar Pandi",
      "Mobile: +(91)-7290963953",
      "ishwar@jetsavetours.com",
      "Phone: +91-11-41199100 Ext. 218"
    ],
    "contactFor": "Canada, Australia, Png, Ireland, New zealand, Armenia, Azerbaijan, United kingdom, United states of america"
  },
  {
    "lines": [
      "Mr. Harish",
      "Mobile: +(91)-8800395449",
      "dubai.visas@jetsavetours.com",
      "Phone: +91-11-41199100 Ext. 224"
    ],
    "contactFor": "Bahrain, Kuwait, Qatar, Uae"
  },
  {
    "lines": [
      "Mr. Sandeep Marwah",
      "Mobile: +(91)-8130681188",
      "sandeep.marwah@jetsavetours.com",
      "Phone: +91-11-41199100 Ext. 228"
    ],
    "contactFor": "Head Accounts."
  },
  {
    "lines": [
      "Mr. Rakesh Singh",
      "Mobile: +(91)-7669681500",
      "rakesh.singh@jetsavetours.com",
      "Phone: +91-11-41199100 Ext."
    ],
    "contactFor": "Sri lanka, Iceland, India, Kyrgyztan, Tajikistan, Turkministan, Nepal, Ukraine, Latvia, Gabon, Georgia"
  },
  {
    "lines": [
      "Mr. Rohit Gupta",
      "Mobile: +(91)-7669205347",
      "rohit@jetsavetours.com",
      "Phone: +91-11-41199100 Ext."
    ],
    "contactFor": "Chad, South sudan, Sudan, Lesotho, Mali, Venezuela"
  },
  {
    "lines": [
      "Mr. Dipak Sharma",
      "Mobile: +(91)-8287148825",
      "Deepak.sharma@jetsavetours.com",
      "Phone: +91-11-41199100 Ext."
    ],
    "contactFor": "Lebanon, Serbia, Hongkong, Montenegro"
  }
];

/** Options of the "Search Executive By: Country" select (jetsavetours.net/countryemployee). */
export const executiveCountries: string[] = ["Malaysia", "Japan", "Canada", "Algeria", "Angola", "Argentina", "Armenia", "Australia", "Austria", "Bangladesh", "Belarus", "Belgium", "Benin", "Brazil", "Brunei darussalam", "Bulgaria", "Burkina", "Cambodia", "Chile", "China", "Congo", "Columbia", "Costa rica", "Croatia", "Cuba", "Cyprus", "Czech", "Egypt", "Estonia", "Ethiopia", "Finland", "France", "Gabon", "Gambia", "Germany", "Ghana", "Greece", "Hungary", "Indonesia", "Iran", "Iraq", "Bahrain", "Ireland", "Israel", "Italy", "Ivory coast", "Kazakistan", "Kenya", "Kyrgyztan", "Laos p. d. r.", "Latvia", "Lebanon", "Libya", "Lithuania", "Malawi", "Mongolia", "Myanmar", "Mexico", "Morocco", "Mozambique", "Namibia", "Nepal", "Netherlands", "New zealand", "Nigeria", "Norway", "Panama", "Peru", "Philippines", "Poland", "Portugal", "Romania", "Russia", "Saudi arabia", "Singapore", "Slovak", "South africa", "South korea", "Spain", "Sri lanka", "Sudan", "Sweden", "Switzerland", "Tanzania", "Taiwan", "Thailand", "Tunisia", "Turkey", "Turkministan", "Uganda", "Ukraine", "United kingdom", "United states of america", "Uruguay", "Uzbekistan", "Venezuela", "Vietnam", "Yemen republic", "Serbia", "Zambia", "Kuwait", "Png", "Afghanistan", "Vatican city", "Iceland", "Uae", "Rwanda", "Tajikistan", "Hongkong", "Djibouti", "Georgia", "Slovenia", "Azerbaijan", "India", "Lesotho", "Dominican republic", "Paraguay", "Qatar", "Chad", "Botswana", "Niger", "Burundi", "Montenegro", "Luxembourg", "Macedonia", "Madagascar", "Guinea", "South sudan", "Republic of congo", "Mali"];

export const bankDetails = [
  "OUR ICICI BANK DETAILS",
  "ICICI Bank:- 072205000464",
  "Pahar Ganj Branch, New Delhi.",
  "RTGS/NEFT/IFSC Code: ICIC0000722",
  "(After depositing the money please fax/email us the pay-in-slip)",
];

export const contactIntro = {
  eyebrow: "Contact us",
  title: "Connect & Start Your Journey",
  subtitle: "Pack your bags, we'll handle the rest! Book your dream vacation and visa with Jetsave India Tours.",
};

export const headOffice = {
  title: "Head Office",
  lines: [
    "30/28, IIIrd Floor, Above Bandhan Bank, East Patel Nagar, New Delhi, Delhi 110008",
    "+91-11-41199100 (50 Lines)",
    "visas@jetsavetours.com",
    "www.jetsavetours.in",
  ],
  socialTitle: "We are social",
  social: [
    { label: "facebook", href: "#" },
    { label: "twitter", href: "#" },
    { label: "instagram", href: "#" },
    { label: "linkedin", href: "#" },
  ],
  mapTitle: "30/28, IIIrd Floor, Above Bandhan Bank, East Patel Nagar, New Delhi, Delhi 110008",
  mapSrc:
    "https://maps.google.com/maps?q=30%2F28%2C%20IIIrd%20Floor%2C%20Above%20Bandhan%20Bank%2C%20East%20Patel%20Nagar%2C%20New%20Delhi%2C%20Delhi%20110008&t=m&z=10&output=embed&iwloc=near",
};

const SITE: LinkItem = { text: "www.jetsavetours.in", href: "http://www.jetsavetours.in" };
const mail = (e: string): LinkItem => ({ text: e, href: `mailto:${e}` });
const hq = "30/28, IIIrd Floor, Above Bandhan Bank, East Patel Nagar, New Delhi, Delhi 110008";

/** Popup order = button order in the source (city buttons, then departments). */
export const cityPopups: ContactPopup[] = [
  {
    id: "1667",
    label: "Mumbai Address",
    rows: [
      {
        c1: [
          { heading: "Mumbai", lines: [] },
          { lines: ["7400091929, 9892576415", "JETSAVE INDIA TOURS PVT. LTD. Office No. 46, 1st Floor, Great Western Building No. 130/132 Apollo Street, Kalaghoda, MCC Lane, Fort, Mumbai - 400001"], upper: true },
        ],
        c2: [{ lines: ["Mr. Ashish Shengde"] }],
        c3: [mail("visas.mumbai@jetsavetours.com"), mail("ashish@jetsavetours.com"), SITE],
        map: "see on map",
        mapHref: "https://www.jetsavetours.in/MumbaiAddress",
      },
    ],
  },
  {
    id: "1686",
    label: "Kolkata Address",
    rows: [
      {
        c1: [
          { heading: "Kolkata", lines: [] },
          { lines: ["(+91) 33 - 40036434, 40714156", "Jetsave india tours pvt ltd 1E first floor annpurna appartment 68 ballygunge circular road kolkata 700019"], upper: true },
        ],
        c2: [
          { heading: "For Singapore visas", lines: ["Mr Om Prakash", "(+91 8420499212)"] },
          { heading: "For All other country Visas", lines: ["Mr Dipak Namata", "(+91 9073997620)"] },
        ],
        c3: [mail("jetsavesin@gmail.com"), mail("om.prakash@jetsavetours.com"), mail("dipak.namata@jetsavetours.com"), SITE],
      },
    ],
  },
  {
    id: "1692",
    label: "Chennai Address",
    rows: [
      {
        c1: [
          { heading: "Chennai", lines: [] },
          { lines: ["(+91)-44-43558545 / +91 9150705684", "JETSAVE INDIA TOURS PVT LTD 1F, Gee Gee Emerald Towers, 151 Village Road, Nungambakkam, Chennai \u2013 600034"], upper: true },
        ],
        c2: [
          { heading: "Contact Person", lines: ["Priya/Menaga"] },
          { lines: ["+91 9150705684"] },
          { lines: ["Ashok Shetty"] },
          { lines: ["+91 9884047034"] },
        ],
        c3: [mail("visas.chennai@jetsavetours.com"), mail("ashok.s@jetsavetours.com"), SITE],
      },
    ],
  },
  {
    id: "2957",
    label: "Bengaluru Address",
    rows: [
      {
        c1: [
          { heading: "Bengaluru", lines: [] },
          { lines: ["No 11, 2nd Floor, Royal Park Building, No 34, Park Road, Tusker Town, Shivaji Nagar, Bangalore : 560051 Land line no : 08041426483"], upper: true },
        ],
        c2: [
          { heading: "For Escalations", lines: ["Raveena Chugh - Head South Zone", "+91-7290012270"] },
          { heading: "For All other", lines: ["Ms. Raveena Chugh - Head South Zone", "+91 80- 41426483, +91-7290012270", "raveena@jetsavetours.com, visas.blr@jetsavetours.com"] },
          { lines: ["Mr. Syed Tajammul Pasha - Regional Manager Sales and Business Development (South & West Zone)", "+91 80- 41426483, +91-7669350688", "Syed@jetsavetours.com"] },
        ],
        c3: [SITE],
        map: "see on map",
        mapHref: "https://www.jetsavetours.in/BengaluruAddress",
      },
    ],
  },
  {
    id: "2962",
    label: "Hyderabad Address",
    rows: [
      {
        c1: [
          { heading: "Hyderabad", lines: [] },
          { lines: ["Surya Towers, Office No. B-1, 4th Floor Door No. 1-7-4 to 19, Sardar Patel Road Secunderabad - 500 003"], upper: true },
        ],
        c2: [{ heading: "Contact Persons", lines: ["Mr. Praveen Navulluri - Branch Head", "(+91)- 9354255816", "visas.hyd@jetsavetours.com"] }],
        c3: [SITE],
      },
    ],
  },
  {
    id: "2967",
    label: "Pune Address",
    rows: [
      {
        c1: [
          { heading: "Pune", lines: [] },
          { lines: ["Office No. 202, 2nd Floor Gulmohar Centre Point, Opp. Viman Nagar Entrance, Off Nagar Road, Pune - 411014"], upper: true },
        ],
        c2: [{ heading: "Contact Persons", lines: ["Mr. Tausif", "+91-7400091924", "visas.pune@jetsavetours.com"] }],
        c3: [SITE],
      },
    ],
  },
  {
    id: "2970",
    label: "Ahmedabad Address",
    rows: [
      {
        c1: [
          { heading: "Ahmedabad", lines: ["A-1304 13th floor Sivanta One Business Park"] },
          { lines: ["adress: opp. nalli silk sarees, next to hare krishna complex, pritam nagar, paldi, ahmedabad, gujarat 380007"], upper: true },
        ],
        c2: [{ heading: "Contact Persons", lines: ["Ms. Eety Padia", "+91 8287660589", "+91 7669205346", "amd@jetsavetours.com"] }],
        c3: [SITE],
      },
    ],
  },
  {
    id: "2973",
    label: "Accounts",
    rows: [
      {
        c1: [{ heading: "Accounts", lines: [] }, { lines: [hq], upper: true }],
        c2: [
          { heading: "Contact Persons", lines: ["Mr. Sandeep Marwah", "+(91)-8130681188", "sandeep.marwah@jetsavetours.com", "+91-11-41199100 Ext. 228"] },
          { lines: ["Mr. Harish", "+(91)-8800395449", "dubai.visas@jetsavetours.com", "+91-11-41199100 Ext. 224"] },
        ],
        c3: [SITE],
      },
    ],
  },
];

export const departmentPopups: ContactPopup[] = [
  {
    id: "2976",
    label: "Ticketing & Tour Packages",
    rows: [
      {
        c1: [{ heading: "Ticketing & Tour Packages", lines: [] }],
        c2: [{ heading: "Mr. Kartik Sharma", lines: ["+(91)-9810211095", "kartik.sharma@jetsavetours.com"] }],
        c3: [SITE],
      },
      {
        c1: [{ heading: "Mr. Karan Sharma", lines: ["+(91)-9899916699", "karan.sharma@jetsavetours.com"] }],
        c2: [{ heading: "Mr. Aseem Sharma", lines: ["+(91)-9811796968", "aseem.sharma@jetsavetours.com"] }],
      },
    ],
  },
  {
    id: "2979",
    label: "New Business Development",
    rows: [
      {
        c1: [{ heading: "New Business Development", lines: [] }],
        c2: [{ heading: "Mr. Karan Sharma", lines: ["+(91)-9899916699", "karan.sharma@jetsavetours.com"] }],
        c3: [SITE],
      },
    ],
  },
  {
    id: "2982",
    label: "Travel Insurance",
    rows: [
      {
        c1: [{ heading: "Travel Insurance", lines: [] }],
        c2: [{ heading: "Mr. Harish", lines: ["+(91)-8800395449", "dubai.visas@jetsavetours.com", "+91-11-41199100 Ext. 224"] }],
        c3: [SITE],
      },
    ],
  },
  {
    id: "2985",
    label: "Escalations",
    rows: [
      {
        c1: [{ heading: "Escalations", lines: [] }],
        c2: [{ heading: "Mr. Aseem Sharma (CEO)", lines: ["+(91)-9811796968", "aseem.sharma@jetsavetours.com"] }],
        c3: [SITE],
      },
    ],
  },
  {
    id: "2988",
    label: "Attestations",
    rows: [
      {
        c1: [{ heading: "Attestation", lines: [] }],
        c2: [{ heading: "Mr. Ashish Tyagi", lines: ["+(91)-7290963943", "ashish.tyagi@jetsavetours.com", "Phone: +91-11-41199100 Ext. 209"] }],
        c3: [SITE],
      },
    ],
  },
];

export const allExecutivesLabel = "View all executive contact details";
export const allExecutivesPopupId = "2994";
export const executiveSearchLabel = "Search Executive By :";
