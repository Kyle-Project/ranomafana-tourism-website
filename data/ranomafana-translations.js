/* =========================================================================
   Ranomafana — listing text in French, German and Malagasy
   -------------------------------------------------------------------------
   index.html loads this after ranomafana-data.js. When a visitor picks
   Français, Deutsch or Malagasy, each listing's text below replaces the
   English from the data file. Interface text (buttons, headings, page text)
   is not here: it lives in the translations dictionary in index.html.

   LISTING_TRANSLATIONS[collection][slug][field] = { en, fr, de, mg }

   "en" is the English the translation was made from. If the English in
   ranomafana-data.js changes (a new price, say), it no longer matches, and
   the site shows the new English in every language until the translations
   are updated. npm run check lists any field in that state. To update one,
   copy the new English into "en" and rewrite fr, de and mg to match.

   A listing or field with no entry here simply shows its English.
   The Malagasy was written without a native speaker and should be checked.
   ========================================================================= */

const LISTING_TRANSLATIONS = {
  "stays": {
    "centre-valbio": {
      "desc": {
        "en": "Modern research-station lodging beside Ranomafana National Park: 48 dorm beds (quad and six (6)-bed rooms) plus 3 en-suite private rooms, Starlink Wi-Fi, and three (3)-course meals. All visits arranged at least one (1) day in advance.",
        "fr": "Hébergement moderne de station de recherche, à côté du parc national de Ranomafana : 48 lits en dortoir (chambres de quatre (4) et de six (6)) et 3 chambres privées avec salle de bain, Wi-Fi Starlink et repas de trois (3) plats. Toutes les visites se réservent au moins un (1) jour à l’avance.",
        "de": "Moderne Unterkunft einer Forschungsstation direkt am Nationalpark Ranomafana: 48 Schlafsaalbetten (Vier- und Sechsbettzimmer) und 3 Privatzimmer mit eigenem Bad, Starlink-WLAN und Drei (3)-Gänge-Menüs. Alle Besuche mindestens einen (1) Tag im Voraus vereinbaren.",
        "mg": "Toeram-pandraisana vahiny maoderina ao amin'ny foibem-pikarohana, eo akaikin'ny valan-javaboahary Ranomafana: fandriana 48 ao amin'ny efitrano iombonana (efitrano efatra (4) sy enina (6) olona) ary efitrano manokana 3 misy efitra fandroana, Wi-Fi Starlink, ary sakafo misy lovia telo (3). Tsy maintsy alahatra iray (1) andro mialoha farafahakeliny ny fitsidihana rehetra."
      },
      "price": {
        "en": "Contact for research / guest rates",
        "fr": "Nous contacter pour les tarifs chercheurs / visiteurs",
        "de": "Preise für Forschende / Gäste auf Anfrage",
        "mg": "Mifandraisa aminay ho an'ny saran'ny mpikaroka / vahiny"
      },
      "contact.note": {
        "en": "US office +1 (631) 632-3273. Arrange all tours and stays one (1) day ahead.",
        "fr": "Bureau aux États-Unis : +1 (631) 632-3273. Réservez visites et séjours un (1) jour à l’avance.",
        "de": "Büro in den USA: +1 (631) 632-3273. Touren und Aufenthalte einen (1) Tag im Voraus vereinbaren.",
        "mg": "Birao any Etazonia: +1 (631) 632-3273. Alaharo iray (1) andro mialoha ny fitsangatsanganana sy ny fijanonana rehetra."
      },
      "gallery[].alt": {
        "en": [
          "Aerial view of Centre ValBio",
          "The Centre ValBio buildings from the air, beside the road with the forest behind",
          "Tables on the terrace outside the conference room at dusk, Centre ValBio",
          "The Centre ValBio buildings lit up at nightfall, with the forest behind",
          "Four display drawers of pinned butterflies and moths, from blue-banded butterflies to large yellow moths with long tails, at Centre ValBio",
          "Visitors at the Centre ValBio entrance",
          "Community event at Centre ValBio",
          "Centre ValBio team",
          "Centre ValBio staff in green team shirts beside a Centre ValBio sign",
          "World Lemur Day with Centre ValBio: staff and guests with a ruffed lemur mascot"
        ],
        "fr": [
          "Centre ValBio vu du ciel",
          "Les bâtiments du Centre ValBio vus du ciel, au bord de la route, la forêt derrière",
          "Des tables sur la terrasse devant la salle de conférence, au crépuscule, Centre ValBio",
          "Les bâtiments du Centre ValBio éclairés à la tombée de la nuit, la forêt derrière",
          "Quatre tiroirs de collection de papillons et de papillons de nuit épinglés, des papillons à bandes bleues aux grands papillons jaunes à longues queues, au Centre ValBio",
          "Des visiteurs à l’entrée du Centre ValBio",
          "Un événement communautaire au Centre ValBio",
          "L’équipe du Centre ValBio",
          "Le personnel du Centre ValBio en polos verts, à côté d’un panneau du Centre ValBio",
          "La Journée mondiale des lémuriens avec le Centre ValBio : personnel et invités avec une mascotte de vari"
        ],
        "de": [
          "Centre ValBio aus der Luft",
          "Die Gebäude des Centre ValBio aus der Luft, an der Straße, dahinter der Wald",
          "Tische auf der Terrasse vor dem Konferenzraum in der Abenddämmerung, Centre ValBio",
          "Die Gebäude des Centre ValBio, beleuchtet bei Einbruch der Nacht, dahinter der Wald",
          "Vier Schaukästen mit aufgespießten Schmetterlingen und Nachtfaltern, von blau gebänderten Faltern bis zu großen gelben Faltern mit langen Schwänzen, im Centre ValBio",
          "Besucher am Eingang des Centre ValBio",
          "Gemeindeveranstaltung im Centre ValBio",
          "Das Team des Centre ValBio",
          "Mitarbeitende des Centre ValBio in grünen Teamshirts neben einem Centre-ValBio-Schild",
          "Welt-Lemuren-Tag mit dem Centre ValBio: Mitarbeitende und Gäste mit einem Vari-Maskottchen"
        ],
        "mg": [
          "Centre ValBio jerena avy eny ambony",
          "Ireo tranon'ny Centre ValBio jerena avy eny ambony, eo amoron-dalana, misy ala ao ambadika",
          "Latabatra eo amin'ny lavarangana eo anoloan'ny efitrano fivoriana, amin'ny takariva, Centre ValBio",
          "Ireo tranon'ny Centre ValBio mirehitra jiro rehefa alina, misy ala ao aoriany",
          "Vata fampisehoana efatra misy lolo voatsatoka maro karazana, manomboka amin'ny lolo misy tsipika manga ka hatramin'ny lolo mavo lehibe manana rambo lava, ao amin'ny Centre ValBio",
          "Mpitsidika eo amin'ny fidirana ao amin'ny Centre ValBio",
          "Hetsika iarahan'ny fiaraha-monina ao amin'ny Centre ValBio",
          "Ny ekipan'ny Centre ValBio",
          "Mpiasan'ny Centre ValBio manao akanjo maitso, eo akaikin'ny takelaka Centre ValBio",
          "Andro iraisam-pirenena ho an'ny gidro niaraka tamin'ny Centre ValBio: mpiasa sy vahiny miaraka amin'ny saribakoly varikandana"
        ]
      }
    },
    "setam-lodge": {
      "desc": {
        "en": "Twenty (20) bungalows on a ridge an 800 m walk from the park entrance, each looking out over the rainforest canopy, with private hot-water bathrooms and a 70-seat bar and restaurant. The largest and most established lodge in Ranomafana.",
        "fr": "Vingt (20) bungalows sur une crête, à 800 m à pied de l’entrée du parc, chacun avec vue sur la canopée, salle de bain privée avec eau chaude, et un bar-restaurant de 70 couverts. Le lodge le plus grand et le plus ancien de Ranomafana.",
        "de": "Zwanzig (20) Bungalows auf einem Bergrücken, 800 m zu Fuß vom Parkeingang, jeder mit Blick über das Blätterdach des Regenwalds, eigenem Bad mit Warmwasser und einem Bar-Restaurant mit 70 Plätzen. Die größte und etablierteste Lodge in Ranomafana.",
        "mg": "Bungalow roapolo (20) eo ambony havoana, 800 m an-tongotra avy amin'ny fidirana amin'ny valan-javaboahary, samy manana fijery ny tampon'ny ala mando, efitra fandroana manokana misy rano mafana, ary bar sy trano fisakafoana misy toerana 70. Ny lodge lehibe indrindra sady efa ela indrindra eto Ranomafana."
      },
      "price": {
        "en": "200,000–250,000 Ar / night",
        "fr": "200 000–250 000 Ar / nuit",
        "de": "200.000–250.000 Ar / Nacht",
        "mg": "200 000–250 000 Ar / alina"
      },
      "wifiNote": {
        "en": "In the restaurant",
        "fr": "Au restaurant",
        "de": "Im Restaurant",
        "mg": "Ao amin'ny trano fisakafoana"
      },
      "rooms": {
        "en": [
          { "type": "Single, double or twin", "price": "200,000 Ar" },
          { "type": "Family, for 3 people", "price": "225,000 Ar" },
          { "type": "Family, for 4 people", "price": "250,000 Ar" }
        ],
        "fr": [
          { "type": "Simple, double ou lits jumeaux", "price": "200 000 Ar" },
          { "type": "Familiale, pour 3 personnes", "price": "225 000 Ar" },
          { "type": "Familiale, pour 4 personnes", "price": "250 000 Ar" }
        ],
        "de": [
          { "type": "Einzel-, Doppel- oder Zweibettzimmer", "price": "200.000 Ar" },
          { "type": "Familienzimmer für 3 Personen", "price": "225.000 Ar" },
          { "type": "Familienzimmer für 4 Personen", "price": "250.000 Ar" }
        ],
        "mg": [
          { "type": "Olona iray, fandriana roa olona na fandriana kely roa", "price": "200 000 Ar" },
          { "type": "Fianakaviana, olona 3", "price": "225 000 Ar" },
          { "type": "Fianakaviana, olona 4", "price": "250 000 Ar" }
        ]
      },
      "meals": {
        "en": ["Breakfast: 40,000 Ar continental, 45,000 Ar American", "Lunch or dinner: 70,000 Ar set price"],
        "fr": [
          "Petit-déjeuner : 40 000 Ar continental, 45 000 Ar américain",
          "Déjeuner ou dîner : menu à 70 000 Ar"
        ],
        "de": [
          "Frühstück: 40.000 Ar kontinental, 45.000 Ar amerikanisch",
          "Mittag- oder Abendessen: Menü für 70.000 Ar"
        ],
        "mg": [
          "Sakafo maraina: 40 000 Ar kaontinantaly, 45 000 Ar amerikanina",
          "Sakafo antoandro na hariva: sakafo voalamina 70 000 Ar"
        ]
      },
      "features": {
        "en": ["An 800 m walk from the park entrance","Fan or heater in the rooms","Look for giraffe-necked weevils in the grounds"],
        "fr": ["À 800 m à pied de l’entrée du parc","Ventilateur ou chauffage dans les chambres","Cherchez les charançons girafes dans le jardin"],
        "de": ["800 m zu Fuß vom Parkeingang","Ventilator oder Heizung in den Zimmern","Halten Sie auf dem Gelände Ausschau nach Giraffenhalskäfern"],
        "mg": ["800 m an-tongotra avy amin'ny fidirana amin'ny valan-javaboahary","Vantilatera na fanafanana ao amin'ny efitrano","Tadiavo eny an-tokotany ireo voangory girafy"]
      },
      "contact.note": {
        "en": "Same number on WhatsApp. Reservations Monday–Friday, 08:00–17:00.",
        "fr": "Même numéro sur WhatsApp. Réservations du lundi au vendredi, 08:00–17:00.",
        "de": "Dieselbe Nummer auch über WhatsApp. Reservierungen Montag–Freitag, 08:00–17:00.",
        "mg": "Io ihany koa ny laharana WhatsApp. Famandrihana Alatsinainy–Zoma, 08:00–17:00."
      },
      "gallery[].alt": {
        "en": [
          "Bungalows on a green hillside below the rainforest at Setam Lodge",
          "Stone steps with a wooden handrail up to the bungalows at Setam Lodge",
          "A bungalow with carved shutters and flowers along the path at Setam Lodge",
          "A stone path past the bungalows at Setam Lodge",
          "A room with a mosquito net over the bed and its own bathroom at Setam Lodge",
          "A desk and framed photographs in a room at Setam Lodge",
          "A bathroom with a shower at Setam Lodge",
          "Forested hills seen from the terrace at Setam Lodge",
          "The wooden bar at Setam Lodge",
          "Woven bags and toy lemurs on a table in the dining room at Setam Lodge",
          "Terrace view at Setam Lodge"
        ],
        "fr": [
          "Setam Lodge : des bungalows sur une pente verte, sous la forêt tropicale",
          "Setam Lodge : des marches de pierre et une rampe en bois vers les bungalows",
          "Setam Lodge : un bungalow aux volets sculptés, des fleurs le long de l’allée",
          "Setam Lodge : une allée de pierre le long des bungalows",
          "Setam Lodge : une chambre avec moustiquaire et sa salle de bain",
          "Setam Lodge : un bureau et des photographies encadrées dans une chambre",
          "Setam Lodge : une salle de bain avec douche",
          "Setam Lodge : les collines boisées vues de la terrasse",
          "Setam Lodge : le bar en bois",
          "Setam Lodge : des sacs tressés et des lémuriens en peluche sur une table de la salle à manger",
          "Setam Lodge : la vue depuis la terrasse"
        ],
        "de": [
          "Setam Lodge: Bungalows an einem grünen Hang unterhalb des Regenwalds",
          "Setam Lodge: Steinstufen mit Holzgeländer hinauf zu den Bungalows",
          "Setam Lodge: ein Bungalow mit geschnitzten Fensterläden und Blumen am Weg",
          "Setam Lodge: ein Steinweg an den Bungalows entlang",
          "Setam Lodge: ein Zimmer mit Moskitonetz und eigenem Bad",
          "Setam Lodge: ein Schreibtisch und gerahmte Fotografien in einem Zimmer",
          "Setam Lodge: ein Bad mit Dusche",
          "Setam Lodge: bewaldete Hügel, von der Terrasse aus gesehen",
          "Setam Lodge: die Holzbar",
          "Setam Lodge: geflochtene Taschen und Stofflemuren auf einem Tisch im Speisesaal",
          "Setam Lodge: Blick von der Terrasse"
        ],
        "mg": [
          "Setam Lodge: bungalow eo amin'ny havoana maitso, eo ambanin'ny ala mando",
          "Setam Lodge: tohatra vato misy fihazonana hazo miakatra any amin'ireo bungalow",
          "Setam Lodge: bungalow misy varavarankely voasokitra sy voninkazo eo amoron-dalana",
          "Setam Lodge: lalana vato mandalo eo amin'ireo bungalow",
          "Setam Lodge: efitrano misy lay moka sy efitra fandroana manokana",
          "Setam Lodge: latabatra fanoratana sy sary misy rafitra ao amin'ny efitrano",
          "Setam Lodge: efitra fandroana misy douche",
          "Setam Lodge: ireo havoana misy ala jerena avy eo amin'ny terasy",
          "Setam Lodge: ny bar hazo",
          "Setam Lodge: kitapo natenona sy varika kilalao eo ambony latabatra ao amin'ny efitrano fisakafoana",
          "Setam Lodge: ny fijery avy eo amin'ny terasy"
        ]
      }
    },
    "foret-australe": {
      "desc": {
        "en": "Eco-lodge at Ambatolahy with rustic bungalows along the Namorona River near Ranomafana National Park, a private walking circuit, and lemurs in the hotel's own trees.",
        "fr": "Écolodge à Ambatolahy en pleine nature, avec des bungalows rustiques au bord de la Namorona près du parc national de Ranomafana, un circuit de promenade privé et des lémuriens dans les arbres de l’hôtel.",
        "de": "Öko-Lodge in Ambatolahy mitten in der Natur, mit rustikalen Bungalows am Fluss Namorona nahe dem Nationalpark Ranomafana, einem eigenen Rundweg und Lemuren in den Bäumen des Hotels.",
        "mg": "Eco-lodge ao Ambatolahy eo afovoan'ny zavaboary, misy bungalow tsotra eo amoron'ny renirano Namorona akaikin'ny valan-javaboahary Ranomafana, lalana fitsangatsanganana manokana, ary gidro eny amin'ireo hazon'ny hotely."
      },
      "price": {
        "en": "68,000–90,000 Ar / night",
        "fr": "68 000–90 000 Ar / nuit",
        "de": "68.000–90.000 Ar / Nacht",
        "mg": "68 000–90 000 Ar / alina"
      },
      "wifiNote": { "en": "In the rooms", "fr": "Dans les chambres", "de": "In den Zimmern", "mg": "Ao amin'ny efitrano" },
      "rooms": {
        "en": [
          { "type": "Bungalow, 1 double bed (1–2 guests)", "price": "68,000 Ar" },
          { "type": "Bungalow, 1 double + 1 single bed (up to 3 guests)", "price": "78,000 Ar" },
          { "type": "Bungalow, 1 double + 2 single beds (up to 4 guests)", "price": "90,000 Ar" }
        ],
        "fr": [
          { "type": "Bungalow, 1 lit double (1 ou 2 personnes)", "price": "68 000 Ar" },
          { "type": "Bungalow, 1 lit double + 1 lit simple (jusqu’à 3 personnes)", "price": "78 000 Ar" },
          { "type": "Bungalow, 1 lit double + 2 lits simples (jusqu’à 4 personnes)", "price": "90 000 Ar" }
        ],
        "de": [
          { "type": "Bungalow, 1 Doppelbett (1–2 Gäste)", "price": "68.000 Ar" },
          { "type": "Bungalow, 1 Doppelbett + 1 Einzelbett (bis zu 3 Gäste)", "price": "78.000 Ar" },
          { "type": "Bungalow, 1 Doppelbett + 2 Einzelbetten (bis zu 4 Gäste)", "price": "90.000 Ar" }
        ],
        "mg": [
          { "type": "Bungalow, fandriana roa olona 1 (olona 1–2)", "price": "68 000 Ar" },
          { "type": "Bungalow, fandriana roa olona 1 + fandriana kely 1 (hatramin'ny olona 3)", "price": "78 000 Ar" },
          { "type": "Bungalow, fandriana roa olona 1 + fandriana kely 2 (hatramin'ny olona 4)", "price": "90 000 Ar" }
        ]
      },
      "meals": {
        "en": ["Breakfast: 10,000 Ar", "Lunch or dinner: 20,000–25,000 Ar"],
        "fr": ["Petit-déjeuner : 10 000 Ar", "Déjeuner ou dîner : 20 000–25 000 Ar"],
        "de": ["Frühstück: 10.000 Ar", "Mittag- oder Abendessen: 20.000–25.000 Ar"],
        "mg": ["Sakafo maraina: 10 000 Ar", "Sakafo antoandro na hariva: 20 000–25 000 Ar"]
      },
      "features": {
        "en": ["Private bathroom and terrace in every bungalow", "Private walking circuit in the grounds", "Lemurs in the hotel's trees", "Contactless card payment (Visa, Mastercard, American Express, UnionPay)"],
        "fr": ["Salle de bain privée et terrasse dans chaque bungalow", "Circuit de promenade privé dans le domaine", "Des lémuriens dans les arbres de l’hôtel", "Paiement par carte sans contact (Visa, Mastercard, American Express, UnionPay)"],
        "de": ["Eigenes Bad und Terrasse in jedem Bungalow", "Eigener Rundweg auf dem Gelände", "Lemuren in den Bäumen des Hotels", "Kontaktlose Kartenzahlung (Visa, Mastercard, American Express, UnionPay)"],
        "mg": ["Trano fidiovana manokana sy terasy isaky ny bungalow", "Lalana fitsangatsanganana manokana ao an-tokotany", "Gidro eny amin'ireo hazon'ny hotely", "Fandoavam-bola amin'ny karatra tsy mila mikasika (Visa, Mastercard, American Express, UnionPay)"]
      },
      "contact.note": {
        "en": "Also austhotel309@gmail.com.",
        "fr": "Également austhotel309@gmail.com.",
        "de": "Auch austhotel309@gmail.com.",
        "mg": "Ary koa austhotel309@gmail.com."
      },
      "gallery[].alt": {
        "en": [
          "Thatched bungalows among the trees at Forêt Australe",
          "A stone path between red bungalows at Forêt Australe",
          "A stone path through the gardens at Forêt Australe",
          "A room with a double bed at Forêt Australe",
          "A shower and basin at Forêt Australe",
          "A basin and toilet at Forêt Australe",
          "Terrace tables outside reception at Forêt Australe",
          "The dining room at Forêt Australe",
          "The Forêt Australe signs on the road",
          "Forêt Australe exterior"
        ],
        "fr": [
          "Forêt Australe : des bungalows au toit de chaume parmi les arbres",
          "Forêt Australe : une allée de pierre entre les bungalows rouges",
          "Forêt Australe : une allée de pierre à travers les jardins",
          "Forêt Australe : une chambre avec un lit double",
          "Forêt Australe : une douche et un lavabo",
          "Forêt Australe : un lavabo et des toilettes",
          "Forêt Australe : les tables de la terrasse devant la réception",
          "Forêt Australe : la salle à manger",
          "Forêt Australe : les panneaux au bord de la route",
          "Forêt Australe : vue extérieure"
        ],
        "de": [
          "Forêt Australe: strohgedeckte Bungalows zwischen den Bäumen",
          "Forêt Australe: ein Steinweg zwischen roten Bungalows",
          "Forêt Australe: ein Steinweg durch die Gärten",
          "Forêt Australe: ein Zimmer mit Doppelbett",
          "Forêt Australe: Dusche und Waschbecken",
          "Forêt Australe: Waschbecken und Toilette",
          "Forêt Australe: Tische auf der Terrasse vor der Rezeption",
          "Forêt Australe: der Speisesaal",
          "Forêt Australe: die Schilder an der Straße",
          "Forêt Australe: Außenansicht"
        ],
        "mg": [
          "Forêt Australe: bungalow misy tafo bozaka eny anelanelan'ny hazo",
          "Forêt Australe: lalana vato eo anelanelan'ireo bungalow mena",
          "Forêt Australe: lalana vato mamakivaky ny zaridaina",
          "Forêt Australe: efitrano misy fandriana roa olona",
          "Forêt Australe: fandroana sy lavabo",
          "Forêt Australe: lavabo sy kabone",
          "Forêt Australe: latabatra eo amin'ny terasy manoloana ny fandraisana vahiny",
          "Forêt Australe: ny efitrano fisakafoana",
          "Forêt Australe: ireo takelaka eo amoron-dalana",
          "Forêt Australe: ny ivelany"
        ]
      }
    },
    "hotel-thermal": {
      "desc": {
        "en": "Three (3)-star hotel beside the thermal springs, run by Association Le Relais Madagascar. Twenty-one (21) air-conditioned rooms (2 single, 7 twin, 12 double) with hot water, satellite TV, Wi-Fi and safes, a 60-seat restaurant terrace, and three (3) private hot-spring tubs of its own, plus a spa, gym and bar.",
        "fr": "Hôtel trois (3) étoiles à côté des sources thermales, géré par l’Association Le Relais Madagascar. Vingt et une (21) chambres climatisées (2 simples, 7 à lits jumeaux, 12 doubles) avec eau chaude, télévision par satellite, Wi-Fi et coffre-fort, une terrasse-restaurant de 60 couverts et trois (3) bassins privés d’eau thermale, ainsi qu’un spa, une salle de sport et un bar.",
        "de": "Drei (3)-Sterne-Hotel neben den Thermalquellen, betrieben von der Association Le Relais Madagascar. Einundzwanzig (21) klimatisierte Zimmer (2 Einzel-, 7 Zweibett-, 12 Doppelzimmer) mit Warmwasser, Satelliten-TV, WLAN und Safe, eine Restaurantterrasse mit 60 Plätzen und drei (3) eigene Thermalbecken, dazu Spa, Fitnessraum und Bar.",
        "mg": "Hotely kintana telo (3) eo akaikin'ny loharano mafana, tantanan'ny Association Le Relais Madagascar. Efitrano 21 misy mpanamory rivotra (2 ho an'olona iray, 7 misy fandriana kely roa (2), 12 misy fandriana roa olona) misy rano mafana, fahitalavitra zanabolana, Wi-Fi ary kitapom-bola fiarovana, terasy fisakafoana misy toerana 60, ary dobo rano mafana manokana telo (3), miampy spa, efitrano fanatanjahantena ary bar."
      },
      "price": {
        "en": "270,000–350,000 Ar / night",
        "fr": "270 000–350 000 Ar / nuit",
        "de": "270.000–350.000 Ar / Nacht",
        "mg": "270 000–350 000 Ar / alina"
      },
      "wifiNote": { "en": "In the rooms", "fr": "Dans les chambres", "de": "In den Zimmern", "mg": "Ao amin'ny efitrano" },
      "rooms": {
        "en": [
          { "type": "Single", "price": "270,000 Ar low season · 300,000 Ar high season" },
          { "type": "Double or twin", "price": "300,000 Ar low season · 350,000 Ar high season" },
          { "type": "Extra bed", "price": "50,000 Ar" }
        ],
        "fr": [
          { "type": "Simple", "price": "270 000 Ar en basse saison · 300 000 Ar en haute saison" },
          {
            "type": "Double ou lits jumeaux",
            "price": "300 000 Ar en basse saison · 350 000 Ar en haute saison"
          },
          { "type": "Lit supplémentaire", "price": "50 000 Ar" }
        ],
        "de": [
          { "type": "Einzelzimmer", "price": "270.000 Ar Nebensaison · 300.000 Ar Hauptsaison" },
          {
            "type": "Doppel- oder Zweibettzimmer",
            "price": "300.000 Ar Nebensaison · 350.000 Ar Hauptsaison"
          },
          { "type": "Zusatzbett", "price": "50.000 Ar" }
        ],
        "mg": [
          {
            "type": "Olona iray",
            "price": "270 000 Ar amin'ny fotoana tsy be mpizahatany · 300 000 Ar amin'ny fotoana be mpizahatany"
          },
          {
            "type": "Fandriana roa olona na fandriana kely roa",
            "price": "300 000 Ar amin'ny fotoana tsy be mpizahatany · 350 000 Ar amin'ny fotoana be mpizahatany"
          },
          { "type": "Fandriana fanampiny", "price": "50 000 Ar" }
        ]
      },
      "features": {
        "en": [
          "Three (3) hot-spring tubs for up to 8 people each, open to non-residents by booking",
          "Spa with massages, and a gym",
          "Bar with a wide choice of rhum arrangé",
          "Nature walk and river access"
        ],
        "fr": [
          "Trois bassins d’eau thermale pour 8 personnes chacun, ouverts aux non-résidents sur réservation",
          "Spa avec massages, et salle de sport",
          "Bar avec un grand choix de rhums arrangés",
          "Sentier nature et accès à la rivière"
        ],
        "de": [
          "Drei Thermalbecken für je bis zu 8 Personen, nach Reservierung auch für externe Gäste",
          "Spa mit Massagen und ein Fitnessraum",
          "Bar mit großer Auswahl an Rhum arrangé",
          "Naturpfad und Zugang zum Fluss"
        ],
        "mg": [
          "Dobo rano mafana telo, samy ho an'olona 8 hatramin'ny farany, misokatra ho an'ny vahiny tsy mipetraka eo raha mamandrika",
          "Spa misy fanorana, ary efitrano fanatanjahantena",
          "Bar misy karazana rhum arrangé maro",
          "Lalana an'ala sy fidinana amin'ny renirano"
        ]
      },
      "ratesNote": {
        "en": "High season runs April to November.",
        "fr": "La haute saison va d’avril à novembre.",
        "de": "Die Hauptsaison dauert von April bis November.",
        "mg": "Manomboka amin'ny Aprily ka hatramin'ny Novambra ny fotoana be mpizahatany."
      },
      "contact.note": {
        "en": "63 km from Fianarantsoa.",
        "fr": "À 63 km de Fianarantsoa.",
        "de": "63 km von Fianarantsoa.",
        "mg": "63 km miala an'i Fianarantsoa."
      },
      "gallery[].alt": {
        "en": [
          "The drive up to Hotel Thermal's creeper-covered buildings, below forested hills",
          "Two of Hotel Thermal's stone room blocks, covered in creeper, above clipped hedges",
          "A small blue thermal basin in Hotel Thermal's garden, with a stone shower wall and forested hills behind",
          "A blue thermal basin beside a wooden sign reading \"Bassin Letchi\", at Hotel Thermal",
          "Aerial view of Hotel Thermal and the thermal complex",
          "Bedroom at Hotel Thermal",
          "Garden at Hotel Thermal"
        ],
        "fr": [
          "L’allée qui monte vers les bâtiments de l’Hotel Thermal couverts de lierre, sous les collines boisées",
          "Deux des bâtiments de chambres en pierre de l’Hotel Thermal, couverts de lierre, au-dessus de haies taillées",
          "Un petit bassin thermal bleu dans le jardin de l’Hotel Thermal, avec un mur de douche en pierre et des collines boisées derrière",
          "Un bassin thermal bleu à côté d’un panneau en bois « Bassin Letchi », à l’Hotel Thermal",
          "L’Hôtel Thermal et le complexe thermal vus du ciel",
          "Hotel Thermal : une chambre",
          "Hotel Thermal : le jardin"
        ],
        "de": [
          "Die Zufahrt zu den efeubewachsenen Gebäuden des Hotel Thermal unter bewaldeten Hügeln",
          "Zwei der efeubewachsenen Steinhäuser mit den Zimmern des Hotel Thermal, davor geschnittene Hecken",
          "Ein kleines blaues Thermalbecken im Garten des Hotel Thermal, mit einer steinernen Duschwand und bewaldeten Hügeln dahinter",
          "Ein blaues Thermalbecken neben einem Holzschild mit der Aufschrift „Bassin Letchi“, im Hotel Thermal",
          "Hotel Thermal und die Thermalanlage aus der Luft",
          "Hotel Thermal: ein Zimmer",
          "Hotel Thermal: der Garten"
        ],
        "mg": [
          "Ny lalana miakatra mankany amin'ireo tranon'ny Hotel Thermal rakotry ny zavamaniry mandady, eo ambanin'ny havoana misy ala",
          "Trano vato roa misy efitrano ao amin'ny Hotel Thermal, rakotra zavamaniry mandady, eo ambonin'ny fefy maitso voakarakara",
          "Dobo rano mafana kely manga ao amin'ny zaridainan'ny Hotel Thermal, misy rindrina fandroana vato sy havoana misy ala ao aoriana",
          "Dobo rano mafana manga eo akaikin'ny takelaka hazo misy soratra hoe \"Bassin Letchi\", ao amin'ny Hotel Thermal",
          "Ny Hotel Thermal sy ny toeram-pandroana rano mafana jerena avy eny ambony",
          "Hotel Thermal: efitrano iray",
          "Hotel Thermal: ny zaridaina"
        ]
      }
    },
    "centrest-sejour": {
      "desc": {
        "en": "Hotel at the entrance to Ranomafana village since 2000, with a welcome inspired by Tanala culture. Its 34 rooms and bungalows sit in landscaped gardens around a swimming pool, with massage and wellness treatments, basketball and bocce courts, billiards, and a 70-seat restaurant and lounge bar serving Malagasy and French food. The hotel also has its own private park, the Domaine de Mahakajy, in the forest 9 km east of Ranomafana. Registered with the Ministry of Tourism.",
        "fr": "Hôtel à l’entrée du village de Ranomafana depuis 2000, à l’accueil inspiré de la culture tanala. Ses 34 chambres et bungalows se trouvent dans des jardins aménagés autour d’une piscine, avec massages et soins bien-être, terrains de basket et de pétanque, billard, et un restaurant de 70 couverts avec lounge-bar, à la cuisine malgache et française. L’hôtel a aussi son propre parc privé, le Domaine de Mahakajy, en forêt, à 9 km à l’est de Ranomafana. Enregistré auprès du ministère du Tourisme.",
        "de": "Hotel am Ortseingang von Ranomafana seit 2000, mit einem Empfang im Geist der Tanala-Kultur. Die 34 Zimmer und Bungalows liegen in gepflegten Gärten um ein Schwimmbad, dazu Massagen und Wellnessanwendungen, Basketball- und Boccia-Platz, Billard sowie ein Restaurant mit 70 Plätzen und Lounge-Bar mit madagassischer und französischer Küche. Zum Hotel gehört auch ein eigener Privatpark, die Domaine de Mahakajy, im Wald 9 km östlich von Ranomafana. Beim Tourismusministerium registriert.",
        "mg": "Hotely eo amin'ny fidirana ao an-tanànan'i Ranomafana nanomboka tamin'ny 2000, manana fandraisana vahiny aingam-panahy avy amin'ny kolontsaina tanala. Efitrano sy bungalow 34 ao anaty zaridaina voakarakara manodidina dobo filomanosana, misy fanorana sy fikarakarana vatana, kianja basikety sy petanka, biliara, ary trano fisakafoana misy toerana 70 sy bara manome sakafo malagasy sy frantsay. Manana valan-javaboahary tsy miankina koa ny hotely, ny Domaine de Mahakajy, ao anaty ala, 9 km atsinanan'i Ranomafana. Voasoratra ao amin'ny Minisiteran'ny Fizahantany."
      },
      "price": {
        "en": "204,000–274,000 Ar / night",
        "fr": "204 000–274 000 Ar / nuit",
        "de": "204.000–274.000 Ar / Nacht",
        "mg": "204 000–274 000 Ar / alina"
      },
      "wifiNote": {
        "en": "Free, throughout the hotel",
        "fr": "Gratuit, dans tout l’hôtel",
        "de": "Kostenlos, im ganzen Hotel",
        "mg": "Maimaim-poana, manerana ny hotely"
      },
      "rooms": {
        "en": [
          { "type": "Double or twin room", "price": "204,000 Ar" },
          { "type": "Double or twin bungalow", "price": "224,000 Ar" },
          { "type": "Triple room", "price": "244,000 Ar" },
          { "type": "Family room (1 double + 2 single beds)", "price": "274,000 Ar" }
        ],
        "fr": [
          { "type": "Chambre double ou twin", "price": "204 000 Ar" },
          { "type": "Bungalow double ou twin", "price": "224 000 Ar" },
          { "type": "Chambre triple", "price": "244 000 Ar" },
          { "type": "Chambre familiale (1 lit double + 2 lits simples)", "price": "274 000 Ar" }
        ],
        "de": [
          { "type": "Doppel- oder Zweibettzimmer", "price": "204.000 Ar" },
          { "type": "Doppel- oder Zweibettbungalow", "price": "224.000 Ar" },
          { "type": "Dreibettzimmer", "price": "244.000 Ar" },
          { "type": "Familienzimmer (1 Doppelbett + 2 Einzelbetten)", "price": "274.000 Ar" }
        ],
        "mg": [
          { "type": "Efitrano roa olona na fandriana kely roa", "price": "204 000 Ar" },
          { "type": "Bungalow roa olona na fandriana kely roa", "price": "224 000 Ar" },
          { "type": "Efitrano telo olona", "price": "244 000 Ar" },
          { "type": "Efitrano fianakaviana (fandriana roa olona 1 + fandriana kely 2)", "price": "274 000 Ar" }
        ]
      },
      "meals": {
        "en": ["Breakfast: 40,000 Ar continental, 45,000 Ar American", "Lunch or dinner: from 35,000 Ar"],
        "fr": [
          "Petit-déjeuner : 40 000 Ar continental, 45 000 Ar américain",
          "Déjeuner ou dîner : à partir de 35 000 Ar"
        ],
        "de": [
          "Frühstück: 40.000 Ar kontinental, 45.000 Ar amerikanisch",
          "Mittag- oder Abendessen: ab 35.000 Ar"
        ],
        "mg": [
          "Sakafo maraina: 40 000 Ar kaontinantaly, 45 000 Ar amerikanina",
          "Sakafo antoandro na hariva: manomboka amin'ny 35 000 Ar"
        ]
      },
      "features": {
        "en": ["Swimming pool and pool area", "Massage and wellness", "Basketball and bocce courts", "Billiards", "Restaurant and lounge bar", "Mahakajy private park, 9 km east"],
        "fr": ["Piscine et espace détente", "Massages et bien-être", "Terrains de basket et de pétanque", "Billard", "Restaurant et lounge-bar", "Parc privé de Mahakajy, à 9 km à l’est"],
        "de": ["Schwimmbad mit Liegebereich", "Massagen und Wellness", "Basketball- und Boccia-Platz", "Billard", "Restaurant und Lounge-Bar", "Privatpark Mahakajy, 9 km östlich"],
        "mg": ["Dobo filomanosana sy ny manodidina azy", "Fanorana sy fahasalamana", "Kianja basikety sy petanka", "Biliara", "Trano fisakafoana sy bara", "Valan-javaboahary tsy miankina Mahakajy, 9 km miantsinanana"]
      },
      "contact.note": {
        "en": "Contact the hotel directly to confirm availability.",
        "fr": "Contactez directement l’hôtel pour vérifier les disponibilités.",
        "de": "Verfügbarkeit bitte direkt beim Hotel erfragen.",
        "mg": "Mifandraisa mivantana amin'ny hotely hanamarinana raha mbola misy toerana."
      },
      "gallery[].alt": {
        "en": [
          "Centrest Hôtel's gardens behind its name wall, with misty forested hills",
          "Reception and courtyard at Centrest Hôtel",
          "Red-roofed bungalows at Centrest Hôtel, seen from above",
          "The swimming pool at Centrest Hôtel, seen from above",
          "Double room at Centrest Hôtel with a glass door to the garden",
          "Double bed with towel swans and flowers at Centrest Hôtel",
          "Twin room at Centrest Hôtel",
          "Triple room at Centrest Hôtel",
          "Restaurant and lounge bar at Centrest Hôtel",
          "Breakfast of eggs, fruit, coffee and a pastry at Centrest Hôtel",
          "A massage at Centrest Hôtel",
          "The basketball court at Centrest Hôtel in the rain"
        ],
        "fr": [
          "Centrest Hôtel : les jardins derrière le mur à son nom, sur fond de collines boisées dans la brume",
          "Centrest Hôtel : la réception et la cour",
          "Centrest Hôtel : les bungalows aux toits rouges, vus d’en haut",
          "Centrest Hôtel : la piscine, vue d’en haut",
          "Centrest Hôtel : une chambre double avec porte vitrée sur le jardin",
          "Centrest Hôtel : un lit double orné de cygnes en serviettes et de fleurs",
          "Centrest Hôtel : une chambre twin",
          "Centrest Hôtel : une chambre triple",
          "Centrest Hôtel : le restaurant et le lounge-bar",
          "Centrest Hôtel : petit-déjeuner d’œufs, fruits, café et viennoiserie",
          "Centrest Hôtel : un massage",
          "Centrest Hôtel : le terrain de basket sous la pluie"
        ],
        "de": [
          "Centrest Hôtel: die Gärten hinter der Mauer mit seinem Namen, vor nebligen bewaldeten Hügeln",
          "Centrest Hôtel: Rezeption und Innenhof",
          "Centrest Hôtel: die Bungalows mit roten Dächern von oben",
          "Centrest Hôtel: das Schwimmbad von oben",
          "Centrest Hôtel: ein Doppelzimmer mit Glastür zum Garten",
          "Centrest Hôtel: ein Doppelbett mit Handtuchschwänen und Blumen",
          "Centrest Hôtel: ein Zweibettzimmer",
          "Centrest Hôtel: ein Dreibettzimmer",
          "Centrest Hôtel: Restaurant und Lounge-Bar",
          "Centrest Hôtel: Frühstück mit Eiern, Obst, Kaffee und Gebäck",
          "Centrest Hôtel: eine Massage",
          "Centrest Hôtel: der Basketballplatz im Regen"
        ],
        "mg": [
          "Centrest Hôtel: ny zaridaina ao ambadiky ny rindrina misy ny anarany, sy ny havoana feno ala rakotra zavona",
          "Centrest Hôtel: ny fandraisana sy ny tokotany",
          "Centrest Hôtel: ireo bungalow mena tafo, jerena avy any ambony",
          "Centrest Hôtel: ny dobo filomanosana, jerena avy any ambony",
          "Centrest Hôtel: efitrano roa olona misy varavarana fitaratra mivoaka amin'ny zaridaina",
          "Centrest Hôtel: fandriana roa olona voaravaka sisina vita amin'ny servieta sy voninkazo",
          "Centrest Hôtel: efitrano misy fandriana kely roa",
          "Centrest Hôtel: efitrano telo olona",
          "Centrest Hôtel: ny trano fisakafoana sy ny bara",
          "Centrest Hôtel: sakafo maraina misy atody, voankazo, kafe ary mofomamy",
          "Centrest Hôtel: fanorana",
          "Centrest Hôtel: ny kianja basikety amin'ny andro orana"
        ]
      }
    },
    "cristo-hotel": {
      "desc": {
        "en": "Mid-range rooms and bungalows by the Namorona River, 5 km from Ranomafana, with a restaurant, a bar, and kayaking or local excursions on request.",
        "fr": "Chambres et bungalows de milieu de gamme dans un paysage luxuriant au bord de la Namorona, à 5 km de Ranomafana, avec restaurant, bar, et kayak ou excursions locales sur demande.",
        "de": "Mittelklassezimmer und Bungalows in der üppigen Flusslandschaft der Namorona, 5 km von Ranomafana, mit Restaurant, Bar und auf Wunsch Kajakfahren oder Ausflügen in der Umgebung.",
        "mg": "Efitrano sy bungalow antonony eo anivon'ny tontolo maitso amoron'ny renirano Namorona, 5 km miala an'i Ranomafana, misy trano fisakafoana, bar, ary kayak na fitsangatsanganana manodidina raha angatahina."
      },
      "price": {
        "en": "Contact property for rates",
        "fr": "Contacter l’établissement pour les tarifs",
        "de": "Preise beim Haus erfragen",
        "mg": "Anontanio amin'ny tompony ny vidiny"
      },
      "meals": {
        "en": ["Set menu: 45,000 Ar", "À la carte: starter 15,000 Ar, main course 30,000 Ar, dessert 15,000 Ar"],
        "fr": ["Menu : 45 000 Ar", "À la carte : entrée 15 000 Ar, plat 30 000 Ar, dessert 15 000 Ar"],
        "de": ["Menü: 45.000 Ar", "À la carte: Vorspeise 15.000 Ar, Hauptgericht 30.000 Ar, Dessert 15.000 Ar"],
        "mg": ["Sakafo voalamina: 45 000 Ar", "Isaky ny lovia: fanombohana 15 000 Ar, sakafo fototra 30 000 Ar, tsindrin-tsakafo 15 000 Ar"]
      },
      "features": {
        "en": ["Event space for up to 40 people"],
        "fr": ["Salle pour événements jusqu’à 40 personnes"],
        "de": ["Veranstaltungsraum für bis zu 40 Personen"],
        "mg": ["Toerana fanaovana hetsika ho an'olona hatramin'ny 40"]
      },
      "gallery[].alt": {
        "en": [
          "The Cristo sign in front of the yellow main building at Cristo Hotel",
          "Stone steps up to the entrance of Cristo Hotel",
          "The covered terrace at Cristo Hotel, looking out over green hills",
          "The stone reception desk at Cristo Hotel",
          "The dining room and bar at Cristo Hotel",
          "A room with two beds at Cristo Hotel",
          "A bathroom with a shower at Cristo Hotel",
          "An A-frame bungalow on the lawn at Cristo Hotel",
          "A stone path under tree ferns in the grounds of Cristo Hotel",
          "Wooden benches under a thatched shade in the garden at Cristo Hotel"
        ],
        "fr": [
          "L’enseigne Cristo devant le bâtiment principal jaune du Cristo Hotel",
          "L’escalier de pierre qui mène à l’entrée du Cristo Hotel",
          "La terrasse couverte du Cristo Hotel, face aux collines verdoyantes",
          "Le comptoir de réception en pierre du Cristo Hotel",
          "La salle à manger et le bar du Cristo Hotel",
          "Une chambre à deux lits au Cristo Hotel",
          "Une salle de bains avec douche au Cristo Hotel",
          "Un bungalow en A sur la pelouse du Cristo Hotel",
          "Un sentier de pierre sous les fougères arborescentes, dans le parc du Cristo Hotel",
          "Des bancs en bois sous un abri de chaume, dans le jardin du Cristo Hotel"
        ],
        "de": [
          "Das Cristo-Schild vor dem gelben Hauptgebäude des Cristo Hotel",
          "Steinstufen hinauf zum Eingang des Cristo Hotel",
          "Die überdachte Terrasse des Cristo Hotel mit Blick auf grüne Hügel",
          "Die steinerne Rezeption des Cristo Hotel",
          "Speisesaal und Bar des Cristo Hotel",
          "Ein Zimmer mit zwei Betten im Cristo Hotel",
          "Ein Bad mit Dusche im Cristo Hotel",
          "Ein Bungalow mit Spitzdach auf dem Rasen des Cristo Hotel",
          "Ein Steinweg unter Baumfarnen auf dem Gelände des Cristo Hotel",
          "Holzbänke unter einem Strohdach im Garten des Cristo Hotel"
        ],
        "mg": [
          "Ny takelaka Cristo eo anoloan'ny trano lehibe mavo ao amin'ny Cristo Hotel",
          "Tohatra vato miakatra mankany amin'ny fidirana ao amin'ny Cristo Hotel",
          "Ny lavarangana misy tafo ao amin'ny Cristo Hotel, manatrika havoana maitso",
          "Ny fandraisana vita amin'ny vato ao amin'ny Cristo Hotel",
          "Ny efitrano fisakafoana sy ny bar ao amin'ny Cristo Hotel",
          "Efitrano misy fandriana roa ao amin'ny Cristo Hotel",
          "Efitra fandroana misy douche ao amin'ny Cristo Hotel",
          "Bungalow miendrika A eo amin'ny bozaka ao amin'ny Cristo Hotel",
          "Lalana vato ambanin'ny fanjana ao amin'ny tokotanin'ny Cristo Hotel",
          "Dabilio hazo ambanin'ny fialofana bozaka ao amin'ny zaridainan'ny Cristo Hotel"
        ]
      }
    },
    "grenat-hotel": {
      "desc": {
        "en": "A mid-range hotel on the main road at the edge of the village, with river and rainforest views, en-suite rooms, guarded parking, and one of the better-reviewed restaurants in Ranomafana.",
        "fr": "Hébergement confortable de milieu de gamme sur la route principale, en bordure du village, avec vue sur la rivière et la forêt, chambres privées avec salle de bain, parking privé gardé et l’un des restaurants les mieux notés de Ranomafana.",
        "de": "Komfortable Mittelklasseunterkunft an der Hauptstraße am Ortsrand, mit Blick auf Fluss und Regenwald, Privatzimmern mit eigenem Bad, bewachtem Privatparkplatz und einem der am besten bewerteten Restaurants in Ranomafana.",
        "mg": "Toerana hatoriana antonony sady mahafinaritra eo amin'ny lalana lehibe amin'ny sisin-tanàna, misy fijery ny renirano sy ny ala, efitrano manokana misy efitra fandroana, toeram-piantsonana manokana voaambina, ary iray amin'ireo trano fisakafoana tsara laza indrindra eto Ranomafana."
      },
      "price": {
        "en": "80,000–120,000 Ar / night",
        "fr": "80 000–120 000 Ar / nuit",
        "de": "80.000–120.000 Ar / Nacht",
        "mg": "80 000–120 000 Ar / alina"
      },
      "wifiNote": { "en": "In the rooms", "fr": "Dans les chambres", "de": "In den Zimmern", "mg": "Ao amin'ny efitrano" },
      "rooms": {
        "en": [
          { "type": "Single", "price": "80,000 Ar" },
          { "type": "Double", "price": "80,000 Ar" },
          { "type": "Triple", "price": "120,000 Ar" },
          { "type": "Family (1 double + 3 single beds)", "price": "120,000 Ar" }
        ],
        "fr": [
          { "type": "Simple", "price": "80 000 Ar" },
          { "type": "Double", "price": "80 000 Ar" },
          { "type": "Triple", "price": "120 000 Ar" },
          { "type": "Familiale (1 lit double + 3 lits simples)", "price": "120 000 Ar" }
        ],
        "de": [
          { "type": "Einzelzimmer", "price": "80.000 Ar" },
          { "type": "Doppelzimmer", "price": "80.000 Ar" },
          { "type": "Dreibettzimmer", "price": "120.000 Ar" },
          { "type": "Familienzimmer (1 Doppelbett + 3 Einzelbetten)", "price": "120.000 Ar" }
        ],
        "mg": [
          { "type": "Olona iray", "price": "80 000 Ar" },
          { "type": "Fandriana roa olona", "price": "80 000 Ar" },
          { "type": "Telo olona", "price": "120 000 Ar" },
          { "type": "Fianakaviana (fandriana roa olona 1 + fandriana kely 3)", "price": "120 000 Ar" }
        ]
      },
      "meals": {
        "en": [
          "Breakfast: continental 16,000 Ar, American 20,000 Ar, Malagasy rice with laoka 10,000 Ar",
          "Lunch or dinner, à la carte: starters 10,000–20,000 Ar, main courses 18,000–30,000 Ar, desserts 5,000–8,000 Ar"
        ],
        "fr": [
          "Petit-déjeuner : continental 16 000 Ar, américain 20 000 Ar, riz malgache avec laoka 10 000 Ar",
          "Déjeuner ou dîner, à la carte : entrées 10 000–20 000 Ar, plats 18 000–30 000 Ar, desserts 5 000–8 000 Ar"
        ],
        "de": [
          "Frühstück: kontinental 16.000 Ar, amerikanisch 20.000 Ar, madagassischer Reis mit Laoka 10.000 Ar",
          "Mittag- oder Abendessen à la carte: Vorspeisen 10.000–20.000 Ar, Hauptgerichte 18.000–30.000 Ar, Desserts 5.000–8.000 Ar"
        ],
        "mg": [
          "Sakafo maraina: continental 16 000 Ar, amerikanina 20 000 Ar, vary amin'anana sy laoka 10 000 Ar",
          "Sakafo antoandro na hariva, araka ny safidy: fanombohana 10 000–20 000 Ar, sakafo fototra 18 000–30 000 Ar, tsindrin-tsakafo 5 000–8 000 Ar"
        ]
      },
      "features": {
        "en": [
          "River view",
          "Private parking, watched from a guard tower",
          "Laundry, washed and ironed: 1,000–5,000 Ar an item"
        ],
        "fr": [
          "Vue sur la rivière",
          "Parking privé, surveillé depuis une tour de garde",
          "Blanchisserie, lavage et repassage : 1 000–5 000 Ar la pièce"
        ],
        "de": [
          "Flussblick",
          "Privatparkplatz, von einem Wachturm aus bewacht",
          "Wäscheservice, gewaschen und gebügelt: 1.000–5.000 Ar pro Stück"
        ],
        "mg": [
          "Fijery ny renirano",
          "Toeram-piantsonana manokana, ambenana avy amin'ny tilikambo fiambenana",
          "Fanasan-damba sy fanitsiana: 1 000–5 000 Ar isaky ny akanjo"
        ]
      },
      "gallery[].alt": {
        "en": [
          "A table under a parasol in the paved courtyard beside the red main building, with palms and hills behind",
          "White chairs on a bungalow veranda, looking along the row of yellow bungalows",
          "A room with a double and a single bed, mosquito nets and a table",
          "A stone path through the garden, below forested hills",
          "The dining room, with carved wooden pillars and tables laid for a meal",
          "A table on the covered terrace, looking into the dining room",
          "A room with a double and a single bed under a carved wooden staircase",
          "The two-storey red buildings around the courtyard",
          "Carved wooden doors open onto the reception",
          "The Grenat Hotel & Restaurant sign by the road, with the village behind",
          "A tiled bathroom with a toilet and washbasin"
        ],
        "fr": [
          "Une table sous un parasol dans la cour pavée, près du bâtiment principal rouge, avec palmiers et collines derrière",
          "Chaises blanches sur la véranda d’un bungalow, le long de la rangée de bungalows jaunes",
          "Une chambre avec un lit double et un lit simple, moustiquaires et table",
          "Un chemin de pierre à travers le jardin, sous des collines boisées",
          "La salle à manger, avec ses piliers en bois sculpté et ses tables dressées",
          "Une table sur la terrasse couverte, donnant sur la salle à manger",
          "Une chambre avec un lit double et un lit simple sous un escalier en bois sculpté",
          "Les bâtiments rouges à étage autour de la cour",
          "Des portes en bois sculpté ouvertes sur la réception",
          "L’enseigne Grenat Hotel & Restaurant au bord de la route, avec le village derrière",
          "Une salle de bain carrelée avec toilettes et lavabo"
        ],
        "de": [
          "Ein Tisch unter einem Sonnenschirm im gepflasterten Hof neben dem roten Hauptgebäude, mit Palmen und Hügeln dahinter",
          "Weiße Stühle auf der Veranda eines Bungalows, mit Blick entlang der Reihe gelber Bungalows",
          "Ein Zimmer mit Doppel- und Einzelbett, Moskitonetzen und Tisch",
          "Ein Steinweg durch den Garten unter bewaldeten Hügeln",
          "Der Speisesaal mit geschnitzten Holzsäulen und gedeckten Tischen",
          "Ein Tisch auf der überdachten Terrasse mit Blick in den Speisesaal",
          "Ein Zimmer mit Doppel- und Einzelbett unter einer geschnitzten Holztreppe",
          "Die zweistöckigen roten Gebäude rund um den Hof",
          "Geschnitzte Holztüren, offen zur Rezeption",
          "Das Schild „Grenat Hotel & Restaurant“ an der Straße, dahinter das Dorf",
          "Ein gefliestes Bad mit Toilette und Waschbecken"
        ],
        "mg": [
          "Latabatra eo ambanin'ny elo ao an-tokotany voarafitra vato, akaikin'ny trano lehibe mena, misy rofia sy havoana ao aoriana",
          "Seza fotsy eo amin'ny lavarangan'ny bungalow iray, manatrika ny laharan'ireo bungalow mavo",
          "Efitrano misy fandriana roa olona sy fandriana kely, lay moka ary latabatra",
          "Lalana vato mamakivaky ny zaridaina, eo ambanin'ny havoana misy ala",
          "Ny efitrano fisakafoana, misy andry hazo voasokitra sy latabatra voaomana",
          "Latabatra eo amin'ny lavarangana misy tafo, manatrika ny efitrano fisakafoana",
          "Efitrano misy fandriana roa olona sy fandriana kely eo ambanin'ny tohatra hazo voasokitra",
          "Ireo trano mena misy rihana manodidina ny tokotany",
          "Varavarana hazo voasokitra misokatra mankany amin'ny fandraisana",
          "Ny takelaka Grenat Hotel & Restaurant amoron-dalana, ary ny tanàna ao aoriana",
          "Efitra fandroana misy taila, misy kabone sy fanasana tanana"
        ]
      }
    },
    "chez-gaspard": {
      "desc": {
        "en": "Budget-friendly guest house and restaurant behind the Catholic church, run by the Priests of the Sacred Heart of Jesus — a long-standing favourite with backpackers and guided tour groups, with a garden gazebo and water feature and a bar showing sport.",
        "fr": "Maison d’hôtes et restaurant à petit prix derrière l’église catholique, tenus par les Prêtres du Sacré-Cœur de Jésus — une adresse appréciée de longue date des routards et des groupes accompagnés, avec un kiosque et un bassin dans le jardin, et un bar qui diffuse le sport.",
        "de": "Günstiges Gästehaus mit Restaurant hinter der katholischen Kirche, geführt von den Priestern vom Heiligsten Herzen Jesu – seit Langem beliebt bei Rucksackreisenden und geführten Gruppen, mit Gartenpavillon und Wasserspiel und einer Bar, in der Sport läuft.",
        "mg": "Trano fandraisana vahiny sy trano fisakafoana mora vidy ao ambadiky ny fiangonana katolika, tantanan'ireo Pretra ao amin'ny Fo Masin'i Jesoa — efa ela no tian'ny mpizahatany mitondra kitapo sy ny vondrona miaraka amin'ny mpitari-dalana, misy trano kely sy dobo kely ao an-jaridaina, ary bar mampiseho fanatanjahantena."
      },
      "price": {
        "en": "75,000–150,000 Ar / night",
        "fr": "75 000–150 000 Ar / nuit",
        "de": "75.000–150.000 Ar / Nacht",
        "mg": "75 000–150 000 Ar / alina"
      },
      "wifiNote": {
        "en": "In the restaurant",
        "fr": "Au restaurant",
        "de": "Im Restaurant",
        "mg": "Ao amin'ny trano fisakafoana"
      },
      "rooms": {
        "en": [
          {"type": "Double bungalow (one (1) double bed)", "price": "75,000 Ar"},
          {"type": "Twin bungalow (two (2) single beds)", "price": "75,000 Ar"},
          {"type": "Family bungalow for 4 (1 double + 2 single beds)", "price": "130,000 Ar"},
          {"type": "Family bungalow for 5 (1 double + 3 single beds)", "price": "150,000 Ar"},
          {"type": "Guide's room (single bed)", "price": "35,000 Ar"},
          {"type": "Guide's room (double bed)", "price": "50,000 Ar"},
          {"type": "Extra bed", "price": "25,000 Ar"}
        ],
        "fr": [
          {"type": "Bungalow double (un grand lit)", "price": "75 000 Ar"},
          {"type": "Bungalow à lits jumeaux (deux lits simples)", "price": "75 000 Ar"},
          {"type": "Bungalow familial pour 4 (1 grand lit + 2 lits simples)", "price": "130 000 Ar"},
          {"type": "Bungalow familial pour 5 (1 grand lit + 3 lits simples)", "price": "150 000 Ar"},
          {"type": "Chambre guide (un petit lit)", "price": "35 000 Ar"},
          {"type": "Chambre guide (un grand lit)", "price": "50 000 Ar"},
          {"type": "Lit supplémentaire", "price": "25 000 Ar"}
        ],
        "de": [
          {"type": "Doppelbungalow (ein Doppelbett)", "price": "75.000 Ar"},
          {"type": "Zweibettbungalow (zwei Einzelbetten)", "price": "75.000 Ar"},
          {"type": "Familienbungalow für 4 (1 Doppelbett + 2 Einzelbetten)", "price": "130.000 Ar"},
          {"type": "Familienbungalow für 5 (1 Doppelbett + 3 Einzelbetten)", "price": "150.000 Ar"},
          {"type": "Zimmer für Guides (ein Einzelbett)", "price": "35.000 Ar"},
          {"type": "Zimmer für Guides (ein Doppelbett)", "price": "50.000 Ar"},
          {"type": "Zusatzbett", "price": "25.000 Ar"}
        ],
        "mg": [
          {"type": "Bungalow misy fandriana roa olona", "price": "75 000 Ar"},
          {"type": "Bungalow misy fandriana kely roa", "price": "75 000 Ar"},
          {"type": "Bungalow ho an'ny fianakaviana olona 4 (fandriana roa olona 1 + fandriana kely 2)", "price": "130 000 Ar"},
          {"type": "Bungalow ho an'ny fianakaviana olona 5 (fandriana roa olona 1 + fandriana kely 3)", "price": "150 000 Ar"},
          {"type": "Efitra ho an'ny mpitari-dalana (fandriana kely 1)", "price": "35 000 Ar"},
          {"type": "Efitra ho an'ny mpitari-dalana (fandriana roa olona 1)", "price": "50 000 Ar"},
          {"type": "Fandriana fanampiny", "price": "25 000 Ar"}
        ]
      },
      "meals": {
        "en": [
          "Breakfast: 15,000–25,000 Ar",
          "Lunch or dinner: starters 20,000–25,000 Ar, main courses 35,000 Ar, desserts 15,000–25,000 Ar, or a 65,000 Ar set menu",
          "Picnic for the park: 15,000–45,000 Ar"
        ],
        "fr": [
          "Petit-déjeuner : 15 000–25 000 Ar",
          "Déjeuner ou dîner : entrées 20 000–25 000 Ar, plats 35 000 Ar, desserts 15 000–25 000 Ar, ou un menu à 65 000 Ar",
          "Pique-nique pour le parc : 15 000–45 000 Ar"
        ],
        "de": [
          "Frühstück: 15.000–25.000 Ar",
          "Mittag- oder Abendessen: Vorspeisen 20.000–25.000 Ar, Hauptgerichte 35.000 Ar, Desserts 15.000–25.000 Ar oder ein Menü für 65.000 Ar",
          "Picknick für den Park: 15.000–45.000 Ar"
        ],
        "mg": [
          "Sakafo maraina: 15 000–25 000 Ar",
          "Sakafo antoandro na hariva: fanombohana 20 000–25 000 Ar, sakafo fototra 35 000 Ar, tsindrin-tsakafo 15 000–25 000 Ar, na sakafo voalamina 65 000 Ar",
          "Sakafo entina any amin'ny valan-javaboahary: 15 000–45 000 Ar"
        ]
      },
      "features": {
        "en": [
          "Gazebo and water feature in the garden",
          "Bar with sport on TV",
          "Bathroom with hot water in every bungalow",
          "Extra blankets and pillows on request",
          "Meeting room: 160,000 Ar a day",
          "Free dormitory for up to 8 drivers"
        ],
        "fr": [
          "Kiosque et bassin dans le jardin",
          "Bar avec le sport à la télévision",
          "Salle de bains avec eau chaude dans chaque bungalow",
          "Couvertures et oreillers supplémentaires sur demande",
          "Salle de réunion : 160 000 Ar par jour",
          "Dortoir gratuit pour 8 chauffeurs au plus"
        ],
        "de": [
          "Pavillon und Wasserspiel im Garten",
          "Bar mit Sport im Fernsehen",
          "Bad mit Warmwasser in jedem Bungalow",
          "Zusätzliche Decken und Kissen auf Wunsch",
          "Tagungsraum: 160.000 Ar pro Tag",
          "Kostenloser Schlafsaal für bis zu 8 Fahrer"
        ],
        "mg": [
          "Trano kely sy dobo kely ao an-jaridaina",
          "Bar mampiseho fanatanjahantena amin'ny fahitalavitra",
          "Efitra fandroana misy rano mafana isaky ny bungalow",
          "Bodofotsy sy ondana fanampiny raha angatahina",
          "Efitrano fivoriana: 160 000 Ar isan'andro",
          "Efitrano fatoriana maimaimpoana ho an'ny mpamily 8 farafahabetsany"
        ]
      },
      "gallery[].alt": {
        "en": [
            "The garden at Chez Gaspard: a lawn with palms and a small pond, and the bungalows behind",
            "The front of Chez Gaspard: a white building painted with a giraffe weevil, beside the covered stone gateway, with forested hills behind",
            "A double room with a timber floor, a mosquito net, a desk and a spiral staircase up to a mezzanine",
            "A round table in a thatched gazebo, looking out over the garden, banana plants and the hills",
            "The dining room and bar, with blue and white tablecloths and a rose on each table",
            "A twin room under a timber roof, with a bead curtain showing a lemur",
            "Three more beds and a desk on the mezzanine under the timber roof",
            "A second dining room with blue tablecloths, a tiled floor and windows onto the garden",
            "The stone gateway, with a paved path leading down to the bungalows",
            "Three flags on red poles above a bed of red-leaved plants, with palms and forested hills behind",
            "A red timber gazebo standing over the pond, with a lemur banner",
            "Green bungalow roofs, with palms and forested hills beyond"
        ],
        "fr": [
            "Le jardin de Chez Gaspard : une pelouse avec des palmiers et un petit bassin, et les bungalows derrière",
            "La façade de Chez Gaspard : un bâtiment blanc peint d’un charançon girafe, à côté du portail couvert en pierre, avec des collines boisées derrière",
            "Une chambre double avec parquet, moustiquaire, bureau et escalier en colimaçon vers une mezzanine",
            "Une table ronde sous un kiosque au toit de chaume, avec vue sur le jardin, les bananiers et les collines",
            "La salle à manger et le bar, avec des nappes bleues et blanches et une rose sur chaque table",
            "Une chambre à deux lits sous une charpente en bois, avec un rideau de perles représentant un lémurien",
            "Trois lits de plus et un bureau sur la mezzanine, sous la charpente en bois",
            "Une seconde salle à manger avec des nappes bleues, un sol carrelé et des fenêtres sur le jardin",
            "Le portail en pierre, avec une allée pavée qui descend vers les bungalows",
            "Trois drapeaux sur des mâts rouges au-dessus d’un massif de plantes aux feuilles rouges, avec des palmiers et des collines boisées derrière",
            "Un kiosque en bois rouge au-dessus du bassin, avec une bannière aux lémuriens",
            "Les toits verts des bungalows, avec des palmiers et des collines boisées au-delà"
        ],
        "de": [
            "Der Garten von Chez Gaspard: Rasen mit Palmen und einem kleinen Teich, dahinter die Bungalows",
            "Die Vorderseite von Chez Gaspard: ein weißes Gebäude mit einem gemalten Giraffenhalskäfer neben dem überdachten Steintor, dahinter bewaldete Hügel",
            "Ein Doppelzimmer mit Holzboden, Moskitonetz, Schreibtisch und Wendeltreppe zu einer Empore",
            "Ein runder Tisch in einem strohgedeckten Pavillon mit Blick auf Garten, Bananenstauden und Hügel",
            "Speisesaal und Bar mit blau-weißen Tischdecken und einer Rose auf jedem Tisch",
            "Ein Zweibettzimmer unter einem Holzdach, mit einem Perlenvorhang, der einen Lemuren zeigt",
            "Drei weitere Betten und ein Schreibtisch auf der Empore unter dem Holzdach",
            "Ein zweiter Speisesaal mit blauen Tischdecken, Fliesenboden und Fenstern zum Garten",
            "Das Steintor mit einem gepflasterten Weg hinunter zu den Bungalows",
            "Drei Fahnen an roten Masten über einem Beet mit rotblättrigen Pflanzen, dahinter Palmen und bewaldete Hügel",
            "Ein roter Holzpavillon über dem Teich, mit einem Lemuren-Banner",
            "Grüne Bungalowdächer, dahinter Palmen und bewaldete Hügel"
        ],
        "mg": [
            "Ny zaridainan'i Chez Gaspard: bozaka misy palmie sy dobo kely, ary ireo bungalow ao ambadika",
            "Ny tarehin'i Chez Gaspard: trano fotsy misy sary sokajy lava vozona, eo akaikin'ny vavahady vato misy tafo, ary havoana misy ala ao ambadika",
            "Efitrano misy fandriana roa olona, gorodona hazo, lay moka, latabatra fanoratana ary tohatra miolikolika mankany amin'ny rihana kely",
            "Latabatra boribory ao anaty trano kely mitafo bozaka, mijery ny zaridaina, ny akondro ary ny havoana",
            "Ny efitrano fisakafoana sy ny bar, misy lamba latabatra manga sy fotsy ary raozy iray isaky ny latabatra",
            "Efitrano misy fandriana roa samy hafa ambanin'ny tafo hazo, misy ridao vakana misy sarina varika",
            "Fandriana telo hafa sy latabatra fanoratana eo amin'ny rihana kely ambanin'ny tafo hazo",
            "Efitrano fisakafoana faharoa misy lamba latabatra manga, gorodona taila ary varavarankely mitodika amin'ny zaridaina",
            "Ny vavahady vato, misy lalana voarafitra vato midina mankany amin'ireo bungalow",
            "Saina telo amin'ny tsato-kazo mena ambonin'ny zavamaniry mena ravina, misy palmie sy havoana misy ala ao ambadika",
            "Trano kely hazo mena mijoro eo ambonin'ny dobo, misy sora-baventy misy sarina varika",
            "Tafon'ireo bungalow maitso, misy palmie sy havoana misy ala any ankoatra"
        ]
      }
    },
    "karibotel": {
      "desc": {
        "en": "Hotel and restaurant at Tsararano, just before the village, on the hillside above the river, with a swimming pool. Standard rooms for two (2) 196,000 Ar and family rooms for four (4) 220,000 Ar, breakfast included.",
        "fr": "Hôtel-restaurant à Tsararano, juste avant le village, à flanc de colline au-dessus de la rivière, avec piscine. Chambres standard pour deux (2) à 196 000 Ar et familiales pour quatre (4) à 220 000 Ar, petit-déjeuner inclus.",
        "de": "Hotel mit Restaurant in Tsararano, kurz vor dem Ort, am Hang über dem Fluss, mit Schwimmbad. Standardzimmer für zwei (2) 196.000 Ar und Familienzimmer für vier (4) 220.000 Ar, Frühstück inklusive.",
        "mg": "Hotely sy trano fisakafoana ao Tsararano, alohan'ny tanàna, eo amin'ny tehezan-tendrombohitra ambonin'ny renirano, misy dobo filomanosana. Efitrano mahazatra ho an'olona roa (2) 196 000 Ar ary efitrano fianakaviana ho an'olona efatra (4) 220 000 Ar, tafiditra ny sakafo maraina."
      },
      "price": {
        "en": "196,000–220,000 Ar / night",
        "fr": "196 000–220 000 Ar / nuit",
        "de": "196.000–220.000 Ar / Nacht",
        "mg": "196 000–220 000 Ar / alina"
      },
      "wifiNote": { "en": "In the rooms", "fr": "Dans les chambres", "de": "In den Zimmern", "mg": "Ao amin'ny efitrano" },
      "rooms": {
        "en": [
          { "type": "Standard, for 2 people", "price": "196,000 Ar" },
          { "type": "Family, for 4 people", "price": "220,000 Ar" }
        ],
        "fr": [
          { "type": "Standard, pour 2 personnes", "price": "196 000 Ar" },
          { "type": "Familiale, pour 4 personnes", "price": "220 000 Ar" }
        ],
        "de": [
          { "type": "Standard, für 2 Personen", "price": "196.000 Ar" },
          { "type": "Familienzimmer, für 4 Personen", "price": "220.000 Ar" }
        ],
        "mg": [
          { "type": "Mahazatra, ho an'olona 2", "price": "196 000 Ar" },
          { "type": "Fianakaviana, ho an'olona 4", "price": "220 000 Ar" }
        ]
      },
      "meals": {
        "en": ["Half board: 50,000 Ar", "Full board: 100,000 Ar"],
        "fr": ["Demi-pension : 50 000 Ar", "Pension complète : 100 000 Ar"],
        "de": ["Halbpension: 50.000 Ar", "Vollpension: 100.000 Ar"],
        "mg": ["Sakafo roa (2) isan'andro: 50 000 Ar", "Sakafo telo (3) isan'andro: 100 000 Ar"]
      },
      "features": {
        "en": ["Swimming pool and pool area", "Bar lounge", "Lodging for drivers"],
        "fr": ["Piscine et espace piscine", "Bar lounge", "Logement pour les chauffeurs"],
        "de": ["Schwimmbad mit Liegebereich", "Bar-Lounge", "Unterkunft für Fahrer"],
        "mg": ["Dobo filomanosana sy ny manodidina azy", "Bar lounge", "Fandriana ho an'ny mpamily"]
      },
      "ratesNote": {
        "en": "Breakfast is included for everyone in the room (continental in the standard room).",
        "fr": "Petit-déjeuner inclus pour tous les occupants de la chambre (continental en chambre standard).",
        "de": "Frühstück für alle Gäste im Zimmer inklusive (im Standardzimmer ein kontinentales Frühstück).",
        "mg": "Tafiditra ny sakafo maraina ho an'izay rehetra ao amin'ny efitrano (sakafo maraina kontinantaly ao amin'ny efitrano mahazatra)."
      },
      "contact.note": {
        "en": "Tsararano, Ranomafana — just before the village on the RN25.",
        "fr": "Tsararano, Ranomafana — juste avant le village sur la RN25.",
        "de": "Tsararano, Ranomafana – kurz vor dem Ort an der RN25.",
        "mg": "Tsararano, Ranomafana — alohan'ny tanàna eo amin'ny RN25."
      },
      "gallery[].alt": {
        "en": [
          "Bungalows with steep roofs along the top of a green lawn at Karibotel, with the hotel's name in blue letters and a forested hill behind",
          "The swimming pool at Karibotel, with a traveller's palm on its far side and the village and green hills beyond",
          "The river and valley from the open doors of a bungalow at Karibotel",
          "A bedroom at Karibotel with a double bed, a mosquito net, timber shelves and a lemur picture on the wall",
          "A shower with walls of river stones at Karibotel",
          "The dining room at Karibotel, with red tablecloths and windows all round",
          "A seating area at Karibotel with big windows over the valley and a painted forest on the wall",
          "The reception desk at Karibotel, in front of a wall painting of forest, a waterfall and a lemur",
          "Stone steps and timber railings climbing the garden slope at Karibotel, with tree ferns and a traveller's palm",
          "The Karibotel sign beside the road, with stone steps climbing through the garden to the bungalows"
        ],
        "fr": [
          "Karibotel : des bungalows aux toits pentus en haut d’une pelouse verte, avec le nom de l’hôtel en lettres bleues et une colline boisée derrière",
          "Karibotel : la piscine, avec un arbre du voyageur de l’autre côté, le village et les collines vertes au loin",
          "Karibotel : la rivière et la vallée vues depuis les portes ouvertes d’un bungalow",
          "Karibotel : une chambre avec un grand lit, une moustiquaire, des étagères en bois et un tableau de lémuriens au mur",
          "Karibotel : une douche aux murs de galets de rivière",
          "Karibotel : la salle à manger, avec ses nappes rouges et ses baies vitrées tout autour",
          "Karibotel : un coin salon avec de grandes fenêtres sur la vallée et une forêt peinte au mur",
          "Karibotel : la réception, devant une fresque de forêt, de cascade et de lémurien",
          "Karibotel : des marches de pierre et des rampes en bois sur la pente du jardin, avec des fougères arborescentes et un arbre du voyageur",
          "Karibotel : l’enseigne au bord de la route, avec des marches de pierre qui montent par le jardin jusqu’aux bungalows"
        ],
        "de": [
          "Karibotel: Bungalows mit steilen Dächern oben an einer grünen Wiese, mit dem Hotelnamen in blauen Buchstaben und einem bewaldeten Hügel dahinter",
          "Karibotel: das Schwimmbad, dahinter ein Baum der Reisenden, der Ort und grüne Hügel",
          "Karibotel: Fluss und Tal, gesehen durch die offenen Türen eines Bungalows",
          "Karibotel: ein Zimmer mit Doppelbett, Moskitonetz, Holzregal und einem Lemurenbild an der Wand",
          "Karibotel: eine Dusche mit Wänden aus Flusssteinen",
          "Karibotel: der Speisesaal mit roten Tischdecken und Fenstern ringsum",
          "Karibotel: eine Sitzecke mit großen Fenstern zum Tal und einem gemalten Wald an der Wand",
          "Karibotel: die Rezeption vor einem Wandbild mit Wald, Wasserfall und Lemur",
          "Karibotel: Steinstufen und Holzgeländer am Gartenhang, mit Baumfarnen und einem Baum der Reisenden",
          "Karibotel: das Schild an der Straße, Steinstufen führen durch den Garten zu den Bungalows"
        ],
        "mg": [
          "Karibotel: bungalow manana tafo mideza eo an-tampon'ny bozaka maitso, misy ny anaran'ny hotely amin'ny litera manga ary havoana misy ala any aoriana",
          "Karibotel: ny dobo filomanosana, misy ravinala eo ampitany, ary ny tanàna sy ny havoana maitso any lavitra",
          "Karibotel: ny renirano sy ny lohasaha hita avy eo amin'ny varavaran'ny bungalow misokatra",
          "Karibotel: efitrano misy fandriana lehibe, lay moka, talantalana hazo ary sarin'ny varika eo amin'ny rindrina",
          "Karibotel: efitra fandroana misy rindrina vato avy amin'ny renirano",
          "Karibotel: ny efitrano fisakafoana, misy lamba latabatra mena sy varavarankely manodidina",
          "Karibotel: toerana fipetrahana misy varavarankely lehibe manatrika ny lohasaha sy ala hosodoko eo amin'ny rindrina",
          "Karibotel: ny fandraisana, eo anoloan'ny sary hosodoko misy ala, riandrano ary varika",
          "Karibotel: tohatra vato sy fefy hazo mianika ny tehezan'ny zaridaina, misy ampangabe sy ravinala",
          "Karibotel: ny takelaka eo amoron-dalana, misy tohatra vato miakatra mamakivaky ny zaridaina mankany amin'ny bungalow"
        ]
      }
    },
    "kambana-residence": {
      "desc": {
        "en": "Self-catering apartments at Tsararano, 2 km from the village, overlooking the rocky Namorona gorge. Three (3) units (Laguna, Tequila, Vinho) or the whole apartment for up to 15. Solar electricity, hot water, 24-hour reception; meals with two (2) hours' notice.",
        "fr": "Appartements avec cuisine à Tsararano, à 2 km du village, surplombant les gorges rocheuses de la Namorona. Trois (3) logements (Laguna, Tequila, Vinho) ou l’appartement entier jusqu’à 15 personnes. Électricité solaire, eau chaude, réception 24 h/24 ; repas sur demande deux (2) heures à l’avance.",
        "de": "Ferienwohnungen mit Küche in Tsararano, 2 km vom Ort, mit Blick auf die felsige Schlucht der Namorona. Drei (3) Einheiten (Laguna, Tequila, Vinho) oder die ganze Wohnung für bis zu 15 Personen. Solarstrom, Warmwasser, Rezeption rund um die Uhr; Mahlzeiten mit zwei (2) Stunden Vorlauf.",
        "mg": "Trano fonenana misy lakozia ao Tsararano, 2 km miala ny tanàna, manatrika ny hantsana vatoin'ny Namorona. Trano telo (3) (Laguna, Tequila, Vinho) na ny trano manontolo ho an'olona 15 hatramin'ny farany. Herinaratra avy amin'ny masoandro, rano mafana, fandraisana vahiny 24 ora; sakafo raha angatahina adiny roa (2) mialoha."
      },
      "price": {
        "en": "From about 105,000 Ar (€21) / night",
        "fr": "À partir d’environ 105 000 Ar (21 €) / nuit",
        "de": "Ab etwa 105.000 Ar (21 €) / Nacht",
        "mg": "Manomboka amin'ny 105 000 Ar (21 €) eo ho eo / alina"
      },
      "contact.note": {
        "en": "WhatsApp +261 34 36 588 09. Staff arrange transport and park entry reservations.",
        "fr": "WhatsApp +261 34 36 588 09. L’équipe organise le transport et les réservations d’entrée au parc.",
        "de": "WhatsApp +261 34 36 588 09. Das Team organisiert Transport und Reservierungen für den Parkeintritt.",
        "mg": "WhatsApp +261 34 36 588 09. Ny mpiasa no mikarakara ny fitaterana sy ny famandrihana fidirana amin'ny valan-javaboahary."
      },
      "gallery[].alt": {
        "en": [
          "The Kambana Résidence sign, offering guest rooms, meals and a furnished apartment, with terraced gardens behind it",
          "The paved drive climbing between stone walls, past tree ferns and banana plants, Kambana Résidence",
          "Room at Kambana Résidence",
          "Restaurant or common area at Kambana Résidence",
          "View from Kambana Résidence"
        ],
        "fr": [
          "Le panneau de Kambana Résidence, qui annonce chambres d’hôtes, table d’hôtes et appartement meublé, devant des jardins en terrasses",
          "L’allée bétonnée qui monte entre des murs de pierre, parmi les fougères arborescentes et les bananiers, Kambana Résidence",
          "Kambana Résidence : une chambre",
          "Kambana Résidence : restaurant ou espace commun",
          "Kambana Résidence : la vue"
        ],
        "de": [
          "Das Schild der Kambana Résidence mit Gästezimmern, Mahlzeiten und möblierter Wohnung, dahinter Terrassengärten",
          "Die befestigte Zufahrt zwischen Steinmauern, vorbei an Baumfarnen und Bananenstauden, Kambana Résidence",
          "Kambana Résidence: ein Zimmer",
          "Kambana Résidence: Restaurant oder Gemeinschaftsbereich",
          "Kambana Résidence: die Aussicht"
        ],
        "mg": [
          "Ny takelaka famantarana an'i Kambana Résidence, milaza efitrano, sakafo ary trano misy fanaka, miaraka amin'ny zaridaina mitohatohatra ao ambadika",
          "Ny lalana mihanika eo anelanelan'ny rindrina vato, mandalo ny fanjana sy ny akondro, Kambana Résidence",
          "Kambana Résidence: efitrano iray",
          "Kambana Résidence: trano fisakafoana na toerana iombonana",
          "Kambana Résidence: ny fijery"
        ]
      }
    },
    "soa-lodge": {
      "desc": {
        "en": "A small family-run lodge with three (3) hand-painted bungalows on a hillside, panoramic views, a bar, laundry, and packed lunches for park days. Expect a lot of steps.",
        "fr": "Un petit lodge familial avec trois (3) bungalows peints à la main sur une colline, une vue panoramique, un bar, une blanchisserie et des paniers-repas pour les journées au parc. Prévoyez beaucoup de marches.",
        "de": "Eine kleine, familiengeführte Lodge mit drei (3) handbemalten Bungalows am Hang, Panoramablick, Bar, Wäscheservice und Lunchpaketen für Parktage. Rechnen Sie mit vielen Stufen.",
        "mg": "Lodge kely tantanan'ny fianakaviana iray, misy bungalow telo (3) voaloko tanana eo amin'ny havoana, fijery manodidina, bar, fanasana lamba, ary sakafo entina ho an'ny andro any amin'ny valan-javaboahary. Tohatra maro no hiakarana."
      },
      "price": {
        "en": "120,000–250,000 Ar / night",
        "fr": "120 000–250 000 Ar / nuit",
        "de": "120.000–250.000 Ar / Nacht",
        "mg": "120 000–250 000 Ar / alina"
      },
      "wifiNote": {
        "en": "Available, but poor",
        "fr": "Disponible, mais faible",
        "de": "Vorhanden, aber schwach",
        "mg": "Misy, saingy malemy"
      },
      "rooms": {
        "en": [
          { "type": "Double", "price": "120,000 Ar" },
          { "type": "Family room for 4", "price": "200,000 Ar" },
          { "type": "Studio for 2, with kitchen", "price": "250,000 Ar" },
          { "type": "Extra bed", "price": "40,000 Ar" }
        ],
        "fr": [
          { "type": "Double", "price": "120 000 Ar" },
          { "type": "Chambre familiale pour 4", "price": "200 000 Ar" },
          { "type": "Studio pour 2, avec cuisine", "price": "250 000 Ar" },
          { "type": "Lit supplémentaire", "price": "40 000 Ar" }
        ],
        "de": [
          { "type": "Doppelzimmer", "price": "120.000 Ar" },
          { "type": "Familienzimmer für 4", "price": "200.000 Ar" },
          { "type": "Studio für 2, mit Küche", "price": "250.000 Ar" },
          { "type": "Zusatzbett", "price": "40.000 Ar" }
        ],
        "mg": [
          { "type": "Fandriana roa olona", "price": "120 000 Ar" },
          { "type": "Efitrano ho an'ny fianakaviana, olona 4", "price": "200 000 Ar" },
          { "type": "Studio ho an'ny olona 2, misy lakozia", "price": "250 000 Ar" },
          { "type": "Fandriana fanampiny", "price": "40 000 Ar" }
        ]
      },
      "meals": {
        "en": [
          "Order meals ahead, breakfast too",
          "Breakfast: 20,000–28,000 Ar",
          "Lunch or dinner: 25,000–60,000 Ar"
        ],
        "fr": [
          "Commandez les repas à l’avance, y compris le petit-déjeuner",
          "Petit-déjeuner : 20 000–28 000 Ar",
          "Déjeuner ou dîner : 25 000–60 000 Ar"
        ],
        "de": [
          "Bestellen Sie die Mahlzeiten im Voraus, auch das Frühstück",
          "Frühstück: 20.000–28.000 Ar",
          "Mittag- oder Abendessen: 25.000–60.000 Ar"
        ],
        "mg": [
          "Baikoy mialoha ny sakafo, anisan'izany ny sakafo maraina",
          "Sakafo maraina: 20 000–28 000 Ar",
          "Sakafo antoandro na hariva: 25 000–60 000 Ar"
        ]
      },
      "features": {
        "en": ["Sister hotel in Antsirabe"],
        "fr": ["Hôtel jumeau à Antsirabe"],
        "de": ["Schwesterhotel in Antsirabe"],
        "mg": ["Manana hotely mpiray tampo any Antsirabe"]
      },
      "contact.note": {
        "en": "Wi-Fi can be intermittent.",
        "fr": "Le Wi-Fi peut être irrégulier.",
        "de": "Das WLAN kann unzuverlässig sein.",
        "mg": "Mety tapatapaka ny Wi-Fi."
      },
      "gallery[].alt": {
        "en": [
          "Two timber bungalows with steep roofs among the garden plants on the hillside at Soa Guest Lodge",
          "The view from Soa Guest Lodge over the village and valley, with timber bungalows on the slope and green hills beyond",
          "Gateposts painted Tongasoa and Welcome at the foot of Soa Guest Lodge's stone steps, with two people climbing them",
          "Stone steps with a rope handrail up to a timber building at Soa Guest Lodge",
          "A room at Soa Guest Lodge through its open doors, with a double bed, a mosquito net and a sunburst of dark wood on the wall",
          "Three beds under the sloping timber roof of a loft at Soa Guest Lodge",
          "Wooden stairs up to the loft at Soa Guest Lodge, the rail cut into figures carrying pots on their heads",
          "Wooden tables in the dining room at Soa Guest Lodge, with a hatch through to the kitchen",
          "A wooden desk at Soa Guest Lodge with three white cut-out figures, lit from behind",
          "A timber verandah with a table and a view of the forested hills at Soa Guest Lodge",
          "A chair made of branches on a balcony above the bungalows at Soa Guest Lodge",
          "The valley seen between carved wooden figures on the covered terrace at Soa Guest Lodge",
          "A tiled washroom at Soa Guest Lodge with three basins and a shower"
        ],
        "fr": [
          "Soa Guest Lodge : deux bungalows en bois au toit pentu, parmi les plantes du jardin sur la colline",
          "Soa Guest Lodge : la vue sur le village et la vallée, avec des bungalows en bois sur la pente et les collines vertes au loin",
          "Soa Guest Lodge : des piliers peints « Tongasoa » et « Welcome » en bas des marches de pierre, que montent deux personnes",
          "Soa Guest Lodge : des marches de pierre et une main courante en corde montent vers un bâtiment en bois",
          "Soa Guest Lodge : une chambre vue par ses portes ouvertes, avec un lit double, une moustiquaire et un soleil de bois sombre au mur",
          "Soa Guest Lodge : trois lits sous le toit en pente d’une mezzanine en bois",
          "Soa Guest Lodge : l’escalier de bois vers la mezzanine, sa rampe découpée en silhouettes portant des cruches sur la tête",
          "Soa Guest Lodge : des tables en bois dans la salle à manger, avec un passe-plat vers la cuisine",
          "Soa Guest Lodge : un comptoir en bois orné de trois silhouettes blanches découpées, éclairées par l’arrière",
          "Soa Guest Lodge : une véranda en bois avec une table et la vue sur les collines boisées",
          "Soa Guest Lodge : un siège en branches sur un balcon, au-dessus des bungalows",
          "Soa Guest Lodge : la vallée entre des statues de bois sculpté, sur la terrasse couverte",
          "Soa Guest Lodge : une salle d’eau carrelée avec trois lavabos et une douche"
        ],
        "de": [
          "Soa Guest Lodge: zwei Holzbungalows mit steilen Dächern zwischen Gartenpflanzen am Hang",
          "Soa Guest Lodge: Blick auf Ort und Tal, mit Holzbungalows am Hang und grünen Hügeln dahinter",
          "Soa Guest Lodge: Torpfeiler mit der Aufschrift „Tongasoa“ und „Welcome“ am Fuß der Steinstufen, zwei Menschen steigen hinauf",
          "Soa Guest Lodge: Steinstufen mit Seilgeländer führen zu einem Holzgebäude",
          "Soa Guest Lodge: ein Zimmer durch die offenen Türen gesehen, mit Doppelbett, Moskitonetz und einer Sonne aus dunklem Holz an der Wand",
          "Soa Guest Lodge: drei Betten unter dem schrägen Holzdach im Dachgeschoss",
          "Soa Guest Lodge: Holztreppe ins Dachgeschoss, das Geländer ausgesägt als Figuren mit Krügen auf dem Kopf",
          "Soa Guest Lodge: Holztische im Speisesaal, mit einer Durchreiche zur Küche",
          "Soa Guest Lodge: ein Holztresen mit drei ausgesägten weißen Figuren, von hinten beleuchtet",
          "Soa Guest Lodge: eine Holzveranda mit Tisch und Blick auf die bewaldeten Hügel",
          "Soa Guest Lodge: ein Stuhl aus Ästen auf einem Balkon über den Bungalows",
          "Soa Guest Lodge: das Tal zwischen geschnitzten Holzfiguren auf der überdachten Terrasse",
          "Soa Guest Lodge: ein gefliester Waschraum mit drei Waschbecken und einer Dusche"
        ],
        "mg": [
          "Soa Guest Lodge: bungalow hazo roa misy tafo mideza, eo anivon'ny zavamaniry ao amin'ny zaridaina eo amin'ny havoana",
          "Soa Guest Lodge: ny fijery ny tanàna sy ny lohasaha, misy bungalow hazo eo amin'ny havoana sy tendrombohitra maitso any ambadika",
          "Soa Guest Lodge: andry vavahady misy soratra hoe Tongasoa sy Welcome eo am-pototry ny tohatra vato, misy olona roa miakatra",
          "Soa Guest Lodge: tohatra vato misy fihazonana tady miakatra any amin'ny trano hazo",
          "Soa Guest Lodge: efitrano hita avy eo am-baravarana misokatra, misy fandriana lehibe, lay moka ary masoandro hazo eo amin'ny rindrina",
          "Soa Guest Lodge: fandriana telo ao ambanin'ny tafo hazo mideza, eo amin'ny mezzanine",
          "Soa Guest Lodge: tohatra hazo miakatra any amin'ny mezzanine, misy sarin'olona mitondra siny eo an-doha voatetika eo amin'ny fihazonana",
          "Soa Guest Lodge: latabatra hazo ao amin'ny efitrano fisakafoana, misy varavarankely mankany an-dakozia",
          "Soa Guest Lodge: birao hazo misy sarin'olona fotsy telo voatetika, misy jiro ao ambadika",
          "Soa Guest Lodge: lavarangana hazo misy latabatra, mijery ny havoana misy ala",
          "Soa Guest Lodge: seza vita amin'ny rantsan-kazo eo amin'ny lavarangana, mijery ireo bungalow",
          "Soa Guest Lodge: ny lohasaha hita eo anelanelan'ny sarivongana hazo, eo amin'ny lavarangana misy tafo",
          "Soa Guest Lodge: efitra fandroana misy taila, misy lavabo telo sy douche"
        ]
      }
    },
    "la-palmeraie": {
      "desc": {
        "en": "Budget rooms in the middle of the village, behind the market. Two (2) have their own shower and toilet; the rest share an outdoor washroom block with hot showers. Mosquito nets, Wi-Fi and a night watchman. Malagasy dishes are cooked on request, and a restaurant sits across the street.",
        "fr": "Chambres à petit prix au cœur du village, derrière le marché. Deux (2) ont leur propre douche et toilettes ; les autres partagent un bloc sanitaire extérieur avec douches chaudes. Moustiquaires, Wi-Fi et gardien de nuit. Plats malgaches préparés sur demande, et un restaurant se trouve en face.",
        "de": "Günstige Zimmer mitten im Ort, hinter dem Markt. Zwei (2) haben eigene Dusche und Toilette; die übrigen teilen sich einen Waschraum im Freien mit warmen Duschen. Moskitonetze, WLAN und ein Nachtwächter. Madagassische Gerichte werden auf Wunsch gekocht, und gegenüber liegt ein Restaurant.",
        "mg": "Efitrano mora vidy eo afovoan'ny tanàna, ao ambadiky ny tsena. Efitrano roa (2) no manana fandroana sy kabone ao anatiny; ny hafa mampiasa ny fandroana sy kabone iombonana any ivelany, misy rano mafana. Lay, Wi-Fi ary mpiambina alina. Mahandro sakafo malagasy raha angatahina, ary misy trano fisakafoana eo ampitan'ny lalana."
      },
      "price": {
        "en": "35,000–85,000 Ar / night",
        "fr": "35 000–85 000 Ar / nuit",
        "de": "35.000–85.000 Ar / Nacht",
        "mg": "35 000–85 000 Ar / alina"
      },
      "contact.note": {
        "en": "Au centre du village, derrière le marché.",
        "fr": "Au centre du village, derrière le marché.",
        "de": "Mitten im Ort, hinter dem Markt.",
        "mg": "Eo afovoan'ny tanàna, ao ambadiky ny tsena."
      },
      "meals": {
        "en": ["Malagasy dishes on request, from 7,000 Ar"],
        "fr": ["Plats malgaches sur demande, à partir de 7 000 Ar"],
        "de": ["Madagassische Gerichte auf Wunsch, ab 7.000 Ar"],
        "mg": ["Sakafo malagasy raha angatahina, manomboka amin'ny 7 000 Ar"]
      },
      "features": {
        "en": ["Two (2) rooms with their own shower and toilet; the others use the outdoor washroom block", "Laundry service (ask for the price)", "MVola (mobile money) accepted at reception"],
        "fr": ["Deux (2) chambres avec douche et toilettes privées ; les autres utilisent le bloc sanitaire extérieur", "Service de blanchisserie (prix sur demande)", "MVola (paiement mobile) accepté à la réception"],
        "de": ["Zwei (2) Zimmer mit eigener Dusche und Toilette; die übrigen nutzen den Waschraum im Freien", "Wäscheservice (Preis auf Anfrage)", "MVola (mobiles Bezahlen) an der Rezeption"],
        "mg": ["Efitrano roa (2) misy fandroana sy kabone manokana; ny hafa mampiasa ny fandroana iombonana any ivelany", "Manasa lamba (anontanio ny vidiny)", "Azo andoavana amin'ny MVola eo amin'ny fandraisana"]
      },
      "gallery[].alt": {
        "en": [
          "The reception door with its painted La Palmeraie sign, on a stone-paved yard, with forested hills beyond",
          "A stone-paved path between shrubs and trees, La Palmeraie",
          "Three beds with striped sheets and rolled-up bedding, and a table with chairs, La Palmeraie",
          "A double bed and a single bed under a knotted mosquito net, with a doorway to a tiled washroom, La Palmeraie",
          "A bed with a floral cover under a mosquito net, on a red-painted floor, La Palmeraie",
          "The garden behind La Palmeraie: papaya and banana trees, a washing line and forested hills",
          "A covered veranda with a wooden lattice gate, a table and a mosaic-tiled floor, La Palmeraie",
          "The outdoor washroom block, a shower with a bucket and a toilet behind white wooden doors, La Palmeraie"
        ],
        "fr": [
          "La porte de la réception et son enseigne peinte La Palmeraie, sur une cour pavée, avec des collines boisées au loin",
          "Une allée pavée entre arbustes et arbres, La Palmeraie",
          "Trois lits aux draps rayés, la literie roulée, et une table avec des chaises, La Palmeraie",
          "Un lit double et un lit simple sous une moustiquaire nouée, avec une porte vers une salle d’eau carrelée, La Palmeraie",
          "Un lit au couvre-lit fleuri sous une moustiquaire, sur un sol peint en rouge, La Palmeraie",
          "Le jardin derrière La Palmeraie : papayers et bananiers, une corde à linge et des collines boisées",
          "Une véranda couverte avec un portillon en treillis de bois, une table et un sol en mosaïque, La Palmeraie",
          "Le bloc sanitaire extérieur, une douche avec un seau et des toilettes derrière des portes en bois blanc, La Palmeraie"
        ],
        "de": [
          "Die Tür der Rezeption mit dem gemalten Schild La Palmeraie, an einem gepflasterten Hof, dahinter bewaldete Hügel",
          "Ein gepflasterter Weg zwischen Sträuchern und Bäumen, La Palmeraie",
          "Drei Betten mit gestreiften Laken und eingerolltem Bettzeug, dazu ein Tisch mit Stühlen, La Palmeraie",
          "Ein Doppelbett und ein Einzelbett unter einem geknoteten Moskitonetz, mit einer Tür zu einem gefliesten Waschraum, La Palmeraie",
          "Ein Bett mit geblümter Decke unter einem Moskitonetz, auf rot gestrichenem Boden, La Palmeraie",
          "Der Garten hinter La Palmeraie: Papaya- und Bananenbäume, eine Wäscheleine und bewaldete Hügel",
          "Eine überdachte Veranda mit einem Holzgittertor, einem Tisch und Mosaikboden, La Palmeraie",
          "Der Waschraum im Freien, eine Dusche mit Eimer und eine Toilette hinter weißen Holztüren, La Palmeraie"
        ],
        "mg": [
          "Ny varavaran'ny fandraisana misy ny soratra La Palmeraie voaloko, eo amin'ny tokotany voarafitra vato, misy havoana misy ala any ankoatra",
          "Lalana voarafitra vato eo anelanelan'ny kirihitra sy hazo, La Palmeraie",
          "Fandriana telo misy lamba voatsipika sy firakotra voahodina, ary latabatra misy seza, La Palmeraie",
          "Fandriana roa olona sy fandriana iray olona eo ambanin'ny lay voafatotra, misy varavarana mankany amin'ny efitra fandroana misy taila, La Palmeraie",
          "Fandriana misy firakotra misy voninkazo eo ambanin'ny lay, amin'ny tany voaloko mena, La Palmeraie",
          "Ny zaridaina ao ambadiky ny La Palmeraie: papay sy akondro, tady fanahazana lamba ary havoana misy ala",
          "Lavarangana misy tafo, misy vavahady hazo voaharatra, latabatra ary tany mozaika, La Palmeraie",
          "Ny trano fandroana any ivelany, fandroana misy siny sy kabone ao ambadiky ny varavarana hazo fotsy, La Palmeraie"
        ]
      }
    },
    "manja-hotel": {
      "desc": {
        "en": "Hillside bungalows overlooking the village, with a bar and one of Ranomafana's busiest restaurants. Rooms are dated but clean — hot water, mosquito net, fan. A steep climb to the rooms, with porter help available.",
        "fr": "Bungalows à flanc de colline surplombant le village, avec un bar et l’un des restaurants les plus fréquentés de Ranomafana. Chambres datées mais propres — eau chaude, moustiquaire, ventilateur. Montée raide jusqu’aux chambres, avec porteurs disponibles.",
        "de": "Bungalows am Hang über dem Ort, mit Bar und einem der belebtesten Restaurants von Ranomafana. Die Zimmer sind in die Jahre gekommen, aber sauber – Warmwasser, Moskitonetz, Ventilator. Steiler Aufstieg zu den Zimmern, Träger helfen mit dem Gepäck.",
        "mg": "Bungalow eo amin'ny havoana manatrika ny tanàna, misy bar ary iray amin'ireo trano fisakafoana be mpanjifa indrindra eto Ranomafana. Efa antitra ny efitrano saingy madio — rano mafana, lay, vantilatera. Mideza ny fiakarana mankany amin'ny efitrano, misy mpitondra entana manampy."
      },
      "price": {
        "en": "80,000–100,000 Ar / night",
        "fr": "80 000–100 000 Ar / nuit",
        "de": "80.000–100.000 Ar / Nacht",
        "mg": "80 000–100 000 Ar / alina"
      },
      "wifiNote": {
        "en": "In the restaurant",
        "fr": "Au restaurant",
        "de": "Im Restaurant",
        "mg": "Ao amin'ny trano fisakafoana"
      },
      "rooms": {
        "en": [
          { "type": "New bungalow: double or twin", "price": "90,000 Ar" },
          { "type": "New bungalow: triple", "price": "100,000 Ar" },
          { "type": "Standard bungalow: double or twin", "price": "80,000 Ar" },
          { "type": "Standard bungalow: mezzanine", "price": "100,000 Ar" },
          { "type": "Room in the building: double or twin", "price": "80,000 Ar" },
          { "type": "Room in the building: triple", "price": "90,000 Ar" },
          { "type": "Room in the building: mezzanine", "price": "100,000 Ar" }
        ],
        "fr": [
          { "type": "Nouveau bungalow : double ou lits jumeaux", "price": "90 000 Ar" },
          { "type": "Nouveau bungalow : triple", "price": "100 000 Ar" },
          { "type": "Bungalow standard : double ou lits jumeaux", "price": "80 000 Ar" },
          { "type": "Bungalow standard : mezzanine", "price": "100 000 Ar" },
          { "type": "Chambre dans le bâtiment : double ou lits jumeaux", "price": "80 000 Ar" },
          { "type": "Chambre dans le bâtiment : triple", "price": "90 000 Ar" },
          { "type": "Chambre dans le bâtiment : mezzanine", "price": "100 000 Ar" }
        ],
        "de": [
          { "type": "Neuer Bungalow: Doppel- oder Zweibettzimmer", "price": "90.000 Ar" },
          { "type": "Neuer Bungalow: Dreibettzimmer", "price": "100.000 Ar" },
          { "type": "Standard-Bungalow: Doppel- oder Zweibettzimmer", "price": "80.000 Ar" },
          { "type": "Standard-Bungalow: Zwischengeschoss", "price": "100.000 Ar" },
          { "type": "Zimmer im Gebäude: Doppel- oder Zweibettzimmer", "price": "80.000 Ar" },
          { "type": "Zimmer im Gebäude: Dreibettzimmer", "price": "90.000 Ar" },
          { "type": "Zimmer im Gebäude: Zwischengeschoss", "price": "100.000 Ar" }
        ],
        "mg": [
          { "type": "Bungalow vaovao: fandriana roa olona na fandriana kely roa", "price": "90 000 Ar" },
          { "type": "Bungalow vaovao: telo olona", "price": "100 000 Ar" },
          { "type": "Bungalow mahazatra: fandriana roa olona na fandriana kely roa", "price": "80 000 Ar" },
          { "type": "Bungalow mahazatra: mezzanine", "price": "100 000 Ar" },
          { "type": "Efitrano ao amin'ny trano: fandriana roa olona na fandriana kely roa", "price": "80 000 Ar" },
          { "type": "Efitrano ao amin'ny trano: telo olona", "price": "90 000 Ar" },
          { "type": "Efitrano ao amin'ny trano: mezzanine", "price": "100 000 Ar" }
        ]
      },
      "ratesNote": {
        "en": "The hotel's rates for 2026, per room per night, all with a private shower and toilet and hot water. Ask whether breakfast is included.",
        "fr": "Tarifs de l’hôtel pour 2026, par chambre et par nuit, tous avec douche et toilettes privées et eau chaude. Demandez si le petit-déjeuner est compris.",
        "de": "Preise des Hotels für 2026, pro Zimmer und Nacht, alle mit eigener Dusche und Toilette und Warmwasser. Fragen Sie, ob das Frühstück inbegriffen ist.",
        "mg": "Ny vidin'ny hotely ho an'ny taona 2026, isaky ny efitrano isan'alina, samy misy douche sy trano fidiovana manokana ary rano mafana. Anontanio raha tafiditra ny sakafo maraina."
      },
      "meals": {
        "en": [
          "Breakfast: from 8,000 Ar",
          "Malagasy breakfast (rice dishes; order the evening before): 2,000–15,000 Ar",
          "Lunch or dinner: 15,000–30,000 Ar",
          "Vegetarian dishes: 10,000–18,000 Ar",
          "Desserts: 2,000–7,000 Ar",
          "Beer 5,000–10,000 Ar, wine 10,000 Ar a glass",
          "The voanjobory (Bambara groundnut stew) is exceptional"
        ],
        "fr": [
          "Petit-déjeuner : à partir de 8 000 Ar",
          "Petit-déjeuner malgache (plats de riz, à commander la veille au soir) : 2 000–15 000 Ar",
          "Déjeuner ou dîner : 15 000–30 000 Ar",
          "Plats végétariens : 10 000–18 000 Ar",
          "Desserts : 2 000–7 000 Ar",
          "Bière 5 000–10 000 Ar, vin 10 000 Ar le verre",
          "Le voanjobory (ragoût de pois bambara) est exceptionnel"
        ],
        "de": [
          "Frühstück: ab 8.000 Ar",
          "Madagassisches Frühstück (Reisgerichte, am Vorabend bestellen): 2.000–15.000 Ar",
          "Mittag- oder Abendessen: 15.000–30.000 Ar",
          "Vegetarische Gerichte: 10.000–18.000 Ar",
          "Desserts: 2.000–7.000 Ar",
          "Bier 5.000–10.000 Ar, Wein 10.000 Ar das Glas",
          "Das Voanjobory (Eintopf aus Bambara-Erdnüssen) ist hervorragend"
        ],
        "mg": [
          "Sakafo maraina: manomboka amin'ny 8 000 Ar",
          "Sakafo maraina malagasy (vary, ampahafantaro ny hariva alohan'io): 2 000–15 000 Ar",
          "Sakafo antoandro na hariva: 15 000–30 000 Ar",
          "Sakafo tsy misy hena: 10 000–18 000 Ar",
          "Tsindrin-tsakafo: 2 000–7 000 Ar",
          "Labiera 5 000–10 000 Ar, divay 10 000 Ar ny vera",
          "Tsara mihoatra ny voanjobory eto"
        ]
      },
      "features": {
        "en": [
          "Restaurant open every day: 06:15–08:00, 12:00–15:00 and 18:00–21:00",
          "Going on the park's night walk? Order dinner at the restaurant at 16:30",
          "Rooms must be free by 10:00",
          "Leaving on a Sunday? Hand in your key and pay before 08:00"
        ],
        "fr": [
          "Restaurant ouvert tous les jours : 06:15–08:00, 12:00–15:00 et 18:00–21:00",
          "Visite nocturne du parc ? Commandez votre dîner au restaurant à 16h30",
          "Les chambres doivent être libérées avant 10h",
          "Départ un dimanche ? Rendez la clé et réglez avant 8h"
        ],
        "de": [
          "Restaurant täglich geöffnet: 06:15–08:00, 12:00–15:00 und 18:00–21:00",
          "Nachtwanderung im Park? Bestellen Sie Ihr Abendessen um 16:30 Uhr im Restaurant",
          "Die Zimmer müssen bis 10:00 Uhr frei sein",
          "Abreise an einem Sonntag? Geben Sie den Schlüssel ab und zahlen Sie vor 8:00 Uhr"
        ],
        "mg": [
          "Misokatra isan'andro ny trano fisakafoana: 06:15–08:00, 12:00–15:00 ary 18:00–21:00",
          "Handeha hitsidika ny valan-javaboary amin'ny alina? Mandrosoa mandidy ny sakafo hariva ao amin'ny trano fisakafoana amin'ny 16:30",
          "Tsy maintsy foana alohan'ny 10:00 ny efitrano",
          "Handeha amin'ny alahady? Avereno ny lakile ary aloavy ny vola alohan'ny 08:00"
        ]
      },
      "contact.note": {
        "en": "If one number doesn't answer, try the others. The hotel's menu also gives otelmanja@gmail.com.",
        "fr": "Si un numéro ne répond pas, essayez les autres. La carte de l’hôtel indique aussi otelmanja@gmail.com.",
        "de": "Wenn eine Nummer nicht antwortet, versuchen Sie die anderen. Die Speisekarte des Hotels nennt auch otelmanja@gmail.com.",
        "mg": "Raha tsy mamaly ny laharana iray, andramo ireo hafa. Ny lisitry ny sakafon'ny hotely dia manome koa ny otelmanja@gmail.com."
      },
      "gallery[].alt": {
        "en": [
          "A row of white bungalows with tin roofs at Manja Hotel",
          "Red-leaved shrubs in the garden at Manja Hotel, with green hills across the valley",
          "The Hotel Manja sign and the restaurant terrace behind yellow trumpet flowers",
          "The two-storey block of rooms and its outside staircase at Manja Hotel",
          "A room with a large bed and a mosquito net at Manja Hotel",
          "A room with two beds, mosquito nets and a wall fan at Manja Hotel",
          "A bathroom with a shower at Manja Hotel",
          "Two mattresses on the mezzanine under the roof at Manja Hotel",
          "The wood-panelled dining room at Manja Hotel, with a gecko wall hanging in front",
          "The wooden bar at Manja Hotel"
        ],
        "fr": [
          "Manja Hotel : une rangée de bungalows blancs aux toits de tôle",
          "Manja Hotel : des arbustes aux feuilles rouges dans le jardin, et des collines vertes de l’autre côté de la vallée",
          "Manja Hotel : l’enseigne et la terrasse du restaurant derrière des fleurs jaunes en trompette",
          "Manja Hotel : le bâtiment de chambres à un étage et son escalier extérieur",
          "Manja Hotel : une chambre avec un grand lit et une moustiquaire",
          "Manja Hotel : une chambre à deux lits, avec moustiquaires et ventilateur mural",
          "Manja Hotel : une salle de bain avec douche",
          "Manja Hotel : deux matelas dans une mezzanine sous le toit",
          "Manja Hotel : la salle à manger lambrissée, derrière une tenture aux geckos",
          "Manja Hotel : le bar en bois"
        ],
        "de": [
          "Manja Hotel: eine Reihe weißer Bungalows mit Blechdächern",
          "Manja Hotel: Sträucher mit roten Blättern im Garten, grüne Hügel jenseits des Tals",
          "Manja Hotel: das Schild und die Restaurantterrasse hinter gelben Trompetenblüten",
          "Manja Hotel: das zweistöckige Zimmergebäude mit seiner Außentreppe",
          "Manja Hotel: ein Zimmer mit großem Bett und Moskitonetz",
          "Manja Hotel: ein Zimmer mit zwei Betten, Moskitonetzen und Wandventilator",
          "Manja Hotel: ein Bad mit Dusche",
          "Manja Hotel: zwei Matratzen im Zwischengeschoss unter dem Dach",
          "Manja Hotel: der holzverkleidete Speisesaal, davor ein Wandbehang mit Geckos",
          "Manja Hotel: die Holzbar"
        ],
        "mg": [
          "Manja Hotel: bungalow fotsy mifanesy misy tafo vy",
          "Manja Hotel: zavamaniry mena ravina ao amin'ny zaridaina, ary havoana maitso any ampitan'ny lohasaha",
          "Manja Hotel: ny takelaka sy ny terasin'ny trano fisakafoana ao ambadiky ny voninkazo mavo",
          "Manja Hotel: ny trano misy efitrano roa rihana sy ny tohatra ivelany",
          "Manja Hotel: efitrano misy fandriana lehibe sy lay moka",
          "Manja Hotel: efitrano misy fandriana roa, lay moka ary vantilatera amin'ny rindrina",
          "Manja Hotel: efitra fandroana misy douche",
          "Manja Hotel: kidoro roa ao amin'ny mezzanine ambanin'ny tafo",
          "Manja Hotel: ny efitrano fisakafoana misy rindrina hazo, ary lamba misy sarin'androngo eo aloha",
          "Manja Hotel: ny bar hazo"
        ]
      }
    },
    "ihary-hotel": {
      "desc": {
        "en": "Twenty-two (22) rooms on the bank of the Namorona, a few kilometres from the park entrance, with river access and a riverside restaurant. Basic and ageing, with mosquito nets in the bungalows, but the river-facing rooms have the best view in the village.",
        "fr": "Vingt-deux (22) chambres au bord de la Namorona, à quelques kilomètres de l’entrée du parc, avec accès à la rivière et restaurant au bord de l’eau. Simple et vieillissant, avec des moustiquaires dans les bungalows, mais les chambres côté rivière ont la plus belle vue du village.",
        "de": "Zweiundzwanzig (22) Zimmer am Ufer der Namorona, wenige Kilometer vom Parkeingang, mit Zugang zum Fluss und Restaurant am Wasser. Einfach und in die Jahre gekommen, mit Moskitonetzen in den Bungalows, aber die Zimmer zum Fluss haben die schönste Aussicht im Ort.",
        "mg": "Efitrano roa amby roapolo (22) eo amoron'ny Namorona, kilaometatra vitsivitsy miala ny fidirana amin'ny valan-javaboahary, misy fidinana amin'ny renirano ary trano fisakafoana amoron-drano. Tsotra sady efa antitra, misy lay ao amin'ny bungalow, saingy ireo efitrano manatrika ny renirano no manana fijery tsara indrindra ao an-tanàna."
      },
      "price": {
        "en": "75,000–180,000 Ar / night",
        "fr": "75 000–180 000 Ar / nuit",
        "de": "75.000–180.000 Ar / Nacht",
        "mg": "75 000–180 000 Ar / alina"
      },
      "wifiNote": {
        "en": "In the restaurant",
        "fr": "Au restaurant",
        "de": "Im Restaurant",
        "mg": "Ao amin'ny trano fisakafoana"
      },
      "rooms": {
        "en": [
          { "type": "Bungalow, single", "price": "75,000 Ar" },
          { "type": "Bungalow, double or twin", "price": "85,000 Ar" },
          { "type": "Bungalow, triple (1 double + 1 single bed)", "price": "120,000 Ar" },
          { "type": "Bungalow, family for 4 (1 double + 2 single beds)", "price": "150,000 Ar" },
          { "type": "Room, double", "price": "140,000 Ar" },
          { "type": "Room, twin", "price": "150,000 Ar" },
          { "type": "Room, triple", "price": "180,000 Ar" }
        ],
        "fr": [
          { "type": "Bungalow, simple", "price": "75 000 Ar" },
          { "type": "Bungalow, double ou twin", "price": "85 000 Ar" },
          { "type": "Bungalow, triple (1 lit double + 1 lit simple)", "price": "120 000 Ar" },
          { "type": "Bungalow, familial pour 4 (1 lit double + 2 lits simples)", "price": "150 000 Ar" },
          { "type": "Chambre, double", "price": "140 000 Ar" },
          { "type": "Chambre, twin", "price": "150 000 Ar" },
          { "type": "Chambre, triple", "price": "180 000 Ar" }
        ],
        "de": [
          { "type": "Bungalow, Einzelzimmer", "price": "75.000 Ar" },
          { "type": "Bungalow, Doppel- oder Zweibettzimmer", "price": "85.000 Ar" },
          { "type": "Bungalow, Dreibettzimmer (1 Doppelbett + 1 Einzelbett)", "price": "120.000 Ar" },
          { "type": "Bungalow, Familienzimmer für 4 (1 Doppelbett + 2 Einzelbetten)", "price": "150.000 Ar" },
          { "type": "Zimmer, Doppelzimmer", "price": "140.000 Ar" },
          { "type": "Zimmer, Zweibettzimmer", "price": "150.000 Ar" },
          { "type": "Zimmer, Dreibettzimmer", "price": "180.000 Ar" }
        ],
        "mg": [
          { "type": "Bungalow, olona iray", "price": "75 000 Ar" },
          { "type": "Bungalow, fandriana roa olona na fandriana kely roa", "price": "85 000 Ar" },
          { "type": "Bungalow, olona telo (fandriana roa olona 1 + fandriana kely 1)", "price": "120 000 Ar" },
          { "type": "Bungalow, fianakaviana olona 4 (fandriana roa olona 1 + fandriana kely 2)", "price": "150 000 Ar" },
          { "type": "Efitrano, fandriana roa olona", "price": "140 000 Ar" },
          { "type": "Efitrano, fandriana kely roa", "price": "150 000 Ar" },
          { "type": "Efitrano, olona telo", "price": "180 000 Ar" }
        ]
      },
      "ratesNote": {
        "en": "Tourist tax included.",
        "fr": "Taxe et vignette touristiques incluses.",
        "de": "Kurtaxe und Touristenvignette inbegriffen.",
        "mg": "Tafiditra ao ny hetra sy ny vinheta ho an'ny mpizahatany."
      },
      "meals": {
        "en": [
          "Breakfast: 18,000 Ar continental, 20,000 Ar American",
          "Set menu: 60,000 Ar",
          "À la carte (the menu changes daily): starter 20,000 Ar, main course 30,000 Ar, dessert 15,000 Ar"
        ],
        "fr": [
          "Petit-déjeuner : 18 000 Ar continental, 20 000 Ar américain",
          "Menu : 60 000 Ar",
          "À la carte (la carte change chaque jour) : entrée 20 000 Ar, plat 30 000 Ar, dessert 15 000 Ar"
        ],
        "de": [
          "Frühstück: 18.000 Ar kontinental, 20.000 Ar amerikanisch",
          "Menü: 60.000 Ar",
          "À la carte (die Karte wechselt täglich): Vorspeise 20.000 Ar, Hauptgericht 30.000 Ar, Dessert 15.000 Ar"
        ],
        "mg": [
          "Sakafo maraina: 18 000 Ar kaontinantaly, 20 000 Ar amerikanina",
          "Sakafo voalamina: 60 000 Ar",
          "Isaky ny lovia (miova isan'andro ny sakafo): fanombohana 20 000 Ar, sakafo fototra 30 000 Ar, tsindrin-tsakafo 15 000 Ar"
        ]
      },
      "features": {
        "en": ["River access"],
        "fr": ["Accès à la rivière"],
        "de": ["Zugang zum Fluss"],
        "mg": ["Fidinana amin'ny renirano"]
      },
      "contact.note": {
        "en": "16 Poste, Ranomafana 312. Free accommodation for drivers; packed lunches for park visitors.",
        "fr": "16 Poste, Ranomafana 312. Hébergement gratuit pour les chauffeurs ; paniers-repas pour les visiteurs du parc.",
        "de": "16 Poste, Ranomafana 312. Kostenlose Unterkunft für Fahrer; Lunchpakete für Parkbesucher.",
        "mg": "16 Poste, Ranomafana 312. Maimaim-poana ny fandriana ho an'ny mpamily; sakafo entina ho an'ny mpitsidika ny valan-javaboahary."
      },
      "gallery[].alt": {
        "en": [
          "A paved path between brick bungalows with timber shutters at Ihary Hotel, with potted plants and a stone wall at the end",
          "The main building at Ihary Hotel, with three tall brick gables, the reception and clipped shrubs in planters on a cobbled yard",
          "A paved path through the garden at Ihary Hotel down to the river, with green hills beyond",
          "The Namorona River beside Ihary Hotel, with washing on the line by a blue-roofed bungalow and forested hills beyond",
          "The garden at Ihary Hotel, with red and green shrubs, a stone table and forested hills behind",
          "A double room at Ihary Hotel with a four-poster bed and mosquito net, a desk, a fan and its own washroom",
          "A room at Ihary Hotel with three beds under mosquito nets and a washroom at the back",
          "A room at Ihary Hotel with a double bed and two single beds under mosquito nets",
          "A bathroom at Ihary Hotel with a glass shower, a round mirror and a basin on a timber stand",
          "A sitting area at Ihary Hotel with red-cushioned timber sofas and a carved wooden plaque on the wall",
          "The dining room at Ihary Hotel, with red and blue tablecloths under a high timber ceiling",
          "The bar at Ihary Hotel, with six brightly painted stools and carved wooden panels above the counter",
          "The Ihary Hotel sign beside the road: bungalows, restaurant and bar, Wi-Fi and billiards"
        ],
        "fr": [
          "Une allée pavée entre les bungalows de brique aux volets de bois de l’Ihary Hotel, avec des plantes en pot et un mur de pierre au fond",
          "Le bâtiment principal de l’Ihary Hotel, avec trois hauts pignons de brique, la réception et des arbustes taillés en bacs sur une cour pavée",
          "Une allée pavée à travers le jardin de l’Ihary Hotel jusqu’à la rivière, avec des collines vertes au-delà",
          "La Namorona au pied de l’Ihary Hotel, avec du linge qui sèche près d’un bungalow au toit bleu et des collines boisées au-delà",
          "Le jardin de l’Ihary Hotel, avec des arbustes rouges et verts, une table de pierre et des collines boisées derrière",
          "Une chambre double de l’Ihary Hotel avec un lit à baldaquin et sa moustiquaire, un bureau, un ventilateur et son propre cabinet de toilette",
          "Une chambre de l’Ihary Hotel avec trois lits sous moustiquaire et un cabinet de toilette au fond",
          "Une chambre de l’Ihary Hotel avec un lit double et deux lits simples sous moustiquaire",
          "Une salle de bains de l’Ihary Hotel avec une douche vitrée, un miroir rond et un lavabo sur un meuble en bois",
          "Un coin salon de l’Ihary Hotel avec des canapés en bois aux coussins rouges et une plaque de bois sculpté au mur",
          "La salle à manger de l’Ihary Hotel, avec des nappes rouges et bleues sous un haut plafond de bois",
          "Le bar de l’Ihary Hotel, avec six tabourets aux couleurs vives et des panneaux de bois sculpté au-dessus du comptoir",
          "L’enseigne de l’Ihary Hotel au bord de la route : bungalows, restaurant et bar, Wi-Fi et billard"
        ],
        "de": [
          "Ein gepflasterter Weg zwischen Backstein-Bungalows mit Holzläden im Ihary Hotel, mit Topfpflanzen und einer Steinmauer am Ende",
          "Das Haupthaus des Ihary Hotel mit drei hohen Backsteingiebeln, der Rezeption und geschnittenen Sträuchern in Kübeln auf einem gepflasterten Hof",
          "Ein gepflasterter Weg durch den Garten des Ihary Hotel hinunter zum Fluss, dahinter grüne Hügel",
          "Die Namorona neben dem Ihary Hotel, mit Wäsche auf der Leine an einem Bungalow mit blauem Dach und bewaldeten Hügeln dahinter",
          "Der Garten des Ihary Hotel mit roten und grünen Sträuchern, einem Steintisch und bewaldeten Hügeln dahinter",
          "Ein Doppelzimmer im Ihary Hotel mit Himmelbett und Moskitonetz, Schreibtisch, Ventilator und eigenem Bad",
          "Ein Zimmer im Ihary Hotel mit drei Betten unter Moskitonetzen und einem Bad im hinteren Teil",
          "Ein Zimmer im Ihary Hotel mit einem Doppelbett und zwei Einzelbetten unter Moskitonetzen",
          "Ein Bad im Ihary Hotel mit Glasdusche, rundem Spiegel und einem Waschbecken auf einem Holzunterschrank",
          "Eine Sitzecke im Ihary Hotel mit rot gepolsterten Holzsofas und einer geschnitzten Holztafel an der Wand",
          "Der Speisesaal des Ihary Hotel mit roten und blauen Tischdecken unter einer hohen Holzdecke",
          "Die Bar des Ihary Hotel mit sechs bunt bemalten Hockern und geschnitzten Holztafeln über dem Tresen",
          "Das Schild des Ihary Hotel an der Straße: Bungalows, Restaurant und Bar, WLAN und Billard"
        ],
        "mg": [
          "Lalana voarakitra vato eo anelanelan'ireo bungalow biriky misy varavarankely hazo ao amin'ny Ihary Hotel, misy zavamaniry anaty vilia sy rindrina vato any amin'ny farany",
          "Ny trano lehibe ao amin'ny Ihary Hotel, misy tampon-trano biriky avo telo, ny fandraisana ary hazo kely voakarakara anaty vilia eo amin'ny tokotany voarakitra vato",
          "Lalana voarakitra vato mamakivaky ny zaridainan'ny Ihary Hotel mankany amin'ny renirano, misy havoana maitso any ankoatra",
          "Ny reniranon'i Namorona eo akaikin'ny Ihary Hotel, misy lamba hahiana eo anilan'ny bungalow misy tafo manga ary havoana misy ala any ankoatra",
          "Ny zaridainan'ny Ihary Hotel, misy hazo kely mena sy maitso, latabatra vato ary havoana misy ala any aoriana",
          "Efitrano misy fandriana roa olona ao amin'ny Ihary Hotel, misy lay, latabatra fanoratana, fanamafana ary efitra fidiovana manokana",
          "Efitrano ao amin'ny Ihary Hotel misy fandriana telo misy lay ary efitra fidiovana any aoriana",
          "Efitrano ao amin'ny Ihary Hotel misy fandriana roa olona iray sy fandriana kely roa misy lay",
          "Efitra fandroana ao amin'ny Ihary Hotel misy fandroana mitsiraka voahodidina fitaratra, fitaratra boribory ary lavabo eo ambony fanaka hazo",
          "Toerana fipetrahana ao amin'ny Ihary Hotel misy seza lava hazo misy kousin mena ary takelaka hazo voasokitra eo amin'ny rindrina",
          "Ny efitra fisakafoanana ao amin'ny Ihary Hotel, misy lambalatabatra mena sy manga ambanin'ny valindrihana hazo avo",
          "Ny bar ao amin'ny Ihary Hotel, misy seza avo enina miloko mamirapiratra ary takelaka hazo voasokitra eo ambonin'ny kaontera",
          "Ny takelaka anarana Ihary Hotel eo amoron-dalana: bungalow, trano fisakafoana sy bar, Wi-Fi ary billard"
        ]
      }
    },
    "ny-tanana-hotel": {
      "desc": {
        "en": "A hotel and restaurant at Ankevoevo, set around a gravel courtyard: rooms in a two (2)-storey main building with balconies and in single-storey wings along the garden, a swimming pool on a stone terrace, a dining room hung with paintings of Madagascar, a bar with its own infused rum, and a lounge of wicker armchairs. The menu runs from Malagasy dishes such as romazava and tilapia to house specials, pizzas and sandwiches.",
        "fr": "Un hôtel-restaurant à Ankevoevo, disposé autour d’une cour de gravier : des chambres dans un bâtiment principal à étage avec balcons et dans des ailes de plain-pied le long du jardin, une piscine sur une terrasse de pierre, une salle à manger ornée de peintures de Madagascar, un bar qui fait son propre rhum arrangé, et un salon de fauteuils en osier. La carte va des plats malgaches comme le romazava et le tilapia aux spécialités de la maison, pizzas et sandwichs.",
        "de": "Ein Hotel mit Restaurant in Ankevoevo rund um einen Kieshof: Zimmer in einem zweistöckigen Haupthaus mit Balkonen und in ebenerdigen Flügeln am Garten, ein Pool auf einer Steinterrasse, ein Speisesaal mit Gemälden von Madagaskar, eine Bar mit eigenem aromatisiertem Rum und eine Lounge mit Korbsesseln. Die Karte reicht von madagassischen Gerichten wie Romazava und Tilapia bis zu Spezialitäten des Hauses, Pizzen und Sandwiches.",
        "mg": "Hotely sy trano fisakafoana ao Ankevoevo, manodidina tokotany feno vatokely: efitrano ao amin'ny trano lehibe misy rihana sy lavarangana, ary ao amin'ireo trano tsy misy rihana manaraka ny zaridaina, dobo filomanosana eo amin'ny lampivato, efitra fisakafoanana voaravaka sary hosodoko momba an'i Madagasikara, bar manana toaka voatsabo vitany, ary efitra fialan-tsasatra misy seza harefo. Ny sakafo dia manomboka amin'ny sakafo malagasy toy ny romazava sy ny tilapia ka hatramin'ny sakafo manokan'ny trano, pizza ary sandwich."
      },
      "price": {
        "en": "135,000–200,000 Ar / night",
        "fr": "135 000–200 000 Ar / nuit",
        "de": "135.000–200.000 Ar / Nacht",
        "mg": "135 000–200 000 Ar / alina"
      },
      "rooms": {
        "en": [
          {
            "type": "Standard double",
            "price": "135,000 Ar"
          },
          {
            "type": "Superior double",
            "price": "160,000 Ar"
          },
          {
            "type": "Superior twin",
            "price": "170,000 Ar"
          },
          {
            "type": "Triple",
            "price": "180,000 Ar"
          },
          {
            "type": "Family",
            "price": "200,000 Ar"
          },
          {
            "type": "Extra bed",
            "price": "20,000 Ar"
          }
        ],
        "fr": [
          {
            "type": "Double standard",
            "price": "135 000 Ar"
          },
          {
            "type": "Double supérieure",
            "price": "160 000 Ar"
          },
          {
            "type": "Lits jumeaux supérieure",
            "price": "170 000 Ar"
          },
          {
            "type": "Triple",
            "price": "180 000 Ar"
          },
          {
            "type": "Familiale",
            "price": "200 000 Ar"
          },
          {
            "type": "Lit supplémentaire",
            "price": "20 000 Ar"
          }
        ],
        "de": [
          {
            "type": "Doppelzimmer Standard",
            "price": "135.000 Ar"
          },
          {
            "type": "Doppelzimmer Superior",
            "price": "160.000 Ar"
          },
          {
            "type": "Zweibettzimmer Superior",
            "price": "170.000 Ar"
          },
          {
            "type": "Dreibettzimmer",
            "price": "180.000 Ar"
          },
          {
            "type": "Familienzimmer",
            "price": "200.000 Ar"
          },
          {
            "type": "Zustellbett",
            "price": "20.000 Ar"
          }
        ],
        "mg": [
          {
            "type": "Efitrano roa olona tsotra",
            "price": "135 000 Ar"
          },
          {
            "type": "Efitrano roa olona ambony kalitao",
            "price": "160 000 Ar"
          },
          {
            "type": "Fandriana kely roa, ambony kalitao",
            "price": "170 000 Ar"
          },
          {
            "type": "Telo olona",
            "price": "180 000 Ar"
          },
          {
            "type": "Fianakaviana",
            "price": "200 000 Ar"
          },
          {
            "type": "Fandriana fanampiny",
            "price": "20 000 Ar"
          }
        ]
      },
      "ratesNote": {
        "en": "Per room per night. Ask whether breakfast is included.",
        "fr": "Par chambre et par nuit. Demandez si le petit-déjeuner est compris.",
        "de": "Pro Zimmer und Nacht. Fragen Sie, ob das Frühstück inbegriffen ist.",
        "mg": "Isaky ny efitrano isan'alina. Anontanio raha tafiditra ny sakafo maraina."
      },
      "meals": {
        "en": [
          "Breakfast: 12,000–26,000 Ar (Malagasy, simple, continental, American or full)",
          "Malagasy dishes: 19,000–32,000 Ar, with rice and rougail or achard",
          "Other mains (chicken, zebu, pork, shrimp, pasta): 19,000–38,000 Ar",
          "Pizzas, sandwiches and tacos: 17,000–26,000 Ar",
          "Desserts: 10,000–15,000 Ar",
          "Coffee from 4,000 Ar, tea 5,000 Ar, beer 5,000–9,000 Ar"
        ],
        "fr": [
          "Petit-déjeuner : 12 000–26 000 Ar (malgache, simple, continental, américain ou complet)",
          "Plats malgaches : 19 000–32 000 Ar, avec riz et rougail ou achards",
          "Autres plats (poulet, zébu, porc, crevettes, pâtes) : 19 000–38 000 Ar",
          "Pizzas, sandwichs et tacos : 17 000–26 000 Ar",
          "Desserts : 10 000–15 000 Ar",
          "Café à partir de 4 000 Ar, thé 5 000 Ar, bière 5 000–9 000 Ar"
        ],
        "de": [
          "Frühstück: 12.000–26.000 Ar (madagassisch, einfach, kontinental, amerikanisch oder komplett)",
          "Madagassische Gerichte: 19.000–32.000 Ar, mit Reis und Rougail oder Achards",
          "Weitere Hauptgerichte (Huhn, Zebu, Schwein, Garnelen, Pasta): 19.000–38.000 Ar",
          "Pizzen, Sandwiches und Tacos: 17.000–26.000 Ar",
          "Desserts: 10.000–15.000 Ar",
          "Kaffee ab 4.000 Ar, Tee 5.000 Ar, Bier 5.000–9.000 Ar"
        ],
        "mg": [
          "Sakafo maraina: 12 000–26 000 Ar (malagasy, tsotra, kaontinantaly, amerikanina na feno)",
          "Sakafo malagasy: 19 000–32 000 Ar, miaraka amin'ny vary sy rougail na lasary",
          "Laoka hafa (akoho, hen'omby, henan-kisoa, makamba, paty): 19 000–38 000 Ar",
          "Pizza, sandwich ary tacos: 17 000–26 000 Ar",
          "Tsindrin-tsakafo: 10 000–15 000 Ar",
          "Kafe manomboka amin'ny 4 000 Ar, dite 5 000 Ar, labiera 5 000–9 000 Ar"
        ]
      },
      "features": {
        "en": [
          "Swimming pool",
          "Bar with its own infused rum",
          "Lounge with wicker armchairs and books",
          "Parking in the courtyard"
        ],
        "fr": [
          "Piscine",
          "Bar avec son propre rhum arrangé",
          "Salon avec fauteuils en osier et livres",
          "Parking dans la cour"
        ],
        "de": [
          "Pool",
          "Bar mit eigenem aromatisiertem Rum",
          "Lounge mit Korbsesseln und Büchern",
          "Parkplätze im Hof"
        ],
        "mg": [
          "Dobo filomanosana",
          "Bar manana toaka voatsabo vitany",
          "Efitra fialan-tsasatra misy seza harefo sy boky",
          "Fiantsonana ao an-tokotany"
        ]
      },
      "contact.note": {
        "en": "Ankevoevo, Ranomafana.",
        "fr": "Ankevoevo, Ranomafana.",
        "de": "Ankevoevo, Ranomafana.",
        "mg": "Ankevoevo, Ranomafana."
      },
      "gallery[].alt": {
        "en": [
          "The gate with its Ny Tanàna sign, and the hotel across the courtyard, Ny Tanàna Hotel",
          "The swimming pool on a stone terrace, with parasols and hills behind, Ny Tanàna Hotel",
          "The main building, with balconies, above a lawn and a stone staircase, Ny Tanàna Hotel",
          "Single-storey garden rooms along a paved path between hedges, Ny Tanàna Hotel",
          "A room with twin beds, a desk and doors open onto a balcony, Ny Tanàna Hotel",
          "A bathroom with an open shower, Ny Tanàna Hotel",
          "The dining room, with paintings of Madagascar along the walls, Ny Tanàna Hotel",
          "The bar, with its stools and jars of infused rum, Ny Tanàna Hotel",
          "A lounge of wicker armchairs, with a box of books, Ny Tanàna Hotel",
          "View from Ny Tanàna Hotel"
        ],
        "fr": [
          "Le portail et son enseigne Ny Tanàna, et l’hôtel de l’autre côté de la cour, Ny Tanàna Hotel",
          "La piscine sur une terrasse de pierre, avec parasols et collines au fond, Ny Tanàna Hotel",
          "Le bâtiment principal et ses balcons, au-dessus d’une pelouse et d’un escalier de pierre, Ny Tanàna Hotel",
          "Des chambres de plain-pied côté jardin, le long d’une allée dallée entre des haies, Ny Tanàna Hotel",
          "Une chambre avec deux lits, un bureau et des portes ouvertes sur un balcon, Ny Tanàna Hotel",
          "Une salle de bain avec une douche ouverte, Ny Tanàna Hotel",
          "La salle à manger, avec des peintures de Madagascar le long des murs, Ny Tanàna Hotel",
          "Le bar, avec ses tabourets et ses bocaux de rhum arrangé, Ny Tanàna Hotel",
          "Un salon de fauteuils en osier, avec une caisse de livres, Ny Tanàna Hotel",
          "Ny Tanàna Hotel : la vue"
        ],
        "de": [
          "Das Tor mit dem Ny-Tanàna-Schild und das Hotel jenseits des Hofs, Ny Tanàna Hotel",
          "Der Pool auf einer Steinterrasse, mit Sonnenschirmen und Hügeln dahinter, Ny Tanàna Hotel",
          "Das Haupthaus mit Balkonen über einem Rasen und einer Steintreppe, Ny Tanàna Hotel",
          "Ebenerdige Gartenzimmer an einem gepflasterten Weg zwischen Hecken, Ny Tanàna Hotel",
          "Ein Zimmer mit zwei Betten, einem Schreibtisch und offenen Türen zum Balkon, Ny Tanàna Hotel",
          "Ein Bad mit offener Dusche, Ny Tanàna Hotel",
          "Der Speisesaal mit Gemälden von Madagaskar an den Wänden, Ny Tanàna Hotel",
          "Die Bar mit Hockern und Gläsern mit aromatisiertem Rum, Ny Tanàna Hotel",
          "Eine Lounge mit Korbsesseln und einer Kiste Bücher, Ny Tanàna Hotel",
          "Ny Tanàna Hotel: die Aussicht"
        ],
        "mg": [
          "Ny vavahady misy ny takelaka Ny Tanàna, sy ny hotely any ampitan'ny tokotany, Ny Tanàna Hotel",
          "Ny dobo filomanosana eo amin'ny lampivato, misy elo sy havoana any aoriana, Ny Tanàna Hotel",
          "Ny trano lehibe misy lavarangana, ambonin'ny bozaka sy tohatra vato, Ny Tanàna Hotel",
          "Efitrano tsy misy rihana manaraka ny zaridaina, amoron'ny lalana voarafitra vato eo anelanelan'ny fefy maitso, Ny Tanàna Hotel",
          "Efitrano misy fandriana roa, latabatra fanoratana ary varavarana misokatra mankany amin'ny lavarangana, Ny Tanàna Hotel",
          "Efitra fandroana misy douche, Ny Tanàna Hotel",
          "Ny efitra fisakafoanana, misy sary hosodoko momba an'i Madagasikara manaraka ny rindrina, Ny Tanàna Hotel",
          "Ny bar, misy seza avo sy siny misy toaka voatsabo, Ny Tanàna Hotel",
          "Efitra fialan-tsasatra misy seza harefo, sy boaty feno boky, Ny Tanàna Hotel",
          "Ny Tanàna Hotel: ny fijery"
        ]
      }
    },
    "lemur-coffee-hotel": {
      "desc": {
        "en": "Rooms, a specialty coffee house and a meeting space under one (1) roof: the newest opening in Ranomafana, for travellers who want a proper coffee and somewhere to sit and work.",
        "fr": "Une adresse hybride qui réunit hébergement, café de spécialité et espace de réunion — la plus récente ouverture de Ranomafana, pensée pour les voyageurs qui veulent un vrai café et un endroit où s’asseoir pour travailler.",
        "de": "Eine Mischung aus Unterkunft, Spezialitätenkaffee und Treffpunkt – die neueste Eröffnung in Ranomafana, gedacht für Reisende, die einen guten Kaffee und einen Platz zum Arbeiten suchen.",
        "mg": "Toerana mitambatra misy fandriana, trano fisotroana kafe manokana ary efitrano fivoriana — ny vao nisokatra farany teto Ranomafana, natao ho an'ny mpizahatany mila kafe tsara sy toerana hipetrahana hiasa."
      },
      "price": {
        "en": "75,000–145,000 Ar / night",
        "fr": "75 000–145 000 Ar / nuit",
        "de": "75.000–145.000 Ar / Nacht",
        "mg": "75 000–145 000 Ar / alina"
      },
      "wifiNote": {
        "en": "Free",
        "fr": "Gratuit",
        "de": "Kostenlos",
        "mg": "Maimaim-poana"
      },
      "rooms": {
        "en": [
          {
            "type": "Price range",
            "price": "75,000–145,000 Ar"
          },
          {
            "type": "Standard double (2 people; TV, balcony)",
            "price": ""
          },
          {
            "type": "Superior double (2 people; panoramic view, TV, balcony)",
            "price": ""
          },
          {
            "type": "Family (2–4 people; double bed, bunk bed, panoramic view, balcony)",
            "price": ""
          }
        ],
        "fr": [
          {
            "type": "Fourchette de prix",
            "price": "75 000–145 000 Ar"
          },
          {
            "type": "Double standard (2 personnes ; télévision, balcon)",
            "price": ""
          },
          {
            "type": "Double supérieure (2 personnes ; vue panoramique, télévision, balcon)",
            "price": ""
          },
          {
            "type": "Familiale (2 à 4 personnes ; lit double, lits superposés, vue panoramique, balcon)",
            "price": ""
          }
        ],
        "de": [
          {
            "type": "Preisspanne",
            "price": "75.000–145.000 Ar"
          },
          {
            "type": "Doppelzimmer Standard (2 Personen; Fernseher, Balkon)",
            "price": ""
          },
          {
            "type": "Doppelzimmer Superior (2 Personen; Panoramablick, Fernseher, Balkon)",
            "price": ""
          },
          {
            "type": "Familienzimmer (2–4 Personen; Doppelbett, Etagenbett, Panoramablick, Balkon)",
            "price": ""
          }
        ],
        "mg": [
          {
            "type": "Elanelam-bidy",
            "price": "75 000–145 000 Ar"
          },
          {
            "type": "Efitrano roa olona tsotra (olona 2; fahitalavitra, lavarangana)",
            "price": ""
          },
          {
            "type": "Efitrano roa olona ambony (olona 2; fijery midadasika, fahitalavitra, lavarangana)",
            "price": ""
          },
          {
            "type": "Efitrano ho an'ny fianakaviana (olona 2–4; fandriana lehibe, fandriana mifanongoa, fijery midadasika, lavarangana)",
            "price": ""
          }
        ]
      },
      "ratesNote": {
        "en": "Per room per night. Ask whether breakfast is included.",
        "fr": "Par chambre et par nuit. Demandez si le petit-déjeuner est compris.",
        "de": "Pro Zimmer und Nacht. Fragen Sie, ob das Frühstück inbegriffen ist.",
        "mg": "Isaky ny efitrano isan'alina. Anontanio raha tafiditra ny sakafo maraina."
      },
      "features": {
        "en": [
          "Guided park visit: from 90,000 Ar for 1–4 people",
          "Guided arboretum visit: from 20,000 Ar per person",
          "Bike hire: 10,000 Ar an hour, by reservation",
          "Chess: 5,000 Ar an hour; dominoes: 7,000 Ar an hour",
          "Drinks: Gold Blanche or large THB 8,000 Ar, large Coca-Cola 7,000 Ar, Le Fruit (1 L) 10,000 Ar",
          "Bottled water: Eau Vive (1.5 L) 7,000 Ar, Cristalline (2 L) 8,000 Ar"
        ],
        "fr": [
          "Visite guidée du parc : à partir de 90 000 Ar pour 1 à 4 personnes",
          "Visite guidée de l’arboretum : à partir de 20 000 Ar par personne",
          "Location de vélo : 10 000 Ar l’heure, sur réservation",
          "Échecs : 5 000 Ar l’heure ; dominos : 7 000 Ar l’heure",
          "Boissons : Gold Blanche ou grande THB 8 000 Ar, grand Coca-Cola 7 000 Ar, Le Fruit (1 L) 10 000 Ar",
          "Eau en bouteille : Eau Vive (1,5 L) 7 000 Ar, Cristalline (2 L) 8 000 Ar"
        ],
        "de": [
          "Geführter Parkbesuch: ab 90.000 Ar für 1–4 Personen",
          "Geführter Arboretumsbesuch: ab 20.000 Ar pro Person",
          "Fahrradverleih: 10.000 Ar pro Stunde, auf Reservierung",
          "Schach: 5.000 Ar pro Stunde; Domino: 7.000 Ar pro Stunde",
          "Getränke: Gold Blanche oder großes THB 8.000 Ar, große Coca-Cola 7.000 Ar, Le Fruit (1 l) 10.000 Ar",
          "Wasser in Flaschen: Eau Vive (1,5 l) 7.000 Ar, Cristalline (2 l) 8.000 Ar"
        ],
        "mg": [
          "Fitsidihana ny valan-javaboary miaraka amin'ny mpitari-dalana: manomboka amin'ny 90 000 Ar ho an'ny olona 1–4",
          "Fitsidihana ny arboretum miaraka amin'ny mpitari-dalana: manomboka amin'ny 20 000 Ar isan'olona",
          "Fanofana bisikileta: 10 000 Ar isan'ora, raha mamandrika mialoha",
          "Échecs: 5 000 Ar isan'ora; domino: 7 000 Ar isan'ora",
          "Zava-pisotro: Gold Blanche na THB lehibe 8 000 Ar, Coca-Cola lehibe 7 000 Ar, Le Fruit (1 L) 10 000 Ar",
          "Rano anaty tavoahangy: Eau Vive (1,5 L) 7 000 Ar, Cristalline (2 L) 8 000 Ar"
        ]
      },
      "gallery[].alt": {
        "en": [
          "A double bed under a mosquito net, and someone sitting in one of two armchairs at a window looking out on greenery, Lemur Coffee Hotel",
          "The double bed in the family room, room 25, with terracotta walls, Lemur Coffee Hotel",
          "The family room, with bunk beds and a double bed, and someone looking out of its wide window, Lemur Coffee Hotel",
          "A bathroom with a shower, washbasin and toilet, Lemur Coffee Hotel",
          "The counter, with a glass case of biscuits, a large egg on a wooden stand and a globe, Lemur Coffee Hotel",
          "A glazed wooden door beside a dark carved figure on the wall, Lemur Coffee Hotel",
          "Lemur Coffee Hotel exterior",
          "View from Lemur Coffee Hotel"
        ],
        "fr": [
          "Lit double sous une moustiquaire, et une personne assise dans l’un des deux fauteuils, devant une fenêtre donnant sur la verdure, Lemur Coffee Hotel",
          "Le lit double de la chambre familiale, chambre 25, aux murs couleur terre cuite, Lemur Coffee Hotel",
          "La chambre familiale, avec lits superposés et lit double, et une personne qui regarde par la grande fenêtre, Lemur Coffee Hotel",
          "Salle de bain avec douche, lavabo et toilettes, Lemur Coffee Hotel",
          "Le comptoir, avec une vitrine de biscuits, un gros œuf sur un support en bois et un globe, Lemur Coffee Hotel",
          "Porte en bois vitrée, à côté d’une figure sculptée sombre au mur, Lemur Coffee Hotel",
          "Lemur Coffee Hotel : vue extérieure",
          "Lemur Coffee Hotel : la vue"
        ],
        "de": [
          "Doppelbett unter einem Moskitonetz; eine Person sitzt in einem der beiden Sessel am Fenster mit Blick ins Grüne, Lemur Coffee Hotel",
          "Das Doppelbett im Familienzimmer, Zimmer 25, mit terrakottafarbenen Wänden, Lemur Coffee Hotel",
          "Das Familienzimmer mit Etagenbett und Doppelbett; eine Person schaut aus dem breiten Fenster, Lemur Coffee Hotel",
          "Bad mit Dusche, Waschbecken und Toilette, Lemur Coffee Hotel",
          "Die Theke mit einer Vitrine voller Kekse, einem großen Ei auf einem Holzständer und einem Globus, Lemur Coffee Hotel",
          "Holztür mit Glasfenstern neben einer dunklen geschnitzten Figur an der Wand, Lemur Coffee Hotel",
          "Lemur Coffee Hotel: Außenansicht",
          "Lemur Coffee Hotel: die Aussicht"
        ],
        "mg": [
          "Fandriana lehibe ao anaty lay moka, ary olona mipetraka amin'ny iray amin'ireo seza roa eo am-baravarankely mitazana ny maitso, Lemur Coffee Hotel",
          "Ny fandriana lehibe ao amin'ny efitrano ho an'ny fianakaviana, efitrano 25, rindrina miloko tanimanga, Lemur Coffee Hotel",
          "Ny efitrano ho an'ny fianakaviana, misy fandriana mifanongoa sy fandriana lehibe, ary olona mijery eo am-baravarankely malalaka, Lemur Coffee Hotel",
          "Efitra fandroana misy douche, lavabo ary kabine, Lemur Coffee Hotel",
          "Ny kaontera, misy vata fitaratra feno biskuit, atody lehibe eo amin'ny fitoeran-kazo ary tany kely boribory, Lemur Coffee Hotel",
          "Varavarana hazo misy fitaratra, eo anilan'ny sary sokitra mainty eo amin'ny rindrina, Lemur Coffee Hotel",
          "Lemur Coffee Hotel: ny ivelany",
          "Lemur Coffee Hotel: ny fijery"
        ]
      }
    },
    "chez-jose": {
      "desc": {
        "en": "A low-cost Catholic guest house in the centre of Ranomafana village, within walking distance of the thermal baths, with a bar, coffee, and pizzas, sandwiches and ice cream to order.",
        "fr": "Maison d’hôtes catholique bon marché, au centre du village de Ranomafana — un hébergement simple pour la nuit, à distance de marche des bains thermaux, avec bar, café, et pizzas, sandwichs et glaces sur commande.",
        "de": "Zentral gelegenes, günstiges katholisches Gästehaus im Ort Ranomafana – einfache Übernachtung in Gehweite der Thermalbäder, mit Bar, Kaffee sowie Pizza, Sandwiches und Eis auf Bestellung.",
        "mg": "Trano fandraisana vahiny katolika mora vidy eo afovoan'ny tanànan'i Ranomafana — toerana tsotra hatoriana, azo andehanana an-tongotra mankany amin'ny fandroana rano mafana, misy bar sy kafe, ary pizza, sandwich ary glasy azo kaomandy."
      },
      "price": {
        "en": "45,000–60,000 Ar / night",
        "fr": "45 000–60 000 Ar / nuit",
        "de": "45.000–60.000 Ar / Nacht",
        "mg": "45 000–60 000 Ar / alina"
      },
      "wifiNote": {
        "en": "Free; reaches some rooms",
        "fr": "Gratuit ; capte dans certaines chambres",
        "de": "Kostenlos; reicht in manche Zimmer",
        "mg": "Maimaim-poana; tonga any amin'ny efitrano sasany"
      },
      "rooms": {
        "en": [
          { "type": "Double (5 rooms)", "price": "60,000 Ar" },
          { "type": "Twin (5 rooms)", "price": "60,000 Ar" },
          { "type": "Twin with shared bathroom (2 rooms)", "price": "45,000 Ar" }
        ],
        "fr": [
          { "type": "Double (5 chambres)", "price": "60 000 Ar" },
          { "type": "Lits jumeaux (5 chambres)", "price": "60 000 Ar" },
          { "type": "Lits jumeaux, salle de bain partagée (2 chambres)", "price": "45 000 Ar" }
        ],
        "de": [
          { "type": "Doppelzimmer (5 Zimmer)", "price": "60.000 Ar" },
          { "type": "Zweibettzimmer (5 Zimmer)", "price": "60.000 Ar" },
          { "type": "Zweibettzimmer mit Gemeinschaftsbad (2 Zimmer)", "price": "45.000 Ar" }
        ],
        "mg": [
          { "type": "Fandriana roa olona (efitrano 5)", "price": "60 000 Ar" },
          { "type": "Fandriana kely roa (efitrano 5)", "price": "60 000 Ar" },
          { "type": "Fandriana kely roa, efitra fandroana iombonana (efitrano 2)", "price": "45 000 Ar" }
        ]
      },
      "ratesNote": {
        "en": "Per room per night, from the hotel's rate sheet (from 1 January 2024). Extra blankets and pillows on request.",
        "fr": "Par chambre et par nuit, d’après la grille tarifaire de l’hôtel (à partir du 1er janvier 2024). Couvertures et oreillers supplémentaires sur demande.",
        "de": "Pro Zimmer und Nacht, laut Preisliste des Hotels (ab 1. Januar 2024). Zusätzliche Decken und Kissen auf Anfrage.",
        "mg": "Isaky ny efitrano isan-alina, araka ny lisitry ny saran'ny hotely (nanomboka ny 1 Janoary 2024). Misy bodofotsy sy ondana fanampiny raha angatahina."
      },
      "meals": {
        "en": [
          "No set meals — coffee, the bar, and snacks to order (+261 34 55 359 54)",
          "Pizzas 23,000–30,000 Ar",
          "Sandwiches 10,000–12,000 Ar",
          "Ice cream: 1 scoop 5,000 Ar, 2 scoops 8,000 Ar, 3 scoops 10,000 Ar",
          "Fresh juice from 5,000 Ar"
        ],
        "fr": [
          "Pas de repas complets — café, bar et snacks sur commande (+261 34 55 359 54)",
          "Pizzas 23 000–30 000 Ar",
          "Sandwichs 10 000–12 000 Ar",
          "Glaces : 1 boule 5 000 Ar, 2 boules 8 000 Ar, 3 boules 10 000 Ar",
          "Jus naturels à partir de 5 000 Ar"
        ],
        "de": [
          "Keine festen Mahlzeiten – Kaffee, Bar und Snacks auf Bestellung (+261 34 55 359 54)",
          "Pizza 23.000–30.000 Ar",
          "Sandwiches 10.000–12.000 Ar",
          "Eis: 1 Kugel 5.000 Ar, 2 Kugeln 8.000 Ar, 3 Kugeln 10.000 Ar",
          "Frische Säfte ab 5.000 Ar"
        ],
        "mg": [
          "Tsy misy sakafo feno — kafe, bar ary sakafo maivana azo kaomandy (+261 34 55 359 54)",
          "Pizza 23 000–30 000 Ar",
          "Sandwich 10 000–12 000 Ar",
          "Glasy: boribory 1 5 000 Ar, boribory 2 8 000 Ar, boribory 3 10 000 Ar",
          "Ranom-boankazo voajanahary manomboka 5 000 Ar"
        ]
      },
      "features": {
        "en": [
          "Run by the Catholic Church (ECAR)",
          "Private bathroom with hot water in the ten (10) main rooms",
          "TV room",
          "Meeting hall: 120,000 Ar a day; over 50 people 170,000 Ar; 100 people 200,000 Ar (no video projector)",
          "Small meeting room for 18, 70,000 Ar a day",
          "Reception open 06:00–21:00, closed Sunday 08:00–11:30"
        ],
        "fr": [
          "Tenu par l’Église catholique (ECAR)",
          "Salle de bain privée avec eau chaude dans les dix chambres principales",
          "Salle TV",
          "Grande salle : 120 000 Ar par jour ; plus de 50 personnes 170 000 Ar ; 100 personnes 200 000 Ar (pas de vidéoprojecteur)",
          "Petite salle pour 18 personnes, 70 000 Ar par jour",
          "Réception ouverte de 06:00 à 21:00, fermée le dimanche de 08:00 à 11:30"
        ],
        "de": [
          "Betrieben von der katholischen Kirche (ECAR)",
          "Eigenes Bad mit Warmwasser in den zehn Hauptzimmern",
          "Fernsehraum",
          "Saal: 120.000 Ar pro Tag; über 50 Personen 170.000 Ar; 100 Personen 200.000 Ar (kein Beamer)",
          "Kleiner Raum für 18 Personen, 70.000 Ar pro Tag",
          "Rezeption 06:00–21:00 geöffnet, sonntags 08:00–11:30 geschlossen"
        ],
        "mg": [
          "Tantanan'ny Fiangonana Katolika (ECAR)",
          "Efitra fandroana manokana misy rano mafana ao amin'ireo efitrano folo lehibe",
          "Efitrano fijerena fahitalavitra",
          "Efitrano fivoriana lehibe: 120 000 Ar isan'andro; mihoatra ny 50 olona 170 000 Ar; olona 100 200 000 Ar (tsy misy fitaovana fandefasana sary)",
          "Efitrano fivoriana kely ho an'olona 18, 70 000 Ar isan'andro",
          "Misokatra 06:00–21:00 ny fandraisana, mikatona ny Alahady 08:00–11:30"
        ]
      },
      "gallery[].alt": {
        "en": [
          "The Chez Jose Hotel sign before the yellow two-storey building with red pillars",
          "The upstairs walkway past the room doors, looking out over the village and the hills",
          "The lounge, with wooden sofas and tables before a painted rainforest wall",
          "A guest climbing the staircase, its walls painted with forest, sky and a leaping lemur",
          "A double room with a flowered bedspread and a mosquito net",
          "A twin room with two beds in blue covers and a bedside table",
          "Wall paintings of an aye-aye and of lemurs climbing bamboo",
          "The meeting hall, with tables in white and red cloths",
          "A tiled bathroom with a washbasin and a shower"
        ],
        "fr": [
          "L’enseigne de Chez Jose Hotel devant le bâtiment jaune à deux étages et piliers rouges",
          "La coursive de l’étage le long des portes des chambres, avec vue sur le village et les collines",
          "Le salon, avec canapés et tables en bois devant un mur peint de forêt tropicale",
          "Une cliente monte l’escalier, aux murs peints de forêt, de ciel et d’un lémurien qui saute",
          "Une chambre double avec un couvre-lit fleuri et une moustiquaire",
          "Une chambre à lits jumeaux, couvertures bleues et table de chevet",
          "Peintures murales d’un aye-aye et de lémuriens grimpant dans les bambous",
          "La grande salle, tables aux nappes blanches et rouges",
          "Une salle de bain carrelée avec lavabo et douche"
        ],
        "de": [
          "Das Schild von Chez Jose Hotel vor dem gelben zweistöckigen Gebäude mit roten Pfeilern",
          "Der Laubengang im Obergeschoss vor den Zimmertüren, mit Blick über das Dorf und die Hügel",
          "Die Lounge mit Holzsofas und Tischen vor einer bemalten Regenwaldwand",
          "Ein Gast steigt die Treppe hinauf, deren Wände mit Wald, Himmel und einem springenden Lemuren bemalt sind",
          "Ein Doppelzimmer mit geblümter Tagesdecke und Moskitonetz",
          "Ein Zweibettzimmer mit blauen Decken und Nachttisch",
          "Wandbilder eines Fingertiers und von Lemuren im Bambus",
          "Der Saal mit Tischen in weißen und roten Tüchern",
          "Ein gefliestes Bad mit Waschbecken und Dusche"
        ],
        "mg": [
          "Ny takelaka Chez Jose Hotel eo anoloan'ny trano mavo misy rihana roa sy andry mena",
          "Ny lalantsara ambony mandalo ny varavaran'ny efitrano, mijery ny tanàna sy ny havoana",
          "Ny efitrano fandraisana, misy seza lava sy latabatra hazo eo anoloan'ny rindrina voaloko ala",
          "Vahiny iray miakatra ny tohatra, voaloko ala, lanitra ary varika mitsambikina ny rindrina",
          "Efitrano misy fandriana roa olona, lamba voninkazo ary lay moka",
          "Efitrano misy fandriana kely roa, bodofotsy manga ary latabatra kely",
          "Sary hosodoko amin'ny rindrina: aiay sy varika mananika volotsangana",
          "Ny efitrano fivoriana lehibe, misy latabatra voasarona lamba fotsy sy mena",
          "Efitra fandroana misy taila, fanasan-tanana ary douche"
        ]
      }
    },
    "coin-dor": {
      "desc": {
        "en": "A small hotely (village hostel) on the main street, above its own bar, restaurant and small grocery. Single and twin rooms each have their own shower and toilet. There is no hot water on tap, but staff will heat some for you. Malagasy dishes are cooked to order, and there is karaoke.",
        "fr": "Petit hotely (auberge de village) sur la rue principale, au-dessus de son bar, de son restaurant et de sa petite épicerie. Chambres simples et twin, chacune avec douche et toilettes. Pas d’eau chaude au robinet, mais on vous en chauffe sur demande. Plats malgaches cuisinés à la commande, et karaoké.",
        "de": "Kleines Hotely (einfache Dorfherberge) an der Hauptstraße, über der eigenen Bar, dem Restaurant und einem kleinen Laden. Einzel- und Zweibettzimmer haben je eigene Dusche und Toilette. Warmes Wasser gibt es nicht aus der Leitung, aber das Personal macht auf Wunsch welches warm. Malagassische Gerichte auf Bestellung, dazu Karaoke.",
        "mg": "Hotely kely eo amin'ny lalana lehibe, eo ambonin'ny bar, trano fisakafoana ary epicerie kely azy. Samy manana fandroana sy kabone ao anatiny ny efitrano tokana sy roa fandriana. Tsy misy rano mafana avy amin'ny paompy, fa afaka hafanaina ho anao izany. Sakafo malagasy azo kaomandina, ary misy karaoke."
      },
      "price": {
        "en": "30,000 Ar / night",
        "fr": "30 000 Ar / nuit",
        "de": "30.000 Ar / Nacht",
        "mg": "30 000 Ar / alina"
      },
      "meals": {
        "en": ["Malagasy dishes to order, 3,000–12,000 Ar"],
        "fr": ["Plats malgaches à la commande, 3 000–12 000 Ar"],
        "de": ["Malagassische Gerichte auf Bestellung, 3.000–12.000 Ar"],
        "mg": ["Sakafo malagasy azo kaomandina, 3 000–12 000 Ar"]
      },
      "features": {
        "en": ["Single or twin rooms, each with its own shower and toilet", "No hot water on tap: staff heat water on request", "No Wi-Fi", "Bar and small grocery downstairs, open at all hours"],
        "fr": ["Chambres simples ou twin, chacune avec douche et toilettes", "Pas d’eau chaude au robinet : on vous en chauffe sur demande", "Pas de Wi-Fi", "Bar et petite épicerie au rez-de-chaussée, ouverts à toute heure"],
        "de": ["Einzel- oder Zweibettzimmer, je mit eigener Dusche und Toilette", "Kein warmes Wasser aus der Leitung: das Personal macht auf Wunsch welches warm", "Kein WLAN", "Bar und kleiner Laden im Erdgeschoss, rund um die Uhr geöffnet"],
        "mg": ["Efitrano tokana na roa fandriana, samy misy fandroana sy kabone", "Tsy misy rano mafana avy amin'ny paompy: hafanaina raha angatahina", "Tsy misy Wi-Fi", "Bar sy epicerie kely ambany rihana, misokatra isak'ora"]
      },
      "gallery[].alt": {
        "en": [
          "The three-storey Coin d’or on the main street, with washing on its balconies and a snack stall under a red awning in front",
          "The sign on the balcony: Hôtel Coin d’or, Bar – Chambre – Karaoke, with two phone numbers",
          "Two beds under a canopy and mosquito net, in a pink room with a barred window, Coin d’or",
          "A blue-and-white tiled washroom with a shower and a basin, Coin d’or",
          "The upstairs corridor, with numbered doors, a wooden floor and a small table, Coin d’or",
          "The dining room, with white tablecloths, a loudspeaker on a shelf and a poster of dancers, Coin d’or"
        ],
        "fr": [
          "Le Coin d’or, trois étages sur la rue principale, du linge aux balcons et un étal de snacks sous un auvent rouge devant",
          "L’enseigne au balcon : Hôtel Coin d’or, Bar – Chambre – Karaoké, avec deux numéros de téléphone",
          "Deux lits sous un ciel de lit et une moustiquaire, dans une chambre rose à la fenêtre grillagée, Coin d’or",
          "Une salle d’eau carrelée bleu et blanc, avec douche et lavabo, Coin d’or",
          "Le couloir de l’étage, avec ses portes numérotées, un plancher et une petite table, Coin d’or",
          "La salle, avec des nappes blanches, une enceinte sur une étagère et une affiche de danseurs, Coin d’or"
        ],
        "de": [
          "Das dreistöckige Coin d’or an der Hauptstraße, mit Wäsche auf den Balkonen und einem Imbissstand unter rotem Vordach davor",
          "Das Schild am Balkon: Hôtel Coin d’or, Bar – Chambre – Karaoke, mit zwei Telefonnummern",
          "Zwei Betten unter einem Betthimmel mit Moskitonetz, in einem rosa Zimmer mit vergittertem Fenster, Coin d’or",
          "Ein blau-weiß gefliester Waschraum mit Dusche und Waschbecken, Coin d’or",
          "Der Flur im Obergeschoss, mit nummerierten Türen, Holzboden und einem kleinen Tisch, Coin d’or",
          "Der Gastraum, mit weißen Tischdecken, einem Lautsprecher auf einem Brett und einem Plakat mit Tänzern, Coin d’or"
        ],
        "mg": [
          "Ny Coin d'or misy rihana telo eo amin'ny lalana lehibe, misy lamba mihahaka amin'ny lavarangana ary toeram-pivarotana kely eo ambanin'ny tafo mena eo anoloana",
          "Ny takelaka eo amin'ny lavarangana: Hôtel Coin d'or, Bar – Chambre – Karaoke, misy laharana finday roa",
          "Fandriana roa eo ambanin'ny lay, ao anaty efitrano mavokely misy varavarankely misy fefy vy, Coin d'or",
          "Efitra fandroana misy taila manga sy fotsy, misy fandroana sy lavabo, Coin d'or",
          "Ny lalantsara ambony rihana, misy varavarana misy laharana, tany hazo ary latabatra kely, Coin d'or",
          "Ny efitrano fisakafoana, misy lamba latabatra fotsy, fanamafisam-peo eo amin'ny talantalana ary sarin'olona mandihy, Coin d'or"
        ]
      }
    },
    "akamasoa-guest-house": {
      "desc": {
        "en": "Simple lodging in gardens below forested hills: a dormitory with student rates, and two (2) rooms with their own kitchen. The rooms are basic and clean.",
        "fr": "Hébergement simple, tourné vers la communauté, dans des jardins au pied de collines boisées : un dortoir à tarifs étudiants, et deux (2) chambres avec leur propre cuisine. Chambres simples et propres, accueil local.",
        "de": "Einfache, gemeinschaftlich geführte Unterkunft in Gärten unterhalb bewaldeter Hügel: ein Schlafsaal mit Studententarifen und zwei (2) Zimmer mit eigener Küche. Schlichte, saubere Zimmer und herzliche Gastfreundschaft.",
        "mg": "Toerana hatoriana tsotra, mifantoka amin'ny fiaraha-monina, anaty zaridaina eo ambanin'ny havoana misy ala: efitrano fatoriana iombonana misy vidiny ho an'ny mpianatra, ary efitrano roa (2) misy lakozia manokana. Efitrano tsotra sady madio, fandraisana mafana avy amin'ny mponina."
      },
      "price": {
        "en": "Dormitory 4,000–6,000 Ar per person (students) · rooms 30,000 Ar / night",
        "fr": "Dortoir 4 000–6 000 Ar par personne (étudiants) · chambres 30 000 Ar / nuit",
        "de": "Schlafsaal 4.000–6.000 Ar pro Person (Schüler und Studenten) · Zimmer 30.000 Ar / Nacht",
        "mg": "Efitrano fatoriana iombonana 4 000–6 000 Ar isan'olona (mpianatra) · efitrano 30 000 Ar / alina"
      },
      "rooms": {
        "en": [
          { "type": "Dormitory bed — middle-school students", "price": "4,000 Ar per person" },
          { "type": "Dormitory bed — lycée students", "price": "5,000 Ar per person" },
          { "type": "Dormitory bed — university students", "price": "6,000 Ar per person" },
          { "type": "Two (2) rooms and a kitchen (no gas)", "price": "30,000 Ar" }
        ],
        "fr": [
          { "type": "Lit en dortoir — collégiens", "price": "4 000 Ar par personne" },
          { "type": "Lit en dortoir — lycéens", "price": "5 000 Ar par personne" },
          { "type": "Lit en dortoir — étudiants", "price": "6 000 Ar par personne" },
          { "type": "Deux chambres et une cuisine (sans gaz)", "price": "30 000 Ar" }
        ],
        "de": [
          { "type": "Schlafsaalbett — Mittelschüler", "price": "4.000 Ar pro Person" },
          { "type": "Schlafsaalbett — Gymnasiasten (Lycée)", "price": "5.000 Ar pro Person" },
          { "type": "Schlafsaalbett — Studierende", "price": "6.000 Ar pro Person" },
          { "type": "Zwei Zimmer und eine Küche (ohne Gas)", "price": "30.000 Ar" }
        ],
        "mg": [
          { "type": "Fandriana ao amin'ny efitrano iombonana — mpianatra CEG", "price": "4 000 Ar isan'olona" },
          { "type": "Fandriana ao amin'ny efitrano iombonana — mpianatra lycée", "price": "5 000 Ar isan'olona" },
          { "type": "Fandriana ao amin'ny efitrano iombonana — mpianatra eny amin'ny oniversite", "price": "6 000 Ar isan'olona" },
          { "type": "Efitrano roa sy lakozia iray (tsy misy entona)", "price": "30 000 Ar" }
        ]
      },
      "features": {
        "en": ["Shared bathrooms in the dormitory", "The rooms have their own bathroom"],
        "fr": ["Salles d’eau partagées dans le dortoir", "Les chambres ont leur propre salle d’eau"],
        "de": ["Gemeinschaftsbäder im Schlafsaal", "Die Zimmer haben ein eigenes Bad"],
        "mg": ["Efitra fandroana iombonana ao amin'ny efitrano fatoriana iombonana", "Misy efitra fandroana manokana ireo efitrano"]
      },
      "ratesNote": {
        "en": "The dormitory prices are student rates; ask about others when you book.",
        "fr": "Les prix du dortoir sont des tarifs étudiants ; renseignez-vous pour les autres voyageurs en réservant.",
        "de": "Die Schlafsaalpreise sind Schüler- und Studententarife; fragen Sie bei der Buchung nach den Preisen für andere Gäste.",
        "mg": "Vidiny ho an'ny mpianatra ireo vidin'ny efitrano iombonana; anontanio ny an'ny hafa rehefa mamandrika."
      },
      "contact.note": {
        "en": "For reservations.",
        "fr": "Pour les réservations.",
        "de": "Für Reservierungen.",
        "mg": "Ho an'ny famandrihana."
      },
      "gallery[].alt": {
        "en": [
          "Cycads and traveller's palms on a lawn beside a stone path, below forested hills, Akamasoa",
          "An orange building with a green roof beside a stone path, under a forested peak with a bare rock face, Akamasoa",
          "Two-storey buildings, grey and red, above wide stone steps, Akamasoa",
          "Pines and traveller's palms on a grassy slope, with a small building and a thatched shelter, Akamasoa",
          "Rows of single beds in the dormitory, green walls and an open window, Akamasoa",
          "Wooden bunk beds in a green room, Akamasoa",
          "A double bed and a wooden chair in a blue room with an open window, Akamasoa",
          "A single bed, a table and chairs in a yellow room, Akamasoa",
          "A tiled kitchen with a double sink, Akamasoa",
          "A washroom with a basin, toilet and shower, Akamasoa",
          "Long wooden tables and chairs in the dining hall, Akamasoa"
        ],
        "fr": [
          "Cycas et arbres du voyageur sur une pelouse au bord d’une allée de pierre, au pied de collines boisées, Akamasoa",
          "Un bâtiment orange au toit vert au bord d’une allée de pierre, sous un sommet boisé à la paroi rocheuse nue, Akamasoa",
          "Bâtiments à étage, gris et rouge, au-dessus de larges marches de pierre, Akamasoa",
          "Pins et arbres du voyageur sur une pente herbeuse, avec un petit bâtiment et un abri au toit de chaume, Akamasoa",
          "Rangées de lits simples dans le dortoir, murs verts et fenêtre ouverte, Akamasoa",
          "Lits superposés en bois dans une chambre verte, Akamasoa",
          "Un lit double et une chaise en bois dans une chambre bleue à la fenêtre ouverte, Akamasoa",
          "Un lit simple, une table et des chaises dans une chambre jaune, Akamasoa",
          "Une cuisine carrelée avec un double évier, Akamasoa",
          "Une salle d’eau avec lavabo, toilettes et douche, Akamasoa",
          "Longues tables et chaises en bois dans le réfectoire, Akamasoa"
        ],
        "de": [
          "Palmfarne und Bäume der Reisenden auf einer Wiese an einem Steinweg, unterhalb bewaldeter Hügel, Akamasoa",
          "Ein orangefarbenes Gebäude mit grünem Dach an einem Steinweg, unter einem bewaldeten Gipfel mit kahler Felswand, Akamasoa",
          "Zweistöckige Gebäude, grau und rot, über breiten Steinstufen, Akamasoa",
          "Kiefern und Bäume der Reisenden an einem Grashang, mit einem kleinen Gebäude und einem strohgedeckten Unterstand, Akamasoa",
          "Reihen von Einzelbetten im Schlafsaal, grüne Wände und ein offenes Fenster, Akamasoa",
          "Hölzerne Etagenbetten in einem grünen Zimmer, Akamasoa",
          "Ein Doppelbett und ein Holzstuhl in einem blauen Zimmer mit offenem Fenster, Akamasoa",
          "Ein Einzelbett, ein Tisch und Stühle in einem gelben Zimmer, Akamasoa",
          "Eine geflieste Küche mit Doppelspüle, Akamasoa",
          "Ein Bad mit Waschbecken, Toilette und Dusche, Akamasoa",
          "Lange Holztische und Stühle im Speisesaal, Akamasoa"
        ],
        "mg": [
          "Fanjana sy ravinala eo amin'ny bozaka akaikin'ny lalana vato, eo ambanin'ny havoana misy ala, Akamasoa",
          "Trano volomboasary misy tafo maitso akaikin'ny lalana vato, eo ambanin'ny tendrombohitra misy ala sy vato miboridana, Akamasoa",
          "Trano misy rihana, volondavenona sy mena, eo ambonin'ny tohatra vato malalaka, Akamasoa",
          "Kesika sy ravinala eo amin'ny tehezana misy bozaka, miaraka amin'ny trano kely sy fialofana misy tafo bozaka, Akamasoa",
          "Fandriana olona iray milahatra ao amin'ny efitrano fatoriana iombonana, rindrina maitso sy varavarankely misokatra, Akamasoa",
          "Fandriana mifanongoa vita amin'ny hazo ao amin'ny efitrano maitso, Akamasoa",
          "Fandriana roa olona sy seza hazo ao amin'ny efitrano manga misy varavarankely misokatra, Akamasoa",
          "Fandriana olona iray, latabatra sy seza ao amin'ny efitrano mavo, Akamasoa",
          "Lakozia misy taila sy fanasana roa, Akamasoa",
          "Efitra fandroana misy fanasana tanana, kabone ary fandroana, Akamasoa",
          "Latabatra lava sy seza hazo ao amin'ny efitrano fisakafoana, Akamasoa"
        ]
      }
    },
    "chez-liantsoa": {
      "desc": {
        "en": "A budget inn with clean rooms, close to the village centre and to guides and transport. The bathrooms are shared and there is no hot water. Its sign calls it an annexe of Hotel In-Kavana: the two (2) are linked but separate places to stay.",
        "fr": "Auberge chaleureuse et bon marché, aux chambres propres et à l’accueil local attentionné, près du centre du village, des guides et des transports. Les salles de bain sont communes et il n’y a pas d’eau chaude. Son enseigne la présente comme une annexe de l’Hôtel In-Kavana : les deux (2) sont liés, mais ce sont deux (2) établissements distincts.",
        "de": "Gemütliche, günstige Herberge mit sauberen Zimmern und herzlicher Gastfreundschaft, nahe dem Ortszentrum, den Guides und den Verkehrsmitteln. Die Bäder werden geteilt, warmes Wasser gibt es nicht. Ihr Schild nennt sie eine Dependance des Hotel In-Kavana: Beide gehören zusammen, sind aber getrennte Unterkünfte.",
        "mg": "Trano fandraisana vahiny mafana sady mora vidy, misy efitrano madio sy fandraisana tsara avy amin'ny mponina, akaikin'ny afovoan-tanàna, ny mpitari-dalana ary ny fitaterana. Iombonana ny efitra fandroana ary tsy misy rano mafana. Ny takelany dia milaza azy ho sampan'ny Hotel In-Kavana: mifandray izy roa (2) nefa toerana fandraisana vahiny samy hafa."
      },
      "price": {
        "en": "From 30,000 Ar / night",
        "fr": "À partir de 30 000 Ar / nuit",
        "de": "Ab 30.000 Ar / Nacht",
        "mg": "Manomboka amin'ny 30 000 Ar / alina"
      },
      "gallery[].alt": {
        "en": [
          "The yellow two-storey house with its painted sign, 'Chambres Chez Liantsoa', over a cobbled street",
          "A double bed with a knotted mosquito net, against orange walls, Chez Liantsoa",
          "Wooden doors open on a pink curtain and a bed beyond, room 2, Chez Liantsoa",
          "Restaurant or common area at Chez Liantsoa",
          "View from Chez Liantsoa"
        ],
        "fr": [
          "La maison jaune à un étage et son enseigne peinte, « Chambres Chez Liantsoa », au-dessus d’une rue pavée",
          "Un lit double et sa moustiquaire nouée, contre des murs orange, Chez Liantsoa",
          "Des portes en bois ouvertes sur un rideau rose et un lit au fond, chambre 2, Chez Liantsoa",
          "Chez Liantsoa : restaurant ou espace commun",
          "Chez Liantsoa : la vue"
        ],
        "de": [
          "Das gelbe zweistöckige Haus mit seinem gemalten Schild „Chambres Chez Liantsoa“ über einer gepflasterten Gasse",
          "Ein Doppelbett mit geknotetem Moskitonetz vor orangefarbenen Wänden, Chez Liantsoa",
          "Offene Holztüren, dahinter ein rosa Vorhang und ein Bett, Zimmer 2, Chez Liantsoa",
          "Chez Liantsoa: Restaurant oder Gemeinschaftsbereich",
          "Chez Liantsoa: die Aussicht"
        ],
        "mg": [
          "Ny trano mavo misy rihana sy ny takelaka voaloko, « Chambres Chez Liantsoa », eo ambonin'ny lalana voarafitra vato",
          "Fandriana roa olona misy lay voafehy, manoloana ny rindrina volom-boasary, Chez Liantsoa",
          "Varavarana hazo misokatra amin'ny ridao mavokely sy fandriana ao aoriany, efitrano faha-2, Chez Liantsoa",
          "Chez Liantsoa: trano fisakafoana na toerana iombonana",
          "Chez Liantsoa: ny fijery"
        ]
      }
    },
    "tianala": {
      "desc": {
        "en": "Simple chambres d'hôtes (guest rooms): twin and double rooms, bungalows and family rooms with bunk beds, with mosquito nets over the beds and simple washrooms with a basin and shower.",
        "fr": "Chambres d’hôtes simples : chambres twin et doubles, bungalows et chambres familiales avec lits superposés, moustiquaires au-dessus des lits et salles d’eau simples avec lavabo et douche.",
        "de": "Einfache Chambres d’hôtes (Gästezimmer): Zweibett- und Doppelzimmer, Bungalows und Familienzimmer mit Etagenbetten, Moskitonetze über den Betten und schlichte Waschräume mit Waschbecken und Dusche.",
        "mg": "Efitrano fandraisana vahiny tsotra (chambres d'hôtes): efitrano misy fandriana roa (2) na fandriana roa olona, bungalow ary efitrano ho an'ny fianakaviana misy fandriana mifanongoa, misy lay eo ambonin'ny fandriana ary efitra fisasana tsotra misy lavabo sy fandroana."
      },
      "price": {
        "en": "30,000–60,000 Ar / night",
        "fr": "30 000–60 000 Ar / nuit",
        "de": "30.000–60.000 Ar / Nacht",
        "mg": "30 000–60 000 Ar / alina"
      },
      "rooms": {
        "en": [
          { "type": "Twin or double", "price": "30,000 Ar" },
          { "type": "Bungalow", "price": "45,000 Ar" },
          { "type": "Family room", "price": "60,000 Ar" }
        ],
        "fr": [
          { "type": "Twin ou double", "price": "30 000 Ar" },
          { "type": "Bungalow", "price": "45 000 Ar" },
          { "type": "Chambre familiale", "price": "60 000 Ar" }
        ],
        "de": [
          { "type": "Zweibett- oder Doppelzimmer", "price": "30.000 Ar" },
          { "type": "Bungalow", "price": "45.000 Ar" },
          { "type": "Familienzimmer", "price": "60.000 Ar" }
        ],
        "mg": [
          { "type": "Fandriana roa na fandriana roa olona", "price": "30 000 Ar" },
          { "type": "Bungalow", "price": "45 000 Ar" },
          { "type": "Efitrano ho an'ny fianakaviana", "price": "60 000 Ar" }
        ]
      },
      "gallery[].alt": {
        "en": [
          "A double bed and a single bed under a blue mosquito net, in a room with woven walls and a wooden floor, Tianala",
          "The green roadside sign, 'Tianala, Chambres d'hôtes', under a small tin roof, Tianala",
          "A double bed with a patchwork cover, a wooden chair and a curtained doorway to the washroom, Tianala",
          "A double bed with a cane headboard beside a wooden staircase, Tianala",
          "A wooden bunk bed and a double bed in a room with a slatted ceiling, Tianala",
          "Two beds, a cane armchair and a curtained doorway to the washroom, Tianala",
          "A wooden table in the kitchen, with a tiled charcoal stove and cooking pots beyond, Tianala",
          "A washroom with stone walls, a basin and a shower corner, Tianala",
          "A tiled shower corner with buckets, beside a basin, Tianala",
          "A tiled washroom with a toilet and a corner basin, Tianala"
        ],
        "fr": [
          "Un lit double et un lit simple sous une moustiquaire bleue, dans une chambre aux murs tressés et au plancher de bois, Tianala",
          "Le panneau vert au bord de la route, « Tianala, Chambres d’hôtes », sous un petit toit de tôle, Tianala",
          "Un lit double au couvre-lit en patchwork, une chaise en bois et une porte à rideau vers la salle d’eau, Tianala",
          "Un lit double à tête de lit en rotin à côté d’un escalier en bois, Tianala",
          "Un lit superposé en bois et un lit double dans une chambre au plafond à lattes, Tianala",
          "Deux lits, un fauteuil en rotin et une porte à rideau vers la salle d’eau, Tianala",
          "Une table en bois dans la cuisine, avec un fourneau à charbon carrelé et des marmites au fond, Tianala",
          "Une salle d’eau aux murs de pierre, avec lavabo et coin douche, Tianala",
          "Un coin douche carrelé avec des seaux, à côté d’un lavabo, Tianala",
          "Une salle d’eau carrelée avec WC et lavabo d’angle, Tianala"
        ],
        "de": [
          "Ein Doppelbett und ein Einzelbett unter einem blauen Moskitonetz, in einem Zimmer mit geflochtenen Wänden und Holzboden, Tianala",
          "Das grüne Schild an der Straße, „Tianala, Chambres d’hôtes“, unter einem kleinen Wellblechdach, Tianala",
          "Ein Doppelbett mit Patchworkdecke, ein Holzstuhl und eine Tür mit Vorhang zum Waschraum, Tianala",
          "Ein Doppelbett mit Rattan-Kopfteil neben einer Holztreppe, Tianala",
          "Ein Etagenbett aus Holz und ein Doppelbett in einem Zimmer mit Lattendecke, Tianala",
          "Zwei Betten, ein Rattansessel und eine Tür mit Vorhang zum Waschraum, Tianala",
          "Ein Holztisch in der Küche, dahinter ein gefliester Holzkohleherd und Kochtöpfe, Tianala",
          "Ein Waschraum mit Steinwänden, Waschbecken und Duschecke, Tianala",
          "Eine geflieste Duschecke mit Eimern neben einem Waschbecken, Tianala",
          "Ein gefliester Waschraum mit Toilette und Eckwaschbecken, Tianala"
        ],
        "mg": [
          "Fandriana roa olona sy fandriana tokana eo ambanin'ny lay manga, ao amin'ny efitrano misy rindrina tenona sy gorodona hazo, Tianala",
          "Ny takelaka maitso eo amoron-dalana, « Tianala, Chambres d'hôtes », eo ambanin'ny tafo fanitso kely, Tianala",
          "Fandriana roa olona misy firakotra patchwork, seza hazo ary varavarana misy ridao mankany amin'ny efitra fisasana, Tianala",
          "Fandriana roa olona misy lohany vita amin'ny rotin, eo akaikin'ny tohatra hazo, Tianala",
          "Fandriana mifanongoa vita amin'ny hazo sy fandriana roa olona ao amin'ny efitrano misy valin-drihana vita amin'ny hazo madinika, Tianala",
          "Fandriana roa, seza fipetrahana vita amin'ny rotin ary varavarana misy ridao mankany amin'ny efitra fisasana, Tianala",
          "Latabatra hazo ao an-dakozia, misy fatana arina voapetaka taila sy vilany ao aoriany, Tianala",
          "Efitra fisasana misy rindrina vato, lavabo ary fandroana, Tianala",
          "Fandroana voapetaka taila misy siny, eo akaikin'ny lavabo, Tianala",
          "Efitra fisasana voapetaka taila misy kabone sy lavabo an-joro, Tianala"
        ]
      }
    },
    "mirary-hotel": {
      "desc": {
        "en": "Peaceful hotel with standalone garden bungalows and double rooms, private bathrooms, river access, a hotely-style restaurant, and the starting points of local treks close by.",
        "fr": "Hôtel paisible avec des bungalows indépendants dans le jardin et des chambres doubles, salles de bain privées, accès à la rivière, un restaurant de type hotely, et un accès facile aux points de départ des randonnées.",
        "de": "Ruhiges Hotel mit freistehenden Gartenbungalows und Doppelzimmern, eigenen Bädern, Zugang zum Fluss, einem Restaurant im Hotely-Stil und kurzen Wegen zu den Startpunkten der Wanderungen.",
        "mg": "Hotely milamina misy bungalow mitokana ao an-jaridaina sy efitrano roa olona, efitra fandroana manokana, fidinana amin'ny renirano, trano fisakafoana tahaka ny hotely malagasy, ary akaiky ireo toerana fiaingana amin'ny dia an-tongotra."
      },
      "price": {
        "en": "From 50,000 Ar / night",
        "fr": "À partir de 50 000 Ar / nuit",
        "de": "Ab 50.000 Ar / Nacht",
        "mg": "Manomboka amin'ny 50 000 Ar / alina"
      },
      "wifiNote": { "en": "In the rooms", "fr": "Dans les chambres", "de": "In den Zimmern", "mg": "Ao amin'ny efitrano" },
      "rooms": {
        "en": [
          { "type": "Double", "price": "50,000 Ar" },
          { "type": "Triple (1 double + 1 single bed)", "price": "80,000 Ar" }
        ],
        "fr": [
          { "type": "Double", "price": "50 000 Ar" },
          { "type": "Triple (1 lit double + 1 lit simple)", "price": "80 000 Ar" }
        ],
        "de": [
          { "type": "Doppelzimmer", "price": "50.000 Ar" },
          { "type": "Dreibettzimmer (1 Doppelbett + 1 Einzelbett)", "price": "80.000 Ar" }
        ],
        "mg": [
          { "type": "Fandriana roa olona", "price": "50 000 Ar" },
          { "type": "Telo olona (fandriana roa olona 1 + fandriana kely 1)", "price": "80 000 Ar" }
        ]
      },
      "meals": {
        "en": ["Breakfast: rice with eggs, kitoza, sausage, chicken or meatballs 2,500 Ar; tea 500 Ar, coffee 1,000 Ar, hot chocolate 1,500 Ar, bread with butter or jam 3,000 Ar, crêpe 1,000 Ar", "Lunch: Malagasy plates (beef, pork, chops, fish, local chicken, duck with green pepper) 7,000–9,000 Ar, with greens and achard", "Plates with chips or sautéed vegetables 10,000–13,000 Ar; min-sao (fried noodles) 4,000–10,000 Ar; soups 1,000–9,000 Ar", "Salads 3,000–8,000 Ar; snacks such as nems, samosas and zebu skewers; fruit salad 2,000 Ar, homemade yoghurt 1,000 Ar", "Drinks: fresh juice, soft drinks, bottled water, THB beer 4,000–5,000 Ar, rhum arrangé"],
        "fr": ["Petit-déjeuner : riz avec œufs, kitoza, saucisse, poulet ou boulettes 2 500 Ar ; thé 500 Ar, café 1 000 Ar, chocolat chaud 1 500 Ar, pain beurre ou confiture 3 000 Ar, crêpe 1 000 Ar", "Déjeuner : plats malgaches (bœuf, porc, côtelette, poisson, poulet gasy, canard au poivre vert) 7 000–9 000 Ar, avec brèdes et achards", "Assiettes avec frites ou légumes sautés 10 000–13 000 Ar ; min-sao (nouilles sautées) 4 000–10 000 Ar ; soupes 1 000–9 000 Ar", "Crudités 3 000–8 000 Ar ; snacks : nems, samoussas, brochettes de zébu ; salade de fruits 2 000 Ar, yaourt maison 1 000 Ar", "Boissons : jus naturels, sodas, eau en bouteille, bière THB 4 000–5 000 Ar, rhum arrangé"],
        "de": ["Frühstück: Reis mit Ei, Kitoza, Wurst, Huhn oder Fleischbällchen 2.500 Ar; Tee 500 Ar, Kaffee 1.000 Ar, heiße Schokolade 1.500 Ar, Brot mit Butter oder Marmelade 3.000 Ar, Crêpe 1.000 Ar", "Mittagessen: madagassische Gerichte (Rind, Schwein, Kotelett, Fisch, Landhuhn, Ente mit grünem Pfeffer) 7.000–9.000 Ar, mit Blattgemüse und Achard", "Teller mit Pommes frites oder gebratenem Gemüse 10.000–13.000 Ar; Min-sao (gebratene Nudeln) 4.000–10.000 Ar; Suppen 1.000–9.000 Ar", "Salate 3.000–8.000 Ar; Snacks wie Nems, Samosas und Zebu-Spieße; Obstsalat 2.000 Ar, hausgemachter Joghurt 1.000 Ar", "Getränke: frische Säfte, Limonaden, Wasser in Flaschen, THB-Bier 4.000–5.000 Ar, Rhum arrangé"],
        "mg": ["Sakafo maraina: vary amin'ny atody, kitoza, saosisy, akoho na boulette 2 500 Ar; dite 500 Ar, kafe 1 000 Ar, sôkôla mafana 1 500 Ar, mofo misy dibera na confiture 3 000 Ar, crêpe 1 000 Ar", "Sakafo antoandro: sakafo malagasy (hen'omby, hena kisoa, côtelette, trondro, akoho gasy, gana amin'ny poivre vert) 7 000–9 000 Ar, miaraka amin'ny anana sy lasary", "Lovia misy frites na legioma nendasina 10 000–13 000 Ar; min-sao 4 000–10 000 Ar; lasopy 1 000–9 000 Ar", "Salady 3 000–8 000 Ar; sakafo maivana toy ny nem, sambos ary brochette hen'omby; salady voankazo 2 000 Ar, yaourt vita an-trano 1 000 Ar", "Zava-pisotro: ranom-boankazo, zava-pisotro misy gazy, rano anaty tavoahangy, labiera THB 4 000–5 000 Ar, rhum arrangé"]
      },
      "features": {
        "en": ["River access"],
        "fr": ["Accès à la rivière"],
        "de": ["Zugang zum Fluss"],
        "mg": ["Fidinana amin'ny renirano"]
      },
      "contact.note": { "en": "If one number doesn't answer, try the others.", "fr": "Si un numéro ne répond pas, essayez les autres.", "de": "Wenn eine Nummer nicht antwortet, versuchen Sie die anderen.", "mg": "Raha tsy mamaly ny laharana iray, andramo ireo hafa." },
      "gallery[].alt": {
        "en": [
          "Two pink bungalows above a garden and a cobbled path, Mirary Hotel",
          "The two-storey main building with its balcony and outside stair, among palms, Mirary Hotel",
          "A covered veranda along the rooms, looking out over greenery, Mirary Hotel",
          "Room at Mirary Hotel",
          "Restaurant or common area at Mirary Hotel",
          "View from Mirary Hotel"
        ],
        "fr": [
          "Mirary Hotel : deux bungalows roses au-dessus d’un jardin et d’une allée pavée",
          "Mirary Hotel : le bâtiment principal à étage, avec son balcon et son escalier extérieur, parmi les palmiers",
          "Mirary Hotel : une véranda couverte le long des chambres, face à la verdure",
          "Mirary Hotel : une chambre",
          "Mirary Hotel : restaurant ou espace commun",
          "Mirary Hotel : la vue"
        ],
        "de": [
          "Mirary Hotel: zwei rosa Bungalows über einem Garten und einem gepflasterten Weg",
          "Mirary Hotel: das zweistöckige Hauptgebäude mit Balkon und Außentreppe zwischen Palmen",
          "Mirary Hotel: eine überdachte Veranda entlang der Zimmer mit Blick ins Grüne",
          "Mirary Hotel: ein Zimmer",
          "Mirary Hotel: Restaurant oder Gemeinschaftsbereich",
          "Mirary Hotel: die Aussicht"
        ],
        "mg": [
          "Mirary Hotel: bungalow mavokely roa ambonin'ny zaridaina sy lalana voarafitra vato",
          "Mirary Hotel: ny trano lehibe misy rihana, misy lavarangana sy tohatra any ivelany, eo anelanelan'ny rofia",
          "Mirary Hotel: lavarangana misy tafo manaraka ny efitrano, manatrika ny maitso",
          "Mirary Hotel: efitrano iray",
          "Mirary Hotel: trano fisakafoana na toerana iombonana",
          "Mirary Hotel: ny fijery"
        ]
      }
    },
    "chez-rose": {
      "desc": {
        "en": "A village hotely — the local word for a simple hostel — with basic rooms, hot water and shared bathrooms. No Wi-Fi, and no meals unless there is a hotely restaurant downstairs.",
        "fr": "Un hotely de village — le mot local pour une auberge simple — avec des chambres basiques, eau chaude et salles de bain partagées. Pas de Wi-Fi, et pas de repas sauf s’il y a un restaurant hotely au rez-de-chaussée.",
        "de": "Ein Hotely im Ort – das einheimische Wort für eine einfache Herberge – mit schlichten Zimmern, Warmwasser und Gemeinschaftsbädern. Kein WLAN und keine Mahlzeiten, außer es gibt unten ein Hotely-Restaurant.",
        "mg": "Hotely ao an-tanàna — toerana tsotra hatoriana — misy efitrano tsotra, rano mafana ary efitra fandroana iombonana. Tsy misy Wi-Fi, ary tsy misy sakafo raha tsy misy hotely fisakafoana eo ambany rihana."
      },
      "price": {
        "en": "About 20,000–50,000 Ar / night",
        "fr": "Environ 20 000–50 000 Ar / nuit",
        "de": "Etwa 20.000–50.000 Ar / Nacht",
        "mg": "Eo ho eo amin'ny 20 000–50 000 Ar / alina"
      },
      "features": {
        "en": ["Shared bathrooms", "No Wi-Fi"],
        "fr": ["Salles de bain partagées", "Pas de Wi-Fi"],
        "de": ["Gemeinschaftsbäder", "Kein WLAN"],
        "mg": ["Efitra fandroana iombonana", "Tsy misy Wi-Fi"]
      },
      "gallery[].alt": {
        "en": [
          "Chez Rose exterior",
          "Room at Chez Rose",
          "Restaurant or common area at Chez Rose",
          "View from Chez Rose"
        ],
        "fr": [
          "Chez Rose : vue extérieure",
          "Chez Rose : une chambre",
          "Chez Rose : restaurant ou espace commun",
          "Chez Rose : la vue"
        ],
        "de": [
          "Chez Rose: Außenansicht",
          "Chez Rose: ein Zimmer",
          "Chez Rose: Restaurant oder Gemeinschaftsbereich",
          "Chez Rose: die Aussicht"
        ],
        "mg": [
          "Chez Rose: ny ivelany",
          "Chez Rose: efitrano iray",
          "Chez Rose: trano fisakafoana na toerana iombonana",
          "Chez Rose: ny fijery"
        ]
      }
    },
    "hotel-in-kavana": {
      "desc": {
        "en": "A village hotely — the local word for a simple hostel — with basic rooms, hot water and shared bathrooms. No Wi-Fi, and no meals unless there is a hotely restaurant downstairs.",
        "fr": "Un hotely de village — le mot local pour une auberge simple — avec des chambres basiques, eau chaude et salles de bain partagées. Pas de Wi-Fi, et pas de repas sauf s’il y a un restaurant hotely au rez-de-chaussée.",
        "de": "Ein Hotely im Ort – das einheimische Wort für eine einfache Herberge – mit schlichten Zimmern, Warmwasser und Gemeinschaftsbädern. Kein WLAN und keine Mahlzeiten, außer es gibt unten ein Hotely-Restaurant.",
        "mg": "Hotely ao an-tanàna — toerana tsotra hatoriana — misy efitrano tsotra, rano mafana ary efitra fandroana iombonana. Tsy misy Wi-Fi, ary tsy misy sakafo raha tsy misy hotely fisakafoana eo ambany rihana."
      },
      "price": {
        "en": "About 20,000–50,000 Ar / night",
        "fr": "Environ 20 000–50 000 Ar / nuit",
        "de": "Etwa 20.000–50.000 Ar / Nacht",
        "mg": "Eo ho eo amin'ny 20 000–50 000 Ar / alina"
      },
      "features": {
        "en": ["Shared bathrooms", "No Wi-Fi"],
        "fr": ["Salles de bain partagées", "Pas de Wi-Fi"],
        "de": ["Gemeinschaftsbäder", "Kein WLAN"],
        "mg": ["Efitra fandroana iombonana", "Tsy misy Wi-Fi"]
      },
      "gallery[].alt": {
        "en": [
          "Hotel In-Kavana exterior",
          "Room at Hotel In-Kavana",
          "Restaurant or common area at Hotel In-Kavana",
          "View from Hotel In-Kavana"
        ],
        "fr": [
          "Hotel In-Kavana : vue extérieure",
          "Hotel In-Kavana : une chambre",
          "Hotel In-Kavana : restaurant ou espace commun",
          "Hotel In-Kavana : la vue"
        ],
        "de": [
          "Hotel In-Kavana: Außenansicht",
          "Hotel In-Kavana: ein Zimmer",
          "Hotel In-Kavana: Restaurant oder Gemeinschaftsbereich",
          "Hotel In-Kavana: die Aussicht"
        ],
        "mg": [
          "Hotel In-Kavana: ny ivelany",
          "Hotel In-Kavana: efitrano iray",
          "Hotel In-Kavana: trano fisakafoana na toerana iombonana",
          "Hotel In-Kavana: ny fijery"
        ]
      }
    }
  },
  "eat": {
    "varibolo-resto": {
      "desc": {
        "en": "Riverside restaurant beside the Namorona serving Malagasy and American dishes for breakfast, lunch and dinner — run by Varibolo, Ranomafana's kayak operator, which rents kayaks for self-guided trips down the river.",
        "fr": "Restaurant au bord de la Namorona servant des plats malgaches et américains au petit-déjeuner, au déjeuner et au dîner — tenu par Varibolo, le loueur de kayaks de Ranomafana, qui loue des kayaks pour descendre la rivière en autonomie.",
        "de": "Restaurant am Ufer der Namorona mit madagassischen und amerikanischen Gerichten zum Frühstück, Mittag- und Abendessen – betrieben von Varibolo, dem Kajakanbieter von Ranomafana, der Kajaks für Flussfahrten auf eigene Faust vermietet.",
        "mg": "Trano fisakafoana eo amoron'ny Namorona, manome sakafo malagasy sy amerikanina amin'ny maraina, antoandro ary hariva — tantanan'ny Varibolo, mpandraharaha kayak eto Ranomafana, izay manofa kayak ho an'izay te hidina amin'ny renirano tsy misy mpitari-dalana."
      },
      "highlights": {
        "en": ["Malagasy and American menu", "Breakfast, lunch and dinner", "Kayak trips arranged by the same team"],
        "fr": [
          "Carte malgache et américaine",
          "Petit-déjeuner, déjeuner et dîner",
          "Sorties en kayak organisées par la même équipe"
        ],
        "de": [
          "Madagassische und amerikanische Karte",
          "Frühstück, Mittag- und Abendessen",
          "Kajaktouren vom selben Team"
        ],
        "mg": [
          "Sakafo malagasy sy amerikanina",
          "Sakafo maraina, antoandro ary hariva",
          "Dia an-kayak alahatry ny ekipa iray ihany"
        ]
      },
      "contact.note": {
        "en": "Staff speak English, French and Malagasy. US number: +1 516 479 1889.",
        "fr": "L’équipe parle anglais, français et malgache. Numéro aux États-Unis : +1 516 479 1889.",
        "de": "Das Team spricht Englisch, Französisch und Madagassisch. US-Nummer: +1 516 479 1889.",
        "mg": "Miteny anglisy, frantsay ary malagasy ny mpiasa. Laharana any Etazonia: +1 516 479 1889."
      },
      "gallery[].alt": {
        "en": [
          "Varibolo's green-painted restaurant and kayak shop, with its Kayak Ranomafana banner",
          "The covered dining terrace at Varibolo Resto, with red-checked tablecloths and a view over banana plants to the forest",
          "A dish at Varibolo Resto"
        ],
        "fr": [
          "Le restaurant et la boutique de kayak de Varibolo, peints en vert, avec la banderole Kayak Ranomafana",
          "La terrasse couverte de Varibolo Resto, avec ses nappes à carreaux rouges et une vue sur les bananiers et la forêt",
          "Varibolo Resto : un plat"
        ],
        "de": [
          "Das grün gestrichene Restaurant mit Kajakladen von Varibolo und dem Banner „Kayak Ranomafana“",
          "Die überdachte Terrasse von Varibolo Resto mit rot karierten Tischdecken und Blick über Bananenstauden auf den Wald",
          "Varibolo Resto: ein Gericht"
        ],
        "mg": [
          "Ny trano fisakafoanana sy fivarotana kayak an'i Varibolo, voaloko maitso, misy ny sora-baventy Kayak Ranomafana",
          "Ny lavarangana misy tafo ao amin'ny Varibolo Resto, misy lamba latabatra misy efajoro mena, mijery ny akondro sy ny ala",
          "Varibolo Resto: sakafo iray"
        ]
      }
    },
    "chez-gaspard-restaurant": {
      "name": {
        "en": "Chez Gaspard Restaurant",
        "fr": "Restaurant Chez Gaspard",
        "de": "Restaurant Chez Gaspard",
        "mg": "Trano fisakafoana Chez Gaspard"
      },
      "desc": {
        "en": "The dining room at Chez Gaspard, behind the Catholic church and run by the Priests of the Sacred Heart — the village's best-known sit-down meal and a standard stop for guided groups, with a bar showing sport.",
        "fr": "La salle à manger de Chez Gaspard, derrière l’église catholique, tenue par les Prêtres du Sacré-Cœur — le restaurant le plus connu du village et une étape classique des groupes accompagnés, avec un bar qui diffuse le sport.",
        "de": "Der Speisesaal von Chez Gaspard hinter der katholischen Kirche, geführt von den Priestern vom Heiligsten Herzen – das bekannteste Restaurant im Ort und fester Halt geführter Gruppen, mit einer Bar, in der Sport läuft.",
        "mg": "Ny efitrano fisakafoana ao Chez Gaspard, ao ambadiky ny fiangonana katolika, tantanan'ireo Pretra ao amin'ny Fo Masina — ny trano fisakafoana malaza indrindra ao an-tanàna ary fijanonana mahazatra ho an'ny vondrona miaraka amin'ny mpitari-dalana, misy bar mampiseho fanatanjahantena."
      },
      "highlights": {
        "en": [
          "Set three (3)-course dinners",
          "Zebu dishes",
          "Vegetarian dishes on the menu"
        ],
        "fr": [
          "Dîners en menu trois plats",
          "Plats de zébu",
          "Plats végétariens à la carte"
        ],
        "de": [
          "Drei-Gänge-Abendmenüs",
          "Zebu-Gerichte",
          "Vegetarische Gerichte auf der Karte"
        ],
        "mg": [
          "Sakafo hariva voalamina misy lovia telo",
          "Sakafo vita amin'ny hen'omby",
          "Misy sakafo tsy misy hena ao amin'ny lisitra"
        ]
      },
      "meals": {
        "en": [
          "Breakfast: 15,000–25,000 Ar (simple, Malagasy, continental or American)",
          "Starters: 20,000–25,000 Ar",
          "Soups: 20,000–35,000 Ar",
          "Main courses: 35,000 Ar (grills, Malagasy dishes, pasta and house specialities); vegetarian dishes 25,000–35,000 Ar",
          "Desserts: 15,000–25,000 Ar",
          "Set menu: 65,000 Ar (three courses, four menus to choose from)",
          "Picnic for the park: sandwich 15,000 Ar, or a meal with water and fruit 45,000 Ar"
        ],
        "fr": [
          "Petit-déjeuner : 15 000–25 000 Ar (simple, malgache, continental ou américain)",
          "Entrées : 20 000–25 000 Ar",
          "Soupes : 20 000–35 000 Ar",
          "Plats : 35 000 Ar (grillades, plats malgaches, pâtes et spécialités de la maison) ; plats végétariens 25 000–35 000 Ar",
          "Desserts : 15 000–25 000 Ar",
          "Menu : 65 000 Ar (trois plats, quatre menus au choix)",
          "Pique-nique pour le parc : sandwich 15 000 Ar, ou un repas avec eau et fruit 45 000 Ar"
        ],
        "de": [
          "Frühstück: 15.000–25.000 Ar (einfach, madagassisch, kontinental oder amerikanisch)",
          "Vorspeisen: 20.000–25.000 Ar",
          "Suppen: 20.000–35.000 Ar",
          "Hauptgerichte: 35.000 Ar (Gegrilltes, madagassische Gerichte, Pasta und Spezialitäten des Hauses); vegetarische Gerichte 25.000–35.000 Ar",
          "Desserts: 15.000–25.000 Ar",
          "Menü: 65.000 Ar (drei Gänge, vier Menüs zur Wahl)",
          "Picknick für den Park: Sandwich 15.000 Ar oder eine Mahlzeit mit Wasser und Obst 45.000 Ar"
        ],
        "mg": [
          "Sakafo maraina: 15 000–25 000 Ar (tsotra, malagasy, kontinantaly na amerikanina)",
          "Fanombohana: 20 000–25 000 Ar",
          "Lasopy: 20 000–35 000 Ar",
          "Sakafo fototra: 35 000 Ar (natono, sakafo malagasy, paty ary sakafo manokan'ny trano); sakafo tsy misy hena 25 000–35 000 Ar",
          "Tsindrin-tsakafo: 15 000–25 000 Ar",
          "Sakafo voalamina: 65 000 Ar (lovia telo, menio efatra azo safidiana)",
          "Sakafo entina any amin'ny valan-javaboahary: sandwich 15 000 Ar, na sakafo misy rano sy voankazo 45 000 Ar"
        ]
      },
      "gallery[].alt": {
        "en": [
            "The dining room and bar, with blue and white tablecloths and a rose on each table",
            "A second dining room with blue tablecloths, a tiled floor and windows onto the garden",
            "The front of Chez Gaspard: a white building painted with a giraffe weevil, beside the covered stone gateway, with forested hills behind"
        ],
        "fr": [
            "La salle à manger et le bar, avec des nappes bleues et blanches et une rose sur chaque table",
            "Une seconde salle à manger avec des nappes bleues, un sol carrelé et des fenêtres sur le jardin",
            "La façade de Chez Gaspard : un bâtiment blanc peint d’un charançon girafe, à côté du portail couvert en pierre, avec des collines boisées derrière"
        ],
        "de": [
            "Speisesaal und Bar mit blau-weißen Tischdecken und einer Rose auf jedem Tisch",
            "Ein zweiter Speisesaal mit blauen Tischdecken, Fliesenboden und Fenstern zum Garten",
            "Die Vorderseite von Chez Gaspard: ein weißes Gebäude mit einem gemalten Giraffenhalskäfer neben dem überdachten Steintor, dahinter bewaldete Hügel"
        ],
        "mg": [
            "Ny efitrano fisakafoana sy ny bar, misy lamba latabatra manga sy fotsy ary raozy iray isaky ny latabatra",
            "Efitrano fisakafoana faharoa misy lamba latabatra manga, gorodona taila ary varavarankely mitodika amin'ny zaridaina",
            "Ny tarehin'i Chez Gaspard: trano fotsy misy sary sokajy lava vozona, eo akaikin'ny vavahady vato misy tafo, ary havoana misy ala ao ambadika"
        ]
      }
    },
    "grenat-hotel-dining": {
      "name": {
        "en": "Grenat Hotel Restaurant",
        "fr": "Restaurant du Grenat Hotel",
        "de": "Restaurant des Grenat Hotel",
        "mg": "Trano fisakafoan'ny Grenat Hotel"
      },
      "desc": {
        "en": "Hotel restaurant with rainforest views on the main road at the village exit, serving traditional rice dishes alongside French-influenced plates.",
        "fr": "Restaurant d’hôtel avec vue sur la forêt, sur la route principale à la sortie du village, servant des plats de riz traditionnels et des assiettes d’inspiration française.",
        "de": "Hotelrestaurant mit Blick auf den Regenwald an der Hauptstraße am Ortsausgang, mit traditionellen Reisgerichten und französisch inspirierten Tellern.",
        "mg": "Trano fisakafoana ao amin'ny hotely manana fijery ny ala, eo amin'ny lalana lehibe amin'ny fivoahana ny tanàna, manome vary sy laoka nentim-paharazana sy sakafo misy fitaomana frantsay."
      },
      "highlights": {
        "en": ["Zebu steak", "Rice and laoka", "Terrace seating"],
        "fr": ["Steak de zébu", "Riz et laoka", "Terrasse"],
        "de": ["Zebusteak", "Reis und Laoka", "Terrasse"],
        "mg": ["Hen'omby natono", "Vary sy laoka", "Toerana fisakafoana any ivelany"]
      },
      "meals": {
        "en": [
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
        "fr": [
          "Petit-déjeuner : continental 16 000 Ar, américain 20 000 Ar, riz malgache avec laoka 10 000 Ar, omelettes 6 000–12 000 Ar",
          "Entrées : 10 000–20 000 Ar (salades, potage de légumes, gratin de crevettes d’eau douce, crêpe au poulet)",
          "Steak de zébu : 20 000–30 000 Ar (poêlé, pané, sauce au poivre, grillé, ou la brochette maison)",
          "Porc, poulet, pâtes et nouilles : 22 000–30 000 Ar (mine sao végétarien 22 000 Ar)",
          "Poisson, crevettes d’eau douce et écrevisses : 20 000–23 000 Ar",
          "Riz et sandwichs : 18 000–22 000 Ar (riz cantonais, romazava tanala)",
          "Crêpes et desserts aux fruits : 5 000–8 000 Ar",
          "Bière : 5 000–8 000 Ar ; boissons gazeuses 5 000–7 000 Ar",
          "Jus frais : 4 000 Ar le verre, 20 000 Ar la carafe",
          "Rhum arrangé 6 000 Ar, vin 15 000 Ar le verre"
        ],
        "de": [
          "Frühstück: kontinental 16.000 Ar, amerikanisch 20.000 Ar, madagassischer Reis mit Laoka 10.000 Ar, Omeletts 6.000–12.000 Ar",
          "Vorspeisen: 10.000–20.000 Ar (Salate, Gemüsesuppe, Süßwassergarnelen-Gratin, Hähnchen-Crêpe)",
          "Zebusteak: 20.000–30.000 Ar (gebraten, paniert, mit Pfeffersauce, gegrillt oder als Spieß des Hauses)",
          "Schwein, Hähnchen, Pasta und Nudeln: 22.000–30.000 Ar (vegetarisches Mine Sao 22.000 Ar)",
          "Fisch, Süßwassergarnelen und Flusskrebse: 20.000–23.000 Ar",
          "Reisgerichte und Sandwiches: 18.000–22.000 Ar (kantonesischer Reis, Romazava Tanala)",
          "Crêpes und Fruchtdesserts: 5.000–8.000 Ar",
          "Bier: 5.000–8.000 Ar; Softdrinks 5.000–7.000 Ar",
          "Frischer Saft: 4.000 Ar das Glas, 20.000 Ar die Karaffe",
          "Rhum arrangé 6.000 Ar, Wein 15.000 Ar das Glas"
        ],
        "mg": [
          "Sakafo maraina: continental 16 000 Ar, amerikanina 20 000 Ar, vary amin'anana sy laoka 10 000 Ar, omelety 6 000–12 000 Ar",
          "Fanombohana: 10 000–20 000 Ar (salady, lasopy legioma, gratin patsa, crêpe misy akoho)",
          "Hen'omby natono: 20 000–30 000 Ar (nendasina, pané, saosy dipoavatra, natono, na brochette an'ny trano)",
          "Henakisoa, akoho, paty sy mine sao: 22 000–30 000 Ar (mine sao tsy misy hena 22 000 Ar)",
          "Trondro, patsa ary orana: 20 000–23 000 Ar",
          "Vary sy sandwich: 18 000–22 000 Ar (vary cantonais, romazava tanala)",
          "Crêpes sy tsindrin-tsakafo voankazo: 5 000–8 000 Ar",
          "Labiera: 5 000–8 000 Ar; zava-pisotro mamy 5 000–7 000 Ar",
          "Ranom-boankazo: 4 000 Ar ny vera, 20 000 Ar ny karafy",
          "Toaka nafangaro 6 000 Ar, divay 15 000 Ar ny vera"
        ]
      },
      "gallery[].alt": {
        "en": [
          "The dining room, with carved wooden pillars and tables laid for a meal",
          "A table on the covered terrace, looking into the dining room",
          "The Grenat Hotel & Restaurant sign by the road, with the village behind"
        ],
        "fr": [
          "La salle à manger, avec ses piliers en bois sculpté et ses tables dressées",
          "Une table sur la terrasse couverte, donnant sur la salle à manger",
          "L’enseigne Grenat Hotel & Restaurant au bord de la route, avec le village derrière"
        ],
        "de": [
          "Der Speisesaal mit geschnitzten Holzsäulen und gedeckten Tischen",
          "Ein Tisch auf der überdachten Terrasse mit Blick in den Speisesaal",
          "Das Schild „Grenat Hotel & Restaurant“ an der Straße, dahinter das Dorf"
        ],
        "mg": [
          "Ny efitrano fisakafoana, misy andry hazo voasokitra sy latabatra voaomana",
          "Latabatra eo amin'ny lavarangana misy tafo, manatrika ny efitrano fisakafoana",
          "Ny takelaka Grenat Hotel & Restaurant amoron-dalana, ary ny tanàna ao aoriana"
        ]
      }
    },
    "manja-restaurant": {
      "name": {
        "en": "Hotel Manja Restaurant",
        "fr": "Restaurant de l’Hôtel Manja",
        "de": "Restaurant des Hotel Manja",
        "mg": "Trano fisakafoan'ny Hotel Manja"
      },
      "desc": {
        "en": "Busy, inexpensive hillside restaurant and a reliable budget option, with an exceptional voanjobory. Wi-Fi reaches the restaurant, which is more than can be said for the rooms.",
        "fr": "Restaurant animé et bon marché à flanc de colline, une valeur sûre pour les petits budgets, avec un voanjobory exceptionnel. Le Wi-Fi atteint le restaurant, ce qui n’est pas le cas des chambres.",
        "de": "Belebtes, günstiges Restaurant am Hang und eine verlässliche Wahl für kleines Budget, mit hervorragendem Voanjobory. Das WLAN reicht bis ins Restaurant, was man von den Zimmern nicht sagen kann.",
        "mg": "Trano fisakafoana be mpanjifa sady mora vidy eo amin'ny havoana, ary safidy azo antoka ho an'ny tsy manam-bola be, misy voanjobory tsara mihoatra. Tonga hatrany amin'ny trano fisakafoana ny Wi-Fi, fa tsy hatrany amin'ny efitrano."
      },
      "highlights": {
        "en": ["Voanjobory (Bambara groundnut stew)", "Malagasy set plates", "Wi-Fi in the dining room"],
        "fr": ["Voanjobory (ragoût de pois bambara)", "Assiettes malgaches", "Wi-Fi dans la salle"],
        "de": ["Voanjobory (Eintopf aus Bambara-Erdnüssen)", "Madagassische Tellergerichte", "WLAN im Speisesaal"],
        "mg": ["Voanjobory", "Sakafo malagasy voalamina", "Wi-Fi ao amin'ny efitrano fisakafoana"]
      },
      "meals": {
        "en": [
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
        "fr": [
          "Ouvert tous les jours : 06:15–08:00, 12:00–15:00 et 18:00–21:00",
          "Petit-déjeuner : à partir de 8 000 Ar",
          "Petit-déjeuner malgache (plats de riz, à commander la veille au soir) : 2 000–15 000 Ar",
          "Plats du jour, avec riz : 15 000–20 000 Ar (zébu, porc, poulet, porc au voanjobory, romazava)",
          "Entrées, sur commande : 6 000–20 000 Ar",
          "Plats, sur commande : 20 000–30 000 Ar selon l’accompagnement (brochettes de zébu, poulet grillé ou frit, zébu en sauce)",
          "Plats végétariens, sur commande : 10 000–18 000 Ar (haricots, légumes sautés, omelettes, spaghettis au fromage)",
          "Crevettes ou écrevisses en sauce, sur commande : 15 000–20 000 Ar",
          "Desserts, sur commande : 2 000–7 000 Ar (banane ou ananas flambés, yaourt, salade de fruits)",
          "Bière : 5 000–10 000 Ar",
          "Sodas à partir de 5 000 Ar, eau en bouteille 4 000–6 000 Ar, jus frais 4 000 Ar le verre",
          "Vin malgache : 10 000 Ar le verre, 40 000–50 000 Ar la bouteille",
          "Rhum et punch : 5 000 Ar le verre",
          "Visite nocturne du parc ? Commandez votre dîner au restaurant à 16h30"
        ],
        "de": [
          "Täglich geöffnet: 06:15–08:00, 12:00–15:00 und 18:00–21:00",
          "Frühstück: ab 8.000 Ar",
          "Madagassisches Frühstück (Reisgerichte, am Vorabend bestellen): 2.000–15.000 Ar",
          "Tagesgerichte mit Reis: 15.000–20.000 Ar (Zebu, Schwein, Huhn, Schwein mit Voanjobory, Romazava)",
          "Vorspeisen, auf Bestellung: 6.000–20.000 Ar",
          "Hauptgerichte, auf Bestellung: 20.000–30.000 Ar je nach Beilage (Zebu-Spieße, gegrilltes oder frittiertes Huhn, Zebu in Sauce)",
          "Vegetarische Gerichte, auf Bestellung: 10.000–18.000 Ar (Bohnen, gebratenes Gemüse, Omeletts, Spaghetti mit Käse)",
          "Garnelen oder Flusskrebse in Sauce, auf Bestellung: 15.000–20.000 Ar",
          "Desserts, auf Bestellung: 2.000–7.000 Ar (flambierte Banane oder Ananas, Joghurt, Obstsalat)",
          "Bier: 5.000–10.000 Ar",
          "Limonaden ab 5.000 Ar, Wasser in Flaschen 4.000–6.000 Ar, frischer Saft 4.000 Ar das Glas",
          "Madagassischer Wein: 10.000 Ar das Glas, 40.000–50.000 Ar die Flasche",
          "Rum und Punsch: 5.000 Ar das Glas",
          "Nachtwanderung im Park? Bestellen Sie Ihr Abendessen um 16:30 Uhr im Restaurant"
        ],
        "mg": [
          "Misokatra isan'andro: 06:15–08:00, 12:00–15:00 ary 18:00–21:00",
          "Sakafo maraina: manomboka amin'ny 8 000 Ar",
          "Sakafo maraina malagasy (vary, ampahafantaro ny hariva alohan'io): 2 000–15 000 Ar",
          "Sakafon'ny andro, miaraka amin'ny vary: 15 000–20 000 Ar (hen'omby, henan-kisoa, akoho, henan-kisoa sy voanjobory, romazava)",
          "Fanombohana, mila mandidy: 6 000–20 000 Ar",
          "Sakafo fototra, mila mandidy: 20 000–30 000 Ar arakaraka ny miaraka aminy (brochette hen'omby, akoho natono na nendasina, hen'omby misy saosy)",
          "Sakafo tsy misy hena, mila mandidy: 10 000–18 000 Ar (tsaramaso, legioma nendasina, atody nendasina, spaghetti misy fromazy)",
          "Makamba na orana misy saosy, mila mandidy: 15 000–20 000 Ar",
          "Tsindrin-tsakafo, mila mandidy: 2 000–7 000 Ar (akondro na mananasy flambé, yaourt, salady voankazo)",
          "Labiera: 5 000–10 000 Ar",
          "Zava-pisotro mamy manomboka amin'ny 5 000 Ar, rano anaty tavoahangy 4 000–6 000 Ar, ranom-boankazo 4 000 Ar ny vera",
          "Divay malagasy: 10 000 Ar ny vera, 40 000–50 000 Ar ny tavoahangy",
          "Toaka sy punch: 5 000 Ar ny vera",
          "Handeha hitsidika ny valan-javaboary amin'ny alina? Mandrosoa mandidy ny sakafo hariva ao amin'ny trano fisakafoana amin'ny 16:30"
        ]
      },
      "gallery[].alt": {
        "en": [
          "The wood-panelled dining room at Hotel Manja Restaurant, with a gecko wall hanging in front",
          "The restaurant terrace and the Hotel Manja sign behind yellow trumpet flowers",
          "The wooden bar at Hotel Manja Restaurant",
          "A dish at Hotel Manja Restaurant"
        ],
        "fr": [
          "Restaurant de l’Hôtel Manja : la salle lambrissée, derrière une tenture aux geckos",
          "Restaurant de l’Hôtel Manja : la terrasse et l’enseigne derrière des fleurs jaunes en trompette",
          "Restaurant de l’Hôtel Manja : le bar en bois",
          "Restaurant de l’Hôtel Manja : un plat"
        ],
        "de": [
          "Restaurant des Hotel Manja: der holzverkleidete Gastraum, davor ein Wandbehang mit Geckos",
          "Restaurant des Hotel Manja: die Terrasse und das Schild hinter gelben Trompetenblüten",
          "Restaurant des Hotel Manja: die Holzbar",
          "Restaurant des Hotel Manja: ein Gericht"
        ],
        "mg": [
          "Trano fisakafoan'ny Hotel Manja: ny efitrano fisakafoana misy rindrina hazo, ary lamba misy sarin'androngo eo aloha",
          "Trano fisakafoan'ny Hotel Manja: ny terasy sy ny takelaka ao ambadiky ny voninkazo mavo",
          "Trano fisakafoan'ny Hotel Manja: ny bar hazo",
          "Trano fisakafoan'ny Hotel Manja: sakafo iray"
        ]
      }
    },
    "hotel-thermal-restaurant": {
      "desc": {
        "en": "The 60-seat restaurant terrace at Hotel Thermal, serving French and seafood-leaning dishes beside the thermal complex. The most comfortable lunch stop between the park and the pool.",
        "fr": "La terrasse-restaurant de 60 couverts de l’Hôtel Thermal, avec une cuisine française tournée vers les produits de la mer, à côté du complexe thermal. La halte déjeuner la plus confortable entre le parc et la piscine.",
        "de": "Die Restaurantterrasse des Hotel Thermal mit 60 Plätzen, mit französischer Küche und viel Fisch und Meeresfrüchten, direkt neben der Thermalanlage. Der bequemste Mittagshalt zwischen Park und Thermalbad.",
        "mg": "Ny terasy fisakafoana misy toerana 60 ao amin'ny Hotel Thermal, manome sakafo frantsay sy hazan-dranomasina, eo akaikin'ny toeram-pandroana rano mafana. Ny toerana mahafinaritra indrindra hisakafoana antoandro eo anelanelan'ny valan-javaboahary sy ny dobo."
      },
      "highlights": {
        "en": ["French classics", "Seafood", "Outdoor terrace"],
        "fr": ["Classiques français", "Produits de la mer", "Terrasse en plein air"],
        "de": ["Französische Klassiker", "Fisch und Meeresfrüchte", "Terrasse im Freien"],
        "mg": ["Sakafo frantsay mahazatra", "Hazan-dranomasina", "Terasy any ivelany"]
      }
    },
    "rianala-gite-restaurant": {
      "name": {
        "en": "Rianala Gite Restaurant",
        "fr": "Restaurant du gîte Rianala",
        "de": "Restaurant im Gîte Rianala",
        "mg": "Trano fisakafoan'ny Gîte Rianala"
      },
      "desc": {
        "en": "Home cooking at the small gîte by the park entrance. Only one (1) review exists, but it called dinner here the best meal of a Madagascar trip. Worth booking ahead if you are staying elsewhere.",
        "fr": "Cuisine maison au petit gîte près de l’entrée du parc. Il n’existe qu’un (1) seul avis, mais il qualifie le dîner pris ici de meilleur repas de tout un voyage à Madagascar. Mieux vaut réserver si vous logez ailleurs.",
        "de": "Hausmannskost im kleinen Gîte am Parkeingang. Es gibt nur eine (1) Bewertung, doch sie nennt das Abendessen hier das beste Essen einer ganzen Madagaskarreise. Wer anderswo wohnt, sollte vorher reservieren.",
        "mg": "Sakafo masaka an-trano ao amin'ilay gîte kely akaikin'ny fidirana amin'ny valan-javaboahary. Fanehoan-kevitra iray (1) monja no misy, saingy nilaza izy fa ny sakafo hariva teto no sakafo tsara indrindra nandritra ny diany rehetra teto Madagasikara. Tsara ny mamandrika mialoha raha any an-toeran-kafa ianao no matory."
      },
      "highlights": {
        "en": ["Home-cooked Malagasy dishes", "Right at the park entrance", "Call ahead"],
        "fr": ["Plats malgaches faits maison", "Juste à l’entrée du parc", "Appelez avant de venir"],
        "de": ["Hausgemachte madagassische Gerichte", "Direkt am Parkeingang", "Vorher anrufen"],
        "mg": ["Sakafo malagasy masaka an-trano", "Eo amin'ny fidirana amin'ny valan-javaboahary", "Antsoy mialoha"]
      },
      "contact.note": {
        "en": "By the entrance of Ranomafana National Park, Ambatolahy.",
        "fr": "À l’entrée du parc national de Ranomafana, Ambatolahy.",
        "de": "Am Eingang des Nationalparks Ranomafana, Ambatolahy.",
        "mg": "Eo akaikin'ny fidirana amin'ny valan-javaboahary Ranomafana, Ambatolahy."
      },
      "gallery[].alt": {
        "en": [
          "Rianala Gite Restaurant frontage",
          "Dining room at Rianala Gite Restaurant",
          "A dish at Rianala Gite Restaurant"
        ],
        "fr": [
          "Restaurant du gîte Rianala : la devanture",
          "Restaurant du gîte Rianala : la salle",
          "Restaurant du gîte Rianala : un plat"
        ],
        "de": [
          "Restaurant im Gîte Rianala: von außen",
          "Restaurant im Gîte Rianala: der Gastraum",
          "Restaurant im Gîte Rianala: ein Gericht"
        ],
        "mg": [
          "Trano fisakafoan'ny Gîte Rianala: ny ivelany",
          "Trano fisakafoan'ny Gîte Rianala: ny efitrano fisakafoana",
          "Trano fisakafoan'ny Gîte Rianala: sakafo iray"
        ]
      }
    },
    "karibotel-restaurant": {
      "name": {
        "en": "Karibotel Restaurant",
        "fr": "Restaurant du Karibotel",
        "de": "Restaurant des Karibotel",
        "mg": "Trano fisakafoan'ny Karibotel"
      },
      "desc": {
        "en": "Restaurant at Karibotel, Tsararano, just before the village, on the hillside above the river.",
        "fr": "Le restaurant du Karibotel, à Tsararano, juste avant le village, à flanc de colline au-dessus de la rivière.",
        "de": "Das Restaurant des Karibotel in Tsararano, kurz vor dem Ort, am Hang über dem Fluss.",
        "mg": "Trano fisakafoana ao amin'ny Karibotel, Tsararano, alohan'ny tanàna, eo amin'ny tehezan-tendrombohitra ambonin'ny renirano."
      },
      "highlights": {
        "en": ["Terrace above the river", "Half board 50,000 Ar"],
        "fr": ["Terrasse au-dessus de la rivière", "Demi-pension 50 000 Ar"],
        "de": ["Terrasse über dem Fluss", "Halbpension 50.000 Ar"],
        "mg": ["Terasy ambonin'ny renirano", "Sakafo roa (2) isan'andro 50 000 Ar"]
      },
      "meals": {
        "en": ["Half board: 50,000 Ar", "Full board: 100,000 Ar"],
        "fr": ["Demi-pension : 50 000 Ar", "Pension complète : 100 000 Ar"],
        "de": ["Halbpension: 50.000 Ar", "Vollpension: 100.000 Ar"],
        "mg": ["Sakafo roa (2) isan'andro: 50 000 Ar", "Sakafo telo (3) isan'andro: 100 000 Ar"]
      },
      "gallery[].alt": {
        "en": [
          "The dining room at Karibotel Restaurant, with red tablecloths and windows all round",
          "The pool beside Karibotel Restaurant, with a traveller's palm and the village and green hills beyond",
          "The roadside sign for Karibotel, its restaurant, bungalows and bar lounge",
          "Karibotel Restaurant frontage",
          "A dish at Karibotel Restaurant"
        ],
        "fr": [
          "Restaurant du Karibotel : la salle, avec ses nappes rouges et ses baies vitrées tout autour",
          "Restaurant du Karibotel : la piscine voisine, avec un arbre du voyageur, le village et les collines vertes au loin",
          "Restaurant du Karibotel : l’enseigne au bord de la route, pour l’hôtel, le restaurant, les bungalows et le bar lounge",
          "Restaurant du Karibotel : la devanture",
          "Restaurant du Karibotel : un plat"
        ],
        "de": [
          "Restaurant des Karibotel: der Gastraum mit roten Tischdecken und Fenstern ringsum",
          "Restaurant des Karibotel: das Schwimmbad nebenan, mit einem Baum der Reisenden, dem Ort und grünen Hügeln",
          "Restaurant des Karibotel: das Schild an der Straße für Hotel, Restaurant, Bungalows und Bar-Lounge",
          "Restaurant des Karibotel: von außen",
          "Restaurant des Karibotel: ein Gericht"
        ],
        "mg": [
          "Trano fisakafoan'ny Karibotel: ny efitrano fisakafoana, misy lamba latabatra mena sy varavarankely manodidina",
          "Trano fisakafoan'ny Karibotel: ny dobo filomanosana eo akaiky, misy ravinala, ary ny tanàna sy ny havoana maitso any lavitra",
          "Trano fisakafoan'ny Karibotel: ny takelaka eo amoron-dalana ho an'ny hotely, ny trano fisakafoana, ny bungalow ary ny bar lounge",
          "Trano fisakafoan'ny Karibotel: ny ivelany",
          "Trano fisakafoan'ny Karibotel: sakafo iray"
        ]
      }
    },
    "centrest-restaurant": {
      "name": {
        "en": "Centrest Hôtel Restaurant",
        "fr": "Restaurant du Centrest Hôtel",
        "de": "Restaurant des Centrest Hôtel",
        "mg": "Trano fisakafoan'ny Centrest Hôtel"
      },
      "desc": {
        "en": "A 70-seat hotel restaurant and lounge bar at the village entrance serving both Malagasy and French cuisine, open to non-residents.",
        "fr": "Restaurant d’hôtel de 70 couverts avec lounge-bar, à l’entrée du village, avec une cuisine malgache et française, ouvert aux clients extérieurs.",
        "de": "Hotelrestaurant mit 70 Plätzen und Lounge-Bar am Ortseingang, mit madagassischer und französischer Küche, auch für Gäste, die nicht im Hotel wohnen.",
        "mg": "Trano fisakafoana misy toerana 70 sy bara ao amin'ny hotely eo amin'ny fidirana ao an-tanàna, manome sakafo malagasy sy frantsay, misokatra ho an'ny vahiny tsy matory ao."
      },
      "highlights": {
        "en": ["Malagasy and French menu", "70 seats", "Lounge bar", "Village entrance"],
        "fr": ["Carte malgache et française", "70 couverts", "Lounge-bar", "À l’entrée du village"],
        "de": ["Madagassische und französische Karte", "70 Plätze", "Lounge-Bar", "Am Ortseingang"],
        "mg": ["Sakafo malagasy sy frantsay", "Toerana 70", "Bara", "Eo amin'ny fidirana ao an-tanàna"]
      },
      "meals": {
        "en": ["Breakfast: 40,000 Ar continental, 45,000 Ar American", "Lunch or dinner: from 35,000 Ar"],
        "fr": [
          "Petit-déjeuner : 40 000 Ar continental, 45 000 Ar américain",
          "Déjeuner ou dîner : à partir de 35 000 Ar"
        ],
        "de": [
          "Frühstück: 40.000 Ar kontinental, 45.000 Ar amerikanisch",
          "Mittag- oder Abendessen: ab 35.000 Ar"
        ],
        "mg": [
          "Sakafo maraina: 40 000 Ar kaontinantaly, 45 000 Ar amerikanina",
          "Sakafo antoandro na hariva: manomboka amin'ny 35 000 Ar"
        ]
      }
    },
    "cristo-bar-restaurant": {
      "name": {
        "en": "Cristo Hotel Bar & Restaurant",
        "fr": "Bar-restaurant du Cristo Hotel",
        "de": "Bar & Restaurant des Cristo Hotel",
        "mg": "Bar sy trano fisakafoan'ny Cristo Hotel"
      },
      "desc": {
        "en": "Riverside bar and dining room 5 km from the village, often combined with the hotel's kayaking and excursion offers.",
        "fr": "Bar et salle à manger au bord de la rivière, à 5 km du village, souvent combinés avec les sorties en kayak et les excursions de l’hôtel.",
        "de": "Bar und Speisesaal am Fluss, 5 km vom Ort, oft kombiniert mit den Kajak- und Ausflugsangeboten des Hotels.",
        "mg": "Bar sy efitrano fisakafoana eo amoron'ny renirano, 5 km miala ny tanàna, matetika ampiarahina amin'ny kayak sy ny fitsangatsanganana atolotry ny hotely."
      },
      "highlights": {
        "en": ["River setting", "Bar", "Excursions on request"],
        "fr": ["Cadre au bord de la rivière", "Bar", "Excursions sur demande"],
        "de": ["Lage am Fluss", "Bar", "Ausflüge auf Wunsch"],
        "mg": ["Eo amoron'ny renirano", "Bar", "Fitsangatsanganana raha angatahina"]
      },
      "meals": {
        "en": ["Set menu: 45,000 Ar", "À la carte: starter 15,000 Ar, main course 30,000 Ar, dessert 15,000 Ar"],
        "fr": ["Menu : 45 000 Ar", "À la carte : entrée 15 000 Ar, plat 30 000 Ar, dessert 15 000 Ar"],
        "de": ["Menü: 45.000 Ar", "À la carte: Vorspeise 15.000 Ar, Hauptgericht 30.000 Ar, Dessert 15.000 Ar"],
        "mg": ["Sakafo voalamina: 45 000 Ar", "Isaky ny lovia: fanombohana 15 000 Ar, sakafo fototra 30 000 Ar, tsindrin-tsakafo 15 000 Ar"]
      }
    },
    "setam-lodge-dining": {
      "name": {
        "en": "Setam Lodge Dining Hall",
        "fr": "Salle à manger du Setam Lodge",
        "de": "Speisesaal der Setam Lodge",
        "mg": "Efitrano fisakafoan'ny Setam Lodge"
      },
      "desc": {
        "en": "A 70-seat bar and restaurant above the canopy — the largest and most formal dining room in the area. Reserve ahead if you are not staying at the lodge.",
        "fr": "Un bar-restaurant de 70 couverts au-dessus de la canopée — la salle la plus grande et la plus élégante des environs. Réservez si vous ne logez pas au lodge.",
        "de": "Ein Bar-Restaurant mit 70 Plätzen über dem Blätterdach – der größte und eleganteste Speisesaal der Gegend. Wer nicht in der Lodge wohnt, sollte reservieren.",
        "mg": "Bar sy trano fisakafoana misy toerana 70 ambonin'ny tampon'ny ala — ny efitrano fisakafoana lehibe indrindra sady manetriketrika indrindra amin'ny manodidina. Mamandriha mialoha raha tsy matory ao amin'ny lodge ianao."
      },
      "highlights": {
        "en": ["Set menus", "Canopy views", "70 seats — groups welcome"],
        "fr": ["Menus", "Vue sur la canopée", "70 couverts — groupes bienvenus"],
        "de": ["Menüs", "Blick auf das Blätterdach", "70 Plätze – Gruppen willkommen"],
        "mg": ["Sakafo voalamina", "Fijery ny tampon'ny ala", "Toerana 70 — tongasoa ny vondrona"]
      },
      "meals": {
        "en": ["Breakfast: 40,000 Ar continental, 45,000 Ar American", "Lunch or dinner: 70,000 Ar set price"],
        "fr": [
          "Petit-déjeuner : 40 000 Ar continental, 45 000 Ar américain",
          "Déjeuner ou dîner : menu à 70 000 Ar"
        ],
        "de": [
          "Frühstück: 40.000 Ar kontinental, 45.000 Ar amerikanisch",
          "Mittag- oder Abendessen: Menü für 70.000 Ar"
        ],
        "mg": [
          "Sakafo maraina: 40 000 Ar kaontinantaly, 45 000 Ar amerikanina",
          "Sakafo antoandro na hariva: sakafo voalamina 70 000 Ar"
        ]
      },
      "gallery[].alt": {
        "en": [
          "The wooden bar at Setam Lodge",
          "Forested hills seen from the terrace at Setam Lodge"
        ],
        "fr": [
          "Setam Lodge : le bar en bois",
          "Setam Lodge : les collines boisées vues de la terrasse"
        ],
        "de": [
          "Setam Lodge: die Holzbar",
          "Setam Lodge: bewaldete Hügel, von der Terrasse aus gesehen"
        ],
        "mg": [
          "Setam Lodge: ny bar hazo",
          "Setam Lodge: ireo havoana misy ala jerena avy eo amin'ny terasy"
        ]
      }
    },
    "ihary-restaurant": {
      "name": {
        "en": "Ihary Hotel Restaurant",
        "fr": "Restaurant de l’Ihary Hotel",
        "de": "Restaurant des Ihary Hotel",
        "mg": "Trano fisakafoan'ny Ihary Hotel"
      },
      "desc": {
        "en": "Riverside restaurant on the bank of the Namorona serving Malagasy cuisine. Quality is acceptable; service can be slow, so it is not the place to eat before an early park start.",
        "fr": "Restaurant au bord de la Namorona servant une cuisine malgache. Qualité correcte ; le service peut être lent, ce n’est donc pas l’endroit où manger avant un départ matinal pour le parc.",
        "de": "Restaurant am Ufer der Namorona mit madagassischer Küche. Ordentliche Qualität; der Service kann langsam sein, also nicht der richtige Ort vor einem frühen Parkstart.",
        "mg": "Trano fisakafoana eo amoron'ny Namorona manome sakafo malagasy. Antonony ny kalitao; mety ho miadana ny fanompoana, ka tsy toerana tokony hisakafoana alohan'ny fiaingana maraina be mankany amin'ny valan-javaboahary."
      },
      "highlights": {
        "en": ["River views", "Packed lunches for the park", "Allow extra time"],
        "fr": ["Vue sur la rivière", "Paniers-repas pour le parc", "Prévoyez du temps"],
        "de": ["Flussblick", "Lunchpakete für den Park", "Zeit einplanen"],
        "mg": ["Fijery ny renirano", "Sakafo entina ho an'ny valan-javaboahary", "Omeo fotoana bebe kokoa"]
      },
      "meals": {
        "en": [
          "Breakfast: 18,000 Ar continental, 20,000 Ar American",
          "Set menu: 60,000 Ar",
          "À la carte (the menu changes daily): starter 20,000 Ar, main course 30,000 Ar, dessert 15,000 Ar"
        ],
        "fr": [
          "Petit-déjeuner : 18 000 Ar continental, 20 000 Ar américain",
          "Menu : 60 000 Ar",
          "À la carte (la carte change chaque jour) : entrée 20 000 Ar, plat 30 000 Ar, dessert 15 000 Ar"
        ],
        "de": [
          "Frühstück: 18.000 Ar kontinental, 20.000 Ar amerikanisch",
          "Menü: 60.000 Ar",
          "À la carte (die Karte wechselt täglich): Vorspeise 20.000 Ar, Hauptgericht 30.000 Ar, Dessert 15.000 Ar"
        ],
        "mg": [
          "Sakafo maraina: 18 000 Ar kaontinantaly, 20 000 Ar amerikanina",
          "Sakafo voalamina: 60 000 Ar",
          "Isaky ny lovia (miova isan'andro ny sakafo): fanombohana 20 000 Ar, sakafo fototra 30 000 Ar, tsindrin-tsakafo 15 000 Ar"
        ]
      },
      "gallery[].alt": {
        "en": [
          "The dining room at Ihary Hotel Restaurant, with red and blue tablecloths under a high timber ceiling",
          "The bar at Ihary Hotel Restaurant, with six brightly painted stools and carved wooden panels above the counter",
          "The roadside sign for Ihary Hotel, its bungalows, restaurant and bar",
          "Ihary Hotel Restaurant frontage",
          "A dish at Ihary Hotel Restaurant"
        ],
        "fr": [
          "La salle du restaurant de l’Ihary Hotel, avec des nappes rouges et bleues sous un haut plafond de bois",
          "Le bar du restaurant de l’Ihary Hotel, avec six tabourets aux couleurs vives et des panneaux de bois sculpté au-dessus du comptoir",
          "L’enseigne de l’Ihary Hotel au bord de la route : bungalows, restaurant et bar",
          "Restaurant de l’Ihary Hotel : la devanture",
          "Restaurant de l’Ihary Hotel : un plat"
        ],
        "de": [
          "Der Gastraum des Restaurants im Ihary Hotel mit roten und blauen Tischdecken unter einer hohen Holzdecke",
          "Die Bar des Restaurants im Ihary Hotel mit sechs bunt bemalten Hockern und geschnitzten Holztafeln über dem Tresen",
          "Das Schild des Ihary Hotel an der Straße: Bungalows, Restaurant und Bar",
          "Restaurant des Ihary Hotel: von außen",
          "Restaurant des Ihary Hotel: ein Gericht"
        ],
        "mg": [
          "Ny efitra fisakafoanan'ny Ihary Hotel, misy lambalatabatra mena sy manga ambanin'ny valindrihana hazo avo",
          "Ny bar ao amin'ny trano fisakafoan'ny Ihary Hotel, misy seza avo enina miloko mamirapiratra ary takelaka hazo voasokitra eo ambonin'ny kaontera",
          "Ny takelaka anaran'ny Ihary Hotel eo amoron-dalana: bungalow, trano fisakafoana sy bar",
          "Trano fisakafoan'ny Ihary Hotel: ny ivelany",
          "Trano fisakafoan'ny Ihary Hotel: sakafo iray"
        ]
      }
    },
    "coin-dor-restaurant": {
      "desc": {
        "en": "Hotel-restaurant on the main street in the centre, serving Malagasy dishes cooked to order, with a bar, a small grocery and karaoke. Open at all hours.",
        "fr": "Hôtel-restaurant sur la rue principale, au centre, qui sert des plats malgaches cuisinés à la commande, avec bar, petite épicerie et karaoké. Ouvert à toute heure.",
        "de": "Hotel-Restaurant an der Hauptstraße im Zentrum, mit malagassischen Gerichten auf Bestellung, Bar, kleinem Laden und Karaoke. Rund um die Uhr geöffnet.",
        "mg": "Hotely sy trano fisakafoana eo amin'ny lalana lehibe afovoan-tanàna, manome sakafo malagasy azo kaomandina, misy bar, epicerie kely ary karaoke. Misokatra isak'ora."
      },
      "highlights": {
        "en": ["Dishes to order", "Bar and karaoke", "Open at all hours"],
        "fr": ["Plats à la commande", "Bar et karaoké", "Ouvert à toute heure"],
        "de": ["Gerichte auf Bestellung", "Bar und Karaoke", "Rund um die Uhr geöffnet"],
        "mg": ["Sakafo azo kaomandina", "Bar sy karaoke", "Misokatra isak'ora"]
      },
      "meals": {
        "en": ["Malagasy dishes to order, 3,000–12,000 Ar"],
        "fr": ["Plats malgaches à la commande, 3 000–12 000 Ar"],
        "de": ["Malagassische Gerichte auf Bestellung, 3.000–12.000 Ar"],
        "mg": ["Sakafo malagasy azo kaomandina, 3 000–12 000 Ar"]
      },
      "gallery[].alt": {
        "en": [
          "The dining room, with white tablecloths, a loudspeaker on a shelf and a poster of dancers, Coin d’or",
          "The three-storey Coin d’or on the main street, with washing on its balconies and a snack stall under a red awning in front",
          "A dish at Coin d’or"
        ],
        "fr": [
          "La salle, avec des nappes blanches, une enceinte sur une étagère et une affiche de danseurs, Coin d’or",
          "Le Coin d’or, trois étages sur la rue principale, du linge aux balcons et un étal de snacks sous un auvent rouge devant",
          "Coin d’or : un plat"
        ],
        "de": [
          "Der Gastraum, mit weißen Tischdecken, einem Lautsprecher auf einem Brett und einem Plakat mit Tänzern, Coin d’or",
          "Das dreistöckige Coin d’or an der Hauptstraße, mit Wäsche auf den Balkonen und einem Imbissstand unter rotem Vordach davor",
          "Coin d’or: ein Gericht"
        ],
        "mg": [
          "Ny efitrano fisakafoana, misy lamba latabatra fotsy, fanamafisam-peo eo amin'ny talantalana ary sarin'olona mandihy, Coin d'or",
          "Ny Coin d'or misy rihana telo eo amin'ny lalana lehibe, misy lamba mihahaka amin'ny lavarangana ary toeram-pivarotana kely eo ambanin'ny tafo mena eo anoloana",
          "Coin d'or: sakafo iray"
        ]
      }
    },
    "centre-valbio-dining": {
      "name": {
        "en": "Centre ValBio Dining",
        "fr": "Repas au Centre ValBio",
        "de": "Essen im Centre ValBio",
        "mg": "Sakafo ao amin'ny Centre ValBio"
      },
      "desc": {
        "en": "Three (3)-course meals at the research station. Not a walk-in restaurant — meals must be arranged with the campus at least a day in advance.",
        "fr": "Repas de trois (3) plats à la station de recherche. Ce n’est pas un restaurant ouvert à tous — les repas se réservent auprès du campus au moins un (1) jour à l’avance.",
        "de": "Drei (3)-Gänge-Menüs in der Forschungsstation. Kein Restaurant zum Hineinspazieren – Mahlzeiten müssen mindestens einen Tag vorher mit dem Campus vereinbart werden.",
        "mg": "Sakafo misy lovia telo (3) ao amin'ny foibem-pikarohana. Tsy trano fisakafoana misokatra ho an'ny rehetra — tsy maintsy alahatra amin'ny campus iray (1) andro mialoha farafahakeliny ny sakafo."
      },
      "highlights": {
        "en": ["Three (3)-course set meals", "Arrange one (1) day ahead", "Researcher and visitor dining"],
        "fr": ["Menus de trois (3) plats", "Réserver la veille", "Repas des chercheurs et des visiteurs"],
        "de": ["Drei (3)-Gänge-Menüs", "Einen (1) Tag vorher vereinbaren", "Essen für Forschende und Besucher"],
        "mg": [
          "Sakafo voalamina misy lovia telo",
          "Alaharo iray andro mialoha",
          "Sakafon'ny mpikaroka sy ny mpitsidika"
        ]
      }
    },
    "hotely-zafimahery": {
      "desc": {
        "en": "Malagasy restaurant in a two (2)-storey green-and-white building, with tables on the covered terrace and in the dining room. A chalkboard out front lists the day's dishes: when photographed, chicken or beef in sauce and pork several ways, including trotters and ears.",
        "fr": "Restaurant malgache dans un bâtiment à étage vert et blanc, avec des tables sur la terrasse couverte et dans la salle. Une ardoise devant la porte annonce les plats du jour : le jour de la photo, du poulet ou du bœuf en sauce et du porc préparé de plusieurs façons, dont les pieds et les oreilles.",
        "de": "Madagassisches Restaurant in einem zweistöckigen grün-weißen Haus, mit Tischen auf der überdachten Terrasse und im Gastraum. Eine Kreidetafel vor dem Haus nennt die Gerichte des Tages: am Tag des Fotos Huhn oder Rind in Soße und Schweinefleisch in mehreren Varianten, auch Füße und Ohren.",
        "mg": "Trano fisakafoanana malagasy ao amin'ny trano misy rihana maitso sy fotsy, misy latabatra eo amin'ny lavarangana misy tafo sy ao amin'ny efitrano fisakafoana. Misy solaitrabe eo anoloana mitanisa ny laokan'ny andro: tamin'ny andro nakana ny sary dia akoho na omby misy saosy, ary kisoa nomanina amin'ny fomba maro, anisan'izany ny tongony sy ny sofiny."
      },
      "highlights": {
        "en": ["Malagasy food", "Day's dishes on a chalkboard", "Covered terrace"],
        "fr": ["Cuisine malgache", "Plats du jour à l’ardoise", "Terrasse couverte"],
        "de": ["Madagassische Küche", "Tagesgerichte auf der Kreidetafel", "Überdachte Terrasse"],
        "mg": ["Sakafo malagasy", "Laokan'ny andro eo amin'ny solaitrabe", "Lavarangana misy tafo"]
      },
      "meals": {
        "en": ["Meals: 6,000–10,000 Ar"],
        "fr": ["Repas : 6 000–10 000 Ar"],
        "de": ["Mahlzeiten: 6.000–10.000 Ar"],
        "mg": ["Sakafo: 6 000–10 000 Ar"]
      },
      "contact.note": {
        "en": "Beside the RN25, just east of the village.",
        "fr": "Au bord de la RN25, juste à l’est du village.",
        "de": "An der RN25, direkt östlich des Dorfes.",
        "mg": "Eo amoron'ny RN25, eo atsinanan'ny tanàna."
      },
      "gallery[].alt": {
        "en": ["The green-and-white front of Hotely Zafimahery, with its sign for Malagasy food and a chalkboard menu outside", "Wooden chairs and blue-covered tables on the covered terrace at Hotely Zafimahery", "The dining room at Hotely Zafimahery, with wooden chairs and patterned tablecloths", "A plate of rice and a bowl of chicken in broth at Hotely Zafimahery", "The chalkboard at Hotely Zafimahery, headed “Misy sakafo” (food available), listing the day's dishes"],
        "fr": ["La façade verte et blanche de l’Hotely Zafimahery, avec son enseigne de cuisine malgache et une ardoise dehors", "Chaises en bois et tables à nappe bleue sur la terrasse couverte de l’Hotely Zafimahery", "La salle de l’Hotely Zafimahery, avec ses chaises en bois et ses nappes à motifs", "Une assiette de riz et un bol de poulet en bouillon à l’Hotely Zafimahery", "L’ardoise de l’Hotely Zafimahery, titrée « Misy sakafo » (il y a à manger), qui annonce les plats du jour"],
        "de": ["Die grün-weiße Front des Hotely Zafimahery mit dem Schild für madagassische Küche und einer Kreidetafel davor", "Holzstühle und Tische mit blauen Decken auf der überdachten Terrasse des Hotely Zafimahery", "Der Gastraum des Hotely Zafimahery mit Holzstühlen und gemusterten Tischdecken", "Ein Teller Reis und eine Schale Huhn in Brühe im Hotely Zafimahery", "Die Kreidetafel des Hotely Zafimahery mit der Überschrift „Misy sakafo“ (Es gibt Essen) und den Gerichten des Tages"],
        "mg": ["Ny tarehin'ny Hotely Zafimahery maitso sy fotsy, misy ny takelaka sakafo malagasy sy solaitrabe eo ivelany", "Seza hazo sy latabatra rakotra manga eo amin'ny lavarangana misy tafo ao amin'ny Hotely Zafimahery", "Ny efitrano fisakafoana ao amin'ny Hotely Zafimahery, misy seza hazo sy lamban-databatra misy sary", "Vary iray lovia sy akoho misy ron-kena ao amin'ny Hotely Zafimahery", "Ny solaitraben'ny Hotely Zafimahery, misy ny lohateny hoe “Misy sakafo”, mitanisa ny laokan'ny andro"]
      }
    },
    "ellies-snack": {
        "desc": {
          "en": "Snack restaurant up an outside staircase, above a small grocery. The menu runs from Chinese-style soups, mine-sao (fried noodles) and Cantonese rice to tacos, sandwiches, spaghetti, pizza, and steak or chicken with chips, plus breakfasts and hot drinks.",
          "fr": "Petit restaurant à l’étage, par un escalier extérieur, au-dessus d’une petite épicerie. La carte va des soupes chinoises, du mine-sao (nouilles sautées) et du riz cantonais aux tacos, sandwichs, spaghettis, pizzas, steak ou poulet frites, avec des petits-déjeuners et des boissons chaudes.",
          "de": "Kleines Snack-Restaurant im Obergeschoss, über eine Außentreppe, über einem kleinen Lebensmittelladen. Die Karte reicht von chinesischen Suppen, Mine-Sao (gebratene Nudeln) und kantonesischem Reis bis zu Tacos, Sandwiches, Spaghetti, Pizza sowie Steak oder Hähnchen mit Pommes, dazu Frühstück und heiße Getränke.",
          "mg": "Toeram-pisakafoana kely any ambony rihana, miakatra amin'ny tohatra ivelany, eo ambonin'ny epicerie kely. Ny sakafo dia manomboka amin'ny lasopy sinoa, mine-sao ary vary kantoney ka hatramin'ny tacos, sandwich, spaghetti, pizza, ary steak na akoho miaraka amin'ny frites, miampy sakafo maraina sy zava-pisotro mafana."
        },
        "highlights": {
          "en": [
            "Mine-sao and soups",
            "Breakfast from 6,000 Ar",
            "Pizza from 20,000 Ar"
          ],
          "fr": [
            "Mine-sao et soupes",
            "Petit-déjeuner dès 6 000 Ar",
            "Pizza dès 20 000 Ar"
          ],
          "de": [
            "Mine-Sao und Suppen",
            "Frühstück ab 6.000 Ar",
            "Pizza ab 20.000 Ar"
          ],
          "mg": [
            "Mine-sao sy lasopy",
            "Sakafo maraina manomboka amin'ny 6 000 Ar",
            "Pizza manomboka amin'ny 20 000 Ar"
          ]
        },
        "meals": {
          "en": [
            "Soups 3,000–10,000 Ar · mine-sao 6,000–12,000 Ar · Cantonese rice 8,000–12,000 Ar",
            "Tacos 10,000–12,000 Ar · sandwiches 8,000–12,000 Ar · spaghetti 7,000–10,000 Ar",
            "Pizza 20,000 Ar, seafood 22,000 Ar",
            "Steak or chicken with chips 12,000–13,000 Ar, in sauce with spaghetti 13,000 Ar · chicken tenders 15,000 Ar",
            "Skewers 500 Ar each · chips 2,000 Ar, with cheese 5,000 Ar · raw vegetable salad 5,000 Ar",
            "Breakfast: simple 6,000 Ar, full 10,000 Ar · bread, egg and a hot drink 7,000 Ar · vary amin’anana (rice with greens) 3,000 Ar",
            "Coffee or tea 1,000–2,000 Ar · hot chocolate 3,000 Ar"
          ],
          "fr": [
            "Soupes 3 000–10 000 Ar · mine-sao 6 000–12 000 Ar · riz cantonais 8 000–12 000 Ar",
            "Tacos 10 000–12 000 Ar · sandwichs 8 000–12 000 Ar · spaghettis 7 000–10 000 Ar",
            "Pizza 20 000 Ar, aux fruits de mer 22 000 Ar",
            "Steak ou poulet frites 12 000–13 000 Ar, en sauce avec spaghettis 13 000 Ar · tenders de poulet 15 000 Ar",
            "Brochette 500 Ar · frites 2 000 Ar, au fromage 5 000 Ar · crudités 5 000 Ar",
            "Petit-déjeuner : simple 6 000 Ar, complet 10 000 Ar · pain, œuf et boisson chaude 7 000 Ar · vary amin’anana (riz aux brèdes) 3 000 Ar",
            "Café ou thé 1 000–2 000 Ar · chocolat chaud 3 000 Ar"
          ],
          "de": [
            "Suppen 3.000–10.000 Ar · Mine-Sao 6.000–12.000 Ar · kantonesischer Reis 8.000–12.000 Ar",
            "Tacos 10.000–12.000 Ar · Sandwiches 8.000–12.000 Ar · Spaghetti 7.000–10.000 Ar",
            "Pizza 20.000 Ar, mit Meeresfrüchten 22.000 Ar",
            "Steak oder Hähnchen mit Pommes 12.000–13.000 Ar, in Soße mit Spaghetti 13.000 Ar · Chicken Tenders 15.000 Ar",
            "Spieß 500 Ar · Pommes 2.000 Ar, mit Käse 5.000 Ar · Rohkost 5.000 Ar",
            "Frühstück: einfach 6.000 Ar, komplett 10.000 Ar · Brot, Ei und Heißgetränk 7.000 Ar · Vary amin’anana (Reis mit Blattgemüse) 3.000 Ar",
            "Kaffee oder Tee 1.000–2.000 Ar · heiße Schokolade 3.000 Ar"
          ],
          "mg": [
            "Lasopy 3 000–10 000 Ar · mine-sao 6 000–12 000 Ar · vary kantoney 8 000–12 000 Ar",
            "Tacos 10 000–12 000 Ar · sandwich 8 000–12 000 Ar · spaghetti 7 000–10 000 Ar",
            "Pizza 20 000 Ar, misy hazan-dranomasina 22 000 Ar",
            "Steak na akoho miaraka amin'ny frites 12 000–13 000 Ar, misy saosy miaraka amin'ny spaghetti 13 000 Ar · tenders akoho 15 000 Ar",
            "Brochette 500 Ar · frites 2 000 Ar, misy fromazy 5 000 Ar · crudités 5 000 Ar",
            "Sakafo maraina: tsotra 6 000 Ar, feno 10 000 Ar · mofo, atody ary zava-pisotro mafana 7 000 Ar · vary amin'anana 3 000 Ar",
            "Kafe na dite 1 000–2 000 Ar · sôkôla mafana 3 000 Ar"
          ]
        },
        "gallery[].alt": {
          "en": [
            "The “Elie Snack” sign, with pictures of mine-sao, a burger, spaghetti and steak, above a small grocery, with a white staircase up to the restaurant",
            "A cup of coffee and a slice of yellow tart on a white table at Elie Snack, with the drinks counter behind",
            "Elie Snack's menu, page one: soups, tacos, spaghetti, pizza, mine-sao, sandwiches and hot drinks, with prices",
            "Elie Snack's menu, page two: Cantonese rice, steak and chicken plates, side dishes and breakfasts, with prices",
            "Dining room at Elie Snack"
          ],
          "fr": [
            "L’enseigne « Elie Snack », avec des images de mine-sao, d’un burger, de spaghettis et d’un steak, au-dessus d’une petite épicerie, et l’escalier blanc qui monte au restaurant",
            "Une tasse de café et une part de tarte jaune sur une table blanche chez Elie Snack, avec le comptoir des boissons derrière",
            "La carte d’Elie Snack, page un : soupes, tacos, spaghettis, pizzas, mine-sao, sandwichs et boissons chaudes, avec les prix",
            "La carte d’Elie Snack, page deux : riz cantonais, plats de steak et de poulet, accompagnements et petits-déjeuners, avec les prix",
            "Elie Snack : la salle"
          ],
          "de": [
            "Das Schild „Elie Snack“ mit Bildern von Mine-Sao, einem Burger, Spaghetti und Steak über einem kleinen Laden, mit der weißen Treppe hinauf zum Restaurant",
            "Eine Tasse Kaffee und ein Stück gelber Kuchen auf einem weißen Tisch bei Elie Snack, dahinter die Getränketheke",
            "Die Karte von Elie Snack, Seite eins: Suppen, Tacos, Spaghetti, Pizza, Mine-Sao, Sandwiches und heiße Getränke, mit Preisen",
            "Die Karte von Elie Snack, Seite zwei: kantonesischer Reis, Steak- und Hähnchengerichte, Beilagen und Frühstück, mit Preisen",
            "Elie Snack: der Gastraum"
          ],
          "mg": [
            "Ny takelaka “Elie Snack”, misy sarin'ny mine-sao, burger, spaghetti ary steak, eo ambonin'ny epicerie kely, sy ny tohatra fotsy miakatra mankany amin'ny toeram-pisakafoana",
            "Kafe iray kaopy sy mofo mamy mavo iray silaka eo ambony latabatra fotsy ao amin'ny Elie Snack, ary ny fivarotana zava-pisotro ao aoriana",
            "Ny lisitry ny sakafon'ny Elie Snack, pejy voalohany: lasopy, tacos, spaghetti, pizza, mine-sao, sandwich ary zava-pisotro mafana, miaraka amin'ny vidiny",
            "Ny lisitry ny sakafon'ny Elie Snack, pejy faharoa: vary kantoney, steak sy akoho, sakafo fanampiny ary sakafo maraina, miaraka amin'ny vidiny",
            "Elie Snack: ny efitrano fisakafoana"
          ]
        }
      }
  },
  "do": {
    "ranomafana-national-park": {
      "name": {
        "en": "Ranomafana National Park",
        "fr": "Parc national de Ranomafana",
        "de": "Nationalpark Ranomafana",
        "mg": "Valan-javaboahary Ranomafana"
      },
      "desc": {
        "en": "UNESCO World Heritage montane rainforest holding fourteen (14) lemur species, including the critically endangered golden bamboo lemur. A certified guide is mandatory for international visitors — arrange one through your hotel, or choose from the guides working that day when you arrive.",
        "fr": "Forêt tropicale de montagne inscrite au patrimoine mondial de l’UNESCO, abritant quatorze (14) espèces de lémuriens, dont l’hapalémur doré, en danger critique d’extinction. Un guide agréé est obligatoire pour les visiteurs étrangers — réservez-le par votre hôtel, ou choisissez parmi les guides présents ce jour-là à votre arrivée.",
        "de": "Bergregenwald und UNESCO-Welterbe mit vierzehn (14) Lemurenarten, darunter der vom Aussterben bedrohte Goldene Bambuslemur. Für internationale Besucher ist ein zertifizierter Guide Pflicht – über das Hotel vermitteln lassen oder bei Ankunft unter den Guides wählen, die an dem Tag arbeiten.",
        "mg": "Ala mando an-tendrombohitra voasoratra ho lova iraisan'izao tontolo izao ao amin'ny UNESCO, onenan'ny karazana gidro efatra ambin'ny folo (14), anisan'izany ny gidro volamena mpihinam-bolo, izay atahorana ho lany tamingana tanteraka. Tsy maintsy miaraka amin'ny mpitari-dalana nahazo fahazoan-dalana ny mpitsidika vahiny — alaharo amin'ny alalan'ny hotelinao, na misafidiana amin'ireo mpitari-dalana miasa amin'io andro io rehefa tonga ianao."
      },
      "price": {
        "en": "55,000 Ar adult/day · 25,000 Ar ages 5–12 · under 5 free · Malagasy citizens 2,000 Ar (children 500 Ar) · 5,000 Ar community fee · guide 90,000–150,000 Ar per group, by circuit",
        "fr": "55 000 Ar adulte/jour · 25 000 Ar de 5 à 12 ans · gratuit avant 5 ans · citoyens malgaches 2 000 Ar (enfants 500 Ar) · taxe communautaire 5 000 Ar · guide 90 000–150 000 Ar par groupe, selon le circuit",
        "de": "55.000 Ar Erwachsene/Tag · 25.000 Ar 5–12 Jahre · unter 5 frei · madagassische Staatsangehörige 2.000 Ar (Kinder 500 Ar) · 5.000 Ar Gemeindeabgabe · Guide 90.000–150.000 Ar pro Gruppe, je nach Rundweg",
        "mg": "55 000 Ar olon-dehibe/andro · 25 000 Ar ho an'ny 5–12 taona · maimaim-poana latsaky ny 5 taona · olom-pirenena malagasy 2 000 Ar (ankizy 500 Ar) · saran'ny fiaraha-monina 5 000 Ar · mpitari-dalana 90 000–150 000 Ar isaky ny vondrona, arakaraka ny lalana"
      },
      "duration": {
        "en": "2 hours to 2 days, depending on circuit",
        "fr": "De 2 heures à 2 jours, selon le circuit",
        "de": "2 Stunden bis 2 Tage, je nach Rundweg",
        "mg": "Adiny 2 ka hatramin'ny andro 2, arakaraka ny lalana"
      },
      "tips": {
        "en": [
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
        "fr": [
          "Ouvert de 07:00 à 17:00. Le milieu de matinée est généralement le meilleur moment, quand les lémuriens sont réveillés et commencent à se nourrir",
          "Espèces en ariary uniquement à l’entrée — ni carte, ni euros, ni dollars",
          "Prévoyez des petites coupures ; le bureau n’a souvent pas de monnaie sur les gros billets",
          "La taxe communautaire de 5 000 Ar se paie à un guichet distinct du billet d’entrée",
          "Un guide pour un groupe de une à quatre personnes ; à partir de cinq, il en faut au moins deux",
          "Parlez à votre guide de votre forme physique et de vos éventuelles craintes — il adaptera l’itinéraire",
          "Vous voyagez seul ? Demandez au bureau de vous associer à d’autres visiteurs pour partager le prix du guide",
          "Les tarifs des guides augmentent en janvier 2027 : 120 000 Ar pour Talatakely ou Sahamalaotra, 150 000 Ar pour Vatoharanana, 180 000 Ar pour Valohoaka et 250 000 Ar pour un guide spécialisé",
          "Pour y aller : prenez un taxi-brousse en direction de Fianarantsoa depuis la gare routière du centre et demandez l’entrée du parc — 20 à 25 minutes, 1 000–2 000 Ar. En voiture, c’est à 7 km en montant",
          "Si le temps le permet, redescendez à pied : une belle heure de descente jusqu’au village, et l’on voit parfois des lémuriens près de la route",
          "Les citoyens malgaches paient 2 000 Ar (adultes) et 500 Ar (5 à 12 ans)",
          "Prévoyez une veste de pluie en toute saison"
        ],
        "de": [
          "Geöffnet 07:00–17:00. Am besten meist am Vormittag, wenn die Lemuren wach sind und zu fressen beginnen",
          "Am Eingang nur Bargeld in Ariary – keine Karten, keine Euro oder Dollar",
          "Kleine Scheine mitbringen; das Büro hat für große Scheine oft kein Wechselgeld",
          "Die Gemeindeabgabe von 5.000 Ar wird an einem eigenen Schalter bezahlt, getrennt vom Parkticket",
          "Ein Guide für eine Gruppe von einer bis vier Personen; ab fünf Personen mindestens zwei",
          "Sagen Sie Ihrem Guide, wie fit Sie sind und was Sie beschäftigt – er passt die Route an",
          "Allein unterwegs? Bitten Sie das Büro, Sie mit anderen zusammenzubringen, um die Guidegebühr zu teilen",
          "Ab Januar 2027 steigen die Guidepreise: 120.000 Ar für Talatakely oder Sahamalaotra, 150.000 Ar für Vatoharanana, 180.000 Ar für Valohoaka und 250.000 Ar für einen Fachguide",
          "Anfahrt: Ein Taxi-Brousse Richtung Fianarantsoa vom Busbahnhof im Zentrum nehmen und nach dem Parkeingang fragen – 20–25 Minuten, 1.000–2.000 Ar. Mit dem Auto sind es 7 km bergauf",
          "Bei gutem Wetter zurück zu Fuß: eine wunderschöne Stunde bergab in den Ort, und manchmal sieht man Lemuren nahe der Straße",
          "Madagassische Staatsbürger zahlen 2.000 Ar (Erwachsene) und 500 Ar (5–12 Jahre)",
          "Zu jeder Jahreszeit eine Regenjacke mitbringen"
        ],
        "mg": [
          "Misokatra 07:00–17:00. Matetika ny antoandro maraina no tsara indrindra, rehefa mifoha ny gidro ary manomboka mihinana",
          "Vola ariary an-tanana ihany no raisina eo am-bavahady — tsy misy karatra, tsy euro na dolara",
          "Mitondrà vola madinika; matetika tsy manana famerenam-bola ho an'ny vola be ny birao",
          "Aloa amin'ny varavarankely hafa, tsy miaraka amin'ny tapakila fidirana, ny saran'ny fiaraha-monina 5 000 Ar",
          "Mpitari-dalana iray ho an'ny vondrona olona iray ka hatramin'ny efatra; roa farafahakeliny ho an'ny vondrona olona dimy na mihoatra",
          "Lazao amin'ny mpitari-dalana ny herinao sy izay manahiana anao — hampifanaraka ny lalana aminao izy",
          "Irery ve ianao? Angataho amin'ny birao ny hampiarahana anao amin'ny mpitsidika hafa mba hizarana ny saran'ny mpitari-dalana",
          "Hiakatra ny saran'ny mpitari-dalana manomboka amin'ny volana janoary 2027: 120 000 Ar ho an'i Talatakely na Sahamalaotra, 150 000 Ar ho an'i Vatoharanana, 180 000 Ar ho an'i Valohoaka ary 250 000 Ar ho an'ny mpitari-dalana manam-pahaizana manokana",
          "Fandehanana: mandehana taxi-brousse mankany Fianarantsoa avy eo amin'ny fiantsonana eo afovoan-tanàna ary angataho ny fidirana amin'ny valan-javaboahary — 20–25 minitra, 1 000–2 000 Ar. Raha fiara, 7 km miakatra amin'ny lalana",
          "Raha mamela ny toetr'andro, miverena an-tongotra: adiny iray mahafinaritra midina mankany an-tanàna, ary indraindray misy gidro hita eo akaikin'ny lalana",
          "Ny olom-pirenena malagasy dia mandoa 2 000 Ar (olon-dehibe) sy 500 Ar (5–12 taona)",
          "Mitondrà akanjo fiarovana amin'ny orana na inona na inona vanim-potoana"
        ]
      },
      "intro": {
        "en": [
          "Ranomafana became Madagascar’s fourth national park in 1991 and a UNESCO World Heritage Site in 2007. It protects 43,550 hectares of mountainous rainforest and is one of the island’s most important conservation sites, full of plants and animals found nowhere else. It is the fourth most visited national park in Madagascar by international tourists.",
          "Every visitor buys an entry ticket and pays for a local guide to show them the forest. What you spend depends on the circuit, the guide and what you hope to see. Arrange a guide through your hotel, or turn up at the park and choose from the guides working that day."
        ],
        "fr": [
          "Ranomafana est devenu le quatrième parc national de Madagascar en 1991 et un site du patrimoine mondial de l’UNESCO en 2007. Il protège 43 550 hectares de forêt tropicale de montagne et compte parmi les sites de conservation les plus importants de l’île, un trésor de plantes et d’animaux qui n’existent nulle part ailleurs. C’est le quatrième parc national de Madagascar le plus visité par les touristes étrangers, et pour cause.",
          "Chaque visiteur achète un billet d’entrée et paie un guide local pour lui faire découvrir la forêt. Le budget dépend du circuit, du guide et de ce que vous espérez voir. Réservez un guide par votre hôtel, ou présentez-vous au parc et choisissez parmi les guides présents ce jour-là."
        ],
        "de": [
          "Ranomafana wurde 1991 Madagaskars vierter Nationalpark und 2007 UNESCO-Welterbe. Er schützt 43.550 Hektar Bergregenwald und gehört zu den wichtigsten Schutzgebieten der Insel, eine Schatzkammer voller Pflanzen und Tiere, die es nirgendwo sonst gibt. Er ist der von internationalen Reisenden am vierthäufigsten besuchte Nationalpark Madagaskars – und das zu Recht.",
          "Jeder Besucher kauft ein Eintrittsticket und bezahlt einen einheimischen Guide, der ihm den Wald zeigt. Was Sie ausgeben, hängt vom Rundweg, vom Guide und davon ab, was Sie sehen möchten. Lassen Sie sich einen Guide über das Hotel vermitteln, oder kommen Sie zum Park und wählen Sie unter den Guides, die an dem Tag arbeiten."
        ],
        "mg": [
          "Lasa valan-javaboahary fahefatra teto Madagasikara i Ranomafana tamin'ny 1991, ary voasoratra ho lova iraisan'izao tontolo izao ao amin'ny UNESCO tamin'ny 2007. Miaro ala mando an-tendrombohitra 43 550 hektara izy, ary iray amin'ireo toerana fiarovana zava-boahary manan-danja indrindra eto amin'ny nosy, harena misy zava-maniry sy biby tsy hita na aiza na aiza hafa. Izy no valan-javaboahary fahefatra be mpitsidika vahiny indrindra eto Madagasikara, ary tsy tsy misy antony izany.",
          "Mividy tapakila fidirana ny mpitsidika tsirairay ary mandoa mpitari-dalana eto an-toerana hampiseho azy ny ala. Miankina amin'ny lalana, ny mpitari-dalana ary izay tianao ho hita ny vola holanianao. Alaharo amin'ny alalan'ny hotelinao ny mpitari-dalana, na mankanesa any amin'ny valan-javaboahary ary misafidiana amin'ireo mpitari-dalana miasa amin'io andro io."
        ]
      },
      "wildlife": {
        "en": [
          {
            "group": "Lemurs",
            "note": "Fourteen (14) species live here, among them:",
            "photo": {
              "src": "images/ranomafana-national-park-ruffed-lemur.jpg",
              "alt": "A black-and-white ruffed lemur looking down from a branch, Ranomafana National Park"
            },
            "species": [
              "Golden bamboo lemur",
              "Greater bamboo lemur",
              "Ranomafana grey bamboo lemur",
              "Milne-Edwards’ sifaka",
              "Southern black-and-white ruffed lemur",
              "Red-bellied lemur",
              "Red-fronted brown lemur",
              "Aye-aye",
              "Brown mouse lemur",
              "Crossley’s dwarf lemur",
              "Small-toothed sportive lemur",
              "Sibree’s dwarf lemur",
              "Peyrieras’ woolly lemur"
            ]
          },
          {
            "group": "Birds",
            "note": "125 species, many found only in Madagascar. Look for:",
            "photo": {
              "src": "images/ranomafana-national-park-paradise-flycatcher.jpg",
              "alt": "A Madagascar paradise flycatcher sitting on its mossy nest, Ranomafana National Park"
            },
            "species": ["Forest ibis", "Ground-rollers", "Blue vanga"]
          },
          {
            "group": "Reptiles",
            "note": "Well camouflaged, so let your guide point them out:",
            "photo": {
              "src": "images/ranomafana-national-park-chameleon-branch.jpg",
              "alt": "A chameleon with blue legs and an orange-banded tail on a branch, Ranomafana National Park"
            },
            "species": ["Satanic leaf-tailed gecko", "Mossy leaf-tailed gecko", "Madagascar boa", "Chameleons"]
          },
          {
            "group": "Other mammals",
            "note": "Look down as well as up:",
            "photo": {
              "src": "images/ranomafana-national-park-mongoose.jpg",
              "alt": "A ring-tailed mongoose crossing a stone path in Ranomafana National Park"
            },
            "species": ["Ring-tailed mongoose"]
          },
          {
            "group": "Frogs & small creatures",
            "note": "Look closely at bark, moss and leaves:",
            "photo": {
              "src": "images/ranomafana-national-park-pale-frog.jpg",
              "alt": "A pale frog with orange feet on a red earth path, Ranomafana National Park"
            },
            "species": [
              "Frogs",
              "Millipedes",
              "Weevils",
              "Land snails"
            ]
          }
        ],
        "fr": [
          {
            "group": "Lémuriens",
            "note": "Quatorze espèces vivent ici, parmi lesquelles :",
            "photo": {
              "src": "images/ranomafana-national-park-ruffed-lemur.jpg",
              "alt": "Un vari noir et blanc qui regarde depuis une branche, parc national de Ranomafana"
            },
            "species": [
              "Hapalémur doré",
              "Grand hapalémur",
              "Hapalémur gris de Ranomafana",
              "Propithèque de Milne-Edwards",
              "Vari noir et blanc du Sud",
              "Lémur à ventre roux",
              "Lémur à front roux",
              "Aye-aye",
              "Microcèbe roux",
              "Cheirogale de Crossley",
              "Lépilémur à petites dents",
              "Cheirogale de Sibree",
              "Avahi de Peyriéras"
            ]
          },
          {
            "group": "Oiseaux",
            "note": "125 espèces, dont beaucoup n’existent qu’à Madagascar. Cherchez :",
            "photo": {
              "src": "images/ranomafana-national-park-paradise-flycatcher.jpg",
              "alt": "Un tchitrec malgache posé sur son nid de mousse, parc national de Ranomafana"
            },
            "species": ["Ibis huppé", "Brachyptérolles", "Vanga bleu"]
          },
          {
            "group": "Reptiles",
            "note": "Bien camouflés : laissez votre guide vous les montrer :",
            "photo": {
              "src": "images/ranomafana-national-park-chameleon-branch.jpg",
              "alt": "Un caméléon aux pattes bleues et à la queue annelée d’orange sur une branche, parc national de Ranomafana"
            },
            "species": ["Uroplate fantastique", "Uroplate de Sikora", "Boa de Madagascar", "Caméléons"]
          },
          {
            "group": "Autres mammifères",
            "note": "Regardez vers le sol autant que vers la cime :",
            "photo": {
              "src": "images/ranomafana-national-park-mongoose.jpg",
              "alt": "Une galidie à queue annelée traversant un chemin de pierre dans le parc national de Ranomafana"
            },
            "species": ["Galidie à queue annelée"]
          },
          {
            "group": "Grenouilles et petites bêtes",
            "note": "Regardez de près l’écorce, la mousse et les feuilles :",
            "photo": {
              "src": "images/ranomafana-national-park-pale-frog.jpg",
              "alt": "Une grenouille pâle aux pattes orange sur un sentier de terre rouge, parc national de Ranomafana"
            },
            "species": [
              "Grenouilles",
              "Mille-pattes",
              "Charançons",
              "Escargots terrestres"
            ]
          }
        ],
        "de": [
          {
            "group": "Lemuren",
            "note": "Vierzehn Arten leben hier, darunter:",
            "photo": {
              "src": "images/ranomafana-national-park-ruffed-lemur.jpg",
              "alt": "Ein Schwarzweißer Vari blickt von einem Ast herab, Nationalpark Ranomafana"
            },
            "species": [
              "Goldener Bambuslemur",
              "Großer Bambuslemur",
              "Grauer Bambuslemur von Ranomafana",
              "Milne-Edwards-Sifaka",
              "Südlicher Schwarzweißer Vari",
              "Rotbauchmaki",
              "Rotstirnmaki",
              "Fingertier (Aye-Aye)",
              "Brauner Mausmaki",
              "Crossley-Katzenmaki",
              "Kleinzahn-Wieselmaki",
              "Sibree-Katzenmaki",
              "Peyrieras-Wollmaki"
            ]
          },
          {
            "group": "Vögel",
            "note": "125 Arten, viele davon nur auf Madagaskar. Achten Sie auf:",
            "photo": {
              "src": "images/ranomafana-national-park-paradise-flycatcher.jpg",
              "alt": "Ein Madagaskar-Paradiesschnäpper auf seinem moosigen Nest, Nationalpark Ranomafana"
            },
            "species": ["Schopfibis", "Erdracken", "Blauvanga"]
          },
          {
            "group": "Reptilien",
            "note": "Gut getarnt – lassen Sie sie sich von Ihrem Guide zeigen:",
            "photo": {
              "src": "images/ranomafana-national-park-chameleon-branch.jpg",
              "alt": "Ein Chamäleon mit blauen Beinen und orange gebändertem Schwanz auf einem Ast, Nationalpark Ranomafana"
            },
            "species": ["Satanischer Plattschwanzgecko", "Moosiger Plattschwanzgecko", "Madagaskar-Boa", "Chamäleons"]
          },
          {
            "group": "Weitere Säugetiere",
            "note": "Schauen Sie nach unten wie nach oben:",
            "photo": {
              "src": "images/ranomafana-national-park-mongoose.jpg",
              "alt": "Ein Ringelschwanzmungo überquert einen Steinweg im Nationalpark Ranomafana"
            },
            "species": ["Ringelschwanzmungo"]
          },
          {
            "group": "Frösche und kleine Tiere",
            "note": "Schauen Sie genau auf Rinde, Moos und Blätter:",
            "photo": {
              "src": "images/ranomafana-national-park-pale-frog.jpg",
              "alt": "Ein heller Frosch mit orangefarbenen Füßen auf einem Weg aus roter Erde, Ranomafana-Nationalpark"
            },
            "species": [
              "Frösche",
              "Tausendfüßer",
              "Rüsselkäfer",
              "Landschnecken"
            ]
          }
        ],
        "mg": [
          {
            "group": "Gidro",
            "note": "Karazany efatra ambin'ny folo no miaina eto, anisan'izany:",
            "photo": {
              "src": "images/ranomafana-national-park-ruffed-lemur.jpg",
              "alt": "Varikandana (gidro mainty sy fotsy) mijery avy eo amin'ny sampan-kazo, valan-javaboahary Ranomafana"
            },
            "species": [
              "Gidro volamena mpihinam-bolo",
              "Gidro lehibe mpihinam-bolo",
              "Gidro volondavenona mpihinam-bolo",
              "Simpona (Milne-Edwards)",
              "Varikandana mainty sy fotsy",
              "Gidro kibo mena",
              "Gidro handrina mena",
              "Aiay",
              "Tsidy mena",
              "Matavirambo (Crossley)",
              "Fitiliky nify kely",
              "Matavirambo (Sibree)",
              "Avahy (Peyriéras)"
            ]
          },
          {
            "group": "Vorona",
            "note": "Karazany 125, ny ankamaroany tsy hita afa-tsy eto Madagasikara. Tadiavo:",
            "photo": {
              "src": "images/ranomafana-national-park-paradise-flycatcher.jpg",
              "alt": "Vorona rambo lava (Terpsiphone mutata) mipetraka eo amin'ny akaniny vita amin'ny volon-ketsa, valan-javaboahary Ranomafana"
            },
            "species": ["Akohonala", "Vorona mandeha an-tany (ground-roller)", "Vanga manga"]
          },
          {
            "group": "Biby mandady",
            "note": "Mahay miafina tsara izy ireo, ka avelao ny mpitari-dalana hanondro azy:",
            "photo": {
              "src": "images/ranomafana-national-park-chameleon-branch.jpg",
              "alt": "Tana manana tongotra manga sy rambo misy tsipika volom-boasary eo amin'ny sampan-kazo, valan-javaboahary Ranomafana"
            },
            "species": [
              "Androngo rambo ravina (Uroplatus phantasticus)",
              "Androngo rambo ravina (Uroplatus sikorae)",
              "Do",
              "Tana"
            ]
          },
          {
            "group": "Biby mampinono hafa",
            "note": "Jereo koa ny tany fa tsy ny ambony ihany:",
            "photo": {
              "src": "images/ranomafana-national-park-mongoose.jpg",
              "alt": "Vontsira mena miampita lalana vato ao amin'ny valan-javaboahary Ranomafana"
            },
            "species": ["Vontsira mena"]
          },
          {
            "group": "Sahona sy biby madinika",
            "note": "Jereo tsara ny hodi-kazo, ny volom-bato ary ny ravina:",
            "photo": {
              "src": "images/ranomafana-national-park-pale-frog.jpg",
              "alt": "Sahona fotsy tongotra volom-boasary eo amin'ny lalana tany mena, valan-javaboaharin'i Ranomafana"
            },
            "species": [
              "Sahona",
              "Biby maro tongotra",
              "Voangory",
              "Sifotra"
            ]
          }
        ]
      },
      "circuits": {
        "en": [
          {
            "name": "Talatakely (Aureus)",
            "duration": "2–4 hours",
            "level": "Easy to moderate",
            "desc": "The park’s main circuit, on a mix of clear paths and rougher cuts through secondary forest, with some steep climbs and descents. It passes through bamboo forest home to golden and greater bamboo lemur groups and climbs to a lookout where red-bellied and red-fronted lemurs like to hang out. Side paths lead to the Sakaroa waterfall, good for a dip on a hot day. Reachable on foot from the gate."
          },
          {
            "name": "Sahamalaotra",
            "duration": "About 2 hours",
            "level": "Easy",
            "desc": "A short circuit with its own entrance at Sahamalaotra, by the road, priced the same as Talatakely. A car park and toilets sit at the start, with signs listing the birds, lemurs and plants to look for, and the path climbs on stone steps under tree ferns. A good short walk for birders."
          },
          {
            "name": "Vatoharanana",
            "duration": "3–4 hours",
            "level": "Moderate",
            "desc": "Into primary rainforest beyond Talatakely, with a camping area en route. Fewer visitors, more intact forest, and the best chance at Milne-Edwards’ sifaka. Wear proper footwear and carry water."
          },
          {
            "name": "Valohoaka",
            "duration": "5–7 hours",
            "level": "Demanding",
            "desc": "The longest trek on the guide price list. Plan on most of a day: carry lunch and two (2) litres of water, and wear serious footwear."
          },
          {
            "name": "Vohiparara",
            "duration": "Full day, or 2 days to the sacred lake",
            "level": "Moderate",
            "desc": "Higher-altitude forest at the park’s western edge — the birders’ circuit, and the route towards the sacred lake on the two (2)-day version. Cooler and wetter than Talatakely; ask specifically for a birding guide."
          }
        ],
        "fr": [
          {
            "name": "Talatakely (Aureus)",
            "duration": "2 à 4 heures",
            "level": "Facile à modéré",
            "desc": "Le circuit principal du parc, sur des sentiers dégagés et des passages plus rudes à travers la forêt secondaire, avec quelques montées et descentes raides. Il traverse une forêt de bambous où vivent des groupes d’hapalémurs dorés et de grands hapalémurs, et grimpe jusqu’à un belvédère où aiment se tenir les lémurs à ventre roux et à front roux. Des sentiers secondaires mènent à la cascade de Sakaroa, idéale pour une baignade par temps chaud. Accessible à pied depuis l’entrée."
          },
          {
            "name": "Sahamalaotra",
            "duration": "Environ 2 heures",
            "level": "Facile",
            "desc": "Un circuit court avec sa propre entrée à Sahamalaotra, au bord de la route, au même prix que Talatakely. Au départ, un parking, des toilettes et des panneaux qui listent les oiseaux, les lémuriens et les plantes à chercher ; le sentier monte par des marches de pierre sous les fougères arborescentes. Une bonne courte balade pour les ornithologues."
          },
          {
            "name": "Vatoharanana",
            "duration": "3 à 4 heures",
            "level": "Modéré",
            "desc": "Dans la forêt primaire au-delà de Talatakely, avec une aire de camping en chemin. Moins de visiteurs, une forêt plus intacte et les meilleures chances de voir le propithèque de Milne-Edwards. Portez de bonnes chaussures et emportez de l’eau."
          },
          {
            "name": "Valohoaka",
            "duration": "5 à 7 heures",
            "level": "Difficile",
            "desc": "La plus longue randonnée de la grille tarifaire des guides. Prévoyez la majeure partie de la journée : emportez un déjeuner et deux litres d’eau, et portez de vraies chaussures de marche."
          },
          {
            "name": "Vohiparara",
            "duration": "Une journée, ou 2 jours jusqu’au lac sacré",
            "level": "Modéré",
            "desc": "Une forêt d’altitude à la lisière ouest du parc — le circuit des ornithologues, et la route vers le lac sacré dans sa version de deux jours. Plus frais et plus humide que Talatakely ; demandez expressément un guide spécialisé en oiseaux."
          }
        ],
        "de": [
          {
            "name": "Talatakely (Aureus)",
            "duration": "2–4 Stunden",
            "level": "Leicht bis mittel",
            "desc": "Der Hauptrundweg des Parks, teils auf gut ausgebauten Wegen, teils auf raueren Pfaden durch Sekundärwald, mit einigen steilen Auf- und Abstiegen. Er führt durch Bambuswald, in dem Gruppen von Goldenen und Großen Bambuslemuren leben, und steigt zu einem Aussichtspunkt an, an dem sich Rotbauch- und Rotstirnmakis gern aufhalten. Abzweige führen zum Sakaroa-Wasserfall, ideal für ein Bad an heißen Tagen. Vom Eingang zu Fuß erreichbar."
          },
          {
            "name": "Sahamalaotra",
            "duration": "Etwa 2 Stunden",
            "level": "Leicht",
            "desc": "Ein kurzer Rundweg mit eigenem Eingang in Sahamalaotra, an der Straße, zum selben Preis wie Talatakely. Am Start gibt es einen Parkplatz, Toiletten und Schilder mit den Vögeln, Lemuren und Pflanzen, nach denen man Ausschau halten kann; der Pfad steigt über Steinstufen unter Baumfarnen an. Ein guter kurzer Weg für Vogelkundler."
          },
          {
            "name": "Vatoharanana",
            "duration": "3–4 Stunden",
            "level": "Mittel",
            "desc": "In den Primärregenwald hinter Talatakely, mit einem Zeltplatz unterwegs. Weniger Besucher, ursprünglicherer Wald und die besten Chancen auf den Milne-Edwards-Sifaka. Festes Schuhwerk tragen und Wasser mitnehmen."
          },
          {
            "name": "Valohoaka",
            "duration": "5–7 Stunden",
            "level": "Anspruchsvoll",
            "desc": "Die längste Wanderung auf der Preisliste der Guides. Planen Sie fast einen ganzen Tag ein: Mittagessen und zwei Liter Wasser mitnehmen und richtige Wanderschuhe tragen."
          },
          {
            "name": "Vohiparara",
            "duration": "Ganzer Tag, oder 2 Tage bis zum heiligen See",
            "level": "Mittel",
            "desc": "Höher gelegener Wald am Westrand des Parks – der Rundweg für Vogelbeobachter und in der zweitägigen Variante der Weg zum heiligen See. Kühler und feuchter als Talatakely; fragen Sie ausdrücklich nach einem Vogel-Guide."
          }
        ],
        "mg": [
          {
            "name": "Talatakely (Aureus)",
            "duration": "Adiny 2–4",
            "level": "Mora ka hatramin'ny antonony",
            "desc": "Ny lalana lehibe ao amin'ny valan-javaboahary, misy lalana mazava sy lalana sarotra kokoa mamakivaky ala faharoa, misy fiakarana sy fidinana mideza. Mamakivaky ala volo onenan'ny vondrona gidro volamena sy gidro lehibe mpihinam-bolo izy, ary miakatra mankany amin'ny toerana fijerena izay tian'ny gidro kibo mena sy handrina mena. Misy lalana kely mitondra mankany amin'ny riandranon'i Sakaroa, tsara hilomanosana amin'ny andro mafana. Azo andehanana an-tongotra avy eo am-bavahady."
          },
          {
            "name": "Sahamalaotra",
            "duration": "Adiny 2 eo ho eo",
            "level": "Mora",
            "desc": "Lalana fohy manana fidirana manokana ao Sahamalaotra, eo amoron-dalana, mitovy vidy amin'ny Talatakely. Eo am-piandohana dia misy fijanonan'ny fiara, trano fivoahana ary takelaka milaza ireo vorona, varika ary zava-maniry tokony hojerena; miakatra amin'ny tohatra vato ambanin'ny fanjana ny lalana. Lalana fohy tsara ho an'ny mpijery vorona."
          },
          {
            "name": "Vatoharanana",
            "duration": "Adiny 3–4",
            "level": "Antonony",
            "desc": "Miditra ao amin'ny ala mando voalohany any ankoatr'i Talatakely, misy toerana filasiana eny an-dalana. Vitsy kokoa ny mpitsidika, mbola tsy simba kokoa ny ala, ary eto no misy vintana tsara indrindra hahitana ny simpona. Mitafy kiraro mety ary mitondrà rano."
          },
          {
            "name": "Valohoaka",
            "duration": "Adiny 5–7",
            "level": "Sarotra",
            "desc": "Ny dia an-tongotra lavitra indrindra amin'ny lisitry ny saran'ny mpitari-dalana. Andro iray saika manontolo: mitondrà sakafo antoandro sy rano roa litatra, ary mitafy kiraro matanjaka."
          },
          {
            "name": "Vohiparara",
            "duration": "Andro iray manontolo, na andro 2 mankany amin'ny farihy masina",
            "level": "Antonony",
            "desc": "Ala any amin'ny toerana avo kokoa eo amin'ny sisiny andrefan'ny valan-javaboahary — ny lalan'ireo mpijery vorona, ary ny lalana mankany amin'ny farihy masina raha andro roa. Mangatsiatsiaka sy mando kokoa noho i Talatakely; angataho manokana ny mpitari-dalana manampahaizana momba ny vorona."
          }
        ]
      },
      "guideFees": {
        "en": [
          { "walk": "Talatakely (Aureus)", "hours": "2–4", "price": "90,000 Ar" },
          { "walk": "Sahamalaotra", "hours": "2", "price": "90,000 Ar" },
          { "walk": "Vatoharanana", "hours": "3–4", "price": "120,000 Ar" },
          { "walk": "Valohoaka trek", "hours": "5–7", "price": "150,000 Ar" }
        ],
        "fr": [
          { "walk": "Talatakely (Aureus)", "hours": "2–4", "price": "90 000 Ar" },
          { "walk": "Sahamalaotra", "hours": "2", "price": "90 000 Ar" },
          { "walk": "Vatoharanana", "hours": "3–4", "price": "120 000 Ar" },
          { "walk": "Valohoaka (randonnée)", "hours": "5–7", "price": "150 000 Ar" }
        ],
        "de": [
          { "walk": "Talatakely (Aureus)", "hours": "2–4", "price": "90.000 Ar" },
          { "walk": "Sahamalaotra", "hours": "2", "price": "90.000 Ar" },
          { "walk": "Vatoharanana", "hours": "3–4", "price": "120.000 Ar" },
          { "walk": "Valohoaka-Wanderung", "hours": "5–7", "price": "150.000 Ar" }
        ],
        "mg": [
          { "walk": "Talatakely (Aureus)", "hours": "2–4", "price": "90 000 Ar" },
          { "walk": "Sahamalaotra", "hours": "2", "price": "90 000 Ar" },
          { "walk": "Vatoharanana", "hours": "3–4", "price": "120 000 Ar" },
          { "walk": "Valohoaka (dia lavitra)", "hours": "5–7", "price": "150 000 Ar" }
        ]
      },
      "gallery[].alt": {
        "en": [
          "A golden bamboo lemur feeding on bamboo leaves, Ranomafana National Park",
          "A greater bamboo lemur, with its white ear tufts, clinging to a bamboo stem, Ranomafana National Park",
          "A small cascade tumbling over mossy boulders in the rainforest, Ranomafana National Park",
          "A waterfall pouring into a forest pool, Ranomafana National Park",
          "A tiny leaf chameleon (Brookesia) on a mossy twig, Ranomafana National Park",
          "A comet moth resting on a leaf, Ranomafana National Park",
          "The Namorona River winding through its forested gorge",
          "A lemur clinging to a tree trunk among the bamboo, Ranomafana National Park",
          "The forest campsite inside Ranomafana National Park, with a wooden rack and a fire pit",
          "Looking up a giant rainforest tree into the canopy, Ranomafana National Park",
          "A brown lemur clinging to a trunk in the forest, Ranomafana National Park",
          "Walkers on a forest trail in Ranomafana National Park",
          "A greater bamboo lemur chewing a strip of bamboo, Ranomafana National Park",
          "A green chameleon on a branch, Ranomafana National Park",
          "A lemur on a mossy branch high in the canopy, Ranomafana National Park",
          "A lemur in the bamboo, Ranomafana National Park",
          "A lemur walking along a branch high in the trees, Ranomafana National Park",
          "A lemur on a hanging vine, its long bushy tail curled below, Ranomafana National Park",
          "A lemur looking out from a mossy trunk in the canopy, Ranomafana National Park",
          "A ring-tailed mongoose crossing a stone path in Ranomafana National Park",
          "A leaf-tailed gecko disguised as a dead leaf, Ranomafana National Park",
          "A bird perched in the understory, Ranomafana National Park",
          "A young chameleon held up for a closer look, Ranomafana National Park",
          "A black-and-white ruffed lemur looking down from a branch, Ranomafana National Park",
          "A Madagascar paradise flycatcher sitting on its mossy nest, Ranomafana National Park",
          "A chameleon with blue legs and an orange-banded tail on a branch, Ranomafana National Park",
          "A scaly ground-roller, one of the shy birds of the forest floor, in close-up, Ranomafana National Park",
          "Hungry nestlings calling from their nest hole, Ranomafana National Park",
          "A hairy black-and-orange caterpillar under a leaf, Ranomafana National Park",
          "Bamboo forest, home of the park's bamboo lemurs",
          "A stone-paved path through the bamboo forest, Ranomafana National Park",
          "Walkers following a trail under arching bamboo, Ranomafana National Park",
          "Moss-covered tree trunks in the rainforest, Ranomafana National Park",
          "A stream running over mossy rocks under the forest canopy, Ranomafana National Park",
          "A stream tumbling over rocks between ferns and mossy trees, Ranomafana National Park",
          "A stream cascading over lichen-covered boulders in the sun, Ranomafana National Park",
          "A rocky stream stepping down through the forest, Ranomafana National Park",
          "A tall waterfall falling into a pool behind a mossy tree, Ranomafana National Park",
          "The Namorona River rushing through the rainforest",
          "Walkers crossing a wooden footbridge over a forest stream, Ranomafana National Park",
          "Walkers crossing the yellow footbridge over the Namorona into the forest, Ranomafana National Park",
          "A group of visitors at the Parc National Ranomafana sign",
          "The sign at the park's interpretation centre, topped by a wooden lemur: “Veloma — Good bye — Au revoir”",
          "Inside the park's interpretation centre: a display of a Tanala village",
          "The painted sign to the park's interpretation centre: “Visite gratuite” (free to visit) and a welcome in Malagasy, English and French",
          "Three people at the desk in the park's interpretation centre, beside the Tanala village display",
          "The Tanala village display in the park's interpretation centre: small thatched huts, a woven vest, an eel trap and a pot for collecting honey",
          "A large artwork by Jessie Jordan in the park's interpretation centre: lemurs, birds, butterflies and other forest animals around a stream",
          "The board mapping the park's walking circuits",
          "A lemur on a branch high in the forest canopy, Ranomafana National Park",
          "A pale frog with orange feet on a red earth path, Ranomafana National Park",
          "A yellow-and-black weevil on a twisted vine in the forest, Ranomafana National Park",
          "A black millipede with orange spots curled on a mossy tree trunk, Ranomafana National Park",
          "A black millipede coiled on a tree trunk in the forest, Ranomafana National Park",
          "A large land snail on a tree trunk among long, spiky leaves, Ranomafana National Park",
          "A small olive bird with a yellow throat sitting on its mossy nest, half-hidden by leaves, Ranomafana National Park",
          "A leaf-tailed gecko hanging head-down from a leaf, itself looking like a dead leaf, Ranomafana National Park"
        ],
        "fr": [
          "Un hapalémur doré mangeant des feuilles de bambou, parc national de Ranomafana",
          "Un grand hapalémur, reconnaissable à ses touffes blanches aux oreilles, agrippé à une tige de bambou, parc national de Ranomafana",
          "Une petite cascade dévalant des rochers moussus dans la forêt tropicale, parc national de Ranomafana",
          "Une cascade qui se jette dans un bassin en pleine forêt, parc national de Ranomafana",
          "Un minuscule caméléon-feuille (Brookesia) sur une brindille moussue, parc national de Ranomafana",
          "Un papillon comète posé sur une feuille, parc national de Ranomafana",
          "La Namorona qui serpente au fond de sa gorge boisée",
          "Un lémurien agrippé à un tronc parmi les bambous, parc national de Ranomafana",
          "Le camping en forêt du parc national de Ranomafana, avec un séchoir en bois et un foyer",
          "Vers la canopée, le long d’un arbre géant de la forêt, parc national de Ranomafana",
          "Un lémur brun agrippé à un tronc dans la forêt, parc national de Ranomafana",
          "Des marcheurs sur un sentier forestier du parc national de Ranomafana",
          "Un grand hapalémur qui mâche un éclat de bambou, parc national de Ranomafana",
          "Un caméléon vert sur une branche, parc national de Ranomafana",
          "Un lémurien sur une branche moussue, haut dans la canopée, parc national de Ranomafana",
          "Un lémurien dans les bambous, parc national de Ranomafana",
          "Un lémurien qui avance le long d’une branche, haut dans les arbres, parc national de Ranomafana",
          "Un lémurien sur une liane, sa longue queue touffue recourbée en dessous, parc national de Ranomafana",
          "Un lémurien qui observe depuis un tronc moussu dans la canopée, parc national de Ranomafana",
          "Une galidie à queue annelée traversant un chemin de pierre dans le parc national de Ranomafana",
          "Un uroplate déguisé en feuille morte, parc national de Ranomafana",
          "Un oiseau perché dans le sous-bois, parc national de Ranomafana",
          "Un jeune caméléon présenté de près, parc national de Ranomafana",
          "Un vari noir et blanc qui regarde depuis une branche, parc national de Ranomafana",
          "Un tchitrec malgache posé sur son nid de mousse, parc national de Ranomafana",
          "Un caméléon aux pattes bleues et à la queue annelée d’orange sur une branche, parc national de Ranomafana",
          "Un brachyptérolle écaillé, l’un des oiseaux discrets du sol forestier, en gros plan, parc national de Ranomafana",
          "Des oisillons affamés qui réclament au fond de leur cavité, parc national de Ranomafana",
          "Une chenille velue noire et orange sous une feuille, parc national de Ranomafana",
          "La forêt de bambous, domaine des hapalémurs du parc",
          "Un sentier pavé de pierres à travers la forêt de bambous, parc national de Ranomafana",
          "Des marcheurs sur un sentier sous une voûte de bambous, parc national de Ranomafana",
          "Des troncs couverts de mousse dans la forêt tropicale, parc national de Ranomafana",
          "Un ruisseau sur des rochers moussus sous la canopée, parc national de Ranomafana",
          "Un torrent qui dévale les rochers entre fougères et arbres moussus, parc national de Ranomafana",
          "Un torrent qui cascade sur des rochers couverts de lichens, au soleil, parc national de Ranomafana",
          "Un torrent rocailleux qui descend en gradins à travers la forêt, parc national de Ranomafana",
          "Une haute cascade qui tombe dans un bassin, derrière un arbre moussu, parc national de Ranomafana",
          "La Namorona qui dévale à travers la forêt tropicale",
          "Des marcheurs franchissent une passerelle en bois au-dessus d’un ruisseau forestier, parc national de Ranomafana",
          "Des marcheurs traversent la passerelle jaune au-dessus de la Namorona pour entrer dans la forêt, parc national de Ranomafana",
          "Un groupe de visiteurs devant le panneau du Parc National Ranomafana",
          "Le panneau du centre d’interprétation du parc, surmonté d’un lémurien en bois : « Veloma — Good bye — Au revoir »",
          "Dans le centre d’interprétation du parc : la reconstitution d’un village tanala",
          "Le panneau peint menant au centre d’interprétation du parc : « Visite gratuite » et un accueil en malgache, en anglais et en français",
          "Trois personnes au bureau du centre d’interprétation du parc, à côté de la reconstitution du village tanala",
          "La reconstitution du village tanala au centre d’interprétation du parc : petites cases en chaume, gilet tressé, piège à anguilles et pot pour récolter le miel",
          "Une grande œuvre de Jessie Jordan au centre d’interprétation du parc : lémuriens, oiseaux, papillons et autres animaux de la forêt autour d’un ruisseau",
          "Le panneau qui présente la carte des circuits de randonnée du parc",
          "Un lémurien sur une branche, haut dans la canopée, parc national de Ranomafana",
          "Une grenouille pâle aux pattes orange sur un sentier de terre rouge, parc national de Ranomafana",
          "Un charançon jaune et noir sur une liane tordue en forêt, parc national de Ranomafana",
          "Un mille-pattes noir à taches orange enroulé sur un tronc moussu, parc national de Ranomafana",
          "Un mille-pattes noir enroulé sur un tronc d’arbre en forêt, parc national de Ranomafana",
          "Un grand escargot terrestre sur un tronc, parmi de longues feuilles pointues, parc national de Ranomafana",
          "Un petit oiseau olive à la gorge jaune posé sur son nid de mousse, à demi caché par les feuilles, parc national de Ranomafana",
          "Un uroplate suspendu tête en bas à une feuille, lui-même pareil à une feuille morte, parc national de Ranomafana"
        ],
        "de": [
          "Ein Goldener Bambuslemur frisst Bambusblätter, Nationalpark Ranomafana",
          "Ein Großer Bambuslemur mit seinen weißen Ohrbüscheln klammert sich an einen Bambusstamm, Nationalpark Ranomafana",
          "Eine kleine Kaskade stürzt über moosige Felsblöcke im Regenwald, Nationalpark Ranomafana",
          "Ein Wasserfall stürzt in ein Becken mitten im Wald, Nationalpark Ranomafana",
          "Ein winziges Stummelschwanzchamäleon (Brookesia) auf einem moosigen Zweig, Nationalpark Ranomafana",
          "Ein Kometenfalter ruht auf einem Blatt, Nationalpark Ranomafana",
          "Die Namorona windet sich durch ihre bewaldete Schlucht",
          "Ein Lemur klammert sich zwischen Bambus an einen Baumstamm, Nationalpark Ranomafana",
          "Der Zeltplatz im Wald des Nationalparks Ranomafana, mit Holzgestell und Feuerstelle",
          "Blick an einem Urwaldriesen hinauf ins Blätterdach, Nationalpark Ranomafana",
          "Ein Brauner Maki klammert sich im Wald an einen Stamm, Nationalpark Ranomafana",
          "Wanderer auf einem Waldweg im Nationalpark Ranomafana",
          "Ein Großer Bambuslemur kaut an einem Stück Bambus, Nationalpark Ranomafana",
          "Ein grünes Chamäleon auf einem Ast, Nationalpark Ranomafana",
          "Ein Lemur auf einem moosigen Ast hoch im Blätterdach, Nationalpark Ranomafana",
          "Ein Lemur im Bambus, Nationalpark Ranomafana",
          "Ein Lemur läuft hoch in den Bäumen einen Ast entlang, Nationalpark Ranomafana",
          "Ein Lemur an einer Liane, den langen buschigen Schwanz nach unten gebogen, Nationalpark Ranomafana",
          "Ein Lemur schaut von einem moosigen Stamm im Blätterdach herab, Nationalpark Ranomafana",
          "Ein Ringelschwanzmungo überquert einen Steinweg im Nationalpark Ranomafana",
          "Ein Plattschwanzgecko, getarnt als welkes Blatt, Nationalpark Ranomafana",
          "Ein Vogel im Unterholz, Nationalpark Ranomafana",
          "Ein junges Chamäleon, zum genaueren Hinsehen hochgehalten, Nationalpark Ranomafana",
          "Ein Schwarzweißer Vari blickt von einem Ast herab, Nationalpark Ranomafana",
          "Ein Madagaskar-Paradiesschnäpper auf seinem moosigen Nest, Nationalpark Ranomafana",
          "Ein Chamäleon mit blauen Beinen und orange gebändertem Schwanz auf einem Ast, Nationalpark Ranomafana",
          "Eine Schuppenerdracke, einer der scheuen Vögel des Waldbodens, in Nahaufnahme, Nationalpark Ranomafana",
          "Hungrige Nestlinge betteln in ihrer Bruthöhle, Nationalpark Ranomafana",
          "Eine behaarte schwarz-orange Raupe unter einem Blatt, Nationalpark Ranomafana",
          "Bambuswald, Heimat der Bambuslemuren des Parks",
          "Ein mit Steinen gepflasterter Weg durch den Bambuswald, Nationalpark Ranomafana",
          "Wanderer auf einem Pfad unter überhängendem Bambus, Nationalpark Ranomafana",
          "Moosbewachsene Baumstämme im Regenwald, Nationalpark Ranomafana",
          "Ein Bach über moosigen Felsen unter dem Blätterdach, Nationalpark Ranomafana",
          "Ein Bach stürzt zwischen Farnen und moosigen Bäumen über Felsen, Nationalpark Ranomafana",
          "Ein Bach stürzt in der Sonne über flechtenbedeckte Felsblöcke, Nationalpark Ranomafana",
          "Ein felsiger Bach fließt stufenweise durch den Wald hinab, Nationalpark Ranomafana",
          "Ein hoher Wasserfall stürzt hinter einem moosigen Baum in ein Becken, Nationalpark Ranomafana",
          "Die Namorona rauscht durch den Regenwald",
          "Wanderer überqueren eine Holzbrücke über einen Waldbach, Nationalpark Ranomafana",
          "Wanderer überqueren die gelbe Fußgängerbrücke über die Namorona in den Wald, Nationalpark Ranomafana",
          "Eine Besuchergruppe am Schild des Parc National Ranomafana",
          "Das Schild am Informationszentrum des Parks, mit einem Holzlemur obendrauf: „Veloma – Good bye – Au revoir“",
          "Im Informationszentrum des Parks: eine Ausstellung über ein Tanala-Dorf",
          "Das bemalte Schild zum Informationszentrum des Parks: „Visite gratuite“ (Eintritt frei) und ein Willkommen auf Madagassisch, Englisch und Französisch",
          "Drei Personen am Schreibtisch im Informationszentrum des Parks, neben der Ausstellung über ein Tanala-Dorf",
          "Die Ausstellung über ein Tanala-Dorf im Informationszentrum des Parks: kleine strohgedeckte Hütten, eine geflochtene Weste, eine Aalreuse und ein Topf zum Honigsammeln",
          "Ein großes Kunstwerk von Jessie Jordan im Informationszentrum des Parks: Lemuren, Vögel, Schmetterlinge und andere Waldtiere rund um einen Bach",
          "Die Tafel mit der Karte der Rundwege des Parks",
          "Ein Lemur auf einem Ast hoch oben im Kronendach, Ranomafana-Nationalpark",
          "Ein heller Frosch mit orangefarbenen Füßen auf einem Weg aus roter Erde, Ranomafana-Nationalpark",
          "Ein gelb-schwarzer Rüsselkäfer auf einer gewundenen Liane im Wald, Ranomafana-Nationalpark",
          "Ein schwarzer Tausendfüßer mit orangefarbenen Flecken, eingerollt an einem bemoosten Stamm, Ranomafana-Nationalpark",
          "Ein schwarzer Tausendfüßer, eingerollt an einem Baumstamm im Wald, Ranomafana-Nationalpark",
          "Eine große Landschnecke an einem Baumstamm zwischen langen, spitzen Blättern, Ranomafana-Nationalpark",
          "Ein kleiner olivgrüner Vogel mit gelber Kehle sitzt, halb von Blättern verdeckt, auf seinem moosigen Nest, Ranomafana-Nationalpark",
          "Ein Plattschwanzgecko hängt kopfüber an einem Blatt und sieht selbst aus wie ein welkes Blatt, Ranomafana-Nationalpark"
        ],
        "mg": [
          "Gidro volamena mpihinam-bolo mihinana ravim-bolo, valan-javaboahary Ranomafana",
          "Gidro mpihinam-bolo lehibe (greater bamboo lemur, Prolemur simus), manana volo fotsy eo amin'ny sofiny, mihantona amin'ny tahom-bolo, valan-javaboahary Ranomafana",
          "Riandrano kely mikoriana eo ambonin'ny vato misy volon-ketsa ao anaty ala mando, valan-javaboahary Ranomafana",
          "Riandrano milatsaka ao anaty dobo ao an'ala, valan-javaboahary Ranomafana",
          "Tana kely bitika mitovy amin'ny ravina (Brookesia) eo amin'ny rantsan-kazo misy volon-ketsa, valan-javaboahary Ranomafana",
          "Lolo goavana mavo (comet moth, Argema mittrei) mipetraka eo amin'ny ravina, valan-javaboahary Ranomafana",
          "Ny renirano Namorona mikolaka mamakivaky ny hantsana rakotra ala",
          "Gidro mihantona amin'ny vatan-kazo eo anivon'ny volo, valan-javaboahary Ranomafana",
          "Ny toerana filasiana ao anaty ala ao amin'ny valan-javaboahary Ranomafana, misy fanaovana hazo sy fatana",
          "Mijery ny tampon'ny ala manaraka hazo goavana iray, valan-javaboahary Ranomafana",
          "Gidro volontany mihantona amin'ny vatan-kazo ao an'ala, valan-javaboahary Ranomafana",
          "Mpandeha an-tongotra eny amin'ny lalan'ala ao amin'ny valan-javaboahary Ranomafana",
          "Gidro mpihinam-bolo lehibe mitsako tapa-bolo, valan-javaboahary Ranomafana",
          "Tana maitso eo amin'ny sampan-kazo, valan-javaboahary Ranomafana",
          "Gidro eo amin'ny sampana misy volon-ketsa ambony be ao amin'ny tampon'ny ala, valan-javaboahary Ranomafana",
          "Gidro iray ao anaty volo, valan-javaboahary Ranomafana",
          "Gidro mandeha eny amin'ny sampan-kazo ambony be, valan-javaboahary Ranomafana",
          "Gidro eo amin'ny vahy mihantona, miolika eny ambany ny rambony lava sy matevim-bolo, valan-javaboahary Ranomafana",
          "Gidro mijery avy eo amin'ny vatan-kazo misy volon-ketsa ao amin'ny tampon'ny ala, valan-javaboahary Ranomafana",
          "Vontsira mena miampita lalana vato ao amin'ny valan-javaboahary Ranomafana",
          "Androngo rambo ravina mitovy amin'ny ravina maina, valan-javaboahary Ranomafana",
          "Vorona iray mipetraka ao ambanin'ny ala, valan-javaboahary Ranomafana",
          "Zanaka tana atsangana mba hojerena akaiky, valan-javaboahary Ranomafana",
          "Varikandana (gidro mainty sy fotsy) mijery avy eo amin'ny sampan-kazo, valan-javaboahary Ranomafana",
          "Vorona rambo lava (Terpsiphone mutata) mipetraka eo amin'ny akaniny vita amin'ny volon-ketsa, valan-javaboahary Ranomafana",
          "Tana manana tongotra manga sy rambo misy tsipika volom-boasary eo amin'ny sampan-kazo, valan-javaboahary Ranomafana",
          "Vorona saro-kenatra miaina eny amin'ny tany ao an'ala (scaly ground-roller, Geobiastes squamiger), jerena akaiky, valan-javaboahary Ranomafana",
          "Zana-borona noana mitabataba ao anaty lavaka akaniny, valan-javaboahary Ranomafana",
          "Fanday volony mainty sy volom-boasary eo ambanin'ny ravina, valan-javaboahary Ranomafana",
          "Ala volo, fonenan'ireo gidro mpihinam-bolo ao amin'ny valan-javaboahary",
          "Lalana rarafana vato mamakivaky ny ala volo, valan-javaboahary Ranomafana",
          "Mpandeha an-tongotra manaraka lalana eo ambanin'ny volo miondrika, valan-javaboahary Ranomafana",
          "Vatan-kazo rakotra volon-ketsa ao amin'ny ala mando, valan-javaboahary Ranomafana",
          "Rano mikoriana eo ambonin'ny vato misy volon-ketsa ambanin'ny tampon'ny ala, valan-javaboahary Ranomafana",
          "Rano mikoriana mafy eo ambonin'ny vato, eo anelanelan'ny fanjana sy hazo misy volon-ketsa, valan-javaboahary Ranomafana",
          "Rano mikoriana mafy eo ambonin'ny vato lehibe rakotra lichen, amin'ny masoandro, valan-javaboahary Ranomafana",
          "Renirano feno vato midina tsikelikely mamakivaky ny ala, valan-javaboahary Ranomafana",
          "Riandrano avo milatsaka ao anaty dobo, ao ambadiky ny hazo misy volon-ketsa, valan-javaboahary Ranomafana",
          "Ny renirano Namorona mikoriana mafy mamakivaky ny ala mando",
          "Mpandeha an-tongotra mita tetezana hazo ambonin'ny renirano kely ao an'ala, valan-javaboahary Ranomafana",
          "Mpandeha an-tongotra mita ny tetezana mavo ambonin'ny Namorona mankany an'ala, valan-javaboahary Ranomafana",
          "Vondrona mpitsidika eo anoloan'ny takelaka Parc National Ranomafana",
          "Ny takelaka eo amin'ny foibe fanazavana ao amin'ny valan-javaboahary, misy gidro vita amin'ny hazo eo amboniny: « Veloma — Good bye — Au revoir »",
          "Ao anatin'ny foibe fanazavana ao amin'ny valan-javaboahary: fampisehoana tanàna Tanala",
          "Ny takelaka voaloko mankany amin'ny foibe fanazavana ao amin'ny valan-javaboahary: « Visite gratuite » (maimaim-poana ny fitsidihana) sy fandraisana amin'ny teny malagasy, anglisy ary frantsay",
          "Olona telo eo amin'ny latabatra ao amin'ny foibe fanazavana ao amin'ny valan-javaboahary, eo akaikin'ny fampisehoana tanàna Tanala",
          "Ny fampisehoana tanàna Tanala ao amin'ny foibe fanazavana ao amin'ny valan-javaboahary: trano bozaka kely, akanjo tenona, fandrika amalona ary vilany fanangonana tantely",
          "Sanganasa lehibe nataon'i Jessie Jordan ao amin'ny foibe fanazavana ao amin'ny valan-javaboahary: gidro, vorona, lolo ary biby hafa any an'ala manodidina renirano kely",
          "Ny takelaka misy ny sarintanin'ny lalana fitsangatsanganana ao amin'ny valan-javaboahary",
          "Varika eo amin'ny sampana avo ao amin'ny tampon'ala, valan-javaboaharin'i Ranomafana",
          "Sahona fotsy tongotra volom-boasary eo amin'ny lalana tany mena, valan-javaboaharin'i Ranomafana",
          "Voangory mavo sy mainty eo amin'ny vahy miolakolaka any anaty ala, valan-javaboaharin'i Ranomafana",
          "Biby maro tongotra mainty misy pentina volom-boasary miodina eo amin'ny vatan-kazo misy volom-bato, valan-javaboaharin'i Ranomafana",
          "Biby maro tongotra mainty miodina eo amin'ny vatan-kazo any anaty ala, valan-javaboaharin'i Ranomafana",
          "Sifotra lehibe eo amin'ny vatan-kazo, eo anelanelan'ny ravina lava sy maranitra, valan-javaboaharin'i Ranomafana",
          "Vorona kely maitso sy mavo tenda mipetraka eo amin'ny akaniny feno volon-kazo, takonan'ny ravina ny ampahany, valan-javaboaharin'i Ranomafana",
          "Androngo rambo ravina mihantona mitsilany amin'ny ravina iray, mitovy amin'ny ravina maina, valan-javaboaharin'i Ranomafana"
        ]
      }
    },
    "voi-mitsinjo": {
      "name": {
        "en": "VOI Mitsinjo Reserve",
        "fr": "Réserve VOI Mitsinjo",
        "de": "Reservat VOI Mitsinjo",
        "mg": "Tahiry VOI Mitsinjo"
      },
      "desc": {
        "en": "Community-managed forest reserve of around 150 hectares at Ambatolahy, run by VOI Ambatolahy — the local community association that holds the forest management transfer. Guided day and night walks with community guides, with fees going directly to the village rather than to the national park. The reserve's twin waterfall is a 30-minute walk from Ambatolahy village, or a four (4)-hour hike through the forest.",
        "fr": "Réserve forestière d’environ 150 hectares gérée par la communauté à Ambatolahy, administrée par le VOI Ambatolahy — l’association communautaire locale titulaire du transfert de gestion de la forêt. Balades de jour et de nuit avec des guides communautaires ; les droits vont directement au village et non au parc national. Sa double cascade est à 30 minutes à pied du village d’Ambatolahy, ou à quatre (4) heures de randonnée à travers la forêt.",
        "de": "Von der Gemeinde verwaltetes Waldreservat von rund 150 Hektar in Ambatolahy, geführt von VOI Ambatolahy – dem örtlichen Gemeindeverein, dem die Verwaltung des Waldes übertragen wurde. Geführte Tag- und Nachtwanderungen mit Gemeinde-Guides; die Gebühren gehen direkt an das Dorf statt an den Nationalpark. Der doppelte Wasserfall des Reservats liegt 30 Gehminuten vom Dorf Ambatolahy entfernt, oder vier (4) Stunden Wanderung durch den Wald.",
        "mg": "Ala tahiry manodidina ny 150 hektara tantanan'ny fiaraha-monina ao Ambatolahy, tantanan'ny VOI Ambatolahy — ny fikambanan'ny fiaraha-monina eo an-toerana nomena ny fitantanana ny ala. Fitsangatsanganana atoandro sy alina miaraka amin'ny mpitari-dalana avy amin'ny fiaraha-monina; mankany amin'ny tanàna mivantana ny sarany fa tsy any amin'ny valan-javaboahary. Azo tratrarina amin'ny dia an-tongotra 30 minitra avy ao an-tanànan'Ambatolahy ny riandrano kambana ao amin'ny tahiry, na amin'ny dia an-tongotra adiny efatra (4) mamakivaky ny ala."
      },
      "price": {
        "en": "Contact VOI Ambatolahy for entry and guide rates",
        "fr": "Contacter le VOI Ambatolahy pour les tarifs d’entrée et de guide",
        "de": "Eintritt und Guidepreise bei VOI Ambatolahy erfragen",
        "mg": "Mifandraisa amin'ny VOI Ambatolahy momba ny saram-pidirana sy ny mpitari-dalana"
      },
      "duration": { "en": "2–4 hours", "fr": "2 à 4 heures", "de": "2–4 Stunden", "mg": "Adiny 2–4" },
      "tips": {
        "en": [
          "Arrange through VOI Ambatolahy — ask at Ambatolahy village or through your hotel",
          "No national park ticket needed; this is a separate community reserve",
          "Good option for a night walk, and for a day when the park circuits are full"
        ],
        "fr": [
          "À organiser avec le VOI Ambatolahy — renseignez-vous au village d’Ambatolahy ou auprès de votre hôtel",
          "Pas besoin de billet du parc national : c’est une réserve communautaire distincte",
          "Une bonne option pour une balade de nuit, ou un jour où les circuits du parc sont complets"
        ],
        "de": [
          "Über VOI Ambatolahy organisieren – im Dorf Ambatolahy oder über das Hotel fragen",
          "Kein Nationalparkticket nötig; dies ist ein eigenes Gemeindereservat",
          "Gut für eine Nachtwanderung oder an Tagen, an denen die Parkrundwege ausgebucht sind"
        ],
        "mg": [
          "Alaharo amin'ny alalan'ny VOI Ambatolahy — manontania ao an-tanànan'Ambatolahy na amin'ny hotelinao",
          "Tsy ilaina ny tapakilan'ny valan-javaboahary; tahiry tsy miankina tantanan'ny fiaraha-monina ity",
          "Safidy tsara ho an'ny fitsangatsanganana amin'ny alina, na amin'ny andro feno ny lalana ao amin'ny valan-javaboahary"
        ]
      },
      "contact.note": {
        "en": "Managed by VOI Ambatolahy.",
        "fr": "Gérée par le VOI Ambatolahy.",
        "de": "Verwaltet von VOI Ambatolahy.",
        "mg": "Tantanan'ny VOI Ambatolahy."
      },
      "gallery[].alt": {
        "en": [
          "A man standing at the pool below the reserve's twin waterfall, VOI Mitsinjo Reserve",
          "The twin waterfall pouring into its pool, VOI Mitsinjo Reserve",
          "The covered viewing shelter, with its yellow railings, above the waterfall, VOI Mitsinjo Reserve",
          "A group in the viewing shelter, with the waterfall behind them, VOI Mitsinjo Reserve",
          "The twin waterfall seen from above, falling over dark rock into a pool, VOI Mitsinjo Reserve",
          "Walking through forest and banana plants on the way to the waterfall, VOI Mitsinjo Reserve",
          "Three men clearing the path down to the waterfall, VOI Mitsinjo Reserve",
          "Wildlife at VOI Mitsinjo Reserve"
        ],
        "fr": [
          "Un homme au bord du bassin, sous la double cascade de la réserve, réserve VOI Mitsinjo",
          "La double cascade qui se jette dans son bassin, réserve VOI Mitsinjo",
          "L’abri couvert aux balustrades jaunes, au-dessus de la cascade, réserve VOI Mitsinjo",
          "Un groupe dans l’abri d’observation, avec la cascade derrière lui, réserve VOI Mitsinjo",
          "La double cascade vue d’en haut, qui dévale la roche sombre jusqu’à un bassin, réserve VOI Mitsinjo",
          "En marche à travers la forêt et les bananiers vers la cascade, réserve VOI Mitsinjo",
          "Trois hommes dégagent le sentier qui descend vers la cascade, réserve VOI Mitsinjo",
          "La faune de la réserve VOI Mitsinjo"
        ],
        "de": [
          "Ein Mann steht am Becken unter dem doppelten Wasserfall des Reservats, Reservat VOI Mitsinjo",
          "Der doppelte Wasserfall stürzt in sein Becken, Reservat VOI Mitsinjo",
          "Der überdachte Aussichtsunterstand mit gelbem Geländer oberhalb des Wasserfalls, Reservat VOI Mitsinjo",
          "Eine Gruppe im Aussichtsunterstand, hinter ihr der Wasserfall, Reservat VOI Mitsinjo",
          "Der doppelte Wasserfall von oben, über dunklen Fels in ein Becken stürzend, Reservat VOI Mitsinjo",
          "Unterwegs zum Wasserfall durch Wald und Bananenstauden, Reservat VOI Mitsinjo",
          "Drei Männer räumen den Pfad zum Wasserfall frei, Reservat VOI Mitsinjo",
          "Tiere im Reservat VOI Mitsinjo"
        ],
        "mg": [
          "Lehilahy mijoro eo amoron'ny dobo eo ambanin'ny riandrano kambana ao amin'ny tahiry, Tahiry VOI Mitsinjo",
          "Ny riandrano kambana milatsaka ao anaty doboany, Tahiry VOI Mitsinjo",
          "Ny fialofana misy tafo sy fefy mavo, eo ambonin'ny riandrano, fijerena ny toerana, Tahiry VOI Mitsinjo",
          "Vondron'olona ao amin'ny fialofana fijerena, ary ny riandrano ao ambadik'izy ireo, Tahiry VOI Mitsinjo",
          "Ny riandrano kambana jerena avy any ambony, milatsaka eo ambonin'ny vato mainty mankany anaty dobo, Tahiry VOI Mitsinjo",
          "Mandeha mamakivaky ala sy akondro mankany amin'ny riandrano, Tahiry VOI Mitsinjo",
          "Lehilahy telo manadio ny lalana midina mankany amin'ny riandrano, Tahiry VOI Mitsinjo",
          "Biby ao amin'ny tahiry VOI Mitsinjo"
        ]
      }
    },
    "birdwatching": {
      "name": {
        "en": "Birdwatching",
        "fr": "Observation des oiseaux",
        "de": "Vogelbeobachtung",
        "mg": "Fijerena vorona"
      },
      "desc": {
        "en": "Ranomafana National Park is home to 125 kinds of bird, many of them found only in Madagascar: forest ibis, ground-rollers, blue vangas and Madagascar paradise flycatchers among them. Hire a specialist bird guide at the park office. They know the calls and the nesting spots, and Vohiparara, the high forest at the park’s western edge, is the birders’ circuit.",
        "fr": "Le parc national de Ranomafana abrite 125 espèces d’oiseaux, dont beaucoup ne vivent qu’à Madagascar : ibis huppés, rolliers terrestres, artamies azurées et tchitrecs malgaches, entre autres. Engagez un guide spécialiste des oiseaux au bureau du parc. Il connaît les chants et les sites de nidification, et Vohiparara, la forêt d’altitude à l’ouest du parc, est le circuit des ornithologues.",
        "de": "Im Ranomafana-Nationalpark leben 125 Vogelarten, viele davon nur auf Madagaskar: Schopfibisse, Erdracken, Blauvangas und Madagaskar-Paradiesschnäpper zum Beispiel. Nehmen Sie im Parkbüro einen auf Vögel spezialisierten Guide. Er kennt die Rufe und die Nistplätze, und Vohiparara, der Höhenwald am Westrand des Parks, ist der Rundweg für Vogelkundler.",
        "mg": "Karazam-borona 125 no monina ao amin'ny valan-javaboaharin'i Ranomafana, ary maro amin'ireo no tsy hita afa-tsy eto Madagasikara: akohon'ala, fandikalalana, vorona manga ary tsingetry, ankoatra ny hafa. Manakarama mpitari-dalana manam-pahaizana manokana momba ny vorona ao amin'ny biraon'ny valan-javaboahary. Fantany ny feon'izy ireo sy ny toerana anaovany akany, ary i Vohiparara, ala avo eo amin'ny sisiny andrefan'ny valan-javaboahary, no lalana ho an'ny mpijery vorona."
      },
      "price": {
        "en": "Park entry (55,000 Ar) plus a specialist bird guide, 220,000 Ar per group",
        "fr": "Entrée du parc (55 000 Ar) plus un guide spécialiste des oiseaux, 220 000 Ar par groupe",
        "de": "Parkeintritt (55.000 Ar) plus ein Vogel-Guide, 220.000 Ar pro Gruppe",
        "mg": "Fidirana amin'ny valan-javaboahary (55 000 Ar) miampy mpitari-dalana manam-pahaizana momba ny vorona, 220 000 Ar isaky ny vondrona"
      },
      "duration": {
        "en": "Half a day to two (2) days",
        "fr": "D’une demi-journée à deux (2) jours",
        "de": "Einen halben bis zwei (2) Tage",
        "mg": "Antsasak'andro ka hatramin'ny roa (2) andro"
      },
      "tips": {
        "en": [
          "Ask at the park office for a specialist bird guide (ornithology) by name",
          "The park opens at 07:00, and birds are most active in the morning",
          "Bring binoculars: the guides may not have spare pairs",
          "Vohiparara is cooler and wetter than Talatakely: bring a warm layer and a rain shell",
          "The Birders’ Two Days plan builds a visit around it"
        ],
        "fr": [
          "Demandez au bureau du parc un guide spécialiste des oiseaux (ornithologie)",
          "Le parc ouvre à 07:00, et les oiseaux sont plus actifs le matin",
          "Apportez des jumelles : les guides n’en ont pas toujours à prêter",
          "Vohiparara est plus frais et plus humide que Talatakely : prévoyez une couche chaude et un imperméable",
          "Le programme « Deux jours pour ornithologues » s’organise autour de cette activité"
        ],
        "de": [
          "Fragen Sie im Parkbüro gezielt nach einem Vogel-Guide (Ornithologie)",
          "Der Park öffnet um 07:00, und Vögel sind morgens am aktivsten",
          "Ein Fernglas mitbringen: Die Guides haben nicht immer eines übrig",
          "In Vohiparara ist es kühler und feuchter als in Talatakely: eine warme Schicht und eine Regenjacke einpacken",
          "Der Plan „Zwei Tage für Vogelkundler“ baut einen Besuch darauf auf"
        ],
        "mg": [
          "Angataho ao amin'ny biraon'ny valan-javaboahary ny mpitari-dalana manam-pahaizana momba ny vorona (ornithologie)",
          "Misokatra amin'ny 07:00 ny valan-javaboahary, ary mavitrika indrindra ny vorona amin'ny maraina",
          "Mitondrà solomaso fijerena lavitra: tsy voatery manana fanampiny ny mpitari-dalana",
          "Mangatsiatsiaka sy mando kokoa i Vohiparara noho i Talatakely: mitondrà akanjo mafana sy akanjo orana",
          "Ny fandaharana « Roa andro ho an'ny mpijery vorona » no mifototra amin'izany"
        ]
      },
      "gallery[].alt": {
        "en": [
          "A Madagascar paradise flycatcher sitting on its mossy nest, Ranomafana National Park",
          "A scaly ground-roller, one of the shy birds of the forest floor, in close-up, Ranomafana National Park",
          "A bird perched in the understory, Ranomafana National Park",
          "A Madagascar pygmy kingfisher perched on a twig after dark",
          "A small olive bird with a yellow throat sitting on its mossy nest, half-hidden by leaves, Ranomafana National Park"
        ],
        "fr": [
          "Un tchitrec malgache posé sur son nid de mousse, parc national de Ranomafana",
          "Un brachyptérolle écailleux, l’un des oiseaux discrets du sous-bois, en gros plan, parc national de Ranomafana",
          "Un oiseau perché dans le sous-bois, parc national de Ranomafana",
          "Un martin-chasseur malgache perché sur une brindille, à la nuit tombée",
          "Un petit oiseau olive à la gorge jaune posé sur son nid de mousse, à demi caché par les feuilles, parc national de Ranomafana"
        ],
        "de": [
          "Ein Madagaskar-Paradiesschnäpper sitzt auf seinem moosigen Nest, Ranomafana-Nationalpark",
          "Eine Schuppenerdracke, einer der scheuen Vögel des Waldbodens, in Nahaufnahme, Ranomafana-Nationalpark",
          "Ein Vogel im Unterholz, Ranomafana-Nationalpark",
          "Ein Madagaskar-Zwergfischer sitzt nach Einbruch der Dunkelheit auf einem Zweig",
          "Ein kleiner olivgrüner Vogel mit gelber Kehle sitzt, halb von Blättern verdeckt, auf seinem moosigen Nest, Ranomafana-Nationalpark"
        ],
        "mg": [
          "Tsingetry mipetraka eo amin'ny akaniny feno volon-kazo, valan-javaboaharin'i Ranomafana",
          "Fandikalalana, iray amin'ireo vorona saro-kenatra amin'ny tany ala, akaiky be, valan-javaboaharin'i Ranomafana",
          "Vorona mipetraka eo ambanin'ny ala, valan-javaboaharin'i Ranomafana",
          "Vintsy kely mipetraka eo amin'ny rantsankazo kely rehefa maizina",
          "Vorona kely maitso sy mavo tenda mipetraka eo amin'ny akaniny feno volon-kazo, takonan'ny ravina ny ampahany, valan-javaboaharin'i Ranomafana"
        ]
      }
    },
    "namorona-farm": {
      "desc": {
        "en": "A working farm 1 km east of Ranomafana, open to visitors. Guided tours of the farm take in the vegetable gardens, cash crops and agroforestry, the beehives, the chicken run and the fish pond, with rabbits and cattle too. There are workshops (fruit picking, a cooking class, turning the harvest into food that keeps), a farm-to-table restaurant, wooden bungalows and camping, fresh organic produce for sale, and cultural activities. Families, couples, retirees, school groups and other groups are welcome.",
        "fr": "Une ferme en activité à 1 km à l’est de Ranomafana, ouverte aux visiteurs. Les visites guidées passent par les cultures maraîchères, les cultures de rente et l’agroforesterie, les ruches, le poulailler et l’étang à poissons, sans oublier les lapins et les vaches. On y trouve aussi des ateliers (cueillette de fruits, cours de cuisine, transformation des produits), un restaurant de la ferme à l’assiette, des bungalows en bois et un camping, la vente directe de produits frais et biologiques, et des activités culturelles. Familles, couples, retraités, classes vertes et groupes sont les bienvenus.",
        "de": "Ein bewirtschafteter Bauernhof 1 km östlich von Ranomafana, offen für Besucher. Geführte Hofrundgänge zeigen Gemüsegärten, Marktfrüchte und Agroforst, die Bienenstöcke, den Hühnerhof und den Fischteich, dazu Kaninchen und Rinder. Es gibt Workshops (Obstpflücken, Kochkurs, Verarbeitung der Ernte), ein Restaurant mit Zutaten vom Hof, Holzbungalows und Camping, Direktverkauf frischer Bio-Produkte und kulturelle Aktivitäten. Willkommen sind Familien, Paare, Senioren, Schulklassen und Gruppen.",
        "mg": "Toeram-pambolena miasa, 1 km atsinanan'i Ranomafana, misokatra ho an'ny mpitsidika. Ny fitsidihana miaraka amin'ny mpitarika dia mandalo ny zaridainan-legioma, ny voly hamidy sy ny fambolena miaraka amin'ny hazo, ny tohon-tantely, ny akoho ary ny dobo trondro, miampy bitro sy omby. Misy atrikasa (fakana voankazo, fampianarana fandrahoan-tsakafo, fanodinana ny vokatra), trano fisakafoanana mampiasa ny vokatry ny toeram-pambolena, bungalow hazo sy toerana filasiana, fivarotana mivantana vokatra vaovao sy voajanahary, ary hetsika ara-kolontsaina. Raisina tsara ny fianakaviana, ny mpivady, ny zokiolona, ny mpianatra ary ny vondrona."
      },
      "price": {
        "en": "Ask the farm for tour, workshop, meal and bungalow prices",
        "fr": "Demandez à la ferme les prix des visites, ateliers, repas et bungalows",
        "de": "Preise für Rundgänge, Workshops, Mahlzeiten und Bungalows beim Hof erfragen",
        "mg": "Anontanio ny toeram-pambolena ny saran'ny fitsidihana, ny atrikasa, ny sakafo ary ny bungalow"
      },
      "tips": {
        "en": [
          "1 km east of Ranomafana village",
          "Call or WhatsApp ahead to book a tour, a workshop or a meal",
          "The farm's rules: stay on the marked paths, don't wander off alone, and ask before picking or eating anything",
          "Wash your hands before you leave the farm"
        ],
        "fr": [
          "À 1 km à l’est du village de Ranomafana",
          "Appelez ou écrivez sur WhatsApp avant de venir pour réserver une visite, un atelier ou un repas",
          "Les règles de la ferme : restez sur les chemins balisés, ne vous promenez pas seul et demandez avant de cueillir ou de goûter quoi que ce soit",
          "Lavez-vous les mains avant de quitter la ferme"
        ],
        "de": [
          "1 km östlich des Dorfes Ranomafana",
          "Vorher anrufen oder per WhatsApp schreiben, um einen Rundgang, einen Workshop oder eine Mahlzeit zu buchen",
          "Die Regeln des Hofs: auf den markierten Wegen bleiben, nicht allein herumlaufen und fragen, bevor Sie etwas pflücken oder essen",
          "Vor dem Verlassen des Hofs gründlich die Hände waschen"
        ],
        "mg": [
          "1 km atsinanan'ny tanànan'i Ranomafana",
          "Antsoy na alefaso hafatra WhatsApp mialoha mba hamandrihana fitsidihana, atrikasa na sakafo",
          "Ny fitsipiky ny toeram-pambolena: aza miala amin'ny lalana voamarika, aza mivezivezy irery, ary manontania alohan'ny hanotazana na hihinanana zavatra",
          "Sasao tsara ny tananao alohan'ny hialana amin'ny toeram-pambolena"
        ]
      },
      "contact.note": {
        "en": "Facebook: Namorona FARM. The first number takes WhatsApp.",
        "fr": "Facebook : Namorona FARM. Le premier numéro est sur WhatsApp.",
        "de": "Facebook: Namorona FARM. Die erste Nummer ist per WhatsApp erreichbar.",
        "mg": "Facebook: Namorona FARM. Ny laharana voalohany dia misy WhatsApp."
      },
      "gallery[].alt": {
        "en": [
          "The Namorona Farm team at the farm gate, under its sign",
          "A farm guide beside the visitor rules at the gate to the fields, under a lychee tree, Namorona Farm",
          "Stone steps down to the vegetable garden, with a labelled bed of parsley, Namorona Farm",
          "The open-sided wooden shelter with tables, beside the path into the fields, Namorona Farm",
          "A table laid for visitors with juice, leaf-wrapped parcels, fried snacks and a flask, Namorona Farm",
          "Terraced fields below a forested hill with a bare rock face, Namorona Farm",
          "A path between a wooden rail and rows of young vegetables, with banana plants alongside, Namorona Farm",
          "Banana plants and young trees growing together, Namorona Farm",
          "Rows of banana plants on the hillside, Namorona Farm",
          "The “Pisciculture” (fish farming) sign on a bamboo fence in front of the fish pond, Namorona Farm",
          "Seedlings growing in black bags at the farm's nursery, Namorona Farm",
          "Papaya trees and a freshly dug plot marked “Culture fourragère” (fodder crops), Namorona Farm",
          "A member of the farm team at the compost shelter, “Zone de compostage”, Namorona Farm",
          "A hand turning dark compost full of worms and sprouting seeds, Namorona Farm",
          "A table-football game under a wooden shelter, and a garden table with a parasol, Namorona Farm",
          "Chickens and chicks in their fenced run, Namorona Farm",
          "The “Elevage lapins” (rabbit farming) sign by the path to the raised wooden livestock shed, Namorona Farm",
          "Two cattle in their wooden stall, seen through the fence, Namorona Farm",
          "The visitors' washroom block, with toilets, showers and a basin, Namorona Farm",
          "The farm's noticeboards: its flier, the list of activities and a site plan, Namorona Farm"
        ],
        "fr": [
          "L’équipe de Namorona Farm devant le portail, sous son enseigne",
          "Un guide de la ferme près du panneau des consignes aux visiteurs, à l’entrée des champs, sous un litchi, Namorona Farm",
          "Des marches de pierre descendant vers le jardin maraîcher, avec une planche de persil étiquetée, Namorona Farm",
          "L’abri en bois ouvert avec ses tables, au bord du chemin vers les champs, Namorona Farm",
          "Une table dressée pour les visiteurs : jus, petits paquets enveloppés de feuilles, beignets et thermos, Namorona Farm",
          "Des champs en terrasses au pied d’une colline boisée à la paroi rocheuse, Namorona Farm",
          "Un chemin entre une rambarde en bois et des rangs de jeunes légumes, le long des bananiers, Namorona Farm",
          "Bananiers et jeunes arbres cultivés ensemble, Namorona Farm",
          "Des rangs de bananiers à flanc de colline, Namorona Farm",
          "Le panneau « Pisciculture » sur une clôture de bambou devant l’étang à poissons, Namorona Farm",
          "De jeunes plants en sachets noirs à la pépinière de la ferme, Namorona Farm",
          "Des papayers et une parcelle fraîchement bêchée marquée « Culture fourragère », Namorona Farm",
          "Un membre de l’équipe de la ferme devant l’abri à compost, « Zone de compostage », Namorona Farm",
          "Une main qui retourne un compost sombre plein de vers et de graines qui germent, Namorona Farm",
          "Un baby-foot sous un abri en bois, et une table de jardin avec un parasol, Namorona Farm",
          "Poules et poussins dans leur enclos grillagé, Namorona Farm",
          "Le panneau « Elevage lapins » au bord du chemin menant à l’étable en bois surélevée, Namorona Farm",
          "Deux vaches dans leur stalle en bois, vues à travers le grillage, Namorona Farm",
          "Le bloc sanitaire des visiteurs, avec toilettes, douches et lavabo, Namorona Farm",
          "Les tableaux d’affichage de la ferme : son dépliant, la liste des activités et un plan du site, Namorona Farm"
        ],
        "de": [
          "Das Team von Namorona Farm am Hoftor unter seinem Schild",
          "Ein Hofführer neben den Besucherregeln am Tor zu den Feldern, unter einem Litschibaum, Namorona Farm",
          "Steinstufen hinunter zum Gemüsegarten mit einem beschilderten Petersilienbeet, Namorona Farm",
          "Der offene Holzunterstand mit Tischen am Weg zu den Feldern, Namorona Farm",
          "Ein für Besucher gedeckter Tisch mit Saft, in Blätter gewickelten Päckchen, frittierten Snacks und einer Thermoskanne, Namorona Farm",
          "Terrassierte Felder unter einem bewaldeten Hügel mit kahler Felswand, Namorona Farm",
          "Ein Weg zwischen einem Holzgeländer und Reihen junger Gemüsepflanzen, gesäumt von Bananenstauden, Namorona Farm",
          "Bananenstauden und junge Bäume wachsen zusammen, Namorona Farm",
          "Reihen von Bananenstauden am Hang, Namorona Farm",
          "Das Schild „Pisciculture“ (Fischzucht) an einem Bambuszaun vor dem Fischteich, Namorona Farm",
          "Setzlinge in schwarzen Pflanzbeuteln in der Baumschule des Hofs, Namorona Farm",
          "Papayabäume und ein frisch umgegrabenes Feld mit dem Schild „Culture fourragère“ (Futterpflanzen), Namorona Farm",
          "Ein Mitglied des Hofteams am Kompostunterstand, „Zone de compostage“, Namorona Farm",
          "Eine Hand wendet dunklen Kompost voller Würmer und keimender Samen, Namorona Farm",
          "Ein Tischkicker unter einem Holzunterstand und ein Gartentisch mit Sonnenschirm, Namorona Farm",
          "Hühner und Küken in ihrem eingezäunten Auslauf, Namorona Farm",
          "Das Schild „Elevage lapins“ (Kaninchenzucht) am Weg zum erhöhten Holzstall, Namorona Farm",
          "Zwei Rinder in ihrem Holzstall, durch den Zaun gesehen, Namorona Farm",
          "Das Sanitärgebäude für Besucher mit Toiletten, Duschen und Waschbecken, Namorona Farm",
          "Die Anschlagtafeln des Hofs: sein Flyer, die Liste der Aktivitäten und ein Lageplan, Namorona Farm"
        ],
        "mg": [
          "Ny ekipan'i Namorona Farm eo am-bavahady, eo ambanin'ny takelaka",
          "Mpitarika eo akaikin'ny takelaka misy ny fitsipika ho an'ny mpitsidika, eo am-bavahadin'ny tanimboly, ambanin'ny hazo letisia, Namorona Farm",
          "Tohatra vato midina mankany amin'ny zaridainan-legioma, misy takelaka eo amin'ny tanim-persily, Namorona Farm",
          "Fialofana hazo malalaka misy latabatra, eo amoron'ny lalana mankany amin'ny tanimboly, Namorona Farm",
          "Latabatra voaomana ho an'ny mpitsidika: ranom-boankazo, sakafo nofonosina ravina, mofo nendasina ary thermos, Namorona Farm",
          "Tanimboly an-tohatra eo ambanin'ny havoana misy ala sy vatolampy, Namorona Farm",
          "Lalana eo anelanelan'ny fefy hazo sy andalana legioma mbola kely, amoron'ny akondro, Namorona Farm",
          "Akondro sy hazo tanora mitombo miaraka, Namorona Farm",
          "Andalana akondro eo amin'ny tehezan-tendrombohitra, Namorona Farm",
          "Ny takelaka « Pisciculture » (fiompiana trondro) eo amin'ny fefy volotsangana manoloana ny dobo trondro, Namorona Farm",
          "Zanakazo ao anaty kitapo mainty ao amin'ny toeram-pambolena zanakazo, Namorona Farm",
          "Hazo papay sy tany vao nasiana angady misy takelaka « Culture fourragère » (voly sakafon'ny biby), Namorona Farm",
          "Mpiasan'ny toeram-pambolena eo amin'ny fialofana fanaovana zezika, « Zone de compostage », Namorona Farm",
          "Tanana mamadika zezika mainty feno kankana sy voa mitsimoka, Namorona Farm",
          "Baby-foot eo ambanin'ny fialofana hazo, sy latabatra misy elo, Namorona Farm",
          "Akoho sy zanak'akoho ao anaty valan'akoho voafefy, Namorona Farm",
          "Ny takelaka « Elevage lapins » (fiompiana bitro) eo amoron'ny lalana mankany amin'ny tranon-biby hazo avo, Namorona Farm",
          "Omby roa ao amin'ny vala hazo, hita tamin'ny alalan'ny fefy, Namorona Farm",
          "Ny trano fidiovana ho an'ny mpitsidika, misy kabone, fandroana ary lavabo, Namorona Farm",
          "Ny takelaka filazana ao amin'ny toeram-pambolena: ny taratasy fampahafantarana, ny lisitry ny asa ary ny drafitry ny toerana, Namorona Farm"
        ]
      }
    },
    "mahakaty-reserve": {
      "desc": {
        "en": "Centrest Hôtel’s private 7-hectare estate in the forest, 9 km east of Ranomafana, for a day out with family, friends or colleagues. A log-cabin reception and a gravel courtyard lead through a wooden gateway into the nature park, where a trail of stone steps climbs to a view over a river running through rocky rapids. There is also a freshwater pool with a slide and a white-sand beach, a children’s play area and picnic chalets, and the sign by the road lists a snack bar. A red-bellied lemur, chameleons and orchids have been photographed here. The estate hosts weddings, birthdays and team outings: call for a quote. Its ecolodge bungalows are due to open in April 2027.",
        "fr": "Le domaine privé du Centrest Hôtel : 7 hectares en forêt, à 9 km à l’est de Ranomafana, pour une journée en famille, entre amis ou entre collègues. Un accueil en rondins et une cour de gravier mènent, par un portail en bois, au parc naturel, où un sentier de marches de pierre monte jusqu’à une vue sur une rivière qui file entre des rapides rocheux. On y trouve aussi une piscine d’eau fraîche avec un toboggan et une plage de sable blanc, une aire de jeux pour enfants et des chalets de pique-nique ; le panneau au bord de la route annonce un snack. Un lémur à ventre roux, des caméléons et des orchidées y ont été photographiés. Le domaine accueille mariages, anniversaires et sorties d’équipe : appelez pour un devis. L’ouverture de ses bungalows écolodges est prévue en avril 2027.",
        "de": "Das private, 7 Hektar große Gelände des Centrest Hôtel im Wald, 9 km östlich von Ranomafana, für einen Tag mit Familie, Freunden oder Kollegen. Vom Empfang im Blockhaus und einem Kieshof führt ein Holztor in den Naturpark, wo ein Pfad aus Steinstufen zu einem Blick auf einen Fluss mit felsigen Stromschnellen hinaufführt. Dazu kommen ein Süßwasserbecken mit Rutsche und weißem Sandstrand, ein Kinderspielplatz und Picknickhütten; das Schild an der Straße nennt auch eine Snackbar. Ein Rotbauchmaki, Chamäleons und Orchideen wurden hier fotografiert. Hochzeiten, Geburtstage und Teamausflüge sind möglich: Angebot telefonisch anfragen. Die Ecolodge-Bungalows sollen im April 2027 öffnen.",
        "mg": "Toerana tsy miankina an'ny Centrest Hôtel, mirefy 7 hektara ao anaty ala, 9 km atsinanan'i Ranomafana, ho an'ny fianakaviana, ny namana na ny mpiara-miasa. Avy amin'ny fandraisana vahiny vita amin'ny vatan-kazo sy tokotany feno vatokely, misy vavahady hazo miditra ao amin'ny valan-javaboahary, ary lalankely misy tohatra vato miakatra mankany amin'ny toerana ahitana renirano mikoriana amin'ny riandrano kely be vato. Misy koa dobo filomanosana rano mangatsiatsiaka misy toboggan sy torapasika fotsy, toerana filalaovan'ny ankizy ary trano kely fanaovana pique-nique; milaza toeram-pisakafoana maivana koa ny takelaka eo amoron-dalana. Efa nisy naka sary gidro kibo mena, tana ary orkide teto. Mandray mariazy, tsingerintaona nahaterahana ary fivoahan'ny mpiara-miasa: antsoy raha hangataka vinavinam-bidy. Kasaina hisokatra amin'ny Aprily 2027 ny bungalow écolodge ao aminy."
      },
      "price": {
        "en": "Park visit 30,000 Ar (residents 5,000 Ar) · pool 20,000 Ar (residents 10,000 Ar) · picnic 10,000 Ar (residents 5,000 Ar), per person",
        "fr": "Visite du parc 30 000 Ar (résidents 5 000 Ar) · piscine 20 000 Ar (résidents 10 000 Ar) · pique-nique 10 000 Ar (résidents 5 000 Ar), par personne",
        "de": "Parkbesuch 30.000 Ar (Einwohner 5.000 Ar) · Pool 20.000 Ar (Einwohner 10.000 Ar) · Picknick 10.000 Ar (Einwohner 5.000 Ar), pro Person",
        "mg": "Fitsidihana ny valan-javaboahary 30 000 Ar (mponina 5 000 Ar) · dobo filomanosana 20 000 Ar (mponina 10 000 Ar) · pique-nique 10 000 Ar (mponina 5 000 Ar), isan'olona"
      },
      "entryFees": {
        "en": [
          {
            "for": "intl",
            "who": "Park visit, foreign visitor",
            "price": "30,000 Ar"
          },
          {
            "for": "intl",
            "who": "Pool, foreign visitor",
            "price": "20,000 Ar"
          },
          {
            "for": "intl",
            "who": "Picnic, foreign visitor",
            "price": "10,000 Ar"
          },
          {
            "for": "intl",
            "who": "Park access for foreign researchers and photographers",
            "price": "50,000 Ar"
          },
          {
            "for": "mg",
            "who": "Park visit, resident",
            "price": "5,000 Ar"
          },
          {
            "for": "mg",
            "who": "Pool, resident",
            "price": "10,000 Ar"
          },
          {
            "for": "mg",
            "who": "Picnic, resident",
            "price": "5,000 Ar"
          }
        ],
        "fr": [
          {
            "for": "intl",
            "who": "Visite du parc, visiteur étranger",
            "price": "30 000 Ar"
          },
          {
            "for": "intl",
            "who": "Piscine, visiteur étranger",
            "price": "20 000 Ar"
          },
          {
            "for": "intl",
            "who": "Pique-nique, visiteur étranger",
            "price": "10 000 Ar"
          },
          {
            "for": "intl",
            "who": "Accès au parc, chercheurs et photographes étrangers",
            "price": "50 000 Ar"
          },
          {
            "for": "mg",
            "who": "Visite du parc, résident",
            "price": "5 000 Ar"
          },
          {
            "for": "mg",
            "who": "Piscine, résident",
            "price": "10 000 Ar"
          },
          {
            "for": "mg",
            "who": "Pique-nique, résident",
            "price": "5 000 Ar"
          }
        ],
        "de": [
          {
            "for": "intl",
            "who": "Parkbesuch, ausländische Gäste",
            "price": "30.000 Ar"
          },
          {
            "for": "intl",
            "who": "Pool, ausländische Gäste",
            "price": "20.000 Ar"
          },
          {
            "for": "intl",
            "who": "Picknick, ausländische Gäste",
            "price": "10.000 Ar"
          },
          {
            "for": "intl",
            "who": "Parkzugang für ausländische Forscher und Fotografen",
            "price": "50.000 Ar"
          },
          {
            "for": "mg",
            "who": "Parkbesuch, Einwohner",
            "price": "5.000 Ar"
          },
          {
            "for": "mg",
            "who": "Pool, Einwohner",
            "price": "10.000 Ar"
          },
          {
            "for": "mg",
            "who": "Picknick, Einwohner",
            "price": "5.000 Ar"
          }
        ],
        "mg": [
          {
            "for": "intl",
            "who": "Fitsidihana ny valan-javaboahary, mpitsidika avy any ivelany",
            "price": "30 000 Ar"
          },
          {
            "for": "intl",
            "who": "Dobo filomanosana, mpitsidika avy any ivelany",
            "price": "20 000 Ar"
          },
          {
            "for": "intl",
            "who": "Pique-nique, mpitsidika avy any ivelany",
            "price": "10 000 Ar"
          },
          {
            "for": "intl",
            "who": "Fidirana amin'ny valan-javaboahary, mpikaroka sy mpaka sary avy any ivelany",
            "price": "50 000 Ar"
          },
          {
            "for": "mg",
            "who": "Fitsidihana ny valan-javaboahary, mponina",
            "price": "5 000 Ar"
          },
          {
            "for": "mg",
            "who": "Dobo filomanosana, mponina",
            "price": "10 000 Ar"
          },
          {
            "for": "mg",
            "who": "Pique-nique, mponina",
            "price": "5 000 Ar"
          }
        ]
      },
      "tips": {
        "en": [
          "Open every day, 07:00–17:00",
          "9 km from Ranomafana, heading east",
          "Resident school and student groups of 30 or more pay a reduced rate",
          "Call ahead to book or to ask for a quote for an event",
          "Wear shoes with grip: the trail has stone steps under fallen leaves"
        ],
        "fr": [
          "Ouvert tous les jours, de 7 h à 17 h",
          "À 9 km de Ranomafana, en direction de l’est",
          "Tarif réduit pour les groupes scolaires et étudiants résidents, à partir de 30 personnes",
          "Appelez pour réserver ou demander un devis pour un événement",
          "Portez des chaussures qui accrochent : le sentier a des marches de pierre sous les feuilles mortes"
        ],
        "de": [
          "Täglich 7:00–17:00 Uhr geöffnet",
          "9 km von Ranomafana, Richtung Osten",
          "Ermäßigung für einheimische Schul- und Studentengruppen ab 30 Personen",
          "Für Reservierungen oder ein Angebot für eine Feier vorher anrufen",
          "Schuhe mit gutem Profil tragen: Der Pfad hat Steinstufen unter Falllaub"
        ],
        "mg": [
          "Misokatra isan'andro, 7 ora maraina – 5 ora hariva",
          "9 km miala an'i Ranomafana, miantsinanana",
          "Misy fihenam-bidy ho an'ny vondrona mpianatra mponina, 30 olona no ho miakatra",
          "Miantsoa mialoha raha hamandrika na hangataka vinavinam-bidy ho an'ny lanonana",
          "Manaova kiraro tsy mampisolafaka: misy tohatra vato ambanin'ny ravina maina ny lalankely"
        ]
      },
      "gallery[].alt": {
        "en": [
          "A river running through rocky rapids below forested hills, seen from the trail, Domaine de Mahakajy",
          "The pool, with a palm growing from its island and red iron chairs along the edge, Domaine de Mahakajy",
          "Wooden loungers on the white sand by the pool, below the stone terrace, Domaine de Mahakajy",
          "A red-bellied lemur holding on to a slim trunk, with white patches below its eyes, Domaine de Mahakajy",
          "Two large chameleons, one blue-grey on the back of a bright green one, low in a hedge, Domaine de Mahakajy",
          "The wooden gateway into the forest, with its “Entrée Parc” sign, Domaine de Mahakajy",
          "A forest trail in dappled light, with striped leaves along its edge, Domaine de Mahakajy",
          "Smooth rocks and amber water along the river, under the trees, Domaine de Mahakajy",
          "A large fern spreading its long leaves in front of a mossy trunk, Domaine de Mahakajy",
          "An orchid with a fan of pale pink flowers, growing on a tree trunk, Domaine de Mahakajy",
          "Clusters of red flowers hanging below long leaves in the forest, Domaine de Mahakajy",
          "Two thatched picnic shelters among the trees, either side of a flight of steps, Domaine de Mahakajy",
          "The log-cabin reception, with its “Accueil” sign, Domaine de Mahakajy",
          "A white 4x4 coming down the paved drive to the gate, between the tree-shaped posts, Domaine de Mahakajy",
          "The hand-painted sign by the road: “Mahakajy · Parc Naturel · Piscine et Snack”, with a play area and picnic area, Domaine de Mahakajy"
        ],
        "fr": [
          "Une rivière qui file entre des rapides rocheux sous des collines boisées, vue depuis le sentier, Domaine de Mahakajy",
          "La piscine, avec un palmier sur son îlot et des fauteuils en fer rouge sur le bord, Domaine de Mahakajy",
          "Des transats en bois sur le sable blanc au bord de la piscine, sous la terrasse en pierre, Domaine de Mahakajy",
          "Un lémur à ventre roux agrippé à un tronc fin, des taches blanches sous les yeux, Domaine de Mahakajy",
          "Deux grands caméléons, l’un gris-bleu sur le dos d’un autre vert vif, au bas d’une haie, Domaine de Mahakajy",
          "Le portail en bois qui ouvre sur la forêt, avec son panneau « Entrée Parc », Domaine de Mahakajy",
          "Un sentier en forêt, entre ombre et lumière, bordé de feuilles rayées, Domaine de Mahakajy",
          "Des rochers lisses et une eau ambrée au bord de la rivière, sous les arbres, Domaine de Mahakajy",
          "Une grande fougère qui déploie ses longues feuilles devant un tronc moussu, Domaine de Mahakajy",
          "Une orchidée aux fleurs rose pâle en éventail, poussant sur un tronc d’arbre, Domaine de Mahakajy",
          "Des grappes de fleurs rouges sous de longues feuilles, dans la forêt, Domaine de Mahakajy",
          "Deux abris de pique-nique à toit végétal parmi les arbres, de part et d’autre d’un escalier, Domaine de Mahakajy",
          "L’accueil en rondins, avec son enseigne « Accueil », Domaine de Mahakajy",
          "Un 4x4 blanc sur l’allée pavée, au portail encadré de poteaux en forme d’arbre, Domaine de Mahakajy",
          "Le panneau peint à la main au bord de la route : « Mahakajy · Parc Naturel · Piscine et Snack », avec aire de jeux et aire de pique-nique, Domaine de Mahakajy"
        ],
        "de": [
          "Ein Fluss, der unter bewaldeten Hügeln durch felsige Stromschnellen läuft, vom Pfad aus gesehen, Domaine de Mahakajy",
          "Das Schwimmbecken mit einer Palme auf der kleinen Insel und roten Eisenstühlen am Rand, Domaine de Mahakajy",
          "Holzliegen auf dem weißen Sand am Schwimmbecken, unterhalb der Steinterrasse, Domaine de Mahakajy",
          "Ein Rotbauchmaki an einem dünnen Stamm, mit weißen Flecken unter den Augen, Domaine de Mahakajy",
          "Zwei große Chamäleons unten in einer Hecke, ein blaugraues auf dem Rücken eines leuchtend grünen, Domaine de Mahakajy",
          "Das Holztor in den Wald mit seinem Schild „Entrée Parc“, Domaine de Mahakajy",
          "Ein Waldpfad im Wechsel von Licht und Schatten, gesäumt von gestreiften Blättern, Domaine de Mahakajy",
          "Glatte Felsen und bernsteinfarbenes Wasser am Fluss, unter den Bäumen, Domaine de Mahakajy",
          "Ein großer Farn breitet seine langen Blätter vor einem bemoosten Stamm aus, Domaine de Mahakajy",
          "Eine Orchidee mit einem Fächer blassrosa Blüten an einem Baumstamm, Domaine de Mahakajy",
          "Trauben roter Blüten unter langen Blättern im Wald, Domaine de Mahakajy",
          "Zwei Picknickhütten mit Blätterdach zwischen den Bäumen, links und rechts einer Treppe, Domaine de Mahakajy",
          "Der Empfang im Blockhaus mit seinem Schild „Accueil“, Domaine de Mahakajy",
          "Ein weißer Geländewagen auf der gepflasterten Einfahrt am Tor mit den baumförmigen Pfosten, Domaine de Mahakajy",
          "Das handgemalte Schild an der Straße: „Mahakajy · Parc Naturel · Piscine et Snack“, dazu Spielplatz und Picknickplatz, Domaine de Mahakajy"
        ],
        "mg": [
          "Renirano mikoriana amin'ny riandrano kely be vato eo ambanin'ny havoana misy ala, hita avy eo amin'ny lalankely, Domaine de Mahakajy",
          "Ny dobo filomanosana, misy hazo palmie eo amin'ny nosy kely ao afovoany ary seza vy mena eo amoron'ny rano, Domaine de Mahakajy",
          "Seza fandriana hazo eo amin'ny fasika fotsy amoron'ny dobo filomanosana, eo ambanin'ny lavarangana vato, Domaine de Mahakajy",
          "Gidro kibo mena mihazona vatan-kazo kely, misy pentina fotsy eo ambanin'ny masony, Domaine de Mahakajy",
          "Tana lehibe roa ao anaty fefy hazo, ny iray volondavenona manga eo an-damosin'ny iray maitso mamirapiratra, Domaine de Mahakajy",
          "Ny vavahady hazo miditra any anaty ala, misy ny takelaka « Entrée Parc », Domaine de Mahakajy",
          "Lalankely ao anaty ala, misy tara-masoandro sy aloka, ary ravina misy tsipika eo amorony, Domaine de Mahakajy",
          "Vato malama sy rano mivolon-tantely eo amoron'ny renirano, eo ambanin'ny hazo, Domaine de Mahakajy",
          "Ampanga lehibe mamelatra ny raviny lava eo anoloan'ny vatan-kazo feno volon-kazo, Domaine de Mahakajy",
          "Orkide misy voninkazo mavokely hatsatra mivelatra, maniry eo amin'ny vatan-kazo, Domaine de Mahakajy",
          "Sampahon-boninkazo mena mihantona eo ambanin'ny ravina lava ao anaty ala, Domaine de Mahakajy",
          "Trano kely roa fanaovana pique-nique, tafo ravina, eo anelanelan'ny hazo, eo an-daniny roa amin'ny tohatra, Domaine de Mahakajy",
          "Ny fandraisana vahiny vita amin'ny vatan-kazo, misy ny takelaka « Accueil », Domaine de Mahakajy",
          "Fiarakodia 4x4 fotsy eo amin'ny lalana voarafitra vato, eo am-bavahady misy andry endrika hazo, Domaine de Mahakajy",
          "Ny takelaka voaloko tanana eo amoron-dalana: « Mahakajy · Parc Naturel · Piscine et Snack », misy toerana filalaovana sy toerana fanaovana pique-nique, Domaine de Mahakajy"
        ]
      }
    },
    "night-walk": {
      "name": {
        "en": "Guided Night Walk",
        "fr": "Balade nocturne guidée",
        "de": "Geführte Nachtwanderung",
        "mg": "Fitsangatsanganana amin'ny alina"
      },
      "desc": {
        "en": "After-dark walk along the RN25 at the forest edge — the park itself closes at 17:00 — for brown mouse lemurs and many kinds of chameleon, with tree frogs and leaf-tailed geckos too. No park ticket is needed. Arrange it through your daytime park guide or your hotel.",
        "fr": "Balade à la nuit tombée le long de la RN25, en lisière de forêt — le parc lui-même ferme à 17:00 — pour voir des microcèbes roux et de nombreuses espèces de caméléons, ainsi que des rainettes et des uroplates. Pas besoin de billet du parc. À organiser avec votre guide de la journée ou votre hôtel.",
        "de": "Wanderung nach Einbruch der Dunkelheit entlang der RN25 am Waldrand – der Park selbst schließt um 17:00 – zu Braunen Mausmakis und vielen Chamäleonarten, dazu Laubfrösche und Plattschwanzgeckos. Kein Parkticket nötig. Über den Guide vom Tag oder das Hotel organisieren.",
        "mg": "Fitsangatsanganana rehefa maizina eo amoron'ny RN25 eo amin'ny sisin'ala — mihidy amin'ny 17:00 ny valan-javaboahary — hijerena tsidy mena sy karazana tana maro, ary koa sahona an-kazo sy androngo rambo ravina. Tsy ilaina ny tapakilan'ny valan-javaboahary. Alaharo amin'ny mpitari-dalana niarahanao tamin'ny antoandro na amin'ny hotelinao."
      },
      "price": {
        "en": "About 40,000 Ar per person",
        "fr": "Environ 40 000 Ar par personne",
        "de": "Etwa 40.000 Ar pro Person",
        "mg": "Eo amin'ny 40 000 Ar eo ho eo isan'olona"
      },
      "duration": { "en": "About 1 hour", "fr": "Environ 1 heure", "de": "Etwa 1 Stunde", "mg": "Adiny 1 eo ho eo" },
      "tips": {
        "en": [
          "You need a private car: taxi-brousses stop running regularly after dusk, and walking the road at night is not considered safe",
          "Arrange it with your daytime guide or your hotel",
          "Bring a head torch with a red filter",
          "Starts around 18:30",
          "Wear long sleeves"
        ],
        "fr": [
          "Il faut une voiture privée : les taxis-brousses ne circulent plus régulièrement après la tombée de la nuit, et marcher sur la route la nuit n’est pas considéré comme sûr",
          "À organiser avec votre guide de la journée ou votre hôtel",
          "Emportez une lampe frontale avec un filtre rouge",
          "Départ vers 18:30",
          "Portez des manches longues"
        ],
        "de": [
          "Sie brauchen ein privates Auto: Taxi-Brousses fahren nach Einbruch der Dunkelheit nicht mehr regelmäßig, und nachts an der Straße entlangzulaufen gilt als nicht sicher",
          "Mit dem Guide vom Tag oder dem Hotel organisieren",
          "Eine Stirnlampe mit Rotfilter mitbringen",
          "Beginn gegen 18:30",
          "Lange Ärmel tragen"
        ],
        "mg": [
          "Mila fiara manokana ianao: tsy mandeha matetika intsony ny taxi-brousse rehefa maizina, ary tsy heverina ho azo antoka ny mandeha an-tongotra amin'ny lalana amin'ny alina",
          "Alaharo amin'ny mpitari-dalanao antoandro na amin'ny hotelinao",
          "Mitondrà jiro an-doha misy sivana mena",
          "Manomboka amin'ny 18:30 eo ho eo",
          "Mitafy akanjo lava tanana"
        ]
      },
      "gallery[].alt": {
        "en": [
          "A green tree frog with red-rimmed eyes on a mossy twig at night",
          "Satanic leaf-tailed gecko",
          "A chameleon asleep on a twig, lit by torchlight on the night walk",
          "A mouse lemur in the branches at night",
          "A Madagascar pygmy kingfisher perched on a twig after dark"
        ],
        "fr": [
          "Une grenouille arboricole verte aux yeux cerclés de rouge sur une brindille moussue, la nuit",
          "Uroplate fantastique",
          "Un caméléon endormi sur une brindille, éclairé à la lampe pendant la balade nocturne",
          "Un microcèbe dans les branches, la nuit",
          "Un martin-chasseur malgache perché sur une brindille, à la nuit tombée"
        ],
        "de": [
          "Ein grüner Baumfrosch mit rot umrandeten Augen nachts auf einem moosigen Zweig",
          "Satanischer Plattschwanzgecko",
          "Ein schlafendes Chamäleon auf einem Zweig im Schein der Taschenlampe bei der Nachtwanderung",
          "Ein Mausmaki nachts im Geäst",
          "Ein Madagaskar-Zwergfischer sitzt nach Einbruch der Dunkelheit auf einem Zweig"
        ],
        "mg": [
          "Sahona maitso manana maso voahodidin'ny mena eo amin'ny rantsan-kazo misy volon-ketsa amin'ny alina",
          "Androngo rambo ravina (Uroplatus phantasticus)",
          "Tana matory eo amin'ny rantsan-kazo kely, hazavain'ny jiro mandritra ny fitsangatsanganana amin'ny alina",
          "Tsidy eny amin'ny sampan-kazo amin'ny alina",
          "Vintsiala mipetraka eo amin'ny rantsan-kazo kely rehefa maizina ny andro"
        ]
      }
    },
    "station-thermale": {
      "name": {
        "en": "Station Thermale (Thermal Pool & Baths)",
        "fr": "Station Thermale (piscine et bains thermaux)",
        "de": "Station Thermale (Thermalbad und Badekabinen)",
        "mg": "Station Thermale (dobo sy fandroana rano mafana)"
      },
      "desc": {
        "en": "The public pool and bathhouse that give Ranomafana — \"hot water\" in Malagasy — its name, across the Namorona from the football field and no more than 20 minutes' walk from any hotel in town. Ancient geothermal vents heat fresh water near the surface rather than pumping it up from deep below, so there is none of the sulphur smell of most hot springs. The pool ticket includes thermal showers, changing rooms and a toilet. At the same booth you can take a private bath room: a tiled tub with a thermal tap and a cold tap, cleaned after every visitor.",
        "fr": "La piscine publique et les bains qui ont donné son nom à Ranomafana — « eau chaude » en malgache —, de l’autre côté de la Namorona par rapport au terrain de football, à 20 minutes à pied au plus de n’importe quel hôtel du village. D’anciennes cheminées géothermiques chauffent de l’eau douce près de la surface au lieu de la faire remonter des profondeurs : aucune odeur de soufre, contrairement à la plupart des sources chaudes. Le billet de la piscine comprend les douches thermales, les vestiaires et des toilettes. Au même guichet, vous pouvez prendre une cabine de bain privée : une baignoire carrelée avec un robinet d’eau thermale et un d’eau froide, nettoyée après chaque visiteur.",
        "de": "Das öffentliche Schwimmbad und Badehaus, denen Ranomafana – madagassisch für „heißes Wasser“ – seinen Namen verdankt, gegenüber dem Fußballplatz auf der anderen Seite der Namorona und höchstens 20 Minuten zu Fuß von jedem Hotel im Ort. Uralte geothermische Spalten erwärmen Süßwasser nahe der Oberfläche, statt es aus großer Tiefe nach oben zu drücken, daher fehlt der Schwefelgeruch der meisten heißen Quellen. Das Badeticket umfasst Thermalduschen, Umkleiden und eine Toilette. Am selben Schalter gibt es private Badekabinen: eine geflieste Wanne mit einem Thermal- und einem Kaltwasserhahn, nach jedem Gast gereinigt.",
        "mg": "Ny dobo sy ny trano fandroana ho an'ny besinimaro izay nanomezana ny anarany an'i Ranomafana — \"rano mafana\" —, ampitan'ny Namorona manoloana ny kianja baolina kitra, ary 20 minitra an-tongotra farafahabetsany avy amin'ny hotely rehetra ao an-tanàna. Lavaka geotermaly taloha no manafana rano madio eo akaikin'ny ambony, fa tsy manintona azy avy any amin'ny lalina, ka tsy misy fofona solifara tahaka ny ankamaroan'ny loharano mafana. Tafiditra ao amin'ny tapakilan'ny dobo ny fandroana rano mafana, ny efitrano fanovana akanjo ary ny kabone. Eo amin'io varavarankely io ihany dia afaka maka efitra fandroana manokana ianao: koveta misy robine rano mafana sy rano mangatsiaka, diovina isaky ny avy nampiasain'olona."
      },
      "price": {
        "en": "Pool 10,000 Ar (residents 2,000 Ar) · private bath 10,000 Ar per person (residents 2,000 Ar)",
        "fr": "Piscine 10 000 Ar (résidents 2 000 Ar) · bain privé 10 000 Ar par personne (résidents 2 000 Ar)",
        "de": "Becken 10.000 Ar (Einheimische 2.000 Ar) · Badekabine 10.000 Ar pro Person (Einheimische 2.000 Ar)",
        "mg": "Dobo 10 000 Ar (mponina 2 000 Ar) · fandroana manokana 10 000 Ar isan'olona (mponina 2 000 Ar)"
      },
      "duration": { "en": "1–2 hours", "fr": "1 à 2 heures", "de": "1–2 Stunden", "mg": "Adiny 1–2" },
      "tips": {
        "en": [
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
        "fr": [
          "La piscine est fermée toute la journée le mardi",
          "Piscine 06:00–12:00 et 13:30–16:30 ; bains privés 07:00–11:30 et 14:00–16:00",
          "Bonnet de bain obligatoire pour tous — en vente à l’entrée pour 1 000–3 000 Ar. Tout maillot de bain convient",
          "Apportez votre serviette, et du savon pour les bains privés — seules l’eau chaude et l’eau froide sont fournies",
          "Plusieurs personnes peuvent partager une cabine de bain privée si chacune achète un billet",
          "Ni nourriture, ni boisson, ni animaux autour de la piscine ; la pelouse au bord de la rivière, juste à côté, sert d’aire de pique-nique",
          "Les sacs restent sur des étagères ouvertes, en vue de la piscine. Les vols sont rares, mais laissez vos objets de valeur à l’hôtel les jours d’affluence",
          "Réservez un massage au même guichet : un massage relaxant coûte 40 000 Ar (résidents 20 000 Ar)",
          "Aussi sur le panneau des tarifs : une cure thermale à 5 000 Ar, l’hébergement des curistes à 2 000 Ar et des lits en gîte à 10 000 Ar par personne et par nuit pour les résidents. Le prix pour les visiteurs étrangers s’est effacé du panneau : demandez au guichet"
        ],
        "de": [
          "Das Becken ist dienstags den ganzen Tag geschlossen",
          "Becken 06:00–12:00 und 13:30–16:30; Badekabinen 07:00–11:30 und 14:00–16:00",
          "Badekappe für alle Pflicht – am Eingang für 1.000–3.000 Ar erhältlich. Jede Badekleidung ist in Ordnung",
          "Eigenes Handtuch mitbringen, und Seife für die Badekabinen – es gibt nur warmes und kaltes Wasser",
          "Mehrere Personen können sich eine Badekabine teilen, wenn jede ein Ticket kauft",
          "Kein Essen, keine Getränke und keine Tiere am Becken; die Wiese am Fluss nebenan ist der Picknickplatz",
          "Taschen liegen auf offenen Regalen in Sichtweite des Beckens. Diebstahl ist selten, aber lassen Sie Wertsachen an vollen Tagen im Hotel",
          "Massagen am selben Schalter buchen: eine Entspannungsmassage kostet 40.000 Ar (Einheimische 20.000 Ar)",
          "Außerdem auf der Preistafel: eine Thermalkur für 5.000 Ar, Unterkunft für Kurgäste für 2.000 Ar und Gîte-Betten für 10.000 Ar pro Person und Nacht für Einheimische. Der Preis für ausländische Gäste ist auf der Tafel verblasst – am Schalter fragen"
        ],
        "mg": [
          "Mihidy mandritra ny andro manontolo ny dobo isaky ny Talata",
          "Dobo 06:00–12:00 sy 13:30–16:30; fandroana manokana 07:00–11:30 sy 14:00–16:00",
          "Tsy maintsy manao satroka filomanosana ny rehetra — amidy eo am-baravarana 1 000–3 000 Ar. Mety daholo ny akanjo filomanosana rehetra",
          "Mitondrà ny lambanao, ary savony ho an'ny fandroana manokana — rano mafana sy mangatsiaka ihany no omena",
          "Olona maromaro no afaka mizara efitra fandroana manokana raha samy mividy tapakila",
          "Tsy azo atao ny mitondra sakafo, zava-pisotro na biby eo amin'ny manodidina ny dobo; ny ahitra eo amoron'ny renirano eo akaiky eo no toerana fisakafoana",
          "Apetraka eo amin'ny talantalana misokatra tazana avy eo amin'ny dobo ny kitapo. Tsy fahita ny halatra, fa avelao any amin'ny hotely ny zavatra sarobidy amin'ny andro be olona",
          "Mamandriha fanorana eo amin'io varavarankely io ihany: 40 000 Ar ny fanorana fialan-tsasatra (mponina 20 000 Ar)",
          "Hita koa eo amin'ny takelaka vidiny: fitsaboana amin'ny rano mafana 5 000 Ar, fandriana ho an'ny olona manaraka fitsaboana 2 000 Ar, ary fandriana ao amin'ny gîte 10 000 Ar isan'olona isan-alina ho an'ny mponina. Efa voafafa amin'ny takelaka ny vidiny ho an'ny vahiny, ka manontania eo amin'ny varavarankely"
        ]
      },
      "contact.note": {
        "en": "Pay at the ticket booth at the entrance. Not part of Hotel Thermal.",
        "fr": "Paiement au guichet à l’entrée. Ne fait pas partie de l’Hôtel Thermal.",
        "de": "Bezahlt wird am Ticketschalter am Eingang. Gehört nicht zum Hotel Thermal.",
        "mg": "Aloa eo amin'ny varavarankely fivarotana tapakila eo am-baravarana. Tsy anisan'ny Hotel Thermal."
      },
      "gallery[].alt": {
        "en": [
          "The open-air thermal pool at Station Thermale, with the forested hills behind",
          "The big pool and the small pool at Station Thermale, with the changing rooms behind",
          "The Station Thermale ticket booth, with its welcome sign, opening hours and prices",
          "Signposts at Station Thermale pointing to the massage room, pool, baths, restaurant and vaporium",
          "Stone steps down through the gardens to the Station Thermale buildings",
          "The Ranomafana emblem on the stone wall beside the pool",
          "Bins under a cleanliness sign, with the mountains beyond, at Station Thermale",
          "The site plan board at Station Thermale",
          "Private bath rooms at Station Thermale"
        ],
        "fr": [
          "La piscine thermale en plein air de la Station Thermale, avec les collines boisées derrière",
          "Le grand et le petit bassin de la Station Thermale, avec les vestiaires derrière",
          "Le guichet de la Station Thermale, avec son panneau d’accueil, ses horaires et ses tarifs",
          "Les panneaux de la Station Thermale indiquant la salle de massage, la piscine, les bains, le restaurant et le vaporium",
          "Des marches de pierre descendant à travers les jardins vers les bâtiments de la Station Thermale",
          "L’emblème de Ranomafana sur le mur de pierre près de la piscine",
          "Des poubelles sous un panneau sur la propreté, avec les montagnes au loin, à la Station Thermale",
          "Le plan du site affiché à la Station Thermale",
          "Les cabines de bain privées de la Station Thermale"
        ],
        "de": [
          "Das Thermal-Freibecken der Station Thermale, dahinter die bewaldeten Hügel",
          "Das große und das kleine Becken der Station Thermale, dahinter die Umkleiden",
          "Der Ticketschalter der Station Thermale mit Willkommensschild, Öffnungszeiten und Preisen",
          "Wegweiser in der Station Thermale zu Massageraum, Becken, Badekabinen, Restaurant und Dampfbad",
          "Steinstufen führen durch die Gärten hinunter zu den Gebäuden der Station Thermale",
          "Das Wappen von Ranomafana an der Steinmauer neben dem Becken",
          "Mülleimer unter einem Sauberkeitsschild, dahinter die Berge, in der Station Thermale",
          "Die Lageplan-Tafel der Station Thermale",
          "Private Badekabinen in der Station Thermale"
        ],
        "mg": [
          "Ny dobo rano mafana any ivelany ao amin'ny Station Thermale, miaraka amin'ny havoana feno ala ao ambadika",
          "Ny dobo lehibe sy ny dobo kely ao amin'ny Station Thermale, miaraka amin'ny efitrano fiovana akanjo ao ambadika",
          "Ny varavarankely fivarotana tapakila ao amin'ny Station Thermale, misy takelaka fandraisana, ora fisokafana ary vidiny",
          "Takelaka fanoroana lalana ao amin'ny Station Thermale mankany amin'ny efitrano fanorana, ny dobo, ny fandroana, ny trano fisakafoana ary ny vaporium",
          "Tohatra vato midina mamakivaky ny zaridaina mankany amin'ireo tranon'ny Station Thermale",
          "Ny tandindon'i Ranomafana eo amin'ny rindrina vato akaikin'ny dobo",
          "Fanariam-pako eo ambanin'ny takelaka momba ny fahadiovana, miaraka amin'ny tendrombohitra any lavitra, ao amin'ny Station Thermale",
          "Ny takelaka misy ny drafitry ny toerana ao amin'ny Station Thermale",
          "Efitra fandroana manokana ao amin'ny Station Thermale"
        ]
      }
    },
    "thermal-massage": {
      "name": { "en": "Thermal Massage", "fr": "Massage thermal", "de": "Massage im Thermalbad", "mg": "Fanorana" },
      "desc": {
        "en": "A massage table in a small tiled room within the Station Thermale's private baths, in gardens of traveller's palms and paved paths. Book it at the same ticket counter as the pool and baths. Signs on the grounds also point the way to a vaporium (steam room).",
        "fr": "Une table de massage dans une petite salle carrelée, au sein des bains privés de la Station Thermale, dans des jardins de ravinala et d’allées pavées. Réservation au même guichet que la piscine et les bains. Sur le site, des panneaux indiquent aussi un vaporium (bain de vapeur).",
        "de": "Eine Massageliege in einem kleinen gefliesten Raum bei den Badekabinen der Station Thermale, in Gärten mit Bäumen der Reisenden und gepflasterten Wegen. Buchung am selben Schalter wie Becken und Badekabinen. Schilder auf dem Gelände weisen außerdem den Weg zu einem Vaporium (Dampfbad).",
        "mg": "Latabatra fanorana ao amin'ny efitrano kely misy taila ao amin'ny fandroana manokana ao amin'ny Station Thermale, ao anaty zaridaina misy ravinala sy lalana voarakitra vato. Mamandriha eo amin'ny varavarankely iray amin'ny dobo sy ny fandroana. Misy takelaka ao amin'ny toerana koa manondro ny lalana mankany amin'ny vaporium (fandroana etona)."
      },
      "price": {
        "en": "Relaxing massage 40,000 Ar (residents 20,000 Ar)",
        "fr": "Massage relaxant 40 000 Ar (résidents 20 000 Ar)",
        "de": "Entspannungsmassage 40.000 Ar (Einheimische 20.000 Ar)",
        "mg": "Fanorana fialan-tsasatra 40 000 Ar (mponina 20 000 Ar)"
      },
      "duration": { "en": "45–60 minutes", "fr": "45 à 60 minutes", "de": "45–60 Minuten", "mg": "45–60 minitra" },
      "tips": {
        "en": [
          "Book at the Station Thermale ticket counter",
          "Bring your own massage oil — the centre does not supply it",
          "Hotel Thermal's spa, a separate business, also offers massages"
        ],
        "fr": [
          "Réservez au guichet de la Station Thermale",
          "Apportez votre huile de massage — le centre n’en fournit pas",
          "Le spa de l’Hôtel Thermal, une entreprise distincte, propose aussi des massages"
        ],
        "de": [
          "Am Schalter der Station Thermale buchen",
          "Eigenes Massageöl mitbringen – das Bad stellt keins",
          "Das Spa des Hotel Thermal, ein eigener Betrieb, bietet ebenfalls Massagen an"
        ],
        "mg": [
          "Mamandriha eo amin'ny varavarankelin'ny Station Thermale",
          "Mitondrà ny menaka fanoranao — tsy manome izany ny foibe",
          "Manolotra fanorana koa ny spa ao amin'ny Hotel Thermal, orinasa hafa"
        ]
      },
      "contact.note": {
        "en": "Book at the Station Thermale ticket booth. Not part of Hotel Thermal.",
        "fr": "Réservation au guichet de la Station Thermale. Ne fait pas partie de l’Hôtel Thermal.",
        "de": "Buchung am Ticketschalter der Station Thermale. Gehört nicht zum Hotel Thermal.",
        "mg": "Mamandriha eo amin'ny varavarankelin'ny Station Thermale. Tsy anisan'ny Hotel Thermal."
      },
      "gallery[].alt": {
        "en": ["The massage room at Station Thermale: a massage table in a small tiled room", "A traveller's palm over the gardens at Station Thermale, with a roofed shelter on the right", "A paved path between trees and hedges at Station Thermale", "Gardens, a small white hut and a blue-doored block at Station Thermale, with the forested hills behind", "Two roofed enclosures at Station Thermale, marked Vehivavy (women) and Lehilahy (men)", "A hand-painted sign on a tree pointing the way to the vaporium"],
        "fr": ["La salle de massage de la Station Thermale : une table de massage dans une petite salle carrelée", "Un ravinala au-dessus des jardins de la Station Thermale, avec un abri couvert à droite", "Une allée pavée entre arbres et haies à la Station Thermale", "Jardins, petite cabane blanche et bâtiment aux portes bleues à la Station Thermale, avec les collines boisées derrière", "Deux enclos couverts à la Station Thermale, marqués Vehivavy (femmes) et Lehilahy (hommes)", "Un panneau peint à la main sur un arbre indiquant le vaporium"],
        "de": ["Der Massageraum der Station Thermale: eine Massageliege in einem kleinen gefliesten Raum", "Ein Baum der Reisenden über den Gärten der Station Thermale, rechts ein überdachter Unterstand", "Ein gepflasterter Weg zwischen Bäumen und Hecken in der Station Thermale", "Gärten, eine kleine weiße Hütte und ein Bau mit blauen Türen in der Station Thermale, dahinter die bewaldeten Hügel", "Zwei überdachte Einfassungen in der Station Thermale, beschriftet mit Vehivavy (Frauen) und Lehilahy (Männer)", "Ein handgemaltes Schild an einem Baum weist den Weg zum Vaporium"],
        "mg": ["Ny efitrano fanorana ao amin'ny Station Thermale: latabatra fanorana ao amin'ny efitrano kely misy taila", "Ravinala eo ambonin'ny zaridainan'ny Station Thermale, misy fialofana misy tafo eo ankavanana", "Lalana voarakitra vato eo anelanelan'ny hazo sy fefy maitso ao amin'ny Station Thermale", "Zaridaina, trano kely fotsy ary trano misy varavarana manga ao amin'ny Station Thermale, miaraka amin'ireo havoana misy ala ao aoriana", "Fefy roa misy tafo ao amin'ny Station Thermale, misy soratra hoe Vehivavy sy Lehilahy", "Takelaka nolokoina tanana amin'ny hazo manondro ny lalana mankany amin'ny vaporium"]
      }
    },
    "hotel-thermal-pools": {
      "name": {
        "en": "Hotel Thermal Hot-Spring Pools",
        "fr": "Bassins thermaux de l’Hôtel Thermal",
        "de": "Thermalbecken des Hotel Thermal",
        "mg": "Dobo rano mafana ao amin'ny Hotel Thermal"
      },
      "desc": {
        "en": "The closest thing in Ranomafana to a familiar hot tub, with poolside drinks. Hotel Thermal has three (3) small thermal pools, each seating up to eight (8), that you book at the hotel's reception at least 24 hours ahead. They are open to people not staying at the hotel, when a pool is free, late evening included. Changing rooms, toilets, cold showers and towels are provided, and you can order drinks, with or without alcohol, to have in the pool.",
        "fr": "Ce qui ressemble le plus, à Ranomafana, à un jacuzzi classique, avec boissons au bord du bassin. L’Hôtel Thermal possède trois (3) petits bassins d’eau thermale de huit (8) places chacun, à réserver à la réception de l’hôtel au moins 24 heures à l’avance. Ils sont ouverts aux personnes qui ne logent pas à l’hôtel, selon les disponibilités, y compris tard le soir. Vestiaires, toilettes, douches froides et serviettes sont fournis, et vous pouvez commander des boissons, avec ou sans alcool, à déguster dans le bassin.",
        "de": "Das, was in Ranomafana einem vertrauten Whirlpool am nächsten kommt, mit Getränken am Beckenrand. Das Hotel Thermal hat drei (3) kleine Thermalbecken für je bis zu acht (8) Personen, die man mindestens 24 Stunden vorher an der Rezeption des Hotels bucht. Sie stehen auch Gästen offen, die nicht im Hotel wohnen, sofern ein Becken frei ist, auch spätabends. Umkleiden, Toiletten, kalte Duschen und Handtücher sind vorhanden, und Sie können Getränke mit oder ohne Alkohol bestellen und im Becken genießen.",
        "mg": "Ny akaiky indrindra eto Ranomafana amin'ny dobo rano mafana mahazatra, misy zava-pisotro eo amoron'ny dobo. Manana dobo rano mafana kely telo (3) ny Hotel Thermal, samy ho an'olona valo (8) hatramin'ny farany, amandrihana eo amin'ny fandraisana vahiny ao amin'ny hotely, 24 ora mialoha farafahakeliny. Misokatra ho an'ireo tsy mipetraka ao amin'ny hotely izy ireo, raha misy dobo malalaka, eny fa na dia alina be aza. Misy efitrano fanovana akanjo, kabone, fandroana rano mangatsiaka ary lamba famaohana, ary afaka manafatra zava-pisotro misy toaka na tsy misy ianao hosotroina ao anaty dobo."
      },
      "price": {
        "en": "20,000 Ar per person for several hours",
        "fr": "20 000 Ar par personne pour plusieurs heures",
        "de": "20.000 Ar pro Person für mehrere Stunden",
        "mg": "20 000 Ar isan'olona ho an'ny ora maromaro"
      },
      "duration": {
        "en": "Several hours, day or evening",
        "fr": "Plusieurs heures, de jour comme de nuit",
        "de": "Mehrere Stunden, tagsüber oder abends",
        "mg": "Ora maromaro, antoandro na hariva"
      },
      "tips": {
        "en": [
          "Book at Hotel Thermal's reception at least 24 hours ahead",
          "Good for a group, or an evening soak after the public pool has closed",
          "Towels provided — unlike the public pool"
        ],
        "fr": [
          "Réservez à la réception de l’Hôtel Thermal au moins 24 heures à l’avance",
          "Idéal en groupe, ou pour un bain du soir après la fermeture de la piscine publique",
          "Serviettes fournies — contrairement à la piscine publique"
        ],
        "de": [
          "Mindestens 24 Stunden vorher an der Rezeption des Hotel Thermal buchen",
          "Gut für Gruppen oder für ein Abendbad, wenn das öffentliche Bad schon geschlossen hat",
          "Handtücher inklusive – anders als im öffentlichen Bad"
        ],
        "mg": [
          "Mamandriha eo amin'ny fandraisana vahiny ao amin'ny Hotel Thermal, 24 ora mialoha farafahakeliny",
          "Tsara ho an'ny vondrona, na fandroana hariva rehefa mihidy ny dobo ho an'ny besinimaro",
          "Omena lamba famaohana — tsy toy ny ao amin'ny dobo ho an'ny besinimaro"
        ]
      },
      "gallery[].alt": {
        "en": [
          "A small blue thermal basin in Hotel Thermal's garden, with a stone shower wall and forested hills behind",
          "A blue thermal basin beside a wooden sign reading \"Bassin Letchi\", at Hotel Thermal",
          "A blue thermal basin at dusk at Hotel Thermal, with a lamp and a thatched shelter behind",
          "A blue thermal basin before a stone wall and a brick bungalow, at Hotel Thermal",
          "Aerial view of Hotel Thermal and the thermal complex",
          "Garden at Hotel Thermal",
          "Hotel Thermal exterior"
        ],
        "fr": [
          "Un petit bassin thermal bleu dans le jardin de l’Hotel Thermal, avec un mur de douche en pierre et des collines boisées derrière",
          "Un bassin thermal bleu à côté d’un panneau en bois « Bassin Letchi », à l’Hotel Thermal",
          "Un bassin thermal bleu au crépuscule à l’Hotel Thermal, avec une lampe et un abri en chaume derrière",
          "Un bassin thermal bleu devant un mur de pierre et un bungalow en brique, à l’Hotel Thermal",
          "L’Hôtel Thermal et le complexe thermal vus du ciel",
          "Hotel Thermal : le jardin",
          "Hotel Thermal : vue extérieure"
        ],
        "de": [
          "Ein kleines blaues Thermalbecken im Garten des Hotel Thermal, mit einer steinernen Duschwand und bewaldeten Hügeln dahinter",
          "Ein blaues Thermalbecken neben einem Holzschild mit der Aufschrift „Bassin Letchi“, im Hotel Thermal",
          "Ein blaues Thermalbecken in der Abenddämmerung im Hotel Thermal, dahinter eine Lampe und ein strohgedeckter Unterstand",
          "Ein blaues Thermalbecken vor einer Steinmauer und einem Backstein-Bungalow, im Hotel Thermal",
          "Hotel Thermal und die Thermalanlage aus der Luft",
          "Hotel Thermal: der Garten",
          "Hotel Thermal: Außenansicht"
        ],
        "mg": [
          "Dobo rano mafana kely manga ao amin'ny zaridainan'ny Hotel Thermal, misy rindrina fandroana vato sy havoana misy ala ao aoriana",
          "Dobo rano mafana manga eo akaikin'ny takelaka hazo misy soratra hoe \"Bassin Letchi\", ao amin'ny Hotel Thermal",
          "Dobo rano mafana manga amin'ny takariva ao amin'ny Hotel Thermal, misy jiro sy fialofana misy tafo bozaka ao aoriana",
          "Dobo rano mafana manga eo anoloan'ny rindrina vato sy bungalow biriky, ao amin'ny Hotel Thermal",
          "Ny Hotel Thermal sy ny toeram-pandroana rano mafana jerena avy eny ambony",
          "Hotel Thermal: ny zaridaina",
          "Hotel Thermal: ny ivelany"
        ]
      }
    },
    "cascade-andriamamovoka": {
      "desc": {
        "en": "A waterfall near Vorondolo, on the RN25 towards Fianarantsoa, upstream of the park. You look down on it from a walled viewpoint with a Madagascar National Parks sign, which puts the park entrance 4 km away. Not to be confused with the big falls at the end of the Jirama walk, east of the village.",
        "fr": "Une cascade près de Vorondolo, sur la RN25 en direction de Fianarantsoa, en amont du parc. On la domine depuis un belvédère muré portant un panneau de Madagascar National Parks, qui indique l’entrée du parc à 4 km. À ne pas confondre avec les grandes chutes au bout de la promenade de la Jirama, à l’est du village.",
        "de": "Ein Wasserfall bei Vorondolo, an der RN25 Richtung Fianarantsoa, flussaufwärts vom Park. Man blickt von einem ummauerten Aussichtspunkt mit einem Schild von Madagascar National Parks auf ihn hinab; laut Schild ist der Parkeingang 4 km entfernt. Nicht zu verwechseln mit den großen Fällen am Ende des Jirama-Wegs östlich des Dorfes.",
        "mg": "Riandrano akaikin'i Vorondolo, amin'ny RN25 mankany Fianarantsoa, ambonin'ny valan-javaboahary. Jerena avy eo amin'ny toerana fijerena misy rindrina sy takelaka an'ny Madagascar National Parks izy, izay milaza fa 4 km no halavirana mankany amin'ny fidirana amin'ny valan-javaboahary. Aza afangaro amin'ny riandrano lehibe eo amin'ny faran'ny dia mankany amin'ny Jirama, atsinanan'ny tanàna."
      },
      "price": {
        "en": "Free access; local guide recommended",
        "fr": "Accès libre ; guide local recommandé",
        "de": "Freier Zugang; ortskundiger Guide empfohlen",
        "mg": "Maimaim-poana ny fidirana; tsara raha misy mpitari-dalana eto an-toerana"
      },
      "duration": { "en": "Half day", "fr": "Une demi-journée", "de": "Halber Tag", "mg": "Antsasak'andro" },
      "tips": {
        "en": ["Stay behind the wall: the sign at the viewpoint warns of mortal danger", "Easy to combine with a day in the park, 4 km away"],
        "fr": ["Restez derrière le muret : le panneau du belvédère avertit d’un danger de mort", "Facile à combiner avec une journée au parc, à 4 km"],
        "de": ["Hinter der Mauer bleiben: Das Schild am Aussichtspunkt warnt vor Lebensgefahr", "Gut mit einem Tag im Park verbinden, 4 km entfernt"],
        "mg": ["Aza mihoatra ny rindrina: misy takelaka eo amin'ny toerana fijerena milaza fa loza mahafaty", "Mora atambatra amin'ny andro iray any amin'ny valan-javaboahary, 4 km miala eo"]
      },
      "gallery[].alt": {
        "en": ["The falls pouring through a cleft in dark rock, below a riverbed of huge boulders", "The Madagascar National Parks sign at the viewpoint wall: Cascade Andriamamovoka, park entrance 4 km, with a red 'Danger de mort' warning"],
        "fr": ["La cascade jaillissant dans une fente de roche sombre, sous un lit de rivière semé d’énormes blocs", "Le panneau de Madagascar National Parks sur le muret du belvédère : Cascade Andriamamovoka, entrée du parc à 4 km, avec un panneau rouge « Danger de mort »"],
        "de": ["Der Wasserfall stürzt durch eine Spalte im dunklen Fels, unter einem Flussbett voller riesiger Felsblöcke", "Das Schild von Madagascar National Parks an der Mauer des Aussichtspunkts: Cascade Andriamamovoka, Parkeingang 4 km, mit einem roten Warnschild „Danger de mort“"],
        "mg": ["Ny riandrano mikoriana amin'ny triatry ny vato mainty, ambanin'ny fandehanan'ny renirano feno vato goavana", "Ny takelaka an'ny Madagascar National Parks eo amin'ny rindrin'ny toerana fijerena: Cascade Andriamamovoka, 4 km ny fidirana amin'ny valan-javaboahary, miaraka amin'ny fampitandremana mena « Danger de mort »"]
      }
    },
    "jirama-waterfall-hike": {
      "name": {
        "en": "Jirama Waterfall Hike",
        "fr": "Randonnée à la cascade de la Jirama",
        "de": "Wanderung zum Jirama-Wasserfall",
        "mg": "Dia an-tongotra mankany amin'ny riandranon'i Jirama"
      },
      "desc": {
        "en": "A short walk popular with locals, to the biggest waterfall on the Namorona, which you can't see from the road. Start at the public swimming pool (the piscine) and follow the main path past it up the river, through a small village, along narrow dirt paths and across rice paddies. About halfway you'll see the big waterfall in the distance. No park ticket needed.",
        "fr": "Une courte balade appréciée des habitants, jusqu’à la plus grande cascade de la Namorona, invisible depuis la route. Partez de la piscine publique (la « piscine ») et suivez le chemin principal qui la dépasse en remontant la rivière, à travers un petit village, le long d’étroits sentiers de terre et à travers les rizières. À mi-chemin environ, vous apercevrez la grande cascade au loin. Pas besoin de billet du parc.",
        "de": "Eine kurze, bei Einheimischen beliebte Wanderung zum größten Wasserfall der Namorona, der von der Straße aus nicht zu sehen ist. Starten Sie am öffentlichen Schwimmbad (der „piscine“) und folgen Sie dem Hauptweg daran vorbei flussaufwärts, durch ein kleines Dorf, über schmale Erdpfade und durch Reisfelder. Etwa auf halber Strecke sehen Sie den großen Wasserfall in der Ferne. Kein Parkticket nötig.",
        "mg": "Dia an-tongotra fohy tian'ny mponina, mankany amin'ny riandrano lehibe indrindra amin'ny Namorona, izay tsy hita avy eo amin'ny lalana. Manomboka eo amin'ny dobo ho an'ny besinimaro (ny \"piscine\") ary araho ny lalana lehibe mandalo azy miakatra manaraka ny renirano, mamakivaky tanàna kely, amin'ny lalan-tany tery ary mamakivaky tanimbary. Eo amin'ny antsasaky ny lalana eo ho eo dia ho hitanao lavitra ny riandrano lehibe. Tsy ilaina ny tapakilan'ny valan-javaboahary."
      },
      "price": {
        "en": "Free access; local guide recommended",
        "fr": "Accès libre ; guide local recommandé",
        "de": "Freier Zugang; ortskundiger Guide empfohlen",
        "mg": "Maimaim-poana ny fidirana; tsara raha misy mpitari-dalana eto an-toerana"
      },
      "duration": {
        "en": "About 1 hour each way",
        "fr": "Environ 1 heure dans chaque sens",
        "de": "Etwa 1 Stunde pro Richtung",
        "mg": "Adiny 1 eo ho eo isaky ny mandeha"
      },
      "tips": {
        "en": [
          "About an hour each way from the pool",
          "Not sure of the way? Ask anyone for the 'cascade'",
          "Doable before an afternoon circuit",
          "Paths are narrow and muddy after rain"
        ],
        "fr": [
          "Environ une heure dans chaque sens depuis la piscine",
          "Vous hésitez sur le chemin ? Demandez « la cascade » à n’importe qui",
          "Faisable avant un circuit de l’après-midi",
          "Les sentiers sont étroits et boueux après la pluie"
        ],
        "de": [
          "Etwa eine Stunde pro Richtung vom Schwimmbad",
          "Unsicher, wo es langgeht? Fragen Sie irgendjemanden nach der „cascade“",
          "Vor einem Rundweg am Nachmittag machbar",
          "Die Pfade sind schmal und nach Regen schlammig"
        ],
        "mg": [
          "Adiny iray eo ho eo isaky ny mandeha avy eo amin'ny dobo",
          "Tsy azonao antoka ny lalana? Anontanio amin'ny olona rehetra ny \"cascade\"",
          "Azo atao alohan'ny lalana tolakandro",
          "Tery sy fotaka ny lalana aorian'ny orana"
        ]
      },
      "gallery[].alt": {
        "en": [
          "The big waterfall on the Namorona, stepping down over granite at the end of the walk from the public pool",
          "The big waterfall running high and brown under a blue sky",
          "The falls and the boulder-strewn pool below them, under a cloudy sky",
          "The waterfall seen across the fields and banana plants on the way",
          "Water pouring between granite boulders at the falls"
        ],
        "fr": [
          "La grande cascade de la Namorona, qui descend en gradins sur le granite au bout de la balade depuis la piscine publique",
          "La grande cascade en crue, aux eaux brunes, sous un ciel bleu",
          "Les chutes et le bassin parsemé de rochers à leur pied, sous un ciel nuageux",
          "La cascade vue au-delà des champs et des bananiers, en chemin",
          "L’eau qui jaillit entre les blocs de granite de la cascade"
        ],
        "de": [
          "Der große Wasserfall der Namorona stürzt stufenweise über Granit, am Ende der Wanderung vom öffentlichen Bad",
          "Der große Wasserfall mit hohem, braunem Wasser unter blauem Himmel",
          "Die Fälle und das felsübersäte Becken darunter, unter bewölktem Himmel",
          "Der Wasserfall unterwegs, über Felder und Bananenstauden hinweg gesehen",
          "Wasser stürzt am Wasserfall zwischen Granitblöcken hindurch"
        ],
        "mg": [
          "Ny riandrano lehibe amin'ny Namorona, midina amin'ny vato granita, eo amin'ny faran'ny dia avy eo amin'ny dobo ho an'ny besinimaro",
          "Ny riandrano lehibe be rano sy mena tany, eo ambanin'ny lanitra manga",
          "Ny riandrano sy ny dobo feno vato lehibe eo ambaniny, eo ambanin'ny lanitra rakotra rahona",
          "Ny riandrano hita eny ampitan'ny saha sy ny akondro eny an-dalana",
          "Rano mikoriana eo anelanelan'ny vato granita lehibe eo amin'ny riandrano"
        ]
      }
    },
    "namorona-kayaking": {
      "name": {
        "en": "Namorona River Kayaking",
        "fr": "Kayak sur la Namorona",
        "de": "Kajakfahren auf der Namorona",
        "mg": "Kayak eny amin'ny renirano Namorona"
      },
      "desc": {
        "en": "Paddle yourself down the Namorona in an inflatable kayak from Varibolo, which has a shop near the park entrance. You usually meet the staff at the little island in the middle of the river by the thermal pool, where they give you a briefing and the kayak (with paddle, life jacket and helmet). The river loosely follows the RN25: you may pass people panning for gold, and can stop at a toaka gasy (local rum) still. No rapids are difficult or dangerous, but you will get wet.",
        "fr": "Descendez vous-même la Namorona en kayak gonflable avec Varibolo, qui a une boutique près de l’entrée du parc. Le rendez-vous se fait généralement sur le petit îlot au milieu de la rivière, près de la piscine thermale, où l’équipe vous donne les consignes et le kayak (avec pagaie, gilet de sauvetage et casque). La rivière suit à peu près la RN25 : vous croiserez peut-être des orpailleurs et pourrez vous arrêter à une distillerie de toaka gasy (rhum local). Aucun rapide n’est difficile ni dangereux, mais vous serez mouillé.",
        "de": "Paddeln Sie selbst im Schlauchkajak die Namorona hinunter, mit Varibolo, das einen Laden nahe dem Parkeingang hat. Treffpunkt ist meist die kleine Insel mitten im Fluss beim Thermalbad, wo Sie eine Einweisung und das Kajak bekommen (mit Paddel, Schwimmweste und Helm). Der Fluss folgt grob der RN25: Vielleicht kommen Sie an Goldwäschern vorbei und können an einer Brennerei für Toaka gasy (einheimischen Rum) anhalten. Keine Stromschnelle ist schwierig oder gefährlich, aber Sie werden nass.",
        "mg": "Midina irery amin'ny Namorona amin'ny kayak tsofina miaraka amin'ny Varibolo, izay manana fivarotana akaikin'ny fidirana amin'ny valan-javaboahary. Matetika dia eo amin'ny nosy kely eo afovoan'ny renirano akaikin'ny dobo rano mafana no ihaonana amin'ny mpiasa, izay manome toromarika sy ny kayak (miaraka amin'ny fivoy, akanjo famonjena aina ary satroka fiarovana). Manaraka ny RN25 eo ho eo ny renirano: mety handalo olona mitrandraka volamena ianao, ary afaka mijanona eo amin'ny toerana fanaovana toaka gasy. Tsy misy rianaky sarotra na mampidi-doza, fa ho lena ianao."
      },
      "price": {
        "en": "60,000 Ar per person",
        "fr": "60 000 Ar par personne",
        "de": "60.000 Ar pro Person",
        "mg": "60 000 Ar isan'olona"
      },
      "duration": { "en": "About 2 hours", "fr": "Environ 2 heures", "de": "Etwa 2 Stunden", "mg": "Adiny 2 eo ho eo" },
      "tips": {
        "en": [
          "No guide goes with you — you're on your own",
          "There's no set finish: when you've had enough, get out, deflate the kayak and flag down a taxi-brousse back to town",
          "Book in person at the shop, by phone or by email; they will confirm the meeting point",
          "Water levels are highest December to March",
          "A dry bag is worth bringing",
          "Cristo Hotel also arranges kayaking on request"
        ],
        "fr": [
          "Aucun guide ne vous accompagne — vous êtes autonome",
          "Pas d’arrivée fixe : quand vous en avez assez, sortez, dégonflez le kayak et arrêtez un taxi-brousse pour rentrer au village",
          "Réservez en personne à la boutique, par téléphone ou par e-mail ; l’équipe vous confirmera le point de rendez-vous",
          "Les eaux sont les plus hautes de décembre à mars",
          "Un sac étanche est utile",
          "Le Cristo Hotel organise aussi du kayak sur demande"
        ],
        "de": [
          "Kein Guide begleitet Sie – Sie sind auf sich gestellt",
          "Es gibt kein festes Ziel: Wenn Sie genug haben, steigen Sie aus, lassen die Luft aus dem Kajak und halten ein Taxi-Brousse zurück in den Ort an",
          "Persönlich im Laden, telefonisch oder per E-Mail buchen; das Team bestätigt den Treffpunkt",
          "Der Wasserstand ist von Dezember bis März am höchsten",
          "Ein wasserdichter Packsack lohnt sich",
          "Auch das Cristo Hotel organisiert auf Wunsch Kajaktouren"
        ],
        "mg": [
          "Tsy misy mpitari-dalana miaraka aminao — irery ianao",
          "Tsy misy toerana farany voafaritra: rehefa ampy ianao dia miakara, esory ny rivotra ao amin'ny kayak ary ajanony ny taxi-brousse hiverina an-tanàna",
          "Mamandriha mivantana ao amin'ny fivarotana, amin'ny telefaona na amin'ny mailaka; hamafisin'izy ireo ny toerana fihaonana",
          "Avo indrindra ny rano manomboka amin'ny Desambra ka hatramin'ny Martsa",
          "Tsara ny mitondra kitapo tsy idiran-drano",
          "Manao kayak koa ny Cristo Hotel raha angatahina"
        ]
      },
      "gallery[].alt": {
        "en": [
          "A woman pointing to Varibolo's Kayak Ranomafana banner",
          "The Namorona River winding through the valley near Ranomafana",
          "Two men getting inflatable kayaks ready at the launch point, with geese on the river behind",
          "A man in a life jacket waving beside an inflatable kayak at the river’s edge, geese swimming past",
          "Paddlers on the Namorona River Kayaking"
        ],
        "fr": [
          "Une femme montre la banderole Kayak Ranomafana de Varibolo",
          "La Namorona qui serpente dans la vallée près de Ranomafana",
          "Deux hommes préparent des kayaks gonflables au point de mise à l’eau, des oies sur la rivière derrière eux",
          "Un homme en gilet de sauvetage salue à côté d’un kayak gonflable au bord de la rivière, des oies passent",
          "Des kayakistes sur la Namorona"
        ],
        "de": [
          "Eine Frau zeigt auf das Banner „Kayak Ranomafana“ von Varibolo",
          "Die Namorona windet sich durch das Tal bei Ranomafana",
          "Zwei Männer machen an der Einstiegsstelle Schlauchkajaks bereit, dahinter Gänse auf dem Fluss",
          "Ein Mann mit Schwimmweste winkt neben einem Schlauchkajak am Flussufer, Gänse schwimmen vorbei",
          "Kajakfahrer auf der Namorona"
        ],
        "mg": [
          "Vehivavy manondro ny sora-baventy Kayak Ranomafana an'i Varibolo",
          "Ny renirano Namorona mikiaradia ao amin'ny lohasaha akaikin'i Ranomafana",
          "Lehilahy roa manomana kayak entin-drivotra eo amin'ny toerana fiaingana, misy gisa eny amin'ny renirano ao aoriany",
          "Lehilahy manao akanjo fanavotana manofahofa tanana eo akaikin'ny kayak entin-drivotra eny amoron'ny renirano, misy gisa milomano mandalo",
          "Mpivoy kayak eny amin'ny renirano Namorona"
        ]
      }
    },
    "ranomafana-arboretum": {
      "name": {
        "en": "Ranomafana Arboretum",
        "fr": "Arboretum de Ranomafana",
        "de": "Arboretum Ranomafana",
        "mg": "Arboretum Ranomafana"
      },
      "desc": {
        "en": "The arboretum, 2 km east of the town centre on the RN25, was founded by Dan Turk: its first 36 native tree species were planted in June 1994, and it was laid out as an arboretum in 2005. It now holds more than 250 species of native tree, more than 65 native palms and more than 200 selected varieties of fruit tree, each with an information plaque, and a nursery that raises palms. A guide speaking English, French and Malagasy leads a loop of the grounds, with views over the valley, unusual fruits to try, and lowland streaked tenrecs, chameleons, butterflies and frogs along the way. A chalet and wide lawns make it a good place for a picnic.",
        "fr": "Un trésor caché à 2 km à l’est du centre du village sur la RN25, fondé par Dan Turk : ses 36 premières espèces d’arbres autochtones ont été plantées en juin 1994, et il est devenu un arboretum en 2005. Il compte aujourd’hui plus de 250 espèces d’arbres autochtones, plus de 65 palmiers autochtones et plus de 200 variétés sélectionnées d’arbres fruitiers, chacun avec sa plaque d’information, ainsi qu’une pépinière où l’on multiplie les palmiers. Un guide parlant anglais, français et malgache vous fait faire le tour du domaine, avec des vues splendides sur la vallée, des fruits insolites à goûter, et en chemin des tenrecs rayés, des caméléons, des papillons et des grenouilles. Un chalet et de grandes pelouses en font un bon lieu de pique-nique.",
        "de": "Ein verstecktes Juwel 2 km östlich des Ortszentrums an der RN25, gegründet von Dan Turk: Die ersten 36 heimischen Baumarten wurden im Juni 1994 gepflanzt, 2005 wurde daraus ein Arboretum. Heute wachsen hier mehr als 250 heimische Baumarten, mehr als 65 heimische Palmen und mehr als 200 ausgewählte Obstbaumsorten, jede mit einer Infotafel, dazu eine Baumschule, die Palmen zieht. Ein Guide, der Englisch, Französisch und Madagassisch spricht, führt eine Runde über das Gelände, mit herrlichem Blick ins Tal, ungewöhnlichen Früchten zum Probieren und unterwegs Streifentanreks, Chamäleons, Schmetterlingen und Fröschen. Ein Pavillon und weite Rasenflächen machen es zu einem guten Ort für ein Picknick.",
        "mg": "Harena miafina 2 km atsinanan'ny afovoan-tanàna eo amin'ny RN25, naorin'i Dan Turk: ny karazan-kazo teratany 36 voalohany dia nambolena tamin'ny jona 1994, ary lasa arboretum izy tamin'ny 2005. Ankehitriny dia misy karazan-kazo teratany mihoatra ny 250, karazana rofia sy palmie teratany mihoatra ny 65 ary karazana hazo fihinam-boa voafantina mihoatra ny 200, samy manana takelaka fanazavana, ary toeram-pambolena zana-kazo mampitombo palmie. Mpitari-dalana miteny anglisy, frantsay ary malagasy no mitondra anao manodidina ny toerana, misy fijery mahavariana ny lohasaha, voankazo hafahafa azo andramana, ary sora, tana, lolo ary sahona eny an-dalana. Trano kely sy bozaka midadasika no mahatonga azy ho toerana tsara hanaovana pique-nique."
      },
      "price": {
        "en": "20,000 Ar per person (Malagasy adults 2,000 Ar)",
        "fr": "20 000 Ar par personne (Malgaches adultes 2 000 Ar)",
        "de": "20.000 Ar pro Person (madagassische Erwachsene 2.000 Ar)",
        "mg": "20 000 Ar isan'olona (Malagasy olon-dehibe 2 000 Ar)"
      },
      "duration": {
        "en": "About 1 hour",
        "fr": "Environ 1 heure",
        "de": "Etwa 1 Stunde",
        "mg": "Adiny 1 eo ho eo"
      },
      "tips": {
        "en": [
          "2 km east of the town centre: a two (2)-minute drive or an easy 20-minute walk",
          "Expect the guided loop to take an hour or more",
          "Be ready to feed a giant Parson's chameleon an insect snack",
          "Night visits too (30,000 Ar per person)",
          "Bring a picnic: there is a chalet and plenty of lawn",
          "Gentle walking — suits varied mobility",
          "Good option in heavy rain or on a rest day"
        ],
        "fr": [
          "À 2 km à l’est du centre du village : deux minutes en voiture ou 20 minutes de marche facile",
          "Comptez une heure ou plus pour la boucle guidée",
          "Préparez-vous à donner un insecte à un caméléon de Parson géant",
          "Visites de nuit aussi (30 000 Ar par personne)",
          "Apportez un pique-nique : il y a un chalet et beaucoup de pelouse",
          "Marche facile — convient à des niveaux de mobilité variés",
          "Une bonne option sous une forte pluie ou un jour de repos"
        ],
        "de": [
          "2 km östlich des Ortszentrums: zwei Minuten mit dem Auto oder ein leichter Spaziergang von 20 Minuten",
          "Rechnen Sie mit einer Stunde oder mehr für die geführte Runde",
          "Seien Sie bereit, einem riesigen Parson-Chamäleon einen Insektensnack zu füttern",
          "Auch Nachtbesuche (30.000 Ar pro Person)",
          "Bringen Sie ein Picknick mit: Es gibt einen Pavillon und viel Rasen",
          "Leichtes Gehen – geeignet für unterschiedliche Mobilität",
          "Gut bei starkem Regen oder an einem Ruhetag"
        ],
        "mg": [
          "2 km atsinanan'ny afovoan-tanàna: roa minitra amin'ny fiara, na 20 minitra an-tongotra mora",
          "Adiny iray na mihoatra no maharitra ny fitsidihana miaraka amin'ny mpitari-dalana",
          "Miomàna hanome bibikely ho sakafon'ny tana lehibe Parson",
          "Misy fitsidihana amin'ny alina koa (30 000 Ar isan'olona)",
          "Mitondrà sakafo ho an'ny pique-nique: misy trano kely sy bozaka be",
          "Dia mora — mety amin'ny olona samihafa ny fahaizany mandeha",
          "Safidy tsara rehefa be orana na amin'ny andro fialan-tsasatra"
        ]
      },
      "entryFees": {
        "en": [
          {
            "for": "intl",
            "who": "Foreign visitor or resident",
            "price": "20,000 Ar"
          },
          {
            "for": "mg",
            "who": "Malagasy adult",
            "price": "2,000 Ar"
          },
          {
            "for": "mg",
            "who": "Malagasy student",
            "price": "1,000 Ar"
          },
          {
            "for": "all",
            "who": "Night visit",
            "price": "30,000 Ar"
          },
          {
            "for": "all",
            "who": "Picnic, per group, on top of entry (1–8 people to 50 or more)",
            "price": "3,000–12,000 Ar"
          },
          {
            "for": "all",
            "who": "Filming, with written permission, on top of entry",
            "price": "50,000 Ar"
          }
        ],
        "fr": [
          {
            "for": "intl",
            "who": "Visiteur étranger ou résident",
            "price": "20 000 Ar"
          },
          {
            "for": "mg",
            "who": "Malgache adulte",
            "price": "2 000 Ar"
          },
          {
            "for": "mg",
            "who": "Étudiant malgache",
            "price": "1 000 Ar"
          },
          {
            "for": "all",
            "who": "Visite de nuit",
            "price": "30 000 Ar"
          },
          {
            "for": "all",
            "who": "Pique-nique, par groupe, en plus de l’entrée (de 1–8 personnes à 50 et plus)",
            "price": "3 000–12 000 Ar"
          },
          {
            "for": "all",
            "who": "Tournage, avec autorisation écrite, en plus de l’entrée",
            "price": "50 000 Ar"
          }
        ],
        "de": [
          {
            "for": "intl",
            "who": "Ausländische Besucher oder Ansässige",
            "price": "20.000 Ar"
          },
          {
            "for": "mg",
            "who": "Madagassische Erwachsene",
            "price": "2.000 Ar"
          },
          {
            "for": "mg",
            "who": "Madagassische Studierende",
            "price": "1.000 Ar"
          },
          {
            "for": "all",
            "who": "Nachtbesuch",
            "price": "30.000 Ar"
          },
          {
            "for": "all",
            "who": "Picknick, pro Gruppe, zusätzlich zum Eintritt (1–8 Personen bis 50 und mehr)",
            "price": "3.000–12.000 Ar"
          },
          {
            "for": "all",
            "who": "Filmaufnahmen, mit schriftlicher Genehmigung, zusätzlich zum Eintritt",
            "price": "50.000 Ar"
          }
        ],
        "mg": [
          {
            "for": "intl",
            "who": "Mpitsidika vahiny na vahiny monina eto",
            "price": "20 000 Ar"
          },
          {
            "for": "mg",
            "who": "Malagasy olon-dehibe",
            "price": "2 000 Ar"
          },
          {
            "for": "mg",
            "who": "Mpianatra malagasy",
            "price": "1 000 Ar"
          },
          {
            "for": "all",
            "who": "Fitsidihana amin'ny alina",
            "price": "30 000 Ar"
          },
          {
            "for": "all",
            "who": "Pique-nique, isaky ny vondrona, fanampin'ny fidirana (olona 1–8 ka hatramin'ny 50 no mihoatra)",
            "price": "3 000–12 000 Ar"
          },
          {
            "for": "all",
            "who": "Fakana sary mihetsika, miaraka amin'ny fahazoan-dalana an-tsoratra, fanampin'ny fidirana",
            "price": "50 000 Ar"
          }
        ]
      },
      "gallery[].alt": {
        "en": [
          "Traveller's palms and a roofed shelter on a grassy hillside, Ranomafana Arboretum",
          "A stone table and bench on the lawn, looking out over the green hills of the valley, Ranomafana Arboretum",
          "A path between palms, past small labelled signs, Ranomafana Arboretum",
          "A shaded path through young trees, with a stone bench, Ranomafana Arboretum",
          "The “Famous and amazing trees” board, in Malagasy, English and French, beside a path, Ranomafana Arboretum",
          "Rows of young trees in a nursery, shaded by palm fronds, Ranomafana Arboretum",
          "Stone steps up to the green Arboretum building, Ranomafana Arboretum",
          "The painted Arboretum sign by the road, with a tree, a chameleon and phone numbers, Ranomafana Arboretum"
        ],
        "fr": [
          "Des arbres du voyageur et un abri couvert sur une colline herbeuse, arboretum de Ranomafana",
          "Une table et un banc de pierre sur la pelouse, face aux collines vertes de la vallée, arboretum de Ranomafana",
          "Un sentier entre les palmiers, le long de petits panneaux explicatifs, arboretum de Ranomafana",
          "Un sentier ombragé entre de jeunes arbres, avec un banc de pierre, arboretum de Ranomafana",
          "Le panneau « Arbres célèbres et étonnants », en malgache, anglais et français, au bord d’un sentier, arboretum de Ranomafana",
          "Des rangées de jeunes arbres en pépinière, à l’ombre de palmes, arboretum de Ranomafana",
          "Des marches de pierre montant vers le bâtiment vert de l’Arboretum, arboretum de Ranomafana",
          "L’enseigne peinte de l’Arboretum au bord de la route, avec un arbre, un caméléon et des numéros de téléphone, arboretum de Ranomafana"
        ],
        "de": [
          "Baum der Reisenden und ein überdachter Unterstand an einem grasbewachsenen Hang, Arboretum Ranomafana",
          "Ein Steintisch mit Bank auf dem Rasen, mit Blick auf die grünen Hügel des Tals, Arboretum Ranomafana",
          "Ein Weg zwischen Palmen, vorbei an kleinen Schildern, Arboretum Ranomafana",
          "Ein schattiger Weg zwischen jungen Bäumen, mit einer Steinbank, Arboretum Ranomafana",
          "Die Tafel „Berühmte und erstaunliche Bäume“, auf Madagassisch, Englisch und Französisch, an einem Weg, Arboretum Ranomafana",
          "Reihen junger Bäume in einer Baumschule, mit Palmwedeln beschattet, Arboretum Ranomafana",
          "Steinstufen hinauf zum grünen Arboretum-Gebäude, Arboretum Ranomafana",
          "Das bemalte Arboretum-Schild an der Straße, mit Baum, Chamäleon und Telefonnummern, Arboretum Ranomafana"
        ],
        "mg": [
          "Ravinala sy trano fialofana misy tafo eo amin'ny havoana feno ahitra, Arboretum Ranomafana",
          "Latabatra sy dabilio vato eo amin'ny bozaka, manatrika ny havoana maitson'ny lohasaha, Arboretum Ranomafana",
          "Lalana eo anelanelan'ny rofia, mandalo takelaka fanazavana kely, Arboretum Ranomafana",
          "Lalana alokaloka eo anelanelan'ny hazo tanora, misy dabilio vato, Arboretum Ranomafana",
          "Ny takelaka « Hazo malaza sy mahagaga », amin'ny teny malagasy, anglisy ary frantsay, eo amoron-dalana, Arboretum Ranomafana",
          "Zana-kazo milahatra ao amin'ny toeram-pambolena zana-kazo, alofan'ny ravin-drofia, Arboretum Ranomafana",
          "Tohatra vato miakatra mankany amin'ny tranon'ny Arboretum maitso, Arboretum Ranomafana",
          "Ny takelaka voaloko an'ny Arboretum eo amoron-dalana, misy hazo, tana ary laharana finday, Arboretum Ranomafana"
        ]
      }
    },
    "centre-valbio-tour": {
      "name": {
        "en": "Centre ValBio Research Campus Tour",
        "fr": "Visite du campus de recherche Centre ValBio",
        "de": "Führung durch den Forschungscampus Centre ValBio",
        "mg": "Fitsidihana ny foibem-pikarohana Centre ValBio"
      },
      "desc": {
        "en": "Guided tour of the research station near the park entrance, founded in 2003 by primatologist Dr Patricia Wright and run today by Malagasy and American researchers and staff — labs, ongoing lemur and reforestation projects, and the story of how the park came to be protected. The centre also hosts regular talks on its research.",
        "fr": "Visite guidée de la station de recherche près de l’entrée du parc, fondée en 2003 par la primatologue Patricia Wright et dirigée aujourd’hui par des chercheurs et des équipes malgaches et américains — laboratoires, projets en cours sur les lémuriens et le reboisement, et l’histoire de la protection du parc. Le centre organise aussi régulièrement des conférences sur ses recherches.",
        "de": "Führung durch die Forschungsstation nahe dem Parkeingang, 2003 von der Primatologin Dr. Patricia Wright gegründet und heute von madagassischen und amerikanischen Forschenden und Mitarbeitenden geführt – Labore, laufende Projekte zu Lemuren und Wiederaufforstung und die Geschichte, wie der Park unter Schutz kam. Das Zentrum veranstaltet auch regelmäßig Vorträge über seine Forschung.",
        "mg": "Fitsidihana miaraka amin'ny mpitari-dalana ny foibem-pikarohana akaikin'ny fidirana amin'ny valan-javaboahary, naorin'ny Dr Patricia Wright, manam-pahaizana momba ny gidro, tamin'ny 2003, ary tantanan'ny mpikaroka sy mpiasa malagasy sy amerikanina ankehitriny — laboratoara, tetikasa momba ny gidro sy ny fambolen-kazo, ary ny tantaran'ny nanaovana ny valan-javaboahary ho voaaro. Manao lahateny tsy tapaka momba ny fikarohany koa ny foibe."
      },
      "price": {
        "en": "Contact for visit rates",
        "fr": "Nous contacter pour les tarifs de visite",
        "de": "Preise für Besuche auf Anfrage",
        "mg": "Mifandraisa aminay momba ny saran'ny fitsidihana"
      },
      "duration": { "en": "1–2 hours", "fr": "1 à 2 heures", "de": "1–2 Stunden", "mg": "Adiny 1–2" },
      "tips": {
        "en": [
          "All visits must be arranged one (1) day in advance",
          "Ask about the research talks",
          "More on visiting at the Centre ValBio website"
        ],
        "fr": [
          "Toutes les visites se réservent un jour à l’avance",
          "Renseignez-vous sur les conférences",
          "Plus d’informations sur les visites sur le site du Centre ValBio"
        ],
        "de": [
          "Alle Besuche müssen einen Tag im Voraus vereinbart werden",
          "Nach den Forschungsvorträgen fragen",
          "Mehr zum Besuch auf der Website des Centre ValBio"
        ],
        "mg": [
          "Tsy maintsy alahatra iray andro mialoha ny fitsidihana rehetra",
          "Manontania momba ny lahateny momba ny fikarohana",
          "Fanazavana fanampiny ao amin'ny tranonkalan'ny Centre ValBio"
        ]
      }
    },
    "studio-olonala": {
      "desc": {
        "en": "Art studio and shop at the park entrance, and the public face of oloNala — Madagascar's first environmentally focused art residency, working with Malagasy artists on conservation themes. The building itself incorporates Zafimaniry woodwork.",
        "fr": "Atelier d’art et boutique à l’entrée du parc, et vitrine d’oloNala — la première résidence d’artistes de Madagascar consacrée à l’environnement, qui travaille avec des artistes malgaches sur les thèmes de la conservation. Le bâtiment intègre des boiseries zafimaniry.",
        "de": "Kunstatelier und Laden am Parkeingang und das öffentliche Gesicht von oloNala – Madagaskars erster Künstlerresidenz mit Umweltschwerpunkt, die mit madagassischen Kunstschaffenden zu Naturschutzthemen arbeitet. Das Gebäude selbst enthält Holzarbeiten der Zafimaniry.",
        "mg": "Atelier kanto sy fivarotana eo amin'ny fidirana amin'ny valan-javaboahary, ary tarehin'ny oloNala eo imason'ny besinimaro — ny toeram-ponenan'ny mpanakanto voalohany eto Madagasikara mifantoka amin'ny tontolo iainana, miara-miasa amin'ny mpanakanto malagasy momba ny fiarovana ny zava-boahary. Misy asa hazo zafimaniry ao amin'ilay trano mihitsy."
      },
      "price": {
        "en": "Free to browse",
        "fr": "Entrée libre",
        "de": "Stöbern kostenlos",
        "mg": "Maimaim-poana ny mijery"
      },
      "duration": { "en": "30–60 minutes", "fr": "30 à 60 minutes", "de": "30–60 Minuten", "mg": "30–60 minitra" },
      "tips": {
        "en": [
          "Original work and prints for sale",
          "Right by the park gate — easy to combine with a morning circuit"
        ],
        "fr": [
          "Œuvres originales et tirages en vente",
          "Juste à l’entrée du parc — facile à combiner avec un circuit du matin"
        ],
        "de": [
          "Originale und Drucke zu kaufen",
          "Direkt am Parktor – leicht mit einem Rundweg am Vormittag zu verbinden"
        ],
        "mg": [
          "Misy asa tany am-boalohany sy sary natonta amidy",
          "Eo akaikin'ny vavahadin'ny valan-javaboahary — mora ampiarahina amin'ny lalana maraina"
        ]
      },
      "gallery[].alt": {
        "en": [
          "The arched doorway of the oloNala Art Studio & Shop, in a wall painted to look like mossy stone",
          "A wall of framed wildlife paintings inside Studio oloNala",
          "Carved wooden plants on a striped wooden wall, beside framed paintings, at Studio oloNala",
          "An artist's worktable under the window at Studio oloNala",
          "A small gallery room hung with framed pictures at Studio oloNala",
          "An artist at the worktable at Studio oloNala, with a paint box, a long sketchbook and a white cat stretched out on the mat",
          "An artist painting a rocky gorge in watercolour in a sketchbook at Studio oloNala, with a cat resting beside the page"
        ],
        "fr": [
          "La porte en arc de l’oloNala Art Studio & Shop, dans un mur peint comme de la pierre moussue",
          "Un mur de peintures animalières encadrées dans le Studio oloNala",
          "Des plantes sculptées dans le bois sur un mur rayé, à côté de tableaux encadrés, au Studio oloNala",
          "La table de travail d’un artiste sous la fenêtre, au Studio oloNala",
          "Une petite salle d’exposition aux murs couverts de tableaux encadrés, au Studio oloNala",
          "Un artiste à la table de travail du Studio oloNala, avec une boîte d’aquarelle, un long carnet et un chat blanc allongé sur le tapis",
          "Un artiste peint à l’aquarelle une gorge rocheuse dans un carnet, au Studio oloNala, avec un chat couché à côté de la page"
        ],
        "de": [
          "Der Bogeneingang des oloNala Art Studio & Shop, in einer Wand, die wie bemooster Stein bemalt ist",
          "Eine Wand mit gerahmten Tierbildern im Studio oloNala",
          "Holzgeschnitzte Pflanzen an einer gestreiften Holzwand neben gerahmten Bildern, Studio oloNala",
          "Ein Arbeitstisch für Künstler unter dem Fenster im Studio oloNala",
          "Ein kleiner Ausstellungsraum mit gerahmten Bildern im Studio oloNala",
          "Am Arbeitstisch im Studio oloNala: Malkasten, ein langes Skizzenbuch und eine weiße Katze, ausgestreckt auf der Matte",
          "Aquarell einer Felsschlucht entsteht in einem Skizzenbuch im Studio oloNala, neben der Seite ruht eine Katze"
        ],
        "mg": [
          "Ny varavarana miendrika andohalambo an'ny oloNala Art Studio & Shop, amin'ny rindrina voaloko ho toy ny vato misy volon-ketsa",
          "Rindrina feno sary hosodoko misy biby, voafefy, ao anatin'ny Studio oloNala",
          "Zavamaniry voasokitra amin'ny hazo eo amin'ny rindrina hazo misy tsipika, eo akaikin'ny sary hosodoko voafefy, ao amin'ny Studio oloNala",
          "Latabatra fiasan'ny mpanakanto eo ambanin'ny varavarankely, ao amin'ny Studio oloNala",
          "Efitrano fampirantiana kely misy sary voafefy, ao amin'ny Studio oloNala",
          "Mpanakanto eo amin'ny latabatra fiasana ao amin'ny Studio oloNala, misy boaty loko, kahie lava ary saka fotsy mivelatra eo ambony tsihy",
          "Mpanakanto mandoko hantsana vato amin'ny loko rano ao anaty kahie, ao amin'ny Studio oloNala, misy saka mandry eo anilan'ny pejy"
        ]
      }
    },
    "famiova-weavers": {
      "name": {
        "en": "Famiova: Traditional Weavers",
        "fr": "Famiova : tisserandes traditionnelles",
        "de": "Famiova: traditionelle Weberinnen",
        "mg": "Famiova: mpanenona nentin-drazana"
      },
      "desc": {
        "en": "A women's weaving cooperative in the centre of Ranomafana village, in the old museum. At wooden hand looms, the weavers turn cotton, silk, sisal and raffia into scarves and cloth in the Malagasy weaving tradition, and you can watch them work and buy straight from the cooperative. Famiova means “transformation”: of raw fibre into cloth, and of the lives of the women who weave it. The shop also sells Ranomafana tote bags, baskets, leather sandals, honey and handmade soap.",
        "fr": "Une coopérative de tisserandes au cœur du village de Ranomafana, dans l’ancien musée. Sur des métiers à tisser en bois, les tisserandes transforment le coton, la soie, le sisal et le raphia en écharpes et en étoffes selon la tradition malgache du tissage ; on peut les regarder travailler et acheter directement à la coopérative. Famiova signifie « transformation » : celle de la fibre brute en tissu, et celle de la vie des femmes qui le tissent. La boutique vend aussi des sacs en toile Ranomafana, des paniers, des sandales en cuir, du miel et du savon artisanal.",
        "de": "Eine Webkooperative von Frauen mitten im Ort Ranomafana, im alten Museum. An hölzernen Handwebstühlen verarbeiten die Weberinnen Baumwolle, Seide, Sisal und Raffia zu Schals und Stoffen in madagassischer Webtradition; man kann ihnen bei der Arbeit zusehen und direkt bei der Kooperative kaufen. Famiova bedeutet „Wandel“: von der Rohfaser zum Stoff und im Leben der Frauen, die ihn weben. Der Laden verkauft außerdem Ranomafana-Stofftaschen, Körbe, Ledersandalen, Honig und handgemachte Seife.",
        "mg": "Koperativan'ny vehivavy mpanenona eo afovoan'ny tanànan'i Ranomafana, ao amin'ny tranom-bakoka taloha. Amin'ny tenona hazo, ny mpanenona dia manova ny landihazo, ny landy, ny sisal ary ny rafia ho lamba sy salovana araka ny fomban-drazana malagasy amin'ny fanenonana; afaka mijery azy ireo miasa ianao ary mividy mivantana amin'ny koperativa. Ny hoe Famiova dia midika hoe “fiovana”: ny fibra manta lasa lamba, ary ny fiainan'ny vehivavy manenona azy. Mivarotra kitapo lamba Ranomafana, harona, kapa hoditra, tantely ary savony vita tanana koa ny fivarotana."
      },
      "price": {
        "en": "Free to browse",
        "fr": "Entrée libre",
        "de": "Stöbern kostenlos",
        "mg": "Maimaim-poana ny mijery"
      },
      "duration": { "en": "30–60 minutes", "fr": "30 à 60 minutes", "de": "30–60 Minuten", "mg": "30–60 minitra" },
      "tips": {
        "en": [
          "Scarves can be woven to order (material, style, colour): ask well ahead",
          "Scarves have sold for around 50,000 Ar — ask for today's prices",
          "Ask before photographing the weavers",
          "Bring small Ariary notes"
        ],
        "fr": [
          "Les écharpes peuvent être tissées sur commande (matière, style, couleur) : demandez bien à l’avance",
          "Les écharpes se sont vendues autour de 50 000 Ar — demandez les prix du moment",
          "Demandez avant de photographier les tisserandes",
          "Prévoyez des petites coupures en ariary"
        ],
        "de": [
          "Schals werden auch auf Bestellung gewebt (Material, Stil, Farbe): frühzeitig fragen",
          "Schals kosteten zuletzt etwa 50.000 Ar – nach den aktuellen Preisen fragen",
          "Vor dem Fotografieren der Weberinnen fragen",
          "Kleine Ariary-Scheine mitbringen"
        ],
        "mg": [
          "Azo kafarana ny salovana (fitaovana, endrika, loko): mangataha mialoha be",
          "Manodidina ny 50 000 Ar ny salovana teo aloha — anontanio ny vidiny ankehitriny",
          "Mangataha alalana alohan'ny haka sary ny mpanenona",
          "Mitondrà vola ariary madinika"
        ]
      },
      "gallery[].alt": {
        "en": [
          "A Famiova weaver at a wooden hand loom strung with turquoise and maroon stripes, in front of shelves of woven scarves and bags",
          "A Famiova weaver passing the thread through the warp, with scarves hanging on the shelves behind her",
          "A loom strung with black, pink and green thread, facing the shop's tote bags, sandals, baskets and woven bags",
          "Handmade soaps and embroidered pieces in woven baskets on a table, under a wall of striped scarves, at Famiova",
          "Soa Be honey and rosemary soaps in a woven basket, for sale at Famiova",
          "Three bottles of niaouli honey on a wooden shelf, for sale at Famiova"
        ],
        "fr": [
          "Une tisserande de Famiova à un métier à tisser en bois tendu de rayures turquoise et bordeaux, devant des étagères d’écharpes et de sacs tissés",
          "Une tisserande de Famiova passe le fil dans la chaîne, avec des écharpes suspendues aux étagères derrière elle",
          "Un métier à tisser tendu de fils noirs, roses et verts, face aux sacs en toile, sandales, paniers et sacs tissés de la boutique",
          "Savons artisanaux et pièces brodées dans des paniers tressés sur une table, sous un mur d’écharpes rayées, chez Famiova",
          "Savons Soa Be au miel et au romarin dans un panier tressé, en vente chez Famiova",
          "Trois bouteilles de miel de niaouli sur une étagère en bois, en vente chez Famiova"
        ],
        "de": [
          "Eine Weberin von Famiova an einem hölzernen Handwebstuhl mit türkisen und weinroten Streifen, vor Regalen mit gewebten Schals und Taschen",
          "Eine Weberin von Famiova führt den Faden durch die Kette, hinter ihr Schals in den Regalen",
          "Ein Webstuhl mit schwarzen, rosa und grünen Fäden, gegenüber den Stofftaschen, Sandalen, Körben und gewebten Taschen des Ladens",
          "Handgemachte Seifen und Stickereien in geflochtenen Körben auf einem Tisch, unter einer Wand gestreifter Schals, bei Famiova",
          "Honig- und Rosmarinseifen von Soa Be in einem geflochtenen Korb, zu kaufen bei Famiova",
          "Drei Flaschen Niaouli-Honig auf einem Holzbrett, zu kaufen bei Famiova"
        ],
        "mg": [
          "Mpanenona ao amin'ny Famiova eo amin'ny tenona hazo misy tsipika manga sy mena matroka, eo anoloan'ny talantalana feno salovana sy kitapo tenona",
          "Mpanenona ao amin'ny Famiova mampiditra ny kofehy amin'ny tenona, misy salovana mihantona eo amin'ny talantalana ao aoriany",
          "Tenona misy kofehy mainty, mavokely ary maitso, manatrika ny kitapo lamba, kapa, harona ary kitapo tenona ao amin'ny fivarotana",
          "Savony vita tanana sy asa-peta-kofehy anaty harona tenona eo ambony latabatra, eo ambanin'ny rindrina feno salovana misy tsipika, ao amin'ny Famiova",
          "Savony Soa Be misy tantely sy romarin anaty harona tenona, amidy ao amin'ny Famiova",
          "Tavoahangy telo misy tantely niaouli eo ambony talantalana hazo, amidy ao amin'ny Famiova"
        ]
      }
    },
    "park-entrance-craft-shop": {
      "name": {
        "en": "Park Entrance Craft Shop",
        "fr": "Boutique d’artisanat de l’entrée du parc",
        "de": "Kunsthandwerksladen am Parkeingang",
        "mg": "Fivarotana asa-tanana eo am-pidirana amin'ny valan-javaboahary"
      },
      "desc": {
        "en": "A small local shop by the park entrance, selling Malagasy vanilla, jars of honey, polished stones, woven bags and baskets, and lemur paintings.",
        "fr": "Une petite boutique locale à l’entrée du parc, qui vend de la vanille de Madagascar, des pots de miel, des pierres polies, des sacs et paniers tressés et des peintures de lémuriens.",
        "de": "Ein kleiner einheimischer Laden am Parkeingang mit madagassischer Vanille, Honig im Glas, polierten Steinen, geflochtenen Taschen und Körben und Lemurenbildern.",
        "mg": "Fivarotana kely eo an-toerana, eo am-pidirana amin'ny valan-javaboahary, mivarotra lavanila malagasy, tantely anaty siny kely, vato voadio sy mamirapiratra, kitapo sy harona tenona, ary sary hosodoko misy gidro."
      },
      "price": {
        "en": "Free to browse",
        "fr": "Entrée libre",
        "de": "Stöbern kostenlos",
        "mg": "Maimaim-poana ny mijery"
      },
      "duration": {
        "en": "15–30 minutes",
        "fr": "15 à 30 minutes",
        "de": "15–30 Minuten",
        "mg": "15–30 minitra"
      },
      "tips": {
        "en": [
          "Right by the park entrance — easy to combine with a circuit and a visit to Studio oloNala",
          "Bring small Ariary notes"
        ],
        "fr": [
          "Juste à l’entrée du parc — facile à combiner avec un circuit et une visite du Studio oloNala",
          "Prévoyez des petites coupures en ariary"
        ],
        "de": [
          "Direkt am Parkeingang – leicht mit einem Rundweg und einem Besuch im Studio oloNala zu verbinden",
          "Kleine Ariary-Scheine mitbringen"
        ],
        "mg": [
          "Eo akaikin'ny fidirana amin'ny valan-javaboahary — mora ampiarahina amin'ny lalana iray sy fitsidihana ny Studio oloNala",
          "Mitondrà vola ariary madinika"
        ]
      },
      "gallery[].alt": {
        "en": [
          "Vanilla, jars of honey, polished stones and woven bags for sale at the craft shop by the park entrance",
          "The open front of the craft shop by the park entrance, with the shopkeeper by the door"
        ],
        "fr": [
          "Vanille, pots de miel, pierres polies et sacs tressés en vente à la boutique d’artisanat de l’entrée du parc",
          "La devanture ouverte de la boutique d’artisanat de l’entrée du parc, avec la vendeuse près de la porte"
        ],
        "de": [
          "Vanille, Honig im Glas, polierte Steine und geflochtene Taschen im Kunsthandwerksladen am Parkeingang",
          "Die offene Front des Kunsthandwerksladens am Parkeingang, mit der Verkäuferin an der Tür"
        ],
        "mg": [
          "Lavanila, tantely anaty siny kely, vato voadio ary kitapo tenona amidy ao amin'ny fivarotana asa-tanana eo am-pidirana amin'ny valan-javaboahary",
          "Ny tavan'ny fivarotana asa-tanana misokatra eo am-pidirana amin'ny valan-javaboahary, miaraka amin'ny mpivarotra eo akaikin'ny varavarana"
        ]
      }
    },
    "voi-ambohimagneva": {
      "name": {
        "en": "Ambohimagneva Community Reserve",
        "fr": "Réserve communautaire d’Ambohimagneva",
        "de": "Gemeindereservat Ambohimagneva",
        "mg": "Tahirin'ny fiaraha-monina Ambohimagneva"
      },
      "desc": {
        "en": "A 75-hectare reserve bordering the national park, run by the local community association, VOI An-tsaha Magneva Miray, under Madagascar's community forest-management law, GELOSE. Its guides are certified by Madagascar National Parks, and it has research links to Centre ValBio. Trails and a river waterfall are open to visitors. Visitor fees go directly to the village and the people who live there.",
        "fr": "Une réserve de 75 hectares gérée par la communauté, en bordure du parc national, administrée par le VOI An-tsaha Magneva Miray dans le cadre de la loi malgache GELOSE, avec des guides agréés par MNP et des recherches menées avec le Centre ValBio. Des sentiers et une cascade sur la rivière sont ouverts aux visiteurs. Les droits payés par les visiteurs vont directement au village et à ses habitants.",
        "de": "Ein 75 Hektar großes, von der Gemeinde verwaltetes Reservat am Rand des Nationalparks, geführt vom Gemeindeverein VOI An-tsaha Magneva Miray nach Madagaskars GELOSE-Gesetz, mit von MNP zertifizierten Guides und Forschungszusammenarbeit mit dem Centre ValBio. Wege und ein Wasserfall am Fluss sind für Besucher geöffnet. Die Besuchergebühren gehen direkt an das Dorf und seine Bewohner.",
        "mg": "Tahiry 75 hektara tantanan'ny fiaraha-monina, mifanila amin'ny valan-javaboahary, tantanan'ny VOI An-tsaha Magneva Miray araka ny lalàna GELOSE eto Madagasikara, misy mpitari-dalana nahazo fahazoan-dalana avy amin'ny MNP ary fiaraha-miasa amin'ny Centre ValBio amin'ny fikarohana. Misokatra ho an'ny mpitsidika ny lalana sy riandrano iray eo amin'ny renirano. Mankany amin'ny tanàna sy ny mponina ao aminy mivantana ny saran'ny mpitsidika."
      },
      "price": {
        "en": "Entry 35,000 Ar per person (Malagasy visitors 2,000 Ar), plus a guide from 35,000 Ar per group of 1–4",
        "fr": "Entrée 35 000 Ar par personne (visiteurs malgaches 2 000 Ar), plus un guide à partir de 35 000 Ar par groupe de 1 à 4",
        "de": "Eintritt 35.000 Ar pro Person (madagassische Besucher 2.000 Ar), dazu ein Guide ab 35.000 Ar pro Gruppe von 1–4",
        "mg": "Fidirana 35 000 Ar isan'olona (mpitsidika malagasy 2 000 Ar), miampy mpitari-dalana manomboka amin'ny 35 000 Ar isaky ny vondrona olona 1–4"
      },
      "entryFees": {
        "en": [
          {
            "for": "intl",
            "who": "Foreign visitor, day or night",
            "price": "35,000 Ar"
          },
          {
            "for": "mg",
            "who": "Malagasy visitor, day or night",
            "price": "2,000 Ar"
          },
          {
            "for": "mg",
            "who": "Malagasy student, day / night",
            "price": "1,500 / 5,000 Ar"
          },
          {
            "for": "intl",
            "who": "Foreign researcher",
            "price": "25,000 Ar"
          },
          {
            "for": "mg",
            "who": "Malagasy researcher",
            "price": "12,000 Ar"
          },
          {
            "for": "all",
            "who": "Filming, per day",
            "price": "100,000 Ar"
          }
        ],
        "fr": [
          {
            "for": "intl",
            "who": "Visiteur étranger, de jour ou de nuit",
            "price": "35 000 Ar"
          },
          {
            "for": "mg",
            "who": "Visiteur malgache, de jour ou de nuit",
            "price": "2 000 Ar"
          },
          {
            "for": "mg",
            "who": "Étudiant malgache, jour / nuit",
            "price": "1 500 / 5 000 Ar"
          },
          {
            "for": "intl",
            "who": "Chercheur étranger",
            "price": "25 000 Ar"
          },
          {
            "for": "mg",
            "who": "Chercheur malgache",
            "price": "12 000 Ar"
          },
          {
            "for": "all",
            "who": "Tournage, par jour",
            "price": "100 000 Ar"
          }
        ],
        "de": [
          {
            "for": "intl",
            "who": "Ausländische Besucher, tags oder nachts",
            "price": "35.000 Ar"
          },
          {
            "for": "mg",
            "who": "Madagassische Besucher, tags oder nachts",
            "price": "2.000 Ar"
          },
          {
            "for": "mg",
            "who": "Madagassische Studierende, Tag / Nacht",
            "price": "1.500 / 5.000 Ar"
          },
          {
            "for": "intl",
            "who": "Ausländische Forschende",
            "price": "25.000 Ar"
          },
          {
            "for": "mg",
            "who": "Madagassische Forschende",
            "price": "12.000 Ar"
          },
          {
            "for": "all",
            "who": "Filmaufnahmen, pro Tag",
            "price": "100.000 Ar"
          }
        ],
        "mg": [
          {
            "for": "intl",
            "who": "Mpitsidika vahiny, atoandro na alina",
            "price": "35 000 Ar"
          },
          {
            "for": "mg",
            "who": "Mpitsidika malagasy, atoandro na alina",
            "price": "2 000 Ar"
          },
          {
            "for": "mg",
            "who": "Mpianatra malagasy, atoandro / alina",
            "price": "1 500 / 5 000 Ar"
          },
          {
            "for": "intl",
            "who": "Mpikaroka vahiny",
            "price": "25 000 Ar"
          },
          {
            "for": "mg",
            "who": "Mpikaroka malagasy",
            "price": "12 000 Ar"
          },
          {
            "for": "all",
            "who": "Fakana sary mihetsika, isan'andro",
            "price": "100 000 Ar"
          }
        ]
      },
      "guideFees": {
        "en": [
          {
            "for": "all",
            "walk": "Picnic circuit · 2 hours",
            "price": "40,000 Ar"
          },
          {
            "for": "all",
            "walk": "Cascade–EVA circuit · 3 hours",
            "price": "60,000 Ar"
          },
          {
            "for": "all",
            "walk": "Lemur circuit · 4 hours",
            "price": "75,000 Ar"
          },
          {
            "for": "all",
            "walk": "Varicia circuit · 5 hours",
            "price": "90,000 Ar"
          },
          {
            "for": "all",
            "walk": "Tracking circuit",
            "price": "150,000 Ar"
          },
          {
            "for": "all",
            "walk": "Night circuit",
            "price": "35,000 Ar"
          },
          {
            "for": "mg",
            "walk": "Malagasy students and researchers, day / night",
            "price": "15,000 / 20,000 Ar"
          }
        ],
        "fr": [
          {
            "for": "all",
            "walk": "Circuit Picnic · 2 heures",
            "price": "40 000 Ar"
          },
          {
            "for": "all",
            "walk": "Circuit Cascade–EVA · 3 heures",
            "price": "60 000 Ar"
          },
          {
            "for": "all",
            "walk": "Circuit des lémuriens · 4 heures",
            "price": "75 000 Ar"
          },
          {
            "for": "all",
            "walk": "Circuit Varicia · 5 heures",
            "price": "90 000 Ar"
          },
          {
            "for": "all",
            "walk": "Circuit de pistage",
            "price": "150 000 Ar"
          },
          {
            "for": "all",
            "walk": "Circuit de nuit",
            "price": "35 000 Ar"
          },
          {
            "for": "mg",
            "walk": "Étudiants et chercheurs malgaches, jour / nuit",
            "price": "15 000 / 20 000 Ar"
          }
        ],
        "de": [
          {
            "for": "all",
            "walk": "Rundweg Picnic · 2 Stunden",
            "price": "40.000 Ar"
          },
          {
            "for": "all",
            "walk": "Rundweg Cascade–EVA · 3 Stunden",
            "price": "60.000 Ar"
          },
          {
            "for": "all",
            "walk": "Lemuren-Rundweg · 4 Stunden",
            "price": "75.000 Ar"
          },
          {
            "for": "all",
            "walk": "Rundweg Varicia · 5 Stunden",
            "price": "90.000 Ar"
          },
          {
            "for": "all",
            "walk": "Spurensuche-Rundweg",
            "price": "150.000 Ar"
          },
          {
            "for": "all",
            "walk": "Nacht-Rundweg",
            "price": "35.000 Ar"
          },
          {
            "for": "mg",
            "walk": "Madagassische Studierende und Forschende, Tag / Nacht",
            "price": "15.000 / 20.000 Ar"
          }
        ],
        "mg": [
          {
            "for": "all",
            "walk": "Lalana Picnic · 2 ora",
            "price": "40 000 Ar"
          },
          {
            "for": "all",
            "walk": "Lalana Cascade–EVA · 3 ora",
            "price": "60 000 Ar"
          },
          {
            "for": "all",
            "walk": "Lalana Varika · 4 ora",
            "price": "75 000 Ar"
          },
          {
            "for": "all",
            "walk": "Lalana Varicia · 5 ora",
            "price": "90 000 Ar"
          },
          {
            "for": "all",
            "walk": "Lalana fanarahan-dia",
            "price": "150 000 Ar"
          },
          {
            "for": "all",
            "walk": "Lalana alina",
            "price": "35 000 Ar"
          },
          {
            "for": "mg",
            "walk": "Mpianatra sy mpikaroka malagasy, atoandro / alina",
            "price": "15 000 / 20 000 Ar"
          }
        ]
      },
      "duration": { "en": "Half day", "fr": "Une demi-journée", "de": "Halber Tag", "mg": "Antsasak'andro" },
      "tips": {
        "en": [
          "Access on foot, roughly 3 km from town",
          "Contact them before you go"
        ],
        "fr": [
          "Accès à pied, à environ 3 km du village",
          "Prenez contact avant de venir"
        ],
        "de": [
          "Zu Fuß erreichbar, etwa 3 km vom Ort",
          "Vorher Kontakt aufnehmen"
        ],
        "mg": [
          "Azo andehanana an-tongotra, 3 km eo ho eo miala ny tanàna",
          "Mifandraisa mialoha"
        ]
      },
      "gallery[].alt": {
        "en": [
          "Tall waterfall inside Ambohimagneva Community Reserve",
          "A large boa crossing a muddy path at Ambohimagneva Community Reserve",
          "A visitor with arms outstretched in front of a waterfall at Ambohimagneva Community Reserve",
          "Mossy leaf-tailed gecko camouflaged on a branch at Ambohimagneva Community Reserve",
          "A mossy cascade spilling into a forest pool at Ambohimagneva Community Reserve",
          "A large pink-and-orange moth with eyespots, resting on moss at Ambohimagneva Community Reserve",
          "View over the valley near Ambohimagneva Community Reserve",
          "Several tree frogs resting together on a branch in front of the waterfall at Ambohimagneva Community Reserve",
          "A red, white-spotted longhorn beetle on a broken stem at Ambohimagneva Community Reserve",
          "Guide Adrien on the boardwalk trail at Ambohimagneva Community Reserve",
          "A group in “Cascade Ambohimagneva” T-shirts beside a waterfall at Ambohimagneva Community Reserve",
          "A brown mantis on a visitor's hand at Ambohimagneva Community Reserve",
          "A small freshwater crab on a wet rock at Ambohimagneva Community Reserve"
        ],
        "fr": [
          "Une haute cascade dans la réserve communautaire d’Ambohimagneva",
          "Un grand boa traverse un sentier boueux dans la réserve communautaire d’Ambohimagneva",
          "Une personne, bras grands ouverts, devant une cascade dans la réserve communautaire d’Ambohimagneva",
          "Un uroplate de Sikora camouflé sur une branche, réserve communautaire d’Ambohimagneva",
          "Une cascade moussue qui se déverse dans un bassin en forêt, réserve communautaire d’Ambohimagneva",
          "Un grand papillon de nuit rose et orangé, à ocelles, posé sur la mousse dans la réserve communautaire d’Ambohimagneva",
          "Vue sur la vallée près de la réserve communautaire d’Ambohimagneva",
          "Plusieurs rainettes qui se reposent ensemble sur une branche devant la cascade, dans la réserve communautaire d’Ambohimagneva",
          "Un longicorne rouge tacheté de blanc sur une tige cassée, réserve communautaire d’Ambohimagneva",
          "Le guide Adrien sur la passerelle du sentier de la réserve communautaire d’Ambohimagneva",
          "Un groupe en t-shirts « Cascade Ambohimagneva » près d’une cascade, réserve communautaire d’Ambohimagneva",
          "Une mante brune sur la main d’un visiteur, réserve communautaire d’Ambohimagneva",
          "Un petit crabe d’eau douce sur un rocher mouillé, réserve communautaire d’Ambohimagneva"
        ],
        "de": [
          "Hoher Wasserfall im Gemeindereservat Ambohimagneva",
          "Eine große Boa überquert einen schlammigen Pfad, Gemeindereservat Ambohimagneva",
          "Eine Person mit ausgebreiteten Armen vor einem Wasserfall, Gemeindereservat Ambohimagneva",
          "Moosiger Plattschwanzgecko, getarnt auf einem Ast, Gemeindereservat Ambohimagneva",
          "Eine moosige Kaskade ergießt sich in ein Waldbecken, Gemeindereservat Ambohimagneva",
          "Ein großer rosa-orangefarbener Nachtfalter mit Augenflecken auf Moos, Gemeindereservat Ambohimagneva",
          "Blick über das Tal beim Gemeindereservat Ambohimagneva",
          "Mehrere Laubfrösche ruhen gemeinsam auf einem Zweig vor dem Wasserfall, Gemeindereservat Ambohimagneva",
          "Ein roter, weiß gefleckter Bockkäfer auf einem abgebrochenen Stängel, Gemeindereservat Ambohimagneva",
          "Guide Adrien auf dem Bohlenweg im Gemeindereservat Ambohimagneva",
          "Eine Gruppe in „Cascade Ambohimagneva“-T-Shirts an einem Wasserfall, Gemeindereservat Ambohimagneva",
          "Eine braune Gottesanbeterin auf der Hand eines Besuchers, Gemeindereservat Ambohimagneva",
          "Eine kleine Süßwasserkrabbe auf einem nassen Felsen, Gemeindereservat Ambohimagneva"
        ],
        "mg": [
          "Riandrano avo ao anatin'ny tahiry Ambohimagneva",
          "Do lehibe miampita lalana feno fotaka ao Ambohimagneva",
          "Mpitsidika manitatra ny sandriny eo anoloan'ny riandrano iray ao Ambohimagneva",
          "Androngo rambo ravina (Uroplatus sikorae) miafina eo amin'ny sampan-kazo, Ambohimagneva",
          "Riandrano misy volon-ketsa milatsaka ao anaty dobo an'ala, Ambohimagneva",
          "Lolo lehibe mavokely sy volom-boasary misy pentina toy ny maso, mipetraka eo amin'ny volon-ketsa, Ambohimagneva",
          "Fijery ny lohasaha akaikin'ny Ambohimagneva",
          "Sahona maromaro mipetraka miaraka eo amin'ny sampan-kazo eo anoloan'ny riandrano, ao amin'ny Ambohimagneva",
          "Voangory mena misy pentina fotsy sy tsamatsama lava, eo amin'ny tahon-kazo tapaka, Ambohimagneva",
          "Adrien, mpitari-dalana, eo amin'ny tetezana hazo ao Ambohimagneva",
          "Vondron'olona manao akanjo “Cascade Ambohimagneva” eo akaikin'ny riandrano iray, Ambohimagneva",
          "Bibikely mante volontany eo amin'ny tanan'ny mpitsidika, Ambohimagneva",
          "Foza kely an-dranomamy eo amin'ny vato mando, Ambohimagneva"
        ]
      }
    }
  },
  "itineraries": {
    "one-day-highlights": {
      "badge": {
        "en": "1-day highlights",
        "fr": "L’essentiel en 1 jour",
        "de": "Höhepunkte an 1 Tag",
        "mg": "Ny tsara indrindra ao anatin'ny andro 1"
      },
      "title": {
        "en": "Rainforest & Thermal Bath Day",
        "fr": "Forêt tropicale et bain thermal",
        "de": "Regenwald und Thermalbad an einem Tag",
        "mg": "Ala mando sy fandroana rano mafana"
      },
      "level": { "en": "Easy", "fr": "Facile", "de": "Leicht", "mg": "Mora" },
      "bestFor": {
        "en": "First visit, tight schedule, RN25 road-trippers",
        "fr": "Première visite, emploi du temps serré, voyageurs de la RN25",
        "de": "Erster Besuch, knapper Zeitplan, Reisende auf der RN25",
        "mg": "Fitsidihana voalohany, fotoana fohy, mpandeha amin'ny RN25"
      },
      "parkTicket": { "en": "Yes", "fr": "Oui", "de": "Ja", "mg": "Eny" },
      "desc": {
        "en": "The classic single day: mid-morning lemur tracking on the Talatakely circuit, lunch in the village, and an afternoon soak in the thermal pool.",
        "fr": "La journée classique : à la recherche des lémuriens en milieu de matinée sur le circuit Talatakely, déjeuner au village et bain dans la piscine thermale l’après-midi.",
        "de": "Der klassische Tag: am Vormittag Lemuren auf dem Talatakely-Rundweg suchen, Mittagessen im Ort und am Nachmittag ein Bad im Thermalbecken.",
        "mg": "Ilay andro iray mahazatra: mitady gidro amin'ny antoandro maraina eo amin'ny lalana Talatakely, misakafo antoandro ao an-tanàna, ary milomano ao amin'ny dobo rano mafana amin'ny tolakandro."
      },
      "stops": {
        "en": [
          "08:00 — Talatakely circuit with a certified guide (book the night before; the park opens at 07:00)",
          "12:30 — Lunch at Chez Gaspard or the park entrance restaurant",
          "14:30 — Station Thermale public pool",
          "18:30 — Optional night walk, on the forest edge or with the community guides of VOI Mitsinjo Reserve (arrange it ahead; you need a car)"
        ],
        "fr": [
          "08:00 — Circuit Talatakely avec un guide agréé (réservez la veille ; le parc ouvre à 07:00)",
          "12:30 — Déjeuner chez Gaspard ou au restaurant de l’entrée du parc",
          "14:30 — Piscine publique de la Station Thermale",
          "18:30 — En option, balade nocturne en lisière de forêt ou avec les guides communautaires de la réserve VOI Mitsinjo (à réserver ; il faut une voiture)"
        ],
        "de": [
          "08:00 — Talatakely-Rundweg mit einem zertifizierten Guide (am Vorabend buchen; der Park öffnet um 07:00)",
          "12:30 — Mittagessen bei Chez Gaspard oder im Restaurant am Parkeingang",
          "14:30 — Öffentliches Becken der Station Thermale",
          "18:30 — Optional: Nachtwanderung am Waldrand oder mit den Gemeinde-Guides des Reservats VOI Mitsinjo (vorher vereinbaren; Auto nötig)"
        ],
        "mg": [
          "08:00 — Lalana Talatakely miaraka amin'ny mpitari-dalana nahazo fahazoan-dalana (mamandriha ny alina teo aloha; misokatra amin'ny 07:00 ny valan-javaboahary)",
          "12:30 — Sakafo antoandro ao Chez Gaspard na ao amin'ny trano fisakafoana eo am-bavahadin'ny valan-javaboahary",
          "14:30 — Dobo ho an'ny besinimaro ao amin'ny Station Thermale",
          "18:30 — Raha tianao, fitsangatsanganana amin'ny alina eo amin'ny sisin'ala na miaraka amin'ny mpitari-dalana ao amin'ny tahiry VOI Mitsinjo (alaharo mialoha; ilaina ny fiara)"
        ]
      }
    },
    "two-day-classic": {
      "badge": {
        "en": "2-day classic",
        "fr": "Le classique en 2 jours",
        "de": "Klassiker in 2 Tagen",
        "mg": "Ny mahazatra ao anatin'ny andro 2"
      },
      "title": {
        "en": "Ranomafana in Two (2) Days",
        "fr": "Ranomafana en deux (2) jours",
        "de": "Ranomafana in zwei (2) Tagen",
        "mg": "Ranomafana ao anatin'ny andro roa (2)"
      },
      "level": { "en": "Moderate", "fr": "Modéré", "de": "Mittel", "mg": "Antonony" },
      "bestFor": {
        "en": "Most visitors — the recommended minimum stay",
        "fr": "La plupart des visiteurs — la durée minimale conseillée",
        "de": "Die meisten Besucher – der empfohlene Mindestaufenthalt",
        "mg": "Ny ankamaroan'ny mpitsidika — ny faharetana kely indrindra atoro"
      },
      "parkTicket": {
        "en": "Yes, both days",
        "fr": "Oui, les deux (2) jours",
        "de": "Ja, an beiden Tagen",
        "mg": "Eny, andro roa (2)"
      },
      "desc": {
        "en": "One (1) short circuit and one (1) deeper into primary forest, then an afternoon in a reserve run by its own village, with the arboretum, a night walk and the thermal springs around them.",
        "fr": "Un (1) circuit court et un (1) autre plus loin dans la forêt primaire, puis un après-midi dans une réserve gérée par son village, avec aussi l’arboretum, une balade nocturne et les sources thermales.",
        "de": "Ein (1) kurzer Rundweg und einer (1) tiefer in den Primärwald, danach ein Nachmittag in einem vom Dorf geführten Reservat, dazu das Arboretum, eine Nachtwanderung und die Thermalquellen.",
        "mg": "Lalana fohy iray (1) sy lalana iray (1) miditra lalina kokoa ao amin'ny ala voalohany, avy eo tolakandro ao amin'ny tahiry tantanan'ny fokonolona, miaraka amin'ny arboretum, fitsangatsanganana amin'ny alina ary loharano mafana."
      },
      "stops": {
        "en": [
          "Day 1 am — Talatakely circuit",
          "Day 1 pm — Ranomafana Arboretum",
          "Day 1 evening — Guided night walk",
          "Day 2 morning — Vatoharanana circuit into primary forest (3–4 hrs)",
          "Day 2 afternoon — VOI Mitsinjo Reserve with a community guide: the twin waterfall is a 30-minute walk from Ambatolahy village, near the park entrance (call ahead)",
          "Day 2 evening — A soak in Hotel Thermal’s hot-spring pools (book ahead), then dinner at Grenat or Setam Lodge"
        ],
        "fr": [
          "Jour 1, matin — Circuit Talatakely",
          "Jour 1, après-midi — Arboretum de Ranomafana",
          "Jour 1, soir — Balade nocturne guidée",
          "Jour 2, matin — Circuit Vatoharanana dans la forêt primaire (3 à 4 h)",
          "Jour 2, après-midi — Réserve VOI Mitsinjo avec un guide de la communauté : la double cascade est à 30 minutes à pied du village d’Ambatolahy, près de l’entrée du parc (appelez avant)",
          "Jour 2, soir — Bain dans les bassins thermaux de l’Hôtel Thermal (sur réservation), puis dîner au Grenat ou au Setam Lodge"
        ],
        "de": [
          "Tag 1 vormittags — Talatakely-Rundweg",
          "Tag 1 nachmittags — Arboretum Ranomafana",
          "Tag 1 abends — Geführte Nachtwanderung",
          "Tag 2 vormittags — Vatoharanana-Rundweg in den Primärwald (3–4 Std.)",
          "Tag 2 nachmittags — Reservat VOI Mitsinjo mit einem Gemeinde-Guide: Der Zwillingswasserfall liegt 30 Minuten zu Fuß vom Dorf Ambatolahy, nahe dem Parkeingang (vorher anrufen)",
          "Tag 2 abends — Bad in den Thermalbecken des Hotel Thermal (vorher buchen), dann Abendessen im Grenat oder in der Setam Lodge"
        ],
        "mg": [
          "Andro 1 maraina — Lalana Talatakely",
          "Andro 1 tolakandro — Arboretum Ranomafana",
          "Andro 1 hariva — Fitsangatsanganana amin'ny alina miaraka amin'ny mpitari-dalana",
          "Andro 2 maraina — Lalana Vatoharanana ao amin'ny ala voalohany (adiny 3–4)",
          "Andro 2 tolakandro — Tahiry VOI Mitsinjo miaraka amin'ny mpitari-dalana ao an-toerana: 30 minitra an-tongotra avy ao an-tanànan'Ambatolahy, akaikin'ny fidirana amin'ny valan-javaboahary, ny riandrano kambana (miantsoa mialoha)",
          "Andro 2 hariva — Fandroana ao amin'ny dobo rano mafana ao amin'ny Hotel Thermal (mamandriha mialoha), avy eo sakafo hariva ao Grenat na Setam Lodge"
        ]
      }
    },
    "three-day-deep": {
      "badge": {
        "en": "3-day immersion",
        "fr": "Immersion en 3 jours",
        "de": "3 Tage eintauchen",
        "mg": "Filentehana andro 3"
      },
      "title": {
        "en": "Deep Rainforest & Community",
        "fr": "Forêt profonde et communautés",
        "de": "Tiefer Regenwald und Gemeinden",
        "mg": "Ala lalina sy fiaraha-monina"
      },
      "level": { "en": "Demanding", "fr": "Difficile", "de": "Anspruchsvoll", "mg": "Sarotra" },
      "bestFor": {
        "en": "Photographers, naturalists, slow travellers",
        "fr": "Photographes, naturalistes, voyageurs qui prennent leur temps",
        "de": "Fotografen, Naturkundler, Reisende mit Zeit",
        "mg": "Mpaka sary, mpandinika ny zava-boahary, mpandeha tsy maika"
      },
      "parkTicket": { "en": "Yes, days 1–2", "fr": "Oui, jours 1 et 2", "de": "Ja, Tag 1–2", "mg": "Eny, andro 1–2" },
      "desc": {
        "en": "Three (3) days lets you reach the quieter forest, walk in a reserve run by its own village, meet the people doing the conservation work, and still have a rest afternoon.",
        "fr": "Trois (3) jours permettent d’atteindre la forêt la plus calme, de marcher dans une réserve gérée par son village, de rencontrer ceux qui font le travail de conservation et de garder un après-midi de repos.",
        "de": "In drei (3) Tagen erreichen Sie den ruhigeren Wald, wandern in einem vom Dorf geführten Reservat, lernen die Menschen hinter der Naturschutzarbeit kennen und haben trotzdem einen freien Nachmittag.",
        "mg": "Ny andro telo (3) dia ahafahanao mahatratra ny ala mangina kokoa, mandeha an-tongotra ao amin'ny tahiry tantanan'ny fokonolona, mihaona amin'ireo olona manao ny asa fiarovana, ary mbola manana tolakandro fialan-tsasatra."
      },
      "stops": {
        "en": [
          "Day 1 — Talatakely circuit, then Centre ValBio campus tour (arrange a day ahead)",
          "Day 2 — The Valohoaka trek (5–7 hrs), or the two (2)-day Vohiparara route to the sacred lake",
          "Day 3 am — Ambohimagneva Community Reserve: the three (3)-hour Cascade–EVA circuit with a community guide (about 3 km from town on foot; call ahead)",
          "Day 3 pm — Studio oloNala and the village artisan market, or Cascade Andriamamovoka or Namorona kayaking"
        ],
        "fr": [
          "Jour 1 — Circuit Talatakely, puis visite du campus du Centre ValBio (à réserver la veille)",
          "Jour 2 — La randonnée de Valohoaka (5 à 7 h), ou l’itinéraire de deux jours par Vohiparara jusqu’au lac sacré",
          "Jour 3, matin — Réserve communautaire d’Ambohimagneva : le circuit Cascade–EVA, trois (3) heures avec un guide de la communauté (à environ 3 km du village à pied ; appelez avant)",
          "Jour 3, après-midi — Studio oloNala et le marché artisanal du village, ou la Cascade Andriamamovoka ou le kayak sur la Namorona"
        ],
        "de": [
          "Tag 1 — Talatakely-Rundweg, dann Führung über den Campus des Centre ValBio (einen Tag vorher vereinbaren)",
          "Tag 2 — Die Valohoaka-Wanderung (5–7 Std.) oder die zweitägige Route über Vohiparara zum heiligen See",
          "Tag 3 vormittags — Gemeindereservat Ambohimagneva: der dreistündige Rundweg Cascade–EVA mit einem Gemeinde-Guide (etwa 3 km zu Fuß vom Ort; vorher anrufen)",
          "Tag 3 nachmittags — Studio oloNala und der Kunsthandwerksmarkt im Ort, oder Cascade Andriamamovoka oder Kajakfahren auf der Namorona"
        ],
        "mg": [
          "Andro 1 — Lalana Talatakely, avy eo fitsidihana ny campus Centre ValBio (alaharo iray andro mialoha)",
          "Andro 2 — Ny dia lavitra Valohoaka (adiny 5–7), na ny lalana andro roa amin'ny Vohiparara mankany amin'ny farihy masina",
          "Andro 3 maraina — Tahirin'ny fiaraha-monina Ambohimagneva: ny lalana Cascade–EVA, adiny telo (3) miaraka amin'ny mpitari-dalana ao an-toerana (3 km eo ho eo an-tongotra avy ao an-tanàna; miantsoa mialoha)",
          "Andro 3 tolakandro — Studio oloNala sy ny tsenan'ny asa-tanana ao an-tanàna, na Cascade Andriamamovoka, na kayak eny amin'ny Namorona"
        ]
      }
    },
    "birders-two-day": {
      "badge": { "en": "Birding", "fr": "Ornithologie", "de": "Vogelbeobachtung", "mg": "Fijerena vorona" },
      "title": {
        "en": "Birders' Two (2) Days",
        "fr": "Deux (2) jours pour les ornithologues",
        "de": "Zwei (2) Tage für Vogelbeobachter",
        "mg": "Andro roa (2) ho an'ny mpijery vorona"
      },
      "level": { "en": "Moderate", "fr": "Modéré", "de": "Mittel", "mg": "Antonony" },
      "bestFor": {
        "en": "Serious birders — ask for a birding specialist guide (220,000 Ar)",
        "fr": "Ornithologues passionnés — demandez un guide spécialisé en oiseaux (220 000 Ar)",
        "de": "Ernsthafte Vogelbeobachter – nach einem Vogel-Guide fragen (220.000 Ar)",
        "mg": "Mpijery vorona tena mazoto — angataho ny mpitari-dalana manampahaizana momba ny vorona (220 000 Ar)"
      },
      "parkTicket": {
        "en": "Yes, both days",
        "fr": "Oui, les deux (2) jours",
        "de": "Ja, an beiden Tagen",
        "mg": "Eny, andro roa (2)"
      },
      "desc": {
        "en": "Ranomafana holds most of the eastern rainforest endemics. Two (2) days on the higher circuits gives you a realistic shot at the ground-rollers and asities.",
        "fr": "Ranomafana abrite la plupart des espèces endémiques de la forêt humide de l’Est. Deux (2) jours sur les circuits d’altitude vous donnent de vraies chances de voir les brachyptérolles et les philépittes.",
        "de": "In Ranomafana leben die meisten Endemiten des östlichen Regenwalds. Zwei (2) Tage auf den höher gelegenen Rundwegen geben Ihnen eine realistische Chance auf Erdracken und Lappenpittas.",
        "mg": "Ao Ranomafana no misy ny ankamaroan'ny vorona tsy hita afa-tsy ao amin'ny ala mando atsinanana. Ny andro roa (2) amin'ireo lalana avo dia manome vintana tena izy hahitana ireo vorona mandeha an-tany sy ny asity."
      },
      "stops": {
        "en": [
          "Day 1 — Vohiparara circuit from opening time (07:00), higher-altitude forest",
          "Day 1 pm — Marsh and forest-edge birding near the park boundary",
          "Day 2 — Sahamalaotra / long circuit with the same guide",
          "Both evenings — Early nights, to be at the gate when it opens"
        ],
        "fr": [
          "Jour 1 — Circuit Vohiparara dès l’ouverture (07:00), forêt d’altitude",
          "Jour 1, après-midi — Observation au marais et en lisière de forêt, près de la limite du parc",
          "Jour 2 — Sahamalaotra / long circuit avec le même guide",
          "Les deux soirs — Couchez-vous tôt pour être à l’entrée à l’ouverture"
        ],
        "de": [
          "Tag 1 — Vohiparara-Rundweg ab Öffnung (07:00), höher gelegener Wald",
          "Tag 1 nachmittags — Vögel im Sumpf und am Waldrand nahe der Parkgrenze",
          "Tag 2 — Sahamalaotra / langer Rundweg mit demselben Guide",
          "Beide Abende — Früh schlafen gehen, um bei Öffnung am Tor zu sein"
        ],
        "mg": [
          "Andro 1 — Lalana Vohiparara manomboka amin'ny fisokafana (07:00), ala any amin'ny toerana avo",
          "Andro 1 tolakandro — Fijerena vorona eny amin'ny honahona sy ny sisin'ala akaikin'ny fefin'ny valan-javaboahary",
          "Andro 2 — Sahamalaotra / lalana lava miaraka amin'ny mpitari-dalana iray ihany",
          "Hariva roa — Matory aloha, mba ho eo am-bavahady rehefa misokatra"
        ]
      }
    },
    "half-day-no-park": {
      "badge": {
        "en": "Half day · no park ticket",
        "fr": "Demi-journée · sans billet du parc",
        "de": "Halber Tag · ohne Parkticket",
        "mg": "Antsasak'andro · tsy mila tapakilan'ny valan-javaboahary"
      },
      "title": {
        "en": "Village, Falls & Springs",
        "fr": "Village, cascades et sources",
        "de": "Ort, Wasserfälle und Quellen",
        "mg": "Tanàna, riandrano ary loharano"
      },
      "level": { "en": "Easy", "fr": "Facile", "de": "Leicht", "mg": "Mora" },
      "bestFor": {
        "en": "Travellers passing through, or a rest day between circuits",
        "fr": "Voyageurs de passage, ou jour de repos entre deux (2) circuits",
        "de": "Durchreisende oder ein Ruhetag zwischen Rundwegen",
        "mg": "Mpandeha mandalo fotsiny, na andro fialan-tsasatra eo anelanelan'ny lalana"
      },
      "parkTicket": { "en": "Not needed", "fr": "Pas nécessaire", "de": "Nicht nötig", "mg": "Tsy ilaina" },
      "desc": {
        "en": "The things to do in Ranomafana that need no park ticket, with a village-run reserve if you want a guided forest walk: a good option if you arrive late or leave early.",
        "fr": "Ce qu’on peut faire à Ranomafana sans billet du parc, avec une réserve gérée par son village si vous voulez une marche guidée en forêt : une bonne option si vous arrivez tard ou partez tôt.",
        "de": "Was man in Ranomafana ohne Parkticket unternehmen kann, mit einem vom Dorf geführten Reservat für alle, die eine geführte Waldwanderung möchten – gut, wenn Sie spät ankommen oder früh abreisen.",
        "mg": "Izay azo atao eto Ranomafana nefa tsy mila tapakilan'ny valan-javaboahary, miaraka amin'ny tahiry tantanan'ny fokonolona raha te handeha an'ala miaraka amin'ny mpitari-dalana ianao — safidy tsara raha tara ianao vao tonga na hiala aloha."
      },
      "stops": {
        "en": [
          "Morning — Jirama waterfall walk, upriver from the public pool, or the two (2)-hour Picnic circuit at Ambohimagneva Community Reserve with a community guide (about 3 km from town on foot; call ahead)",
          "Midday — Lunch at Manja or Coin d'or",
          "Afternoon — Station Thermale pool and Studio oloNala",
          "Evening — Night walk on the forest edge, or with the community guides of VOI Mitsinjo Reserve (no park ticket, but you need a car)"
        ],
        "fr": [
          "Matin — Balade jusqu’à la cascade de la Jirama, en amont de la piscine publique, ou le circuit Picnic de deux (2) heures à la réserve communautaire d’Ambohimagneva, avec un guide de la communauté (à environ 3 km du village à pied ; appelez avant)",
          "Midi — Déjeuner au Manja ou au Coin d’or",
          "Après-midi — Piscine de la Station Thermale et Studio oloNala",
          "Soir — Balade nocturne en lisière de forêt, ou avec les guides communautaires de la réserve VOI Mitsinjo (sans billet du parc, mais il faut une voiture)"
        ],
        "de": [
          "Vormittags — Wanderung zum Jirama-Wasserfall, flussaufwärts vom öffentlichen Bad, oder der zweistündige Rundweg Picnic im Gemeindereservat Ambohimagneva mit einem Gemeinde-Guide (etwa 3 km zu Fuß vom Ort; vorher anrufen)",
          "Mittags — Mittagessen im Manja oder im Coin d’or",
          "Nachmittags — Becken der Station Thermale und Studio oloNala",
          "Abends — Nachtwanderung am Waldrand oder mit den Gemeinde-Guides des Reservats VOI Mitsinjo (kein Parkticket, aber Auto nötig)"
        ],
        "mg": [
          "Maraina — Dia an-tongotra mankany amin'ny riandranon'i Jirama, miakatra avy eo amin'ny dobo ho an'ny besinimaro, na ny lalana Picnic adiny roa (2) ao amin'ny tahirin'ny fiaraha-monina Ambohimagneva miaraka amin'ny mpitari-dalana ao an-toerana (3 km eo ho eo an-tongotra avy ao an-tanàna; miantsoa mialoha)",
          "Mitataovovonana — Sakafo antoandro ao Manja na Coin d'or",
          "Tolakandro — Dobon'ny Station Thermale sy Studio oloNala",
          "Hariva — Fitsangatsanganana amin'ny alina eo amin'ny sisin'ala, na miaraka amin'ny mpitari-dalana ao amin'ny tahiry VOI Mitsinjo (tsy mila tapakila, fa ilaina ny fiara)"
        ]
      }
    },
    "family-day": {
      "badge": {
        "en": "Family friendly",
        "fr": "En famille",
        "de": "Familienfreundlich",
        "mg": "Ho an'ny fianakaviana"
      },
      "title": {
        "en": "A Day With Children",
        "fr": "Une journée avec des enfants",
        "de": "Ein Tag mit Kindern",
        "mg": "Andro iray miaraka amin'ny ankizy"
      },
      "level": { "en": "Easy", "fr": "Facile", "de": "Leicht", "mg": "Mora" },
      "bestFor": {
        "en": "Families with children who won't manage a six (6)-hour circuit",
        "fr": "Familles avec des enfants qui ne tiendront pas un circuit de six (6) heures",
        "de": "Familien mit Kindern, die keinen sechsstündigen Rundweg schaffen",
        "mg": "Fianakaviana misy ankizy tsy hahavita lalana adiny enina (6)"
      },
      "parkTicket": { "en": "Yes", "fr": "Oui", "de": "Ja", "mg": "Eny" },
      "desc": {
        "en": "Short walks, warm water, and animals you can actually count on seeing, sequenced so nobody is hiking through the hottest part of the day.",
        "fr": "Des balades courtes, de l’eau chaude et des animaux qu’on est presque sûr de voir, dans un ordre qui évite de marcher aux heures les plus chaudes.",
        "de": "Kurze Wege, warmes Wasser und Tiere, die man so gut wie sicher sieht – so geplant, dass niemand in der größten Mittagshitze wandert.",
        "mg": "Dia fohy, rano mafana, ary biby saika azo antoka fa ho hita, nalahatra mba tsy hisy handeha an-tongotra amin'ny fotoana mafana indrindra amin'ny andro."
      },
      "stops": {
        "en": [
          "08:00 — Short Talatakely loop (ask the guide for the two (2)-hour version)",
          "11:00 — Ranomafana Arboretum (feed a chameleon)",
          "13:00 — Thermal pool",
          "18:30 — Night walk on the forest edge — the chameleons are the winner with kids. VOI Mitsinjo Reserve runs guided night walks too (call ahead)"
        ],
        "fr": [
          "08:00 — Petite boucle de Talatakely (demandez au guide la version de deux heures)",
          "11:00 — Arboretum de Ranomafana (nourrir un caméléon)",
          "13:00 — Piscine thermale",
          "18:30 — Balade nocturne en lisière de forêt — les caméléons font l’unanimité chez les enfants. La réserve VOI Mitsinjo propose aussi des balades nocturnes guidées (appelez avant)"
        ],
        "de": [
          "08:00 — Kurze Talatakely-Runde (den Guide nach der zweistündigen Variante fragen)",
          "11:00 — Arboretum Ranomafana (ein Chamäleon füttern)",
          "13:00 — Thermalbecken",
          "18:30 — Nachtwanderung am Waldrand – bei Kindern gewinnen die Chamäleons. Auch das Reservat VOI Mitsinjo bietet geführte Nachtwanderungen an (vorher anrufen)"
        ],
        "mg": [
          "08:00 — Lalana fohy Talatakely (angataho amin'ny mpitari-dalana ilay adiny roa)",
          "11:00 — Arboretum Ranomafana (manome sakafo tana)",
          "13:00 — Dobo rano mafana",
          "18:30 — Fitsangatsanganana amin'ny alina eo amin'ny sisin'ala — ny tana no tian'ny ankizy indrindra. Manao fitsangatsanganana amin'ny alina miaraka amin'ny mpitari-dalana koa ny tahiry VOI Mitsinjo (miantsoa mialoha)"
        ]
      }
    }
  },
  "events": {
    "artisan-market": {
      "title": {
        "en": "Weekly Village Artisan Market",
        "fr": "Marché artisanal hebdomadaire du village",
        "de": "Wöchentlicher Kunsthandwerksmarkt im Ort",
        "mg": "Tsenan'ny asa-tanana isan-kerinandro ao an-tanàna"
      },
      "dayBadge": { "en": "SAT", "fr": "SAM", "de": "SA", "mg": "SAB" },
      "monthBadge": { "en": "Weekly", "fr": "Hebdo", "de": "Wöchentlich", "mg": "Isan-kerinandro" },
      "whenLabel": {
        "en": "Every Saturday · Ranomafana centre",
        "fr": "Tous les samedis · centre de Ranomafana",
        "de": "Jeden Samstag · Ortszentrum Ranomafana",
        "mg": "Isaky ny Sabotsy · afovoan-tanànan'i Ranomafana"
      },
      "desc": {
        "en": "Handwoven basketry, woodcarvings, embroidery and local spices from producers around Ranomafana.",
        "fr": "Vannerie tissée à la main, sculptures sur bois, broderies et épices locales de producteurs des environs de Ranomafana.",
        "de": "Handgeflochtene Körbe, Holzschnitzereien, Stickereien und lokale Gewürze von Erzeugern rund um Ranomafana.",
        "mg": "Harona tenona tanana, sokitra hazo, peta-kofehy ary zava-manitra avy amin'ireo mpamokatra manodidina an'i Ranomafana."
      }
    },
    "cvb-conservation-series": {
      "title": {
        "en": "Centre ValBio Conservation Series",
        "fr": "Conférences conservation du Centre ValBio",
        "de": "Naturschutz-Vorträge im Centre ValBio",
        "mg": "Lahateny momba ny fiarovana ao amin'ny Centre ValBio"
      },
      "dayBadge": { "en": "WED", "fr": "MER", "de": "MI", "mg": "ALA" },
      "monthBadge": { "en": "Weekly", "fr": "Hebdo", "de": "Wöchentlich", "mg": "Isan-kerinandro" },
      "whenLabel": {
        "en": "Wednesday evenings · Centre ValBio campus",
        "fr": "Le mercredi soir · campus du Centre ValBio",
        "de": "Mittwochabends · Campus des Centre ValBio",
        "mg": "Alarobia hariva · campus Centre ValBio"
      },
      "desc": {
        "en": "Presentations on wildlife field research, reforestation and local ecology. Confirm with the campus before turning up.",
        "fr": "Présentations sur la recherche de terrain sur la faune, le reboisement et l’écologie locale. Vérifiez auprès du campus avant de venir.",
        "de": "Vorträge über Feldforschung zu Wildtieren, Wiederaufforstung und lokale Ökologie. Vorher beim Campus nachfragen.",
        "mg": "Fampisehoana momba ny fikarohana an-tsaha momba ny biby, ny fambolen-kazo ary ny tontolo iainana eto an-toerana. Hamafiso amin'ny campus alohan'ny handehananao."
      }
    },
    "alahamady-be": {
      "title": {
        "en": "Alahamady Be — Malagasy New Year",
        "fr": "Alahamady Be — Nouvel An malgache",
        "de": "Alahamady Be – Madagassisches Neujahr",
        "mg": "Alahamady Be — Taom-baovao malagasy"
      },
      "dayBadge": { "en": "MAR", "fr": "MARS", "de": "MÄR", "mg": "MAR" },
      "monthBadge": { "en": "Annual", "fr": "Annuel", "de": "Jährlich", "mg": "Isan-taona" },
      "whenLabel": {
        "en": "March · nationwide",
        "fr": "Mars · dans tout le pays",
        "de": "März · landesweit",
        "mg": "Martsa · manerana ny nosy"
      },
      "desc": {
        "en": "The traditional Malagasy new year, marked with family ceremonies, drumming and communal meals.",
        "fr": "Le Nouvel An malgache traditionnel, célébré par des cérémonies familiales, des tambours et des repas partagés.",
        "de": "Das traditionelle madagassische Neujahr, gefeiert mit Familienzeremonien, Trommeln und gemeinsamen Mahlzeiten.",
        "mg": "Ny taom-baovao malagasy nentim-paharazana, ankalazaina amin'ny lanonana ara-pianakaviana, amponga ary sakafo iraisana."
      }
    },
    "santabary": {
      "title": {
        "en": "Santabary — First Rice Harvest",
        "fr": "Santabary — Première récolte du riz",
        "de": "Santabary – Erste Reisernte",
        "mg": "Santabary — Fijinjana vary voalohany"
      },
      "dayBadge": { "en": "APR", "fr": "AVR", "de": "APR", "mg": "APR" },
      "monthBadge": { "en": "Annual", "fr": "Annuel", "de": "Jährlich", "mg": "Isan-taona" },
      "whenLabel": {
        "en": "April–May · highland villages",
        "fr": "Avril–mai · villages des hautes terres",
        "de": "April–Mai · Dörfer im Hochland",
        "mg": "Aprily–Mey · tanàna any afovoan-tany"
      },
      "desc": {
        "en": "The celebration of the first rice of the season, with church services and communal feasts across the surrounding countryside.",
        "fr": "La fête du premier riz de la saison, avec des offices religieux et des repas partagés dans les campagnes alentour.",
        "de": "Das Fest des ersten Reises der Saison, mit Gottesdiensten und gemeinsamen Festessen im ganzen Umland.",
        "mg": "Ny fankalazana ny vary voalohany amin'ny taona, misy fotoam-pivavahana sy fanasana iraisana manerana ny ambanivohitra manodidina."
      }
    },
    "fete-de-la-musique": {
      "title": {
        "en": "Fête de la Musique",
        "fr": "Fête de la Musique",
        "de": "Fête de la Musique",
        "mg": "Fetin'ny Mozika"
      },
      "dayBadge": { "en": "21", "fr": "21", "de": "21", "mg": "21" },
      "monthBadge": { "en": "JUN", "fr": "JUIN", "de": "JUN", "mg": "JON" },
      "whenLabel": {
        "en": "21 June · nationwide",
        "fr": "21 juin · dans tout le pays",
        "de": "21. Juni · landesweit",
        "mg": "21 Jona · manerana ny nosy"
      },
      "desc": {
        "en": "Live music in bars, courtyards and public spaces across Madagascar.",
        "fr": "Musique live dans les bars, les cours et les espaces publics de tout Madagascar.",
        "de": "Livemusik in Bars, Innenhöfen und auf öffentlichen Plätzen in ganz Madagaskar.",
        "mg": "Mozika mivantana ao amin'ny bar, ny tokotany ary ny toerana ho an'ny besinimaro manerana an'i Madagasikara."
      }
    },
    "independence-day": {
      "title": {
        "en": "Independence Day — Fetin'ny 26 Jiona",
        "fr": "Fête de l’Indépendance — Fetin’ny 26 Jiona",
        "de": "Unabhängigkeitstag – Fetin’ny 26 Jiona",
        "mg": "Fetin'ny Fahaleovantena — Fetin'ny 26 Jiona"
      },
      "dayBadge": { "en": "26", "fr": "26", "de": "26", "mg": "26" },
      "monthBadge": { "en": "JUN", "fr": "JUIN", "de": "JUN", "mg": "JON" },
      "whenLabel": {
        "en": "26 June · nationwide",
        "fr": "26 juin · dans tout le pays",
        "de": "26. Juni · landesweit",
        "mg": "26 Jona · manerana ny nosy"
      },
      "desc": {
        "en": "Madagascar's national day. Expect parades, lantern processions the night before, and most businesses closed.",
        "fr": "La fête nationale de Madagascar. Défilés, retraites aux lampions la veille au soir, et la plupart des commerces fermés.",
        "de": "Madagaskars Nationalfeiertag. Paraden, Laternenumzüge am Vorabend, und die meisten Geschäfte haben geschlossen.",
        "mg": "Ny fetim-pirenen'i Madagasikara. Misy filaharana, fitondrana jiro (arendrina) ny alina teo aloha, ary mihidy ny ankamaroan'ny toeram-pivarotana."
      }
    },
    "famadihana-season": {
      "title": {
        "en": "Famadihana Season",
        "fr": "Saison du famadihana",
        "de": "Famadihana-Saison",
        "mg": "Vanim-potoanan'ny famadihana"
      },
      "dayBadge": { "en": "JUN", "fr": "JUIN", "de": "JUN", "mg": "JON" },
      "monthBadge": { "en": "–SEP", "fr": "–SEPT", "de": "–SEP", "mg": "–SEP" },
      "whenLabel": {
        "en": "June–September · highland families",
        "fr": "Juin–septembre · familles des hautes terres",
        "de": "Juni–September · Familien im Hochland",
        "mg": "Jona–Septambra · fianakaviana any afovoan-tany"
      },
      "desc": {
        "en": "The highland ancestral turning-of-the-bones ceremonies. These are private family occasions — attend only by genuine invitation.",
        "fr": "Les cérémonies ancestrales de retournement des morts des hautes terres. Ce sont des événements familiaux privés — n’y assistez que sur véritable invitation.",
        "de": "Die Ahnenzeremonien des Hochlands, bei denen die Gebeine der Toten umgebettet werden. Es sind private Familienfeste – gehen Sie nur hin, wenn Sie wirklich eingeladen sind.",
        "mg": "Ny lanonana famadihana razana any afovoan-tany. Fotoana ara-pianakaviana manokana ireo — aza manatrika raha tsy tena nasaina."
      }
    },
    "mahakajy-ecolodge-opening": {
      "title": {
        "en": "Mahakajy Ecolodge Bungalows Open",
        "fr": "Ouverture des bungalows écolodges de Mahakajy",
        "de": "Eröffnung der Ecolodge-Bungalows in Mahakajy",
        "mg": "Fisokafan'ny bungalow écolodge ao Mahakajy"
      },
      "dayBadge": {
        "en": "APR",
        "fr": "AVR",
        "de": "APR",
        "mg": "APR"
      },
      "monthBadge": {
        "en": "2027",
        "fr": "2027",
        "de": "2027",
        "mg": "2027"
      },
      "whenLabel": {
        "en": "April 2027 · Domaine de Mahakajy, 9 km east of Ranomafana",
        "fr": "Avril 2027 · Domaine de Mahakajy, à 9 km à l’est de Ranomafana",
        "de": "April 2027 · Domaine de Mahakajy, 9 km östlich von Ranomafana",
        "mg": "Aprily 2027 · Domaine de Mahakajy, 9 km atsinanan'i Ranomafana"
      },
      "desc": {
        "en": "Very soon, in April, the Domaine de Mahakajy opens its ecolodge bungalows on its forest estate. For information and bookings, call +261 34 43 972 13.",
        "fr": "Très très bientôt, au mois d’avril, l’ouverture des bungalows écolodges du Domaine de Mahakajy, au cœur de la forêt. Renseignements et réservations : +261 34 43 972 13.",
        "de": "Schon bald, im April, eröffnet die Domaine de Mahakajy ihre Ecolodge-Bungalows auf ihrem Waldgelände. Auskunft und Reservierung: +261 34 43 972 13.",
        "mg": "Tsy ho ela, amin'ny volana Aprily, dia hisokatra ny bungalow écolodge ao amin'ny Domaine de Mahakajy, ao anaty ala. Fanazavana sy famandrihana: +261 34 43 972 13."
      }
    },
    "trail-ranomafana": {
      "title": {
        "en": "Trail Ranomafana 2027",
        "fr": "Trail Ranomafana 2027",
        "de": "Trail Ranomafana 2027",
        "mg": "Trail Ranomafana 2027"
      },
      "dayBadge": { "en": "2027", "fr": "2027", "de": "2027", "mg": "2027" },
      "monthBadge": { "en": "TBC", "fr": "À CONF.", "de": "FOLGT", "mg": "HO AMBARA" },
      "whenLabel": {
        "en": "2027 · dates to be confirmed · organised by PCDT-R",
        "fr": "2027 · dates à confirmer · organisé par le PCDT-R",
        "de": "2027 · Termine folgen · veranstaltet von PCDT-R",
        "mg": "2027 · mbola hamarinina ny daty · karakarain'ny PCDT-R"
      },
      "desc": {
        "en": "A trail through the forest and hills around Ranomafana for runners and walkers, organised by PCDT-R, the town's tourism platform. The 2027 dates are still to be confirmed. The 2026 trail, 20 km on 30 August, is in the TV report, photos and drone film further down this page.",
        "fr": "Un trail à travers la forêt et les collines autour de Ranomafana, pour coureurs et marcheurs, organisé par le PCDT-R, la plateforme touristique de la ville. Les dates de 2027 restent à confirmer. Le trail de 2026, 20 km le 30 août, est à voir plus bas sur cette page : reportage télévisé, photos et film de drone.",
        "de": "Ein Trail durch den Wald und die Hügel rund um Ranomafana für Läufer und Wanderer, veranstaltet von PCDT-R, der Tourismusplattform des Orts. Die Termine für 2027 stehen noch nicht fest. Den Trail 2026, 20 km am 30. August, zeigen der Fernsehbericht, die Fotos und der Drohnenfilm weiter unten auf dieser Seite.",
        "mg": "Trail mamakivaky ny ala sy ny havoana manodidina an'i Ranomafana, ho an'ny mpihazakazaka sy ny mpandeha an-tongotra, karakarain'ny PCDT-R, sehatra ara-pizahan-tany ao an-tanàna. Mbola hamarinina ny daty amin'ny 2027. Ny trail 2026, 20 km tamin'ny 30 Aogositra, dia hita eo ambany amin'ity pejy ity: tatitra amin'ny fahitalavitra, sary ary sarimihetsika drône."
      }
    },
    "world-lemur-festival": {
      "title": {
        "en": "World Lemur Festival",
        "fr": "Festival mondial des lémuriens",
        "de": "Welt-Lemuren-Festival",
        "mg": "Fetin'ny gidro eran-tany"
      },
      "dayBadge": { "en": "30", "fr": "30", "de": "30", "mg": "30" },
      "monthBadge": { "en": "OCT", "fr": "OCT", "de": "OKT", "mg": "OKT" },
      "whenLabel": {
        "en": "Friday 30 October 2026 · park and village events",
        "fr": "Vendredi 30 octobre 2026 · événements au parc et au village",
        "de": "Freitag, 30. Oktober 2026 · Veranstaltungen im Park und im Ort",
        "mg": "Zoma 30 Oktobra 2026 · hetsika ao amin'ny valan-javaboahary sy ao an-tanàna"
      },
      "desc": {
        "en": "World Lemur Day, marked around Ranomafana with school programmes, guided walks and conservation events led by local organisations.",
        "fr": "La Journée mondiale des lémuriens, célébrée autour de Ranomafana avec des programmes scolaires, des balades guidées et des événements de conservation menés par des organisations locales.",
        "de": "Der Welt-Lemurentag, rund um Ranomafana gefeiert mit Schulprogrammen, geführten Wanderungen und Naturschutzveranstaltungen örtlicher Organisationen.",
        "mg": "Ny Andron'ny gidro eran-tany, ankalazaina manodidina an'i Ranomafana amin'ny fandaharan'asa any an-tsekoly, fitsangatsanganana miaraka amin'ny mpitari-dalana ary hetsika fiarovana tarihin'ny fikambanana eto an-toerana."
      }
    }
  },
  "blog": {
    "golden-bamboo-lemur": {
      "title": {
        "en": "Spotting the Golden Bamboo Lemur",
        "fr": "Observer l’hapalémur doré",
        "de": "Den Goldenen Bambuslemur entdecken",
        "mg": "Mitady ny gidro volamena mpihinam-bolo"
      },
      "excerpt": {
        "en": "The species that saved this forest. Where it lives, when it feeds, and how to give yourself a real chance of seeing one.",
        "fr": "L’espèce qui a sauvé cette forêt. Où il vit, quand il se nourrit, et comment vous donner une vraie chance d’en voir un.",
        "de": "Die Art, die diesen Wald gerettet hat. Wo sie lebt, wann sie frisst und wie Sie eine echte Chance bekommen, sie zu sehen.",
        "mg": "Ilay karazana namonjy ity ala ity. Aiza no onenany, rahoviana no mihinana izy, ary ahoana no hanomezanao vintana tena izy hahitana azy."
      },
      "body": {
        "en": [
          "In 1986 a lemur nobody had described before was found in the forests above Ranomafana: the golden bamboo lemur. Its discovery is the reason this forest is protected. Ranomafana became Madagascar’s fourth national park in 1991, and a UNESCO World Heritage Site in 2007.",
          "The golden bamboo lemur is critically endangered, and, as its name says, it lives on bamboo. That tells you where to look.",
          "## Where it lives",
          "The Talatakely circuit, the park’s main trail, passes through bamboo forest that is home to groups of golden and greater bamboo lemurs. It takes two to four hours, on a mix of clear paths and rougher cuts through the forest, with some steep climbs and descents.",
          "## When it feeds",
          "The park opens at 07:00. Mid-morning, when the lemurs are awake and settling in to feed, is usually the best time to go in.",
          "## Giving yourself a real chance",
          "Go with a certified guide (international visitors must) and tell them this is the species you most want to see. Animal spotters work the forest and phone your guide when they find lemurs, so you can walk straight to them. A Talatakely walk costs 90,000 Ar per group for the guide, plus park entry."
        ],
        "fr": [
          "En 1986, un lémurien que personne n’avait encore décrit a été découvert dans les forêts au-dessus de Ranomafana : l’hapalémur doré. C’est grâce à cette découverte que la forêt est protégée. Ranomafana est devenu le quatrième parc national de Madagascar en 1991, et un site du patrimoine mondial de l’UNESCO en 2007.",
          "L’hapalémur doré est en danger critique d’extinction et, comme son nom anglais l’indique (« golden bamboo lemur »), il vit de bambou. Voilà qui vous dit où chercher.",
          "## Où il vit",
          "Le circuit Talatakely, le sentier principal du parc, traverse une forêt de bambous où vivent des groupes d’hapalémurs dorés et de grands hapalémurs. Il dure de deux à quatre heures, sur des sentiers dégagés et des passages plus rudes à travers la forêt, avec quelques montées et descentes raides.",
          "## Quand il se nourrit",
          "Le parc ouvre à 07:00. Le milieu de matinée, quand les lémuriens sont réveillés et commencent à se nourrir, est généralement le meilleur moment pour entrer.",
          "## Vous donner une vraie chance",
          "Partez avec un guide agréé (obligatoire pour les visiteurs étrangers) et dites-lui que c’est l’espèce que vous voulez voir avant tout. Des pisteurs parcourent la forêt et appellent votre guide quand ils trouvent des lémuriens, pour que vous puissiez aller droit vers eux. Une balade sur Talatakely coûte 90 000 Ar par groupe pour le guide, plus l’entrée du parc."
        ],
        "de": [
          "1986 wurde in den Wäldern oberhalb von Ranomafana ein Lemur gefunden, den noch niemand beschrieben hatte: der Goldene Bambuslemur. Seine Entdeckung ist der Grund, warum dieser Wald geschützt ist. Ranomafana wurde 1991 Madagaskars vierter Nationalpark und 2007 UNESCO-Welterbe.",
          "Der Goldene Bambuslemur ist vom Aussterben bedroht und lebt, wie sein Name sagt, von Bambus. Das verrät Ihnen, wo Sie suchen müssen.",
          "## Wo er lebt",
          "Der Talatakely-Rundweg, der Hauptweg des Parks, führt durch Bambuswald, in dem Gruppen von Goldenen und Großen Bambuslemuren leben. Er dauert zwei bis vier Stunden, teils auf gut ausgebauten Wegen, teils auf raueren Pfaden durch den Wald, mit einigen steilen Auf- und Abstiegen.",
          "## Wann er frisst",
          "Der Park öffnet um 07:00. Der Vormittag, wenn die Lemuren wach sind und zu fressen beginnen, ist meist die beste Zeit.",
          "## So haben Sie eine echte Chance",
          "Gehen Sie mit einem zertifizierten Guide (für internationale Besucher Pflicht) und sagen Sie ihm, dass dies die Art ist, die Sie am liebsten sehen möchten. Spotter durchstreifen den Wald und rufen Ihren Guide an, wenn sie Lemuren finden, sodass Sie direkt zu ihnen gehen können. Eine Talatakely-Wanderung kostet 90.000 Ar pro Gruppe für den Guide, plus Parkeintritt."
        ],
        "mg": [
          "Tamin'ny 1986 dia nisy gidro mbola tsy nofaritan'olona hita tany amin'ny ala ambonin'i Ranomafana: ny gidro volamena mpihinam-bolo. Ny nahitana azy no antony iarovana ity ala ity. Lasa valan-javaboahary fahefatra teto Madagasikara i Ranomafana tamin'ny 1991, ary voasoratra ho lova iraisan'izao tontolo izao ao amin'ny UNESCO tamin'ny 2007.",
          "Atahorana ho lany tamingana tanteraka ny gidro volamena mpihinam-bolo, ary araka ny anarany, volo no iainany. Izany no milaza aminao hoe aiza no hitadiavana azy.",
          "## Aiza no onenany",
          "Ny lalana Talatakely, lalana lehibe ao amin'ny valan-javaboahary, dia mamakivaky ala volo onenan'ny vondrona gidro volamena sy gidro lehibe mpihinam-bolo. Adiny roa ka hatramin'ny efatra no maharitra azy, amin'ny lalana mazava sy lalana sarotra kokoa mamakivaky ala, misy fiakarana sy fidinana mideza.",
          "## Rahoviana izy no mihinana",
          "Misokatra amin'ny 07:00 ny valan-javaboahary. Ny antoandro maraina, rehefa mifoha ny gidro ary manomboka mihinana, no matetika fotoana tsara indrindra hidirana.",
          "## Manome vintana tena izy ho anao",
          "Mandehana miaraka amin'ny mpitari-dalana nahazo fahazoan-dalana (tsy maintsy atao izany ho an'ny vahiny) ary lazao aminy fa io karazana io no tena tianao ho hita. Misy mpitady biby mandehandeha ao an'ala ary miantso ny mpitari-dalanao rehefa mahita gidro, ka afaka mandeha mivantana any aminy ianao. 90 000 Ar isaky ny vondrona ny saran'ny mpitari-dalana amin'ny lalana Talatakely, miampy ny saram-pidirana."
        ]
      }
    },
    "what-park-fees-cover": {
      "title": {
        "en": "What Your Park Fees Actually Pay For",
        "fr": "Ce que paient vraiment vos droits d’entrée",
        "de": "Wofür Ihre Parkgebühren wirklich bezahlen",
        "mg": "Inona marina no aloan'ny saram-pidiranao?"
      },
      "excerpt": {
        "en": "Entry, the community tax and the guide fee are three (3) separate payments, and each goes somewhere different.",
        "fr": "Entrée, taxe communautaire, guide — trois (3) paiements distincts, trois (3) destinations différentes. Où va l’argent, simplement expliqué.",
        "de": "Eintritt, Gemeindeabgabe, Guidegebühr – drei (3) getrennte Zahlungen, drei (3) verschiedene Empfänger. Einfach erklärt, wohin das Geld geht.",
        "mg": "Fidirana, saran'ny fiaraha-monina, saran'ny mpitari-dalana — fandoavana telo (3) samihafa, toerana telo (3) samihafa no alehany. Fanazavana tsotra momba izay alehan'ny vola."
      },
      "body": {
        "en": [
          "A day in Ranomafana National Park involves three (3) separate payments, all in Ariary cash: the entry ticket, a community fee, and your guide.",
          "## The three (3) payments",
          "Entry is 55,000 Ar per adult per day, 25,000 Ar for children aged 5 to 12, and free under 5. Malagasy citizens pay 2,000 Ar (adults) and 500 Ar (children). The 5,000 Ar community fee is paid at its own booth. The guide fee is paid once per group and depends on the circuit: 90,000 Ar for Talatakely or Sahamalaotra, 120,000 Ar for Vatoharanana, 150,000 Ar for the Valohoaka trek, and 220,000 Ar for a specialist guide on any circuit.",
          "## Where the money goes",
          "Madagascar National Parks has managed the park since 1991. Income from entrance fees, guided tours and other park activities is often reinvested in maintaining the park, protecting its wildlife and supporting biodiversity research. MNP sends rangers on patrol, builds and maintains boundary markers, firebreaks and watchtowers, and employs local people as guides, escorts, porters, cooks and labourers.",
          "## Why it matters now",
          "Before the COVID-19 pandemic the park welcomed close to 19,000 international visitors a year. Since then it has been closer to 3,500."
        ],
        "fr": [
          "Une journée dans le parc national de Ranomafana implique trois paiements distincts, tous en ariary et en espèces : le billet d’entrée, une taxe communautaire et votre guide.",
          "## Les trois paiements",
          "L’entrée coûte 55 000 Ar par adulte et par jour, 25 000 Ar pour les enfants de 5 à 12 ans, et elle est gratuite avant 5 ans. Les citoyens malgaches paient 2 000 Ar (adultes) et 500 Ar (enfants). La taxe communautaire de 5 000 Ar se paie à un guichet séparé. Le guide se paie une fois par groupe et son prix dépend du circuit : 90 000 Ar pour Talatakely ou Sahamalaotra, 120 000 Ar pour Vatoharanana, 150 000 Ar pour la randonnée de Valohoaka, et 220 000 Ar pour un guide spécialisé, quel que soit le circuit.",
          "## Où va l’argent",
          "Madagascar National Parks gère le parc depuis 1991. Les recettes des droits d’entrée, des visites guidées et des autres activités du parc sont souvent réinvesties dans son entretien, la protection de sa faune et la recherche sur la biodiversité. MNP envoie des agents en patrouille, construit et entretient bornes, pare-feux et tours de guet, et emploie des habitants comme guides, accompagnateurs, porteurs, cuisiniers et ouvriers.",
          "## Pourquoi c’est important aujourd’hui",
          "Avant la pandémie de COVID-19, le parc accueillait près de 19 000 visiteurs étrangers par an. Depuis, c’est plutôt 3 500."
        ],
        "de": [
          "Ein Tag im Nationalpark Ranomafana bedeutet drei getrennte Zahlungen, alle bar in Ariary: das Eintrittsticket, eine Gemeindeabgabe und Ihr Guide.",
          "## Die drei Zahlungen",
          "Der Eintritt kostet 55.000 Ar pro Erwachsenem und Tag, 25.000 Ar für Kinder von 5 bis 12 Jahren und ist unter 5 Jahren frei. Madagassische Staatsbürger zahlen 2.000 Ar (Erwachsene) und 500 Ar (Kinder). Die Gemeindeabgabe von 5.000 Ar wird an einem eigenen Schalter bezahlt. Die Guidegebühr wird einmal pro Gruppe bezahlt und hängt vom Rundweg ab: 90.000 Ar für Talatakely oder Sahamalaotra, 120.000 Ar für Vatoharanana, 150.000 Ar für die Valohoaka-Wanderung und 220.000 Ar für einen Spezial-Guide auf jedem Rundweg.",
          "## Wohin das Geld geht",
          "Madagascar National Parks verwaltet den Park seit 1991. Einnahmen aus Eintritt, Führungen und anderen Parkangeboten werden oft in den Unterhalt des Parks, den Schutz seiner Tiere und die Biodiversitätsforschung reinvestiert. MNP schickt Ranger auf Patrouille, baut und pflegt Grenzmarkierungen, Brandschneisen und Wachtürme und beschäftigt Menschen aus der Gegend als Guides, Begleiter, Träger, Köche und Arbeiter.",
          "## Warum das gerade jetzt zählt",
          "Vor der COVID-19-Pandemie kamen jedes Jahr fast 19.000 internationale Besucher in den Park. Seitdem sind es eher 3.500."
        ],
        "mg": [
          "Ny andro iray ao amin'ny valan-javaboahary Ranomafana dia mitaky fandoavana telo samihafa, samy amin'ny vola ariary an-tanana: ny tapakila fidirana, ny saran'ny fiaraha-monina, ary ny mpitari-dalanao.",
          "## Ireo fandoavana telo",
          "55 000 Ar isan'olon-dehibe isan'andro ny fidirana, 25 000 Ar ho an'ny ankizy 5 ka hatramin'ny 12 taona, ary maimaim-poana ho an'ny latsaky ny 5 taona. Ny olom-pirenena malagasy dia mandoa 2 000 Ar (olon-dehibe) sy 500 Ar (ankizy). Aloa amin'ny varavarankely manokana ny saran'ny fiaraha-monina 5 000 Ar. Aloa indray mandeha isaky ny vondrona ny saran'ny mpitari-dalana ary miankina amin'ny lalana: 90 000 Ar ho an'ny Talatakely na Sahamalaotra, 120 000 Ar ho an'ny Vatoharanana, 150 000 Ar ho an'ny dia lavitra Valohoaka, ary 220 000 Ar ho an'ny mpitari-dalana manampahaizana manokana na inona na inona lalana.",
          "## Aiza no alehan'ny vola",
          "Ny Madagascar National Parks no mitantana ny valan-javaboahary nanomboka tamin'ny 1991. Matetika ny vola miditra avy amin'ny saram-pidirana, ny fitsangatsanganana miaraka amin'ny mpitari-dalana ary ny asa hafa ao amin'ny valan-javaboahary dia ampiasaina indray amin'ny fikarakarana ny valan-javaboahary, ny fiarovana ny biby ao aminy ary ny fikarohana momba ny zava-boahary. Mandefa mpiambina hanao fisafoana ny MNP, manorina sy mikarakara ny famantarana sisintany, ny lalana fiarovana amin'ny afo ary ny tilikambo fiambenana, ary mampiasa olona eto an-toerana ho mpitari-dalana, mpanaraka, mpitondra entana, mpahandro ary mpiasa.",
          "## Nahoana no zava-dehibe izany ankehitriny",
          "Talohan'ny areti-mifindra COVID-19 dia mpitsidika vahiny efa ho 19 000 isan-taona no noraisin'ny valan-javaboahary. Hatramin'izay dia eo amin'ny 3 500 eo ho eo."
        ]
      }
    },
    "getting-to-ranomafana": {
      "title": {
        "en": "Getting to Ranomafana: The RN25 in Plain Terms",
        "fr": "Venir à Ranomafana : la RN25 simplement expliquée",
        "de": "Anreise nach Ranomafana: die RN25 einfach erklärt",
        "mg": "Mankany Ranomafana: ny RN25 amin'ny teny tsotra"
      },
      "excerpt": {
        "en": "From Fianarantsoa, from Tana, by taxi-brousse or chartered car — real journey times and what the road is like.",
        "fr": "Depuis Fianarantsoa, depuis Tana, en taxi-brousse ou en voiture de location — les vrais temps de trajet et l’état de la route.",
        "de": "Von Fianarantsoa, von Tana, mit dem Taxi-Brousse oder dem Mietwagen – echte Fahrzeiten und wie die Straße ist.",
        "mg": "Avy any Fianarantsoa, avy any Tana, amin'ny taxi-brousse na fiara karamaina — ny faharetan'ny dia marina sy ny toetry ny lalana."
      },
      "body": {
        "en": [
          "Ranomafana sits on the RN25 in south-east Madagascar, 412 km from Antananarivo and 65 km from Fianarantsoa. The only way in is by road, so the question is how much of the journey you want to manage yourself.",
          "## By coach, via Fianarantsoa",
          "Cotisse runs day and night coaches from Antananarivo to Fianarantsoa for 40,000 Ar; the drive takes about 12 hours. The daytime coach arrives after the last buses to Ranomafana, so stay the night (Zomatel and Hotel Vannie are close to the station) and take a regional taxi-brousse in the morning: 7,000 Ar, about two and a half hours.",
          "## Straight through the night",
          "Soatrans’ 13:30 coach to Manakara (65,000 Ar) passes Ranomafana at around 03:00, and you can get off there. Staying at Setam Lodge, Forêt Australe or Karibotel? Ask to be dropped outside your hotel.",
          "## By car or by air",
          "A car and driver from Antananarivo costs roughly US$100–300 and takes about 12 hours, stopping where you like: Antsirabe and Ambositra are popular breaks. A charter flight to Fianarantsoa takes about an hour, booked through a travel agency."
        ],
        "fr": [
          "Ranomafana se trouve sur la RN25, dans le sud-est de Madagascar, à 412 km d’Antananarivo et à 65 km de Fianarantsoa. On n’y accède que par la route : la question est de savoir quelle part du trajet vous voulez organiser vous-même.",
          "## En car, via Fianarantsoa",
          "Cotisse assure des cars de jour et de nuit d’Antananarivo à Fianarantsoa pour 40 000 Ar ; le trajet dure environ 12 heures. Le car de jour arrive après les derniers bus pour Ranomafana : passez la nuit sur place (le Zomatel et l’Hôtel Vannie sont près de la gare) et prenez un taxi-brousse régional le matin : 7 000 Ar, environ deux heures et demie.",
          "## D’une traite, de nuit",
          "Le car Soatrans de 13:30 pour Manakara (65 000 Ar) passe à Ranomafana vers 03:00, et vous pouvez y descendre. Vous logez au Setam Lodge, à Forêt Australe ou au Karibotel ? Demandez à être déposé devant votre hôtel.",
          "## En voiture ou en avion",
          "Une voiture avec chauffeur depuis Antananarivo coûte environ 100 à 300 dollars américains et met environ 12 heures, avec des arrêts où vous voulez : Antsirabe et Ambositra sont des étapes appréciées. Un vol charter jusqu’à Fianarantsoa dure environ une heure, à réserver auprès d’une agence de voyages."
        ],
        "de": [
          "Ranomafana liegt an der RN25 im Südosten Madagaskars, 412 km von Antananarivo und 65 km von Fianarantsoa. Man kommt nur über die Straße hin, die Frage ist also, wie viel der Reise Sie selbst organisieren möchten.",
          "## Mit dem Reisebus über Fianarantsoa",
          "Cotisse fährt tagsüber und nachts von Antananarivo nach Fianarantsoa für 40.000 Ar; die Fahrt dauert etwa 12 Stunden. Der Tagesbus kommt erst nach den letzten Bussen nach Ranomafana an, also übernachten Sie dort (Zomatel und Hotel Vannie liegen nahe am Busbahnhof) und nehmen morgens ein regionales Taxi-Brousse: 7.000 Ar, etwa zweieinhalb Stunden.",
          "## Durch die Nacht",
          "Der Soatrans-Bus nach Manakara um 13:30 (65.000 Ar) kommt gegen 03:00 durch Ranomafana, und Sie können dort aussteigen. Sie wohnen in der Setam Lodge, in Forêt Australe oder im Karibotel? Lassen Sie sich direkt vor Ihrem Hotel absetzen.",
          "## Mit dem Auto oder dem Flugzeug",
          "Ein Auto mit Fahrer ab Antananarivo kostet etwa 100–300 US-Dollar und braucht rund 12 Stunden, mit Stopps, wo Sie möchten: Antsirabe und Ambositra sind beliebte Pausen. Ein Charterflug nach Fianarantsoa dauert etwa eine Stunde und wird über ein Reisebüro gebucht."
        ],
        "mg": [
          "Eo amin'ny RN25 any atsimo atsinanan'i Madagasikara i Ranomafana, 412 km miala an'Antananarivo ary 65 km miala an'i Fianarantsoa. Amin'ny lalana ihany no ahatongavana, ka ny fanontaniana dia hoe ohatrinona amin'ny dia no tianao hokarakaraina samirery.",
          "## Amin'ny fiara fitateram-bahoaka, mandalo an'i Fianarantsoa",
          "Ny Cotisse dia manana fiara mandeha antoandro sy alina avy any Antananarivo mankany Fianarantsoa amin'ny 40 000 Ar; adiny 12 eo ho eo ny dia. Tonga aorian'ny fiara farany mankany Ranomafana ilay fiara antoandro, ka matory any (akaikin'ny fiantsonana ny Zomatel sy ny Hotel Vannie) ary mandehana taxi-brousse amin'ny maraina: 7 000 Ar, adiny roa sy sasany eo ho eo.",
          "## Mivantana mandritra ny alina",
          "Ny fiaran'ny Soatrans mankany Manakara amin'ny 13:30 (65 000 Ar) dia mandalo an'i Ranomafana amin'ny 03:00 eo ho eo, ary afaka midina eo ianao. Matory ao Setam Lodge, Forêt Australe na Karibotel ve ianao? Angataho ny hampidinana anao eo anoloan'ny hotelinao.",
          "## Amin'ny fiara na amin'ny fiaramanidina",
          "Ny fiara miaraka amin'ny mpamily avy any Antananarivo dia mitentina 100–300 dolara amerikanina eo ho eo ary adiny 12 eo ho eo, mijanona amin'izay tianao: tian'ny maro ny mijanona any Antsirabe sy Ambositra. Adiny iray eo ho eo ny sidina manokana mankany Fianarantsoa, amandrihana amin'ny alalan'ny masoivoho fitsangatsanganana."
        ]
      }
    },
    "when-to-visit": {
      "title": {
        "en": "When to Visit: Ranomafana Season by Season",
        "fr": "Quand venir : Ranomafana saison par saison",
        "de": "Reisezeit: Ranomafana Jahreszeit für Jahreszeit",
        "mg": "Rahoviana no tsara ho avy: Ranomafana isaky ny vanim-potoana"
      },
      "excerpt": {
        "en": "Open all year, but not the same all year: warm, wet months, cooler and drier ones, and the sweet spots in between.",
        "fr": "Ouvert toute l’année, mais jamais tout à fait pareil : des mois chauds et humides, d’autres plus frais et plus secs, et les meilleures périodes entre les deux (2).",
        "de": "Das ganze Jahr geöffnet, aber nie ganz gleich: warme, nasse Monate, kühlere und trockenere, und die besten Wochen dazwischen.",
        "mg": "Misokatra mandavan-taona, nefa tsy mitovy foana: volana mafana sy be orana, volana mangatsiatsiaka sy maina kokoa, ary ireo fotoana tsara indrindra eo anelanelany."
      },
      "body": {
        "en": [
          "Ranomafana National Park is open all year. What changes with the months is the rain, the cold, and which animals are easiest to find.",
          "## November to April: warm and wet",
          "Daytime temperatures sit around 26°C and it is humid, with highs above 28°C from November to February. About 80% of the year’s rain falls in these months, and January to March is cyclone season, when some days are too wet for the trails.",
          "## May to October: cooler and drier",
          "Days are around 22°C and nights can drop to 10°C. June to August is the cold season, when reptiles and some other animals are harder to find. Drier is relative here: it still rains.",
          "## The sweet spots",
          "April, May, September and November bring mild weather and less rain, with animals active again after the cold months. In October and November many lemurs have babies.",
          "Whatever the month, bring a rain shell and sturdy shoes."
        ],
        "fr": [
          "Le parc national de Ranomafana est ouvert toute l’année. Ce qui change avec les mois, c’est la pluie, le froid et les animaux les plus faciles à voir.",
          "## De novembre à avril : chaud et humide",
          "En journée, il fait environ 26 °C et l’air est humide, avec des maximales au-dessus de 28 °C de novembre à février. Environ 80 % de la pluie de l’année tombe pendant ces mois, et de janvier à mars c’est la saison des cyclones, où certains jours sont trop pluvieux pour les sentiers.",
          "## De mai à octobre : plus frais et plus sec",
          "Il fait environ 22 °C en journée et les nuits peuvent descendre à 10 °C. De juin à août, c’est la saison froide, où les reptiles et d’autres animaux sont plus difficiles à trouver. « Plus sec » est relatif ici : il pleut quand même.",
          "## Les meilleures périodes",
          "Avril, mai, septembre et novembre offrent un temps doux et moins de pluie, avec des animaux de nouveau actifs après les mois froids. En octobre et novembre, beaucoup de lémuriens ont des petits.",
          "Quel que soit le mois, prévoyez une veste de pluie et de bonnes chaussures."
        ],
        "de": [
          "Der Nationalpark Ranomafana ist das ganze Jahr geöffnet. Was sich mit den Monaten ändert, sind der Regen, die Kälte und welche Tiere am leichtesten zu finden sind.",
          "## November bis April: warm und nass",
          "Tagsüber hat es etwa 26 °C bei hoher Luftfeuchtigkeit, von November bis Februar über 28 °C. Etwa 80 % des Jahresregens fallen in diesen Monaten, und von Januar bis März ist Zyklonsaison, wenn manche Tage für die Wege zu nass sind.",
          "## Mai bis Oktober: kühler und trockener",
          "Tagsüber etwa 22 °C, nachts bis zu 10 °C. Juni bis August ist die kalte Jahreszeit, in der Reptilien und einige andere Tiere schwerer zu finden sind. Trockener ist hier relativ: Es regnet trotzdem.",
          "## Die besten Monate",
          "April, Mai, September und November bringen mildes Wetter und weniger Regen, und nach den kalten Monaten sind die Tiere wieder aktiv. Im Oktober und November bekommen viele Lemuren Junge.",
          "Egal in welchem Monat: Nehmen Sie eine Regenjacke und festes Schuhwerk mit."
        ],
        "mg": [
          "Misokatra mandavan-taona ny valan-javaboahary Ranomafana. Ny miova arakaraka ny volana dia ny orana, ny hatsiaka, ary ny biby mora hita indrindra.",
          "## Novambra ka hatramin'ny Aprily: mafana sy mando",
          "Eo amin'ny 26°C eo ho eo ny hafanana amin'ny antoandro ary mando ny rivotra, mihoatra ny 28°C manomboka amin'ny Novambra ka hatramin'ny Febroary. Eo amin'ny 80% eo ho eo amin'ny oran'ny taona no milatsaka amin'ireo volana ireo, ary ny Janoary ka hatramin'ny Martsa no vanim-potoanan'ny rivo-doza, izay misy andro be orana loatra ho an'ny lalana.",
          "## Mey ka hatramin'ny Oktobra: mangatsiatsiaka sy maina kokoa",
          "Eo amin'ny 22°C eo ho eo ny antoandro ary mety hidina hatramin'ny 10°C ny alina. Ny Jona ka hatramin'ny Aogositra no vanim-potoana mangatsiaka, izay sarotra kokoa ny hahitana ny biby mandady sy biby hafa. Tsy dia maina loatra eto: mbola misy orana ihany.",
          "## Ireo volana tsara indrindra",
          "Ny Aprily, Mey, Septambra ary Novambra dia mitondra andro mafana antonony sy orana vitsy kokoa, ary mihetsika indray ny biby aorian'ny volana mangatsiaka. Amin'ny Oktobra sy Novambra dia maro ny gidro miteraka.",
          "Na inona na inona volana, mitondrà akanjo fiarovana amin'ny orana sy kiraro matanjaka."
        ]
      }
    },
    "hiring-a-guide": {
      "title": {
        "en": "Hiring a Guide: What MNP Certification Means",
        "fr": "Engager un guide : ce que signifie l’agrément MNP",
        "de": "Einen Guide nehmen: Was die MNP-Zertifizierung bedeutet",
        "mg": "Manakarama mpitari-dalana: inona no dikan'ny fahazoan-dalana avy amin'ny MNP"
      },
      "excerpt": {
        "en": "Guides are mandatory in the park. How the certification works, what a fair rate is, and how to ask for a specialist.",
        "fr": "Les guides sont obligatoires dans le parc. Comment fonctionne l’agrément, quel est un tarif juste, et comment demander un spécialiste.",
        "de": "Guides sind im Park Pflicht. Wie die Zertifizierung funktioniert, was ein fairer Preis ist und wie Sie nach einem Spezialisten fragen.",
        "mg": "Tsy maintsy misy mpitari-dalana ao amin'ny valan-javaboahary. Ahoana no fiasan'ny fahazoan-dalana, inona no vidiny rariny, ary ahoana no hangatahana manampahaizana manokana."
      },
      "body": {
        "en": [
          "Nobody walks Ranomafana National Park alone. A certified Madagascar National Parks guide is required for international visitors, and they are the reason you will actually see the animals.",
          "## Finding one",
          "Ask your hotel to arrange a guide, or turn up at the park and choose from the guides working that day. Guides can’t be booked online.",
          "## What it costs",
          "The guide fee is paid once per group, so it costs less each with more people: 90,000 Ar for Talatakely or Sahamalaotra, 120,000 Ar for Vatoharanana and 150,000 Ar for the Valohoaka trek. One guide takes a group of one to four; groups of five or more need at least two. Travelling solo? Ask the park office to pair you with other visitors.",
          "## Specialists",
          "Specialist guides know the park’s birds, plants, or reptiles and amphibians, and where to find them. They cost 220,000 Ar on any circuit. Birders should ask for one by name.",
          "Whoever you go with, tell them about your fitness and any worries: they will adapt the route to suit you."
        ],
        "fr": [
          "Personne ne parcourt seul le parc national de Ranomafana. Un guide agréé par Madagascar National Parks est obligatoire pour les visiteurs étrangers, et c’est grâce à lui que vous verrez vraiment les animaux.",
          "## En trouver un",
          "Demandez à votre hôtel d’organiser un guide, ou présentez-vous au parc et choisissez parmi les guides présents ce jour-là. On ne peut pas réserver de guide en ligne.",
          "## Combien ça coûte",
          "Le guide se paie une fois par groupe, donc plus vous êtes nombreux, moins c’est cher par personne : 90 000 Ar pour Talatakely ou Sahamalaotra, 120 000 Ar pour Vatoharanana et 150 000 Ar pour la randonnée de Valohoaka. Un guide prend un groupe de une à quatre personnes ; à partir de cinq, il en faut au moins deux. Vous voyagez seul ? Demandez au bureau du parc de vous associer à d’autres visiteurs.",
          "## Les spécialistes",
          "Les guides spécialisés sont experts pour trouver et expliquer les oiseaux, les plantes ou les reptiles et amphibiens du parc, et coûtent 220 000 Ar sur n’importe quel circuit. Les ornithologues ont intérêt à en demander un nommément.",
          "Quel que soit votre guide, parlez-lui de votre forme physique et de vos éventuelles craintes : il adaptera l’itinéraire."
        ],
        "de": [
          "Niemand geht allein durch den Nationalpark Ranomafana. Für internationale Besucher ist ein zertifizierter Guide von Madagascar National Parks Pflicht, und er ist der Grund, warum Sie die Tiere tatsächlich zu sehen bekommen.",
          "## Einen finden",
          "Lassen Sie sich über Ihr Hotel einen Guide vermitteln, oder kommen Sie zum Park und wählen Sie unter den Guides, die an dem Tag arbeiten. Online lassen sich Guides nicht buchen.",
          "## Was es kostet",
          "Die Guidegebühr wird einmal pro Gruppe bezahlt, mit mehr Leuten wird es also für jeden günstiger: 90.000 Ar für Talatakely oder Sahamalaotra, 120.000 Ar für Vatoharanana und 150.000 Ar für die Valohoaka-Wanderung. Ein Guide nimmt eine Gruppe von einer bis vier Personen; ab fünf Personen braucht es mindestens zwei. Allein unterwegs? Bitten Sie das Parkbüro, Sie mit anderen Besuchern zusammenzubringen.",
          "## Spezialisten",
          "Spezial-Guides sind Experten darin, die Vögel, Pflanzen oder Reptilien und Amphibien des Parks zu finden und zu erklären, und kosten auf jedem Rundweg 220.000 Ar. Vogelbeobachter sollten gezielt nach einem fragen.",
          "Mit wem Sie auch gehen: Sagen Sie, wie fit Sie sind und was Sie beschäftigt – der Guide passt die Route an."
        ],
        "mg": [
          "Tsy misy mandeha irery ao amin'ny valan-javaboahary Ranomafana. Tsy maintsy miaraka amin'ny mpitari-dalana nahazo fahazoan-dalana avy amin'ny Madagascar National Parks ny vahiny, ary izy ireo no antony hahitanao marina ny biby.",
          "## Hitady iray",
          "Angataho amin'ny hotelinao ny handahatra mpitari-dalana, na mankanesa any amin'ny valan-javaboahary ary misafidiana amin'ireo mpitari-dalana miasa amin'io andro io. Tsy azo amandrihana amin'ny aterineto ny mpitari-dalana.",
          "## Ohatrinona",
          "Aloa indray mandeha isaky ny vondrona ny saran'ny mpitari-dalana, ka arakaraka ny hamaroan'ny olona no hihenan'ny anjaran'ny tsirairay: 90 000 Ar ho an'ny Talatakely na Sahamalaotra, 120 000 Ar ho an'ny Vatoharanana ary 150 000 Ar ho an'ny dia lavitra Valohoaka. Mpitari-dalana iray no mitondra vondrona olona iray ka hatramin'ny efatra; roa farafahakeliny ho an'ny vondrona olona dimy na mihoatra. Irery ve ianao? Angataho amin'ny biraon'ny valan-javaboahary ny hampiarahana anao amin'ny mpitsidika hafa.",
          "## Manampahaizana manokana",
          "Ireo mpitari-dalana manampahaizana manokana dia mahay mitady sy manazava ny vorona, ny zava-maniry, na ny biby mandady sy ny amfibiana ao amin'ny valan-javaboahary, ary 220 000 Ar ny sarany na inona na inona lalana. Tokony hangataka iray amin'ny anarany ny mpijery vorona.",
          "Na iza na iza miaraka aminao, lazao aminy ny herinao sy izay manahiana anao: hampifanaraka ny lalana aminao izy."
        ]
      }
    },
    "night-walk-etiquette": {
      "title": {
        "en": "Night Walk Etiquette",
        "fr": "Les bonnes manières de la balade nocturne",
        "de": "Benimmregeln für die Nachtwanderung",
        "mg": "Fitondran-tena amin'ny fitsangatsanganana amin'ny alina"
      },
      "excerpt": {
        "en": "Red filters, flash discipline, and why crowding a mouse lemur costs you the sighting anyway.",
        "fr": "Filtres rouges, discipline du flash, et pourquoi encercler un microcèbe vous fait de toute façon rater l’observation.",
        "de": "Rotfilter, Disziplin beim Blitz und warum ein umringter Mausmaki Sie die Sichtung ohnehin kostet.",
        "mg": "Sivana mena, fifehezana ny tselatra, ary nahoana no tsy hahita na inona na inona ianao raha manodidina tsidy iray."
      },
      "body": {
        "en": [
          "The park closes at 17:00, but the forest doesn’t. Night walks run along the RN25 at the forest edge, where brown mouse lemurs, chameleons, tree frogs and leaf-tailed geckos come out after dark.",
          "## Getting there",
          "Arrange a night walk with your daytime guide or your hotel. You will need a private car: taxi-brousses stop running regularly after dusk, and walking the road at night is not considered safe. Walks start around 18:30 and last about an hour; expect to pay about 40,000 Ar per person.",
          "## On the walk",
          "Bring a head torch with a red filter and wear long sleeves. Let your guide find the animals and show you where to look, keep your voice low, and give each animal space: a crowded mouse lemur simply disappears, and nobody sees it.",
          "Leaf-tailed geckos are the prize. They look exactly like dead leaves, so you will walk past one unless someone points it out."
        ],
        "fr": [
          "Le parc ferme à 17:00, mais pas la forêt. Les balades nocturnes se font le long de la RN25, en lisière de forêt, où microcèbes roux, caméléons, rainettes et uroplates sortent à la nuit tombée.",
          "## Pour y aller",
          "Organisez une balade nocturne avec votre guide de la journée ou votre hôtel. Il vous faudra une voiture privée : les taxis-brousses ne circulent plus régulièrement après la tombée de la nuit, et marcher sur la route la nuit n’est pas considéré comme sûr. Les balades commencent vers 18:30 et durent environ une heure ; comptez environ 40 000 Ar par personne.",
          "## Pendant la balade",
          "Emportez une lampe frontale avec un filtre rouge et portez des manches longues. Laissez votre guide trouver les animaux et vous montrer où regarder, parlez à voix basse et laissez de l’espace à chaque animal : un microcèbe encerclé disparaît tout simplement, et personne ne le voit.",
          "Les uroplates sont le trophée. Ils ressemblent exactement à des feuilles mortes : vous passerez à côté sans les voir si personne ne vous les montre."
        ],
        "de": [
          "Der Park schließt um 17:00, der Wald aber nicht. Nachtwanderungen führen an der RN25 entlang am Waldrand, wo Braune Mausmakis, Chamäleons, Laubfrösche und Plattschwanzgeckos nach Einbruch der Dunkelheit herauskommen.",
          "## Hinkommen",
          "Organisieren Sie eine Nachtwanderung über Ihren Guide vom Tag oder Ihr Hotel. Sie brauchen ein privates Auto: Taxi-Brousses fahren nach Einbruch der Dunkelheit nicht mehr regelmäßig, und nachts an der Straße entlangzulaufen gilt als nicht sicher. Die Wanderungen beginnen gegen 18:30 und dauern etwa eine Stunde; rechnen Sie mit etwa 40.000 Ar pro Person.",
          "## Unterwegs",
          "Nehmen Sie eine Stirnlampe mit Rotfilter mit und tragen Sie lange Ärmel. Lassen Sie Ihren Guide die Tiere finden und Ihnen zeigen, wo Sie hinschauen sollen, sprechen Sie leise und lassen Sie jedem Tier Raum: Ein umringter Mausmaki verschwindet einfach, und niemand sieht ihn.",
          "Plattschwanzgeckos sind der Hauptgewinn. Sie sehen genau aus wie welke Blätter, also gehen Sie an einem vorbei, wenn ihn niemand zeigt."
        ],
        "mg": [
          "Mihidy amin'ny 17:00 ny valan-javaboahary, fa tsy ny ala. Ny fitsangatsanganana amin'ny alina dia atao eo amoron'ny RN25 eo amin'ny sisin'ala, izay ivoahan'ny tsidy mena, tana, sahona an-kazo ary androngo rambo ravina rehefa maizina.",
          "## Fandehanana",
          "Alaharo amin'ny mpitari-dalanao antoandro na amin'ny hotelinao ny fitsangatsanganana amin'ny alina. Mila fiara manokana ianao: tsy mandeha matetika intsony ny taxi-brousse rehefa maizina, ary tsy heverina ho azo antoka ny mandeha an-tongotra amin'ny lalana amin'ny alina. Manomboka amin'ny 18:30 eo ho eo ny fitsangatsanganana ary adiny iray eo ho eo no maharitra azy; eo amin'ny 40 000 Ar eo ho eo isan'olona.",
          "## Mandritra ny dia",
          "Mitondrà jiro an-doha misy sivana mena ary mitafy akanjo lava tanana. Avelao ny mpitari-dalanao hitady ny biby sy hanoro anao izay hojerena, mitenena moramora, ary omeo toerana ny biby tsirairay: manjavona fotsiny ny tsidy iray voahodidina, ka tsy misy mahita azy.",
          "Ny androngo rambo ravina no tena loka. Mitovy tanteraka amin'ny ravina maina izy ireo, ka handalo eo akaikiny ianao raha tsy misy manondro azy."
        ]
      }
    },
    "what-to-pack": {
      "title": {
        "en": "What to Pack for a Rainforest Circuit",
        "fr": "Que mettre dans son sac pour un circuit en forêt",
        "de": "Was in den Rucksack gehört für einen Regenwald-Rundweg",
        "mg": "Inona no entina amin'ny dia an'ala"
      },
      "excerpt": {
        "en": "Steep trails, rain in every season and a cash-only gate: what to bring.",
        "fr": "Des sentiers raides, de la pluie en toute saison et un guichet qui n’accepte que les espèces. La courte liste qui compte.",
        "de": "Steile Wege, Regen zu jeder Jahreszeit und eine Kasse, die nur Bargeld nimmt. Die kurze Liste, auf die es ankommt.",
        "mg": "Lalana mideza, orana na inona na inona vanim-potoana, ary vola an-tanana ihany no raisina eo am-bavahady. Ilay lisitra fohy tena ilaina."
      },
      "body": {
        "en": [
          "Ranomafana’s trails are steep, often wet, and a long way from a shop. Bring these:",
          "## For the forest",
          "A rain shell, in every season. Sturdy shoes, because the trails are steep and slippery when wet. Water, and on the long Valohoaka trek, lunch and two (2) litres.",
          "## For after dark",
          "A head torch with a red filter, and long sleeves, for the night walk.",
          "## For the hot springs",
          "Your own towel, and soap if you take a private bath: only hot and cold water are provided. Everyone in the public pool needs a swim cap, which you can buy at the entrance.",
          "## Money",
          "Ariary in cash, in small notes. The park takes cash only, and so do most lodges."
        ],
        "fr": [
          "Les sentiers de Ranomafana sont raides, souvent mouillés et loin de toute boutique. La courte liste qui compte :",
          "## Pour la forêt",
          "Une veste de pluie, en toute saison. De bonnes chaussures, car les sentiers sont raides et glissants quand ils sont mouillés. De l’eau et, pour la longue randonnée de Valohoaka, un déjeuner et deux litres.",
          "## Pour la nuit",
          "Une lampe frontale avec un filtre rouge, et des manches longues, pour la balade nocturne.",
          "## Pour les sources chaudes",
          "Votre serviette, et du savon si vous prenez un bain privé : seules l’eau chaude et l’eau froide sont fournies. Dans la piscine publique, tout le monde doit porter un bonnet de bain, en vente à l’entrée.",
          "## L’argent",
          "Des ariary en espèces, en petites coupures. Le parc n’accepte que les espèces, comme la plupart des hébergements."
        ],
        "de": [
          "Die Wege in Ranomafana sind steil, oft nass und weit weg von jedem Laden. Die kurze Liste, auf die es ankommt:",
          "## Für den Wald",
          "Eine Regenjacke, zu jeder Jahreszeit. Festes Schuhwerk, weil die Wege steil und bei Nässe rutschig sind. Wasser und auf der langen Valohoaka-Wanderung Mittagessen und zwei Liter.",
          "## Für die Nacht",
          "Eine Stirnlampe mit Rotfilter und lange Ärmel für die Nachtwanderung.",
          "## Für die heißen Quellen",
          "Ein eigenes Handtuch und Seife, falls Sie eine Badekabine nehmen: Es gibt nur warmes und kaltes Wasser. Im öffentlichen Becken braucht jeder eine Badekappe, die Sie am Eingang kaufen können.",
          "## Geld",
          "Ariary in bar, in kleinen Scheinen. Der Park nimmt nur Bargeld, die meisten Unterkünfte ebenso."
        ],
        "mg": [
          "Mideza, matetika lena ary lavitra ny fivarotana ny lalana ao Ranomafana. Ilay lisitra fohy tena ilaina:",
          "## Ho an'ny ala",
          "Akanjo fiarovana amin'ny orana, na inona na inona vanim-potoana. Kiraro matanjaka, satria mideza ny lalana ary malama rehefa lena. Rano, ary sakafo antoandro sy rano roa litatra ho an'ny dia lavitra Valohoaka.",
          "## Ho an'ny alina",
          "Jiro an-doha misy sivana mena, ary akanjo lava tanana, ho an'ny fitsangatsanganana amin'ny alina.",
          "## Ho an'ny loharano mafana",
          "Ny lambanao, ary savony raha maka fandroana manokana ianao: rano mafana sy mangatsiaka ihany no omena. Tsy maintsy manao satroka filomanosana ny rehetra ao amin'ny dobo ho an'ny besinimaro, azo vidiana eo am-baravarana.",
          "## Vola",
          "Vola ariary an-tanana, madinika. Vola an-tanana ihany no raisin'ny valan-javaboahary, ary toy izany koa ny ankamaroan'ny toerana hatoriana."
        ]
      }
    },
    "malagasy-dishes": {
      "title": {
        "en": "Eating in Ranomafana: Dishes Worth Ordering",
        "fr": "Manger à Ranomafana : les plats à commander",
        "de": "Essen in Ranomafana: Gerichte, die sich lohnen",
        "mg": "Misakafo eto Ranomafana: sakafo mendrika haniana"
      },
      "excerpt": {
        "en": "Rice at every meal, romazava on a cool evening, voanjobory and zebu steak: what to order and what it costs.",
        "fr": "Du riz à chaque repas, un romazava par une soirée fraîche, du voanjobory et du steak de zébu : que commander, et à quel prix.",
        "de": "Reis zu jeder Mahlzeit, Romazava an einem kühlen Abend, Voanjobory und Zebusteak: was Sie bestellen sollten und was es kostet.",
        "mg": "Vary isaky ny sakafo, romazava amin'ny hariva mangatsiatsiaka, voanjobory ary hena omby natono: inona no hanafarana ary ohatrinona ny vidiny."
      },
      "body": {
        "en": [
          "Rice comes with almost every meal in Ranomafana, served with a laoka: the dish that goes alongside it. Here is where to start.",
          "## Worth ordering",
          "Romazava, the classic meat-and-greens broth, on a cool evening after the rain. Voanjobory, a stew of Bambara groundnuts: the one at Hotel Manja’s restaurant is exceptional. Zebu steak, at Grenat Hotel’s restaurant among others.",
          "## What things cost",
          "At a local hotely, a plate costs around 10,000–30,000 Ar. Hotel restaurants are mostly 12,000–35,000 Ar for a main, and the set dinners at Chez Gaspard and Setam Lodge are 65,000–70,000 Ar.",
          "Some lodge kitchens cook to order, so ask ahead if you are eating where you are not staying."
        ],
        "fr": [
          "À Ranomafana, le riz accompagne presque chaque repas, servi avec un laoka : le plat qui va avec. Voici par où commencer.",
          "## À commander",
          "Le romazava, le bouillon classique de viande et de brèdes, par une soirée fraîche après la pluie. Le voanjobory, un ragoût de pois bambara : celui du restaurant de l’Hôtel Manja est exceptionnel. Le steak de zébu, entre autres au restaurant du Grenat Hotel.",
          "## Combien ça coûte",
          "Dans un hotely local, une assiette coûte environ 10 000–30 000 Ar. Dans les restaurants d’hôtel, un plat coûte le plus souvent 12 000–35 000 Ar, et les dîners en menu chez Gaspard et au Setam Lodge 65 000–70 000 Ar.",
          "Certaines cuisines de lodge préparent à la commande : prévenez à l’avance si vous mangez là où vous ne logez pas."
        ],
        "de": [
          "Reis gehört in Ranomafana zu fast jeder Mahlzeit, serviert mit einem Laoka: dem Gericht, das dazu gegessen wird. Hier ein Anfang.",
          "## Lohnt sich",
          "Romazava, die klassische Brühe aus Fleisch und Blattgemüse, an einem kühlen Abend nach dem Regen. Voanjobory, ein Eintopf aus Bambara-Erdnüssen: Der im Restaurant des Hotel Manja ist hervorragend. Zebusteak, unter anderem im Restaurant des Grenat Hotel.",
          "## Was es kostet",
          "In einem einfachen Hotely kostet ein Teller etwa 10.000–30.000 Ar. In Hotelrestaurants kostet ein Hauptgericht meist 12.000–35.000 Ar, die Abendmenüs bei Chez Gaspard und in der Setam Lodge 65.000–70.000 Ar.",
          "Manche Lodge-Küchen kochen auf Bestellung – sagen Sie also vorher Bescheid, wenn Sie dort essen, wo Sie nicht wohnen."
        ],
        "mg": [
          "Saika isaky ny sakafo no misy vary eto Ranomafana, miaraka amin'ny laoka. Ireto no tokony hanombohana.",
          "## Mendrika hanafarana",
          "Romazava, ilay ro hena sy anana mahazatra, amin'ny hariva mangatsiatsiaka aorian'ny orana. Voanjobory: tsara mihoatra ilay ao amin'ny trano fisakafoan'ny Hotel Manja. Hen'omby natono, ao amin'ny trano fisakafoan'ny Grenat Hotel sy any an-kafa.",
          "## Ohatrinona",
          "Ao amin'ny hotely eto an-toerana dia eo amin'ny 10 000–30 000 Ar eo ho eo ny lovia iray. Ao amin'ny trano fisakafoan'ny hotely dia matetika 12 000–35 000 Ar ny sakafo iray, ary 65 000–70 000 Ar ny sakafo hariva voalamina ao Chez Gaspard sy Setam Lodge.",
          "Misy lakozian'ny lodge mahandro araka ny baiko, ka manontania mialoha raha hisakafo any amin'ny toerana tsy hatoriana ianao."
        ]
      }
    },
    "thermal-springs-explained": {
      "title": {
        "en": "The Thermal Springs, Explained",
        "fr": "Les sources thermales, expliquées",
        "de": "Die Thermalquellen, erklärt",
        "mg": "Ny loharano mafana, hazavaina"
      },
      "excerpt": {
        "en": "Ranomafana means 'hot water'. Why the springs don't smell of sulphur, and three (3) ways to get in.",
        "fr": "Ranomafana signifie « eau chaude ». Pourquoi les sources ne sentent pas le soufre, et trois (3) façons d’en profiter.",
        "de": "Ranomafana bedeutet „heißes Wasser“. Warum die Quellen nicht nach Schwefel riechen, und drei (3) Wege ins warme Wasser.",
        "mg": "\"Rano mafana\" no dikan'i Ranomafana. Nahoana ny loharano no tsy maimbo solifara, ary fomba telo (3) hidirana ao."
      },
      "body": {
        "en": [
          "Ranomafana means “hot water” in Malagasy, and the village is named for its springs.",
          "## No sulphur smell",
          "The town sits above ancient geothermal vents. Their heat warms fresh water near the surface, rather than pumping hot water up from deep below, so the water you swim in has none of the sulphur smell of most hot springs.",
          "## Three ways in",
          "The public Station Thermale, across the Namorona from the football field, has an open-air pool and private bath rooms: 10,000 Ar each (residents 2,000 Ar). The pool is closed on Tuesdays. Massages are booked at the same ticket booth. For something closer to a familiar hot tub, Hotel Thermal, a separate business, rents three private hot-spring pools for 20,000 Ar per person, late evening included."
        ],
        "fr": [
          "Ranomafana signifie « eau chaude » en malgache, et le village tire son nom de ses sources.",
          "## Pas d’odeur de soufre",
          "La ville est bâtie au-dessus d’anciennes cheminées géothermiques. Leur chaleur réchauffe de l’eau douce près de la surface au lieu de faire remonter de l’eau chaude des profondeurs : l’eau dans laquelle vous vous baignez n’a donc aucune odeur de soufre, contrairement à la plupart des sources chaudes.",
          "## Trois façons d’en profiter",
          "La Station Thermale publique, de l’autre côté de la Namorona par rapport au terrain de football, a une piscine en plein air et des cabines de bain privées : 10 000 Ar chacune (résidents 2 000 Ar). La piscine est fermée le mardi. Les massages se réservent au même guichet. Pour quelque chose de plus proche d’un jacuzzi classique, l’Hôtel Thermal, une entreprise distincte, loue trois bassins thermaux privés pour 20 000 Ar par personne, y compris tard le soir."
        ],
        "de": [
          "Ranomafana bedeutet auf Madagassisch „heißes Wasser“, und der Ort ist nach seinen Quellen benannt.",
          "## Kein Schwefelgeruch",
          "Der Ort liegt über uralten geothermischen Spalten. Ihre Wärme erhitzt Süßwasser nahe der Oberfläche, statt heißes Wasser aus großer Tiefe nach oben zu drücken, daher fehlt dem Wasser, in dem Sie baden, der Schwefelgeruch der meisten heißen Quellen.",
          "## Drei Möglichkeiten",
          "Die öffentliche Station Thermale, gegenüber dem Fußballplatz auf der anderen Seite der Namorona, hat ein Freibecken und private Badekabinen: je 10.000 Ar (Einheimische 2.000 Ar). Das Becken ist dienstags geschlossen. Massagen bucht man am selben Schalter. Wer es eher wie einen vertrauten Whirlpool mag: Das Hotel Thermal, ein eigener Betrieb, vermietet drei private Thermalbecken für 20.000 Ar pro Person, auch spätabends."
        ],
        "mg": [
          "Ny hoe Ranomafana dia midika hoe \"rano mafana\", ary ny loharanony no nanomezana anarana ny tanàna.",
          "## Tsy misy fofona solifara",
          "Eo ambonin'ny lavaka geotermaly taloha ny tanàna. Ny hafanan'ireo no manafana rano madio eo akaikin'ny ambony, fa tsy manintona rano mafana avy any amin'ny lalina, ka tsy misy fofona solifara tahaka ny ankamaroan'ny loharano mafana ny rano ilomanosanao.",
          "## Fomba telo",
          "Ny Station Thermale ho an'ny besinimaro, ampitan'ny Namorona manoloana ny kianja baolina kitra, dia manana dobo any ivelany sy efitra fandroana manokana: 10 000 Ar avy (mponina 2 000 Ar). Mihidy isaky ny Talata ny dobo. Eo amin'io varavarankely io ihany no amandrihana fanorana. Raha tianao kokoa ny dobo rano mafana mahazatra, ny Hotel Thermal, orinasa hafa, dia manofa dobo rano mafana manokana telo amin'ny 20 000 Ar isan'olona, eny fa na dia alina be aza."
        ]
      }
    },
    "how-voi-works": {
      "title": {
        "en": "Community Conservation: How a VOI Works",
        "fr": "Conservation communautaire : comment fonctionne un VOI",
        "de": "Naturschutz durch Gemeinden: wie ein VOI funktioniert",
        "mg": "Fiarovana ataon'ny fiaraha-monina: ahoana no fiasan'ny VOI"
      },
      "excerpt": {
        "en": "Madagascar's GELOSE framework hands forest management to local associations. What that looks like on the ground near Ranomafana.",
        "fr": "La loi malgache GELOSE confie la gestion des forêts à des associations locales. Ce que cela donne sur le terrain autour de Ranomafana.",
        "de": "Madagaskars GELOSE-Gesetz überträgt die Waldverwaltung an örtliche Vereine. Wie das rund um Ranomafana vor Ort aussieht.",
        "mg": "Ny lalàna GELOSE eto Madagasikara dia manome ny fitantanana ny ala ho an'ny fikambanana eto an-toerana. Ny endriny eny an-tsaha manodidina an'i Ranomafana."
      },
      "body": {
        "en": [
          "A VOI is a local community association that has taken over the management of its forest from the state, under Madagascar’s community forest-management law, GELOSE. Around Ranomafana, two (2) VOIs welcome visitors.",
          "## VOI Mitsinjo, Ambatolahy",
          "Run by VOI Ambatolahy, this community-managed forest reserve offers day and night walks with community guides, and the fees go straight to the village rather than to the national park. No park ticket is needed.",
          "## Ambohimagneva Community Reserve",
          "Run by VOI An-tsaha Magneva Miray, a 75-hectare reserve bordering the national park, about 3 km from town on foot. Trails and a river waterfall are open to visitors, with guides certified by Madagascar National Parks and research links to Centre ValBio.",
          "Visiting a community reserve puts money directly into the hands of the people who look after the forest."
        ],
        "fr": [
          "Un VOI est une association communautaire locale qui a repris à l’État la gestion de sa forêt, dans le cadre de la loi malgache sur la gestion communautaire des forêts, la GELOSE. Autour de Ranomafana, deux VOI accueillent des visiteurs.",
          "## VOI Mitsinjo, Ambatolahy",
          "Gérée par le VOI Ambatolahy, cette réserve forestière communautaire propose des balades de jour et de nuit avec des guides communautaires, et les droits vont directement au village plutôt qu’au parc national. Pas besoin de billet du parc.",
          "## Réserve communautaire d’Ambohimagneva",
          "Gérée par le VOI An-tsaha Magneva Miray, une réserve de 75 hectares en bordure du parc national, à environ 3 km du village à pied. Des sentiers et une cascade sur la rivière sont ouverts aux visiteurs, avec des guides agréés par Madagascar National Parks et des liens de recherche avec le Centre ValBio.",
          "Visiter une réserve communautaire, c’est mettre de l’argent directement entre les mains de ceux qui prennent soin de la forêt."
        ],
        "de": [
          "Ein VOI ist ein örtlicher Gemeindeverein, der die Verwaltung seines Waldes vom Staat übernommen hat, nach Madagaskars Gesetz über die gemeinschaftliche Waldverwaltung, GELOSE. Rund um Ranomafana empfangen zwei VOIs Besucher.",
          "## VOI Mitsinjo, Ambatolahy",
          "Dieses gemeindeverwaltete Waldreservat wird von VOI Ambatolahy geführt und bietet Tag- und Nachtwanderungen mit Gemeinde-Guides an; die Gebühren gehen direkt an das Dorf statt an den Nationalpark. Ein Parkticket ist nicht nötig.",
          "## Gemeindereservat Ambohimagneva",
          "Ein 75 Hektar großes Reservat des VOI An-tsaha Magneva Miray am Rand des Nationalparks, etwa 3 km zu Fuß vom Ort. Wege und ein Wasserfall am Fluss sind für Besucher geöffnet, mit von Madagascar National Parks zertifizierten Guides und Forschungsverbindungen zum Centre ValBio.",
          "Wer ein Gemeindereservat besucht, gibt das Geld direkt den Menschen, die sich um den Wald kümmern."
        ],
        "mg": [
          "Ny VOI dia fikambanan'ny fiaraha-monina eto an-toerana izay nandray tamin'ny fanjakana ny fitantanana ny alany, araka ny lalàna malagasy momba ny fitantanana ny ala ataon'ny fiaraha-monina, ny GELOSE. Manodidina an'i Ranomafana dia VOI roa no mandray mpitsidika.",
          "## VOI Mitsinjo, Ambatolahy",
          "Tantanan'ny VOI Ambatolahy, ity ala tahiry tantanan'ny fiaraha-monina ity dia manolotra fitsangatsanganana atoandro sy alina miaraka amin'ny mpitari-dalana avy amin'ny fiaraha-monina, ary mankany amin'ny tanàna mivantana ny sarany fa tsy any amin'ny valan-javaboahary. Tsy ilaina ny tapakilan'ny valan-javaboahary.",
          "## Tahirin'ny fiaraha-monina Ambohimagneva",
          "Tahiry 75 hektara tantanan'ny VOI An-tsaha Magneva Miray, mifanila amin'ny valan-javaboahary, 3 km eo ho eo an-tongotra miala ny tanàna. Misokatra ho an'ny mpitsidika ny lalana sy riandrano iray eo amin'ny renirano, miaraka amin'ny mpitari-dalana nahazo fahazoan-dalana avy amin'ny Madagascar National Parks ary fifandraisana amin'ny Centre ValBio amin'ny fikarohana.",
          "Ny fitsidihana tahirin'ny fiaraha-monina dia mametraka vola mivantana eo an-tanan'ireo olona mikarakara ny ala."
        ]
      }
    }
  }
};

if (typeof window !== "undefined") window.LISTING_TRANSLATIONS = LISTING_TRANSLATIONS;
