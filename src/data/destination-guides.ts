import type { PageFaq, PageSection } from "@/lib/content";

type Guide = { sections: PageSection[]; faqs: PageFaq[] };

const quote = "The written quote from Christ Holidays & Travels names the stays and the price. Nothing on this page is a fare.";

export const destinationGuides: Record<string, Guide> = {
  kerala: {
    sections: [
      {
        heading: "Best time to visit, month by month",
        paragraphs: [
          "October to February is the easiest stretch for a first Kerala trip. Days are warm rather than harsh, rain is lighter, and both the hill roads and the backwater boats usually run. December and January are the busiest, especially around Christmas and New Year, so hotels in Munnar and Alleppey fill earlier.",
          "March and April turn hot on the coast and in Kochi, while the hills stay more comfortable. May is hotter still. June to September is the southwest monsoon. The state turns very green, some travellers come for Ayurveda stays, and heavy rain can pause a houseboat day or a mountain viewpoint. August and September also overlap with Onam. If you only have those weeks, plan indoor time and do not expect every outdoor stop to go ahead.",
        ],
      },
      {
        heading: "How to reach Kerala from Salem, Madurai and Tuticorin",
        paragraphs: [
          "From Salem the usual road journey into central Kerala takes about six to seven hours, depending on whether you stop first in Palakkad, Kochi or the hills. Cochin International Airport, near Nedumbassery, is the main air gateway for Kochi, Munnar and Alleppey. Ernakulam, Alappuzha and Kottayam are the railheads people use. A Salem traveller who prefers the train often changes toward Ernakulam.",
          "From Madurai, Munnar is roughly a four-hour drive and Thekkady is a similar road journey, so many Madurai holidays start in the hills rather than on the coast. Tuticorin travellers usually come up through Tirunelveli and Madurai before the same hill roads, which makes a full day of driving if the first night is in Munnar or Thekkady. Thiruvananthapuram airport is the better gateway only if the trip is mainly the southern beaches, Kovalam or Varkala. Christ Holidays confirms the actual route in the quote. These are typical road times, not a promised transfer.",
        ],
      },
      {
        heading: "How many days, and a sample day",
        paragraphs: [
          "Five days and four nights is a workable first trip: one or two nights in Munnar, a night in Thekkady if you want Periyar, and a houseboat or lakeside night at Alleppey. Add a night in Kochi or on the Kovalam coast if you want a city or a beach finish. A weekend is only enough for one base.",
          "A calm Munnar day starts after breakfast with a tea-garden viewpoint, then Eravikulam National Park if it is open and you have entry sorted. The afternoon is Mattupetty or Echo Point, and the evening is free at the hotel. Park gates and mist change that order. " + quote,
        ],
      },
      {
        heading: "Things to do",
        bullets: [
          "A houseboat night on the Alleppey or Kumarakom backwaters, with meals confirmed in the quote.",
          "Tea country around Munnar, and a separate Munnar page if the hills are the whole trip.",
          "Periyar at Thekkady for a boat or a spice-plantation walk.",
          "Fort Kochi for a slower city day: the shore, the old streets and the Chinese fishing nets.",
          "Kovalam or Varkala if you want the Arabian Sea at the end.",
          "Kathakali or a short cultural show only if you ask for it. It is not assumed.",
        ],
      },
      {
        heading: "Families, honeymoons and groups",
        paragraphs: [
          "Families do well when the driving days are split and children are not asked to sit through a long boat ride and a park on the same day. A honeymoon is usually a slower Munnar hotel plus one private houseboat night. Groups need a vehicle that matches the headcount and rooms booked together, which the Salem, Madurai or Thoothukudi office coordinates. Kerala is inside India, so there is no visa for Indian travellers.",
        ],
      },
    ],
    faqs: [
      { question: "What is the best month for Kerala from Tamil Nadu?", answer: "October to February suits most first trips. June to September is greener and wetter. December and January need earlier hotel requests." },
      { question: "Can we start in Munnar if we live in Madurai?", answer: "Yes. Madurai to Munnar is a few hours by road, so many trips from Madurai begin in the hills and then move to Thekkady or the backwaters." },
      { question: "Is a houseboat included automatically?", answer: "No. Ask for it. The quote says whether the night, the meals and the boarding point are included." },
      { question: "How many days do we need?", answer: "About five days covers hills and a backwater night. Add days for Kochi or a beach. A weekend fits only one place." },
      { question: "Do Indian travellers need a visa for Kerala?", answer: "No. Kerala is in India. Carry the usual identity proof your hotel asks for." },
    ],
  },
  munnar: {
    sections: [
      {
        heading: "Best time to visit Munnar",
        paragraphs: [
          "September to May is the clearest period for viewpoints and for Eravikulam National Park. October to February brings cooler nights. You will want a light jacket after dark. March to May is warmer but still the season many families choose because schools are off and the rain is lighter.",
          "June to August is the southwest monsoon. The hills turn green, waterfalls run, and mist can hide a viewpoint for an entire morning. The national park has closed some sections in bad weather in past seasons, so a park day should be treated as possible, not guaranteed. Neelakurinji flowers are a rare event every twelve years, not something to plan a normal year around.",
        ],
      },
      {
        heading: "How to reach Munnar from Salem, Madurai and Tuticorin",
        paragraphs: [
          "There is no airport in Munnar. Cochin International Airport is the nearest major airport, and the drive up from Kochi takes roughly four hours. From Salem, a road trip that goes toward Kochi or Pollachi and then climbs to Munnar is commonly about seven to eight hours. The Nilgiri or Kochi rail network does not reach the town. The last practical railheads are places such as Ernakulam or Aluva, and then a car.",
          "Madurai is the closest of our three office cities. The drive is about four hours in normal traffic, via Theni and the hill road. Tuticorin travellers usually take about two and a half to three hours to reach Madurai and then the same hill road, so the first day is a long one if you start at the coast. Christ Holidays can arrange the car from the city you name. The time on the road still depends on ghat traffic and rain.",
        ],
      },
      {
        heading: "How many days, and a sample day",
        paragraphs: [
          "Two nights is enough for the classic viewpoints. Three nights is better if you want a slow honeymoon pace or a Thekkady add-on. One night only works if you accept that the journey eats half the holiday.",
          "A sample day: breakfast at the hotel, a tea-museum or plantation stop, Eravikulam if tickets and the gate allow it, lunch in town, then Mattupetty Dam and Echo Point in the afternoon. The evening is free. Photo Point and Top Station are extra driving and belong on a second full day. " + quote,
        ],
      },
      {
        heading: "Things to do",
        bullets: [
          "Eravikulam National Park, home of the Nilgiri tahr, when the park is open.",
          "Tea museum and roadside tea-estate walks.",
          "Mattupetty Dam, Echo Point and the Kundala lake area.",
          "Attukad or another waterfall if the road is open.",
          "Top Station for a view toward the Tamil Nadu plains, as a longer day.",
          "Thekkady and Periyar on the way in or out, not on the same morning as the park.",
        ],
      },
      {
        heading: "Families, honeymoons and groups",
        paragraphs: [
          "Munnar suits families who like short scenic drives more than a theme park. Young children get cold at night, so pack layers. Couples usually want one good viewpoint and a quiet hotel rather than five stops. Groups of friends fit a two-night plan if everyone accepts early starts on the ghat road. The town is in India, so Indian travellers do not need a visa.",
        ],
      },
    ],
    faqs: [
      { question: "Which month is clearest in Munnar?", answer: "September to May is generally clearer. June to August is misty and wet, and some park areas have closed in heavy rain." },
      { question: "What is the nearest airport?", answer: "Cochin International Airport is the nearest major airport. The drive up to Munnar is about four hours. Madurai is a road journey of about four hours with no flight in between." },
      { question: "Can we do Munnar from Madurai in a weekend?", answer: "A weekend can work for two nights if you leave Madurai early. One night is mostly driving." },
      { question: "Is Eravikulam always open?", answer: "No. The park follows its own calendar and can shut sections for weather. The quote should not promise entry." },
      { question: "Is Munnar suitable for a honeymoon?", answer: "Yes, if you want cool weather and a slower pace. Say so, and the office will keep the sightseeing lighter." },
    ],
  },
  ooty: {
    sections: [
      {
        heading: "Best time to visit Ooty",
        paragraphs: [
          "October to June is the practical season. April, May and early June are the busiest, when families come up from the Tamil Nadu plains to escape the heat. Mornings are pleasant and nights are cool enough for a jacket. December to February is colder, especially after dark, and some travellers like that quiet.",
          "July to September is the wetter part of the year in the Nilgiris. Roads stay open most days, but Doddabetta and the outer viewpoints can sit in cloud. The Botanical Garden and the lake still work in light rain. Book the toy train only for the date the railway actually releases. It is a heritage ride between Mettupalayam and Ooty, not a daily promise.",
        ],
      },
      {
        heading: "How to reach Ooty from Salem, Madurai and Tuticorin",
        paragraphs: [
          "Ooty has no airport. Coimbatore airport is the nearest, and the drive via Mettupalayam takes about three hours. The Nilgiri Mountain Railway starts at Mettupalayam. From Salem the road journey is commonly about four and a half to five and a half hours, around 160 kilometres, via Bhavani or Erode and then the ghat. Many Salem guests are picked up by car, which the Ooty sample package already allows when you agree it.",
          "From Madurai, allow about six to seven hours by road via Coimbatore or the Pollachi side. From Tuticorin, add the run up to Madurai, so the first day is long and an overnight in Salem or Coimbatore is sometimes kinder. There is no useful direct train into the centre of Ooty except the mountain railway itself. Christ Holidays writes the pickup point into the quote.",
        ],
      },
      {
        heading: "How many days, and a sample day",
        paragraphs: [
          "Two nights covers the garden, the lake and one viewpoint. Three nights lets you add Coonoor without rushing. A single night is only a drive-up and a drive-down.",
          "A sample day starts at the Government Botanical Garden, continues to Ooty Lake if you want a boat, and uses the afternoon for Doddabetta if the sky is clear. Coonoor, Sim's Park and a tea factory belong on the second day, together with the toy train only if you already hold seats. " + quote,
        ],
      },
      {
        heading: "Things to do",
        bullets: [
          "Government Botanical Garden and the Rose Garden.",
          "Ooty Lake boating, if you want it.",
          "Doddabetta, the high point, when cloud allows.",
          "A tea factory visit in the Nilgiris.",
          "Coonoor and Sim's Park.",
          "Nilgiri Mountain Railway between Mettupalayam and Ooty, subject to tickets.",
        ],
      },
      {
        heading: "Families, honeymoons and groups",
        paragraphs: [
          "Ooty is one of the simpler family hills from our Tamil Nadu offices because the drive from Salem is manageable and the sights are close together. Children manage the lake and the garden easily. The peak and long ghat drives are optional. Couples who want quieter lanes should say so. The centre of town is busy in May. Groups can share one vehicle for two nights. No visa is required for Indian travellers.",
        ],
      },
    ],
    faqs: [
      { question: "How far is Ooty from Salem?", answer: "About four and a half to five and a half hours by road in normal conditions, via the Mettupalayam ghat. The quote can include that pickup." },
      { question: "Which airport is nearest?", answer: "Coimbatore airport. The onward drive to Ooty is about three hours. Ooty itself has no airport." },
      { question: "Can we ride the toy train?", answer: "Only if seats are released for your date. It is the Nilgiri Mountain Railway from Mettupalayam. We do not promise a ticket that does not exist." },
      { question: "Is December too cold?", answer: "Nights are cold and you need warm layers. Days are usually fine for the garden and the lake. July to September is the wetter risk." },
      { question: "Is two nights enough?", answer: "Yes for the town sights. Add a third night if Coonoor matters to you." },
    ],
  },
  kodaikanal: {
    sections: [
      {
        heading: "Best time to visit Kodaikanal",
        paragraphs: [
          "October to June is the comfortable window in the Palani hills. April and May are the busiest, when families leave the hot plains. Days are mild and evenings are cool. December and January mornings can be genuinely cold by Tamil Nadu standards, which is part of the appeal.",
          "The southwest and northeast rains both touch Kodai. June to September and again around October and November can be misty. Coaker's Walk and Pillar Rocks disappear in cloud on those days, while the lake and Bryant Park still give you something to do. Do not plan the holiday around a single sunset view.",
        ],
      },
      {
        heading: "How to reach Kodaikanal from Salem, Madurai and Tuticorin",
        paragraphs: [
          "Kodaikanal has no airport and no railway station in the town. The nearest practical airports are Madurai and Coimbatore. Madurai is the useful one for our travellers. The ghat road from the plains near Batlagundu up to the lake is about three to three and a half hours from Madurai in ordinary traffic, roughly 120 kilometres. Kodai Road station is the railhead on the plains. From there you still need a car up the hill.",
          "From Salem, allow about five to six hours by road, usually via Dindigul. From Tuticorin, the straightforward way is via Madurai and then the same ghat, commonly about five hours if you do not stop long. Christ Holidays can put that car in the quote. These times are typical, not a guarantee when the ghat is foggy or a weekend crowd is leaving together.",
        ],
      },
      {
        heading: "How many days, and a sample day",
        paragraphs: [
          "Two nights is the right short break from Madurai. Three nights suits a slower family pace or a couple who want one day with no checklist. One night means you mostly sit in the car.",
          "A sample day: morning at Coaker's Walk if the mist has lifted, Bryant Park, lunch, then Pillar Rocks and a short stop at the pine forest. Cycle or walk the lake path late in the day when the pony traffic thins. Berijam Lake needs a forest permit and is not part of a standard day unless you arrange it. " + quote,
        ],
      },
      {
        heading: "Things to do",
        bullets: [
          "Kodaikanal Lake: walking, cycling or a boat.",
          "Coaker's Walk along the ridge.",
          "Pillar Rocks, Guna Caves viewpoint and Green Valley View.",
          "Bryant Park.",
          "Pine Forest and a short nature walk.",
          "Berijam Lake only with the day's permit.",
        ],
      },
      {
        heading: "Families, honeymoons and groups",
        paragraphs: [
          "Kodai is an easy family hill from Madurai because the drive is shorter than Ooty or Munnar. The lake path works with children. Couples who want quiet should avoid the May weekend rush or stay a little outside the bazaar. Small groups fit one vehicle for two nights. It is in Tamil Nadu, so there is no visa. If you want to continue to Munnar, say so. The road across is a separate day, not a morning detour.",
        ],
      },
    ],
    faqs: [
      { question: "How long is the drive from Madurai to Kodaikanal?", answer: "About three to three and a half hours by the ghat road in normal traffic. Fog or a holiday crowd can add time." },
      { question: "Is there an airport in Kodaikanal?", answer: "No. Madurai airport is the nearest practical airport. Coimbatore is the other option. You still drive up the hill." },
      { question: "What should we pack?", answer: "A jacket for the evening, comfortable walking shoes, and rain protection if you travel between June and November." },
      { question: "Can we see Pillar Rocks and the lake in one day?", answer: "Yes, that is a normal full day. Berijam should not be added unless a permit is already arranged." },
      { question: "Is Kodaikanal better than Ooty for a Madurai family?", answer: "It is usually the shorter drive. Ooty is easier from Salem. Tell us which city you leave from and we will suggest one." },
    ],
  },
  goa: {
    sections: [
      {
        heading: "Best time to visit Goa",
        paragraphs: [
          "November to February is the dry, busy season. Days are warm, the sea is calmer, and beach shacks and water sports are open. Christmas and New Year are the hardest weeks for rooms. Book the area you want, North or South, before you assume a hotel exists.",
          "March to May is hotter and a little quieter. June to September is the monsoon. The coast is dramatic, many shacks close, and swimming can be unsafe on some beaches. If your dates fall in the rains, the trip should be about food, a hotel and short drives, not a list of water sports.",
        ],
      },
      {
        heading: "How to reach Goa from Salem, Madurai and Tuticorin",
        paragraphs: [
          "Goa is not a drive we recommend as the main plan from Tamil Nadu. By road it is usually well over twelve hours and often an overnight. The practical ways are a flight or a train. Goa has two airports: Dabolim, the older one, and Manohar International at Mopa in the north. Which one is better depends on whether your hotel is in North Goa or South Goa. Madgaon (Margao) and Thivim are the useful railheads.",
          "Travellers from Salem, Madurai and Tuticorin normally fly via Bengaluru, Hyderabad, Chennai or another southern city, or take a train that reaches Madgaon. There is no single airport we insist on. The quote names the flights if you ask us to book them, and the pickup is from the airport or station you actually use. Door to door, plan on losing the better part of a day at each end.",
        ],
      },
      {
        heading: "How many days, and a sample day",
        paragraphs: [
          "Four days and three nights is a sensible beach stay. Five nights if you want both North and South with a hotel change. A weekend is tight once the journey from Tamil Nadu is counted.",
          "A sample day is deliberately simple: morning on the beach near the hotel, lunch, an optional fort or a drive through Old Goa churches, and the evening free. Water sports, a casino visit or a party boat are extras you add, not the default. " + quote,
        ],
      },
      {
        heading: "Things to do",
        bullets: [
          "Beach time in North Goa or the quieter South Goa beaches.",
          "Old Goa basilica and churches, if you want a half day of history.",
          "A fort such as Aguada or Cabo de Rama, depending on your base.",
          "A spice plantation visit inland.",
          "Evening markets in the north, if that is your kind of trip.",
          "Water sports only after you confirm the operator and the weather.",
        ],
      },
      {
        heading: "Families, honeymoons and groups",
        paragraphs: [
          "Families usually prefer a South Goa or a calmer North Goa beach and a hotel with a pool, rather than the loudest stretch of Baga. Say the children's ages. Couples can do either side. Groups of friends should agree the area first, because moving hotels mid-trip wastes a day. Goa is in India. Indian travellers do not need a visa. Foreign guests in the group do, and that is a separate conversation.",
        ],
      },
    ],
    faqs: [
      { question: "When is the best time for a Goa holiday?", answer: "November to February is the driest and busiest. June to September is monsoon, and many beach operations close." },
      { question: "Which Goa airport should we use?", answer: "Dabolim or Manohar International, depending on whether the hotel is north or south. The quote names the one that matches your stay." },
      { question: "Can we drive from Salem or Madurai?", answer: "You can, but it is a very long road day, usually more than twelve hours. Most of our travellers fly or take the train to Madgaon." },
      { question: "North Goa or South Goa?", answer: "North is livelier. South is generally quieter. Tell us who is travelling and we will suggest a base." },
      { question: "Are water sports included?", answer: "Only if the quote says so. They depend on the beach and the sea conditions that day." },
    ],
  },
  kashmir: {
    sections: [
      {
        heading: "Best time to visit Kashmir",
        paragraphs: [
          "March to May is spring. The Mughal gardens in Srinagar open into tulips and the valley is busy. June to August is warm in Srinagar and cooler in Gulmarg and Pahalgam. It is the main family season. September and October bring clearer air and autumn colour, and are often a pleasant alternative to the peak summer.",
          "November is a shoulder month. December to February is winter. Gulmarg has snow and skiing for people who specifically want that. Some high roads close, houseboats are very cold unless they are heated, and a winter trip should be planned as a snow holiday, not as a garden tour. Check local advisories before any trip. Weather and access change.",
        ],
      },
      {
        heading: "How to reach Kashmir from Salem, Madurai and Tuticorin",
        paragraphs: [
          "Srinagar's Sheikh ul-Alam Airport is the usual gateway. There is no practical train to the valley for a holiday from Tamil Nadu. Travellers from Salem, Madurai and Tuticorin fly, almost always with a connection through Delhi or another metro. The flying time with a connection fills most of a day, and you should not plan sightseeing on the arrival day.",
          "From the airport, Srinagar hotels and houseboats are a short transfer. Gulmarg is about an hour and a half onward by road, and Pahalgam is roughly two hours, depending on the exact house. Christ Holidays does not name one departure airport in Tamil Nadu for this trip. The quote states the flights once you choose them. Jammu is the railhead if someone specifically wants the road over the mountains, which is a long extra day and is not our default.",
        ],
      },
      {
        heading: "How many days, and a sample day",
        paragraphs: [
          "Six days and five nights is the sample we already publish: Srinagar, a Gulmarg day and a Pahalgam day. Five nights is enough for a first visit. Add nights only if you want Sonamarg or a slower honeymoon pace. Do not try Gulmarg and Pahalgam on the same day.",
          "A sample Srinagar day is the Mughal gardens in the morning, a Shikara ride on Dal Lake if the weather is fair, and a free evening in the houseboat or hotel area. The next day is Gulmarg for the meadow and, if you want it, the gondola. Gondola phases have their own tickets and queues. " + quote,
        ],
      },
      {
        heading: "Things to do",
        bullets: [
          "Dal Lake and a Shikara ride.",
          "Mughal gardens: Shalimar, Nishat and Chashme Shahi, in season.",
          "A houseboat stay if you want one. Heating in winter must be explicit in the quote.",
          "Gulmarg meadow and the gondola, as an optional ticket.",
          "Pahalgam valley and a short walk, not a trek unless you ask.",
          "Sonamarg only on a longer trip, and only when the road is open.",
        ],
      },
      {
        heading: "Families, honeymoons and groups",
        paragraphs: [
          "Families do better with a hotel base and day trips than with a rushed circuit. Say if anyone is uneasy in a boat or at altitude. Gulmarg is higher and colder. Couples often want the lake and one quiet extra night. Groups should fix the headcount before rooms are requested, because houseboats and valley hotels are small. Indian travellers do not need a visa. Carry photo identity. Local rules for movement can change, and we follow the current advice rather than an old brochure.",
        ],
      },
    ],
    faqs: [
      { question: "When should a family from Tamil Nadu go?", answer: "May to October is the usual choice. December to February is a snow trip centred on Gulmarg, not a garden holiday." },
      { question: "How do we get there from Madurai or Salem?", answer: "By air to Srinagar, normally with a connection. The journey takes most of a day. There is no useful overnight train into the valley." },
      { question: "Is the gondola included?", answer: "Only if the quote says so. It is a separate ticket and the upper phase depends on weather." },
      { question: "Are houseboats comfortable in winter?", answer: "Only if heating is agreed in writing. Many winter guests prefer a hotel." },
      { question: "Can Gulmarg and Pahalgam be done in one day?", answer: "No. They are opposite directions from Srinagar. Give each one its own day." },
    ],
  },
  dubai: {
    sections: [
      {
        heading: "Best time to visit Dubai",
        paragraphs: [
          "November to March is the comfortable season. Daytime temperatures are warm but you can walk outside, and desert evenings are pleasant. December and January are the busiest, with higher hotel demand around the holidays.",
          "April and May heat up quickly. June to September is very hot, often above what most travellers want for a desert afternoon. Indoor sights, malls and hotel pools still work, and some people accept the heat for a lower hotel rate. October is the month the weather turns back. Plan outdoor time in the morning if you must travel in summer.",
        ],
      },
      {
        heading: "How to reach Dubai from Salem, Madurai and Tuticorin",
        paragraphs: [
          "Dubai International Airport is the main gateway. A smaller number of flights use Al Maktoum at Dubai World Central. From Salem, Madurai and Tuticorin you will usually connect, often through Chennai, Bengaluru, Hyderabad or a Gulf airline's own hub. Some South Indian cities have direct flights. The quote names the one you choose. Door to door, treat arrival day as travel only.",
          "The hotel transfer from Dubai International can be under an hour when roads are clear, and longer at peak time. Abu Dhabi is about an hour and a half by road if you add that day. We do not publish a fixed departure airport in Tamil Nadu. You pick the flight with us, and that flight is what the quote confirms.",
        ],
      },
      {
        heading: "Visa notes for Indian passport holders",
        paragraphs: [
          "A UAE tourist visit is not visa-free for an ordinary Indian passport. Travellers normally need a visa or another entry permit arranged before fly-out. Categories, fees and processing times change. Christ Holidays can explain the documents and the appointment path for the trip you are booking. You submit the application. The authority decides. Do not buy flights that cannot be changed until you know the entry rule that applies to you.",
        ],
      },
      {
        heading: "How many days, and a sample day",
        paragraphs: [
          "Five days and four nights matches the sample already on this website: a city stay, one desert outing if you want it, and time at the marina. Add a day for Abu Dhabi. Four nights is enough for a first visit. Two nights is only a stopover.",
          "A sample day is the old neighbourhoods or the creek in the morning, a landmark you have chosen after lunch, and a free evening. The desert outing needs its own half day because of the drive out of the city. " + quote,
        ],
      },
      {
        heading: "Things to do, and who it suits",
        bullets: [
          "A downtown or palm hotel base. The area changes the traffic.",
          "One or two paid sights, not a list of every tower.",
          "A desert outing in the cooler months.",
          "Dubai Marina or an old-town walk.",
          "Abu Dhabi as an optional extra day.",
          "Families like the aquarium and theme parks if the ages fit. Couples can skip the parks. Groups should agree the hotel area first.",
        ],
      },
    ],
    faqs: [
      { question: "Do Indian citizens need a visa for Dubai?", answer: "Yes, in the ordinary case. You need a visa or an eligible entry permit before travel. We explain the steps. The authority decides the result." },
      { question: "Which month is comfortable?", answer: "November to March. June to September is extremely hot for outdoor plans." },
      { question: "Can Abu Dhabi be added?", answer: "Yes, as an extra day. It is about an hour and a half by road from Dubai, plus the sights you choose." },
      { question: "Is the desert safari in the price?", answer: "Only if it is written in the quote. Summer afternoons are a poor time for it." },
      { question: "How many days are enough?", answer: "Four nights covers a first city visit. Add a night if Abu Dhabi is included." },
    ],
  },
  singapore: {
    sections: [
      {
        heading: "Best time to visit Singapore",
        paragraphs: [
          "Singapore is hot and humid in every month. There is no cool season. Rain comes as short heavy showers rather than a monsoon that shuts the city. November to January often brings more frequent rain, but museums, malls and Sentosa still operate. February to April is a slightly drier stretch that many first-time visitors like.",
          "Chinese New Year, the school holidays and the Formula 1 period fill hotels. If your dates are fixed by a school calendar in Tamil Nadu, tell us early. The city itself does not close.",
        ],
      },
      {
        heading: "How to reach Singapore from Salem, Madurai and Tuticorin",
        paragraphs: [
          "Changi Airport is the gateway. Direct flights from Chennai take roughly three and a half to four hours in the air. Travellers from Salem, Madurai and Tuticorin usually connect through Chennai, Bengaluru or another southern city unless a fare from a nearer airport suits them better. We do not lock you to one Tamil Nadu airport. The quote shows the flights.",
          "From Changi, the city hotels are about half an hour by road in normal traffic. The MRT is simple if you prefer not to sit in a car. Four days and three nights is the sample on this site. You lose a day on the journey out and a day on the way home, so a three-night trip is a short break, not a slow one.",
        ],
      },
      {
        heading: "Visa notes for Indian passport holders",
        paragraphs: [
          "Indian passport holders need a visa for Singapore. The application commonly asks for your passport, photographs, a travel plan and evidence of funds or employment. Rules and fees change. Christ Holidays can review the form and the document list for the holiday you are booking. You submit the application. Singapore decides. Apply with enough time that a delay does not collide with a non-refundable ticket.",
        ],
      },
      {
        heading: "A sample day and what to do",
        paragraphs: [
          "A sample day pairs Gardens by the Bay or the Marina area in the morning with a neighbourhood walk after lunch, and leaves the night for the hotel. Sentosa, the zoo or the night safari deserves its own day because of the transfer and the time inside. Universal Studios is a full day if you add it. " + quote,
          "Families like the short distances and the mix of outdoor gardens and indoor attractions. Couples can drop the parks and keep the food and the bay. Groups should buy timed tickets only for the sights everyone agreed, because unused tickets are wasted money. The office will not stack five major tickets into two days.",
        ],
      },
    ],
    faqs: [
      { question: "Is there a best month for Singapore?", answer: "Any month works. November to January is often wetter. The city does not shut for rain. Avoid only the dates when hotels are packed if you are flexible." },
      { question: "Do we need a visa?", answer: "Indian passport holders do. We can explain the usual documents. You apply, and Singapore decides." },
      { question: "How long is the flight?", answer: "About three and a half to four hours in the air from Chennai. From Salem, Madurai or Tuticorin you should also count the connection and the airport transfers." },
      { question: "Is Sentosa worth a day?", answer: "Yes if you want the beach or the island attractions. It should not be squeezed in after a full morning elsewhere." },
      { question: "How many nights are enough?", answer: "Three nights matches our sample. Four nights is better if you want both a park day and a free day." },
    ],
  },
  thailand: {
    sections: [
      {
        heading: "Best time to visit Thailand",
        paragraphs: [
          "November to February is the most comfortable period in Bangkok and on much of the Gulf coast. Days are warm and drier, and this is when Pattaya and the islands near the city are easiest. March and April are the hottest months in the central region.",
          "The coasts do not share one monsoon. Phuket and the Andaman side are generally wetter from about May to October, while some Gulf beaches are better in those same months. If you want Phuket, do not use a Bangkok weather article. Tell us the coast and the month together. We will say if the pairing is a poor one.",
        ],
      },
      {
        heading: "How to reach Thailand from Salem, Madurai and Tuticorin",
        paragraphs: [
          "Bangkok has two main airports, Suvarnabhumi and Don Mueang. Phuket has its own airport if the holiday is the island rather than the city. From Salem, Madurai and Tuticorin the usual pattern is a connection through Chennai, Bengaluru, Delhi or a carrier's hub. Direct flights exist from some South Indian cities. The quote names the route. Arrival day should stay free of sightseeing.",
          "Inside the country, Bangkok to Pattaya is a road journey of roughly two hours. Phuket is a flight from Bangkok, not a day drive. A first trip that tries Bangkok, Pattaya and Phuket in five days spends too long in airports. Pick a city-and-beach pair or the island, not all three, unless you have a week.",
        ],
      },
      {
        heading: "Visa notes for Indian passport holders",
        paragraphs: [
          "Indian passport holders have in recent years been able to enter Thailand for a short tourist stay without a visa sticker. The number of days, the allowed purpose and any extension rules have changed more than once. Check the Thai embassy or the airline's current guidance before you pay for tickets. A visa, when one is required, is decided by Thailand, not by the travel agency. We will tell you which documents the current rule asks for.",
        ],
      },
      {
        heading: "How many days, a sample day, and who it suits",
        paragraphs: [
          "Five days and four nights is the sample: either Bangkok with Pattaya, or a Phuket base. A sample Bangkok day is a temple or the palace area in the morning, a river or market stop, and a free evening. A Phuket day is the beach and one optional island outing, not both plus a city tour.",
          quote + " Families manage Bangkok if the days stay short and the hotel is central. Couples often prefer Phuket or a quiet Pattaya hotel over a packed city checklist. Groups should agree the coast first. Mixing three bases is how a group holiday becomes a bus tour.",
        ],
      },
    ],
    faqs: [
      { question: "Bangkok or Phuket for a first trip?", answer: "Choose one style. Bangkok and Pattaya for city and a nearby beach, or Phuket for the island. Doing all three in five days is too much travel." },
      { question: "When is Phuket drier?", answer: "The Andaman coast, including Phuket, is generally drier from about November to April. May to October is the wetter period there. The Gulf coast differs." },
      { question: "Do Indian passport holders need a visa?", answer: "Often a short tourist stay has been visa-exempt, but the rule changes. Check the current days and conditions before you book flights that you cannot change." },
      { question: "Which Bangkok airport will we use?", answer: "Suvarnabhumi or Don Mueang, depending on the airline. The quote names it, and the hotel transfer follows that choice." },
      { question: "Is an island tour included?", answer: "Only when it is written in the quote. Sea conditions cancel boats, so it should stay optional." },
    ],
  },
  maldives: {
    sections: [
      {
        heading: "Best time to visit the Maldives",
        paragraphs: [
          "November to April is the drier northeast monsoon. The sea is calmer, visibility for snorkelling is better, and this is the season most honeymooners from India choose. December and January are the busiest and the resorts fill earlier.",
          "May to October is wetter and windier. You still get sun between squalls, and some travellers accept the season for a different resort rate. Seaplane and speedboat transfers can be delayed by wind. If your dates are in those months, keep a margin on the international flight so a late boat does not make you miss it.",
        ],
      },
      {
        heading: "How to reach the Maldives from Salem, Madurai and Tuticorin",
        paragraphs: [
          "Almost every international flight lands at Velana International Airport, next to Malé. From Salem, Madurai and Tuticorin you connect, commonly via Colombo, a Gulf hub, or a South Indian metro. There are also direct flights from some Indian cities. We name the route only in the quote, after you choose it. The flight day is not a snorkelling day.",
          "The resort is a second journey. A speedboat can be twenty minutes or more than an hour, depending on the island. A seaplane is a daylight transfer and does not run to every resort at night. That is why an early arrival into Malé matters. If the only fare lands after dark, the quote should say whether you need a Malé hotel night before the resort.",
        ],
      },
      {
        heading: "Visa notes for Indian passport holders",
        paragraphs: [
          "Indian passport holders are commonly given a free short-stay visa on arrival for tourism, often spoken of as thirty days. The exact length and any conditions are set by the Maldives and can change. Your passport should have spare validity and blank pages. We do not treat that courtesy as a promise. Check the current rule before you travel, and carry the hotel booking the immigration officer may ask to see.",
        ],
      },
      {
        heading: "How many days, a sample day, and who it suits",
        paragraphs: [
          "Five days and four nights is the sample. Three nights is the shortest stay that still feels like a holiday after the journey from Tamil Nadu. The resort, the meal plan and the transfer are what change the quote. A sample day is reef time in the morning, lunch at the resort, and a free afternoon. Excursions to other islands are optional.",
          "This is a strong honeymoon if both of you want quiet water rather than a city. Families do well at resorts that say they take children. Read that before you pay. Groups of friends need a resort that will take a block of rooms. Many islands are couples-only or have a small inventory. " + quote,
        ],
      },
    ],
    faqs: [
      { question: "When is the sea calmer?", answer: "November to April is the drier season most visitors choose. May to October is wetter, and transfers are more likely to be delayed by wind." },
      { question: "Do Indian citizens need a visa in advance?", answer: "A free short-stay visa on arrival is the usual tourism rule, but you should confirm the current length. Carry passport validity and your resort booking." },
      { question: "Speedboat or seaplane?", answer: "It depends on the resort. Seaplanes are daylight only. A late landing in Malé may mean a night in the city before the island." },
      { question: "Are meals included?", answer: "Only the meal plan written in the quote. Resorts sell room only, breakfast, half board and all inclusive. They are different prices." },
      { question: "Is the Maldives a good family trip?", answer: "At a resort that accepts children, yes. Some islands are aimed at couples. We will not book the wrong one." },
    ],
  },
  bali: {
    sections: [
      {
        heading: "Best time to visit Bali",
        paragraphs: [
          "April to October is the drier season. Days are sunny, the sea on the south coast is generally easier, and this is when most holidays from India are planned. July and August are busy because they overlap with school holidays in several countries.",
          "November to March is the wetter season. Rain often comes as a heavy afternoon shower rather than a full day of grey sky, but a temple visit or a tide-dependent beach can be affected. Ubud is green and popular in these months if you do not need perfect beach weather every day.",
        ],
      },
      {
        heading: "How to reach Bali from Salem, Madurai and Tuticorin",
        paragraphs: [
          "Ngurah Rai International Airport at Denpasar is the gateway. Flights from Salem, Madurai and Tuticorin connect through a Southeast Asian or Indian hub. The journey is a long one. Count a full travel day each way and do not plan a temple tour on the night you land. The airport is on the southern peninsula, so a Seminyak or Nusa Dua hotel is a shorter transfer than Ubud.",
          "Ubud is roughly an hour to an hour and a half by road from the airport when traffic is kind, and longer in the late afternoon. If you want both the beach and Ubud, split the nights. A single base with a day trip is the other option. Christ Holidays writes the hotel area into the quote so the transfer time is not a surprise.",
        ],
      },
      {
        heading: "Visa notes for Indian passport holders",
        paragraphs: [
          "Indian passport holders generally cannot enter Indonesia visa-free. The usual routes are a visa on arrival or an electronic visa, each with its own fee, length of stay and passport-validity rule. Those details change. Check the Indonesian government or the airline before you pay for a fare you cannot change. We can list the documents people are usually asked for. We do not issue the visa, and approval is the country's decision.",
        ],
      },
      {
        heading: "How many days, a sample day, and who it suits",
        paragraphs: [
          "Five days and four nights is the sample already on the site: a beach stay plus one cultural day. A sample cultural day is a temple or the Ubud area in the morning, a rice-terrace stop if it is on the way, and a free evening. The beach days should stay unscheduled. Adding Nusa Penida is a boat day of its own and is a poor idea on the day you fly.",
          "Couples like the mix of a quiet resort and one temple day. Families do better at a beach hotel with a pool than on a long temple circuit. Groups of friends should agree the area, because Ubud and the south coast feel like different holidays. " + quote,
        ],
      },
    ],
    faqs: [
      { question: "Which months are drier in Bali?", answer: "April to October is the drier season. November to March is wetter, often with heavy afternoon rain." },
      { question: "Do Indian passport holders need a visa?", answer: "Yes. Visa on arrival or an e-visa is the usual path, with a fee and a validity rule that you should confirm before booking." },
      { question: "Beach or Ubud?", answer: "You can split the nights if you have five days. With only three nights, pick one base and make the other a day trip." },
      { question: "How long is the journey from Tamil Nadu?", answer: "It is a long connection, not a short hop. Keep the arrival day free. The quote names the flights you actually choose." },
      { question: "Is Nusa Penida included?", answer: "Only if you ask and the quote adds the boat day. It should not be attached to a flight day." },
    ],
  },
};
