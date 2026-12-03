export type Package = {
  slug: string;
  title: string;
  metaDescription: string;
  destination: string;
  region: string;
  category: "domestic" | "international";
  duration: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  overview: string;
  destinationPath: string;
  itinerary: { day: number; title: string; description: string }[];
  inclusions: string[];
  exclusions: string[];
};

const sharedInclusions = [
  "Stay, as agreed in the quote",
  "Breakfast where the quote includes it",
  "Transfers listed in the quote",
  "Sightseeing listed in the quote",
];

const sharedExclusions = [
  "Flights, unless the quote adds them",
  "Visa fees",
  "Meals that are not listed",
  "Entry tickets and activities you add later",
  "Personal expenses",
];

export const packages: Package[] = [
  {
    slug: "dubai-5-days-4-nights",
    title: "Dubai Tour Package",
    metaDescription:
      "Sample 5-day Dubai itinerary: city sights, a desert safari, the Marina and an optional Abu Dhabi day. Get a quote from our Tamil Nadu offices.",
    destination: "Dubai",
    region: "Middle East",
    category: "international",
    duration: "5 Days / 4 Nights",
    highlights: ["City time", "Desert outing", "Marina area", "Time for shopping"],
    image: "/assets/home/dubai.jpg",
    imageAlt: "Dubai skyline beside the water",
    destinationPath: "/international-tour-packages/middle-east/dubai",
    overview:
      "A sample Dubai outline for a first visit: a city stay, time for well-known landmarks, and a desert outing if you want one. The final hotels, tickets and price are confirmed after you enquire.",
    itinerary: [
      { day: 1, title: "Arrival", description: "Airport transfer to the hotel. The evening is free." },
      { day: 2, title: "City highlights", description: "A day for downtown landmarks and the mall area, adjusted to your pace." },
      { day: 3, title: "Desert outing", description: "A desert safari can be included. Confirm it in the quote." },
      { day: 4, title: "Marina and free time", description: "Time around the marina, or for shopping and an optional Abu Dhabi visit." },
      { day: 5, title: "Departure", description: "Transfer to the airport." },
    ],
    inclusions: sharedInclusions,
    exclusions: sharedExclusions,
  },
  {
    slug: "singapore-4-days-3-nights",
    title: "Singapore Tour Package",
    metaDescription:
      "Sample 4-day Singapore itinerary for families and first-timers: Gardens by the Bay, Marina Bay and Sentosa. Get a quote from Salem, Madurai or Tuticorin.",
    destination: "Singapore",
    region: "Asia",
    category: "international",
    duration: "4 Days / 3 Nights",
    highlights: ["City sights", "Gardens and the bay", "Sentosa time", "Shopping"],
    image: "/assets/home/singapore.jpg",
    imageAlt: "Singapore waterfront and city buildings",
    destinationPath: "/international-tour-packages/asia/singapore",
    overview:
      "A short Singapore sample for families or a first visit. Attractions such as Sentosa or the night safari are optional and priced in the quote.",
    itinerary: [
      { day: 1, title: "Arrival", description: "Airport transfer and check-in. Evening free." },
      { day: 2, title: "City highlights", description: "Gardens by the Bay, Marina Bay and nearby sights, as agreed." },
      { day: 3, title: "Leisure day", description: "Sentosa or another attraction, plus time to shop." },
      { day: 4, title: "Departure", description: "Transfer to the airport." },
    ],
    inclusions: sharedInclusions,
    exclusions: sharedExclusions,
  },
  {
    slug: "kashmir-6-days-5-nights",
    title: "Kashmir Tour Package",
    metaDescription:
      "Sample 6-day Kashmir itinerary: Srinagar, a houseboat option, Gulmarg and Pahalgam day trips. Get a quote from Christ Holidays & Travels.",
    destination: "Kashmir",
    region: "North India",
    category: "domestic",
    duration: "6 Days / 5 Nights",
    highlights: ["Srinagar stay", "Gulmarg day", "Pahalgam day", "Garden or lake visit"],
    image: "/assets/home/kashmir.jpg",
    imageAlt: "A lake and mountains in Kashmir",
    destinationPath: "/domestic-tour-packages/north-india/kashmir",
    overview:
      "A sample Kashmir circuit through Srinagar with day trips towards Gulmarg and Pahalgam. Houseboat nights, gondola tickets and the exact route depend on the season and your quote.",
    itinerary: [
      { day: 1, title: "Arrive in Srinagar", description: "Transfer to the hotel or houseboat. Evening free." },
      { day: 2, title: "Srinagar", description: "Gardens and a lake visit, as the day allows." },
      { day: 3, title: "Gulmarg", description: "A day trip for mountain views. Gondola rides are optional." },
      { day: 4, title: "Pahalgam", description: "A scenic drive and time in the valley." },
      { day: 5, title: "Leisure", description: "A free day in Srinagar, or an optional local outing." },
      { day: 6, title: "Departure", description: "Transfer for your onward journey." },
    ],
    inclusions: sharedInclusions,
    exclusions: sharedExclusions,
  },
  {
    slug: "bali-5-days-4-nights",
    title: "Bali Tour Package",
    metaDescription:
      "Sample 5-day Bali itinerary mixing beach time, Ubud and temple visits, and a free day. Get a Bali quote from our Salem, Madurai or Tuticorin office.",
    destination: "Bali",
    region: "Asia",
    category: "international",
    duration: "5 Days / 4 Nights",
    highlights: ["Beach time", "Ubud or a temple visit", "Leisure day", "Local sightseeing"],
    image: "/assets/home/bali.jpg",
    imageAlt: "A temple gateway and tropical greenery in Bali",
    destinationPath: "/international-tour-packages/asia/bali",
    overview:
      "A relaxed Bali sample that mixes a beach stay with a cultural day. The resort area, private transfers and any tours are set in the quote.",
    itinerary: [
      { day: 1, title: "Arrival", description: "Airport transfer to the hotel. Evening free." },
      { day: 2, title: "Cultural day", description: "A temple or Ubud visit, chosen with you." },
      { day: 3, title: "Leisure", description: "Beach time or an optional activity." },
      { day: 4, title: "Free day", description: "Shopping, a spa or more sightseeing." },
      { day: 5, title: "Departure", description: "Transfer to the airport." },
    ],
    inclusions: sharedInclusions,
    exclusions: sharedExclusions,
  },
  {
    slug: "kerala-5-days-4-nights",
    title: "Kerala Tour Package",
    metaDescription:
      "Sample 5-day Kerala itinerary: Kochi, Munnar tea country and an Alleppey houseboat night. Get a quote from our Salem, Madurai or Tuticorin office.",
    destination: "Kerala",
    region: "South India",
    category: "domestic",
    duration: "5 Days / 4 Nights",
    highlights: ["Munnar hills", "Backwater stay", "Transfers between stops", "Leisure time"],
    image: "/assets/home/kerala.jpg",
    imageAlt: "Backwaters and palm trees in Kerala",
    destinationPath: "/domestic-tour-packages/south-india/kerala",
    overview:
      "A sample Kochi, Munnar and Alleppey outline. Houseboat nights and hill stays are common requests. The quote confirms the route, hotels and price.",
    itinerary: [
      { day: 1, title: "Arrive in Kochi", description: "Pickup and transfer towards the first stay. Evening free." },
      { day: 2, title: "Munnar", description: "Tea-country views and a relaxed hill day." },
      { day: 3, title: "Munnar to the backwaters", description: "Drive towards Alleppey. A houseboat night can be included." },
      { day: 4, title: "Backwaters", description: "Time on the water, then an evening on land if the plan needs it." },
      { day: 5, title: "Departure", description: "Transfer to Kochi or your departure point." },
    ],
    inclusions: sharedInclusions,
    exclusions: sharedExclusions,
  },
  {
    slug: "thailand-5-days-4-nights",
    title: "Thailand Tour Package",
    metaDescription:
      "Sample 5-day Thailand itinerary for Bangkok and Pattaya, or Phuket and the islands. Get a Thailand quote from Christ Holidays & Travels.",
    destination: "Thailand",
    region: "Asia",
    category: "international",
    duration: "5 Days / 4 Nights",
    highlights: ["Bangkok or Pattaya", "Beach time", "City sights", "Leisure evening"],
    image: "/assets/home/thailand.jpg",
    imageAlt: "A Thai temple roof against the sky",
    destinationPath: "/international-tour-packages/asia/thailand",
    overview:
      "A sample Thailand holiday that can focus on Bangkok and Pattaya or on Phuket. Tell the team which coast or city you prefer. Enquire for the price.",
    itinerary: [
      { day: 1, title: "Arrival", description: "Airport transfer and check-in." },
      { day: 2, title: "City or beach day", description: "Sightseeing in the city you chose, or a beach day." },
      { day: 3, title: "Second base", description: "Transfer to Pattaya, Phuket or a nearby beach, if that is the plan." },
      { day: 4, title: "Leisure", description: "Free time or an optional island outing." },
      { day: 5, title: "Departure", description: "Transfer to the airport." },
    ],
    inclusions: sharedInclusions,
    exclusions: sharedExclusions,
  },
  {
    slug: "maldives-5-days-4-nights",
    title: "Maldives Tour Package",
    metaDescription:
      "Sample 5-day Maldives resort stay with speedboat or domestic-flight transfers from Malé. Resort, meal plan and price are set in your quote.",
    destination: "Maldives",
    region: "Asia",
    category: "international",
    duration: "5 Days / 4 Nights",
    highlights: ["Island stay", "Quiet beach time", "Speedboat or flight transfer", "Resort meals if quoted"],
    image: "/assets/home/maldives.jpg",
    imageAlt: "Turquoise water and a sandy Maldives shoreline",
    destinationPath: "/international-tour-packages/asia/maldives",
    overview:
      "A sample island stay. Resort level, meal plan and the transfer from Malé change the price, so nothing is listed as a fixed fare. Enquire with your dates.",
    itinerary: [
      { day: 1, title: "Arrive in Malé", description: "Meet the resort transfer by speedboat or domestic flight, as quoted." },
      { day: 2, title: "Island day", description: "Time at the resort. Water activities are optional." },
      { day: 3, title: "Leisure", description: "A free day on the island." },
      { day: 4, title: "Leisure", description: "Another day at the resort, or a short outing if the resort offers one." },
      { day: 5, title: "Departure", description: "Transfer back to Malé for your flight." },
    ],
    inclusions: sharedInclusions,
    exclusions: sharedExclusions,
  },
  {
    slug: "andaman-6-days-5-nights",
    title: "Andaman Tour Package",
    metaDescription:
      "Sample 6-day Andaman itinerary: Port Blair, Havelock (Swaraj Dweep) and Neil Island by ferry. Get a quote from our Tamil Nadu offices.",
    destination: "Andaman",
    region: "Islands",
    category: "domestic",
    duration: "6 Days / 5 Nights",
    highlights: ["Port Blair", "Havelock", "Neil Island", "Beach time"],
    image: "/assets/home/andaman.jpg",
    imageAlt: "Clear sea water and a beach in the Andaman Islands",
    destinationPath: "/domestic-tour-packages/islands/andaman",
    overview:
      "A sample Port Blair, Havelock (Swaraj Dweep) and Neil Island (Shaheed Dweep) route. Ferry timings change the order of days. Enquire for the price.",
    itinerary: [
      { day: 1, title: "Port Blair", description: "Airport pickup and a light city introduction, such as the Cellular Jail light show if it is running." },
      { day: 2, title: "To Havelock", description: "Ferry to Havelock and check-in. Beach time." },
      { day: 3, title: "Havelock", description: "Radhanagar Beach and a free afternoon." },
      { day: 4, title: "Neil Island", description: "Ferry to Neil Island for a quieter beach day." },
      { day: 5, title: "Return to Port Blair", description: "Ferry back and a free evening." },
      { day: 6, title: "Departure", description: "Transfer to the airport." },
    ],
    inclusions: sharedInclusions,
    exclusions: sharedExclusions,
  },
  {
    slug: "goa-4-days-3-nights",
    title: "Goa Tour Package",
    metaDescription:
      "Sample 4-day Goa beach holiday in North or South Goa, with optional Old Goa sightseeing. Get a Goa quote from Salem, Madurai or Tuticorin.",
    destination: "Goa",
    region: "South India",
    category: "domestic",
    duration: "4 Days / 3 Nights",
    highlights: ["North or South Goa stay", "Beach time", "Optional sightseeing", "Leisure evenings"],
    image: "/assets/home/goa.jpg",
    imageAlt: "A sandy Goa beach with the sea in the background",
    destinationPath: "/domestic-tour-packages/south-india/goa",
    overview:
      "A short Goa beach stay. North Goa and South Goa have a different pace. Tell the team which you prefer. Enquire for the price.",
    itinerary: [
      { day: 1, title: "Arrival", description: "Pickup from the airport, station or bus stand and transfer to the hotel." },
      { day: 2, title: "Beach day", description: "Time on the beach. Water sports can be added." },
      { day: 3, title: "Sightseeing or leisure", description: "Old Goa churches, a fort, or a free day." },
      { day: 4, title: "Departure", description: "Transfer to your departure point." },
    ],
    inclusions: sharedInclusions,
    exclusions: sharedExclusions,
  },
  {
    slug: "ooty-3-days-2-nights",
    title: "Ooty Tour Package",
    metaDescription:
      "Sample 3-day Ooty and Coonoor trip: Botanical Garden, Ooty Lake and Doddabetta, with Salem pickup on request. Get a quote from Christ Holidays.",
    destination: "Ooty",
    region: "South India",
    category: "domestic",
    duration: "3 Days / 2 Nights",
    highlights: ["Botanical Garden", "Ooty Lake", "Doddabetta or Coonoor", "Cool-weather stay"],
    image: "/assets/home/ooty.jpg",
    imageAlt: "Green hills and tea slopes around Ooty",
    destinationPath: "/domestic-tour-packages/south-india/ooty",
    overview:
      "A short Nilgiris outline from our Tamil Nadu offices. Coonoor can be added. Enquire for the price and the pickup point.",
    itinerary: [
      { day: 1, title: "Arrive in Ooty", description: "Transfer from the nearest railhead or from Salem, as agreed. Evening free." },
      { day: 2, title: "Ooty and Coonoor", description: "Gardens, the lake and a Coonoor visit if you want it." },
      { day: 3, title: "Departure", description: "Morning at leisure, then the return transfer." },
    ],
    inclusions: sharedInclusions,
    exclusions: sharedExclusions,
  },
  {
    slug: "malaysia-5-days-4-nights",
    title: "Malaysia Tour Package",
    metaDescription:
      "Sample 5-day Malaysia itinerary: Kuala Lumpur with Langkawi, Penang or Genting. Get a Malaysia quote from our Salem, Madurai or Tuticorin office.",
    destination: "Malaysia",
    region: "Asia",
    category: "international",
    duration: "5 Days / 4 Nights",
    highlights: ["Kuala Lumpur", "Optional Langkawi or Penang", "City sights", "Leisure time"],
    image: "/assets/home/malaysia.jpg",
    imageAlt: "Petronas Towers in Kuala Lumpur",
    destinationPath: "/international-tour-packages/asia/malaysia",
    overview:
      "A sample that starts in Kuala Lumpur and can add Langkawi or Penang. The quote sets the cities, hotels and price.",
    itinerary: [
      { day: 1, title: "Arrive in Kuala Lumpur", description: "Airport transfer and check-in." },
      { day: 2, title: "Kuala Lumpur", description: "Petronas Towers area, a city tour and time to shop." },
      { day: 3, title: "Second city", description: "Fly or drive towards Langkawi, Penang or Genting, if that is the plan." },
      { day: 4, title: "Leisure", description: "Beach, heritage streets or a free day." },
      { day: 5, title: "Departure", description: "Transfer to the airport." },
    ],
    inclusions: sharedInclusions,
    exclusions: sharedExclusions,
  },
  {
    slug: "sri-lanka-6-days-5-nights",
    title: "Sri Lanka Tour Package",
    metaDescription:
      "Sample 6-day Sri Lanka loop: Sigiriya, Kandy, Nuwara Eliya tea country and a south-coast beach. Get a quote from Christ Holidays & Travels.",
    destination: "Sri Lanka",
    region: "Asia",
    category: "international",
    duration: "6 Days / 5 Nights",
    highlights: ["Cultural triangle", "Kandy", "Tea country", "A beach finish"],
    image: "/assets/home/srilanka.jpg",
    imageAlt: "A coastal railway and green hills in Sri Lanka",
    destinationPath: "/international-tour-packages/asia/sri-lanka",
    overview:
      "A sample loop from the cultural triangle towards Kandy, Nuwara Eliya and a south-coast beach. The driving time is real, so the quote will match the pace you want.",
    itinerary: [
      { day: 1, title: "Arrival", description: "Pickup in Colombo or at the airport and transfer to the first stop." },
      { day: 2, title: "Cultural triangle", description: "Sigiriya or Dambulla, as the day allows." },
      { day: 3, title: "Kandy", description: "Drive to Kandy and a temple visit." },
      { day: 4, title: "Tea country", description: "Nuwara Eliya and a tea-estate stop." },
      { day: 5, title: "Beach", description: "Continue to Bentota, Galle or Mirissa." },
      { day: 6, title: "Departure", description: "Transfer back towards Colombo." },
    ],
    inclusions: sharedInclusions,
    exclusions: sharedExclusions,
  },
  {
    slug: "europe-multi-city",
    title: "Europe Tour Package",
    metaDescription:
      "Sample multi-city Europe itinerary built around the countries and month you choose, with Schengen visa guidance. Get a quote from Christ Holidays.",
    destination: "Europe",
    region: "Europe",
    category: "international",
    duration: "Dates on request",
    highlights: ["Cities you choose", "Rail or road between stops", "Hotel stays", "A pace that suits the group"],
    image: "/assets/home/europe.jpg",
    imageAlt: "A European city street with historic buildings",
    destinationPath: "/international-tour-packages/europe",
    overview:
      "Europe trips are built around the countries and dates you choose. This is not a fixed departure. Share the cities, the month and the group size, and enquire for the price.",
    itinerary: [
      { day: 1, title: "First city", description: "Arrival and a light introduction to the first city." },
      { day: 2, title: "First city", description: "A sightseeing day planned around the places you care about." },
      { day: 3, title: "Travel day", description: "Train or a short flight to the next city." },
      { day: 4, title: "Second city", description: "Time in the second city." },
      { day: 5, title: "Further cities or departure", description: "Add more cities, or start the journey home. The quote sets the length." },
    ],
    inclusions: sharedInclusions,
    exclusions: sharedExclusions,
  },
];

export const featuredPackageSlugs = [
  "dubai-5-days-4-nights",
  "singapore-4-days-3-nights",
  "kashmir-6-days-5-nights",
  "bali-5-days-4-nights",
  "kerala-5-days-4-nights",
  "thailand-5-days-4-nights",
  "maldives-5-days-4-nights",
  "andaman-6-days-5-nights",
];
