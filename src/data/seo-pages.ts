import type { Card, PageContent } from "@/lib/content";
import { branches } from "@/lib/site";

const home = { name: "Home", path: "/" };

function branch(id: "salem" | "madurai") {
  const found = branches.find((item) => item.id === id);
  if (!found) throw new Error(`Missing branch ${id}`);
  return found;
}

const salem = branch("salem");
const madurai = branch("madurai");

const salemPhone = { label: salem.shortLabel, tel: salem.tel, display: salem.display };
const maduraiPhone = { label: madurai.shortLabel, tel: madurai.tel, display: madurai.display };

const domesticFromSalem: Card[] = [
  { title: "Kerala", text: "Munnar, the backwaters and the coast.", href: "/domestic-tour-packages/south-india/kerala" },
  { title: "Ooty", text: "A Nilgiri stay. The sample can start with a Salem transfer.", href: "/domestic-tour-packages/south-india/ooty" },
  { title: "Coorg", text: "Plantation stays and waterfalls in Karnataka.", href: "/domestic-tour-packages/south-india/coorg" },
  { title: "Goa", text: "A beach stay in North or South Goa.", href: "/domestic-tour-packages/south-india/goa" },
  { title: "Kashmir", text: "Srinagar with days towards Gulmarg and Pahalgam.", href: "/domestic-tour-packages/north-india/kashmir" },
  { title: "Manali", text: "A Himachal hill stay, with Solang Valley.", href: "/domestic-tour-packages/north-india/manali" },
  { title: "Rajasthan", text: "Jaipur, Udaipur, Jaisalmer and the Golden Triangle.", href: "/domestic-tour-packages/north-india/rajasthan" },
  { title: "Andaman", text: "Port Blair, Havelock and Neil Island.", href: "/domestic-tour-packages/islands/andaman" },
];

const internationalCards: Card[] = [
  { title: "Dubai", text: "City time and an optional desert outing.", href: "/international-tour-packages/middle-east/dubai" },
  { title: "Singapore", text: "Gardens by the Bay, Sentosa and time to shop.", href: "/international-tour-packages/asia/singapore" },
  { title: "Malaysia", text: "Kuala Lumpur, with Langkawi or Penang on request.", href: "/international-tour-packages/asia/malaysia" },
  { title: "Thailand", text: "Bangkok and Pattaya, or a Phuket stay.", href: "/international-tour-packages/asia/thailand" },
  { title: "Bali", text: "Beach time and a temple or Ubud day.", href: "/international-tour-packages/asia/bali" },
  { title: "Sri Lanka", text: "Cultural triangle, Kandy, tea country and the coast.", href: "/international-tour-packages/asia/sri-lanka" },
  { title: "Maldives", text: "A resort stay. Meal plan and transfer are quoted.", href: "/international-tour-packages/asia/maldives" },
  { title: "Europe", text: "Cities and dates you choose. No fixed departure.", href: "/international-tour-packages/europe" },
];

export const packagesFromSalem: PageContent = {
  path: "/tour-packages-from-salem",
  title: "Tour Packages from Salem – Domestic & International | Christ Holidays",
  absolute: true,
  description:
    "Tour packages from Salem: Kerala, Ooty, Kashmir, Dubai, Singapore and more. Christ Holidays head office quotes on +91 96298 79026.",
  crumbs: [home, { name: "Tour packages from Salem", path: "/tour-packages-from-salem" }],
  eyebrow: "Salem head office",
  h1: "Tour Packages from Salem",
  intro: [
    "Christ Holidays & Travels plans tour packages from Salem at its head office. The company was founded in 2017 by Dr. B. Absal Sherif, who has worked in the travel industry since 2008. Call +91 96298 79026, which is also WhatsApp, and say whether you want a domestic holiday, a trip abroad, a honeymoon or a group.",
    "The pages linked below describe the kind of trip that can be planned. They do not show a fare. The Salem office replies with an outline and a written quote after you share dates and the number of travellers.",
  ],
  sections: [
    {
      heading: "Domestic tour packages from Salem",
      paragraphs: [
        "South India trips from Salem often mean Kerala, Ooty, Coorg or Goa. The Ooty outline can include a transfer from Salem when you ask for one. North India trips cover Kashmir, Manali and Rajasthan. Andaman is the island route, with Port Blair, Havelock and Neil Island. Munnar has its own page if the tea hills are the whole holiday. East India, including Sikkim, Darjeeling and Meghalaya, is arranged once the dates are known.",
        "Other towns in Tamil Nadu, Karnataka, Andhra Pradesh and Telangana can be added when you name them. They do not all have a package page. Sample day-by-day outlines are on the tour packages list. Days move if a ferry, a flight or your plan changes.",
      ],
      cards: domesticFromSalem,
    },
    {
      heading: "International tour packages from Salem",
      paragraphs: [
        "The head office also plans the international holidays on this website: Dubai, Singapore, Malaysia, Thailand, Bali, Sri Lanka, the Maldives and Europe. Africa and the Americas have no fixed package. Tell the office the country and the dates. Visa documents and appointments can be explained for the trip you choose. You submit the application, and the embassy decides the result.",
        "A longer note on overseas trips from this office is on the international tour packages from Salem page.",
      ],
      cards: internationalCards,
    },
    {
      heading: "Family, honeymoon and group trips from Salem",
      paragraphs: [
        "The same Salem number plans a honeymoon, a family holiday and a group tour. Say who is travelling and the pace you want. A company offsite uses the corporate tours page, with one point of contact for stays and transfers. Flights and hotels are arranged with the holiday, not as a separate surprise on the invoice. Group fares can be requested from the airline and are not promised until the airline confirms them.",
      ],
      cards: [
        { title: "Honeymoon packages", text: "Quieter trips for two.", href: "/travel-experiences/honeymoon-packages" },
        { title: "Group tours", text: "Families, friends and larger parties.", href: "/travel-experiences/group-tours" },
        { title: "Corporate tours", text: "Offsites from the Salem head office.", href: "/travel-experiences/corporate-tours" },
        { title: "Salem office", text: "Head office phone and WhatsApp +91 96298 79026.", href: "/locations/salem" },
      ],
    },
    {
      heading: "How booking works",
      paragraphs: [
        "Share the destination, approximate dates, the number of adults and children, and the kind of stay. The Salem team suggests a route and names the hotels in the quote. You review it before anything is booked. Stays, meals, transfers, sightseeing and tickets are confirmed only in that quote. This website does not take card payments. Any advance and the cancellation terms are written there too, because they depend on the suppliers.",
        "Which flight to use is agreed in the quote. The office does not publish a departure airport on this page.",
      ],
    },
  ],
  faqs: [
    {
      question: "Who do I call for a tour package from Salem?",
      answer:
        "Call the Salem head office on +91 96298 79026 or send a WhatsApp message to the same number. Madurai is +91 63743 95526 and Thoothukudi is +91 77081 04235 if another office is easier. Email is christholidaystravels@gmail.com.",
    },
    {
      question: "Do Salem tour packages show prices?",
      answer:
        "No. Dates, hotels and what you include change the figure. The written quote from Christ Holidays & Travels is the price to confirm. Prices, fares and visas are confirmed in that quote.",
    },
    {
      question: "Can a Salem package be a honeymoon or a group trip?",
      answer:
        "Yes. Say so when you enquire. Honeymoon, family, friends’ group and corporate trips are planned from the same head office. The group size changes the stays and the transfers.",
    },
    {
      question: "Which domestic places can the Salem office plan?",
      answer:
        "Kerala, Ooty, Coorg, Goa, Kashmir, Manali, Rajasthan and Andaman each have a page. Other places are planned when you name the towns. The Salem office will say whether the route fits the dates.",
    },
    {
      question: "Can the Salem office add flights and a visa?",
      answer:
        "Flights can be looked up around the holiday dates, and you see them before ticketing. Visa assistance covers the usual documents and appointments for the international trip you are booking. The embassy decides the visa. Read the flight booking and visa assistance pages for the steps.",
    },
  ],
  related: [
    { title: "International from Salem", text: "Overseas trips with the head office.", href: "/international-tour-packages-from-salem" },
    { title: "Salem office", text: "The head office page.", href: "/locations/salem" },
    { title: "Sample packages", text: "Day-by-day outlines. Enquire for the price.", href: "/tour-packages" },
  ],
  whatsapp: "Hello Christ Holidays, I want a tour package from Salem. Please call me on the Salem number if you need to.",
  phones: [salemPhone],
  quoteNote: true,
};

export const packagesFromMadurai: PageContent = {
  path: "/tour-packages-from-madurai",
  title: "Tour Packages from Madurai – Kerala, North India & Abroad",
  absolute: true,
  description:
    "Tour packages from Madurai: Kerala, North India, Dubai and Singapore. Call the Christ Holidays branch on +91 63743 95526.",
  crumbs: [home, { name: "Tour packages from Madurai", path: "/tour-packages-from-madurai" }],
  eyebrow: "Madurai branch",
  h1: "Tour Packages from Madurai",
  intro: [
    "Tour packages from Madurai are planned by the Christ Holidays & Travels branch on +91 63743 95526. The branch is a travel agency and tour operator for people who want a Madurai phone number. Salem, founded in 2017 by Dr. B. Absal Sherif, remains the head office and the WhatsApp number.",
    "Use this page to reach the trips the branch already describes: Kerala and other South Indian holidays, North India, and the international routes. No price is printed here.",
  ],
  sections: [
    {
      heading: "Kerala from Madurai",
      paragraphs: [
        "A Kerala holiday from Madurai usually mixes Munnar, the backwaters and a little time on the coast, or stays in the hills if that is the request. Alleppey houseboat nights, Thekkady and the beaches at Kovalam or Varkala are the stops travellers ask to include. The Kerala page and the Munnar page describe them. The Madurai office quotes the route after you give the dates.",
        "Ooty, Coorg and Goa are the other South Indian pages. Kodaikanal and Kanyakumari do not have package pages of their own. You can still ask the branch to include those towns. The South India page already says they are planned when you name them.",
      ],
      cards: [
        { title: "Kerala", text: "Hills, backwaters and the coast.", href: "/domestic-tour-packages/south-india/kerala" },
        { title: "Munnar", text: "Tea gardens and a cooler stay.", href: "/domestic-tour-packages/south-india/munnar" },
        { title: "Goa", text: "North or South Goa.", href: "/domestic-tour-packages/south-india/goa" },
        { title: "Ooty", text: "Nilgiri hills.", href: "/domestic-tour-packages/south-india/ooty" },
        { title: "South India", text: "The full southern list, including towns without a package page.", href: "/domestic-tour-packages/south-india" },
      ],
    },
    {
      heading: "North India from Madurai",
      paragraphs: [
        "Tour packages from Madurai to North India start with the three routes that have pages: Kashmir, Manali and Rajasthan. Kashmir is Srinagar with time towards Gulmarg and Pahalgam. Manali includes Solang Valley when you want that day. Rajasthan covers Jaipur, Udaipur, Jaisalmer and the Golden Triangle. Other northern towns are quoted on enquiry. Andaman remains the island option if you want beaches rather than hills or palaces.",
      ],
      cards: [
        { title: "North India", text: "Kashmir, Manali, Rajasthan and other routes.", href: "/domestic-tour-packages/north-india" },
        { title: "Kashmir", text: "A mountain circuit. Enquire for the price.", href: "/domestic-tour-packages/north-india/kashmir" },
        { title: "Manali", text: "A Himachal stay.", href: "/domestic-tour-packages/north-india/manali" },
        { title: "Rajasthan", text: "Palaces, lakes and the desert.", href: "/domestic-tour-packages/north-india/rajasthan" },
        { title: "Andaman", text: "An island holiday by air and ferry.", href: "/domestic-tour-packages/islands/andaman" },
      ],
    },
    {
      heading: "International from Madurai",
      paragraphs: [
        "Dubai, Singapore, Sri Lanka, Malaysia, Thailand, the Maldives and Bali are the international pages the Madurai branch uses. Europe is planned around the cities you choose. For a first trip abroad, open the international tour packages from Madurai page. It links the same destinations and the visa assistance steps, without ranking countries by how easy a visa is.",
      ],
      cards: [
        { title: "International from Madurai", text: "The overseas hub for this branch.", href: "/international-tour-packages-from-madurai" },
        { title: "Dubai", text: "A city holiday with an optional Abu Dhabi day.", href: "/international-tour-packages/middle-east/dubai" },
        { title: "Singapore", text: "A short family or first-visit outline.", href: "/international-tour-packages/asia/singapore" },
        { title: "Sri Lanka", text: "Culture, tea country and a beach finish.", href: "/international-tour-packages/asia/sri-lanka" },
      ],
    },
    {
      heading: "How the Madurai branch books",
      paragraphs: [
        "Call +91 63743 95526 with dates and group size. If you prefer to write, WhatsApp the Salem number +91 96298 79026. The branch suggests an itinerary. You change what does not fit. Flights, if you want them, are chosen with you and written into the quote. This page does not name an airport. The written quote is where any flight is confirmed.",
      ],
    },
  ],
  faqs: [
    {
      question: "How do I enquire about a tour package from Madurai?",
      answer:
        "Call the Madurai branch on +91 63743 95526. Tell them the destination, approximate dates and how many people are travelling. WhatsApp messages go to the Salem head office on +91 96298 79026. Email is christholidaystravels@gmail.com.",
    },
    {
      question: "Are Kerala tour packages from Madurai listed with a price?",
      answer:
        "The Kerala page describes the trip. It does not list a fare. The Madurai office quotes Munnar, the backwaters and the coast after you enquire. Prices, fares and visas are confirmed in your written quote.",
    },
    {
      question: "Can you plan North India travel from Madurai?",
      answer:
        "Yes. Kashmir, Manali and Rajasthan have pages, and other North India routes are quoted when you name the towns. The branch will say how the days fit together before you confirm.",
    },
    {
      question: "Do Madurai packages include flights?",
      answer:
        "They can. Flight options are looked up around your dates and shown to you before ticketing. A group request can be sent to the airline. Any special fare waits for the airline’s confirmation. The airport is not chosen on this page.",
    },
    {
      question: "Can the trip be a honeymoon or a group holiday?",
      answer:
        "Yes. Say that on the call. Honeymoon packages and group tours are planned from the Madurai office as well as from Salem. Corporate trips have a separate page if the travel is for a company.",
    },
  ],
  related: [
    { title: "Madurai office", text: "Branch phone +91 63743 95526.", href: "/locations/madurai" },
    { title: "International from Madurai", text: "Overseas trips from this branch.", href: "/international-tour-packages-from-madurai" },
    { title: "Packages from Salem", text: "The head-office version of this page.", href: "/tour-packages-from-salem" },
  ],
  whatsapp: "Hello Christ Holidays, I want a tour package from Madurai. Please ask the Madurai office to call me.",
  phones: [maduraiPhone],
  quoteNote: true,
};

export const internationalFromSalem: PageContent = {
  path: "/international-tour-packages-from-salem",
  title: "International Tour Packages from Salem | Christ Holidays",
  absolute: true,
  description:
    "International tour packages from the Salem head office: Dubai, Singapore, Thailand, Bali and more. Call +91 96298 79026.",
  crumbs: [
    home,
    { name: "Tour packages from Salem", path: "/tour-packages-from-salem" },
    { name: "International from Salem", path: "/international-tour-packages-from-salem" },
  ],
  eyebrow: "Salem head office",
  h1: "International Tour Packages from Salem",
  intro: [
    "International tour packages from Salem are handled at the Christ Holidays & Travels head office. Call +91 96298 79026 or use WhatsApp on that number. The company was founded in 2017 by Dr. B. Absal Sherif, who has been in the travel industry since 2008, including time with Country Club, Club Mahindra, Sterling Holidays and Radisson Hotel Group.",
    "Salem travellers use this office for a first trip abroad and for a return visit. The destination pages describe the holiday. The quote, not this page, names the hotel, the flights and any visa help you asked for.",
  ],
  sections: [
    {
      heading: "Where Salem travellers go",
      paragraphs: [
        "Dubai is a city stay with time for landmarks and a desert outing if you want one. Abu Dhabi can be an extra day. Singapore is the short city holiday, with Gardens by the Bay and Sentosa when you add them. Malaysia starts in Kuala Lumpur and can add Langkawi or Penang. Thailand is Bangkok and Pattaya, or Phuket, depending on the coast you prefer.",
        "Bali mixes a beach stay with a cultural day in Ubud or at a temple. Sri Lanka runs from the cultural triangle through Kandy and the tea country toward a beach. The Maldives is an island stay. The resort, the meal plan and the transfer from Malé are what change the quote. Europe is not a fixed departure. You choose the countries and the month. Africa and the Americas are discussed only when you name the country. There is no fixed package for them.",
      ],
      cards: internationalCards,
    },
    {
      heading: "Visa help with a Salem international trip",
      paragraphs: [
        "When the holiday needs a visa, the Salem team explains which documents are usually required and how appointments work. You submit the application. The embassy or authority decides the result. The visa assistance page is the longer description of that help. This site does not publish a separate list of visa countries. The trips above are the ones the office already plans.",
      ],
      cards: [
        { title: "Visa assistance", text: "Documents and appointments for the trip you are booking.", href: "/travel-services/visa-assistance" },
        { title: "Flight booking", text: "Tickets looked up around the same dates.", href: "/travel-services/flight-booking" },
        { title: "Salem office", text: "Head office, +91 96298 79026.", href: "/locations/salem" },
      ],
    },
    {
      heading: "Papers to have ready",
      paragraphs: [
        "Travellers are usually asked for a passport that is still valid for the trip, photographs in the size the application names, and the form itself. Many applications also ask for the hotel booking and the flight booking, and sometimes for bank papers. Those are general steps, not a Christ Holidays checklist that replaces the embassy’s own list. The Salem office reads that list with you for the country you picked. The office does not offer a separate passport-application service on this page.",
      ],
    },
  ],
  faqs: [
    {
      question: "Which international trips can the Salem office plan?",
      answer:
        "Dubai, Singapore, Malaysia, Thailand, Bali, Sri Lanka, the Maldives and Europe each have a page. Other countries, including Africa and the Americas, are discussed when you name them. Call +91 96298 79026.",
    },
    {
      question: "Which country is easiest for a first trip from Salem?",
      answer:
        "There is no ranking on this website. The right first trip depends on your dates, who is travelling, and the documents the embassy asks for. The Salem office will explain those documents for the destination you choose. It will not quote a success rate.",
    },
    {
      question: "Does the Salem office book the flights as well?",
      answer:
        "Yes, when you want them in the same quote. You see the options before a ticket is issued. The page does not name an airport. The written quote is where the flights are confirmed.",
    },
    {
      question: "How do I start an international quote from Salem?",
      answer:
        "Message WhatsApp or call +91 96298 79026 with the country, the month, the number of travellers and whether you need visa guidance. The head office replies with an outline. Prices, fares and visas are confirmed in your written quote.",
    },
  ],
  related: [
    { title: "All packages from Salem", text: "Domestic and international routes together.", href: "/tour-packages-from-salem" },
    { title: "International tours", text: "The full overseas section of the site.", href: "/international-tour-packages" },
    { title: "Madurai branch", text: "If a Madurai number is easier: +91 63743 95526.", href: "/locations/madurai" },
  ],
  whatsapp: "Hello Christ Holidays, I want an international tour package from Salem.",
  phones: [salemPhone],
  quoteNote: true,
};

export const internationalFromMadurai: PageContent = {
  path: "/international-tour-packages-from-madurai",
  title: "International Tour Packages from Madurai | Christ Holidays",
  absolute: true,
  description:
    "International tour packages from Madurai: Dubai, Singapore, Sri Lanka, Thailand and more. Call +91 63743 95526.",
  crumbs: [
    home,
    { name: "Tour packages from Madurai", path: "/tour-packages-from-madurai" },
    { name: "International from Madurai", path: "/international-tour-packages-from-madurai" },
  ],
  eyebrow: "Madurai branch",
  h1: "International Tour Packages from Madurai",
  intro: [
    "International tour packages from Madurai are quoted by the Christ Holidays & Travels branch on +91 63743 95526. People who want to stay on a Madurai call use this number. WhatsApp still reaches the Salem head office on +91 96298 79026. The company was founded in 2017 by Dr. B. Absal Sherif.",
    "This page is the overseas list for that branch. It is not a copy of the Salem page with the city name swapped. The calls, the examples and the next step are the Madurai office’s.",
  ],
  sections: [
    {
      heading: "Destinations the Madurai branch already plans",
      paragraphs: [
        "A Madurai-to-Dubai holiday is the city trip on the Dubai page: landmarks, time at the marina, and a desert outing if you add it. Singapore is the short break, useful for families and for a first visit. Sri Lanka is the loop through the cultural triangle, Kandy, Nuwara Eliya and a south-coast beach. The driving between those stops is real, so the quote follows the pace you want.",
        "Malaysia, Thailand, Bali and the Maldives are the other Asia pages. Choose Malaysia when you want Kuala Lumpur and maybe an island. Choose Thailand when you want Bangkok and a beach, or Phuket on its own. Choose Bali for a slower resort week. Choose the Maldives when the point is the island, not a city. Europe waits until you name the countries. There is no printed fare for any of these.",
      ],
      cards: [
        { title: "Dubai", text: "The Madurai-to-Dubai route starts on this page.", href: "/international-tour-packages/middle-east/dubai" },
        { title: "Singapore", text: "A few days in the city.", href: "/international-tour-packages/asia/singapore" },
        { title: "Sri Lanka", text: "Culture, tea and a beach, paced to the drive.", href: "/international-tour-packages/asia/sri-lanka" },
        { title: "Malaysia", text: "Kuala Lumpur first.", href: "/international-tour-packages/asia/malaysia" },
        { title: "Thailand", text: "City and beach, or Phuket.", href: "/international-tour-packages/asia/thailand" },
        { title: "Bali", text: "Resort time and one cultural day.", href: "/international-tour-packages/asia/bali" },
        { title: "Maldives", text: "An island stay around your dates.", href: "/international-tour-packages/asia/maldives" },
        { title: "Europe", text: "Only the cities you actually want.", href: "/international-tour-packages/europe" },
      ],
    },
    {
      heading: "Visa assistance for a Madurai international booking",
      paragraphs: [
        "Ask the Madurai branch to include visa guidance when you enquire. The team explains the documents usually required and how the appointment works. You still submit the form. The embassy or authority decides. Open the visa assistance page for that process. It covers Salem and Madurai together, and it does not promise an approval.",
      ],
      cards: [
        { title: "Visa assistance", text: "For trips the Madurai office is already planning.", href: "/travel-services/visa-assistance" },
        { title: "Madurai office", text: "Call +91 63743 95526.", href: "/locations/madurai" },
      ],
    },
    {
      heading: "A practical document list",
      paragraphs: [
        "Before an international trip, travellers usually gather a passport that covers the travel dates, photos that match the form, and the application itself. Embassies often ask to see where you will stay and how you will fly, and sometimes ask for bank papers. Bring the list the embassy published for that country. The Madurai office will go through it with you. That is visa guidance for the holiday. It is not a passport service, and it is not a guarantee.",
      ],
    },
  ],
  faqs: [
    {
      question: "Which countries are easiest for a first trip from Madurai?",
      answer:
        "The site does not rank countries, and it does not publish approval rates. Dubai, Singapore, Sri Lanka, Malaysia, Thailand, Bali, the Maldives and Europe are the trips the Madurai branch already plans. The team will tell you which documents that destination usually needs. You choose after you see that, not from a league table.",
    },
    {
      question: "Can I book a Madurai to Dubai tour with this office?",
      answer:
        "Yes. The Dubai page describes a city stay, a desert outing if you want one, and an optional day in Abu Dhabi. Call +91 63743 95526 with your dates. The branch will quote it. The price is not on the page.",
    },
    {
      question: "Will the Madurai branch help with the visa?",
      answer:
        "Yes, as guidance. You get the usual document list and the appointment steps. You submit the application. The embassy decides. Prices, fares and visas are confirmed in your written quote.",
    },
    {
      question: "Are flights included in an international package from Madurai?",
      answer:
        "Only if the quote says so. The branch can look up flights around your dates and show them before ticketing. This page does not name an airport. The flights you accept are written in the quote.",
    },
  ],
  related: [
    { title: "Tour packages from Madurai", text: "Kerala, North India and these international routes.", href: "/tour-packages-from-madurai" },
    { title: "Salem head office", text: "WhatsApp and the head office: +91 96298 79026.", href: "/locations/salem" },
    { title: "Asia tours", text: "Singapore, Thailand, Bali, Malaysia, the Maldives and Sri Lanka.", href: "/international-tour-packages/asia" },
  ],
  whatsapp: "Hello Christ Holidays, I want an international tour from Madurai. Please have the Madurai office call +91 63743 95526.",
  phones: [maduraiPhone],
  quoteNote: true,
};

export const visaAssistance: PageContent = {
  path: "/travel-services/visa-assistance",
  title: "Visa Assistance in Salem & Madurai | Christ Holidays & Travels",
  absolute: true,
  description:
    "Visa assistance in Salem and Madurai: documents, appointments and form review for trips Christ Holidays plans. The embassy decides.",
  crumbs: [
    home,
    { name: "Travel services", path: "/travel-services" },
    { name: "Visa assistance", path: "/travel-services/visa-assistance" },
  ],
  eyebrow: "Travel services",
  h1: "Visa Assistance in Salem and Madurai",
  intro: [
    "Christ Holidays & Travels helps with visa paperwork for the international holidays it plans from Salem and Madurai. The Salem head office is +91 96298 79026. The Madurai branch is +91 63743 95526. Thoothukudi, on +91 77081 04235, can start the same enquiry.",
    "The help is practical. The team explains which documents are usually required, how appointments work, and what to check on the form before you submit it. You submit the application. The embassy or authority decides the result.",
  ],
  sections: [
    {
      heading: "What help is given",
      paragraphs: [
        "For an international trip the offices can talk through the papers people are usually asked to carry, the appointment, and a review of the form you have filled. Hotel and flight bookings that the embassy asks to see can be the same bookings already in your holiday quote. The team does not lodge the application in your place, and it does not decide the outcome.",
        "A separate passport-application service is not described on this website. If you need a new passport, use the government process. Bring a valid passport to the visa conversation.",
      ],
    },
    {
      heading: "Trips this visa help sits alongside",
      paragraphs: [
        "Visa assistance is offered with the international holidays the offices already plan. Those pages are below. Ask the office about the country you want to visit, including a country in Africa or the Americas that does not have its own page yet.",
      ],
      cards: [
        { title: "Dubai", text: "City holidays, with visa steps if you need them.", href: "/international-tour-packages/middle-east/dubai" },
        { title: "Singapore", text: "A short international trip from Salem or Madurai.", href: "/international-tour-packages/asia/singapore" },
        { title: "Thailand", text: "Bangkok, Pattaya or Phuket.", href: "/international-tour-packages/asia/thailand" },
        { title: "Malaysia", text: "Kuala Lumpur and optional islands.", href: "/international-tour-packages/asia/malaysia" },
        { title: "Sri Lanka", text: "A circuit with several stops.", href: "/international-tour-packages/asia/sri-lanka" },
        { title: "Bali", text: "Beach and culture.", href: "/international-tour-packages/asia/bali" },
        { title: "Maldives", text: "An island stay.", href: "/international-tour-packages/asia/maldives" },
        { title: "Europe", text: "Schengen guidance can be part of the conversation.", href: "/international-tour-packages/europe" },
      ],
    },
    {
      heading: "How the process works",
      bullets: [
        "You tell Salem or Madurai the country, the travel dates and who is travelling.",
        "The office explains the documents usually required and how the appointment is booked.",
        "You fill the form. The team can review it with you before you submit.",
        "You submit the application to the embassy or the visa centre.",
        "The authority decides. Any visa fee or appointment you choose to pay is written in the quote, not guessed on this page.",
      ],
    },
  ],
  faqs: [
    {
      question: "Do you guarantee a visa?",
      answer:
        "No. Christ Holidays & Travels explains documents and appointments and can review the form with you. You submit the application. The embassy or authority decides the result. Prices, fares and visas are confirmed in your written quote.",
    },
    {
      question: "Which office handles visa help?",
      answer:
        "Both the Salem head office (+91 96298 79026) and the Madurai branch (+91 63743 95526). Thoothukudi (+91 77081 04235) can take the enquiry as well. WhatsApp reaches Salem.",
    },
    {
      question: "Which countries can you discuss?",
      answer:
        "The international holidays already on this website: Dubai, Singapore, Thailand, Malaysia, Sri Lanka, Bali, the Maldives and Europe. Name another country if that is the trip. The office will say whether it can plan the holiday and explain the visa steps.",
    },
    {
      question: "Can visa help be added to a tour package?",
      answer:
        "Yes. Ask for it when you enquire about an international tour from Salem or from Madurai. The written quote will show the holiday and the visa-related items separately if they are separate costs.",
    },
    {
      question: "Do you apply for passports?",
      answer:
        "Passport applications are not a service described on this website. Visa assistance starts from the passport you already hold and the trip you are booking.",
    },
  ],
  related: [
    { title: "Salem office", text: "Head office for visa questions: +91 96298 79026.", href: "/locations/salem" },
    { title: "Madurai office", text: "Branch number +91 63743 95526.", href: "/locations/madurai" },
    { title: "Flight booking", text: "Tickets for the same trip.", href: "/travel-services/flight-booking" },
  ],
  whatsapp: "Hello Christ Holidays, I need visa assistance for an international trip.",
  phones: [salemPhone, maduraiPhone],
  quoteNote: true,
};

export const flightBooking: PageContent = {
  path: "/travel-services/flight-booking",
  title: "Flight Ticket Booking in Salem & Madurai | Christ Holidays",
  absolute: true,
  description:
    "Flight and air ticket booking in Salem and Madurai with Christ Holidays. Domestic and international fares are confirmed in writing.",
  crumbs: [
    home,
    { name: "Travel services", path: "/travel-services" },
    { name: "Flight booking", path: "/travel-services/flight-booking" },
  ],
  eyebrow: "Travel services",
  h1: "Flight & Air Ticket Booking – Salem and Madurai",
  intro: [
    "Christ Holidays & Travels books domestic and international air tickets from Salem and Madurai. Call the Salem head office on +91 96298 79026 or the Madurai branch on +91 63743 95526. You see the options before anything is ticketed.",
    "Air ticket booking sits next to the holiday, the hotel and, when you need it, visa assistance. It can also be requested on its own. Either way, the fare you accept is the one in the written quote.",
  ],
  sections: [
    {
      heading: "Domestic and international tickets",
      paragraphs: [
        "Domestic tickets cover the holidays inside India on this site, from a short Ooty or Goa break to Kerala, Kashmir, Rajasthan and Andaman. International tickets cover Dubai, Singapore, Thailand, Malaysia, Bali, Sri Lanka, the Maldives, Europe and any other country the office has agreed to plan.",
        "Salem and Madurai customers use different flights depending on the date and the destination. The office confirms the flight with you, including which airport you leave from, and writes it into the quote.",
      ],
      cards: [
        { title: "Domestic tours", text: "The India holidays these tickets often join.", href: "/domestic-tour-packages" },
        { title: "International tours", text: "Overseas holidays that need a flight.", href: "/international-tour-packages" },
        { title: "Packages from Salem", text: "Start with the Salem head office.", href: "/tour-packages-from-salem" },
        { title: "Packages from Madurai", text: "Start with the Madurai branch.", href: "/tour-packages-from-madurai" },
      ],
    },
    {
      heading: "Group fares",
      paragraphs: [
        "Group travel can be requested from the airline. That request is something the Salem or Madurai office can send. A special group fare is not promised until the airline confirms it. Share the group size, the route and the dates when you call, so the request is specific.",
      ],
    },
    {
      heading: "What you receive",
      bullets: [
        "Flight options matched to the dates you gave.",
        "Time to choose before a ticket is issued.",
        "The chosen fare, baggage notes and timings written in the quote.",
        "A holiday, hotel or visa item added only if you asked for it.",
      ],
    },
  ],
  faqs: [
    {
      question: "Can I book only a flight, without a tour package?",
      answer:
        "Yes. Call Salem on +91 96298 79026 or Madurai on +91 63743 95526 and say you want an air ticket. You will see options before anything is issued. Prices, fares and visas are confirmed in your written quote.",
    },
    {
      question: "Do you book domestic and international flights?",
      answer:
        "Yes. Both. Domestic flights sit with India holidays such as Kerala, Kashmir and Andaman. International flights sit with Dubai, Singapore and the other overseas pages. The office confirms the itinerary with you.",
    },
    {
      question: "Can you request a group fare?",
      answer:
        "Yes. The office can ask the airline for a group. The airline has to confirm any special fare. Until that confirmation, the group price is not promised.",
    },
    {
      question: "Which airport will the ticket use?",
      answer:
        "The airport is not listed on this page. It is agreed when the office looks up flights for your date and destination, and it is written in the quote you accept.",
    },
    {
      question: "Which number is for flight booking?",
      answer:
        "Salem head office +91 96298 79026, also used for WhatsApp. Madurai branch +91 63743 95526. Thoothukudi +91 77081 04235. Email christholidaystravels@gmail.com.",
    },
  ],
  related: [
    { title: "Salem office", text: "Head office and WhatsApp.", href: "/locations/salem" },
    { title: "Madurai office", text: "Local branch number.", href: "/locations/madurai" },
    { title: "Visa assistance", text: "Documents and appointments for international trips.", href: "/travel-services/visa-assistance" },
  ],
  whatsapp: "Hello Christ Holidays, I want to book a flight ticket.",
  phones: [salemPhone, maduraiPhone],
  quoteNote: true,
};

export const pilgrimageTours: PageContent = {
  path: "/travel-experiences/pilgrimage-tours",
  title: "Pilgrimage Tours from Salem & Madurai | Christ Holidays",
  absolute: true,
  description:
    "Pilgrimage tours from Salem and Madurai: temple journeys and holy land trips planned by Christ Holidays. Call +91 96298 79026.",
  crumbs: [
    home,
    { name: "Group tours", path: "/travel-experiences/group-tours" },
    { name: "Pilgrimage tours", path: "/travel-experiences/pilgrimage-tours" },
  ],
  eyebrow: "Travel experiences",
  h1: "Pilgrimage Tours from Salem and Madurai",
  intro: [
    "Christ Holidays & Travels plans pilgrimage tours from its Salem head office, its Madurai branch and its Thoothukudi office. Families, friends and larger groups can travel together. Call Salem on +91 96298 79026 or Madurai on +91 63743 95526.",
    "Tell the office the shrine or the journey you want, the dates and how many people are travelling. The team replies with an outline. There is no printed fare and no fixed departure calendar on this page.",
  ],
  sections: [
    {
      heading: "Temple journeys and holy land trips",
      paragraphs: [
        "A pilgrimage can be a temple circuit in India or a holy land journey overseas. You name the places that matter. The offices already plan holidays through Kerala, Rajasthan, Sri Lanka and the other destination pages, and they can shape a pilgrimage around the temples or holy sites you ask for.",
        "Holy land trips are planned when that is the journey you want. The route, the stays and any visa steps are explained before you confirm. The embassy or authority decides a visa. This page does not list a set of holy sites or a month when a group leaves.",
      ],
    },
    {
      heading: "What can be arranged with the journey",
      paragraphs: [
        "The same offices book the hotels, the domestic or international air tickets, and a car or cab for the transfers and darshan days. A group fare can be requested from the airline and is not promised until the airline confirms it. Visa assistance is available for an overseas pilgrimage.",
      ],
      cards: [
        { title: "Group tours", text: "For families and larger parties travelling together.", href: "/travel-experiences/group-tours" },
        { title: "Flight booking", text: "Domestic and international air tickets.", href: "/travel-services/flight-booking" },
        { title: "Visa assistance", text: "Documents and appointments for an overseas journey.", href: "/travel-services/visa-assistance" },
        { title: "Car and cab rental", text: "A vehicle for the transfers and local days.", href: "/travel-services/car-rental" },
        { title: "Salem office", text: "Head office +91 96298 79026.", href: "/locations/salem" },
        { title: "Madurai office", text: "Branch +91 63743 95526.", href: "/locations/madurai" },
      ],
    },
    {
      heading: "How to ask for a pilgrimage quote",
      bullets: [
        "The temples or holy land places you want to visit.",
        "Approximate dates and whether they can move.",
        "Number of adults and children, and how rooms should be shared.",
        "Whether you need flights, a car or cab, and visa guidance.",
      ],
    },
  ],
  faqs: [
    {
      question: "Do you plan pilgrimage tours from Salem and Madurai?",
      answer:
        "Yes. Christ Holidays & Travels plans pilgrimage tours from Salem, Madurai and Thoothukudi. Call +91 96298 79026 or +91 63743 95526 with the places, dates and group size.",
    },
    {
      question: "Can a pilgrimage be a holy land trip?",
      answer:
        "Yes, when that is the journey you want. The office builds the route with you. Stays, flights and visa steps are in the written quote. The embassy decides any visa. Prices, fares and visas are confirmed in that quote.",
    },
    {
      question: "Is there a fixed pilgrimage departure?",
      answer:
        "No fixed departure is published here. These are trips planned around your dates and your group, in the same way as the other group tours.",
    },
    {
      question: "Can you arrange a car for darshan days?",
      answer:
        "Yes. A car or cab can be included for transfers and local travel. The quote names the vehicle and whether a driver is included. See car and cab rental for that service on its own.",
    },
  ],
  related: [
    { title: "Domestic tours", text: "India holidays that can include a temple stop.", href: "/domestic-tour-packages" },
    { title: "Sri Lanka", text: "A circuit that can be planned as a pilgrimage.", href: "/international-tour-packages/asia/sri-lanka" },
    { title: "Thoothukudi office", text: "Call +91 77081 04235.", href: "/locations/thoothukudi" },
  ],
  whatsapp: "Hello Christ Holidays, I want to plan a pilgrimage tour.",
  phones: [salemPhone, maduraiPhone],
  quoteNote: true,
};

export const carRental: PageContent = {
  path: "/travel-services/car-rental",
  title: "Car & Cab Rental in Salem & Madurai | Christ Holidays",
  absolute: true,
  description:
    "Car and cab rental from Christ Holidays in Salem and Madurai for holidays, local days and outstation trips. The quote names the vehicle.",
  crumbs: [
    home,
    { name: "Travel services", path: "/travel-services" },
    { name: "Car and cab rental", path: "/travel-services/car-rental" },
  ],
  eyebrow: "Travel services",
  h1: "Car and Cab Rental in Salem and Madurai",
  intro: [
    "Christ Holidays & Travels arranges cars and cabs from Salem, Madurai and Thoothukudi. Use one for the transfers on a holiday, for a local day, or for an outstation trip. Call Salem on +91 96298 79026 or Madurai on +91 63743 95526.",
    "Say how many people are travelling, how many days you need the vehicle, and whether a driver should be included. The written quote names the vehicle. This page does not list a fleet or a per-kilometre rate.",
  ],
  sections: [
    {
      heading: "When a car or cab is useful",
      paragraphs: [
        "Holiday transfers, a day of sightseeing, and the drive between stops on a South India trip are the usual requests. A pilgrimage group often needs a vehicle for darshan days. A honeymoon, a family holiday or a corporate group can add the same service.",
        "You can also ask for a car or cab on its own, without a tour package. The office still confirms the days, the route and the vehicle in writing before anything is booked.",
      ],
      cards: [
        { title: "Pilgrimage tours", text: "Temple and holy land journeys that often need a vehicle.", href: "/travel-experiences/pilgrimage-tours" },
        { title: "Honeymoon packages", text: "A quieter trip, with transfers if you want them.", href: "/travel-experiences/honeymoon-packages" },
        { title: "Group tours", text: "One vehicle plan for a larger party.", href: "/travel-experiences/group-tours" },
        { title: "Corporate tours", text: "Team movements with one point of contact.", href: "/travel-experiences/corporate-tours" },
        { title: "Packages from Salem", text: "Trips planned at the head office.", href: "/tour-packages-from-salem" },
        { title: "Packages from Madurai", text: "Trips planned with the Madurai branch.", href: "/tour-packages-from-madurai" },
      ],
    },
    {
      heading: "What the quote includes",
      bullets: [
        "The type of car or cab.",
        "Whether a driver is included.",
        "The days and the route you agreed.",
        "Any holiday, hotel or flight that you asked to combine with it.",
      ],
    },
  ],
  faqs: [
    {
      question: "Do you offer car and cab rental in Salem and Madurai?",
      answer:
        "Yes. Christ Holidays & Travels arranges cars and cabs from the Salem, Madurai and Thoothukudi offices. Call +91 96298 79026 or +91 63743 95526. Thoothukudi is +91 77081 04235.",
    },
    {
      question: "Can I hire a car without booking a tour?",
      answer:
        "Yes. Tell the office the days, the route and whether you need a driver. The vehicle is named in the written quote. Prices, fares and visas are confirmed in that quote.",
    },
    {
      question: "Will the cab pick us up for a flight?",
      answer:
        "Yes, when the transfer is part of what you ask for. The quote states the pickup. This page does not name an airport.",
    },
    {
      question: "Can a group or a pilgrimage use the same cars?",
      answer:
        "Yes. Share the group size so the office can suggest a vehicle that fits. A pilgrimage tour can include the car or cab for transfers and local travel.",
    },
  ],
  related: [
    { title: "Salem office", text: "Head office and WhatsApp.", href: "/locations/salem" },
    { title: "Madurai office", text: "Branch number +91 63743 95526.", href: "/locations/madurai" },
    { title: "Flight booking", text: "Air tickets for the same trip.", href: "/travel-services/flight-booking" },
  ],
  whatsapp: "Hello Christ Holidays, I need a car or cab.",
  phones: [salemPhone, maduraiPhone],
  quoteNote: true,
};
