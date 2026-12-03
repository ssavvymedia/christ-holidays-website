export const SITE_URL = "https://christholidaystravels.com";
export const SITE_NAME = "Christ Holidays & Travels";
export const LEGAL_NAME = "Christ Holiday's & Travels Pvt. Ltd.";
export const EMAIL = "christholidaystravels@gmail.com";
export const WHATSAPP_NUMBER = "919629879026";
export const WHATSAPP_DISPLAY = "+91 96298 79026";
export const WHATSAPP_URL = "https://wa.me/919629879026";
export const QUOTE_NOTE = "Prices, fares and visas are confirmed in your written quote.";

export const founder = {
  name: "Dr. B. Absal Sherif",
  qualifications: "BBA, MBA, Doctorate of Commerce",
  yearsInTravel: "18 years in travel, working in the industry since 2008",
  founded: 2017,
  previous: ["Country Club", "Club Mahindra", "Sterling Holidays", "Radisson Hotel Group"],
} as const;

export type OpeningHoursSpec = {
  /** Schema.org day names, for example "Monday" or "https://schema.org/Monday". */
  dayOfWeek: string[];
  /** 24-hour time, for example "09:30". */
  opens: string;
  /** 24-hour time, for example "18:30". */
  closes: string;
};

export type Branch = {
  id: "salem" | "madurai" | "thoothukudi";
  city: string;
  alsoKnownAs?: string;
  label: string;
  shortLabel: string;
  display: string;
  tel: string;
  phone: string;
  path: string;
  headOffice?: boolean;
  /** Google Business Profile name, when confirmed. */
  gbpName?: string;
  streetAddress?: string;
  postalCode?: string;
  /** Visitor-facing hours, for example "Mon–Sat 10:00–20:00, Sun 10:00–15:00". */
  hours?: string;
  openingHours?: OpeningHoursSpec[];
  mapUrl?: string;
};

/**
 * Public details for one office. Leave a field unset until the owner confirms it.
 * The page and the TravelAgency schema omit anything that is still empty.
 *
 * TODO: Salem street address and PIN. Public listings disagree (1/187 DV Challam Complex, No. 32, 15/183 Advaitha Ashram Road, Swarnapuri). Do not publish one until the owner picks it.
 * TODO: Thoothukudi street address and PIN.
 * TODO: Opening hours, map, and coordinates for Salem and Thoothukudi.
 * TODO: Landmark and areas served, only after the owner confirms them.
 * TODO: sameAs profile URLs for each office, only after the owner confirms the listing is theirs.
 */
export type OfficeProfile = {
  /** Name shown on the Google Business Profile, used as the TravelAgency name when set. */
  name?: string;
  streetAddress?: string;
  addressLocality?: string;
  addressRegion?: string;
  postalCode?: string;
  addressCountry?: string;
  latitude?: number;
  longitude?: number;
  /** Google Business Profile or Maps URL. Rendered as hasMap and a link. */
  mapUrl?: string;
  /** iframe src. The GBP place URL itself cannot be framed, so this is the embed form of the same verified place. */
  mapEmbedUrl?: string;
  openingHours?: OpeningHoursSpec[];
  hoursLabel?: string;
  sameAs?: string[];
};

const maduraiGbpUrl =
  "https://www.google.com/maps/place/Christ+Holidays+and+Travels+Pvt+Ltd/data=!4m2!3m1!1s0x0:0xc10ffbcef70d80a8";

export const officeProfiles: Record<Branch["id"], OfficeProfile> = {
  salem: {},
  madurai: {
    name: "Christ Holidays and Travels Pvt Ltd",
    streetAddress: "135, Munichalai Road",
    addressLocality: "Madurai",
    addressRegion: "Tamil Nadu",
    postalCode: "625009",
    addressCountry: "IN",
    latitude: 9.9201851,
    longitude: 78.1289262,
    mapUrl: maduraiGbpUrl,
    mapEmbedUrl: "https://maps.google.com/maps?q=9.9201851,78.1289262&z=16&output=embed",
    hoursLabel: "Monday–Saturday 10:00–20:00, Sunday 10:00–15:00",
    openingHours: [
      {
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "10:00",
        closes: "20:00",
      },
      {
        dayOfWeek: ["Sunday"],
        opens: "10:00",
        closes: "15:00",
      },
    ],
  },
  thoothukudi: {},
};

/**
 * Profiles that belong to the company.
 * TODO: add URLs only after the owner confirms Facebook, Instagram, Sulekha, IndiaMART and Justdial listings are theirs. The Namakkal Justdial listing is unconfirmed and must stay off this list.
 */
export const organizationSameAs: string[] = [];

/**
 * Countries named as a visa-assistance list.
 * TODO: publish this only after the owner confirms which visas the offices actually handle.
 */
export const visaCountries: readonly string[] = [];

export const branches: readonly Branch[] = [
  {
    id: "salem",
    city: "Salem",
    label: "Salem (Head Office)",
    shortLabel: "Salem",
    display: "+91 96298 79026",
    tel: "tel:+919629879026",
    phone: "+919629879026",
    path: "/locations/salem",
    headOffice: true,
  },
  {
    id: "madurai",
    city: "Madurai",
    label: "Madurai",
    shortLabel: "Madurai",
    display: "+91 63743 95526",
    tel: "tel:+916374395526",
    phone: "+916374395526",
    path: "/locations/madurai",
    gbpName: "Christ Holidays and Travels Pvt Ltd",
    streetAddress: "135, Munichalai Road",
    postalCode: "625009",
    hours: "Mon–Sat 10:00–20:00, Sun 10:00–15:00",
    mapUrl: maduraiGbpUrl,
    openingHours: [
      {
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "10:00",
        closes: "20:00",
      },
      {
        dayOfWeek: ["Sunday"],
        opens: "10:00",
        closes: "15:00",
      },
    ],
  },
  {
    id: "thoothukudi",
    city: "Thoothukudi",
    alsoKnownAs: "Tuticorin",
    label: "Thoothukudi (Tuticorin)",
    shortLabel: "Thoothukudi",
    display: "+91 77081 04235",
    tel: "tel:+917708104235",
    phone: "+917708104235",
    path: "/locations/thoothukudi",
  },
] as const;

export function whatsappLink(message?: string) {
  if (!message) return WHATSAPP_URL;
  return `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
}

export type NavItem = {
  href: string;
  label: string;
  children?: { href: string; label: string }[];
};

export const mainNav: NavItem[] = [
  { href: "/", label: "Home" },
  {
    href: "/domestic-tour-packages",
    label: "Domestic",
    children: [
      { href: "/domestic-tour-packages/south-india", label: "South India" },
      { href: "/domestic-tour-packages/north-india", label: "North India" },
      { href: "/domestic-tour-packages/islands", label: "Islands" },
      { href: "/domestic-tour-packages/east-india", label: "East India" },
    ],
  },
  {
    href: "/international-tour-packages",
    label: "International",
    children: [
      { href: "/international-tour-packages/asia", label: "Asia" },
      { href: "/international-tour-packages/middle-east", label: "Middle East" },
      { href: "/international-tour-packages/europe", label: "Europe" },
    ],
  },
  {
    href: "/destinations",
    label: "Destinations",
    children: [
      { href: "/tour-packages-from-salem", label: "Packages from Salem" },
      { href: "/tour-packages-from-madurai", label: "Packages from Madurai" },
      { href: "/international-tour-packages-from-salem", label: "International from Salem" },
      { href: "/international-tour-packages-from-madurai", label: "International from Madurai" },
    ],
  },
  { href: "/travel-experiences/honeymoon-packages", label: "Honeymoon" },
  {
    href: "/travel-experiences/group-tours",
    label: "Family & Groups",
    children: [
      { href: "/travel-experiences/family-holidays", label: "Family Holidays" },
      { href: "/travel-experiences/group-tours", label: "Group Tours" },
      { href: "/travel-experiences/pilgrimage-tours", label: "Pilgrimage Tours" },
      { href: "/travel-experiences/corporate-tours", label: "Corporate Tours" },
    ],
  },
  {
    href: "/travel-services",
    label: "Services",
    children: [
      { href: "/travel-services/flight-booking", label: "Flight Booking" },
      { href: "/travel-services/visa-assistance", label: "Visa Assistance" },
      { href: "/travel-services#hotels", label: "Hotels" },
      { href: "/travel-services/car-rental", label: "Car & Cab Rental" },
    ],
  },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export type Faq = { question: string; answer: string };

export const faqs: Faq[] = [
  {
    question: "How do I enquire about a holiday?",
    answer:
      "Message Christ Holidays & Travels on WhatsApp at +91 96298 79026, call the Salem, Madurai or Thoothukudi office, or use the enquiry form. Tell us the destination, dates and number of travellers. The team replies with options.",
  },
  {
    question: "Are package prices listed on the website?",
    answer:
      "No confirmed fares are published here. Holiday prices change with dates, hotels and what you include. Enquire for the price, and use the written quote as the figure to confirm.",
  },
  {
    question: "Can you plan a custom trip?",
    answer:
      "Yes. Share the destination, travel dates, who is travelling and any preferences such as a slower pace, a honeymoon, or travel with children. The team suggests an outline for you to review before anything is booked.",
  },
  {
    question: "Do you help with visas, flights and hotels?",
    answer:
      "Visa guidance, flight options and hotel bookings can be arranged with a holiday. Flight and hotel choices are confirmed with you. A visa application is prepared from the documents you provide. The embassy or authority decides the visa, not the agency.",
  },
  {
    question: "Which offices can I contact?",
    answer:
      "There are three offices in Tamil Nadu. Salem is the head office on +91 96298 79026, which is also the WhatsApp number. Madurai is +91 63743 95526. Thoothukudi, also called Tuticorin, is +91 77081 04235.",
  },
  {
    question: "What should I share to get a quote?",
    answer:
      "Destination or region, approximate dates, number of adults and children, and the kind of stay you prefer. Mention a honeymoon, a family trip, a group or a company tour if that applies.",
  },
  {
    question: "Can you arrange honeymoon, group and corporate travel?",
    answer:
      "Yes. Honeymoon, family, friends' group and corporate trips are planned from the same offices. Share the group size and the purpose of the trip so the itinerary, stays and transfers can be coordinated.",
  },
  {
    question: "What is included in a package?",
    answer:
      "The website describes the kind of holiday that can be planned. Stays, meals, transfers, sightseeing and tickets are listed in the quotation you receive. Only that quote confirms what is included and what is extra.",
  },
  {
    question: "How do payments and cancellations work?",
    answer:
      "This website does not take card payments. Any advance, balance date and cancellation terms are written in the quotation, because they depend on the hotels, airlines and other suppliers for that trip.",
  },
  {
    question: "Do you have a published street address?",
    answer:
      "The Madurai office, Christ Holidays and Travels Pvt Ltd, is at 135, Munichalai Road, Madurai 625009. It is open Monday to Saturday 10:00–20:00 and Sunday 10:00–15:00. Salem and Thoothukudi do not have a confirmed street address on this website yet. Call or WhatsApp those branches and the team will explain how to visit.",
  },
];
