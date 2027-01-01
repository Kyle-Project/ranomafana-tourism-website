/* ============================================================================
   RANOMAFANA TOURISM DIRECTORY — MASTER DATABASE
   ----------------------------------------------------------------------------
   This file is the single source of truth for every listing on the site.
   index.html loads it BEFORE its own <script>, so these arrays are global.

   To add or edit a listing: edit the object here. Nothing in index.html
   needs to change.

   FIELD REFERENCE
   ---------------
   Shared
     slug        kebab-case id, unique within its collection
     name        display name (also the lookup key used by the modals)
     desc        1-2 sentence card description
     img         card image — a path under images/
     sourceNote  where the facts came from (kept out of the UI)
     verified    true  = confirmed against a published source or on the ground
                 false = still to be checked locally. Visitors see no note;
                         npm run check:gaps lists these, and an unverified
                         event stays off the home page and When to visit

   stays        type: 'eco' | 'hotel' | 'guest'
                price (the short range shown on the card), wifi, hotWater,
                restaurant, parking
                gallery: [{ src, alt, fallback? }]
                contact: { phone, email, website, social, note? }
                Optional, all shown in the pop-up:
                  rooms: [{ type, price }]   the room-by-room rate table
                  ratesNote   one line under the table ("Breakfast is included.")
                  meals: [ "Breakfast: 10,000 Ar", … ]
                  features: [ "Swimming pool", … ]   shown as "Good to know"
                  wifiNote    where the Wi-Fi reaches ("In the restaurant")
                  toGate      km to the park gate by road, rounded to 0.5 km.
                              Measured 23 Oct 2026 with OpenStreetMap routing from
                              the listing's place on OpenStreetMap (Kambana: from Tsararano hamlet;
                              Forêt Australe: from Ambatolahy). Shown in the pop-up
                              and used by the "Nearest the park" sort.
                contact.whatsapp   the number(s) the owner says take WhatsApp,
                              joined by " / ". Adds a "Message on WhatsApp" button.
                              Only from the business itself or Kyle's notes.
                asOf        "2026-10": the month the listing's details were
                              gathered. Shown as "Details as of October 2026".

   eat          type: 'malagasy' | 'french' | 'snack' | 'hotel'
                rating (string; '—' when unrated), price ('$'..'$$$')
                contact, hours, highlights[], meals[] (optional, as for stays)

   do           category, price, rating, duration, desc, gallery, contact
                status: 'open' | 'coming-soon'

   do (park)    entryFee, childFee, communityFee, guideFees[], specialistFee,
                hours, feesAsOf — the national park's fees and opening hours,
                broken out for the home, park and guide pages. Keep them in
                step with its `price` string. guideFees rows are
                { walk, hours, price }; hours may be a range ("2–4").
                intro[] (paragraphs for the park page), wildlife[]
                ({ group, note, species[] }), circuits[], tips[].

   itineraries  days, badge, level, title, desc, stops[], bestFor, parkTicket
                costs[]: what the plan costs, worked out from the fees in this
                file. "park" = one day's entry + community fee; "guide:Talatakely"
                (start of a guideFees walk) or "specialist" = a guide fee shared
                by the group; "do:<slug>" = that activity's price per person. A
                "?" in front marks an optional extra.
                Each stop is "When — what"; the text before " — " shows as
                the time on the Itineraries page.
   events       title, whenLabel, dayBadge, monthBadge, recurring, desc, date,
                months[] (1–12: which months it falls in, for When to visit)
   blog         title, excerpt, category, status, img (read time is worked out from the body)
   ============================================================================ */

/* Fallback used when a listing has no photograph of its own yet.
   These are the site's OWN Ranomafana photos, not stock images of
   unrelated places — an honest placeholder rather than a misleading one. */
const PLACEHOLDER_STAY = "images/ranomafana-primary.jpg";
const PLACEHOLDER_NATURE = "images/great-ranomafana-nature-shot.jpg";

/* The team's email address. Every "Email the team" and "Ask the team" link on
   the site points here, so this is the one place to change it. Since 1 Dec 2026 it
   is the PCDT-R office's address, from its own card (Kyle: "these are the main
   contacts for the website and tourism development in Ranomafana"). It was
   Centre ValBio's ask@valb.io until then. */
const TEAM_EMAIL = "pcdt.ranomafana312@gmail.com";

/* The rough euro and dollar guide shown beside Ariary prices ("≈ 11 € · 12 $").
   One dated rate, not a live feed. Update it now and then from xe.com (the
   mid-market rate), with the month in asOf. */
const EXCHANGE = { eur: 5080, usd: 4530, asOf: "2026-10", source: "XE mid-market rate, 23 Oct 2026" };

/* The official social media pages. Paste each page's full address, such as
   "https://www.facebook.com/…". The footer and the Commune page show
   a button for each one filled in, and nothing for an empty one, so never put a
   guessed address here. */
const SOCIAL_LINKS = { facebook: "", instagram: "", linkedin: "" };

/* More logos for the Partners row at the foot of every page, after the four
   already there (Peace Corps, Centre ValBio, PIC3, MNP). Each is a pre-wired
   slot: save the logo in images/ under the file name given and it appears, with
   no code change; until then it is skipped. light: true puts a dark logo on a
   pale tile (use it for logos on a white background). url is the partner's
   own website, or "" for none. Add one row per PCDT-R platform member. */
const PARTNER_LOGOS = [
  { name: "Commune of Ranomafana", file: "images/logo-commune-ranomafana.png", url: "", light: true },
  { name: "Vatovavy Region", file: "images/logo-region-vatovavy.png", url: "", light: true },
  { name: "Ministry of Tourism", file: "images/logo-ministry-of-tourism.png", url: "", light: true },
  { name: "Regional Tourism Office", file: "images/logo-regional-tourism-office.png", url: "", light: true },
  { name: "PCDT-R", file: "images/logo-pcdt-r-round.webp", url: "", light: true }
];

/* ---------------------------------------------------------------- 1. STAYS */
const stayData = [
  {
    slug: "centre-valbio",
    name: "Centre ValBio",
    type: "eco",
    price: "Contact for research / guest rates",
    toGate: 0.5,
    rating: "4.4 (Tripadvisor, 13 reviews)",
    img: "images/main-view-cvb.jpg",
    wifi: true, hotWater: true, restaurant: true, parking: true,
    verified: true,
    sourceNote: "Property-supplied description; Centre ValBio / Stony Brook University.",
    desc: "Modern research-station lodging beside Ranomafana National Park: 48 dorm beds (quad and six (6)-bed rooms) plus 3 en-suite private rooms, Starlink Wi-Fi, and three (3)-course meals. All visits arranged at least one (1) day in advance.",
    gallery: [
      { src: "images/cvb-aerial-view.jpg", fallback: "images/main-view-cvb.jpg", alt: "Aerial view of Centre ValBio" },
      /* Kyle's photos of 13 Oct 2026; originals in photo-originals/2026-10-13 Centre ValBio/ */
      { src: "images/cvb-campus-aerial.jpg", alt: "The Centre ValBio buildings from the air, beside the road with the forest behind" },
      { src: "images/cvb-terrace-dusk.jpg", alt: "Tables on the terrace outside the conference room at dusk, Centre ValBio" },
      { src: "images/cvb-buildings-night.jpg", alt: "The Centre ValBio buildings lit up at nightfall, with the forest behind" },   // Kyle, 26 Oct 2026
      { src: "images/cvb-insect-collection.jpg", alt: "Four display drawers of pinned butterflies and moths, from blue-banded butterflies to large yellow moths with long tails, at Centre ValBio" },   // Kyle, 1 Nov 2026
      { src: "images/cvb-front-entrance-shot.jpg", alt: "Visitors at the Centre ValBio entrance" },
      { src: "images/cvb-community-event.jpg", fallback: "images/independence-day-cvb-team-shot.jpg", alt: "Community event at Centre ValBio" },
      { src: "images/cvb-team-group.jpg", fallback: "images/group-staff-shot.jpg", alt: "Centre ValBio team" },
      { src: "images/cvb-staff-green-shirts.jpg", alt: "Centre ValBio staff in green team shirts beside a Centre ValBio sign" },
      { src: "images/cvb-world-lemur-day.jpg", alt: "World Lemur Day with Centre ValBio: staff and guests with a ruffed lemur mascot" }
    ],
    contact: {
      phone: "+261 34 13 581 71",
      email: "ask@valb.io",
      website: "https://www.stonybrook.edu/commcms/centre-valbio/",
      social: "https://www.facebook.com/CentreValBio",
      note: "US office +1 (631) 632-3273. Arrange all tours and stays one (1) day ahead."
    }
  },
  {
    slug: "setam-lodge",
    name: "Setam Lodge",
    type: "eco",
    price: "200,000–250,000 Ar / night",
    toGate: 1,
    rating: "3.6 (Tripadvisor, 294 reviews)",
    img: "images/setam-lodge-bungalows-hillside.jpg",
    wifi: true, hotWater: true, restaurant: true, parking: true,
    wifiNote: "In the restaurant",
    verified: true,
    asOf: "2026-12",
    sourceNote: "Contacts corrected from setam-madagascar.com and FHORM. The previously listed setam-lodge.com and setamlodge@yahoo.fr are not the property's own details. Room rates and the 70,000 Ar set menu from Kyle, 4 Nov 2026 (they replace the 160,000–200,000 Ar rooms and 50,000 Ar menu in his notes of 11 Oct 2026). Breakfast prices, amenities and the 800 m distance from Kyle's notes ('Website information.docx', received 11 Oct 2026), which confirm the phone and email. 'The closest place to stay' was dropped on 23 Oct 2026: Centre ValBio, beside the gate, is closer (OpenStreetMap). Photos: Kyle's ten of 4 Nov 2026 lead the gallery, ahead of the four older web photos. On 16 Dec 2026 the lodge sent changes (WhatsApp, via Kyle): +261 34 59 310 71 for phone and WhatsApp, replacing +261 34 07 324 33; breakfast 40,000 / 45,000 Ar (was 25,000 / 30,000; its message reads '45.0000', taken as 45,000); and a bar photo with nobody in it, now a crop of Kyle's.",
    desc: "Twenty (20) bungalows on a ridge an 800 m walk from the park entrance, each looking out over the rainforest canopy, with private hot-water bathrooms and a 70-seat bar and restaurant. The largest and most established lodge in Ranomafana.",
    rooms: [
      { type: "Single, double or twin", price: "200,000 Ar" },
      { type: "Family, for 3 people", price: "225,000 Ar" },
      { type: "Family, for 4 people", price: "250,000 Ar" }
    ],
    meals: ["Breakfast: 40,000 Ar continental, 45,000 Ar American", "Lunch or dinner: 70,000 Ar set price"],
    features: ["An 800 m walk from the park entrance", "Fan or heater in the rooms", "Look for giraffe-necked weevils in the grounds"],
    gallery: [
      { src: "images/setam-lodge-bungalows-hillside.jpg", alt: "Bungalows on a green hillside below the rainforest at Setam Lodge" },
      { src: "images/setam-lodge-steps.jpg", alt: "Stone steps with a wooden handrail up to the bungalows at Setam Lodge" },
      { src: "images/setam-lodge-bungalow-front.jpg", alt: "A bungalow with carved shutters and flowers along the path at Setam Lodge" },
      { src: "images/setam-lodge-stone-path.jpg", alt: "A stone path past the bungalows at Setam Lodge" },
      { src: "images/setam-lodge-room.jpg", alt: "A room with a mosquito net over the bed and its own bathroom at Setam Lodge" },
      { src: "images/setam-lodge-room-desk.jpg", alt: "A desk and framed photographs in a room at Setam Lodge" },
      { src: "images/setam-lodge-bathroom.jpg", alt: "A bathroom with a shower at Setam Lodge" },
      { src: "images/setam-lodge-valley-view.jpg", alt: "Forested hills seen from the terrace at Setam Lodge" },
      { src: "images/setam-lodge-bar-counter.jpg", alt: "The wooden bar at Setam Lodge" },
      { src: "images/setam-lodge-gift-table.jpg", alt: "Woven bags and toy lemurs on a table in the dining room at Setam Lodge" },
      { src: "images/setam-lodge-terrace-view.jpg", alt: "Terrace view at Setam Lodge" }
    ],
    contact: {
      phone: "+261 34 59 310 71",
      whatsapp: "+261 34 59 310 71",
      email: "setamlodgeresa@gmail.com",
      website: "https://setam-madagascar.com/en/lodge",
      social: "https://www.facebook.com/setam.lodge/",
      note: "Same number on WhatsApp. Reservations Monday–Friday, 08:00–17:00."
    }
  },
  {
    slug: "foret-australe",
    name: "Forêt Australe",
    type: "eco",
    price: "68,000–90,000 Ar / night",
    toGate: 1.5,
    rating: "3.1 (Tripadvisor, 24 reviews)",
    img: "images/foret-australe-bungalows.jpg",
    wifi: true, hotWater: true, restaurant: true, parking: true,
    wifiNote: "In the rooms",
    verified: true,
    asOf: "2026-11",
    sourceNote: "Name corrected from 'Foret Astral' — Tripadvisor and Petit Futé both list it as Forêt Australe, at Ambatolahy. Rates, meals, Wi-Fi and features from Kyle's notes (received 11 Oct 2026), which confirm the phone and email. His notes also give www.groupeaustralhotel.com and www.foretaustral.groupeaustralhotel.com, but neither address resolved when checked on 11 Oct 2026, so no website is linked. Bungalow rates, the private bathroom and terrace, and austhotel309@gmail.com from the hotel's own rate sheet, photographed by Kyle (4 Nov 2026; copy in photo-originals/2026-11-04 Foret Australe/). It replaces the 60,000 and 80,000 Ar in his notes of 11 Oct 2026. The sheet prints the address as 'gmail.coms', read here as gmail.com: to be confirmed. It also confirms the phone, as does the plate at reception. Contactless cards from the BRED sign above the rate sheet. Meal prices are still from his notes. Photos: nine of Kyle's of 4 Nov 2026 (used as received, except that the two very dark bathroom photos were brightened; originals in the same folder) lead the gallery, ahead of the four older web photos.",
    desc: "Eco-lodge at Ambatolahy with rustic bungalows along the Namorona River near Ranomafana National Park, a private walking circuit, and lemurs in the hotel's own trees.",
    rooms: [
      { type: "Bungalow, 1 double bed (1–2 guests)", price: "68,000 Ar" },
      { type: "Bungalow, 1 double + 1 single bed (up to 3 guests)", price: "78,000 Ar" },
      { type: "Bungalow, 1 double + 2 single beds (up to 4 guests)", price: "90,000 Ar" }
    ],
    meals: ["Breakfast: 10,000 Ar", "Lunch or dinner: 20,000–25,000 Ar"],
    features: ["Private bathroom and terrace in every bungalow", "Private walking circuit in the grounds", "Lemurs in the hotel's trees", "Contactless card payment (Visa, Mastercard, American Express, UnionPay)"],
    gallery: [
      { src: "images/foret-australe-bungalows.jpg", alt: "Thatched bungalows among the trees at Forêt Australe" },
      { src: "images/foret-australe-bungalow-path.jpg", alt: "A stone path between red bungalows at Forêt Australe" },
      { src: "images/foret-australe-garden-path.jpg", alt: "A stone path through the gardens at Forêt Australe" },
      { src: "images/foret-australe-room.jpg", alt: "A room with a double bed at Forêt Australe" },
      { src: "images/foret-australe-bathroom-shower.jpg", alt: "A shower and basin at Forêt Australe" },
      { src: "images/foret-australe-bathroom-toilet.jpg", alt: "A basin and toilet at Forêt Australe" },
      { src: "images/foret-australe-reception.jpg", alt: "Terrace tables outside reception at Forêt Australe" },
      { src: "images/foret-australe-dining-room.jpg", alt: "The dining room at Forêt Australe" },
      { src: "images/foret-australe-road-signs.jpg", alt: "The Forêt Australe signs on the road" },
      { src: "images/foret-astral-exterior.jpg", alt: "Forêt Australe exterior" }
    ],
    contact: { phone: "+261 34 16 391 74", email: "austhotel@moov.mg", website: "", social: "https://www.facebook.com/p/For%C3%AAt-Australe-61553678471858/", note: "Also austhotel309@gmail.com." }
  },
  {
    slug: "hotel-thermal",
    name: "Hotel Thermal",
    type: "hotel",
    price: "270,000–350,000 Ar / night",
    toGate: 6,
    rating: "4.0 (Tripadvisor, 157 reviews)",
    img: "images/hotel-thermal-drive.jpg",
    wifi: true, hotWater: true, restaurant: true, parking: true,
    wifiNote: "In the rooms",
    verified: true,
    asOf: "2026-10",
    sourceNote: "+261 34 75 512 26 corroborated by FHORM and Madagascar-Tourisme. Kyle's notes (received 11 Oct 2026) give +261 32 12 511 26, so both are listed. His notes spell the email 'thermal@leralais.mg' — taken as a typo for the FHORM-listed thermal@lerelais.mg. Seasonal rates, the three hot-spring tubs, bar, spa, gym, nature walk and river access from his notes.",
    desc: "Three (3)-star hotel beside the thermal springs, run by Association Le Relais Madagascar. Twenty-one (21) air-conditioned rooms (2 single, 7 twin, 12 double) with hot water, satellite TV, Wi-Fi and safes, a 60-seat restaurant terrace, and three (3) private hot-spring tubs of its own, plus a spa, gym and bar.",
    rooms: [
      { type: "Single", price: "270,000 Ar low season · 300,000 Ar high season" },
      { type: "Double or twin", price: "300,000 Ar low season · 350,000 Ar high season" },
      { type: "Extra bed", price: "50,000 Ar" }
    ],
    ratesNote: "High season runs April to November.",
    features: ["Three (3) hot-spring tubs for up to 8 people each, open to non-residents by booking", "Spa with massages, and a gym", "Bar with a wide choice of rhum arrangé", "Nature walk and river access"],
    gallery: [
      { src: "images/hotel-thermal-drive.jpg", alt: "The drive up to Hotel Thermal's creeper-covered buildings, below forested hills", credit: "RAMAMINIAINA Andriamamonjy, CC BY-SA 4.0", creditUrl: "https://commons.wikimedia.org/wiki/File:Paysage_verte.jpg" },
      { src: "images/hotel-thermal-room-blocks.jpg", alt: "Two of Hotel Thermal's stone room blocks, covered in creeper, above clipped hedges", credit: "Harena61, CC BY-SA 4.0, cropped", creditUrl: "https://commons.wikimedia.org/wiki/File:H%C3%B4tel_Thermal_de_Ranomafana.jpg" },
      { src: "images/hotel-thermal-basin-garden.jpg", alt: "A small blue thermal basin in Hotel Thermal's garden, with a stone shower wall and forested hills behind" },
      { src: "images/hotel-thermal-basin-letchi.jpg", alt: "A blue thermal basin beside a wooden sign reading \"Bassin Letchi\", at Hotel Thermal" },
      { src: "images/hotel-thermal-aerial.jpg", alt: "Aerial view of Hotel Thermal and the thermal complex" },
      { src: "images/hotel-thermal-room.jpg", alt: "Bedroom at Hotel Thermal" },
      { src: "images/hotel-thermal-garden.jpg", alt: "Garden at Hotel Thermal" }
    ],
    contact: { phone: "+261 34 75 512 26 / +261 32 12 511 26", email: "thermal@lerelais.mg", website: "https://thermal-ranomafana.mg/en/home/", social: "https://www.facebook.com/thermalranomafana/", note: "63 km from Fianarantsoa." }
  },
  {
    slug: "centrest-sejour",
    name: "Centrest Hôtel",
    type: "hotel",
    price: "204,000–274,000 Ar / night",
    toGate: 5.5,
    rating: "3.5 (Tripadvisor, 212 reviews)",
    img: "images/centrest-sejour-panorama.jpg",
    wifi: true, hotWater: true, restaurant: true, parking: true,
    wifiNote: "Free, throughout the hotel",
    verified: true,
    asOf: "2026-11",
    sourceNote: "Rates, meals, facilities, rating, the +261 38 60 594 02 phone, WhatsApp (+33 7 88 68 49 25) and contact@centrest-sejour.com from the hotel's own description (Kyle, 1 Nov 2026), with its 12 photos (used as received). It replaces the rates in Kyle's notes of 11 Oct 2026 (165,000–220,000 Ar, breakfast 25,000–30,000 Ar, meals from 40,000 Ar), which also said 'breakfast included': the hotel's description prices breakfast separately and doesn't say it is included, so that line was taken off. 12 Dec 2026, the hotel via Kyle: its name is Centrest Hôtel (not Centrest Séjour Hôtel) and its only email is contact@centrest-sejour.com, so centrestsejour@gmail.com was removed. 16 Dec 2026, the hotel via Kyle: +261 38 60 594 02 is its only reservation number; +261 34 16 524 33 no longer works and was removed. The description's Facebook link is a bare facebook.com address, so the earlier page is kept. Its facilities list includes 'Mahakajy Private Park' (see the Mahakajy Reserve listing). 21 Dec 2026, the hotel's new presentation text via Kyle: 34 rooms and bungalows, 70-seat restaurant, massage and wellness treatments, and the Domaine de Mahakajy as its own private park ('notre parc privé'), about 9 km east of Ranomafana; '26 years' matches the 2000 opening. It gives no prices, so the rates are still those of 1 Nov 2026.",
    desc: "Hotel at the entrance to Ranomafana village since 2000, with a welcome inspired by Tanala culture. Its 34 rooms and bungalows sit in landscaped gardens around a swimming pool, with massage and wellness treatments, basketball and bocce courts, billiards, and a 70-seat restaurant and lounge bar serving Malagasy and French food. The hotel also has its own private park, the Domaine de Mahakajy, in the forest 9 km east of Ranomafana. Registered with the Ministry of Tourism.",
    rooms: [
      { type: "Double or twin room", price: "204,000 Ar" },
      { type: "Double or twin bungalow", price: "224,000 Ar" },
      { type: "Triple room", price: "244,000 Ar" },
      { type: "Family room (1 double + 2 single beds)", price: "274,000 Ar" }
    ],
    meals: ["Breakfast: 40,000 Ar continental, 45,000 Ar American", "Lunch or dinner: from 35,000 Ar"],
    features: ["Swimming pool and pool area", "Massage and wellness", "Basketball and bocce courts", "Billiards", "Restaurant and lounge bar", "Mahakajy private park, 9 km east"],
    gallery: [
      { src: "images/centrest-sejour-panorama.jpg", alt: "Centrest Hôtel's gardens behind its name wall, with misty forested hills" },
      { src: "images/centrest-sejour-reception.jpg", alt: "Reception and courtyard at Centrest Hôtel" },
      { src: "images/centrest-sejour-bungalows.jpg", alt: "Red-roofed bungalows at Centrest Hôtel, seen from above" },
      { src: "images/centrest-sejour-pool.jpg", alt: "The swimming pool at Centrest Hôtel, seen from above" },
      { src: "images/centrest-sejour-room-garden.jpg", alt: "Double room at Centrest Hôtel with a glass door to the garden" },
      { src: "images/centrest-sejour-room-double.jpg", alt: "Double bed with towel swans and flowers at Centrest Hôtel" },
      { src: "images/centrest-sejour-room-twin.jpg", alt: "Twin room at Centrest Hôtel" },
      { src: "images/centrest-sejour-room-triple.jpg", alt: "Triple room at Centrest Hôtel" },
      { src: "images/centrest-sejour-restaurant-bar.jpg", alt: "Restaurant and lounge bar at Centrest Hôtel" },
      { src: "images/centrest-sejour-breakfast.jpg", alt: "Breakfast of eggs, fruit, coffee and a pastry at Centrest Hôtel" },
      { src: "images/centrest-sejour-massage.jpg", alt: "A massage at Centrest Hôtel" },
      { src: "images/centrest-sejour-basketball.jpg", alt: "The basketball court at Centrest Hôtel in the rain" }
    ],
    contact: { phone: "+261 38 60 594 02", whatsapp: "+33 7 88 68 49 25", email: "contact@centrest-sejour.com", website: "", social: "https://www.facebook.com/profile.php?id=61579310794179", note: "Contact the hotel directly to confirm availability." }
  },
  {
    slug: "cristo-hotel",
    name: "Cristo Hotel",
    type: "hotel",
    price: "Contact property for rates",
    toGate: 12,
    rating: "3.9 (Tripadvisor, 49 reviews)",
    img: "images/cristo-hotel-sign.jpg",
    wifi: true, hotWater: true, restaurant: true, parking: true,
    verified: true,
    asOf: "2026-11",
    sourceNote: "Meal prices and the event space for 40 people from Kyle, 3 Nov 2026. Photos: ten of Kyle's 22 of 3 Nov 2026 (look-alikes and distracting shots left out); they replace four older low-resolution web photos, whose files stay in images/ unused.",
    desc: "Mid-range rooms and bungalows by the Namorona River, 5 km from Ranomafana, with a restaurant, a bar, and kayaking or local excursions on request.",
    gallery: [
      { src: "images/cristo-hotel-sign.jpg", alt: "The Cristo sign in front of the yellow main building at Cristo Hotel" },
      { src: "images/cristo-hotel-entrance.jpg", alt: "Stone steps up to the entrance of Cristo Hotel" },
      { src: "images/cristo-hotel-terrace.jpg", alt: "The covered terrace at Cristo Hotel, looking out over green hills" },
      { src: "images/cristo-hotel-reception.jpg", alt: "The stone reception desk at Cristo Hotel" },
      { src: "images/cristo-hotel-dining-room.jpg", alt: "The dining room and bar at Cristo Hotel" },
      { src: "images/cristo-hotel-room-double.jpg", alt: "A room with two beds at Cristo Hotel" },
      { src: "images/cristo-hotel-bathroom.jpg", alt: "A bathroom with a shower at Cristo Hotel" },
      { src: "images/cristo-hotel-bungalow.jpg", alt: "An A-frame bungalow on the lawn at Cristo Hotel" },
      { src: "images/cristo-hotel-garden-path.jpg", alt: "A stone path under tree ferns in the grounds of Cristo Hotel" },
      { src: "images/cristo-hotel-garden.jpg", alt: "Wooden benches under a thatched shade in the garden at Cristo Hotel" }
    ],
    meals: ["Set menu: 45,000 Ar", "À la carte: starter 15,000 Ar, main course 30,000 Ar, dessert 15,000 Ar"],
    features: ["Event space for up to 40 people"],
    contact: { phone: "+261 38 95 657 07", email: "cristomadagascar@gmail.com", website: "", social: "https://www.facebook.com/p/Cristo-HOTEL-Ranomafana-100092747982904/" }
  },
  {
    slug: "grenat-hotel",
    name: "Grenat Hotel",
    type: "hotel",
    price: "80,000–120,000 Ar / night",
    toGate: 6,
    rating: "3.7 (Tripadvisor, 114 reviews)",
    img: "images/grenat-hotel-courtyard.jpg",
    wifi: true, hotWater: true, restaurant: true, parking: true,
    wifiNote: "In the rooms",
    verified: true,
    asOf: "2026-11",
    sourceNote: "Listed on Tripadvisor and Petit Futé as 'Le Grenat' / 'Hôtel Grenat', on the main road at the village exit. Rates, meals, features, +261 34 12 780 84 and legrenatran@gmail.com from Kyle's notes (received 11 Oct 2026). Previously listed: +261 34 20 622 88 (kept as a second number) and hotelgrenat@gmail.com (replaced by his email) — confirm which still work. Photos: Kyle, 18 Nov 2026 (11 of 17 used; originals in photo-originals/2026-11-18 Grenat Hotel/; the bathroom brightened, the rest resized only). They replace the five older web photos, whose files are kept, unused. Left out: the reception desk from inside (same desk as the doorway photo), the bar with a man at the counter and a bungalow with a man walking past (faces), a second twin room, the shower and the door of room 10 (look-alikes). Meals from the hotel's undated printed menu and laundry from its undated price sheet (Kyle's photos, 18 Nov 2026).",
    desc: "A mid-range hotel on the main road at the edge of the village, with river and rainforest views, en-suite rooms, guarded parking, and one of the better-reviewed restaurants in Ranomafana.",
    rooms: [
      { type: "Single", price: "80,000 Ar" },
      { type: "Double", price: "80,000 Ar" },
      { type: "Triple", price: "120,000 Ar" },
      { type: "Family (1 double + 3 single beds)", price: "120,000 Ar" }
    ],
    meals: ["Breakfast: continental 16,000 Ar, American 20,000 Ar, Malagasy rice with laoka 10,000 Ar", "Lunch or dinner, à la carte: starters 10,000–20,000 Ar, main courses 18,000–30,000 Ar, desserts 5,000–8,000 Ar"],
    features: ["River view", "Private parking, watched from a guard tower", "Laundry, washed and ironed: 1,000–5,000 Ar an item"],
    gallery: [
      { src: "images/grenat-hotel-courtyard.jpg", alt: "A table under a parasol in the paved courtyard beside the red main building, with palms and hills behind" },
      { src: "images/grenat-hotel-veranda.jpg", alt: "White chairs on a bungalow veranda, looking along the row of yellow bungalows" },
      { src: "images/grenat-hotel-room-triple.jpg", alt: "A room with a double and a single bed, mosquito nets and a table" },
      { src: "images/grenat-hotel-garden.jpg", alt: "A stone path through the garden, below forested hills" },
      { src: "images/grenat-hotel-dining-room.jpg", alt: "The dining room, with carved wooden pillars and tables laid for a meal" },
      { src: "images/grenat-hotel-terrace.jpg", alt: "A table on the covered terrace, looking into the dining room" },
      { src: "images/grenat-hotel-room-mezzanine.jpg", alt: "A room with a double and a single bed under a carved wooden staircase" },
      { src: "images/grenat-hotel-buildings.jpg", alt: "The two-storey red buildings around the courtyard" },
      { src: "images/grenat-hotel-reception.jpg", alt: "Carved wooden doors open onto the reception" },
      { src: "images/grenat-hotel-roadside-sign.jpg", alt: "The Grenat Hotel & Restaurant sign by the road, with the village behind" },
      { src: "images/grenat-hotel-bathroom.jpg", alt: "A tiled bathroom with a toilet and washbasin" }
    ],
    contact: { phone: "+261 34 12 780 84 / +261 34 20 622 88", email: "legrenatran@gmail.com", website: "", social: "https://www.facebook.com/p/Hotel-Grenat-Ranomafana-100063624831201/" }
  },
  {
    slug: "chez-gaspard",
    name: "Chez Gaspard",
    type: "guest",
    price: "75,000–150,000 Ar / night",
    toGate: 6,
    rating: "3.7 (Tripadvisor, 148 reviews)",
    img: "images/chez-gaspard-garden.jpg",
    wifi: true, hotWater: true, restaurant: true, parking: true,
    wifiNote: "In the restaurant",
    verified: true,
    asOf: "2026-11",
    sourceNote: "Rates, meals, features, hotelchezgaspard@gmail.com and +261 32 01 115 15 from Kyle's notes (received 11 Oct 2026), which confirm the 034 and 033 numbers. Previously listed: +261 38 02 115 02 (kept as a fourth number) and bungalow@hotelchezgaspard.com (replaced by his email). Photos: Kyle, 18 Nov 2026, 11 of 20, used as received; they replace the four older web photos (files kept, unused). Left out: a dark, blurred shower, bed and bead-curtain photo, a second view down the staircase, a second photo of the pond gazebo, a second double room, a branded barrel, a close-up of the dining-room wall, and the bungalow plan sign (18 numbered bungalows). The logo on that wall confirms +261 34 02 115 15. Rooms, rates and features from the hotel's 2026 rate sheet ('Tarif 2026'), and meal prices from its menus (undated), photographed by Kyle on 18 Nov 2026 (copies in photo-originals/2026-11-18 Chez Gaspard/); they replace the rates and meal prices in his notes of 11 Oct 2026 (70,000–140,000 Ar rooms, 12,000–15,000 Ar breakfast, 45,000 Ar set menu). The sheet lists 6 double, 7 twin and 3 family bungalows plus 2 guide's rooms, and says the hotel belongs to the Roman Catholic Church. A flags photo joined the gallery the same day.",
    desc: "Budget-friendly guest house and restaurant behind the Catholic church, run by the Priests of the Sacred Heart of Jesus — a long-standing favourite with backpackers and guided tour groups, with a garden gazebo and water feature and a bar showing sport.",
    rooms: [
      { type: "Double bungalow (one (1) double bed)", price: "75,000 Ar" },
      { type: "Twin bungalow (two (2) single beds)", price: "75,000 Ar" },
      { type: "Family bungalow for 4 (1 double + 2 single beds)", price: "130,000 Ar" },
      { type: "Family bungalow for 5 (1 double + 3 single beds)", price: "150,000 Ar" },
      { type: "Guide's room (single bed)", price: "35,000 Ar" },
      { type: "Guide's room (double bed)", price: "50,000 Ar" },
      { type: "Extra bed", price: "25,000 Ar" }
    ],
    meals: ["Breakfast: 15,000–25,000 Ar", "Lunch or dinner: starters 20,000–25,000 Ar, main courses 35,000 Ar, desserts 15,000–25,000 Ar, or a 65,000 Ar set menu", "Picnic for the park: 15,000–45,000 Ar"],
    features: ["Gazebo and water feature in the garden", "Bar with sport on TV", "Bathroom with hot water in every bungalow", "Extra blankets and pillows on request", "Meeting room: 160,000 Ar a day", "Free dormitory for up to 8 drivers"],
    gallery: [
      { src: "images/chez-gaspard-garden.jpg", alt: "The garden at Chez Gaspard: a lawn with palms and a small pond, and the bungalows behind" },
      { src: "images/chez-gaspard-frontage.jpg", alt: "The front of Chez Gaspard: a white building painted with a giraffe weevil, beside the covered stone gateway, with forested hills behind" },
      { src: "images/chez-gaspard-room-double.jpg", alt: "A double room with a timber floor, a mosquito net, a desk and a spiral staircase up to a mezzanine" },
      { src: "images/chez-gaspard-gazebo.jpg", alt: "A round table in a thatched gazebo, looking out over the garden, banana plants and the hills" },
      { src: "images/chez-gaspard-dining-room.jpg", alt: "The dining room and bar, with blue and white tablecloths and a rose on each table" },
      { src: "images/chez-gaspard-room-twin.jpg", alt: "A twin room under a timber roof, with a bead curtain showing a lemur" },
      { src: "images/chez-gaspard-mezzanine.jpg", alt: "Three more beds and a desk on the mezzanine under the timber roof" },
      { src: "images/chez-gaspard-dining-hall.jpg", alt: "A second dining room with blue tablecloths, a tiled floor and windows onto the garden" },
      { src: "images/chez-gaspard-gateway.jpg", alt: "The stone gateway, with a paved path leading down to the bungalows" },
      { src: "images/chez-gaspard-flags.jpg", alt: "Three flags on red poles above a bed of red-leaved plants, with palms and forested hills behind" },
      { src: "images/chez-gaspard-pond-gazebo.jpg", alt: "A red timber gazebo standing over the pond, with a lemur banner" },
      { src: "images/chez-gaspard-roofs.jpg", alt: "Green bungalow roofs, with palms and forested hills beyond" }
    ],
    contact: { phone: "+261 34 02 115 15 / +261 33 01 155 05 / +261 32 01 115 15 / +261 38 02 115 02", email: "hotelchezgaspard@gmail.com", website: "https://hotelchezgaspard.com/", social: "https://www.facebook.com/chezgaspardhotel/?locale=fr_FR" }
  },
  {
    slug: "karibotel",
    name: "Karibotel",
    type: "hotel",
    price: "196,000–220,000 Ar / night",
    toGate: 4.5,
    rating: "3.2 (Tripadvisor, 57 reviews)",
    img: "images/karibotel-exterior.jpg",
    wifi: true, hotWater: true, restaurant: true, parking: true,
    wifiNote: "In the rooms",
    verified: true,
    asOf: "2026-11",
    sourceNote: "Photos: Kyle, 4 Nov 2026 (the sign photo cropped to lose a white sky and bare road; originals of it and of the dining room, which was recompressed, in photo-originals/2026-11-04 Karibotel/). Room rates, what they include, half and full board prices and the WhatsApp number: Kyle, 4 Nov 2026. They replace the 143,000–168,000 Ar rates and the breakfast and lunch or dinner prices in his notes of 11 Oct 2026 (where it is called 'Karibou Hotel'). The bar lounge is from the hotel's roadside sign and the drivers' lodging from a sign in its grounds (both Kyle's photos). Contacts corrected via FHORM. The previously listed +261 34 05 601 20 and karibotel.ranomafana@gmail.com were not the property's details. The website karibotel.com no longer exists (checked 22 Oct 2026: no such domain), so its link was removed.",
    gallery: [
      { src: "images/karibotel-exterior.jpg", alt: "Bungalows with steep roofs along the top of a green lawn at Karibotel, with the hotel's name in blue letters and a forested hill behind" },
      { src: "images/karibotel-pool.jpg", alt: "The swimming pool at Karibotel, with a traveller's palm on its far side and the village and green hills beyond" },
      { src: "images/karibotel-view.jpg", alt: "The river and valley from the open doors of a bungalow at Karibotel" },
      { src: "images/karibotel-room.jpg", alt: "A bedroom at Karibotel with a double bed, a mosquito net, timber shelves and a lemur picture on the wall" },
      { src: "images/karibotel-shower.jpg", alt: "A shower with walls of river stones at Karibotel" },
      { src: "images/karibotel-restaurant.jpg", alt: "The dining room at Karibotel, with red tablecloths and windows all round" },
      { src: "images/karibotel-lounge.jpg", alt: "A seating area at Karibotel with big windows over the valley and a painted forest on the wall" },
      { src: "images/karibotel-reception.jpg", alt: "The reception desk at Karibotel, in front of a wall painting of forest, a waterfall and a lemur" },
      { src: "images/karibotel-grounds.jpg", alt: "Stone steps and timber railings climbing the garden slope at Karibotel, with tree ferns and a traveller's palm" },
      { src: "images/karibotel-sign.jpg", alt: "The Karibotel sign beside the road, with stone steps climbing through the garden to the bungalows" }
    ],
    desc: "Hotel and restaurant at Tsararano, just before the village, on the hillside above the river, with a swimming pool. Standard rooms for two (2) 196,000 Ar and family rooms for four (4) 220,000 Ar, breakfast included.",
    rooms: [
      { type: "Standard, for 2 people", price: "196,000 Ar" },
      { type: "Family, for 4 people", price: "220,000 Ar" }
    ],
    ratesNote: "Breakfast is included for everyone in the room (continental in the standard room).",
    meals: ["Half board: 50,000 Ar", "Full board: 100,000 Ar"],
    features: ["Swimming pool and pool area", "Bar lounge", "Lodging for drivers"],
    contact: { phone: "+261 33 15 629 50", whatsapp: "+261 34 24 567 19", email: "resa.karibotelranomafana@gmail.com", website: "", social: "https://www.facebook.com/karibotelranomafana/", note: "Tsararano, Ranomafana — just before the village on the RN25." }
  },
  {
    slug: "kambana-residence",
    name: "Kambana Résidence",
    type: "guest",
    price: "From about 105,000 Ar (€21) / night",
    toGate: 4.5,
    rating: "—",
    img: "images/kambana-residence-exterior.jpg",
    imgPosition: "center 26%",   // a tall photo: keep the sign's logo in a wide card's frame
    wifi: false, hotWater: true, restaurant: true, parking: true,
    verified: true,
    sourceNote: "Contacts corrected via the property's own site and Aty Aminay. The previously listed +261 34 04 882 11 and kambana.residence@gmail.com were not the property's details. '8 km from the park' was dropped on 23 Oct 2026: Tsararano is about 4.5 km from the gate by road (OpenStreetMap routing). The Ariary price is the property's €21 at the XE rate of 23 Oct 2026, rounded. The roadside sign (Kyle's photo, 4 Nov 2026) shows the same phone number.",
    gallery: [
      { src: "images/kambana-residence-exterior.jpg", alt: "The Kambana Résidence sign, offering guest rooms, meals and a furnished apartment, with terraced gardens behind it" },
      { src: "images/kambana-residence-drive.jpg", alt: "The paved drive climbing between stone walls, past tree ferns and banana plants, Kambana Résidence" },
      { src: "images/kambana-residence-room.jpg", fallback: "images/placeholder-kambana-residence.jpg", alt: "Room at Kambana Résidence" },
      { src: "images/kambana-residence-restaurant.jpg", fallback: "images/placeholder-kambana-residence.jpg", alt: "Restaurant or common area at Kambana Résidence" },
      { src: "images/kambana-residence-view.jpg", fallback: "images/placeholder-kambana-residence.jpg", alt: "View from Kambana Résidence" }
    ],
    desc: "Self-catering apartments at Tsararano, 2 km from the village, overlooking the rocky Namorona gorge. Three (3) units (Laguna, Tequila, Vinho) or the whole apartment for up to 15. Solar electricity, hot water, 24-hour reception; meals with two (2) hours' notice.",
    contact: { phone: "+261 34 95 932 86", whatsapp: "+261 34 36 588 09", email: "navalona40@gmail.com", website: "https://www.kambanaresidence.com/", social: "https://www.facebook.com/profile.php?id=100064152995497", note: "WhatsApp +261 34 36 588 09. Staff arrange transport and park entry reservations." }
  },
  {
    slug: "soa-lodge",
    name: "Soa Guest Lodge",
    type: "guest",
    price: "120,000–250,000 Ar / night",
    rating: "4.1 (Tripadvisor, 23 reviews)",
    img: "images/soa-lodge-exterior.jpg",
    wifi: true, hotWater: true, restaurant: false, parking: true,
    wifiNote: "Available, but poor",
    verified: true,
    asOf: "2026-12",
    sourceNote: "Photos: Kyle, 4 Nov 2026 (the reception desk cropped to take out a passer-by's leg). Named 'Soa Guest Lodge' on the lodge's word and Kyle's, 16 Dec 2026 (Google Maps agrees); it was 'Soa Lodge' here until then, as on Tripadvisor. The slug and photo files keep soa-lodge, because the link is online. Contacts corrected — the previously listed +261 34 50 112 40 and soaguestlodge@gmail.com were not the property's details. The Antsirabe sister hotel and the poor Wi-Fi from Kyle's notes (received 11 Oct 2026, where it is called 'Soa Guest'). Rates, extra bed, breakfast and meal prices (order ahead), the phones +261 34 65 653 26 and +261 37 41 016 24, Wi-Fi (yes) and the restaurant ('en cours', so not listed as open) from the lodge's own message, sent by Kyle on 16 Dec 2026, where it calls itself 'Soa Guest Lodge'. It replaced the rates in his notes (double 100,000, triple 130,000, triple with loft bed 160,000, family 180,000 Ar; breakfast 15,000–20,000 Ar; meals 25,000–40,000 Ar) and the older phones, +261 33 15 279 90 and +261 32 02 279 90 (Tripadvisor and his notes).",
    gallery: [
      { src: "images/soa-lodge-exterior.jpg", alt: "Two timber bungalows with steep roofs among the garden plants on the hillside at Soa Guest Lodge" },
      { src: "images/soa-lodge-view.jpg", alt: "The view from Soa Guest Lodge over the village and valley, with timber bungalows on the slope and green hills beyond" },
      { src: "images/soa-lodge-gate.jpg", alt: "Gateposts painted Tongasoa and Welcome at the foot of Soa Guest Lodge's stone steps, with two people climbing them" },
      { src: "images/soa-lodge-steps.jpg", alt: "Stone steps with a rope handrail up to a timber building at Soa Guest Lodge" },
      { src: "images/soa-lodge-room.jpg", alt: "A room at Soa Guest Lodge through its open doors, with a double bed, a mosquito net and a sunburst of dark wood on the wall" },
      { src: "images/soa-lodge-loft.jpg", alt: "Three beds under the sloping timber roof of a loft at Soa Guest Lodge" },
      { src: "images/soa-lodge-loft-stairs.jpg", alt: "Wooden stairs up to the loft at Soa Guest Lodge, the rail cut into figures carrying pots on their heads" },
      { src: "images/soa-lodge-restaurant.jpg", alt: "Wooden tables in the dining room at Soa Guest Lodge, with a hatch through to the kitchen" },
      { src: "images/soa-lodge-reception.jpg", alt: "A wooden desk at Soa Guest Lodge with three white cut-out figures, lit from behind" },
      { src: "images/soa-lodge-verandah.jpg", alt: "A timber verandah with a table and a view of the forested hills at Soa Guest Lodge" },
      { src: "images/soa-lodge-balcony.jpg", alt: "A chair made of branches on a balcony above the bungalows at Soa Guest Lodge" },
      { src: "images/soa-lodge-terrace.jpg", alt: "The valley seen between carved wooden figures on the covered terrace at Soa Guest Lodge" },
      { src: "images/soa-lodge-washroom.jpg", alt: "A tiled washroom at Soa Guest Lodge with three basins and a shower" }
    ],
    desc: "A small family-run lodge with three (3) hand-painted bungalows on a hillside, panoramic views, a bar, laundry, and packed lunches for park days. Expect a lot of steps.",
    rooms: [
      { type: "Double", price: "120,000 Ar" },
      { type: "Family room for 4", price: "200,000 Ar" },
      { type: "Studio for 2, with kitchen", price: "250,000 Ar" },
      { type: "Extra bed", price: "40,000 Ar" }
    ],
    meals: ["Order meals ahead, breakfast too", "Breakfast: 20,000–28,000 Ar", "Lunch or dinner: 25,000–60,000 Ar"],
    features: ["Sister hotel in Antsirabe"],
    contact: { phone: "+261 34 65 653 26 / +261 37 41 016 24", email: "soa_guesthouse@outlook.com", website: "", social: "", note: "Wi-Fi can be intermittent." }
  },
  {
    slug: "la-palmeraie",
    name: "La Palmeraie",
    type: "guest",
    price: "35,000–85,000 Ar / night",
    toGate: 5.5,
    rating: "3.5 (Petit Futé)",
    img: "images/la-palmeraie-exterior.jpg",
    wifi: true, hotWater: true, restaurant: false, parking: false,
    verified: true,
    asOf: "2026-12",
    sourceNote: "Listed on Petit Futé as 'La Palmeraie', in the village centre behind the market. Kyle's folder recorded it as 'Hotel Palmarie' with a Namorona riverside description and a +261 34 08 341 55 phone — neither matches; treat the earlier entry as unreliable. Kyle's notes of 11 Oct 2026 list 'La Palmeraie' among the village hotelies (20,000–50,000 Ar, shared bathrooms, no Wi-Fi), which matches Petit Futé. Photos: Kyle, 3 Dec 2026 (8 used, as received, except the reception photo, resized to 1600 px; original in photo-originals/2026-12-03 La Palmeraie/). The 'Mandray MVola eto' stickers on the reception door and desk are the source of the MVola feature. Kyle confirmed on 3 Dec 2026 that all eight photos are La Palmeraie. Room rates (35,000–85,000 Ar, replacing Petit Futé's 20,000–40,000 Ar and the 20,000–50,000 Ar in his notes), Malagasy meals on request from 7,000 Ar, laundry (price on request), Wi-Fi, hot water, two rooms with their own shower and the rest using the outdoor washroom, and the phones +261 34 45 940 88 and +261 35 26 693 45 are from Kyle, 3 Dec 2026. The older +261 34 52 251 84 (Petit Futé) is kept after them. Left out: a second reception close-up, a courtyard photo showing a woman and two children, and a second view of the striped room.",
    gallery: [
      { src: "images/la-palmeraie-exterior.jpg", alt: "The reception door with its painted La Palmeraie sign, on a stone-paved yard, with forested hills beyond" },
      { src: "images/la-palmeraie-path.jpg", alt: "A stone-paved path between shrubs and trees, La Palmeraie" },
      { src: "images/la-palmeraie-room.jpg", alt: "Three beds with striped sheets and rolled-up bedding, and a table with chairs, La Palmeraie" },
      { src: "images/la-palmeraie-room-pink.jpg", alt: "A double bed and a single bed under a knotted mosquito net, with a doorway to a tiled washroom, La Palmeraie" },
      { src: "images/la-palmeraie-room-single.jpg", alt: "A bed with a floral cover under a mosquito net, on a red-painted floor, La Palmeraie" },
      { src: "images/la-palmeraie-view.jpg", alt: "The garden behind La Palmeraie: papaya and banana trees, a washing line and forested hills" },
      { src: "images/la-palmeraie-veranda.jpg", alt: "A covered veranda with a wooden lattice gate, a table and a mosaic-tiled floor, La Palmeraie" },
      { src: "images/la-palmeraie-washroom.jpg", alt: "The outdoor washroom block, a shower with a bucket and a toilet behind white wooden doors, La Palmeraie" }
    ],
    meals: ["Malagasy dishes on request, from 7,000 Ar"],
    features: ["Two (2) rooms with their own shower and toilet; the others use the outdoor washroom block", "Laundry service (ask for the price)", "MVola (mobile money) accepted at reception"],
    desc: "Budget rooms in the middle of the village, behind the market. Two (2) have their own shower and toilet; the rest share an outdoor washroom block with hot showers. Mosquito nets, Wi-Fi and a night watchman. Malagasy dishes are cooked on request, and a restaurant sits across the street.",
    contact: { phone: "+261 34 45 940 88 / +261 35 26 693 45 / +261 34 52 251 84", email: "", website: "", social: "", note: "Au centre du village, derrière le marché." }
  },
  {
    slug: "manja-hotel",
    name: "Manja Hotel",
    type: "hotel",
    price: "80,000–100,000 Ar / night",
    toGate: 6.5,
    rating: "3.2 (Tripadvisor, 114 reviews)",
    img: "images/manja-hotel-bungalows.jpg",
    wifi: true, hotWater: true, restaurant: true, parking: true,
    wifiNote: "In the restaurant",
    verified: true,
    asOf: "2026-11",
    sourceNote: "Website manjahotel.com confirmed earlier. Room rates from the hotel's own sheet for 2026 (Kyle's photo, 4 Nov 2026; its Standard bungalow double reads '80 000 +Ar', taken as 80,000 Ar), replacing the 70,000–90,000 Ar in his notes of 11 Oct 2026. Meal and drink prices, restaurant hours and the room and night-walk rules from the hotel's undated menus and notice, same photos (copies in photo-originals/2026-11-04 Hotel Manja/); the 8,000 Ar breakfast is still from his notes, as the photos show only the Malagasy breakfast sheet. The menu cover lists the same three phones as his notes, plus otelmanja@gmail.com beside hotelmanja@gmail.com. His notes give www.hotelmanja.mg as the website, but that address did not resolve when checked on 11 Oct 2026, so manjahotel.com stays. '4 km from the park' was dropped on 23 Oct 2026: by road it is about 6.5 km (OpenStreetMap routing). Photos: Kyle, 4 Nov 2026 (10 of 17; the Wi-Fi password card in the bar photo is blurred).",
    gallery: [
      { src: "images/manja-hotel-bungalows.jpg", alt: "A row of white bungalows with tin roofs at Manja Hotel" },
      { src: "images/manja-hotel-view.jpg", alt: "Red-leaved shrubs in the garden at Manja Hotel, with green hills across the valley" },
      { src: "images/manja-hotel-exterior.jpg", alt: "The Hotel Manja sign and the restaurant terrace behind yellow trumpet flowers" },
      { src: "images/manja-hotel-room-block.jpg", alt: "The two-storey block of rooms and its outside staircase at Manja Hotel" },
      { src: "images/manja-hotel-room.jpg", alt: "A room with a large bed and a mosquito net at Manja Hotel" },
      { src: "images/manja-hotel-room-twin.jpg", alt: "A room with two beds, mosquito nets and a wall fan at Manja Hotel" },
      { src: "images/manja-hotel-bathroom.jpg", alt: "A bathroom with a shower at Manja Hotel" },
      { src: "images/manja-hotel-loft.jpg", alt: "Two mattresses on the mezzanine under the roof at Manja Hotel" },
      { src: "images/manja-hotel-restaurant.jpg", alt: "The wood-panelled dining room at Manja Hotel, with a gecko wall hanging in front" },
      { src: "images/manja-hotel-bar.jpg", alt: "The wooden bar at Manja Hotel" }
    ],
    desc: "Hillside bungalows overlooking the village, with a bar and one of Ranomafana's busiest restaurants. Rooms are dated but clean — hot water, mosquito net, fan. A steep climb to the rooms, with porter help available.",
    rooms: [
      { type: "New bungalow: double or twin", price: "90,000 Ar" },
      { type: "New bungalow: triple", price: "100,000 Ar" },
      { type: "Standard bungalow: double or twin", price: "80,000 Ar" },
      { type: "Standard bungalow: mezzanine", price: "100,000 Ar" },
      { type: "Room in the building: double or twin", price: "80,000 Ar" },
      { type: "Room in the building: triple", price: "90,000 Ar" },
      { type: "Room in the building: mezzanine", price: "100,000 Ar" }
    ],
    ratesNote: "The hotel's rates for 2026, per room per night, all with a private shower and toilet and hot water. Ask whether breakfast is included.",
    meals: [
      "Breakfast: from 8,000 Ar",
      "Malagasy breakfast (rice dishes; order the evening before): 2,000–15,000 Ar",
      "Lunch or dinner: 15,000–30,000 Ar",
      "Vegetarian dishes: 10,000–18,000 Ar",
      "Desserts: 2,000–7,000 Ar",
      "Beer 5,000–10,000 Ar, wine 10,000 Ar a glass",
      "The voanjobory (Bambara groundnut stew) is exceptional"
    ],
    features: [
      "Restaurant open every day: 06:15–08:00, 12:00–15:00 and 18:00–21:00",
      "Going on the park's night walk? Order dinner at the restaurant at 16:30",
      "Rooms must be free by 10:00",
      "Leaving on a Sunday? Hand in your key and pay before 08:00"
    ],
    contact: { phone: "+261 33 09 010 22 / +261 34 13 176 22 / +261 32 07 540 03", email: "hotelmanja@gmail.com", website: "https://manjahotel.com/", social: "", note: "If one number doesn't answer, try the others. The hotel's menu also gives otelmanja@gmail.com." }
  },
  {
    slug: "ihary-hotel",
    name: "Ihary Hotel",
    type: "hotel",
    price: "75,000–180,000 Ar / night",
    toGate: 6,
    rating: "3.0 (Tripadvisor, 47 reviews)",
    img: "images/ihary-hotel-bungalows.jpg",
    wifi: true, hotWater: true, restaurant: true, parking: true,
    wifiNote: "In the restaurant",
    verified: true,
    asOf: "2026-11",
    sourceNote: "Photos: Kyle, 18 Nov 2026 (13 of 22; the bungalows and dining room recompressed to stay under 500 KB, originals in photo-originals/2026-11-18 Ihary Hotel/). Landline +261 20 76 296 96 via Gondwana Explorer; Facebook page confirmed. Rates, breakfast and set menu prices: the hotel's 2026 rate sheet (photo, Kyle, 18 Nov 2026; copy in photo-originals/2026-11-18 Ihary Hotel/), which says tourist tax is included; starter, main course and dessert prices from Kyle the same day (the menu changes daily). They replace the 70,000–120,000 Ar rates and 10,000–30,000 Ar meals in his notes of 11 Oct 2026. Three mobile numbers, iharyhotel@gmail.com, hot water, Wi-Fi in the restaurant and river access from Kyle's notes (received 11 Oct 2026). Older reviews reported cold showers; his notes say hot water, so it is now marked available. Earlier sources described a swimming pool; Kyle confirmed on 18 Nov 2026 that there is none, so it was taken out of the description.",
    gallery: [
      { src: "images/ihary-hotel-bungalows.jpg", alt: "A paved path between brick bungalows with timber shutters at Ihary Hotel, with potted plants and a stone wall at the end" },
      { src: "images/ihary-hotel-exterior.jpg", alt: "The main building at Ihary Hotel, with three tall brick gables, the reception and clipped shrubs in planters on a cobbled yard" },
      { src: "images/ihary-hotel-view.jpg", alt: "A paved path through the garden at Ihary Hotel down to the river, with green hills beyond" },
      { src: "images/ihary-hotel-river.jpg", alt: "The Namorona River beside Ihary Hotel, with washing on the line by a blue-roofed bungalow and forested hills beyond" },
      { src: "images/ihary-hotel-garden.jpg", alt: "The garden at Ihary Hotel, with red and green shrubs, a stone table and forested hills behind" },
      { src: "images/ihary-hotel-room.jpg", alt: "A double room at Ihary Hotel with a four-poster bed and mosquito net, a desk, a fan and its own washroom" },
      { src: "images/ihary-hotel-room-triple.jpg", alt: "A room at Ihary Hotel with three beds under mosquito nets and a washroom at the back" },
      { src: "images/ihary-hotel-room-family.jpg", alt: "A room at Ihary Hotel with a double bed and two single beds under mosquito nets" },
      { src: "images/ihary-hotel-bathroom.jpg", alt: "A bathroom at Ihary Hotel with a glass shower, a round mirror and a basin on a timber stand" },
      { src: "images/ihary-hotel-lounge.jpg", alt: "A sitting area at Ihary Hotel with red-cushioned timber sofas and a carved wooden plaque on the wall" },
      { src: "images/ihary-hotel-restaurant.jpg", alt: "The dining room at Ihary Hotel, with red and blue tablecloths under a high timber ceiling" },
      { src: "images/ihary-hotel-bar.jpg", alt: "The bar at Ihary Hotel, with six brightly painted stools and carved wooden panels above the counter" },
      { src: "images/ihary-hotel-sign.jpg", alt: "The Ihary Hotel sign beside the road: bungalows, restaurant and bar, Wi-Fi and billiards" }
    ],
    desc: "Twenty-two (22) rooms on the bank of the Namorona, a few kilometres from the park entrance, with river access and a riverside restaurant. Basic and ageing, with mosquito nets in the bungalows, but the river-facing rooms have the best view in the village.",
    rooms: [
      { type: "Bungalow, single", price: "75,000 Ar" },
      { type: "Bungalow, double or twin", price: "85,000 Ar" },
      { type: "Bungalow, triple (1 double + 1 single bed)", price: "120,000 Ar" },
      { type: "Bungalow, family for 4 (1 double + 2 single beds)", price: "150,000 Ar" },
      { type: "Room, double", price: "140,000 Ar" },
      { type: "Room, twin", price: "150,000 Ar" },
      { type: "Room, triple", price: "180,000 Ar" }
    ],
    ratesNote: "Tourist tax included.",
    meals: ["Breakfast: 18,000 Ar continental, 20,000 Ar American", "Set menu: 60,000 Ar", "À la carte (the menu changes daily): starter 20,000 Ar, main course 30,000 Ar, dessert 15,000 Ar"],
    features: ["River access"],
    contact: { phone: "+261 34 13 434 57 / +261 33 12 857 98 / +261 32 02 526 98 / +261 20 76 296 96", email: "iharyhotel@gmail.com", website: "", social: "https://www.facebook.com/iharyhotel/", note: "16 Poste, Ranomafana 312. Free accommodation for drivers; packed lunches for park visitors." }
  },
  {
    slug: "ny-tanana-hotel",
    name: "Ny Tanàna Hotel",
    type: "hotel",
    price: "135,000–200,000 Ar / night",
    toGate: 8.5,
    rating: "3.8 (Tripadvisor, 13 reviews)",
    img: "images/ny-tanana-hotel-exterior.jpg",
    wifi: false, hotWater: true, restaurant: true, parking: true,
    verified: true,
    photoNeeded: false,
    asOf: "2026-11",
    sourceNote: "Own website and Facebook page confirmed; listed with FHORM at Ankevoevo. The +261 34 62 109 88 number in Kyle's folder is unconfirmed. Room rates, both phone numbers and the email from the hotel's handwritten rate sheet; meals from its printed menu (breakfast, restaurant, snacks, drinks); photos Kyle's (all received 1 Nov 2026; nine of fourteen photos used, look-alikes left out). The sheet writes the email and website with underscores, which a web address cannot hold: the email is given on the hotel's confirmed nytanana-hotel-ranomafana.mg domain, as Kyle confirmed on 1 Nov 2026. Parking from the photos (cars in the courtyard). Wi-Fi not stated.",
    gallery: [
      { src: "images/ny-tanana-hotel-exterior.jpg", alt: "The gate with its Ny Tanàna sign, and the hotel across the courtyard, Ny Tanàna Hotel" },
      { src: "images/ny-tanana-hotel-pool.jpg", alt: "The swimming pool on a stone terrace, with parasols and hills behind, Ny Tanàna Hotel" },
      { src: "images/ny-tanana-hotel-grounds.jpg", alt: "The main building, with balconies, above a lawn and a stone staircase, Ny Tanàna Hotel" },
      { src: "images/ny-tanana-hotel-bungalows.jpg", alt: "Single-storey garden rooms along a paved path between hedges, Ny Tanàna Hotel" },
      { src: "images/ny-tanana-hotel-room.jpg", alt: "A room with twin beds, a desk and doors open onto a balcony, Ny Tanàna Hotel" },
      { src: "images/ny-tanana-hotel-bathroom.jpg", alt: "A bathroom with an open shower, Ny Tanàna Hotel" },
      { src: "images/ny-tanana-hotel-restaurant.jpg", alt: "The dining room, with paintings of Madagascar along the walls, Ny Tanàna Hotel" },
      { src: "images/ny-tanana-hotel-bar.jpg", alt: "The bar, with its stools and jars of infused rum, Ny Tanàna Hotel" },
      { src: "images/ny-tanana-hotel-lounge.jpg", alt: "A lounge of wicker armchairs, with a box of books, Ny Tanàna Hotel" },
      { src: "images/ny-tanana-hotel-view.jpg", fallback: "images/placeholder-ny-tanana-hotel.jpg", alt: "View from Ny Tanàna Hotel" }
    ],
    desc: "A hotel and restaurant at Ankevoevo, set around a gravel courtyard: rooms in a two (2)-storey main building with balconies and in single-storey wings along the garden, a swimming pool on a stone terrace, a dining room hung with paintings of Madagascar, a bar with its own infused rum, and a lounge of wicker armchairs. The menu runs from Malagasy dishes such as romazava and tilapia to house specials, pizzas and sandwiches.",
    rooms: [
      { type: "Standard double", price: "135,000 Ar" },
      { type: "Superior double", price: "160,000 Ar" },
      { type: "Superior twin", price: "170,000 Ar" },
      { type: "Triple", price: "180,000 Ar" },
      { type: "Family", price: "200,000 Ar" },
      { type: "Extra bed", price: "20,000 Ar" }
    ],
    ratesNote: "Per room per night. Ask whether breakfast is included.",
    meals: [
      "Breakfast: 12,000–26,000 Ar (Malagasy, simple, continental, American or full)",
      "Malagasy dishes: 19,000–32,000 Ar, with rice and rougail or achard",
      "Other mains (chicken, zebu, pork, shrimp, pasta): 19,000–38,000 Ar",
      "Pizzas, sandwiches and tacos: 17,000–26,000 Ar",
      "Desserts: 10,000–15,000 Ar",
      "Coffee from 4,000 Ar, tea 5,000 Ar, beer 5,000–9,000 Ar"
    ],
    features: ["Swimming pool", "Bar with its own infused rum", "Lounge with wicker armchairs and books", "Parking in the courtyard"],
    contact: { phone: "+261 34 02 246 64 / +261 38 39 755 41", email: "contact@nytanana-hotel-ranomafana.mg", website: "https://nytanana-hotel-ranomafana.mg/", social: "https://www.facebook.com/Ny.Tanana.Hotel/", note: "Ankevoevo, Ranomafana." }
  },
  {
    slug: "lemur-coffee-hotel",
    name: "Lemur Coffee Hotel",
    type: "hotel",
    price: "75,000–145,000 Ar / night",
    toGate: 7,
    rating: "—",
    img: "images/lemur-coffee-hotel-room.jpg",
    wifi: true, hotWater: true, restaurant: true, parking: true,
    wifiNote: "Free",
    verified: true,
    asOf: "2026-11",
    sourceNote: "Facebook page confirmed. Its website, lemurcoffeehotel.com, no longer exists (the domain did not resolve on 8 Dec 2026), so the link was taken off. The +261 34 94 302 10 phone and lemurcoffeehotel@gmail.com address in Kyle's folder are unconfirmed and have been left out. Room rates, room types, free Wi-Fi, drink prices and extras from the hotel's two laminated, undated sheets, 'Tarifs des Chambres' and 'Tarifs des Services & Extras', photographed by Kyle (received 4 Nov 2026). The sheets don't say whether breakfast is included. Kyle asked on 4 Nov 2026 for the room types and the overall range only, with no room-by-room prices. Photos Kyle's (4 Nov 2026); room 25 is the family room, from the sheet and the door number in the photo.",
    gallery: [
      { src: "images/lemur-coffee-hotel-room.jpg", alt: "A double bed under a mosquito net, and someone sitting in one of two armchairs at a window looking out on greenery, Lemur Coffee Hotel" },
      { src: "images/lemur-coffee-hotel-family-room-bed.jpg", alt: "The double bed in the family room, room 25, with terracotta walls, Lemur Coffee Hotel" },
      { src: "images/lemur-coffee-hotel-family-room.jpg", alt: "The family room, with bunk beds and a double bed, and someone looking out of its wide window, Lemur Coffee Hotel" },
      { src: "images/lemur-coffee-hotel-bathroom.jpg", alt: "A bathroom with a shower, washbasin and toilet, Lemur Coffee Hotel" },
      { src: "images/lemur-coffee-hotel-restaurant.jpg", alt: "The counter, with a glass case of biscuits, a large egg on a wooden stand and a globe, Lemur Coffee Hotel" },
      { src: "images/lemur-coffee-hotel-door.jpg", alt: "A glazed wooden door beside a dark carved figure on the wall, Lemur Coffee Hotel" },
      { src: "images/lemur-coffee-hotel-exterior.jpg", fallback: "images/placeholder-lemur-coffee-hotel.jpg", alt: "Lemur Coffee Hotel exterior" },
      { src: "images/lemur-coffee-hotel-view.jpg", fallback: "images/placeholder-lemur-coffee-hotel.jpg", alt: "View from Lemur Coffee Hotel" }
    ],
    desc: "Rooms, a specialty coffee house and a meeting space under one (1) roof: the newest opening in Ranomafana, for travellers who want a proper coffee and somewhere to sit and work.",
    rooms: [
      { type: "Price range", price: "75,000–145,000 Ar" },
      { type: "Standard double (2 people; TV, balcony)", price: "" },
      { type: "Superior double (2 people; panoramic view, TV, balcony)", price: "" },
      { type: "Family (2–4 people; double bed, bunk bed, panoramic view, balcony)", price: "" }
    ],
    ratesNote: "Per room per night. Ask whether breakfast is included.",
    features: [
      "Guided park visit: from 90,000 Ar for 1–4 people",
      "Guided arboretum visit: from 20,000 Ar per person",
      "Bike hire: 10,000 Ar an hour, by reservation",
      "Chess: 5,000 Ar an hour; dominoes: 7,000 Ar an hour",
      "Drinks: Gold Blanche or large THB 8,000 Ar, large Coca-Cola 7,000 Ar, Le Fruit (1 L) 10,000 Ar",
      "Bottled water: Eau Vive (1.5 L) 7,000 Ar, Cristalline (2 L) 8,000 Ar"
    ],
    contact: { phone: "", email: "", website: "", social: "https://www.facebook.com/p/Lemur-Coffee-Hotel-61584568870374/" }
  },
  {
    slug: "chez-jose",
    name: "Chez Jose",
    type: "guest",
    price: "45,000–60,000 Ar / night",
    toGate: 6,
    rating: "—",
    img: "images/chez-jose-sign.jpg",
    imgPosition: "center 40%",
    wifi: true, hotWater: true, restaurant: false, parking: true,
    wifiNote: "Free; reaches some rooms",
    verified: true,
    asOf: "2026-11",
    sourceNote: "Rates, meeting-hall hire and extra bedding from the hotel's rate sheet ('from 1 January 2024', photo from Kyle, 18 Nov 2026); room count, private bathrooms with hot water, TV room, free Wi-Fi, reception hours, phone and email from its leaflet (same day). Bar, coffee and 'no dining' from Kyle's notes (received 11 Oct 2026), which say Wi-Fi reaches some rooms. The rate sheet says the hotel belongs to the Catholic Church; it is run by ECAR. Kyle's photos of 18 Nov 2026 replaced four older web photos that showed the building before its yellow-and-red repaint (files kept in images/, unused). Snack menus (pizza, sandwiches, ice cream, juice, 'sur commande', order number +261 34 55 359 54) from photos the same day; Kyle confirmed on 18 Nov 2026 that they are Chez Jose's own. The restaurant flag stays off: snacks to order, no set meals.",
    desc: "A low-cost Catholic guest house in the centre of Ranomafana village, within walking distance of the thermal baths, with a bar, coffee, and pizzas, sandwiches and ice cream to order.",
    rooms: [
      { type: "Double (5 rooms)", price: "60,000 Ar" },
      { type: "Twin (5 rooms)", price: "60,000 Ar" },
      { type: "Twin with shared bathroom (2 rooms)", price: "45,000 Ar" }
    ],
    ratesNote: "Per room per night, from the hotel's rate sheet (from 1 January 2024). Extra blankets and pillows on request.",
    meals: [
      "No set meals — coffee, the bar, and snacks to order (+261 34 55 359 54)",
      "Pizzas 23,000–30,000 Ar",
      "Sandwiches 10,000–12,000 Ar",
      "Ice cream: 1 scoop 5,000 Ar, 2 scoops 8,000 Ar, 3 scoops 10,000 Ar",
      "Fresh juice from 5,000 Ar"
    ],
    features: [
      "Run by the Catholic Church (ECAR)",
      "Private bathroom with hot water in the ten (10) main rooms",
      "TV room",
      "Meeting hall: 120,000 Ar a day; over 50 people 170,000 Ar; 100 people 200,000 Ar (no video projector)",
      "Small meeting room for 18, 70,000 Ar a day",
      "Reception open 06:00–21:00, closed Sunday 08:00–11:30"
    ],
    gallery: [
      { src: "images/chez-jose-sign.jpg", alt: "The Chez Jose Hotel sign before the yellow two-storey building with red pillars" },
      { src: "images/chez-jose-balcony.jpg", alt: "The upstairs walkway past the room doors, looking out over the village and the hills" },
      { src: "images/chez-jose-lounge.jpg", alt: "The lounge, with wooden sofas and tables before a painted rainforest wall" },
      { src: "images/chez-jose-stairs.jpg", alt: "A guest climbing the staircase, its walls painted with forest, sky and a leaping lemur" },
      { src: "images/chez-jose-room-double.jpg", alt: "A double room with a flowered bedspread and a mosquito net" },
      { src: "images/chez-jose-room-twin.jpg", alt: "A twin room with two beds in blue covers and a bedside table" },
      { src: "images/chez-jose-lemur-murals.jpg", alt: "Wall paintings of an aye-aye and of lemurs climbing bamboo" },
      { src: "images/chez-jose-meeting-hall.jpg", alt: "The meeting hall, with tables in white and red cloths" },
      { src: "images/chez-jose-bathroom.jpg", alt: "A tiled bathroom with a washbasin and a shower" }
    ],
    contact: { phone: "+261 34 64 950 73", email: "ecar.chezjose@gmail.com", website: "https://ecarchezjose.wixsite.com/ecar/chez-jos%C3%A9-ranomafana", social: "" }
  },
  {
    slug: "coin-dor",
    name: "Coin d’or",
    type: "guest",
    price: "30,000 Ar / night",
    toGate: 5.5,
    rating: "—",
    img: "images/coin-dor-exterior.jpg",
    wifi: false, hotWater: false, restaurant: true, parking: false,
    verified: true,
    asOf: "2026-12",
    sourceNote: "Local listing from Kyle's own records — not present on Tripadvisor or Petit Futé. His notes of 11 Oct 2026 list it among the village 'hotelies' (hostels): 20,000–50,000 Ar, hot water, shared bathrooms, no Wi-Fi, meals only at the hotely downstairs. The price is the range he gave for all four. Photos: Kyle, 3 Dec 2026 (6 used, as received; left out: a second view of the canopy room and the staircase). The second and third phone numbers are from the hotel's own balcony sign ('Hôtel Coin d'Or, Bar – Chambre – Karaoke'), in those photos. From Kyle, 3 Dec 2026: rooms 30,000 Ar, single or twin, each with its own shower and toilet (so no longer 'shared bathrooms'); no hot water on tap, but staff heat water on request (so hotWater is false, replacing his notes' 'hot water'); Malagasy dishes to order, 3,000–12,000 Ar; open at all hours; a bar and small grocery (épicerie). He gave +261 34 73 858 38 and rakotomalalajosue@gmail.com as its contacts: the number now comes first, and the email replaces satsecretaire1@gmail.com (source unrecorded). The old +261 34 31 318 09 was removed at Kyle's request, 3 Dec 2026. He sent the same photos again, confirming the split from La Palmeraie.",
    gallery: [
      { src: "images/coin-dor-exterior.jpg", alt: "The three-storey Coin d’or on the main street, with washing on its balconies and a snack stall under a red awning in front" },
      { src: "images/coin-dor-sign.jpg", alt: "The sign on the balcony: Hôtel Coin d’or, Bar – Chambre – Karaoke, with two phone numbers" },
      { src: "images/coin-dor-room.jpg", alt: "Two beds under a canopy and mosquito net, in a pink room with a barred window, Coin d’or" },
      { src: "images/coin-dor-bathroom.jpg", alt: "A blue-and-white tiled washroom with a shower and a basin, Coin d’or" },
      { src: "images/coin-dor-corridor.jpg", alt: "The upstairs corridor, with numbered doors, a wooden floor and a small table, Coin d’or" },
      { src: "images/coin-dor-restaurant.jpg", alt: "The dining room, with white tablecloths, a loudspeaker on a shelf and a poster of dancers, Coin d’or" }
    ],
    desc: "A small hotely (village hostel) on the main street, above its own bar, restaurant and small grocery. Single and twin rooms each have their own shower and toilet. There is no hot water on tap, but staff will heat some for you. Malagasy dishes are cooked to order, and there is karaoke.",
    meals: ["Malagasy dishes to order, 3,000–12,000 Ar"],
    features: ["Single or twin rooms, each with its own shower and toilet", "No hot water on tap: staff heat water on request", "No Wi-Fi", "Bar and small grocery downstairs, open at all hours"],
    contact: { phone: "+261 34 73 858 38 / +261 33 37 469 40", email: "rakotomalalajosue@gmail.com", website: "", social: "" }
  },
  {
    slug: "akamasoa-guest-house",
    name: "Akamasoa Guest House",
    type: "guest",
    price: "Dormitory 4,000–6,000 Ar per person (students) · rooms 30,000 Ar / night",
    toGate: 7,
    rating: "—",
    img: "images/akamasoa-guest-house-view.jpg",
    wifi: false, hotWater: true, restaurant: false, parking: true,
    verified: true,
    asOf: "2026-11",
    sourceNote: "Local listing from Kyle's own records — not present on Tripadvisor or Petit Futé. Dormitory and room prices and the reservations number (034 76 414 21), and that prices are per person per night, bathrooms shared in the dormitory and private with the rooms: Kyle, 18 Nov 2026, with his 16 photos (11 used; originals in photo-originals/2026-11-18 Akamasoa/). Map pin from the 'Akamasoa' bed and breakfast on Google Maps (checked 23 Oct 2026): a Google search for the listing's full name landed on Soa Guest Lodge.",
    mapPin: "-21.2632,47.4646",   // Google Maps "Akamasoa"; the name search finds Soa Guest Lodge
    rooms: [
      { type: "Dormitory bed — middle-school students", price: "4,000 Ar per person" },
      { type: "Dormitory bed — lycée students", price: "5,000 Ar per person" },
      { type: "Dormitory bed — university students", price: "6,000 Ar per person" },
      { type: "Two (2) rooms and a kitchen (no gas)", price: "30,000 Ar" }
    ],
    ratesNote: "The dormitory prices are student rates; ask about others when you book.",
    features: ["Shared bathrooms in the dormitory", "The rooms have their own bathroom"],
    gallery: [
      { src: "images/akamasoa-guest-house-view.jpg", alt: "Cycads and traveller's palms on a lawn beside a stone path, below forested hills, Akamasoa" },
      { src: "images/akamasoa-guest-house-exterior.jpg", alt: "An orange building with a green roof beside a stone path, under a forested peak with a bare rock face, Akamasoa" },
      { src: "images/akamasoa-guest-house-buildings.jpg", alt: "Two-storey buildings, grey and red, above wide stone steps, Akamasoa" },
      { src: "images/akamasoa-guest-house-garden.jpg", alt: "Pines and traveller's palms on a grassy slope, with a small building and a thatched shelter, Akamasoa" },
      { src: "images/akamasoa-guest-house-dormitory.jpg", alt: "Rows of single beds in the dormitory, green walls and an open window, Akamasoa" },
      { src: "images/akamasoa-guest-house-bunk-beds.jpg", alt: "Wooden bunk beds in a green room, Akamasoa" },
      { src: "images/akamasoa-guest-house-room.jpg", alt: "A double bed and a wooden chair in a blue room with an open window, Akamasoa" },
      { src: "images/akamasoa-guest-house-room-yellow.jpg", alt: "A single bed, a table and chairs in a yellow room, Akamasoa" },
      { src: "images/akamasoa-guest-house-kitchen.jpg", alt: "A tiled kitchen with a double sink, Akamasoa" },
      { src: "images/akamasoa-guest-house-bathroom.jpg", alt: "A washroom with a basin, toilet and shower, Akamasoa" },
      { src: "images/akamasoa-guest-house-restaurant.jpg", alt: "Long wooden tables and chairs in the dining hall, Akamasoa" }
    ],
    desc: "Simple lodging in gardens below forested hills: a dormitory with student rates, and two (2) rooms with their own kitchen. The rooms are basic and clean.",
    contact: { phone: "+261 34 76 414 21", email: "", website: "", social: "", note: "For reservations." }
  },
  {
    slug: "chez-liantsoa",
    name: "Chez Liantsoa",
    type: "guest",
    price: "From 30,000 Ar / night",
    toGate: 5.5,
    rating: "—",
    img: "images/chez-liantsoa-exterior.jpg",
    imgPosition: "center 40%",   // a tall photo: keep the sign in a wide card's frame
    wifi: true, hotWater: false, restaurant: false, parking: false,
    verified: true,
    asOf: "2026-11",
    sourceNote: "Local listing from Kyle's own records — not present on Tripadvisor or Petit Futé. Rooms from 30,000 Ar: Kyle, 18 Nov 2026. The sign over the street (Kyle's photo, 18 Nov 2026) shows the same phone number, 034 89 594 20, and reads 'Annexe Hotelin-Kavana, Chambres Chez Liantsoa'. Kyle, 18 Nov 2026: shared bathrooms, no hot water; related to Hotel In-Kavana but a different hotel.",
    gallery: [
      { src: "images/chez-liantsoa-exterior.jpg", alt: "The yellow two-storey house with its painted sign, 'Chambres Chez Liantsoa', over a cobbled street" },
      { src: "images/chez-liantsoa-room.jpg", alt: "A double bed with a knotted mosquito net, against orange walls, Chez Liantsoa" },
      { src: "images/chez-liantsoa-doorway.jpg", alt: "Wooden doors open on a pink curtain and a bed beyond, room 2, Chez Liantsoa" },
      { src: "images/chez-liantsoa-restaurant.jpg", fallback: "images/placeholder-chez-liantsoa.jpg", alt: "Restaurant or common area at Chez Liantsoa" },
      { src: "images/chez-liantsoa-view.jpg", fallback: "images/placeholder-chez-liantsoa.jpg", alt: "View from Chez Liantsoa" }
    ],
    desc: "A budget inn with clean rooms, close to the village centre and to guides and transport. The bathrooms are shared and there is no hot water. Its sign calls it an annexe of Hotel In-Kavana: the two (2) are linked but separate places to stay.",
    contact: { phone: "+261 34 89 594 20", email: "", website: "", social: "" }
  },
  {
    slug: "tianala",
    name: "Tianala",
    type: "guest",
    price: "30,000–60,000 Ar / night",
    toGate: 6,
    rating: "—",
    img: "images/tianala-room.jpg",
    wifi: false, hotWater: false, restaurant: false, parking: false,
    verified: true,
    asOf: "2026-11",
    sourceNote: "Local listing from Kyle's own records — not present on Tripadvisor or Petit Futé. Added 18 Nov 2026 at Kyle's request: room prices (twin or double 30,000 Ar, bungalow 45,000 Ar, family 60,000 Ar) and the phone number (038 74 035 39) from Kyle the same day, with his 12 photos (10 used, resized to 1600 px; originals in photo-originals/2026-11-18 Tianala/; left out: a second family-room shot and a darker second shower shot). The roadside sign reads 'Tianala, Chambres d'hôtes'. Map pin: Kyle's own Google Maps pin (18 Nov 2026), in the village centre; 5.9 km to the park reception by OpenStreetMap routing (OSRM), so toGate 6. Not known yet: Wi-Fi, hot water, meals and parking, so those flags are off.",
    mapPin: "-21.261162,47.455211",   // Kyle's Google Maps pin, 18 Nov 2026
    rooms: [
      { type: "Twin or double", price: "30,000 Ar" },
      { type: "Bungalow", price: "45,000 Ar" },
      { type: "Family room", price: "60,000 Ar" }
    ],
    gallery: [
      { src: "images/tianala-room.jpg", alt: "A double bed and a single bed under a blue mosquito net, in a room with woven walls and a wooden floor, Tianala" },
      { src: "images/tianala-exterior.jpg", alt: "The green roadside sign, 'Tianala, Chambres d'hôtes', under a small tin roof, Tianala" },
      { src: "images/tianala-room-double.jpg", alt: "A double bed with a patchwork cover, a wooden chair and a curtained doorway to the washroom, Tianala" },
      { src: "images/tianala-room-stairs.jpg", alt: "A double bed with a cane headboard beside a wooden staircase, Tianala" },
      { src: "images/tianala-room-family.jpg", alt: "A wooden bunk bed and a double bed in a room with a slatted ceiling, Tianala" },
      { src: "images/tianala-room-twin.jpg", alt: "Two beds, a cane armchair and a curtained doorway to the washroom, Tianala" },
      { src: "images/tianala-kitchen.jpg", alt: "A wooden table in the kitchen, with a tiled charcoal stove and cooking pots beyond, Tianala" },
      { src: "images/tianala-bathroom.jpg", alt: "A washroom with stone walls, a basin and a shower corner, Tianala" },
      { src: "images/tianala-shower.jpg", alt: "A tiled shower corner with buckets, beside a basin, Tianala" },
      { src: "images/tianala-toilet.jpg", alt: "A tiled washroom with a toilet and a corner basin, Tianala" }
    ],
    desc: "Simple chambres d'hôtes (guest rooms): twin and double rooms, bungalows and family rooms with bunk beds, with mosquito nets over the beds and simple washrooms with a basin and shower.",
    contact: { phone: "+261 38 74 035 39", email: "", website: "", social: "" }
  },
  {
    slug: "mirary-hotel",
    name: "Mirary Hotel",
    type: "hotel",
    price: "From 50,000 Ar / night",
    toGate: 6,
    rating: "—",
    img: "images/mirary-hotel-bungalows.jpg",
    wifi: true, hotWater: true, restaurant: true, parking: true,
    wifiNote: "In the rooms",
    verified: true,
    asOf: "2026-12",
    sourceNote: "Facebook page confirmed to exist. Rates, Wi-Fi, river access, the hotely-style restaurant and +261 34 38 530 71 from Kyle's notes (received 11 Oct 2026), so it is now marked verified on his authority. The older +261 34 19 554 02 and miraryhotel@gmail.com from his folder were then left out as unconfirmed. On 10 Dec 2026 Kyle sent the hotel's banner, two photos and its two-page menu (copies in photo-originals/2026-12-10 Mirary Hotel/): the banner and the menu both give miraryhotel@gmail.com and +261 34 58 297 03, and the banner adds +261 38 53 554 87 and +261 34 09 491 33, so those are now on the listing; +261 34 19 554 02 is still left out. Kyle said the same day that rooms start at 50,000 Ar a night. Meal and drink prices are from the undated menu ('MIRARY Hotel & Restaurant'); a few small figures were hard to read in the photo, so the menu is summarised as ranges. The exterior photo is cut from the left of the banner, without its text.",
    gallery: [
      { src: "images/mirary-hotel-bungalows.jpg", alt: "Two pink bungalows above a garden and a cobbled path, Mirary Hotel" },
      { src: "images/mirary-hotel-exterior.jpg", fallback: "images/placeholder-mirary-hotel.jpg", alt: "The two-storey main building with its balcony and outside stair, among palms, Mirary Hotel" },
      { src: "images/mirary-hotel-veranda.jpg", alt: "A covered veranda along the rooms, looking out over greenery, Mirary Hotel" },
      { src: "images/mirary-hotel-room.jpg", fallback: "images/placeholder-mirary-hotel.jpg", alt: "Room at Mirary Hotel" },
      { src: "images/mirary-hotel-restaurant.jpg", fallback: "images/placeholder-mirary-hotel.jpg", alt: "Restaurant or common area at Mirary Hotel" },
      { src: "images/mirary-hotel-view.jpg", fallback: "images/placeholder-mirary-hotel.jpg", alt: "View from Mirary Hotel" }
    ],
    desc: "Peaceful hotel with standalone garden bungalows and double rooms, private bathrooms, river access, a hotely-style restaurant, and the starting points of local treks close by.",
    rooms: [
      { type: "Double", price: "50,000 Ar" },
      { type: "Triple (1 double + 1 single bed)", price: "80,000 Ar" }
    ],
    meals: [
      "Breakfast: rice with eggs, kitoza, sausage, chicken or meatballs 2,500 Ar; tea 500 Ar, coffee 1,000 Ar, hot chocolate 1,500 Ar, bread with butter or jam 3,000 Ar, crêpe 1,000 Ar",
      "Lunch: Malagasy plates (beef, pork, chops, fish, local chicken, duck with green pepper) 7,000–9,000 Ar, with greens and achard",
      "Plates with chips or sautéed vegetables 10,000–13,000 Ar; min-sao (fried noodles) 4,000–10,000 Ar; soups 1,000–9,000 Ar",
      "Salads 3,000–8,000 Ar; snacks such as nems, samosas and zebu skewers; fruit salad 2,000 Ar, homemade yoghurt 1,000 Ar",
      "Drinks: fresh juice, soft drinks, bottled water, THB beer 4,000–5,000 Ar, rhum arrangé"
    ],
    features: ["River access"],
    contact: { phone: "+261 34 58 297 03 / +261 38 53 554 87 / +261 34 09 491 33 / +261 34 38 530 71", email: "miraryhotel@gmail.com", website: "", social: "https://www.facebook.com/MiraryHotel/", note: "If one number doesn't answer, try the others." }
  },
  {
    slug: "chez-rose",
    name: "Chez Rose",
    type: "guest",
    price: "About 20,000–50,000 Ar / night",
    toGate: 6,
    rating: "—",
    img: "images/placeholder-chez-rose.jpg",
    wifi: false, hotWater: true, restaurant: false, parking: false,
    verified: true,
    asOf: "2026-10",
    photoNeeded: true,
    sourceNote: "Local listing from Kyle's notes (received 11 Oct 2026), one of four village 'hotelies' (hostels) with Hotel In-Kavana, Coin d'or and La Palmeraie. Price, hot water, shared bathrooms, no Wi-Fi and no meals are what he gave for all four. No contact details yet. Map pin from 'Chez Rose' on OpenStreetMap, in the village centre (checked 23 Oct 2026): a Google search for the name landed on Chez Jose.",
    mapPin: "-21.2605,47.4552",   // OpenStreetMap "Chez Rose"; the name search finds Chez Jose
    gallery: [
      { src: "images/chez-rose-exterior.jpg", fallback: "images/placeholder-chez-rose.jpg", alt: "Chez Rose exterior" },
      { src: "images/chez-rose-room.jpg", fallback: "images/placeholder-chez-rose.jpg", alt: "Room at Chez Rose" },
      { src: "images/chez-rose-restaurant.jpg", fallback: "images/placeholder-chez-rose.jpg", alt: "Restaurant or common area at Chez Rose" },
      { src: "images/chez-rose-view.jpg", fallback: "images/placeholder-chez-rose.jpg", alt: "View from Chez Rose" }
    ],
    desc: "A village hotely — the local word for a simple hostel — with basic rooms, hot water and shared bathrooms. No Wi-Fi, and no meals unless there is a hotely restaurant downstairs.",
    features: ["Shared bathrooms", "No Wi-Fi"],
    contact: { phone: "", email: "", website: "", social: "" }
  },
  {
    slug: "hotel-in-kavana",
    name: "Hotel In-Kavana",
    type: "guest",
    price: "About 20,000–50,000 Ar / night",
    toGate: 6,
    rating: "—",
    img: "images/placeholder-hotel-in-kavana.jpg",
    wifi: false, hotWater: true, restaurant: false, parking: false,
    verified: true,
    asOf: "2026-10",
    photoNeeded: true,
    sourceNote: "Local listing from Kyle's notes (received 11 Oct 2026), one of four village 'hotelies' (hostels) with Chez Rose, Coin d'or and La Palmeraie. Price, hot water, shared bathrooms, no Wi-Fi and no meals are what he gave for all four. No contact details yet. Map pin from 'Hotel Kavana' on OpenStreetMap, in the village centre, taken to be this hotely (checked 23 Oct 2026): a Google search for the name landed on Kambana Résidence.",
    mapPin: "-21.2604,47.4549",   // OpenStreetMap "Hotel Kavana"; the name search finds Kambana
    gallery: [
      { src: "images/hotel-in-kavana-exterior.jpg", fallback: "images/placeholder-hotel-in-kavana.jpg", alt: "Hotel In-Kavana exterior" },
      { src: "images/hotel-in-kavana-room.jpg", fallback: "images/placeholder-hotel-in-kavana.jpg", alt: "Room at Hotel In-Kavana" },
      { src: "images/hotel-in-kavana-restaurant.jpg", fallback: "images/placeholder-hotel-in-kavana.jpg", alt: "Restaurant or common area at Hotel In-Kavana" },
      { src: "images/hotel-in-kavana-view.jpg", fallback: "images/placeholder-hotel-in-kavana.jpg", alt: "View from Hotel In-Kavana" }
    ],
    desc: "A village hotely — the local word for a simple hostel — with basic rooms, hot water and shared bathrooms. No Wi-Fi, and no meals unless there is a hotely restaurant downstairs.",
    features: ["Shared bathrooms", "No Wi-Fi"],
    contact: { phone: "", email: "", website: "", social: "" }
  }
];

/* ------------------------------------------------------- 2. PLACES TO EAT */
const eatData = [
  {
    slug: "varibolo-resto",
    name: "Varibolo Resto",
    type: "malagasy",
    rating: "5.0 (Tripadvisor, 8 reviews)",
    price: "$$",
    img: "images/varibolo-resto-exterior.jpg",
    verified: true,
    asOf: "2026-10",
    photoNeeded: false,
    gallery: [
      { src: "images/varibolo-resto-exterior.jpg", alt: "Varibolo's green-painted restaurant and kayak shop, with its Kayak Ranomafana banner" },
      { src: "images/varibolo-resto-dining.jpg", alt: "The covered dining terrace at Varibolo Resto, with red-checked tablecloths and a view over banana plants to the forest" },
      { src: "images/varibolo-resto-dish.jpg", fallback: "images/placeholder-varibolo-resto.jpg", alt: "A dish at Varibolo Resto" }
    ],
    sourceNote: "Kayak trips are self-guided, per Kyle's notes (received 11 Oct 2026), which also give info@varibolo.com and the US number. The earlier 'guided descents' wording is corrected. Frontage and terrace photos from Kyle, received 19 Oct 2026; he confirmed the terrace is Varibolo Resto's, and that Varibolo Resto is not the Park Entrance Restaurant. The banner in the frontage photo ('Varibolo Resto — Kayak Ranomafana') gives the second number, 034 37 737 13, and variboloresto72@gmail.com. On 22 Oct 2026 the domain varibolo.com no longer existed, so info@varibolo.com (from Kyle's notes) cannot receive mail: the banner's Gmail address replaced it and the website link was removed. Map pin from 'Varibolo Resto' on OpenStreetMap, by the park entrance next to Gîte Le Rianala (checked 23 Oct 2026): a Google search for the name scattered ten pins across the valley.",
    mapPin: "-21.2559,47.4218",   // OpenStreetMap "Varibolo Resto", by the park entrance
    desc: "Riverside restaurant beside the Namorona serving Malagasy and American dishes for breakfast, lunch and dinner — run by Varibolo, Ranomafana's kayak operator, which rents kayaks for self-guided trips down the river.",
    highlights: ["Malagasy and American menu", "Breakfast, lunch and dinner", "Kayak trips arranged by the same team"],
    contact: { phone: "+261 34 90 823 03 / +261 34 37 737 13", email: "variboloresto72@gmail.com", website: "", social: "", note: "Staff speak English, French and Malagasy. US number: +1 516 479 1889." }
  },
  {
    slug: "chez-gaspard-restaurant",
    name: "Chez Gaspard Restaurant",
    type: "french",
    rating: "3.7 (Tripadvisor, 148 reviews)",
    price: "$$",
    img: "images/chez-gaspard-dining-room.jpg",
    verified: true,
    sourceNote: "Meal prices from the hotel's menus (undated), photographed by Kyle on 18 Nov 2026 (copies in photo-originals/2026-11-18 Chez Gaspard/); they replace the figures in his notes of 11 Oct 2026. The menus have a vegetarian page, so 'Vegetarian on request' became 'Vegetarian dishes on the menu'. Photos: Kyle, 18 Nov 2026, shared with the Chez Gaspard listing; they replace the older web photo (file kept, unused).",
    gallery: [
      { src: "images/chez-gaspard-dining-room.jpg", alt: "The dining room and bar, with blue and white tablecloths and a rose on each table" },
      { src: "images/chez-gaspard-dining-hall.jpg", alt: "A second dining room with blue tablecloths, a tiled floor and windows onto the garden" },
      { src: "images/chez-gaspard-frontage.jpg", alt: "The front of Chez Gaspard: a white building painted with a giraffe weevil, beside the covered stone gateway, with forested hills behind" }
    ],
    desc: "The dining room at Chez Gaspard, behind the Catholic church and run by the Priests of the Sacred Heart — the village's best-known sit-down meal and a standard stop for guided groups, with a bar showing sport.",
    highlights: ["Set three (3)-course dinners", "Zebu dishes", "Vegetarian dishes on the menu"],
    meals: ["Breakfast: 15,000–25,000 Ar (simple, Malagasy, continental or American)", "Starters: 20,000–25,000 Ar", "Soups: 20,000–35,000 Ar", "Main courses: 35,000 Ar (grills, Malagasy dishes, pasta and house specialities); vegetarian dishes 25,000–35,000 Ar", "Desserts: 15,000–25,000 Ar", "Set menu: 65,000 Ar (three courses, four menus to choose from)", "Picnic for the park: sandwich 15,000 Ar, or a meal with water and fruit 45,000 Ar"],
    contact: { phone: "+261 34 02 115 15", email: "hotelchezgaspard@gmail.com", website: "https://hotelchezgaspard.com/", social: "https://www.facebook.com/chezgaspardhotel/?locale=fr_FR" }
  },
  {
    slug: "grenat-hotel-dining",
    name: "Grenat Hotel Restaurant",
    type: "malagasy",
    rating: "4.0 (Tripadvisor, 21 reviews)",
    price: "$$–$$$",
    img: "images/grenat-hotel-dining-room.jpg",
    verified: true,
    asOf: "2026-11",
    sourceNote: "Photos: Kyle, 18 Nov 2026, shared with the Grenat Hotel listing. Meal and drink prices from the hotel's undated printed menu (Kyle's photos, 18 Nov 2026), which also gives Instagram @legrenatran.",
    gallery: [
      { src: "images/grenat-hotel-dining-room.jpg", alt: "The dining room, with carved wooden pillars and tables laid for a meal" },
      { src: "images/grenat-hotel-terrace.jpg", alt: "A table on the covered terrace, looking into the dining room" },
      { src: "images/grenat-hotel-roadside-sign.jpg", alt: "The Grenat Hotel & Restaurant sign by the road, with the village behind" }
    ],
    desc: "Hotel restaurant with rainforest views on the main road at the village exit, serving traditional rice dishes alongside French-influenced plates.",
    highlights: ["Zebu steak", "Rice and laoka", "Terrace seating"],
    meals: [
      "Breakfast: continental 16,000 Ar, American 20,000 Ar, Malagasy rice with laoka 10,000 Ar, omelettes 6,000–12,000 Ar",
      "Starters: 10,000–20,000 Ar (salads, vegetable soup, freshwater prawn gratin, chicken crêpe)",
      "Zebu steak: 20,000–30,000 Ar (pan-fried, breaded, pepper sauce, grilled, or the house skewers)",
      "Pork, chicken, pasta and noodles: 22,000–30,000 Ar (vegetarian mine sao 22,000 Ar)",
      "Fish, freshwater prawns and crayfish: 20,000–23,000 Ar",
      "Rice dishes and sandwiches: 18,000–22,000 Ar (Cantonese rice, romazava tanala)",
      "Crêpes and fruit desserts: 5,000–8,000 Ar",
      "Beer: 5,000–8,000 Ar; soft drinks 5,000–7,000 Ar",
      "Fresh juice: 4,000 Ar a glass, 20,000 Ar a carafe",
      "Rum arrangé 6,000 Ar, wine 15,000 Ar a glass"
    ],
    contact: { phone: "+261 34 12 780 84 / +261 34 20 622 88", email: "legrenatran@gmail.com", website: "", social: "https://www.facebook.com/p/Hotel-Grenat-Ranomafana-100063624831201/" }
  },
  {
    slug: "manja-restaurant",
    name: "Hotel Manja Restaurant",
    type: "malagasy",
    rating: "3.5 (Tripadvisor, 63 reviews)",
    price: "$",
    img: "images/manja-hotel-restaurant.jpg",
    verified: true,
    asOf: "2026-11",
    sourceNote: "Photos: Kyle, 4 Nov 2026, shared with the Manja Hotel listing. The dish slot is still waiting. Hours, meal and drink prices from the hotel's undated menus and notice (Kyle's photos, 4 Nov 2026; copies in photo-originals/2026-11-04 Hotel Manja/). The menu's vegetarian page also lists prawns and crayfish, so they are shown on their own line. The 8,000 Ar breakfast is from his notes of 11 Oct 2026.",
    gallery: [
      { src: "images/manja-hotel-restaurant.jpg", alt: "The wood-panelled dining room at Hotel Manja Restaurant, with a gecko wall hanging in front" },
      { src: "images/manja-hotel-exterior.jpg", alt: "The restaurant terrace and the Hotel Manja sign behind yellow trumpet flowers" },
      { src: "images/manja-hotel-bar.jpg", alt: "The wooden bar at Hotel Manja Restaurant" },
      { src: "images/manja-restaurant-dish.jpg", fallback: "images/placeholder-manja-restaurant.jpg", alt: "A dish at Hotel Manja Restaurant" }
    ],
    desc: "Busy, inexpensive hillside restaurant and a reliable budget option, with an exceptional voanjobory. Wi-Fi reaches the restaurant, which is more than can be said for the rooms.",
    highlights: ["Voanjobory (Bambara groundnut stew)", "Malagasy set plates", "Wi-Fi in the dining room"],
    meals: [
      "Open every day: 06:15–08:00, 12:00–15:00 and 18:00–21:00",
      "Breakfast: from 8,000 Ar",
      "Malagasy breakfast (rice dishes; order the evening before): 2,000–15,000 Ar",
      "Dishes of the day, with rice: 15,000–20,000 Ar (zebu, pork, chicken, pork with voanjobory, romazava)",
      "Starters, to order: 6,000–20,000 Ar",
      "Main courses, to order: 20,000–30,000 Ar, depending on the side (zebu skewers, grilled or fried chicken, zebu in sauce)",
      "Vegetarian dishes, to order: 10,000–18,000 Ar (beans, sautéed vegetables, omelettes, spaghetti with cheese)",
      "Prawns or crayfish in sauce, to order: 15,000–20,000 Ar",
      "Desserts, to order: 2,000–7,000 Ar (flambéed banana or pineapple, yoghurt, fruit salad)",
      "Beer: 5,000–10,000 Ar",
      "Soft drinks from 5,000 Ar, bottled water 4,000–6,000 Ar, fresh juice 4,000 Ar a glass",
      "Malagasy wine: 10,000 Ar a glass, 40,000–50,000 Ar a bottle",
      "Rum and punch: 5,000 Ar a glass",
      "Going on the park's night walk? Order dinner at the restaurant at 16:30"
    ],
    contact: { phone: "+261 33 09 010 22 / +261 34 13 176 22 / +261 32 07 540 03", email: "hotelmanja@gmail.com", website: "https://manjahotel.com/", social: "" }
  },
  {
    slug: "hotel-thermal-restaurant",
    name: "Restaurant de l’Hôtel des Thermes",
    type: "french",
    rating: "4.0 (Tripadvisor)",
    price: "$$–$$$",
    img: "images/hotel-thermal-garden.jpg",
    verified: true,
    desc: "The 60-seat restaurant terrace at Hotel Thermal, serving French and seafood-leaning dishes beside the thermal complex. The most comfortable lunch stop between the park and the pool.",
    highlights: ["French classics", "Seafood", "Outdoor terrace"],
    contact: { phone: "+261 34 75 512 26", email: "thermal@lerelais.mg", website: "https://thermal-ranomafana.mg/en/home/", social: "https://www.facebook.com/thermalranomafana/" }
  },
  {
    slug: "rianala-gite-restaurant",
    name: "Rianala Gite Restaurant",
    type: "malagasy",
    rating: "5.0 (Tripadvisor, 1 review)",
    price: "$",
    img: "images/placeholder-rianala-gite-restaurant.jpg",
    verified: true,
    photoNeeded: true,
    sourceNote: "Added during verification — the gîte's kitchen is separately recommended.",
    gallery: [
      { src: "images/rianala-gite-restaurant-exterior.jpg", fallback: "images/placeholder-rianala-gite-restaurant.jpg", alt: "Rianala Gite Restaurant frontage" },
      { src: "images/rianala-gite-restaurant-dining.jpg", fallback: "images/placeholder-rianala-gite-restaurant.jpg", alt: "Dining room at Rianala Gite Restaurant" },
      { src: "images/rianala-gite-restaurant-dish.jpg", fallback: "images/placeholder-rianala-gite-restaurant.jpg", alt: "A dish at Rianala Gite Restaurant" }
    ],
    desc: "Home cooking at the small gîte by the park entrance. Only one (1) review exists, but it called dinner here the best meal of a Madagascar trip. Worth booking ahead if you are staying elsewhere.",
    highlights: ["Home-cooked Malagasy dishes", "Right at the park entrance", "Call ahead"],
    contact: { phone: "", email: "", website: "", social: "", note: "By the entrance of Ranomafana National Park, Ambatolahy." }
  },
  {
    slug: "karibotel-restaurant",
    name: "Karibotel Restaurant",
    type: "malagasy",
    rating: "3.2 (Tripadvisor, 57 reviews)",
    price: "$$",
    img: "images/karibotel-restaurant.jpg",
    verified: true,
    asOf: "2026-11",
    sourceNote: "Photos: Kyle, 4 Nov 2026, shared with the Karibotel listing. The frontage and dish slots are still waiting. Half and full board prices and the WhatsApp number: Kyle, 4 Nov 2026, replacing the breakfast and lunch or dinner prices in his notes of 11 Oct 2026.",
    gallery: [
      { src: "images/karibotel-restaurant.jpg", alt: "The dining room at Karibotel Restaurant, with red tablecloths and windows all round" },
      { src: "images/karibotel-pool.jpg", alt: "The pool beside Karibotel Restaurant, with a traveller's palm and the village and green hills beyond" },
      { src: "images/karibotel-sign.jpg", alt: "The roadside sign for Karibotel, its restaurant, bungalows and bar lounge" },
      { src: "images/karibotel-restaurant-exterior.jpg", fallback: "images/placeholder-karibotel-restaurant.jpg", alt: "Karibotel Restaurant frontage" },
      { src: "images/karibotel-restaurant-dish.jpg", fallback: "images/placeholder-karibotel-restaurant.jpg", alt: "A dish at Karibotel Restaurant" }
    ],
    desc: "Restaurant at Karibotel, Tsararano, just before the village, on the hillside above the river.",
    highlights: ["Terrace above the river", "Half board 50,000 Ar"],
    meals: ["Half board: 50,000 Ar", "Full board: 100,000 Ar"],
    contact: { phone: "+261 33 15 629 50", whatsapp: "+261 34 24 567 19", email: "resa.karibotelranomafana@gmail.com", website: "", social: "https://www.facebook.com/karibotelranomafana/" }
  },
  {
    slug: "centrest-restaurant",
    name: "Centrest Hôtel Restaurant",
    type: "french",
    rating: "3.5 (Tripadvisor, 212 reviews)",
    price: "$$",
    img: "images/centrest-sejour-restaurant-bar.jpg",
    verified: true,
    desc: "A 70-seat hotel restaurant and lounge bar at the village entrance serving both Malagasy and French cuisine, open to non-residents.",
    highlights: ["Malagasy and French menu", "70 seats", "Lounge bar", "Village entrance"],
    meals: ["Breakfast: 40,000 Ar continental, 45,000 Ar American", "Lunch or dinner: from 35,000 Ar"],
    contact: { phone: "+261 38 60 594 02", whatsapp: "+33 7 88 68 49 25", email: "contact@centrest-sejour.com", website: "", social: "https://www.facebook.com/profile.php?id=61579310794179", note: "" }
  },
  {
    slug: "cristo-bar-restaurant",
    name: "Cristo Hotel Bar & Restaurant",
    type: "malagasy",
    rating: "3.9 (Tripadvisor, 49 reviews)",
    price: "$$",
    img: "images/cristo-hotel-dining-room.jpg",
    verified: true,
    asOf: "2026-11",
    sourceNote: "Meal prices from Kyle, 3 Nov 2026 (the same as on the Cristo Hotel listing). Card photo: the dining room, from Kyle's photos of 3 Nov 2026.",
    meals: ["Set menu: 45,000 Ar", "À la carte: starter 15,000 Ar, main course 30,000 Ar, dessert 15,000 Ar"],
    desc: "Riverside bar and dining room 5 km from the village, often combined with the hotel's kayaking and excursion offers.",
    highlights: ["River setting", "Bar", "Excursions on request"],
    contact: { phone: "+261 38 95 657 07", email: "cristomadagascar@gmail.com", website: "", social: "https://www.facebook.com/p/Cristo-HOTEL-Ranomafana-100092747982904/" }
  },
  {
    slug: "setam-lodge-dining",
    name: "Setam Lodge Dining Hall",
    type: "french",
    rating: "3.6 (Tripadvisor, 294 reviews)",
    price: "$$$",
    img: "images/setam-lodge-bar-counter.jpg",
    verified: true,
    asOf: "2026-12",
    sourceNote: "The 70,000 Ar set menu from Kyle, 4 Nov 2026 (the same as on the Setam Lodge listing). Breakfast prices from his notes of 11 Oct 2026. The bar and terrace view are from Kyle's photos of 4 Nov 2026. On 16 Dec 2026 the lodge sent changes (WhatsApp, via Kyle): +261 34 59 310 71 for phone and WhatsApp, replacing +261 34 07 324 33; breakfast 40,000 / 45,000 Ar (was 25,000 / 30,000; its message reads '45.0000', taken as 45,000); and a bar photo with nobody in it, now a crop of Kyle's.",
    desc: "A 70-seat bar and restaurant above the canopy — the largest and most formal dining room in the area. Reserve ahead if you are not staying at the lodge.",
    highlights: ["Set menus", "Canopy views", "70 seats — groups welcome"],
    meals: ["Breakfast: 40,000 Ar continental, 45,000 Ar American", "Lunch or dinner: 70,000 Ar set price"],
    gallery: [
      { src: "images/setam-lodge-bar-counter.jpg", alt: "The wooden bar at Setam Lodge" },
      { src: "images/setam-lodge-valley-view.jpg", alt: "Forested hills seen from the terrace at Setam Lodge" }
    ],
    contact: { phone: "+261 34 59 310 71", email: "setamlodgeresa@gmail.com", website: "https://setam-madagascar.com/en/lodge", social: "https://www.facebook.com/setam.lodge/" }
  },
  {
    slug: "ihary-restaurant",
    name: "Ihary Hotel Restaurant",
    type: "malagasy",
    rating: "3.0 (Tripadvisor, 47 reviews)",
    price: "$$",
    img: "images/ihary-hotel-restaurant.jpg",
    verified: true,
    sourceNote: "Meal prices: the hotel's 2026 rate sheet (breakfast, set menu) and Kyle, 18 Nov 2026 (starter, main course, dessert; the menu changes daily), the same as on the Ihary Hotel listing; they replace the 10,000–30,000 Ar in his notes of 11 Oct 2026, so the price tier rose from $ to $$ and 'prices low' came out of the description. Photos: Kyle, 18 Nov 2026, shared with the Ihary Hotel listing. The frontage and dish slots are still waiting.",
    gallery: [
      { src: "images/ihary-hotel-restaurant.jpg", alt: "The dining room at Ihary Hotel Restaurant, with red and blue tablecloths under a high timber ceiling" },
      { src: "images/ihary-hotel-bar.jpg", alt: "The bar at Ihary Hotel Restaurant, with six brightly painted stools and carved wooden panels above the counter" },
      { src: "images/ihary-hotel-sign.jpg", alt: "The roadside sign for Ihary Hotel, its bungalows, restaurant and bar" },
      { src: "images/ihary-restaurant-exterior.jpg", fallback: "images/placeholder-ihary-restaurant.jpg", alt: "Ihary Hotel Restaurant frontage" },
      { src: "images/ihary-restaurant-dish.jpg", fallback: "images/placeholder-ihary-restaurant.jpg", alt: "A dish at Ihary Hotel Restaurant" }
    ],
    desc: "Riverside restaurant on the bank of the Namorona serving Malagasy cuisine. Quality is acceptable; service can be slow, so it is not the place to eat before an early park start.",
    highlights: ["River views", "Packed lunches for the park", "Allow extra time"],
    meals: ["Breakfast: 18,000 Ar continental, 20,000 Ar American", "Set menu: 60,000 Ar", "À la carte (the menu changes daily): starter 20,000 Ar, main course 30,000 Ar, dessert 15,000 Ar"],
    contact: { phone: "+261 34 13 434 57 / +261 33 12 857 98 / +261 32 02 526 98 / +261 20 76 296 96", email: "iharyhotel@gmail.com", website: "", social: "https://www.facebook.com/iharyhotel/" }
  },
  {
    slug: "coin-dor-restaurant",
    name: "Coin d’or",
    type: "snack",
    rating: "—",
    price: "$",
    img: "images/coin-dor-restaurant.jpg",
    verified: true,
    asOf: "2026-12",
    sourceNote: "Photos: Kyle, 3 Dec 2026, shared with the Coin d’or stay listing. The dish slot is still waiting. The second and third phone numbers are from the hotel's own balcony sign. From Kyle, 3 Dec 2026: Malagasy dishes to order, 3,000–12,000 Ar; open at all hours; a bar and small grocery; +261 34 73 858 38 and rakotomalalajosue@gmail.com as contacts (the email replaces satsecretaire1@gmail.com). The old +261 34 31 318 09 was removed at Kyle's request, 3 Dec 2026.",
    gallery: [
      { src: "images/coin-dor-restaurant.jpg", alt: "The dining room, with white tablecloths, a loudspeaker on a shelf and a poster of dancers, Coin d’or" },
      { src: "images/coin-dor-exterior.jpg", alt: "The three-storey Coin d’or on the main street, with washing on its balconies and a snack stall under a red awning in front" },
      { src: "images/coin-dor-restaurant-dish.jpg", fallback: "images/placeholder-coin-dor-restaurant.jpg", alt: "A dish at Coin d’or" }
    ],
    desc: "Hotel-restaurant on the main street in the centre, serving Malagasy dishes cooked to order, with a bar, a small grocery and karaoke. Open at all hours.",
    highlights: ["Dishes to order", "Bar and karaoke", "Open at all hours"],
    meals: ["Malagasy dishes to order, 3,000–12,000 Ar"],
    contact: { phone: "+261 34 73 858 38 / +261 33 37 469 40", email: "rakotomalalajosue@gmail.com", website: "", social: "" }
  },
  {
    slug: "centre-valbio-dining",
    name: "Centre ValBio Dining",
    type: "malagasy",
    rating: "4.4 (Tripadvisor, 13 reviews)",
    price: "$$",
    img: "images/cvb-front-entrance-shot.jpg",
    verified: true,
    desc: "Three (3)-course meals at the research station. Not a walk-in restaurant — meals must be arranged with the campus at least a day in advance.",
    highlights: ["Three (3)-course set meals", "Arrange one (1) day ahead", "Researcher and visitor dining"],
    contact: { phone: "+261 34 13 581 71", email: "ask@valb.io", website: "https://www.stonybrook.edu/commcms/centre-valbio/", social: "https://www.facebook.com/CentreValBio" }
  },
  {
    slug: "hotely-zafimahery",
    name: "Hotely Zafimahery",
    type: "malagasy",
    rating: "—",
    price: "$",
    img: "images/hotely-zafimahery-exterior.jpg",
    verified: false,
    asOf: "2026-11",
    photoNeeded: false,
    sourceNote: "Added from Kyle's five photos of 4 Nov 2026; the name, 'Sakafo Malagasy' and the dishes are read from its signs and chalkboard ('Laoka anio': today's dishes, so they change). Two chalkboard lines are left out: 'Pirina' (meaning not certain) and a last line half rubbed out. Meal prices (6,000–10,000 Ar) from Kyle, 4 Nov 2026. No hours or contacts came with the photos, and nothing was found online. The roof sign shows a bed and the pillars say 'Hotel', so it may have rooms too: to confirm. Map pin is Kyle's own Google Maps pin (4 Nov 2026), beside the RN25 east of the village: a Google search for the name lands on Mirary Hotel.",
    mapPin: "-21.263404,47.461670",   // Kyle's Google Maps pin (4 Nov 2026); the name search finds Mirary Hotel
    gallery: [
      { src: "images/hotely-zafimahery-exterior.jpg", alt: "The green-and-white front of Hotely Zafimahery, with its sign for Malagasy food and a chalkboard menu outside" },
      { src: "images/hotely-zafimahery-terrace.jpg", alt: "Wooden chairs and blue-covered tables on the covered terrace at Hotely Zafimahery" },
      { src: "images/hotely-zafimahery-dining.jpg", alt: "The dining room at Hotely Zafimahery, with wooden chairs and patterned tablecloths" },
      { src: "images/hotely-zafimahery-dish.jpg", alt: "A plate of rice and a bowl of chicken in broth at Hotely Zafimahery" },
      { src: "images/hotely-zafimahery-menu-board.jpg", alt: "The chalkboard at Hotely Zafimahery, headed “Misy sakafo” (food available), listing the day's dishes" }
    ],
    desc: "Malagasy restaurant in a two (2)-storey green-and-white building, with tables on the covered terrace and in the dining room. A chalkboard out front lists the day's dishes: when photographed, chicken or beef in sauce and pork several ways, including trotters and ears.",
    highlights: ["Malagasy food", "Day's dishes on a chalkboard", "Covered terrace"],
    meals: ["Meals: 6,000–10,000 Ar"],
    contact: { phone: "", email: "", website: "", social: "", note: "Beside the RN25, just east of the village." }
  },
  {
    slug: "ellies-snack",   // the slug keeps the old spelling: its link was already online
    name: "Elie Snack",
    type: "snack",
    rating: "—",
    price: "$",
    img: "images/ellies-snack-exterior.jpg",
    imgPosition: "center 40%",
    verified: true,
    asOf: "2026-12",
    photoNeeded: false,
    sourceNote: "Dishes, prices and phone from its own new two-page menu (undated), photographed by Kyle, 16 Dec 2026, which replaced the menu he photographed on 8 Dec 2026 (old pages in photo-originals/2026-12-08 Elie Snack/). The new menu no longer mentions a take-away pizza box. The name is from the menu; it was 'Ellie's Snack' in the original site draft, whose samosas, coconut cakes and juices are not on the menu and were taken out. Kyle's frontage photo the same day shows the 'Elie Snack' sign upstairs, reached by an outside staircase, above a small grocery. Its frontage and coffee-and-tart photos (Kyle, 10 Dec 2026, WebP originals in the same folder) fill the exterior and dish slots; the frontage is the card photo. Hours and exact location not known.",
    gallery: [
      { src: "images/ellies-snack-exterior.jpg", alt: "The “Elie Snack” sign, with pictures of mine-sao, a burger, spaghetti and steak, above a small grocery, with a white staircase up to the restaurant" },
      { src: "images/ellies-snack-dish.jpg", alt: "A cup of coffee and a slice of yellow tart on a white table at Elie Snack, with the drinks counter behind" },
      { src: "images/ellies-snack-menu.jpg", alt: "Elie Snack's menu, page one: soups, tacos, spaghetti, pizza, mine-sao, sandwiches and hot drinks, with prices" },
      { src: "images/ellies-snack-menu-2.jpg", alt: "Elie Snack's menu, page two: Cantonese rice, steak and chicken plates, side dishes and breakfasts, with prices" },
      { src: "images/ellies-snack-dining.jpg", fallback: "images/placeholder-ellies-snack.jpg", alt: "Dining room at Elie Snack" }
    ],
    desc: "Snack restaurant up an outside staircase, above a small grocery. The menu runs from Chinese-style soups, mine-sao (fried noodles) and Cantonese rice to tacos, sandwiches, spaghetti, pizza, and steak or chicken with chips, plus breakfasts and hot drinks.",
    highlights: ["Mine-sao and soups", "Breakfast from 6,000 Ar", "Pizza from 20,000 Ar"],
    meals: [
      "Soups 3,000–10,000 Ar · mine-sao 6,000–12,000 Ar · Cantonese rice 8,000–12,000 Ar",
      "Tacos 10,000–12,000 Ar · sandwiches 8,000–12,000 Ar · spaghetti 7,000–10,000 Ar",
      "Pizza 20,000 Ar, seafood 22,000 Ar",
      "Steak or chicken with chips 12,000–13,000 Ar, in sauce with spaghetti 13,000 Ar · chicken tenders 15,000 Ar",
      "Skewers 500 Ar each · chips 2,000 Ar, with cheese 5,000 Ar · raw vegetable salad 5,000 Ar",
      "Breakfast: simple 6,000 Ar, full 10,000 Ar · bread, egg and a hot drink 7,000 Ar · vary amin’anana (rice with greens) 3,000 Ar",
      "Coffee or tea 1,000–2,000 Ar · hot chocolate 3,000 Ar"
    ],
    contact: { phone: "+261 34 68 511 66", email: "", website: "", social: "" }
  }
];

/* --------------------------------------------------- 3. THINGS TO DO & SEE */
const doData = [
  {
    slug: "ranomafana-national-park",
    name: "Ranomafana National Park",
    category: "National park",
    price: "55,000 Ar adult/day · 25,000 Ar ages 5–12 · under 5 free · Malagasy citizens 2,000 Ar (children 500 Ar) · 5,000 Ar community fee · guide 90,000–150,000 Ar per group, by circuit",
    rating: "4.9 (Google Maps & Tripadvisor)",
    duration: "2 hours to 2 days, depending on circuit",
    status: "open",
    img: "images/ranomafana-national-park-golden-bamboo-lemur.jpg",
    imgPosition: "center 34%",   // a tall photo: keep the lemur in a wide card's frame
    verified: true,
    /* The same fees broken out, for the home page, the park page and the
       Hiring a guide page. Change them here, alongside `price` above, and
       record the new source in sourceNote. feesAsOf is year-month. */
    entryFee: "55,000 Ar",
    childFee: "25,000 Ar",
    malagasyFee: "2,000 Ar",        // Malagasy citizens, adult (MNP fee board)
    malagasyChildFee: "500 Ar",     // Malagasy citizens, child
    communityFee: "5,000 Ar",
    guideFees: [
      { walk: "Talatakely (Aureus)", hours: "2–4", price: "90,000 Ar" },
      { walk: "Sahamalaotra", hours: "2", price: "90,000 Ar" },
      { walk: "Vatoharanana", hours: "3–4", price: "120,000 Ar" },
      { walk: "Valohoaka trek", hours: "5–7", price: "150,000 Ar" }
    ],
    specialistFee: "220,000 Ar",
    hours: "07:00–17:00",
    feesAsOf: "2026-10",
    sourceNote: "Malagasy citizens' entry (adult 2,000 Ar, child 500 Ar) shown on the park page from 27 Oct 2026, at Kyle's request: MNP's own fee board for the 'Parcs Phares', Ranomafana among them (adult foreigner 55,000 / child foreigner 25,000 / adult Malagasy 2,000 / child Malagasy 500 Ar, per day), the 'Fees and charges' document linked from the official park page (parcs-madagascar.com/en/parc/ranomafana-2/, a photo dated 6 Sep 2024), checked 27 Oct 2026; it agrees with Kyle's notes. The same page says the 5,000 Ar communal tax is paid by foreign visitors. Entry (adult 55,000 Ar; ages 5–12 25,000 Ar; under 5 free; Malagasy citizens 2,000 / 500 Ar), guide fees by circuit, the 220,000 Ar specialist rate, group sizes, opening hours, circuit notes, the lemur list and how to get to the gate all come from Kyle's notes ('Website information.docx', received 11 Oct 2026). They agree with gate reports from August 2025 (The Travelling Sloth: 55,000 Ar entry, guide ~90,000 / 120,000 / 150,000 Ar) and January 2024 (The Blog of Dimi). The 5,000 Ar community fee is not in his notes but is stated on the official MNP park page (checked 11 Oct 2026) and in both gate reports, so it stays. The 45,000 Ar entry figure used here in early 2026 came from two fee-guide websites, one citing the other — do not reuse it. Area (43,550 ha), species counts (14 lemurs, 125 birds) and the community fee from the official MNP park page, parcs-madagascar.com/en/parc/ranomafana-2/, checked 11 Oct 2026; Kyle's notes give 43,650 ha, 13 lemurs and 118 birds. Circuit levels for Sahamalaotra, Vatoharanana and Valohoaka are judged from their lengths, not taken from a source. Confirmed by the notice board at the park office, photographed by Kyle (received 19 Oct 2026; copy in photo-originals/2026-10-19 Park office/): entry per day 55,000 Ar foreign adults, 25,000 Ar foreign children, 2,000 / 500 Ar Malagasy; day-and-night tickets 105,000 / 75,000 Ar (Malagasy 7,000 / 5,500 Ar); camping 5,000 Ar per pitch per night; circuit map 5,000 Ar; guide fees per group of 1–4 Aureus 90,000, Vatoharanana 120,000, Valohoaka 150,000, Sahamalaotra 90,000 Ar, trekking, ornithology and herpetology 220,000 Ar, botany 200,000 Ar. The same board posts the guides' association's new guide fees from January 2027 (agreed 9 June 2026): Aureus 120,000 Ar (2 hours), Vatoharanana 150,000 Ar (3–4 hours), Valohoaka 180,000 Ar (5–7 hours), Sahamalaotra 120,000 Ar (2 hours), specialist herpetology, ornithology, botany or trek 250,000 Ar. Switch guideFees and specialistFee to these in January 2027. Also pinned there: a Ministry of Tourism letter dated 3 Oct 2026 and MNP 'Parc Phare' / 'Annexes nouveaux tarifs' sheets that seem to set new entry fees for flagship parks, Ranomafana possibly among them; they are too small in the photo to read reliably, so nothing on the site is taken from them.",
    desc: "UNESCO World Heritage montane rainforest holding fourteen (14) lemur species, including the critically endangered golden bamboo lemur. A certified guide is mandatory for international visitors — arrange one through your hotel, or choose from the guides working that day when you arrive.",
    /* Longer introduction for the National Park page (the card uses desc). */
    intro: [
      "Ranomafana became Madagascar’s fourth national park in 1991 and a UNESCO World Heritage Site in 2007. It protects 43,550 hectares of mountainous rainforest and is one of the island’s most important conservation sites, full of plants and animals found nowhere else. It is the fourth most visited national park in Madagascar by international tourists.",
      "Every visitor buys an entry ticket and pays for a local guide to show them the forest. What you spend depends on the circuit, the guide and what you hope to see. Arrange a guide through your hotel, or turn up at the park and choose from the guides working that day."
    ],
    tips: [
      "Open 07:00–17:00. Mid-morning is usually best, when the lemurs are awake and settling in to feed",
      "Cash in Ariary only at the gate — no cards, no euros or dollars",
      "Bring small notes; the office often has no change for large bills",
      "The 5,000 Ar community fee is paid at a separate booth from the park ticket",
      "One guide for a group of one to four; groups of five or more take at least two",
      "Tell your guide about your fitness and any worries — they will adapt the route to suit you",
      "Travelling solo? Ask the office to pair you with others to share the guide fee",
      "Guide fees rise in January 2027: 120,000 Ar for Talatakely or Sahamalaotra, 150,000 Ar for Vatoharanana, 180,000 Ar for Valohoaka and 250,000 Ar for a specialist guide",
      "Getting there: take a taxi-brousse heading for Fianarantsoa from the station in the centre of town and ask for the park entrance — 20–25 minutes, 1,000–2,000 Ar. By car it is 7 km up the road",
      "Weather permitting, walk back: it is a beautiful hour downhill to town, and lemurs are sometimes seen near the road",
      "Malagasy citizens pay 2,000 Ar (adults) and 500 Ar (ages 5–12)",
      "Bring a rain shell in every season"
    ],
    wildlife: [
      {
        group: "Lemurs",
        note: "Fourteen (14) species live here, among them:",
        photo: { src: "images/ranomafana-national-park-ruffed-lemur.jpg", alt: "A black-and-white ruffed lemur looking down from a branch, Ranomafana National Park" },
        species: ["Golden bamboo lemur", "Greater bamboo lemur", "Ranomafana grey bamboo lemur", "Milne-Edwards’ sifaka", "Southern black-and-white ruffed lemur", "Red-bellied lemur", "Red-fronted brown lemur", "Aye-aye", "Brown mouse lemur", "Crossley’s dwarf lemur", "Small-toothed sportive lemur", "Sibree’s dwarf lemur", "Peyrieras’ woolly lemur"]
      },
      {
        group: "Birds",
        note: "125 species, many found only in Madagascar. Look for:",
        photo: { src: "images/ranomafana-national-park-paradise-flycatcher.jpg", alt: "A Madagascar paradise flycatcher sitting on its mossy nest, Ranomafana National Park" },
        species: ["Forest ibis", "Ground-rollers", "Blue vanga"]
      },
      {
        group: "Reptiles",
        note: "Well camouflaged, so let your guide point them out:",
        photo: { src: "images/ranomafana-national-park-chameleon-branch.jpg", alt: "A chameleon with blue legs and an orange-banded tail on a branch, Ranomafana National Park" },
        species: ["Satanic leaf-tailed gecko", "Mossy leaf-tailed gecko", "Madagascar boa", "Chameleons"]
      },
      {
        group: "Other mammals",
        note: "Look down as well as up:",
        photo: { src: "images/ranomafana-national-park-mongoose.jpg", alt: "A ring-tailed mongoose crossing a stone path in Ranomafana National Park" },
        species: ["Ring-tailed mongoose"]
      },
      {
        group: "Frogs & small creatures",
        note: "Look closely at bark, moss and leaves:",
        photo: { src: "images/ranomafana-national-park-pale-frog.jpg", alt: "A pale frog with orange feet on a red earth path, Ranomafana National Park" },
        species: ["Frogs", "Millipedes", "Weevils", "Land snails"]
      }
    ],
    circuits: [
      {
        name: "Talatakely (Aureus)",
        duration: "2–4 hours",
        level: "Easy to moderate",
        desc: "The park’s main circuit, on a mix of clear paths and rougher cuts through secondary forest, with some steep climbs and descents. It passes through bamboo forest home to golden and greater bamboo lemur groups and climbs to a lookout where red-bellied and red-fronted lemurs like to hang out. Side paths lead to the Sakaroa waterfall, good for a dip on a hot day. Reachable on foot from the gate."
      },
      {
        name: "Sahamalaotra",
        duration: "About 2 hours",
        level: "Easy",
        desc: "A short circuit with its own entrance at Sahamalaotra, by the road, priced the same as Talatakely. A car park and toilets sit at the start, with signs listing the birds, lemurs and plants to look for, and the path climbs on stone steps under tree ferns. A good short walk for birders."
      },
      {
        name: "Vatoharanana",
        duration: "3–4 hours",
        level: "Moderate",
        desc: "Into primary rainforest beyond Talatakely, with a camping area en route. Fewer visitors, more intact forest, and the best chance at Milne-Edwards’ sifaka. Wear proper footwear and carry water."
      },
      {
        name: "Valohoaka",
        duration: "5–7 hours",
        level: "Demanding",
        desc: "The longest trek on the guide price list. Plan on most of a day: carry lunch and two (2) litres of water, and wear serious footwear."
      },
      {
        name: "Vohiparara",
        duration: "Full day, or 2 days to the sacred lake",
        level: "Moderate",
        desc: "Higher-altitude forest at the park\u2019s western edge \u2014 the birders\u2019 circuit, and the route towards the sacred lake on the two (2)-day version. Cooler and wetter than Talatakely; ask specifically for a birding guide."
      }
    ],
    /* Photos from Kyle, 11 Oct 2026 (originals in photo-originals/), and more
       from him on 13, 19 and 20 Oct 2026 (used as received: already 1600px and under
       500 KB). The park page shows the cover photo and the first seven here;
       "See all photos" opens the rest. The greater bamboo lemur is named from its
       white ear tufts and the bamboo it is stripping; the waterfalls of 19 Oct were
       sent as park photos but are not named. */
    gallery: [
      { src: "images/ranomafana-national-park-bamboo-lemur-feeding.jpg", alt: "A golden bamboo lemur feeding on bamboo leaves, Ranomafana National Park" },
      { src: "images/ranomafana-national-park-greater-bamboo-lemur.jpg", alt: "A greater bamboo lemur, with its white ear tufts, clinging to a bamboo stem, Ranomafana National Park" },
      { src: "images/ranomafana-national-park-cascade.jpg", alt: "A small cascade tumbling over mossy boulders in the rainforest, Ranomafana National Park" },
      { src: "images/ranomafana-national-park-waterfall.jpg", alt: "A waterfall pouring into a forest pool, Ranomafana National Park" },
      { src: "images/ranomafana-national-park-leaf-chameleon.jpg", alt: "A tiny leaf chameleon (Brookesia) on a mossy twig, Ranomafana National Park" },
      { src: "images/ranomafana-national-park-comet-moth.jpg", alt: "A comet moth resting on a leaf, Ranomafana National Park" },
      { src: "images/ranomafana-national-park-namorona-gorge.jpg", alt: "The Namorona River winding through its forested gorge" },
      { src: "images/ranomafana-national-park-wildlife.jpg", alt: "A lemur clinging to a tree trunk among the bamboo, Ranomafana National Park" },
      { src: "images/ranomafana-national-park-campsite.jpg", alt: "The forest campsite inside Ranomafana National Park, with a wooden rack and a fire pit" },
      { src: "images/ranomafana-national-park-canopy.jpg", alt: "Looking up a giant rainforest tree into the canopy, Ranomafana National Park" },
      { src: "images/ranomafana-national-park-lemur-trunk.jpg", alt: "A brown lemur clinging to a trunk in the forest, Ranomafana National Park" },
      { src: "images/ranomafana-national-park-trail.jpg", alt: "Walkers on a forest trail in Ranomafana National Park" },
      { src: "images/ranomafana-national-park-greater-bamboo-lemur-feeding.jpg", alt: "A greater bamboo lemur chewing a strip of bamboo, Ranomafana National Park" },
      { src: "images/ranomafana-national-park-chameleon.jpg", alt: "A green chameleon on a branch, Ranomafana National Park" },
      { src: "images/ranomafana-national-park-lemur-canopy.jpg", alt: "A lemur on a mossy branch high in the canopy, Ranomafana National Park" },
      { src: "images/ranomafana-national-park-lemur-bamboo.jpg", alt: "A lemur in the bamboo, Ranomafana National Park" },
      { src: "images/ranomafana-national-park-lemur-walking.jpg", alt: "A lemur walking along a branch high in the trees, Ranomafana National Park" },
      { src: "images/ranomafana-national-park-lemur-tail.jpg", alt: "A lemur on a hanging vine, its long bushy tail curled below, Ranomafana National Park" },
      { src: "images/ranomafana-national-park-lemur-mossy-trunk.jpg", alt: "A lemur looking out from a mossy trunk in the canopy, Ranomafana National Park" },
      { src: "images/ranomafana-national-park-mongoose.jpg", alt: "A ring-tailed mongoose crossing a stone path in Ranomafana National Park" },
      { src: "images/ranomafana-national-park-leaf-tailed-gecko.jpg", alt: "A leaf-tailed gecko disguised as a dead leaf, Ranomafana National Park" },
      { src: "images/ranomafana-national-park-bird.jpg", alt: "A bird perched in the understory, Ranomafana National Park" },
      { src: "images/ranomafana-national-park-chameleon-in-hand.jpg", alt: "A young chameleon held up for a closer look, Ranomafana National Park" },
      { src: "images/ranomafana-national-park-ruffed-lemur.jpg", alt: "A black-and-white ruffed lemur looking down from a branch, Ranomafana National Park" },
      { src: "images/ranomafana-national-park-paradise-flycatcher.jpg", alt: "A Madagascar paradise flycatcher sitting on its mossy nest, Ranomafana National Park" },
      { src: "images/ranomafana-national-park-chameleon-branch.jpg", alt: "A chameleon with blue legs and an orange-banded tail on a branch, Ranomafana National Park" },
      { src: "images/ranomafana-national-park-ground-roller.jpg", alt: "A scaly ground-roller, one of the shy birds of the forest floor, in close-up, Ranomafana National Park" },
      { src: "images/ranomafana-national-park-nestlings.jpg", alt: "Hungry nestlings calling from their nest hole, Ranomafana National Park" },
      { src: "images/ranomafana-national-park-caterpillar.jpg", alt: "A hairy black-and-orange caterpillar under a leaf, Ranomafana National Park" },
      { src: "images/ranomafana-national-park-bamboo.jpg", alt: "Bamboo forest, home of the park's bamboo lemurs" },
      { src: "images/ranomafana-national-park-bamboo-path.jpg", alt: "A stone-paved path through the bamboo forest, Ranomafana National Park" },
      { src: "images/ranomafana-national-park-bamboo-walkers.jpg", alt: "Walkers following a trail under arching bamboo, Ranomafana National Park" },
      { src: "images/ranomafana-national-park-mossy-trunks.jpg", alt: "Moss-covered tree trunks in the rainforest, Ranomafana National Park" },
      { src: "images/ranomafana-national-park-stream.jpg", alt: "A stream running over mossy rocks under the forest canopy, Ranomafana National Park" },
      { src: "images/ranomafana-national-park-stream-ferns.jpg", alt: "A stream tumbling over rocks between ferns and mossy trees, Ranomafana National Park" },
      { src: "images/ranomafana-national-park-cascade-boulders.jpg", alt: "A stream cascading over lichen-covered boulders in the sun, Ranomafana National Park" },
      { src: "images/ranomafana-national-park-cascade-steps.jpg", alt: "A rocky stream stepping down through the forest, Ranomafana National Park" },
      { src: "images/ranomafana-national-park-waterfall-pool.jpg", alt: "A tall waterfall falling into a pool behind a mossy tree, Ranomafana National Park" },
      { src: "images/ranomafana-national-park-namorona.jpg", alt: "The Namorona River rushing through the rainforest" },
      { src: "images/ranomafana-national-park-footbridge.jpg", alt: "Walkers crossing a wooden footbridge over a forest stream, Ranomafana National Park" },
      { src: "images/ranomafana-national-park-entrance.jpg", alt: "Walkers crossing the yellow footbridge over the Namorona into the forest, Ranomafana National Park" },
      { src: "images/ranomafana-national-park-visitors-sign.jpg", alt: "A group of visitors at the Parc National Ranomafana sign" },
      { src: "images/ranomafana-national-park-interpretation-sign.jpg", alt: "The sign at the park's interpretation centre, topped by a wooden lemur: “Veloma — Good bye — Au revoir”" },
      { src: "images/ranomafana-national-park-interpretation-centre.jpg", alt: "Inside the park's interpretation centre: a display of a Tanala village" },
      { src: "images/ranomafana-national-park-interpretation-welcome-sign.jpg", alt: "The painted sign to the park's interpretation centre: “Visite gratuite” (free to visit) and a welcome in Malagasy, English and French" },
      { src: "images/ranomafana-national-park-interpretation-desk.jpg", alt: "Three people at the desk in the park's interpretation centre, beside the Tanala village display" },
      { src: "images/ranomafana-national-park-tanala-village-display.jpg", alt: "The Tanala village display in the park's interpretation centre: small thatched huts, a woven vest, an eel trap and a pot for collecting honey" },
      { src: "images/ranomafana-national-park-wildlife-artwork.jpg", alt: "A large artwork by Jessie Jordan in the park's interpretation centre: lemurs, birds, butterflies and other forest animals around a stream" },
      { src: "images/ranomafana-national-park-circuit-map.jpg", alt: "The board mapping the park's walking circuits" },
      { src: "images/ranomafana-national-park-lemur-branch.jpg", alt: "A lemur on a branch high in the forest canopy, Ranomafana National Park" },
      { src: "images/ranomafana-national-park-pale-frog.jpg", alt: "A pale frog with orange feet on a red earth path, Ranomafana National Park" },
      { src: "images/ranomafana-national-park-weevil.jpg", alt: "A yellow-and-black weevil on a twisted vine in the forest, Ranomafana National Park" },
      { src: "images/ranomafana-national-park-millipede-orange.jpg", alt: "A black millipede with orange spots curled on a mossy tree trunk, Ranomafana National Park" },
      { src: "images/ranomafana-national-park-millipede-black.jpg", alt: "A black millipede coiled on a tree trunk in the forest, Ranomafana National Park" },
      { src: "images/ranomafana-national-park-land-snail.jpg", alt: "A large land snail on a tree trunk among long, spiky leaves, Ranomafana National Park" },
      { src: "images/ranomafana-national-park-bird-nest.jpg", alt: "A small olive bird with a yellow throat sitting on its mossy nest, half-hidden by leaves, Ranomafana National Park" },
      { src: "images/ranomafana-national-park-gecko-hanging.jpg", alt: "A leaf-tailed gecko hanging head-down from a leaf, itself looking like a dead leaf, Ranomafana National Park" }
    ],
    contact: { phone: "", email: "", website: "https://parcs-madagascar.com/en/parc/ranomafana-2/", social: "" }
  },
  {
    slug: "voi-ambohimagneva",
    name: "Ambohimagneva Community Reserve",
    category: "Community conservation",
    price: "Entry 35,000 Ar per person (Malagasy visitors 2,000 Ar), plus a guide from 35,000 Ar per group of 1–4",
    rating: "—",
    duration: "Half day",
    status: "open",
    img: "images/voi-ambohimagneva-waterfall-ambony.jpg",
    verified: true,
    photoNeeded: false,
    sourceNote: "Open and accepting visitors (Kyle, 31 Dec 2026: all things on the site are open now and accepting guests). Replaces the earlier 'Reserve Ambohimaneva' entry. Photos added 2026-09-12 from a site visit, and four more waterfall photos on 2026-10-11 (Kyle confirmed they were taken here). Two tree-frog photos and a waterfall from Kyle on 2026-10-20; the frogs are not named. That visitor fees go directly to the village and its people is from Kyle, 20 Oct 2026. Spelling corrected to 'Ambohimagneva' 2026-09-12 per Kyle. Renamed from 'VOI Ambohimagneva Community Reserve' to 'Ambohimagneva Community Reserve' on 10 Dec 2026 per Kyle, who gave the VOI's name as VOI An-tsaha Magneva Miray. Map pin from 'Ambohimaneva Reserve' on Google Maps (checked 23 Oct 2026): a park listing with its own photo and phone number, where the forest starts on the north edge of town, so probably the way in; 'roughly 3 km from town' may describe the walk to the circuits. A Google search for the listing's name pinned the national park offices. The phone (034 31 153 32) is that Google listing's; Kyle confirmed it is correct on 23 Oct 2026. Kyle also settled the size that day as 75 hectares; the VOI Ambohimagneva review pack in his source folder says 120. Entry and guide fees from the reserve's own fee sign, as copied into Kyle's brochure review pack (VOI_Ambohimagneva_Review_Pack.docx, source folder), added 27 Oct 2026; no website for the reserve was found. Kyle confirmed the same day that these fees are current. Two cells on the sign are blank (night entry for researchers, filming at night). Five wildlife photos from Kyle on 2026-11-01 (a boa, a moth, a longhorn beetle, a mantis, a freshwater crab); none is named to species, as the photos don't make them certain.",
    mapPin: "-21.2563,47.4570",   // Google Maps "Ambohimaneva Reserve", the forest edge north of town
    entryFees: [   // per person, from the reserve's fee sign; for: intl / mg / all drives the price switch
      { for: "intl", who: "Foreign visitor, day or night", price: "35,000 Ar" },
      { for: "mg", who: "Malagasy visitor, day or night", price: "2,000 Ar" },
      { for: "mg", who: "Malagasy student, day / night", price: "1,500 / 5,000 Ar" },
      { for: "intl", who: "Foreign researcher", price: "25,000 Ar" },
      { for: "mg", who: "Malagasy researcher", price: "12,000 Ar" },
      { for: "all", who: "Filming, per day", price: "100,000 Ar" }
    ],
    guideFees: [   // per group of 1–4, by circuit
      { for: "all", walk: "Picnic circuit · 2 hours", price: "40,000 Ar" },
      { for: "all", walk: "Cascade–EVA circuit · 3 hours", price: "60,000 Ar" },
      { for: "all", walk: "Lemur circuit · 4 hours", price: "75,000 Ar" },
      { for: "all", walk: "Varicia circuit · 5 hours", price: "90,000 Ar" },
      { for: "all", walk: "Tracking circuit", price: "150,000 Ar" },
      { for: "all", walk: "Night circuit", price: "35,000 Ar" },
      { for: "mg", walk: "Malagasy students and researchers, day / night", price: "15,000 / 20,000 Ar" }
    ],
    gallery: [   // Kyle, 27 Oct 2026: the best 12, look-alikes left out (the files stay in images/); 1 Nov 2026: five wildlife photos swapped in for four waterfalls and a frog, still 12
      { src: "images/voi-ambohimagneva-waterfall-ambony.jpg", alt: "Tall waterfall inside Ambohimagneva Community Reserve" },
      { src: "images/voi-ambohimagneva-boa.jpg", alt: "A large boa crossing a muddy path at Ambohimagneva Community Reserve" },
      { src: "images/voi-ambohimagneva-waterfall-visitor.jpg", alt: "A visitor with arms outstretched in front of a waterfall at Ambohimagneva Community Reserve" },
      { src: "images/voi-ambohimagneva-leaf-tailed-gecko.jpg", alt: "Mossy leaf-tailed gecko camouflaged on a branch at Ambohimagneva Community Reserve" },
      { src: "images/voi-ambohimagneva-cascade-pool.jpg", alt: "A mossy cascade spilling into a forest pool at Ambohimagneva Community Reserve" },
      { src: "images/voi-ambohimagneva-moth.jpg", alt: "A large pink-and-orange moth with eyespots, resting on moss at Ambohimagneva Community Reserve" },
      { src: "images/voi-ambohimagneva-valley-view.jpg", alt: "View over the valley near Ambohimagneva Community Reserve" },
      { src: "images/voi-ambohimagneva-tree-frogs.jpg", alt: "Several tree frogs resting together on a branch in front of the waterfall at Ambohimagneva Community Reserve" },
      { src: "images/voi-ambohimagneva-longhorn-beetle.jpg", alt: "A red, white-spotted longhorn beetle on a broken stem at Ambohimagneva Community Reserve" },
      { src: "images/voi-ambohimagneva-guide-adrien.jpg", alt: "Guide Adrien on the boardwalk trail at Ambohimagneva Community Reserve" },
      { src: "images/voi-ambohimagneva-group-waterfall.jpg", alt: "A group in “Cascade Ambohimagneva” T-shirts beside a waterfall at Ambohimagneva Community Reserve" },
      { src: "images/voi-ambohimagneva-mantis.jpg", alt: "A brown mantis on a visitor's hand at Ambohimagneva Community Reserve" },
      { src: "images/voi-ambohimagneva-crab.jpg", alt: "A small freshwater crab on a wet rock at Ambohimagneva Community Reserve" }
    ],
    desc: "A 75-hectare reserve bordering the national park, run by the local community association, VOI An-tsaha Magneva Miray, under Madagascar's community forest-management law, GELOSE. Its guides are certified by Madagascar National Parks, and it has research links to Centre ValBio. Trails and a river waterfall are open to visitors. Visitor fees go directly to the village and the people who live there.",
    tips: ["Access on foot, roughly 3 km from town", "Contact them before you go"],
    contact: { phone: "+261 34 31 153 32", email: "", website: "", social: "" }
  },
  {
    slug: "voi-mitsinjo",
    name: "VOI Mitsinjo Reserve",
    category: "Community conservation",
    price: "Contact VOI Ambatolahy for entry and guide rates",
    rating: "\u2014",
    duration: "2\u20134 hours",
    status: "open",
    img: "images/voi-mitsinjo-waterfall.jpg",
    verified: false,
    photoNeeded: false,
    sourceNote: "Local knowledge, from Kyle on the ground in Ranomafana. NOT the same as Association Mitsinjo at Andasibe, ~600 km north \u2014 do not \u2018correct\u2019 this entry away on that basis, as an earlier pass wrongly did. Entry rates and hours still to be confirmed with the association. Photos of the waterfall, its viewing shelter and the path from Kyle, received 20 Oct 2026; the wildlife slot is still waiting for a photo. Waterfall access (a 30-minute walk from Ambatolahy village, or a four-hour hike through the forest) from Kyle, 20 Oct 2026. Size (around 150 hectares of forest) from Kyle, 23 Oct 2026. Phone, also on WhatsApp, from Kyle, 31 Dec 2026. The map is pinned to Ambatolahy village (OpenStreetMap) because a Google search for the name lands on Parc Mitsinjo at Andasibe.",
    mapPin: "-21.2501,47.4300",   // Ambatolahy village; searching the name finds Andasibe
    desc: "Community-managed forest reserve of around 150 hectares at Ambatolahy, run by VOI Ambatolahy \u2014 the local community association that holds the forest management transfer. Guided day and night walks with community guides, with fees going directly to the village rather than to the national park. The reserve's twin waterfall is a 30-minute walk from Ambatolahy village, or a four (4)-hour hike through the forest.",
    tips: [
      "Arrange through VOI Ambatolahy \u2014 ask at Ambatolahy village or through your hotel",
      "No national park ticket needed; this is a separate community reserve",
      "Good option for a night walk, and for a day when the park circuits are full"
    ],
    gallery: [
      { src: "images/voi-mitsinjo-waterfall.jpg", alt: "A man standing at the pool below the reserve's twin waterfall, VOI Mitsinjo Reserve" },
      { src: "images/voi-mitsinjo-waterfall-pool.jpg", alt: "The twin waterfall pouring into its pool, VOI Mitsinjo Reserve" },
      { src: "images/voi-mitsinjo-viewing-shelter.jpg", alt: "The covered viewing shelter, with its yellow railings, above the waterfall, VOI Mitsinjo Reserve" },
      { src: "images/voi-mitsinjo-shelter-group.jpg", alt: "A group in the viewing shelter, with the waterfall behind them, VOI Mitsinjo Reserve" },
      { src: "images/voi-mitsinjo-waterfall-above.jpg", alt: "The twin waterfall seen from above, falling over dark rock into a pool, VOI Mitsinjo Reserve" },
      { src: "images/voi-mitsinjo-forest.jpg", alt: "Walking through forest and banana plants on the way to the waterfall, VOI Mitsinjo Reserve" },
      { src: "images/voi-mitsinjo-community.jpg", alt: "Three men clearing the path down to the waterfall, VOI Mitsinjo Reserve" },
      { src: "images/voi-mitsinjo-wildlife.jpg", fallback: "images/placeholder-voi-mitsinjo.jpg", alt: "Wildlife at VOI Mitsinjo Reserve" }
    ],
    contact: { phone: "+261 34 74 938 10", whatsapp: "+261 34 74 938 10", email: "", website: "", social: "", note: "Managed by VOI Ambatolahy." }
  },
  {
    slug: "mahakaty-reserve",
    name: "Domaine de Mahakajy",
    category: "Nature reserve",
    price: "Park visit 30,000 Ar (residents 5,000 Ar) · pool 20,000 Ar (residents 10,000 Ar) · picnic 10,000 Ar (residents 5,000 Ar), per person",
    rating: "\u2014",
    duration: "",
    status: "open",
    img: "images/mahakaty-reserve-river-view.jpg",
    imgPosition: "center 42%",
    verified: true,
    photoNeeded: false,
    asOf: "2026-12",
    mapPin: "-21.2794454,47.530062",   // Google Maps' listing for the reserve; a name search finds other parks
    sourceNote: "Photos: 26 from Kyle, 23 Dec 2026; the best 13 are used (the 4x4 at the gate, sent again, was already here) and look-alikes were deleted at Kyle's request. The pool slide and the wildlife line in the description come from these photos. The lemur is named from its white eye patches, not on Kyle's word. Name (was 'Mahakajy Reserve'), size (7 ha), distance (9 km east), hours (07:00-17:00 every day, replacing 08:00-15:30 from the sign), fees, pool, picnic chalets, events and phone from the estate's own sheet, 'Domaine de Mahakajy.docx' (Kyle, 21 Dec 2026). The sheet doesn't say whether pool and picnic fees come on top of the park visit. Ecolodge bungalows opening in April from the estate's WhatsApp message of 19 Dec 2026, read as April 2027. The gate photo with a 4x4 (21 Dec 2026) replaced one with a dog, taken off at Kyle's request. Earlier: Added 26 Oct 2026 at Kyle's request, with his six photos of the same day (used as received). Name from the stone at its gate (\u201cLa Nature est l\u00e0 ! Mahakajy Reserve \u00b7 Bienvenue \u00b7 Welcome\u201d); first misread as 'Mahakaty' from the stylised J, corrected by Kyle on 1 Nov 2026 (the slug and photo file names keep the old spelling, as the listing's link was already online)). Opening hours read from the partly faded sign beside the reception door (\u201cHeure d'ouverture 8h \u00e0 15h 30mn 7j/7\u201d): confirm. Centrest Hôtel's own description (1 Nov 2026) lists 'Mahakajy Private Park' among its facilities, and its presentation text of 21 Dec 2026 calls the Domaine de Mahakajy 'notre parc privé' (our private park), so it is Centrest's. Three more photos from Kyle on 1 Nov 2026 (used as received): the roadside sign, which lists 'Parc Naturel, Piscine et Snack, Aire de Jeux Enfants, Aire de Pik Nik' (the source of the pool, snack bar, play area and picnic area in the description; the start of the last two lines is hidden by the hedge), the paved drive in, and the 'Entrée Parc' gateway. Map pin from Google Maps' own listing for the reserve (a park, plus code PGCJ+62F, near Kelilalina on the RN25; its photo shows the same rocky river, and it opens at 8 am like the sign), checked 27 Oct 2026: a Google search for the name plus 'Ranomafana Madagascar' found nothing and fell back on other parks, Andasibe's among them.",
    desc: "Centrest Hôtel’s private 7-hectare estate in the forest, 9 km east of Ranomafana, for a day out with family, friends or colleagues. A log-cabin reception and a gravel courtyard lead through a wooden gateway into the nature park, where a trail of stone steps climbs to a view over a river running through rocky rapids. There is also a freshwater pool with a slide and a white-sand beach, a children’s play area and picnic chalets, and the sign by the road lists a snack bar. A red-bellied lemur, chameleons and orchids have been photographed here. The estate hosts weddings, birthdays and team outings: call for a quote. Its ecolodge bungalows are due to open in April 2027.",
    tips: ["Open every day, 07:00–17:00", "9 km from Ranomafana, heading east", "Resident school and student groups of 30 or more pay a reduced rate", "Call ahead to book or to ask for a quote for an event", "Wear shoes with grip: the trail has stone steps under fallen leaves"],
    entryFees: [   // per person, from the estate's own sheet, Dec 2026; for: intl / mg drives the price switch ("mg" is its rate for residents)
      { for: "intl", who: "Park visit, foreign visitor", price: "30,000 Ar" },
      { for: "intl", who: "Pool, foreign visitor", price: "20,000 Ar" },
      { for: "intl", who: "Picnic, foreign visitor", price: "10,000 Ar" },
      { for: "intl", who: "Park access for foreign researchers and photographers", price: "50,000 Ar" },
      { for: "mg", who: "Park visit, resident", price: "5,000 Ar" },
      { for: "mg", who: "Pool, resident", price: "10,000 Ar" },
      { for: "mg", who: "Picnic, resident", price: "5,000 Ar" }
    ],
    gallery: [
      { src: "images/mahakaty-reserve-river-view.jpg", alt: "A river running through rocky rapids below forested hills, seen from the trail, Domaine de Mahakajy" },
      { src: "images/mahakaty-reserve-pool.jpg", alt: "The pool, with a palm growing from its island and red iron chairs along the edge, Domaine de Mahakajy" },
      { src: "images/mahakaty-reserve-pool-loungers.jpg", alt: "Wooden loungers on the white sand by the pool, below the stone terrace, Domaine de Mahakajy" },
      { src: "images/mahakaty-reserve-red-bellied-lemur.jpg", alt: "A red-bellied lemur holding on to a slim trunk, with white patches below its eyes, Domaine de Mahakajy" },
      { src: "images/mahakaty-reserve-chameleons.jpg", alt: "Two large chameleons, one blue-grey on the back of a bright green one, low in a hedge, Domaine de Mahakajy" },
      { src: "images/mahakaty-reserve-entree-parc.jpg", alt: "The wooden gateway into the forest, with its “Entrée Parc” sign, Domaine de Mahakajy" },
      { src: "images/mahakaty-reserve-trail.jpg", alt: "A forest trail in dappled light, with striped leaves along its edge, Domaine de Mahakajy" },
      { src: "images/mahakaty-reserve-river-rocks.jpg", alt: "Smooth rocks and amber water along the river, under the trees, Domaine de Mahakajy" },
      { src: "images/mahakaty-reserve-fern.jpg", alt: "A large fern spreading its long leaves in front of a mossy trunk, Domaine de Mahakajy" },
      { src: "images/mahakaty-reserve-orchid.jpg", alt: "An orchid with a fan of pale pink flowers, growing on a tree trunk, Domaine de Mahakajy" },
      { src: "images/mahakaty-reserve-red-flowers.jpg", alt: "Clusters of red flowers hanging below long leaves in the forest, Domaine de Mahakajy" },
      { src: "images/mahakaty-reserve-picnic-shelters.jpg", alt: "Two thatched picnic shelters among the trees, either side of a flight of steps, Domaine de Mahakajy" },
      { src: "images/mahakaty-reserve-reception.jpg", alt: "The log-cabin reception, with its “Accueil” sign, Domaine de Mahakajy" },
      { src: "images/mahakaty-reserve-gate.jpg", alt: "A white 4x4 coming down the paved drive to the gate, between the tree-shaped posts, Domaine de Mahakajy" },
      { src: "images/mahakaty-reserve-roadside-sign.jpg", alt: "The hand-painted sign by the road: “Mahakajy · Parc Naturel · Piscine et Snack”, with a play area and picnic area, Domaine de Mahakajy" }
    ],
    contact: { phone: "+261 34 43 972 13", email: "", website: "", social: "" }
  },
  {
    slug: "night-walk",
    name: "Guided Night Walk",
    category: "Wildlife",
    price: "About 40,000 Ar per person",
    rating: "4.7 (Tripadvisor)",
    duration: "About 1 hour",
    status: "open",
    img: "images/night-walk-tree-frog.jpg",
    verified: true,
    asOf: "2026-10",
    sourceNote: "Price paid August 2025 for a 2-hour night walk (The Travelling Sloth trip report). The earlier 20,000–25,000 Ar figure came from 2026 fee-guide websites with no gate report behind it. Length (about an hour), booking through your guide or hotel, the brown mouse lemurs and chameleons, and the need for a private car from Kyle's notes (received 11 Oct 2026).",
    desc: "After-dark walk along the RN25 at the forest edge — the park itself closes at 17:00 — for brown mouse lemurs and many kinds of chameleon, with tree frogs and leaf-tailed geckos too. No park ticket is needed. Arrange it through your daytime park guide or your hotel.",
    gallery: [
      { src: "images/night-walk-tree-frog.jpg", alt: "A green tree frog with red-rimmed eyes on a mossy twig at night" },
      { src: "images/satanic-leaf-gecko.jpg", alt: "Satanic leaf-tailed gecko" },
      { src: "images/night-walk-chameleon.jpg", alt: "A chameleon asleep on a twig, lit by torchlight on the night walk" },
      { src: "images/night-walk-mouse-lemur.jpg", alt: "A mouse lemur in the branches at night" },
      { src: "images/night-walk-pygmy-kingfisher.jpg", alt: "A Madagascar pygmy kingfisher perched on a twig after dark" }
    ],
    tips: ["You need a private car: taxi-brousses stop running regularly after dusk, and walking the road at night is not considered safe", "Arrange it with your daytime guide or your hotel", "Bring a head torch with a red filter", "Starts around 18:30", "Wear long sleeves"],
    contact: { phone: "", email: "", website: "", social: "" }
  },
  {
    slug: "birdwatching",
    name: "Birdwatching",
    category: "Wildlife",
    price: "Park entry (55,000 Ar) plus a specialist bird guide, 220,000 Ar per group",
    duration: "Half a day to two (2) days",
    status: "open",
    img: "images/ranomafana-national-park-paradise-flycatcher.jpg",
    verified: true,
    asOf: "2026-10",
    mapPin: "-21.25625,47.42129",   // the park reception (OpenStreetMap), where bird guides are hired
    sourceNote: "Added 23 Oct 2026 at Kyle's request (birdwatching as an activity). Every fact comes from the park listing: 125 bird species (official MNP park page, checked 11 Oct 2026), the species in its Birds card, Vohiparara as the birders' circuit, opening at 07:00 (Kyle's notes, 11 Oct 2026) and the 220,000 Ar specialist ornithology guide fee per group of 1-4 (park office notice board, photographed 19 Oct 2026; 250,000 Ar from January 2027, change it then with the park's fees). Photos are Kyle's, already in the park gallery and on the night walk.",
    desc: "Ranomafana National Park is home to 125 kinds of bird, many of them found only in Madagascar: forest ibis, ground-rollers, blue vangas and Madagascar paradise flycatchers among them. Hire a specialist bird guide at the park office. They know the calls and the nesting spots, and Vohiparara, the high forest at the park’s western edge, is the birders’ circuit.",
    gallery: [
      { src: "images/ranomafana-national-park-paradise-flycatcher.jpg", alt: "A Madagascar paradise flycatcher sitting on its mossy nest, Ranomafana National Park" },
      { src: "images/ranomafana-national-park-ground-roller.jpg", alt: "A scaly ground-roller, one of the shy birds of the forest floor, in close-up, Ranomafana National Park" },
      { src: "images/ranomafana-national-park-bird.jpg", alt: "A bird perched in the understory, Ranomafana National Park" },
      { src: "images/night-walk-pygmy-kingfisher.jpg", alt: "A Madagascar pygmy kingfisher perched on a twig after dark" },
      { src: "images/ranomafana-national-park-bird-nest.jpg", alt: "A small olive bird with a yellow throat sitting on its mossy nest, half-hidden by leaves, Ranomafana National Park" }
    ],
    tips: ["Ask at the park office for a specialist bird guide (ornithology) by name", "The park opens at 07:00, and birds are most active in the morning", "Bring binoculars: the guides may not have spare pairs", "Vohiparara is cooler and wetter than Talatakely: bring a warm layer and a rain shell", "The Birders’ Two Days plan builds a visit around it"],
    contact: { phone: "", email: "", website: "", social: "" }
  },
  {
    slug: "centre-valbio-tour",
    name: "Centre ValBio Research Campus Tour",
    category: "Research & conservation",
    price: "Contact for visit rates",
    rating: "4.4 (Tripadvisor, 13 reviews)",
    duration: "1–2 hours",
    status: "open",
    img: "images/cvb-front-entrance-shot.jpg",
    verified: true,
    asOf: "2026-10",
    sourceNote: "Founding (2003, Dr Patricia Wright), staffing, talks, trainings and tours from Kyle's notes (received 11 Oct 2026).",
    desc: "Guided tour of the research station near the park entrance, founded in 2003 by primatologist Dr Patricia Wright and run today by Malagasy and American researchers and staff — labs, ongoing lemur and reforestation projects, and the story of how the park came to be protected. The centre also hosts regular talks on its research.",
    tips: ["All visits must be arranged one (1) day in advance", "Ask about the research talks", "More on visiting at the Centre ValBio website"],
    contact: { phone: "+261 34 13 581 71", email: "ask@valb.io", website: "https://www.stonybrook.edu/commcms/centre-valbio/", social: "https://www.facebook.com/CentreValBio" }
  },
  {
    slug: "ranomafana-arboretum",
    name: "Ranomafana Arboretum",
    category: "Garden",
    price: "20,000 Ar per person (Malagasy adults 2,000 Ar)",
    rating: "3.9 (Tripadvisor, 23 reviews)",
    duration: "About 1 hour",
    status: "open",
    img: "images/ranomafana-arboretum-flora.jpg",
    verified: true,
    asOf: "2026-11",
    photoNeeded: false,
    sourceNote: "Entry, night-visit, picnic and filming fees from the price board at the entrance (“Arboretum MFEE Ranomafana – Affichage de prix”, dated 11 Feb 2026, signed by the president of the C.GAV and the mayor), photographed by Kyle on 1 Nov 2026; it replaces the 10,000 Ar (guide included) in Kyle's notes of 11 Oct 2026, and says nothing about guides. History (first 36 native tree species planted June 1994 with Eucalyptus robusta and Pinus kesiya; laid out as an arboretum in 2005), the 2 km east of the town centre, the species counts, the nursery and the picnic chalet from the arboretum's own flier and history sheet (same day). This settles the old conflicts: the year is 1994 for the first planting (Kyle's notes said founded 1991), and the distance 2 km (his notes said 4 km). Founder, guided loop, fruits, chameleon feeding and animals from Kyle's notes. Phones and email from the price board (the flier gives two of the same numbers); the painted roadside sign also shows 033 62 077 42 and 034 23 408 73, left off because the newer board and flier don't list them. Photos Kyle's, 1 Nov 2026.",
    entryFees: [   // from the price board of 11 Feb 2026; for: intl / mg / all drives the price switch
      { for: "intl", who: "Foreign visitor or resident", price: "20,000 Ar" },
      { for: "mg", who: "Malagasy adult", price: "2,000 Ar" },
      { for: "mg", who: "Malagasy student", price: "1,000 Ar" },
      { for: "all", who: "Night visit", price: "30,000 Ar" },
      { for: "all", who: "Picnic, per group, on top of entry (1–8 people to 50 or more)", price: "3,000–12,000 Ar" },
      { for: "all", who: "Filming, with written permission, on top of entry", price: "50,000 Ar" }
    ],
    gallery: [
      { src: "images/ranomafana-arboretum-flora.jpg", alt: "Traveller's palms and a roofed shelter on a grassy hillside, Ranomafana Arboretum" },
      { src: "images/ranomafana-arboretum-valley-view.jpg", alt: "A stone table and bench on the lawn, looking out over the green hills of the valley, Ranomafana Arboretum" },
      { src: "images/ranomafana-arboretum-path.jpg", alt: "A path between palms, past small labelled signs, Ranomafana Arboretum" },
      { src: "images/ranomafana-arboretum-woodland-path.jpg", alt: "A shaded path through young trees, with a stone bench, Ranomafana Arboretum" },
      { src: "images/ranomafana-arboretum-trees-board.jpg", alt: "The “Famous and amazing trees” board, in Malagasy, English and French, beside a path, Ranomafana Arboretum" },
      { src: "images/ranomafana-arboretum-nursery.jpg", alt: "Rows of young trees in a nursery, shaded by palm fronds, Ranomafana Arboretum" },
      { src: "images/ranomafana-arboretum-building.jpg", alt: "Stone steps up to the green Arboretum building, Ranomafana Arboretum" },
      { src: "images/ranomafana-arboretum-entrance.jpg", alt: "The painted Arboretum sign by the road, with a tree, a chameleon and phone numbers, Ranomafana Arboretum" }
    ],
    desc: "The arboretum, 2 km east of the town centre on the RN25, was founded by Dan Turk: its first 36 native tree species were planted in June 1994, and it was laid out as an arboretum in 2005. It now holds more than 250 species of native tree, more than 65 native palms and more than 200 selected varieties of fruit tree, each with an information plaque, and a nursery that raises palms. A guide speaking English, French and Malagasy leads a loop of the grounds, with views over the valley, unusual fruits to try, and lowland streaked tenrecs, chameleons, butterflies and frogs along the way. A chalet and wide lawns make it a good place for a picnic.",
    tips: ["2 km east of the town centre: a two (2)-minute drive or an easy 20-minute walk", "Expect the guided loop to take an hour or more", "Be ready to feed a giant Parson's chameleon an insect snack", "Night visits too (30,000 Ar per person)", "Bring a picnic: there is a chalet and plenty of lawn", "Gentle walking — suits varied mobility", "Good option in heavy rain or on a rest day"],
    contact: { phone: "+261 34 99 164 66 / +261 34 90 404 60 / +261 38 11 411 36", email: "arboretum.rmfna@gmail.com", website: "", social: "" }
  },
  {
    slug: "station-thermale",
    name: "Station Thermale (Thermal Pool & Baths)",
    category: "Thermal springs",
    price: "Pool 10,000 Ar (residents 2,000 Ar) · private bath 10,000 Ar per person (residents 2,000 Ar)",
    rating: "3.6 (Tripadvisor, 35 reviews)",
    duration: "1–2 hours",
    status: "open",
    img: "images/station-thermale-pool.jpg",
    verified: true,
    asOf: "2026-10",
    photoNeeded: false,
    sourceNote: "Prices, opening hours and the Tuesday closure from the price and opening-hours board at the Station Thermale ticket booth, photographed by Kyle (received 11 Oct 2026): bath and pool 10,000 Ar foreigners / 2,000 Ar residents; baths 07:00–11:30 and 14:00–16:00; pool 06:00–12:00 and 13:30–16:30; pool closed every Tuesday ('Talata'); thermal cure 5,000 Ar; lodging for the sick ('hébergement pour les malades') 2,000 Ar; gîte residents 10,000 Ar per person per night (the foreigners' gîte price is faded and unreadable — about 50,000 Ar — so it is not published); relaxing massage 40,000 / 20,000 Ar. These replace the figures in his written notes (5,000 / 1,000 Ar, closed Wednesday, an evening session 19:00–21:00). Contact details removed 11 Oct 2026: the phone, email, website and Facebook page shown here were Hotel Thermal's, a different place; the pool's wall carries the Commune of Ranomafana's emblem. Rules, the private baths and the geothermal explanation from Kyle's notes (received 11 Oct 2026). They replace the Petit Futé hours (pool 06:00–18:00, baths 07:00–11:30 and 14:00–16:30), the 'sulphurous' description (his notes say the water has no sulphur smell) and 'swim cap for long hair' (his notes say everyone). The riverside restaurant was under construction 'as of 2023' in his notes. Photo removed 2026-09-12: was incorrectly using a Hotel Thermal photo — Station Thermale (the public bathhouse) and Hotel Thermal (the accommodation) are two different places.",
    gallery: [
      { src: "images/station-thermale-pool.jpg", alt: "The open-air thermal pool at Station Thermale, with the forested hills behind" },
      { src: "images/station-thermale-basins.jpg", alt: "The big pool and the small pool at Station Thermale, with the changing rooms behind", credit: "Torbenbrinker, CC BY-SA 4.0", creditUrl: "https://commons.wikimedia.org/wiki/File:RanomafanaThermalbad.jpg" },
      { src: "images/station-thermale-exterior.jpg", alt: "The Station Thermale ticket booth, with its welcome sign, opening hours and prices" },
      { src: "images/station-thermale-signpost.jpg", alt: "Signposts at Station Thermale pointing to the massage room, pool, baths, restaurant and vaporium" },
      { src: "images/station-thermale-path.jpg", alt: "Stone steps down through the gardens to the Station Thermale buildings" },
      { src: "images/station-thermale-wall.jpg", alt: "The Ranomafana emblem on the stone wall beside the pool" },
      { src: "images/station-thermale-view.jpg", alt: "Bins under a cleanliness sign, with the mountains beyond, at Station Thermale" },
      { src: "images/station-thermale-site-plan.jpg", alt: "The site plan board at Station Thermale" },
      { src: "images/station-thermale-baths.jpg", fallback: "images/placeholder-station-thermale.jpg", alt: "Private bath rooms at Station Thermale" }
    ],
    desc: "The public pool and bathhouse that give Ranomafana — \"hot water\" in Malagasy — its name, across the Namorona from the football field and no more than 20 minutes' walk from any hotel in town. Ancient geothermal vents heat fresh water near the surface rather than pumping it up from deep below, so there is none of the sulphur smell of most hot springs. The pool ticket includes thermal showers, changing rooms and a toilet. At the same booth you can take a private bath room: a tiled tub with a thermal tap and a cold tap, cleaned after every visitor.",
    tips: [
      "The pool is closed all day on Tuesdays",
      "Pool 06:00–12:00 and 13:30–16:30; private baths 07:00–11:30 and 14:00–16:00",
      "Everyone needs a swim cap — on sale at the entrance for 1,000–3,000 Ar. Any swimwear is fine",
      "Bring your own towel, and soap for the private baths — only hot and cold water are provided",
      "Several people can share a private bath room if each buys a ticket",
      "No food, drink or animals in the pool area; the riverside lawn next door is the picnic spot",
      "Bags sit on open shelves in sight of the pool. Crime is rare, but leave valuables at your hotel on busy days",
      "Book a massage at the same ticket counter: a relaxing massage is 40,000 Ar (residents 20,000 Ar)",
      "Also on the price board: a thermal cure for 5,000 Ar, lodging for people taking the cure for 2,000 Ar, and gîte beds at 10,000 Ar per person per night for residents. The price for foreign visitors has faded off the board, so ask at the booth"
    ],
    contact: { phone: "", email: "", website: "", social: "", note: "Pay at the ticket booth at the entrance. Not part of Hotel Thermal." }
  },
  {
    slug: "thermal-massage",
    name: "Thermal Massage",
    category: "Thermal springs",
    price: "Relaxing massage 40,000 Ar (residents 20,000 Ar)",
    rating: "—",
    duration: "45–60 minutes",
    status: "open",
    img: "images/thermal-massage-room.jpg",
    imgPosition: "center 65%",
    verified: true,
    asOf: "2026-10",
    photoNeeded: false,
    sourceNote: "Kyle's notes (received 11 Oct 2026) confirm a massage room in the private baths, booked at the ticket counter. Price (relaxing massage 40,000 Ar foreigners / 20,000 Ar residents) and 'the centre does not supply massage oil' ('Tsy miantoka menaka hanorana ny centre') from the price and opening-hours board at the Station Thermale ticket booth, photographed by Kyle (received 11 Oct 2026). Photos: Kyle's six of the massage room and Station Thermale's grounds, received 9 Dec 2026 (used as received); the vaporium is named only from the signs. Contact details removed 11 Oct 2026: they were Hotel Thermal's, a different place. Photo removed 2026-09-12: was incorrectly using a Hotel Thermal photo — Station Thermale (the public bathhouse) and Hotel Thermal (the accommodation) are two different places.",
    gallery: [
      { src: "images/thermal-massage-room.jpg", fallback: "images/placeholder-thermal-massage.jpg", alt: "The massage room at Station Thermale: a massage table in a small tiled room" },
      { src: "images/thermal-massage-gardens.jpg", alt: "A traveller's palm over the gardens at Station Thermale, with a roofed shelter on the right" },
      { src: "images/thermal-massage-path.jpg", alt: "A paved path between trees and hedges at Station Thermale" },
      { src: "images/thermal-massage-grounds.jpg", alt: "Gardens, a small white hut and a blue-doored block at Station Thermale, with the forested hills behind" },
      { src: "images/thermal-massage-bath-shelters.jpg", alt: "Two roofed enclosures at Station Thermale, marked Vehivavy (women) and Lehilahy (men)" },
      { src: "images/thermal-massage-vaporium-sign.jpg", alt: "A hand-painted sign on a tree pointing the way to the vaporium" }
    ],
    desc: "A massage table in a small tiled room within the Station Thermale's private baths, in gardens of traveller's palms and paved paths. Book it at the same ticket counter as the pool and baths. Signs on the grounds also point the way to a vaporium (steam room).",
    tips: ["Book at the Station Thermale ticket counter", "Bring your own massage oil — the centre does not supply it", "Hotel Thermal's spa, a separate business, also offers massages"],
    contact: { phone: "", email: "", website: "", social: "", note: "Book at the Station Thermale ticket booth. Not part of Hotel Thermal." }
  },
  {
    slug: "hotel-thermal-pools",
    name: "Hotel Thermal Hot-Spring Pools",
    category: "Thermal springs",
    price: "20,000 Ar per person for several hours",
    rating: "—",
    duration: "Several hours, day or evening",
    status: "open",
    img: "images/hotel-thermal-basin-garden.jpg",
    verified: true,
    asOf: "2026-10",
    sourceNote: "All details from Kyle's notes (received 11 Oct 2026). These are Hotel Thermal's own pools, not the public Station Thermale, so Hotel Thermal's photos are correct here. Price (20,000 Ar per person), booking at the hotel's reception 24 hours ahead, and that people not staying at the hotel may use them when one is free: Kyle, 9 Dec 2026. The four basin photos are Kyle's own (he took them; sent 9 Dec 2026 as Hotel Thermal's thermal baths; used resized; the sign in one names its basin \"Bassin Letchi\").",
    gallery: [
      { src: "images/hotel-thermal-basin-garden.jpg", alt: "A small blue thermal basin in Hotel Thermal's garden, with a stone shower wall and forested hills behind" },
      { src: "images/hotel-thermal-basin-letchi.jpg", alt: "A blue thermal basin beside a wooden sign reading \"Bassin Letchi\", at Hotel Thermal" },
      { src: "images/hotel-thermal-basin-evening.jpg", alt: "A blue thermal basin at dusk at Hotel Thermal, with a lamp and a thatched shelter behind" },
      { src: "images/hotel-thermal-basin-stone-wall.jpg", alt: "A blue thermal basin before a stone wall and a brick bungalow, at Hotel Thermal" },
      { src: "images/hotel-thermal-aerial.jpg", alt: "Aerial view of Hotel Thermal and the thermal complex" },
      { src: "images/hotel-thermal-garden.jpg", alt: "Garden at Hotel Thermal" },
      { src: "images/hotel-thermal-exterior.jpg", alt: "Hotel Thermal exterior" }
    ],
    desc: "The closest thing in Ranomafana to a familiar hot tub, with poolside drinks. Hotel Thermal has three (3) small thermal pools, each seating up to eight (8), that you book at the hotel's reception at least 24 hours ahead. They are open to people not staying at the hotel, when a pool is free, late evening included. Changing rooms, toilets, cold showers and towels are provided, and you can order drinks, with or without alcohol, to have in the pool.",
    tips: ["Book at Hotel Thermal's reception at least 24 hours ahead", "Good for a group, or an evening soak after the public pool has closed", "Towels provided — unlike the public pool"],
    contact: { phone: "+261 34 75 512 26 / +261 32 12 511 26", email: "thermal@lerelais.mg", website: "https://thermal-ranomafana.mg/en/home/", social: "https://www.facebook.com/thermalranomafana/" }
  },
  {
    slug: "cascade-andriamamovoka",
    name: "Cascade Andriamamovoka",
    category: "Waterfall",
    price: "Free access; local guide recommended",
    rating: "4.5 (Tripadvisor)",
    duration: "Half day",
    status: "open",
    img: "images/cascade-andriamamovoka-falls.jpg",
    imgPosition: "center 62%",
    verified: false,
    photoNeeded: false,
    sourceNote: "Map pin from Kyle (16 Nov 2026, his Google Maps link: -21.245406, 47.396927): near Vorondolo, about 3 km west of the park gate along the RN25 (the place Google calls Cascade Andriamamovoka, upstream of the park). Until then the pin was the roadside 'Chutes Andriamamovoka' viewpoint below the park gate, and the description (big falls on the Namorona below the park, a riverside walk, the most photographed waterfall) described the Jirama falls, as Kyle pointed out on 16 Nov 2026; both were taken out. Wikidata's coordinates (21°15′15″S 47°25′18″E) fall on Centre ValBio and are wrong. Price, duration and rating are from the original draft and unconfirmed, so the listing is marked unverified until Kyle confirms how it is reached. Kyle's two photos of 16 Nov 2026: the falls, and the Madagascar National Parks sign at the walled viewpoint, which reads 'Entrée du parc à 4 km' and carries a 'Danger de mort' warning; the 4 km is taken from that sign.",
    mapPin: "-21.245406,47.396927",   // Kyle's Google Maps pin, 16 Nov 2026
    gallery: [
      { src: "images/cascade-andriamamovoka-falls.jpg", alt: "The falls pouring through a cleft in dark rock, below a riverbed of huge boulders" },
      { src: "images/cascade-andriamamovoka-sign.jpg", alt: "The Madagascar National Parks sign at the viewpoint wall: Cascade Andriamamovoka, park entrance 4 km, with a red 'Danger de mort' warning" }
    ],
    desc: "A waterfall near Vorondolo, on the RN25 towards Fianarantsoa, upstream of the park. You look down on it from a walled viewpoint with a Madagascar National Parks sign, which puts the park entrance 4 km away. Not to be confused with the big falls at the end of the Jirama walk, east of the village.",
    tips: ["Stay behind the wall: the sign at the viewpoint warns of mortal danger", "Easy to combine with a day in the park, 4 km away"],
    contact: { phone: "", email: "", website: "", social: "" }
  },
  {
    slug: "jirama-waterfall-hike",
    name: "Jirama Waterfall Hike",
    category: "Waterfall",
    price: "Free access; local guide recommended",
    rating: "—",
    duration: "About 1 hour each way",
    status: "open",
    img: "images/jirama-waterfall-hike-falls.jpg",
    verified: true,
    asOf: "2026-10",
    photoNeeded: false,
    sourceNote: "Local knowledge from the original site draft — no published source found under this name. The route (start at the public pool, about an hour upriver to the biggest waterfall on the Namorona, not visible from the road) is from Kyle's notes (received 11 Oct 2026), which describe the walk but do not name the falls. On 11 Oct 2026 Kyle identified his photos of the big granite falls as the end of this walk, and placed them on this listing, so it is now marked verified. Two more photos of the falls (high water, and the pool below) from Kyle on 20 Oct 2026. Map pin at the start of the walk, the public pool (checked 23 Oct 2026): a Google search for the name scattered three waterfall and park pins. On 16 Nov 2026 Kyle confirmed the falls' location with his own Google Maps link (-21.256684, 47.436171), beside the Namorona hydropower station (OpenStreetMap), away from the road, and pointed out that the old Cascade Andriamamovoka description was really about these falls. The map pin is now the falls themselves; the walk still starts at the public pool (-21.2593, 47.4516).",
    mapPin: "-21.256684,47.436171",   // the falls, Kyle's Google Maps pin, 16 Nov 2026
    gallery: [
      { src: "images/jirama-waterfall-hike-falls.jpg", alt: "The big waterfall on the Namorona, stepping down over granite at the end of the walk from the public pool" },
      { src: "images/jirama-waterfall-hike-high-water.jpg", alt: "The big waterfall running high and brown under a blue sky" },
      { src: "images/jirama-waterfall-hike-pool.jpg", alt: "The falls and the boulder-strewn pool below them, under a cloudy sky" },
      { src: "images/jirama-waterfall-hike-trail.jpg", alt: "The waterfall seen across the fields and banana plants on the way" },
      { src: "images/jirama-waterfall-hike-river.jpg", alt: "Water pouring between granite boulders at the falls" }
    ],
    desc: "A short walk popular with locals, to the biggest waterfall on the Namorona, which you can't see from the road. Start at the public swimming pool (the piscine) and follow the main path past it up the river, through a small village, along narrow dirt paths and across rice paddies. About halfway you'll see the big waterfall in the distance. No park ticket needed.",
    tips: ["About an hour each way from the pool", "Not sure of the way? Ask anyone for the 'cascade'", "Doable before an afternoon circuit", "Paths are narrow and muddy after rain"],
    contact: { phone: "", email: "", website: "", social: "" }
  },
  {
    slug: "namorona-kayaking",
    name: "Namorona River Kayaking",
    category: "Water activity",
    price: "60,000 Ar per person",
    rating: "5.0 (Tripadvisor, 8 reviews)",
    duration: "About 2 hours",
    status: "open",
    img: "images/namorona-kayaking-river.jpg",
    verified: true,
    asOf: "2026-10",
    photoNeeded: false,
    sourceNote: "Price, length, meeting point, the self-guided format, the brousse back and both phone numbers and email from Kyle's notes (received 11 Oct 2026). The earlier 'guided paddle' wording is corrected — his notes are explicit that no guide goes with you. Equipment list from varibolo.com. River photo from Kyle, 11 Oct 2026, and Varibolo's shop and its 'Kayak Ranomafana' banner on 19 Oct 2026 (the banner gives the third number); the launch slot and a paddler at the launch from Kyle, 26 Oct 2026; the group slot is still waiting for a photo. On 22 Oct 2026 the domain varibolo.com no longer existed, so info@varibolo.com was replaced by variboloresto72@gmail.com from the banner and the website link was removed. Map pin at the meeting point by the thermal pool, a kayak business on Google Maps (checked 23 Oct 2026): a Google search for the name zoomed out over the whole region.",
    mapPin: "-21.2600,47.4521",   // the meeting point by the thermal pool
    gallery: [
      { src: "images/namorona-kayaking-banner.jpg", alt: "A woman pointing to Varibolo's Kayak Ranomafana banner" },
      { src: "images/namorona-kayaking-river.jpg", alt: "The Namorona River winding through the valley near Ranomafana" },
      { src: "images/namorona-kayaking-launch.jpg", alt: "Two men getting inflatable kayaks ready at the launch point, with geese on the river behind" },
      { src: "images/namorona-kayaking-paddler.jpg", alt: "A man in a life jacket waving beside an inflatable kayak at the river’s edge, geese swimming past" },
      { src: "images/namorona-kayaking-group.jpg", fallback: "images/placeholder-namorona-kayaking.jpg", alt: "Paddlers on the Namorona River Kayaking" }
    ],
    desc: "Paddle yourself down the Namorona in an inflatable kayak from Varibolo, which has a shop near the park entrance. You usually meet the staff at the little island in the middle of the river by the thermal pool, where they give you a briefing and the kayak (with paddle, life jacket and helmet). The river loosely follows the RN25: you may pass people panning for gold, and can stop at a toaka gasy (local rum) still. No rapids are difficult or dangerous, but you will get wet.",
    tips: [
      "No guide goes with you — you're on your own",
      "There's no set finish: when you've had enough, get out, deflate the kayak and flag down a taxi-brousse back to town",
      "Book in person at the shop, by phone or by email; they will confirm the meeting point",
      "Water levels are highest December to March",
      "A dry bag is worth bringing",
      "Cristo Hotel also arranges kayaking on request"
    ],
    contact: { phone: "+261 34 90 823 03 / +261 34 37 737 13 / +1 516 479 1889", email: "variboloresto72@gmail.com", website: "", social: "" }
  },
  {
    slug: "studio-olonala",
    name: "Studio oloNala",
    category: "Art & culture",
    price: "Free to browse",
    rating: "5.0 (Tripadvisor)",
    duration: "30–60 minutes",
    status: "open",
    img: "images/studio-olonala-frontage.jpg",
    verified: true,
    photoNeeded: false,
    sourceNote: "Photos from Kyle, received 19 Oct and 4 Nov 2026; the sign over the door reads 'oloNala Art Studio & Shop'.",
    gallery: [
      { src: "images/studio-olonala-frontage.jpg", alt: "The arched doorway of the oloNala Art Studio & Shop, in a wall painted to look like mossy stone" },
      { src: "images/studio-olonala-interior.jpg", alt: "A wall of framed wildlife paintings inside Studio oloNala" },
      { src: "images/studio-olonala-work.jpg", alt: "Carved wooden plants on a striped wooden wall, beside framed paintings, at Studio oloNala" },
      { src: "images/studio-olonala-desk.jpg", alt: "An artist's worktable under the window at Studio oloNala" },
      { src: "images/studio-olonala-gallery.jpg", alt: "A small gallery room hung with framed pictures at Studio oloNala" },
      { src: "images/studio-olonala-artist-cat.jpg", alt: "An artist at the worktable at Studio oloNala, with a paint box, a long sketchbook and a white cat stretched out on the mat" },
      { src: "images/studio-olonala-artist-sketchbook.jpg", alt: "An artist painting a rocky gorge in watercolour in a sketchbook at Studio oloNala, with a cat resting beside the page" }
    ],
    desc: "Art studio and shop at the park entrance, and the public face of oloNala — Madagascar's first environmentally focused art residency, working with Malagasy artists on conservation themes. The building itself incorporates Zafimaniry woodwork.",
    tips: ["Original work and prints for sale", "Right by the park gate — easy to combine with a morning circuit"],
    contact: { phone: "", email: "", website: "https://www.olonala.org/", social: "" }
  },
  {
    slug: "famiova-weavers",
    name: "Famiova: Traditional Weavers",
    category: "Art & culture",
    price: "Free to browse",
    rating: "—",
    duration: "30–60 minutes",
    status: "open",
    img: "images/famiova-weaver-at-loom.jpg",
    verified: true,
    photoNeeded: false,
    asOf: "2026-11",
    mapPin: "-21.2604375,47.4540781",   // Google Maps "Coopérative Famiova Ranomafana" (weaving mill), in the village
    sourceNote: "Added 18 Nov 2026 at Kyle's request, with his six photos (resized to 1600 px; originals in photo-originals/2026-11-18 Famiova/); the weaver's polo shirt reads 'Koperativa Famiova Ranomafana'. A women's group that makes handmade scarves, in the old museum, and weaves scarves to order (material, style, colour) if asked early: Centre ValBio's 'Visiting Centre ValBio' page (stonybrook.edu, checked 18 Nov 2026). The name means 'transformation'; a cooperative of mainly women in the heart of Ranomafana, weaving cotton, sisal and raffia in the Malagasy tradition: a Facebook post 'Famiova, la coopérative qui fait vivre l'art du tissage à Ranomafana' (checked 18 Nov 2026). Silk: a Google Maps review ('silk and cotton fabrics'). Map pin from Google Maps' own listing, 'Coopérative Famiova Ranomafana' (weaving mill, PFQ3+RJG, checked 18 Nov 2026). Scarves 'around 50,000 Ar' is from Kyle's notes of 18 Nov 2026, which cite an Instagram reel; Centre ValBio's page gives no price, so it is a tip, not the price line. Kyle's notes also say Centre ValBio reported in July 2026 that the group was back at work with new looms, and a land blessing in October 2026; not checked, so not on the site. The honey (Miel de Niaouli by Tian'Soa) and soap (Soa Be) are other producers' goods on sale in the shop. No hours or contacts known.",
    gallery: [
      { src: "images/famiova-weaver-at-loom.jpg", alt: "A Famiova weaver at a wooden hand loom strung with turquoise and maroon stripes, in front of shelves of woven scarves and bags" },
      { src: "images/famiova-weaver-close.jpg", alt: "A Famiova weaver passing the thread through the warp, with scarves hanging on the shelves behind her" },
      { src: "images/famiova-loom-and-shop.jpg", alt: "A loom strung with black, pink and green thread, facing the shop's tote bags, sandals, baskets and woven bags" },
      { src: "images/famiova-shop-table.jpg", alt: "Handmade soaps and embroidered pieces in woven baskets on a table, under a wall of striped scarves, at Famiova" },
      { src: "images/famiova-soaps.jpg", alt: "Soa Be honey and rosemary soaps in a woven basket, for sale at Famiova" },
      { src: "images/famiova-honey.jpg", alt: "Three bottles of niaouli honey on a wooden shelf, for sale at Famiova" }
    ],
    desc: "A women's weaving cooperative in the centre of Ranomafana village, in the old museum. At wooden hand looms, the weavers turn cotton, silk, sisal and raffia into scarves and cloth in the Malagasy weaving tradition, and you can watch them work and buy straight from the cooperative. Famiova means “transformation”: of raw fibre into cloth, and of the lives of the women who weave it. The shop also sells Ranomafana tote bags, baskets, leather sandals, honey and handmade soap.",
    tips: ["Scarves can be woven to order (material, style, colour): ask well ahead", "Scarves have sold for around 50,000 Ar — ask for today's prices", "Ask before photographing the weavers", "Bring small Ariary notes"],
    contact: { phone: "", email: "", website: "", social: "" }
  },
  {
    slug: "park-entrance-craft-shop",
    name: "Park Entrance Craft Shop",
    category: "Market",
    price: "Free to browse",
    rating: "—",
    duration: "15–30 minutes",
    status: "open",
    img: "images/park-entrance-craft-shop-goods.jpg",
    verified: true,
    photoNeeded: false,
    sourceNote: "Photos from Kyle, received 19 Oct 2026; he confirmed it is a local shop by the park entrance, not Varibolo's shop. What it sells is described from the photos only. Its name, prices and opening hours are not known yet.",
    gallery: [
      { src: "images/park-entrance-craft-shop-goods.jpg", alt: "Vanilla, jars of honey, polished stones and woven bags for sale at the craft shop by the park entrance" },
      { src: "images/park-entrance-craft-shop-front.jpg", alt: "The open front of the craft shop by the park entrance, with the shopkeeper by the door" }
    ],
    desc: "A small local shop by the park entrance, selling Malagasy vanilla, jars of honey, polished stones, woven bags and baskets, and lemur paintings.",
    tips: ["Right by the park entrance — easy to combine with a circuit and a visit to Studio oloNala", "Bring small Ariary notes"],
    contact: { phone: "", email: "", website: "", social: "" }
  },
  {
    slug: "namorona-farm",
    name: "Namorona Farm",
    category: "Farm visit",
    price: "Ask the farm for tour, workshop, meal and bungalow prices",
    rating: "\u2014",
    duration: "",
    status: "open",
    img: "images/namorona-farm-team.jpg",
    verified: true,
    photoNeeded: false,
    asOf: "2026-11",
    mapPin: "-21.264826,47.462889",   // Kyle's Google Maps pin for the farm (1 Nov 2026); a name search finds nothing
    sourceNote: "Added 1 Nov 2026 at Kyle's request (he wrote 'namorana farm'; the gate sign and the flier spell it Namorona Farm), with his 20 photos of the same visit (used as received). Every detail comes from the farm's own flier and activity list on its noticeboard (photo namorona-farm-noticeboards.jpg): the services (restaurant 'farm to table'; wooden bungalows and camping; guided farm visits of the beehives, poultry, pond, vegetable gardens, cash crops and agroforestry; workshops: fruit picking, cooking class, processing; direct sale of fresh organic produce; cultural activities), who it welcomes, its place ('1Km de Ranomafana vers l'EST'), the two numbers (034 56 907 95, marked WhatsApp, and 033 11 803 64), the Facebook name 'Namorona FARM' and namorona.farm@gmail.com (read from the photo: confirm the dot). The rabbits and cattle are on its activity list and in the photos. The visitor rules are from the sign at the gate to the fields. No prices or opening hours are on the flier: ask the farm. Map pin from Kyle's own Google Maps link to the farm (maps.app.goo.gl/wSHDGqGoZE5RnuNH9, 1 Nov 2026), about 0.9 km east-south-east of the village marketplace, which fits the flier's '1 km east of Ranomafana'; Google Maps has no listing for the farm, so a name search finds nothing.",
    desc: "A working farm 1 km east of Ranomafana, open to visitors. Guided tours of the farm take in the vegetable gardens, cash crops and agroforestry, the beehives, the chicken run and the fish pond, with rabbits and cattle too. There are workshops (fruit picking, a cooking class, turning the harvest into food that keeps), a farm-to-table restaurant, wooden bungalows and camping, fresh organic produce for sale, and cultural activities. Families, couples, retirees, school groups and other groups are welcome.",
    tips: ["1 km east of Ranomafana village", "Call or WhatsApp ahead to book a tour, a workshop or a meal", "The farm's rules: stay on the marked paths, don't wander off alone, and ask before picking or eating anything", "Wash your hands before you leave the farm"],
    gallery: [
      { src: "images/namorona-farm-team.jpg", alt: "The Namorona Farm team at the farm gate, under its sign" },
      { src: "images/namorona-farm-guide-rules.jpg", alt: "A farm guide beside the visitor rules at the gate to the fields, under a lychee tree, Namorona Farm" },
      { src: "images/namorona-farm-vegetable-garden.jpg", alt: "Stone steps down to the vegetable garden, with a labelled bed of parsley, Namorona Farm" },
      { src: "images/namorona-farm-dining-shelter.jpg", alt: "The open-sided wooden shelter with tables, beside the path into the fields, Namorona Farm" },
      { src: "images/namorona-farm-snack-table.jpg", alt: "A table laid for visitors with juice, leaf-wrapped parcels, fried snacks and a flask, Namorona Farm" },
      { src: "images/namorona-farm-terraced-fields.jpg", alt: "Terraced fields below a forested hill with a bare rock face, Namorona Farm" },
      { src: "images/namorona-farm-vegetable-beds.jpg", alt: "A path between a wooden rail and rows of young vegetables, with banana plants alongside, Namorona Farm" },
      { src: "images/namorona-farm-agroforestry.jpg", alt: "Banana plants and young trees growing together, Namorona Farm" },
      { src: "images/namorona-farm-banana-plantation.jpg", alt: "Rows of banana plants on the hillside, Namorona Farm" },
      { src: "images/namorona-farm-fish-pond.jpg", alt: "The “Pisciculture” (fish farming) sign on a bamboo fence in front of the fish pond, Namorona Farm" },
      { src: "images/namorona-farm-tree-nursery.jpg", alt: "Seedlings growing in black bags at the farm's nursery, Namorona Farm" },
      { src: "images/namorona-farm-fodder-crops.jpg", alt: "Papaya trees and a freshly dug plot marked “Culture fourragère” (fodder crops), Namorona Farm" },
      { src: "images/namorona-farm-compost.jpg", alt: "A member of the farm team at the compost shelter, “Zone de compostage”, Namorona Farm" },
      { src: "images/namorona-farm-compost-worms.jpg", alt: "A hand turning dark compost full of worms and sprouting seeds, Namorona Farm" },
      { src: "images/namorona-farm-games-area.jpg", alt: "A table-football game under a wooden shelter, and a garden table with a parasol, Namorona Farm" },
      { src: "images/namorona-farm-chickens.jpg", alt: "Chickens and chicks in their fenced run, Namorona Farm" },
      { src: "images/namorona-farm-rabbits.jpg", alt: "The “Elevage lapins” (rabbit farming) sign by the path to the raised wooden livestock shed, Namorona Farm" },
      { src: "images/namorona-farm-cattle.jpg", alt: "Two cattle in their wooden stall, seen through the fence, Namorona Farm" },
      { src: "images/namorona-farm-washrooms.jpg", alt: "The visitors' washroom block, with toilets, showers and a basin, Namorona Farm" },
      { src: "images/namorona-farm-noticeboards.jpg", alt: "The farm's noticeboards: its flier, the list of activities and a site plan, Namorona Farm" }
    ],
    contact: { phone: "+261 34 56 907 95 / +261 33 11 803 64", whatsapp: "+261 34 56 907 95", email: "namorona.farm@gmail.com", website: "", social: "", note: "Facebook: Namorona FARM. The first number takes WhatsApp." }
  }
];

/* ------------------------------------------------------- 4. ITINERARIES */
const itineraryData = [
  {
    slug: "one-day-highlights",
    badge: "1-day highlights",
    title: "Rainforest & Thermal Bath Day",
    days: 1,
    level: "Easy",
    bestFor: "First visit, tight schedule, RN25 road-trippers",
    parkTicket: "Yes",
    costs: ["park", "guide:Talatakely", "do:station-thermale", "?do:night-walk", "?do:voi-mitsinjo"],
    desc: "The classic single day: mid-morning lemur tracking on the Talatakely circuit, lunch in the village, and an afternoon soak in the thermal pool.",
    stops: [
      "08:00 — Talatakely circuit with a certified guide (book the night before; the park opens at 07:00)",
      "12:30 — Lunch at Chez Gaspard or the park entrance restaurant",
      "14:30 — Station Thermale public pool",
      "18:30 — Optional night walk, on the forest edge or with the community guides of VOI Mitsinjo Reserve (arrange it ahead; you need a car)"
    ]
  },
  {
    slug: "two-day-classic",
    badge: "2-day classic",
    title: "Ranomafana in Two (2) Days",
    days: 2,
    level: "Moderate",
    bestFor: "Most visitors — the recommended minimum stay",
    desc: "One (1) short circuit and one (1) deeper into primary forest, then an afternoon in a reserve run by its own village, with the arboretum, a night walk and the thermal springs around them.",
    parkTicket: "Yes, both days",
    costs: ["park", "park", "guide:Talatakely", "guide:Vatoharanana", "do:ranomafana-arboretum", "do:night-walk", "do:voi-mitsinjo", "do:hotel-thermal-pools"],
    stops: [
      "Day 1 am — Talatakely circuit",
      "Day 1 pm — Ranomafana Arboretum",
      "Day 1 evening — Guided night walk",
      "Day 2 morning — Vatoharanana circuit into primary forest (3–4 hrs)",
      "Day 2 afternoon — VOI Mitsinjo Reserve with a community guide: the twin waterfall is a 30-minute walk from Ambatolahy village, near the park entrance (call ahead)",
      "Day 2 evening — A soak in Hotel Thermal’s hot-spring pools (book ahead), then dinner at Grenat or Setam Lodge"
    ]
  },
  {
    slug: "three-day-deep",
    badge: "3-day immersion",
    title: "Deep Rainforest & Community",
    days: 3,
    level: "Demanding",
    bestFor: "Photographers, naturalists, slow travellers",
    parkTicket: "Yes, days 1–2",
    costs: ["park", "park", "guide:Talatakely", "guide:Valohoaka", "do:centre-valbio-tour", "do:voi-ambohimagneva", "guide:voi-ambohimagneva/Cascade", "?do:namorona-kayaking"],
    desc: "Three (3) days lets you reach the quieter forest, walk in a reserve run by its own village, meet the people doing the conservation work, and still have a rest afternoon.",
    stops: [
      "Day 1 — Talatakely circuit, then Centre ValBio campus tour (arrange a day ahead)",
      "Day 2 — The Valohoaka trek (5–7 hrs), or the two (2)-day Vohiparara route to the sacred lake",
      "Day 3 am — Ambohimagneva Community Reserve: the three (3)-hour Cascade–EVA circuit with a community guide (about 3 km from town on foot; call ahead)",
      "Day 3 pm — Studio oloNala and the village artisan market, or Cascade Andriamamovoka or Namorona kayaking"
    ]
  },
  {
    slug: "birders-two-day",
    badge: "Birding",
    title: "Birders' Two (2) Days",
    days: 2,
    level: "Moderate",
    bestFor: "Serious birders — ask for a birding specialist guide (220,000 Ar)",
    parkTicket: "Yes, both days",
    costs: ["park", "park", "specialist", "specialist"],
    desc: "Ranomafana holds most of the eastern rainforest endemics. Two (2) days on the higher circuits gives you a realistic shot at the ground-rollers and asities.",
    stops: [
      "Day 1 — Vohiparara circuit from opening time (07:00), higher-altitude forest",
      "Day 1 pm — Marsh and forest-edge birding near the park boundary",
      "Day 2 — Sahamalaotra / long circuit with the same guide",
      "Both evenings — Early nights, to be at the gate when it opens"
    ]
  },
  {
    slug: "half-day-no-park",
    badge: "Half day · no park ticket",
    title: "Village, Falls & Springs",
    days: 0.5,
    level: "Easy",
    bestFor: "Travellers passing through, or a rest day between circuits",
    parkTicket: "Not needed",
    costs: ["do:station-thermale", "?do:voi-ambohimagneva", "?guide:voi-ambohimagneva/Picnic", "?do:night-walk", "?do:voi-mitsinjo"],
    desc: "The things to do in Ranomafana that need no park ticket, with a village-run reserve if you want a guided forest walk: a good option if you arrive late or leave early.",
    stops: [
      "Morning — Jirama waterfall walk, upriver from the public pool, or the two (2)-hour Picnic circuit at Ambohimagneva Community Reserve with a community guide (about 3 km from town on foot; call ahead)",
      "Midday — Lunch at Manja or Coin d'or",
      "Afternoon — Station Thermale pool and Studio oloNala",
      "Evening — Night walk on the forest edge, or with the community guides of VOI Mitsinjo Reserve (no park ticket, but you need a car)"
    ]
  },
  {
    slug: "family-day",
    badge: "Family friendly",
    title: "A Day With Children",
    days: 1,
    level: "Easy",
    bestFor: "Families with children who won't manage a six (6)-hour circuit",
    parkTicket: "Yes",
    costs: ["park", "guide:Talatakely", "do:ranomafana-arboretum", "do:station-thermale", "do:night-walk", "?do:voi-mitsinjo"],
    desc: "Short walks, warm water, and animals you can actually count on seeing, sequenced so nobody is hiking through the hottest part of the day.",
    stops: [
      "08:00 — Short Talatakely loop (ask the guide for the two (2)-hour version)",
      "11:00 — Ranomafana Arboretum (feed a chameleon)",
      "13:00 — Thermal pool",
      "18:30 — Night walk on the forest edge — the chameleons are the winner with kids. VOI Mitsinjo Reserve runs guided night walks too (call ahead)"
    ]
  }
];

/* ----------------------------------------------------------- 5. EVENTS */
const eventData = [
  {
    slug: "artisan-market",
    title: "Weekly Village Artisan Market",
    dayBadge: "SAT",
    monthBadge: "Weekly",
    whenLabel: "Every Saturday · Ranomafana centre",
    recurring: true,
    verified: false,
    desc: "Handwoven basketry, woodcarvings, embroidery and local spices from producers around Ranomafana.",
    date: null
  },
  {
    slug: "cvb-conservation-series",
    title: "Centre ValBio Conservation Series",
    dayBadge: "WED",
    monthBadge: "Weekly",
    whenLabel: "Wednesday evenings · Centre ValBio campus",
    recurring: true,
    verified: false,
    desc: "Presentations on wildlife field research, reforestation and local ecology. Confirm with the campus before turning up.",
    date: null
  },
  {
    slug: "alahamady-be",
    title: "Alahamady Be — Malagasy New Year",
    dayBadge: "MAR",
    monthBadge: "Annual",
    whenLabel: "March · nationwide",
    recurring: true,
    months: [3],
    verified: true,
    desc: "The traditional Malagasy new year, marked with family ceremonies, drumming and communal meals.",
    date: null
  },
  {
    slug: "santabary",
    title: "Santabary — First Rice Harvest",
    dayBadge: "APR",
    monthBadge: "Annual",
    whenLabel: "April–May · highland villages",
    recurring: true,
    months: [4, 5],
    verified: true,
    desc: "The celebration of the first rice of the season, with church services and communal feasts across the surrounding countryside.",
    date: null
  },
  {
    // Announced by the estate (WhatsApp, 19 Dec 2026): "au mois d'avril",
    // read as April 2027. A one-off: remove it once the bungalows are open, and add them to
    // stayData then.
    slug: "mahakajy-ecolodge-opening",
    title: "Mahakajy Ecolodge Bungalows Open",
    dayBadge: "APR",
    monthBadge: "2027",
    whenLabel: "April 2027 · Domaine de Mahakajy, 9 km east of Ranomafana",
    recurring: false,
    months: [4],
    verified: true,
    desc: "Very soon, in April, the Domaine de Mahakajy opens its ecolodge bungalows on its forest estate. For information and bookings, call +261 34 43 972 13.",
    date: null
  },
  {
    slug: "fete-de-la-musique",
    title: "Fête de la Musique",
    dayBadge: "21",
    monthBadge: "JUN",
    whenLabel: "21 June · nationwide",
    recurring: true,
    months: [6],
    verified: true,
    desc: "Live music in bars, courtyards and public spaces across Madagascar.",
    date: "2027-06-21"
  },
  {
    slug: "independence-day",
    title: "Independence Day — Fetin'ny 26 Jiona",
    dayBadge: "26",
    monthBadge: "JUN",
    whenLabel: "26 June · nationwide",
    recurring: true,
    months: [6],
    verified: true,
    desc: "Madagascar's national day. Expect parades, lantern processions the night before, and most businesses closed.",
    date: "2027-06-26"
  },
  {
    slug: "famadihana-season",
    title: "Famadihana Season",
    dayBadge: "JUN",
    monthBadge: "–SEP",
    whenLabel: "June–September · highland families",
    recurring: true,
    months: [6, 7, 8, 9],
    verified: true,
    desc: "The highland ancestral turning-of-the-bones ceremonies. These are private family occasions — attend only by genuine invitation.",
    date: null
  },
  {
    // From the banners in Kyle's photos and drone footage of the day (sent 16 Nov 2026):
    // "Trail Ranomafana", 20 km, PCDT-R. Whether it runs again, and when, is not known yet,
    // so it is verified: false and stays off the home page and When to visit. Kyle, 16 Nov
    // 2026: a 2027 edition, dates to be confirmed. `months` only sorts it (the 2026 trail
    // was in August); when the date is set, put it in `date` and the badges.
    slug: "trail-ranomafana",
    title: "Trail Ranomafana 2027",
    dayBadge: "2027",
    monthBadge: "TBC",
    whenLabel: "2027 · dates to be confirmed · organised by PCDT-R",
    recurring: true,
    months: [8],
    verified: false,
    desc: "A trail through the forest and hills around Ranomafana for runners and walkers, organised by PCDT-R, the town's tourism platform. The 2027 dates are still to be confirmed. The 2026 trail, 20 km on 30 August, is in the TV report, photos and drone film further down this page.",
    date: null
  },
  {
    slug: "world-lemur-festival",
    title: "World Lemur Festival",
    dayBadge: "30",
    monthBadge: "OCT",
    whenLabel: "Friday 30 October 2026 · park and village events",
    recurring: true,
    months: [10],
    verified: true,
    desc: "World Lemur Day, marked around Ranomafana with school programmes, guided walks and conservation events led by local organisations.",
    date: "2026-10-30"
  }
];

/* ------------------------------------------------------------- 6. BLOG */
const blogData = [
  {
    slug: "golden-bamboo-lemur",
    title: "Spotting the Golden Bamboo Lemur",
    category: "Wildlife",
    status: "published",
    img: "images/ranomafana-national-park-lemur-bamboo.jpg",
    excerpt: "The species that saved this forest. Where it lives, when it feeds, and how to give yourself a real chance of seeing one.",
    sample: true,
    body: [
      "In 1986 a lemur nobody had described before was found in the forests above Ranomafana: the golden bamboo lemur. Its discovery is the reason this forest is protected. Ranomafana became Madagascar’s fourth national park in 1991, and a UNESCO World Heritage Site in 2007.",
      "The golden bamboo lemur is critically endangered, and, as its name says, it lives on bamboo. That tells you where to look.",
      "## Where it lives",
      "The Talatakely circuit, the park’s main trail, passes through bamboo forest that is home to groups of golden and greater bamboo lemurs. It takes two to four hours, on a mix of clear paths and rougher cuts through the forest, with some steep climbs and descents.",
      "## When it feeds",
      "The park opens at 07:00. Mid-morning, when the lemurs are awake and settling in to feed, is usually the best time to go in.",
      "## Giving yourself a real chance",
      "Go with a certified guide (international visitors must) and tell them this is the species you most want to see. Animal spotters work the forest and phone your guide when they find lemurs, so you can walk straight to them. A Talatakely walk costs 90,000 Ar per group for the guide, plus park entry."
    ]
  },
  {
    slug: "what-park-fees-cover",
    title: "What Your Park Fees Actually Pay For",
    category: "Practical",
    status: "draft",
    img: "images/ranomafana-national-park-trail.jpg",
    excerpt: "Entry, the community tax and the guide fee are three (3) separate payments, and each goes somewhere different.",
    sample: true,
    body: [
      "A day in Ranomafana National Park involves three (3) separate payments, all in Ariary cash: the entry ticket, a community fee, and your guide.",
      "## The three (3) payments",
      "Entry is 55,000 Ar per adult per day, 25,000 Ar for children aged 5 to 12, and free under 5. Malagasy citizens pay 2,000 Ar (adults) and 500 Ar (children). The 5,000 Ar community fee is paid at its own booth. The guide fee is paid once per group and depends on the circuit: 90,000 Ar for Talatakely or Sahamalaotra, 120,000 Ar for Vatoharanana, 150,000 Ar for the Valohoaka trek, and 220,000 Ar for a specialist guide on any circuit.",
      "## Where the money goes",
      "Madagascar National Parks has managed the park since 1991. Income from entrance fees, guided tours and other park activities is often reinvested in maintaining the park, protecting its wildlife and supporting biodiversity research. MNP sends rangers on patrol, builds and maintains boundary markers, firebreaks and watchtowers, and employs local people as guides, escorts, porters, cooks and labourers.",
      "## Why it matters now",
      "Before the COVID-19 pandemic the park welcomed close to 19,000 international visitors a year. Since then it has been closer to 3,500."
    ]
  },
  {
    slug: "getting-to-ranomafana",
    title: "Getting to Ranomafana: The RN25 in Plain Terms",
    category: "Practical",
    status: "draft",
    img: "images/voi-ambohimagneva-valley-view.jpg",
    excerpt: "From Fianarantsoa, from Tana, by taxi-brousse or chartered car — real journey times and what the road is like.",
    sample: true,
    body: [
      "Ranomafana sits on the RN25 in south-east Madagascar, 412 km from Antananarivo and 65 km from Fianarantsoa. The only way in is by road, so the question is how much of the journey you want to manage yourself.",
      "## By coach, via Fianarantsoa",
      "Cotisse runs day and night coaches from Antananarivo to Fianarantsoa for 40,000 Ar; the drive takes about 12 hours. The daytime coach arrives after the last buses to Ranomafana, so stay the night (Zomatel and Hotel Vannie are close to the station) and take a regional taxi-brousse in the morning: 7,000 Ar, about two and a half hours.",
      "## Straight through the night",
      "Soatrans’ 13:30 coach to Manakara (65,000 Ar) passes Ranomafana at around 03:00, and you can get off there. Staying at Setam Lodge, Forêt Australe or Karibotel? Ask to be dropped outside your hotel.",
      "## By car or by air",
      "A car and driver from Antananarivo costs roughly US$100–300 and takes about 12 hours, stopping where you like: Antsirabe and Ambositra are popular breaks. A charter flight to Fianarantsoa takes about an hour, booked through a travel agency."
    ]
  },
  {
    slug: "when-to-visit",
    title: "When to Visit: Ranomafana Season by Season",
    category: "Practical",
    status: "draft",
    img: "images/voi-ambohimagneva-forest-view.jpg",
    excerpt: "Open all year, but not the same all year: warm, wet months, cooler and drier ones, and the sweet spots in between.",
    sample: true,
    body: [
      "Ranomafana National Park is open all year. What changes with the months is the rain, the cold, and which animals are easiest to find.",
      "## November to April: warm and wet",
      "Daytime temperatures sit around 26°C and it is humid, with highs above 28°C from November to February. About 80% of the year’s rain falls in these months, and January to March is cyclone season, when some days are too wet for the trails.",
      "## May to October: cooler and drier",
      "Days are around 22°C and nights can drop to 10°C. June to August is the cold season, when reptiles and some other animals are harder to find. Drier is relative here: it still rains.",
      "## The sweet spots",
      "April, May, September and November bring mild weather and less rain, with animals active again after the cold months. In October and November many lemurs have babies.",
      "Whatever the month, bring a rain shell and sturdy shoes."
    ]
  },
  {
    slug: "hiring-a-guide",
    title: "Hiring a Guide: What MNP Certification Means",
    category: "Practical",
    status: "draft",
    img: "images/cvb-researcher-guide.jpg",
    excerpt: "Guides are mandatory in the park. How the certification works, what a fair rate is, and how to ask for a specialist.",
    sample: true,
    body: [
      "Nobody walks Ranomafana National Park alone. A certified Madagascar National Parks guide is required for international visitors, and they are the reason you will actually see the animals.",
      "## Finding one",
      "Ask your hotel to arrange a guide, or turn up at the park and choose from the guides working that day. Guides can’t be booked online.",
      "## What it costs",
      "The guide fee is paid once per group, so it costs less each with more people: 90,000 Ar for Talatakely or Sahamalaotra, 120,000 Ar for Vatoharanana and 150,000 Ar for the Valohoaka trek. One guide takes a group of one to four; groups of five or more need at least two. Travelling solo? Ask the park office to pair you with other visitors.",
      "## Specialists",
      "Specialist guides know the park’s birds, plants, or reptiles and amphibians, and where to find them. They cost 220,000 Ar on any circuit. Birders should ask for one by name.",
      "Whoever you go with, tell them about your fitness and any worries: they will adapt the route to suit you."
    ]
  },
  {
    slug: "night-walk-etiquette",
    title: "Night Walk Etiquette",
    category: "Wildlife",
    status: "draft",
    img: "images/satanic-leaf-gecko.jpg",
    excerpt: "Red filters, flash discipline, and why crowding a mouse lemur costs you the sighting anyway.",
    sample: true,
    body: [
      "The park closes at 17:00, but the forest doesn’t. Night walks run along the RN25 at the forest edge, where brown mouse lemurs, chameleons, tree frogs and leaf-tailed geckos come out after dark.",
      "## Getting there",
      "Arrange a night walk with your daytime guide or your hotel. You will need a private car: taxi-brousses stop running regularly after dusk, and walking the road at night is not considered safe. Walks start around 18:30 and last about an hour; expect to pay about 40,000 Ar per person.",
      "## On the walk",
      "Bring a head torch with a red filter and wear long sleeves. Let your guide find the animals and show you where to look, keep your voice low, and give each animal space: a crowded mouse lemur simply disappears, and nobody sees it.",
      "Leaf-tailed geckos are the prize. They look exactly like dead leaves, so you will walk past one unless someone points it out."
    ]
  },
  {
    slug: "what-to-pack",
    title: "What to Pack for a Rainforest Circuit",
    category: "Practical",
    status: "draft",
    img: "images/voi-ambohimagneva-hiking-trail.jpg",
    excerpt: "Steep trails, rain in every season and a cash-only gate: what to bring.",
    sample: true,
    body: [
      "Ranomafana’s trails are steep, often wet, and a long way from a shop. Bring these:",
      "## For the forest",
      "A rain shell, in every season. Sturdy shoes, because the trails are steep and slippery when wet. Water, and on the long Valohoaka trek, lunch and two (2) litres.",
      "## For after dark",
      "A head torch with a red filter, and long sleeves, for the night walk.",
      "## For the hot springs",
      "Your own towel, and soap if you take a private bath: only hot and cold water are provided. Everyone in the public pool needs a swim cap, which you can buy at the entrance.",
      "## Money",
      "Ariary in cash, in small notes. The park takes cash only, and so do most lodges."
    ]
  },
  {
    slug: "malagasy-dishes",
    title: "Eating in Ranomafana: Dishes Worth Ordering",
    category: "Food",
    status: "draft",
    img: "images/grenat-hotel-restaurant.jpg",
    excerpt: "Rice at every meal, romazava on a cool evening, voanjobory and zebu steak: what to order and what it costs.",
    sample: true,
    body: [
      "Rice comes with almost every meal in Ranomafana, served with a laoka: the dish that goes alongside it. Here is where to start.",
      "## Worth ordering",
      "Romazava, the classic meat-and-greens broth, on a cool evening after the rain. Voanjobory, a stew of Bambara groundnuts: the one at Hotel Manja’s restaurant is exceptional. Zebu steak, at Grenat Hotel’s restaurant among others.",
      "## What things cost",
      "At a local hotely, a plate costs around 10,000–30,000 Ar. Hotel restaurants are mostly 12,000–35,000 Ar for a main, and the set dinners at Chez Gaspard and Setam Lodge are 65,000–70,000 Ar.",
      "Some lodge kitchens cook to order, so ask ahead if you are eating where you are not staying."
    ]
  },
  {
    slug: "thermal-springs-explained",
    title: "The Thermal Springs, Explained",
    category: "Culture",
    status: "draft",
    img: "images/station-thermale-pool.jpg",
    excerpt: "Ranomafana means 'hot water'. Why the springs don't smell of sulphur, and three (3) ways to get in.",
    sample: true,
    body: [
      "Ranomafana means “hot water” in Malagasy, and the village is named for its springs.",
      "## No sulphur smell",
      "The town sits above ancient geothermal vents. Their heat warms fresh water near the surface, rather than pumping hot water up from deep below, so the water you swim in has none of the sulphur smell of most hot springs.",
      "## Three ways in",
      "The public Station Thermale, across the Namorona from the football field, has an open-air pool and private bath rooms: 10,000 Ar each (residents 2,000 Ar). The pool is closed on Tuesdays. Massages are booked at the same ticket booth. For something closer to a familiar hot tub, Hotel Thermal, a separate business, rents three private hot-spring pools for 20,000 Ar per person, late evening included."
    ]
  },
  {
    slug: "how-voi-works",
    title: "Community Conservation: How a VOI Works",
    category: "Conservation",
    status: "draft",
    img: "images/voi-ambohimagneva-guide-adrien.jpg",
    excerpt: "Madagascar's GELOSE framework hands forest management to local associations. What that looks like on the ground near Ranomafana.",
    sample: true,
    body: [
      "A VOI is a local community association that has taken over the management of its forest from the state, under Madagascar’s community forest-management law, GELOSE. Around Ranomafana, two (2) VOIs welcome visitors.",
      "## VOI Mitsinjo, Ambatolahy",
      "Run by VOI Ambatolahy, this community-managed forest reserve offers day and night walks with community guides, and the fees go straight to the village rather than to the national park. No park ticket is needed.",
      "## Ambohimagneva Community Reserve",
      "Run by VOI An-tsaha Magneva Miray, a 75-hectare reserve bordering the national park, about 3 km from town on foot. Trails and a river waterfall are open to visitors, with guides certified by Madagascar National Parks and research links to Centre ValBio.",
      "Visiting a community reserve puts money directly into the hands of the people who look after the forest."
    ]
  }
];

/* ------------------------------------------------- 7. MUNICIPAL SERVICES */
/* Public services in Ranomafana, on the Municipal services pages: The Commune,
   Gendarmerie and Hospital, chosen by `section`. Only
   what the Commune itself has confirmed: never guess an office's hours or phone
   number (see CLAUDE.md, "Never invent contact details"). While this list is
   empty the page says the Commune's information is on its way. One row each:
   {
     slug: "civil-registry",            // short name, letters and hyphens
     section: "commune",                // which page: "commune", "gendarmerie", "hospital" or "post-office"
     title: "Civil registry",           // or { en: "…", fr: "…", de: "…", mg: "…" }
     desc: "Birth, marriage and death certificates.",   // text, or the same { en, fr, de, mg }
     where: "Town hall, ground floor",  // "" if unknown
     hours: "Mon–Fri 08:00–12:00",      // "" if unknown
     contact: { phone: "", email: "" },   // or phones: [{ label: "Mayor" (or { en, fr, de, mg }), number: "+261 …" }]
     sourceNote: "Who gave this, and when"
   } */
const municipalData = [
  {
    slug: "town-hall",
    section: "commune",
    title: {
      en: "Town hall (Lapan’ny Tanàna)",
      fr: "Mairie (Lapan’ny Tanàna)",
      de: "Rathaus (Lapan’ny Tanàna)",
      mg: "Lapan’ny Tanàna"
    },
    desc: {
      en: "The Commune of Ranomafana’s offices, behind the gate under the “Kaominina Mavitrika Ranomafana” sign. The main contact is the mayor; the deputy mayor can also help.",
      fr: "Les bureaux de la Commune de Ranomafana, derrière le portail, sous le panneau « Kaominina Mavitrika Ranomafana ». Le premier contact est le maire ; l’adjoint au maire peut aussi aider.",
      de: "Die Büros der Gemeinde Ranomafana, hinter dem Tor unter dem Schild „Kaominina Mavitrika Ranomafana“. Erster Ansprechpartner ist der Bürgermeister; auch der stellvertretende Bürgermeister hilft weiter.",
      mg: "Ny biraon’ny Kaominina Ranomafana, ao ambadiky ny vavahady eo ambanin’ny takelaka « Kaominina Mavitrika Ranomafana ». Ny Ben’ny Tanàna no tompon’andraikitra voalohany; afaka manampy ihany koa ny Lefitry ny Ben’ny Tanàna."
    },
    where: "",
    hours: {
      en: "Monday to Friday, 09:00–11:30 and 14:00–16:30",
      fr: "Du lundi au vendredi, 9 h – 11 h 30 et 14 h – 16 h 30",
      de: "Montag bis Freitag, 9:00–11:30 und 14:00–16:30 Uhr",
      mg: "Alatsinainy ka hatramin’ny Zoma, 9:00–11:30 sy 14:00–16:30"
    },
    contact: {
      phones: [
        { label: { en: "Mayor, Jose Rabemiafara", fr: "Maire, Jose Rabemiafara", de: "Bürgermeister Jose Rabemiafara", mg: "Ben’ny Tanàna, Jose Rabemiafara" }, number: "+261 32 91 327 11" },
        { label: { en: "Deputy mayor", fr: "Adjoint au maire", de: "Stellvertretender Bürgermeister", mg: "Lefitry ny Ben’ny Tanàna" }, number: "+261 34 90 404 60" }
      ],
      email: ""
    },
    sourceNote: "Kyle, 18 Nov 2026: the mayor and deputy mayor's numbers and the opening days and hours (he wrote the deputy's as +261 034 90 404 60; the 0 is dropped after +261). Photos of the town hall, Kyle, 18 Nov 2026."
  },
  {
    slug: "post-office",
    section: "post-office",
    title: {
      en: "Paositra Malagasy, Ranomafana Centre",
      fr: "Paositra Malagasy, Ranomafana Centre",
      de: "Paositra Malagasy, Ranomafana Centre",
      mg: "Paositra Malagasy, Ranomafana Centre"
    },
    desc: {
      en: "The national post office’s Ranomafana branch: the yellow-and-red building behind a white picket fence, under the Paositra Malagasy sign. It is a Western Union agent, and pays out Ria transfers too.",
      fr: "L’agence de Ranomafana de la poste nationale : le bâtiment jaune et rouge derrière une palissade blanche, sous le panneau Paositra Malagasy. Elle est agent Western Union et paie aussi les transferts Ria.",
      de: "Die Filiale der staatlichen Post in Ranomafana: das gelb-rote Gebäude hinter einem weißen Lattenzaun, unter dem Schild der Paositra Malagasy. Sie ist eine Western-Union-Stelle und zahlt auch Ria-Überweisungen aus.",
      mg: "Ny sampan’ny Paositra Malagasy ao Ranomafana: ilay trano mavo sy mena ao ambadiky ny fefy fotsy, eo ambanin’ny takelaka Paositra Malagasy. Mpiara-miasa amin’ny Western Union izy, ary mandoa ny vola alefa amin’ny Ria koa."
    },
    where: {
      en: "Ranomafana centre, in the village",
      fr: "Ranomafana centre, dans le village",
      de: "Ranomafana-Zentrum, im Ort",
      mg: "Ranomafana afovoany, ao an-tanàna"
    },
    mapPin: "-21.2598125,47.4552031",
    hours: "",
    contact: { phone: "+261 34 00 994 96", email: "" },
    sourceNote: "Kyle, 30 Nov 2026: photos of the office, its Western Union signs and its posters (Ria, Paositra Money, Paositra Rapida, international addressing), and the number handwritten for him as \"Paositra Malagasy Ranomafana Centre 034 00 994 96\". Hours not yet known. Originals in photo-originals/2026-11-30 Post office/. mapPin: Kyle's Google Maps link of 30 Nov 2026, Google's own place \"Post & telecommunication service of Ranomafana centre\"."
  },
  {
    slug: "gendarmerie-emergency",
    section: "gendarmerie",
    emergency: true, // drawn as one line: badge, text, "Call now" button (first number in phones)
    badge: "images/madagascar-64-years-badge.png",
    title: {
      en: "Gendarmerie emergency number: 119",
      fr: "Numéro d’urgence de la Gendarmerie : 119",
      de: "Notruf der Gendarmerie: 119",
      mg: "Laharana maika an’ny Zandarimariam-pirenena: 119"
    },
    desc: {
      en: "In an emergency, call the Gendarmerie on 119.",
      fr: "En cas d’urgence, appelez la Gendarmerie au 119.",
      de: "Im Notfall rufen Sie die Gendarmerie unter 119 an.",
      mg: "Raha misy maika, antsoy ny Zandarimariam-pirenena amin’ny 119."
    },
    where: "",
    hours: "",
    contact: {
      phones: [
        { label: { en: "Emergency", fr: "Urgence", de: "Notruf", mg: "Maika" }, number: "119" }
      ],
      email: ""
    },
    sourceNote: "Kyle, 2 Dec 2026: the emergency number 119. The badge he sent the same day, Madagascar's 64th independence anniversary emblem (1960–2024), is shown on the Gendarmerie page at his request (images/madagascar-64-years-badge.png); it is not the Gendarmerie's own logo."
  },
  {
    slug: "health-centre",
    section: "hospital",
    title: {
      en: "CSB II Ranomafana (health centre)",
      fr: "CSB II Ranomafana (centre de santé)",
      de: "CSB II Ranomafana (Gesundheitszentrum)",
      mg: "CSB II Ranomafana (toeram-pitsaboana)"
    },
    desc: {
      en: "Ranomafana’s public health centre, a Centre de Santé de Base Niveau II of the Ministry of Public Health (Ifanadiana district). Its site plan shows two (2) consulting rooms, a pharmacy, a delivery room and maternity ward, a children’s room, a vaccination room and a ward with beds. A notice on the door says the care given here is free (“Maimaimpoana ny asa atao ato”).",
      fr: "Le centre de santé public de Ranomafana, un Centre de Santé de Base Niveau II du ministère de la Santé publique (district d’Ifanadiana). Son plan montre deux salles de consultation, une pharmacie, une salle d’accouchement et une maternité, une salle de pédiatrie, une salle de vaccination et une salle d’hospitalisation. Un avis sur la porte indique que les soins y sont gratuits (« Maimaimpoana ny asa atao ato »).",
      de: "Das öffentliche Gesundheitszentrum von Ranomafana, ein Centre de Santé de Base Niveau II des Gesundheitsministeriums (Distrikt Ifanadiana). Sein Lageplan zeigt zwei Sprechzimmer, eine Apotheke, einen Kreißsaal mit Wöchnerinnenstation, einen Kinderraum, einen Impfraum und eine Station mit Betten. Ein Aushang an der Tür sagt, dass die Behandlung hier kostenlos ist („Maimaimpoana ny asa atao ato“).",
      mg: "Ny toeram-pitsaboana ho an’ny daholobe ao Ranomafana, Centre de Santé de Base Niveau II an’ny Ministeran’ny Fahasalamam-bahoaka (distrikan’i Ifanadiana). Ny drafitry ny toerana dia mampiseho efitra fizahana roa, fivarotam-panafody, efitra fiterahana sy fitsaboana reny, efitra ho an’ny ankizy, efitra fanaovam-baksiny ary efitra fandriana ho an’ny marary. Voalaza amin’ny taratasy eo am-baravarana fa « Maimaimpoana ny asa atao ato »."
    },
    where: {
      en: "In the village, through the gate under the “Centre de Santé de Base Niveau II Ranomafana” sign",
      fr: "Dans le village, par le portail sous le panneau « Centre de Santé de Base Niveau II Ranomafana »",
      de: "Im Ort, durch das Tor unter dem Schild „Centre de Santé de Base Niveau II Ranomafana“",
      mg: "Ao an-tanàna, miditra amin’ny vavahady eo ambanin’ny takelaka « Centre de Santé de Base Niveau II Ranomafana »"
    },
    hours: {
      en: "Patients: Monday to Friday, 08:00–16:00. Young people: Wednesdays, 14:00–16:00. Vaccinations: Thursday mornings, 08:00–12:00.",
      fr: "Patients : du lundi au vendredi, 8 h – 16 h. Jeunes : le mercredi, 14 h – 16 h. Vaccinations : le jeudi matin, 8 h – 12 h.",
      de: "Patienten: Montag bis Freitag, 8:00–16:00 Uhr. Jugendliche: mittwochs, 14:00–16:00 Uhr. Impfungen: donnerstags vormittags, 8:00–12:00 Uhr.",
      mg: "Marary: Alatsinainy ka hatramin’ny Zoma, 8:00–16:00. Tanora: isaky ny Alarobia, 14:00–16:00. Vaksiny: isaky ny Alakamisy maraina, 8:00–12:00."
    },
    mapPin: "-21.258156,47.455042",
    contact: { phone: "", email: "" },
    sourceNote: "mapPin: Kyle's Google Maps link of 2 Dec 2026. Kyle's photos of 2 Dec 2026: the signs (Ministère de la Santé Publique, Service de District de la Santé Publique Ifanadiana, CSB II Ranomafana \"Ami des jeunes\"), the door notices (patients Mon–Fri 08:00–16:00; young people Wednesdays 14:00–16:00; vaccinations Thursday mornings 08:00–12:00; \"Maimaimpoana ny asa atao ato\", the work done here is free) and the \"Plan de repérage\" site plan. No phone number yet. The polio campaign's handwritten contacts on one board are a campaign's, not the centre's, so they are not used. Originals in photo-originals/2026-12-02 Health centre/."
  }
];

/* --------------------------------------------------- 8. PUBLIC DOCUMENTS */
/* Files anyone can download, on the Documents pages (Ranomafana Development Plan,
   Investor information), chosen by `section`. (The Public documents page was
   removed on 8 Dec 2026.) Save the file in
   the documents/ folder (a PDF, as small as possible: connections here are
   slow) and add a row. npm run check fails if the file is missing. One row each:
   {
     slug: "camping-decree",
     title: "Camping decree",           // or { en, fr, de, mg }
     file: "documents/arrete-camping.pdf",
     category: "Decree",                // shown as a small label
     date: "2026-10",                   // year-month the document is dated
     language: "fr",                    // the document's own language: en, fr, de or mg
     section: "development-plan",       // which page lists it: "development-plan" or "investors"
     sourceNote: "Who provided it, and when"
   } */
const documentData = [
  {
    slug: "tourism-development-plan-2026-2030-en",
    title: { en: "Ranomafana Destination Tourism Development Plan 2026–2030 (English)", fr: "Plan de développement touristique de la destination Ranomafana 2026–2030 (anglais)", de: "Tourismus-Entwicklungsplan für Ranomafana 2026–2030 (Englisch)", mg: "Drafitra fampandrosoana ny fizahantany ao Ranomafana 2026–2030 (anglisy)" },
    file: "documents/ranomafana-tourism-development-plan-2026-2030-en.pdf",
    category: { en: "Development plan", fr: "Plan de développement", de: "Entwicklungsplan", mg: "Drafitra fampandrosoana" },
    date: "2025-09",
    language: "en",
    section: "development-plan",
    sourceNote: "Kyle, 8 Dec 2026: 'PDT Ranomana English.docx', converted to PDF with Word. A machine translation of the French (its first page carries the translator's banner). Dated from the file's own properties (10 Sep 2025)."
  },
  {
    slug: "plan-developpement-touristique-2026-2030-fr",
    title: { en: "Ranomafana Destination Tourism Development Plan 2026–2030 (French)", fr: "Plan de développement touristique de la destination Ranomafana 2026–2030", de: "Tourismus-Entwicklungsplan für Ranomafana 2026–2030 (Französisch)", mg: "Drafitra fampandrosoana ny fizahantany ao Ranomafana 2026–2030 (frantsay)" },
    file: "documents/plan-developpement-touristique-ranomafana-2026-2030-fr.pdf",
    category: { en: "Development plan", fr: "Plan de développement", de: "Entwicklungsplan", mg: "Drafitra fampandrosoana" },
    date: "2025-09",
    language: "fr",
    section: "development-plan",
    sourceNote: "Kyle, 8 Dec 2026: 'PDT Ranomafana French.docx', converted to PDF with Word. Dated from the file's own properties (10 Sep 2025)."
  }
];

/* Expose everything as one object too, for anything that prefers a namespace
   (a future CMS import, a build script, or a second page). */
const RANOMAFANA_DATA = {
  stays: stayData,
  eat: eatData,
  do: doData,
  itineraries: itineraryData,
  events: eventData,
  blog: blogData,
  municipal: municipalData,
  documents: documentData,
  social: SOCIAL_LINKS,
  partners: PARTNER_LOGOS
};
if (typeof window !== "undefined") window.RANOMAFANA_DATA = RANOMAFANA_DATA;
if (typeof module !== "undefined" && module.exports) module.exports = RANOMAFANA_DATA;
