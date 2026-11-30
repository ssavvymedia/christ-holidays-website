import type { PageContent } from "@/lib/content";
import { branches } from "@/lib/site";

const home = { name: "Home", path: "/" };
const offices = { name: "Offices", path: "/locations" };

function branch(id: "salem" | "madurai") {
  const found = branches.find((item) => item.id === id);
  if (!found) throw new Error(`Missing branch ${id}`);
  return found;
}

const salem = branch("salem");
const madurai = branch("madurai");

const tripCards = [
  { title: "Kerala", href: "/domestic-tour-packages/south-india/kerala" },
  { title: "Kashmir", href: "/domestic-tour-packages/north-india/kashmir" },
  { title: "Goa", href: "/domestic-tour-packages/south-india/goa" },
  { title: "Ooty", href: "/domestic-tour-packages/south-india/ooty" },
  { title: "Coorg", href: "/domestic-tour-packages/south-india/coorg" },
  { title: "Andaman", href: "/domestic-tour-packages/islands/andaman" },
  { title: "Dubai", href: "/international-tour-packages/middle-east/dubai" },
  { title: "Singapore", href: "/international-tour-packages/asia/singapore" },
  { title: "Thailand", href: "/international-tour-packages/asia/thailand" },
  { title: "Bali", href: "/international-tour-packages/asia/bali" },
  { title: "Malaysia", href: "/international-tour-packages/asia/malaysia" },
  { title: "Sri Lanka", href: "/international-tour-packages/asia/sri-lanka" },
  { title: "Maldives", href: "/international-tour-packages/asia/maldives" },
];

export const salemLocation: PageContent = {
  path: "/locations/salem",
  title: "Travel Agency in Salem | Tour Packages & Visa Help – Christ Holidays",
  absolute: true,
  description:
    "Salem head office of Christ Holidays & Travels since 2017. Domestic & international tour packages, honeymoons, flights and visa help. Call +91 96298 79026.",
  crumbs: [home, offices, { name: "Salem", path: "/locations/salem" }],
  eyebrow: "Head office",
  h1: "Travel Agency in Salem – Christ Holidays & Travels (Head Office)",
  intro: [
    "Christ Holidays & Travels is a travel agency and tour operator with its head office in Salem. Dr. B. Absal Sherif founded the company in 2017. He has worked in the travel industry since 2008, and holds a BBA, an MBA and a Doctorate of Commerce. Before he started the company he worked with Country Club, Club Mahindra, Sterling Holidays and Radisson Hotel Group.",
    "Call the Salem office on +91 96298 79026. That number is also the company WhatsApp. Families, couples and groups use it to plan a holiday inside India or overseas, and to ask about flights, hotels and visa documents for the same trip.",
  ],
  sections: [
    {
      heading: "What the Salem office plans",
      paragraphs: [
        "The head office plans domestic holidays, international holidays, honeymoons, group trips and corporate travel. A custom trip starts with the destination, the dates, who is travelling and any preference such as a slower pace, a honeymoon, or travel with children. The team suggests an outline before anything is booked.",
        "Flights are looked up around those dates. You see the options before a ticket is issued. Group travel can be requested from the airline. A special group fare is not promised until the airline confirms it. Hotels are shortlisted to the area, the budget and the kind of trip, then named in the quote.",
        "For an international trip the Salem team can explain which documents are usually required and how appointments work. You submit the application. The embassy or authority decides the result. Prices, fares and visas are confirmed in your written quote. The website does not take card payments.",
      ],
    },
    {
      heading: "Services from Salem",
      paragraphs: [
        "Each service below is the same work the Salem head office already does with a holiday. Open the page for the detail, then call +91 96298 79026 if you want that office to start the file.",
      ],
      cards: [
        { title: "Domestic tours", href: "/domestic-tour-packages" },
        { title: "International tours", href: "/international-tour-packages" },
        { title: "Tour packages from Salem", href: "/tour-packages-from-salem" },
        { title: "International from Salem", href: "/international-tour-packages-from-salem" },
        { title: "Honeymoon packages", href: "/travel-experiences/honeymoon-packages" },
        { title: "Group tours", href: "/travel-experiences/group-tours" },
        { title: "Corporate tours", href: "/travel-experiences/corporate-tours" },
        { title: "Flight booking", href: "/travel-services/flight-booking" },
        { title: "Visa assistance", href: "/travel-services/visa-assistance" },
        { title: "Hotels", href: "/travel-services#hotels" },
        { title: "Pilgrimage tours", href: "/travel-experiences/pilgrimage-tours" },
        { title: "Car and cab rental", href: "/travel-services/car-rental" },
      ],
    },
    {
      heading: "Popular trips from Salem",
      paragraphs: [
        "Kerala, Kashmir, Goa, Ooty, Coorg, Andaman, Dubai, Singapore, Thailand, Bali, Malaysia, Sri Lanka and the Maldives each have a page, as do Munnar, Manali, Rajasthan and Europe. The Ooty sample can include a transfer from Salem when you agree that. Other towns, and Sikkim, Darjeeling or Meghalaya, are planned when you name them.",
      ],
      cards: tripCards,
    },
    {
      heading: "How a Salem booking works",
      paragraphs: [
        "You call +91 96298 79026, send a WhatsApp message to that number, or email christholidaystravels@gmail.com. Say where you want to go, roughly when, how many adults and children are travelling, and whether it is a honeymoon, a family holiday, a group or a company tour.",
        "The head office replies with a suggested route, stay options and a written quote. You can ask for a slower day, a different hotel area, or a stop to be dropped. Stays, meals, transfers, sightseeing and tickets are listed in that quote. Only the quote confirms what is included and what is extra.",
        "When you accept it, the Salem team confirms the bookings and stays in touch before and during the trip. The Madurai branch on +91 63743 95526 and the Thoothukudi office on +91 77081 04235 can start the same kind of enquiry. WhatsApp for the company still arrives on the Salem number.",
      ],
    },
  ],
  faqs: [
    {
      question: "Is there a travel agency in Salem for international tours?",
      answer:
        "Yes. Christ Holidays & Travels plans international holidays from its Salem head office, together with domestic trips. Singapore, Dubai, Thailand, Malaysia, Bali, Sri Lanka, the Maldives and Europe each have a page. Other countries are discussed when you name them. Call +91 96298 79026 or start from the international tour packages from Salem page.",
    },
    {
      question: "Do you help with visas in Salem?",
      answer:
        "Yes. For an international trip the Salem team explains which documents are usually required and how appointments work. You submit the application. The embassy or authority decides the result. The visa assistance page sets out those steps. Visa help is included in the written quote only when you ask for it.",
    },
    {
      question: "Can the Salem office arrange flights and hotels?",
      answer:
        "Yes. Flights are shown before a ticket is issued. A group fare can be requested and is not promised until the airline confirms it. Hotels are named in the quote.",
    },
    {
      question: "How do I get a quote from the Salem office?",
      answer:
        "Share the destination, approximate dates, the number of adults and children, and the kind of stay you prefer. Mention a honeymoon, a family trip, a group or a company tour if that applies. Use WhatsApp or phone on +91 96298 79026, email christholidaystravels@gmail.com, or the contact form. The form opens WhatsApp and does not store the message on the website.",
    },
    {
      question: "Can you plan a honeymoon, group trip or corporate trip from Salem?",
      answer:
        "Yes. Honeymoon, family, friends' group and corporate trips are planned from the Salem head office. Share the group size and the purpose of the trip so the stays and transfers can be coordinated. Honeymoon packages, group tours and corporate tours each have their own page.",
    },
  ],
  related: [
    { title: "Madurai office", text: "The Madurai branch number is +91 63743 95526.", href: "/locations/madurai" },
    { title: "Thoothukudi office", text: "Thoothukudi, also called Tuticorin, is +91 77081 04235.", href: "/locations/thoothukudi" },
    { title: "About the company", text: "Founded in 2017 by Dr. B. Absal Sherif.", href: "/about" },
  ],
  whatsapp: "Hello Christ Holidays, I would like to speak with the Salem head office about a holiday.",
  phones: [{ label: salem.shortLabel, tel: salem.tel, display: salem.display }],
};

export const maduraiLocation: PageContent = {
  path: "/locations/madurai",
  title: "Travel Agency in Madurai | Tour Operators – Christ Holidays & Travels",
  absolute: true,
  description:
    "Christ Holidays & Travels Madurai branch: domestic & international tour packages, honeymoons, group tours, flights and visa help. Call +91 63743 95526.",
  crumbs: [home, offices, { name: "Madurai", path: "/locations/madurai" }],
  eyebrow: "Madurai branch",
  h1: "Travel Agency & Tour Operator in Madurai",
  intro: [
    "Christ Holidays & Travels is a travel agency and tour operator in Madurai. The Madurai branch is the local number for travellers who want to speak to someone in the city: +91 63743 95526. The company was founded in 2017 by Dr. B. Absal Sherif, who has worked in the travel industry since 2008. Salem is the head office. Thoothukudi, also called Tuticorin, is the third office.",
    "Domestic tour operators in Madurai and international tour operators in Madurai are the same team here. You can plan a holiday inside India, a trip abroad, a honeymoon, a group departure or a company movement, and ask about flights, hotels and visa steps in the same conversation.",
  ],
  sections: [
    {
      heading: "The Madurai branch",
      paragraphs: [
        "Call +91 63743 95526 and stay on the phone with Madurai if that is what you prefer. WhatsApp messages for the company still go to the Salem head-office number, +91 96298 79026. Email for all three offices is christholidaystravels@gmail.com. The founder’s earlier work was with Country Club, Club Mahindra, Sterling Holidays and Radisson Hotel Group. His qualifications are BBA, MBA and a Doctorate of Commerce.",
        "The branch plans the trip around your dates rather than a fixed departure. Tell them who is travelling and the pace you want. A slower honeymoon, a family holiday with children, a friends’ group and a corporate offsite are all arranged from this office. One person coordinates the stays and the transfers.",
        "Prices, fares and visas are confirmed in your written quote. The website does not take card payments. Any advance, the date of the balance and the cancellation terms are written in the quotation, because they depend on the hotels, airlines and other suppliers for that trip.",
      ],
    },
    {
      heading: "Services from the Madurai office",
      paragraphs: [
        "These are the services the Madurai tour operator already handles. Each card opens the page that describes the work. Start the enquiry on +91 63743 95526.",
      ],
      cards: [
        { title: "Domestic tours", href: "/domestic-tour-packages" },
        { title: "International tours", href: "/international-tour-packages" },
        { title: "Tour packages from Madurai", href: "/tour-packages-from-madurai" },
        { title: "International from Madurai", href: "/international-tour-packages-from-madurai" },
        { title: "Honeymoon packages", href: "/travel-experiences/honeymoon-packages" },
        { title: "Group tours", href: "/travel-experiences/group-tours" },
        { title: "Corporate tours", href: "/travel-experiences/corporate-tours" },
        { title: "Flight booking", href: "/travel-services/flight-booking" },
        { title: "Visa assistance", href: "/travel-services/visa-assistance" },
        { title: "Hotels", href: "/travel-services#hotels" },
        { title: "Pilgrimage tours", href: "/travel-experiences/pilgrimage-tours" },
        { title: "Car and cab rental", href: "/travel-services/car-rental" },
      ],
    },
    {
      heading: "Trips from Madurai",
      paragraphs: [
        "Kerala is a frequent request from Madurai: Munnar, the backwaters and the coast, or a hill stay if that is the whole trip. North India trips from Madurai cover Kashmir, Manali and Rajasthan. Andaman, Goa, Ooty and Coorg are on the same domestic list. East India, including Sikkim, Darjeeling and Meghalaya, is planned once you give the dates.",
        "Kodaikanal, Kanyakumari and Mysuru have no package page of their own. Ask the branch to include them. Dubai, Singapore, Sri Lanka, Malaysia, Thailand, the Maldives, Bali and Europe are the international pages. Name any other country and the branch will say whether the trip can be planned.",
      ],
      cards: [
        { title: "Kerala", href: "/domestic-tour-packages/south-india/kerala" },
        { title: "Munnar", href: "/domestic-tour-packages/south-india/munnar" },
        { title: "North India", href: "/domestic-tour-packages/north-india" },
        { title: "Dubai", href: "/international-tour-packages/middle-east/dubai" },
        { title: "Singapore", href: "/international-tour-packages/asia/singapore" },
        { title: "Sri Lanka", href: "/international-tour-packages/asia/sri-lanka" },
        { title: "Malaysia", href: "/international-tour-packages/asia/malaysia" },
        { title: "Thailand", href: "/international-tour-packages/asia/thailand" },
        { title: "Maldives", href: "/international-tour-packages/asia/maldives" },
        { title: "Packages from Madurai", href: "/tour-packages-from-madurai" },
      ],
    },
    {
      heading: "How the Madurai office quotes a trip",
      paragraphs: [
        "Share the destination, approximate dates and the number of travellers on +91 63743 95526. If you would rather write, WhatsApp +91 96298 79026 or email christholidaystravels@gmail.com. The contact form opens that same WhatsApp chat and does not keep a copy on the website.",
        "The branch replies with an outline. You can change stays and sightseeing before anything is booked. Days move if a ferry, a flight or your plan changes. Visa steps and flight options are explained before you confirm.",
      ],
    },
  ],
  faqs: [
    {
      question: "Is Christ Holidays a tour operator in Madurai?",
      answer:
        "Yes. The Madurai branch of Christ Holidays & Travels works as a travel agency and tour operator for domestic and international holidays. Call +91 63743 95526. Salem, on +91 96298 79026, is the head office and the WhatsApp number. Thoothukudi is +91 77081 04235.",
    },
    {
      question: "Can the Madurai office plan a Kerala or North India trip?",
      answer:
        "Yes. Kerala, Munnar, Kashmir, Manali and Rajasthan each have a page, and the Madurai branch quotes them after you share dates and group size. Other South Indian towns can be added when you name them, even if they do not have a package page of their own.",
    },
    {
      question: "Do you help with visas in Madurai?",
      answer:
        "Yes. For an international trip the team explains the documents people are usually asked for and how appointments work. You submit the application. The embassy or authority decides the result. Singapore, Dubai, Thailand, Malaysia, Sri Lanka, Bali, the Maldives and Europe are the international trips this office already plans.",
    },
    {
      question: "Can the Madurai branch book flights?",
      answer:
        "Yes. Domestic and international flights are looked up around the holiday dates. You see the options before a ticket is issued. A group can be requested from the airline. The airline has to confirm any special fare. This page does not name a departure airport. The quote states the flights once you and the branch have chosen them.",
    },
    {
      question: "How do I get a quote from Madurai?",
      answer:
        "Call +91 63743 95526 with the destination, approximate dates, number of adults and children, and the kind of stay you want. Say if the trip is a honeymoon, a family holiday, a group or a company tour. You can also WhatsApp the Salem number, +91 96298 79026, or email christholidaystravels@gmail.com.",
    },
  ],
  related: [
    { title: "Salem head office", text: "Head office and WhatsApp: +91 96298 79026.", href: "/locations/salem" },
    { title: "International from Madurai", text: "Overseas trips planned with the Madurai branch.", href: "/international-tour-packages-from-madurai" },
    { title: "About the founder", text: "Dr. B. Absal Sherif, in the travel industry since 2008.", href: "/about" },
  ],
  whatsapp: "Hello Christ Holidays, I would like the Madurai office to plan a holiday. My phone is ready for a call on +91 63743 95526.",
  phones: [{ label: madurai.shortLabel, tel: madurai.tel, display: madurai.display }],
};
