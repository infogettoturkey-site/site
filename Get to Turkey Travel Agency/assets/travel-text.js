'use strict';
// Product IDs match katalog.js. Prices and images stay in the original catalog.
const travelText = {
  "en": {
    "kapadokya": {
      "title": "Cappadocia tour",
      "place": "Nevşehir, Türkiye",
      "duration": "2 nights, 3 days",
      "style": "From Istanbul • Coach",
      "desc": "Watch balloons drift over Göreme, meet the potters of Avanos and catch sunset in Red Valley.",
      "plan": "Uçhisar / Overnight coach from Istanbul, Pigeon Valley viewpoints and hotel check-in.|Göreme and Avanos / Optional sunrise flight, open-air museum, Paşabağ and pottery workshops.|Underground city / Explore Kaymaklı and stop at Salt Lake on the way back.",
      "inc": "Coach, two nights, breakfast and guide",
      "extra": "Balloon flight, museum tickets, lunches and dinners"
    },
    "kahire": {
      "title": "Cairo and the pyramids",
      "place": "Cairo, Egypt",
      "duration": "3 nights, 4 days",
      "style": "From Istanbul • Flight",
      "desc": "Trace ancient Egypt from Giza to the Nile, then browse the spice and copper stalls of Khan el-Khalili.",
      "plan": "Arrival / Airport welcome, city overview and check-in.|Giza / Optional full day at the pyramids, Sphinx and museum.|Old Cairo / Free time at the bazaar and optional evening Nile cruise.|Return / Airport transfer after breakfast per flight time.",
      "inc": "Return economy flights, transfers, city introduction and three nights with breakfast",
      "extra": "Giza and museum tour, admissions, visa, departure tax and cruise"
    },
    "karadeniz": {
      "title": "Black Sea highlands",
      "place": "Trabzon & Rize, Türkiye",
      "duration": "4 nights, 5 days",
      "style": "From Istanbul • Coach",
      "desc": "Five days among tea gardens, misty plateaus, stone bridges and the wooden houses of Ayder.",
      "plan": "Trabzon / Overnight drive, city walk and Boztepe views.|Maçka / Sümela Monastery in Altındere Valley and a local food stop.|Uzungöl / Lakeside walk and photos near Çaykara.|Fırtına Valley / Bridges, Çamlıhemşin and Ayder. Extra highland trip weather permitting.|Rize / Tea garden and return to Istanbul.",
      "inc": "Coach, four nights, breakfast and guide",
      "extra": "Highland minibus, museum fees and extra meals"
    },
    "fethiye": {
      "title": "Ölüdeniz and Butterfly Valley",
      "place": "Fethiye, Muğla",
      "duration": "Day trip",
      "style": "From Ölüdeniz • Boat",
      "desc": "Swim in turquoise bays and see the valley’s cliffs from the sea.",
      "plan": "Ölüdeniz / Meet on the beach and board in the morning.|Butterfly Valley / Go ashore for free time if seas allow.|Bays / Lunch on board, swimming and afternoon return.",
      "inc": "Boat trip and lunch",
      "extra": "Valley entry, drinks and pier transfer"
    },
    "istanbul": {
      "title": "Historic Istanbul walking tour",
      "place": "Sultanahmet, Istanbul",
      "duration": "Day trip",
      "style": "Istanbul • Walking",
      "desc": "Follow Byzantine and Ottoman traces from the Hippodrome monuments to the tiles of the Blue Mosque.",
      "plan": "Sultanahmet / Meet at the German Fountain and see the Hippodrome.|Historic square / Blue Mosque and Hagia Sophia area subject to visiting hours.|Gülhane / Walk along the palace walls to the park, then free time in Eminönü.",
      "inc": "Guided walk",
      "extra": "Meals, transport and admission fees"
    },
    "pamukkale": {
      "title": "Pamukkale and Hierapolis",
      "place": "Pamukkale, Denizli",
      "duration": "Day trip",
      "style": "From Izmir • Coach",
      "desc": "Walk barefoot on white travertine terraces and look out from the ancient theatre.",
      "plan": "Izmir / Morning departure for Denizli.|Hierapolis / Guided walk through ancient streets, theatre and necropolis.|Terraces / Walk open paths, take photos and return to Izmir in the evening.",
      "inc": "Return transport and guide",
      "extra": "Site and pool admission, meals"
    },
    "mardin": {
      "title": "Mardin and Midyat",
      "place": "Mardin, Türkiye",
      "duration": "2 nights, 3 days",
      "style": "From Istanbul • Flight",
      "desc": "Discover carved limestone façades, vaulted alleys and silversmiths’ filigree workshops.",
      "plan": "Old Mardin / Zinciriye Madrasa area and bazaar after arrival.|Midyat / Mor Gabriel Monastery, guesthouses and time at filigree workshops.|Dara / Ancient cisterns and monastery before airport transfer.",
      "inc": "Economy flight, two nights with breakfast, local transport and guide",
      "extra": "Site tickets and extra meals"
    },
    "efes": {
      "title": "Ephesus and Şirince",
      "place": "Selçuk, İzmir",
      "duration": "Day trip",
      "style": "From Izmir • Coach",
      "desc": "From the marble streets of Ephesus and the Library of Celsus to the stone lanes of Şirince.",
      "plan": "Selçuk / Morning from Izmir, stop near the House of the Virgin Mary.|Ephesus / Curetes Street, library and Great Theatre.|Şirince / Free time and evening return to Izmir.",
      "inc": "Transport and guide",
      "extra": "Museums, site fees, tastings and meals"
    },
    "antalya": {
      "title": "Perge, Aspendos and Side",
      "place": "Antalya, Türkiye",
      "duration": "Day trip",
      "style": "From Antalya • Minibus",
      "desc": "Explore three ancient Pamphylian cities, from colonnades to Apollo’s seaside temple.",
      "plan": "Perge / Depart central Antalya and walk the ruins.|Aspendos / Roman theatre, aqueducts and lunch stop.|Side / Temple, harbour and free time before returning to Antalya.",
      "inc": "Local transport and guide",
      "extra": "Museum fees and personal expenses"
    },
    "luksor": {
      "title": "Cairo, Aswan and Luxor",
      "place": "Nile Valley, Egypt",
      "duration": "7 nights, 8 days",
      "style": "From Istanbul • Flight",
      "desc": "Follow the Nile from Cairo’s bustling bazaars to Luxor’s temples, then relax on the Red Sea.",
      "plan": "Cairo / Arrival and city introduction.|Giza / Optional pyramids and overnight departure for Aswan.|Aswan / Nile walk and optional Philae visit.|Edfu / Through the Nile Valley to Luxor.|Luxor / Optional Karnak and Valley of the Kings tour.|Hurghada / Transfer to the coast.|Red Sea / Beach time or boat trip.|Return / Airport transfer according to flight time.",
      "inc": "Economy flight, six hotel nights, one night in transit and intercity transfers",
      "extra": "Excursions, museums, visa, fees and personal expenses"
    },
    "sarm": {
      "title": "Sharm El Sheikh holiday",
      "place": "Sharm El Sheikh, Egypt",
      "duration": "4 nights, 5 days",
      "style": "From Istanbul • Flight",
      "desc": "Set your own pace on the Red Sea with beach walks and boat trips to coral reefs.",
      "plan": "Arrival / Airport transfer and check-in.|Beach / Free day and evening in Naama Bay.|Reefs / Optional snorkelling cruise.|Old market / Relax at the hotel and explore the bazaar in the evening.|Return / Airport transfer and flight to Istanbul.",
      "inc": "Economy flight, four nights and airport transfer",
      "extra": "Applicable visa and fees, water activities and excursions"
    },
    "kemer-otel": {
      "title": "Kemer beach resorts",
      "place": "Kemer, Antalya",
      "duration": "Per night",
      "style": "All inclusive",
      "desc": "Enjoy the beach and pool near Kemer. Mention family rooms or quieter buildings in your request.",
      "plan": "Room / Starting estimate for a standard double.|Resort / Check beach distance, access and pool season when choosing.|Dining / All-inclusive menus and hours vary by resort.",
      "inc": "Standard double room and resort’s all-inclusive plan",
      "extra": "Transfers, speciality restaurants and off-site activities"
    },
    "goreme-otel": {
      "title": "Stone hotels in Göreme",
      "place": "Cappadocia, Nevşehir",
      "duration": "Per night",
      "style": "Bed & breakfast",
      "desc": "Stay near Göreme’s stone streets. Ask for a terrace with sunrise views in your notes.",
      "plan": "Room / Stone double room or similar boutique room.|Location / Options by walking distance to central Göreme.|Breakfast / Local produce.",
      "inc": "Standard double and breakfast",
      "extra": "Balloon ride, view upgrade and transfer"
    },
    "sirkeci-otel": {
      "title": "Sirkeci city hotels",
      "place": "Fatih, Istanbul",
      "duration": "Per night",
      "style": "Bed & breakfast",
      "desc": "Stay close to the ferries, tram and historic peninsula in Sirkeci.",
      "plan": "Room / Standard double in a city hotel.|Location / Walk to Eminönü and Gülhane.|Breakfast / Priority for breakfast-inclusive options.",
      "inc": "Double room and breakfast",
      "extra": "Parking, airport transfer and extra meals"
    },
    "istanbul-transfer": {
      "title": "Istanbul Airport – Sultanahmet",
      "place": "Istanbul • IST",
      "duration": "One way",
      "style": "Private vehicle",
      "desc": "Private transport to or from Sultanahmet. We agree on the closest accessible point for pedestrian streets.",
      "plan": "Meeting / We send the meeting point via WhatsApp based on your flight.|Journey / One-way private minivan sized for your luggage.",
      "inc": "Vehicle and driver for one trip",
      "extra": "Extra stops, waiting and return"
    },
    "antalya-transfer": {
      "title": "Antalya Airport – Belek",
      "place": "Antalya • AYT",
      "duration": "One way",
      "style": "Private vehicle",
      "desc": "Private transfer between the airport and Belek hotels timed to your flight.",
      "plan": "Meeting / Details for the terminal or hotel entrance.|Journey / Direct trip in your chosen direction.",
      "inc": "Private vehicle and driver",
      "extra": "Detours, waiting and return"
    },
    "kayseri-transfer": {
      "title": "Kayseri Airport – Göreme",
      "place": "Kayseri • ASR & Cappadocia",
      "duration": "One way",
      "style": "Private vehicle",
      "desc": "Arrange a private ride between Kayseri Erkilet Airport and your Göreme hotel.",
      "plan": "Meeting / Terminal or hotel location confirmed via WhatsApp.|Journey / Transfer with luggage to the agreed address.",
      "inc": "Private vehicle and driver, one way",
      "extra": "Extra stop and return"
    },
    "balon": {
      "title": "Cappadocia hot air balloon flight",
      "place": "Göreme, Nevşehir",
      "duration": "About 1 hour",
      "style": "Sunrise",
      "desc": "See the fairy chimneys at sunrise. Flights depend on weather and permission that morning.",
      "plan": "Preparation / Meet the crew before sunrise.|Flight / About one hour following the wind.|Return / Meet on landing and return to your hotel.",
      "inc": "Standard basket and Göreme hotel transfer",
      "extra": "Private basket and transfers outside the area"
    },
    "bodrum": {
      "title": "Orak Island boat trip",
      "place": "Bodrum, Muğla",
      "duration": "Day trip",
      "style": "Boat trip",
      "desc": "Sail from Bodrum to crystal-clear bays. Afternoon stops depend on the wind.",
      "plan": "Departure / Morning at Bodrum harbour.|Orak Island / Swimming if conditions allow and lunch on board.|Return / Back to port after the final stop.",
      "inc": "Boat trip and lunch",
      "extra": "Drinks and transport to the port"
    },
    "dalis": {
      "title": "Scuba diving in Kemer",
      "place": "Kemer, Antalya",
      "duration": "Day trip",
      "style": "With an instructor",
      "desc": "Discover the underwater world in Kemer with a dive tailored to your experience.",
      "plan": "Meeting / Board at Kemer harbour and meet your instructor.|Dive / Equipment briefing and supervised dive in a bay chosen by the team.|Return / Rest on board before returning to port.",
      "inc": "Boat, basic equipment and instructor",
      "extra": "Underwater photos and hotel transfer"
    },
    "atv": {
      "title": "Göreme quad safari",
      "place": "Cappadocia, Nevşehir",
      "duration": "2 hours",
      "style": "Guided trail",
      "desc": "Ride through valleys and stop among the rock formations. Up to two people per quad.",
      "plan": "Start / Collect equipment and hear about the trail.|Valleys / Follow the guide’s route with photo stops.",
      "inc": "Two hours on a quad, helmet and guide",
      "extra": "Sunset surcharge and private transfer"
    }
  },
  "de": {
    "kapadokya": {
      "title": "Kappadokien-Rundreise",
      "place": "Nevşehir, Türkei",
      "duration": "2 Nächte, 3 Tage",
      "style": "Ab Istanbul • Bus",
      "desc": "Schau den Ballons über Göreme und den Töpfern in Avanos zu. Erlebe den Sonnenuntergang im Roten Tal.",
      "plan": "Uçhisar / Nachtbus ab Istanbul, Aussicht im Taubental und Hotelbezug.|Göreme und Avanos / Optionaler Ballonflug, Freilichtmuseum, Paşabağ und Töpfereien.|Unterirdische Stadt / Kaymaklı und Fotostopp am Salzsee auf der Rückfahrt.",
      "inc": "Bus, zwei Nächte, Frühstück und Reiseleitung",
      "extra": "Ballonfahrt, Museumseintritte, Mittag- und Abendessen"
    },
    "kahire": {
      "title": "Kairo und die Pyramiden",
      "place": "Kairo, Ägypten",
      "duration": "3 Nächte, 4 Tage",
      "style": "Ab Istanbul • Flug",
      "desc": "Vom Gizeh-Plateau zum Nil und zu den Gewürz- und Kupferständen im Chan el-Chalili.",
      "plan": "Ankunft / Empfang am Flughafen, Stadtrundfahrt und Hotel.|Gizeh / Optionaler Tagesausflug zu Pyramiden, Sphinx und Museum.|Alt-Kairo / Freizeit im Basar und optionale Nilfahrt am Abend.|Rückreise / Nach dem Frühstück je nach Flugzeit zum Flughafen.",
      "inc": "Economy-Hin- und Rückflug, Transfers, Stadtrundfahrt und drei Nächte mit Frühstück",
      "extra": "Gizeh- und Museumstour, Eintritte, Visum, Ausreisegebühr und Bootsfahrt"
    },
    "karadeniz": {
      "title": "Schwarzmeerhochland",
      "place": "Trabzon und Rize, Türkei",
      "duration": "4 Nächte, 5 Tage",
      "style": "Ab Istanbul • Bus",
      "desc": "Fünf Tage zwischen Teegärten, nebligen Hochebenen, Steinbrücken und Holzhäusern in Ayder.",
      "plan": "Trabzon / Nach der Nachtfahrt Stadtbummel und Aussicht vom Boztepe.|Maçka / Kloster Sümela im Altındere-Tal und Essenspause.|Uzungöl / Seespaziergang und Fotos bei Çaykara.|Fırtına-Tal / Brücken, Çamlıhemşin und Ayder. Zusatzausflug je nach Wetter.|Rize / Teegarten und Rückfahrt nach Istanbul.",
      "inc": "Bus, vier Nächte, Frühstück und Reiseleitung",
      "extra": "Bergminibus, Museen und zusätzliche Mahlzeiten"
    },
    "fethiye": {
      "title": "Ölüdeniz und Schmetterlingstal",
      "place": "Fethiye, Muğla",
      "duration": "Tagesausflug",
      "style": "Ab Ölüdeniz • Boot",
      "desc": "Schwimme in türkisblauen Buchten und bewundere die Klippen vom Meer aus.",
      "plan": "Ölüdeniz / Morgens am Strand treffen und an Bord gehen.|Schmetterlingstal / Landgang mit Freizeit bei ruhiger See.|Buchten / Mittagessen an Bord, Badepausen und Rückkehr am Nachmittag.",
      "inc": "Bootstour und Mittagessen",
      "extra": "Taleintritt, Getränke und Fahrt zum Pier"
    },
    "istanbul": {
      "title": "Istanbuls historische Halbinsel",
      "place": "Sultanahmet, Istanbul",
      "duration": "Tagesausflug",
      "style": "Istanbul • Zu Fuß",
      "desc": "Entdecke Byzanz und das Osmanische Reich zwischen Hippodrom und Blauer Moschee.",
      "plan": "Sultanahmet / Treffen am Deutschen Brunnen und Hippodrom.|Historischer Platz / Blaue Moschee und Umgebung der Hagia Sophia je nach Öffnungszeit.|Gülhane / An der Palastmauer zum Park, dann Freizeit in Eminönü.",
      "inc": "Geführter Rundgang",
      "extra": "Essen, Fahrten und Eintrittsgelder"
    },
    "pamukkale": {
      "title": "Pamukkale und Hierapolis",
      "place": "Pamukkale, Denizli",
      "duration": "Tagesausflug",
      "style": "Ab Izmir • Bus",
      "desc": "Gehe barfuß über die weißen Kalkterrassen und blicke vom antiken Theater ins Tal.",
      "plan": "Izmir / Morgens nach Denizli.|Hierapolis / Führung durch antike Straßen, Theater und Nekropole.|Terrassen / Offene Wege und Fotopausen, abends zurück nach Izmir.",
      "inc": "Hin- und Rückfahrt und Führung",
      "extra": "Eintritt zu Stätte und Bad, Essen"
    },
    "mardin": {
      "title": "Mardin und Midyat",
      "place": "Mardin, Türkei",
      "duration": "2 Nächte, 3 Tage",
      "style": "Ab Istanbul • Flug",
      "desc": "Entdecke Kalksteinfassaden, gewölbte Gassen und filigrane Silberarbeiten.",
      "plan": "Alt-Mardin / Nach Ankunft zur Zinciriye-Medrese und zum Basar.|Midyat / Kloster Mor Gabriel, Gästehäuser und Freizeit bei Silberschmieden.|Dara / Antike Zisternen und Kloster vor dem Flughafentransfer.",
      "inc": "Economyflug, zwei Nächte mit Frühstück, Fahrten vor Ort und Führung",
      "extra": "Eintritte und weitere Mahlzeiten"
    },
    "efes": {
      "title": "Ephesos und Şirince",
      "place": "Selçuk, İzmir",
      "duration": "Tagesausflug",
      "style": "Ab Izmir • Bus",
      "desc": "Von der Celsus-Bibliothek und den Marmorstraßen von Ephesos zu den Steingassen von Şirince.",
      "plan": "Selçuk / Morgens ab Izmir, Halt am Haus der Mutter Maria.|Ephesos / Kuretenstraße, Bibliothek und großes Theater.|Şirince / Freizeit und abends zurück nach Izmir.",
      "inc": "Fahrt und Führung",
      "extra": "Museen, Eintritte, Verkostungen und Essen"
    },
    "antalya": {
      "title": "Perge, Aspendos und Side",
      "place": "Antalya, Türkei",
      "duration": "Tagesausflug",
      "style": "Ab Antalya • Minibus",
      "desc": "Drei antike Städte Pamphyliens, von Säulenstraßen bis zum Apollontempel am Meer.",
      "plan": "Perge / Ab Antalya zu Fuß durch die Ruinen.|Aspendos / Römisches Theater, Aquädukte und Essenspause.|Side / Tempel, Hafen und Freizeit vor der Rückfahrt nach Antalya.",
      "inc": "Regionaler Transport und Führung",
      "extra": "Museumseintritte und persönliche Ausgaben"
    },
    "luksor": {
      "title": "Kairo, Assuan und Luxor",
      "place": "Niltal, Ägypten",
      "duration": "7 Nächte, 8 Tage",
      "style": "Ab Istanbul • Flug",
      "desc": "Folge dem Nil von Kairos Basaren zu Luxors Tempeln und weiter zum Roten Meer.",
      "plan": "Kairo / Ankunft und Stadtrundfahrt.|Gizeh / Optional Pyramiden, nachts nach Assuan.|Assuan / Nilspaziergang und optional Philae.|Edfu / Durchs Niltal nach Luxor.|Luxor / Optional Karnak und Tal der Könige.|Hurghada / Transfer zur Küste.|Rotes Meer / Strand oder Bootsfahrt.|Rückreise / Flughafentransfer je nach Abflug.",
      "inc": "Economyflug, sechs Hotelnächte, eine Nacht unterwegs und Transfers zwischen Städten",
      "extra": "Ausflüge, Museen, Visum, Gebühren und persönliche Ausgaben"
    },
    "sarm": {
      "title": "Urlaub in Scharm el-Scheich",
      "place": "Scharm el-Scheich, Ägypten",
      "duration": "4 Nächte, 5 Tage",
      "style": "Ab Istanbul • Flug",
      "desc": "Entspanne am Roten Meer mit Strandspaziergängen und Bootstouren zu Korallenriffen.",
      "plan": "Ankunft / Transfer und Hotelbezug.|Strand / Freier Tag und abends Naama Bay.|Riffe / Optionale Schnorcheltour per Boot.|Alter Markt / Hotelzeit und abends Basarbummel.|Rückreise / Transfer und Flug nach Istanbul.",
      "inc": "Economyflug, vier Nächte und Flughafentransfer",
      "extra": "Eventuelle Visa und Gebühren, Wassersport und Ausflüge"
    },
    "kemer-otel": {
      "title": "Badeurlaub in Kemer",
      "place": "Kemer, Antalya",
      "duration": "Pro Nacht",
      "style": "All-inclusive",
      "desc": "Strand und Pool in Kemer. Wünsche für Familienzimmer oder ruhige Lage bitte angeben.",
      "plan": "Zimmer / Richtpreis für ein Standard-Doppelzimmer.|Anlage / Strandentfernung, Zugang und Poolsaison bei Auswahl klären.|Verpflegung / All-inclusive-Angebot und Zeiten variieren.",
      "inc": "Standard-Doppelzimmer mit All-inclusive-Verpflegung",
      "extra": "Transfer, Spezialitätenrestaurants und externe Aktivitäten"
    },
    "goreme-otel": {
      "title": "Steinhotels in Göreme",
      "place": "Kappadokien, Nevşehir",
      "duration": "Pro Nacht",
      "style": "Mit Frühstück",
      "desc": "Kleine Hotels an Göremes Steingassen. Terrasse mit Blick zum Sonnenaufgang auf Wunsch anfragen.",
      "plan": "Zimmer / Steinzimmer für zwei oder ähnliches Boutiquezimmer.|Lage / Nach Fußweg ins Zentrum von Göreme.|Frühstück / Regionale Produkte.",
      "inc": "Standard-Doppelzimmer und Frühstück",
      "extra": "Ballonfahrt, Aussichtszuschlag und Transfer"
    },
    "sirkeci-otel": {
      "title": "Stadthotels in Sirkeci",
      "place": "Fatih, Istanbul",
      "duration": "Pro Nacht",
      "style": "Mit Frühstück",
      "desc": "Wohnen nahe Fähren, Straßenbahn und historischer Halbinsel.",
      "plan": "Zimmer / Standard-Doppelzimmer im Stadthotel.|Lage / Fußwege nach Eminönü und Gülhane.|Frühstück / Angebote mit Frühstück bevorzugt.",
      "inc": "Doppelzimmer und Frühstück",
      "extra": "Parkplatz, Flughafentransfer und weitere Mahlzeiten"
    },
    "istanbul-transfer": {
      "title": "Flughafen Istanbul – Sultanahmet",
      "place": "Istanbul • IST",
      "duration": "Einfache Fahrt",
      "style": "Privatfahrzeug",
      "desc": "Privater Transfer. In Fußgängerzonen vereinbaren wir den nächsten erreichbaren Punkt.",
      "plan": "Treffpunkt / Passend zum Flug per WhatsApp.|Fahrt / Eine Strecke im privaten Van mit Platz fürs Gepäck.",
      "inc": "Fahrzeug und Fahrer für eine Strecke",
      "extra": "Zusatzstopps, Wartezeit und Rückfahrt"
    },
    "antalya-transfer": {
      "title": "Flughafen Antalya – Belek",
      "place": "Antalya • AYT",
      "duration": "Einfache Fahrt",
      "style": "Privatfahrzeug",
      "desc": "Privater Transfer zwischen Flughafen und Hotels in Belek passend zum Flug.",
      "plan": "Treffpunkt / Details für Terminal oder Hoteleingang.|Fahrt / Direkt in die gewünschte Richtung.",
      "inc": "Privatfahrzeug mit Fahrer",
      "extra": "Umwege, Wartezeit und Rückfahrt"
    },
    "kayseri-transfer": {
      "title": "Flughafen Kayseri – Göreme",
      "place": "Kayseri • ASR und Kappadokien",
      "duration": "Einfache Fahrt",
      "style": "Privatfahrzeug",
      "desc": "Privatfahrt zwischen dem Flughafen Kayseri Erkilet und deinem Hotel in Göreme.",
      "plan": "Treffpunkt / Terminal oder Hotel per WhatsApp bestätigen.|Fahrt / Mit Gepäck zur vereinbarten Adresse.",
      "inc": "Privatfahrzeug und Fahrer für eine Strecke",
      "extra": "Zusatzstopp und Rückfahrt"
    },
    "balon": {
      "title": "Ballonfahrt in Kappadokien",
      "place": "Göreme, Nevşehir",
      "duration": "Ca. 1 Stunde",
      "style": "Sonnenaufgang",
      "desc": "Feenkamine im Morgenlicht. Die Fahrt hängt von Wetter und Freigabe am Morgen ab.",
      "plan": "Vorbereitung / Treffen mit der Crew vor Sonnenaufgang.|Fahrt / Etwa eine Stunde mit dem Wind.|Rückkehr / Nach der Landung zurück zum Hotel.",
      "inc": "Standardkorb und Hoteltransfer in Göreme",
      "extra": "Privatkorb und Transfers außerhalb"
    },
    "bodrum": {
      "title": "Bootstour zur Insel Orak",
      "place": "Bodrum, Muğla",
      "duration": "Tagesausflug",
      "style": "Bootsausflug",
      "desc": "Von Bodrum zu glasklaren Buchten. Die Stopps richten sich nach dem Wind.",
      "plan": "Start / Morgens am Hafen von Bodrum.|Orak / Bei ruhiger See baden, Mittagessen an Bord.|Rückkehr / Nach dem letzten Stopp zum Hafen.",
      "inc": "Bootstour und Mittagessen",
      "extra": "Getränke und Anfahrt zum Hafen"
    },
    "dalis": {
      "title": "Tauchen in Kemer",
      "place": "Kemer, Antalya",
      "duration": "Tagesausflug",
      "style": "Mit Tauchlehrer",
      "desc": "Erkunde Kemers Unterwasserwelt mit einem Tauchgang passend zu deiner Erfahrung.",
      "plan": "Treffen / Am Hafen an Bord gehen und Tauchlehrer treffen.|Tauchen / Einweisung und begleiteter Tauchgang in der gewählten Bucht.|Rückkehr / An Bord ausruhen und zurück zum Hafen.",
      "inc": "Boot, Grundausrüstung und Tauchlehrer",
      "extra": "Unterwasserfotos und Hoteltransfer"
    },
    "atv": {
      "title": "Quad-Safari in Göreme",
      "place": "Kappadokien, Nevşehir",
      "duration": "2 Stunden",
      "style": "Geführte Tour",
      "desc": "Fahre durch Täler und halte zwischen Felsformationen. Maximal zwei Personen je Quad.",
      "plan": "Start / Ausrüstung und Einweisung am Treffpunkt.|Täler / Geführte Tour mit Fotopausen.",
      "inc": "Zwei Stunden Quad, Helm und Guide",
      "extra": "Sonnenuntergangszuschlag und Privattransfer"
    }
  },
  "ru": {
    "kapadokya": {
      "title": "Тур по Каппадокии",
      "place": "Невшехир, Турция",
      "duration": "3 дня, 2 ночи",
      "style": "Из Стамбула • Автобус",
      "desc": "Понаблюдайте за шарами над Гёреме и гончарами Аваноса, встретьте закат в Красной долине.",
      "plan": "Учхисар / Ночной переезд из Стамбула, Долина голубей и заселение.|Гёреме и Аванос / Полёт на рассвете по желанию, музей под открытым небом, Пашабаг и гончарные мастерские.|Подземный город / Каймаклы и остановка у озера Туз на обратном пути.",
      "inc": "Автобус, две ночи, завтраки и гид",
      "extra": "Полёт, билеты в музеи, обеды и ужины"
    },
    "kahire": {
      "title": "Каир и пирамиды",
      "place": "Каир, Египет",
      "duration": "4 дня, 3 ночи",
      "style": "Из Стамбула • Самолёт",
      "desc": "От плато Гиза до Нила и лавок со специями и медью на базаре Хан-эль-Халили.",
      "plan": "Прибытие / Встреча в аэропорту, обзорная поездка и заселение.|Гиза / По желанию день у пирамид, Сфинкса и в музее.|Старый Каир / Свободное время на базаре и вечерняя прогулка по Нилу по желанию.|Обратно / После завтрака выезд в аэропорт к рейсу.",
      "inc": "Перелёт экономклассом туда и обратно, трансферы, обзорная экскурсия и три ночи с завтраками",
      "extra": "Экскурсия в Гизу и музей, билеты, виза, выездной сбор и прогулка по Нилу"
    },
    "karadeniz": {
      "title": "Плато Чёрного моря",
      "place": "Трабзон и Ризе, Турция",
      "duration": "5 дней, 4 ночи",
      "style": "Из Стамбула • Автобус",
      "desc": "Пять дней среди чайных садов, туманных гор, каменных мостов и деревянных домов Айдера.",
      "plan": "Трабзон / После ночной дороги прогулка и виды с Бозтепе.|Мачка / Монастырь Сумела в долине Алтындере и обеденная остановка.|Узунгёль / Прогулка у озера и фото в Чайкаре.|Долина Фыртына / Мосты, Чамлыхемшин и Айдер. Дополнительная поездка по погоде.|Ризе / Чайный сад и возвращение в Стамбул.",
      "inc": "Автобус, четыре ночи, завтраки и гид",
      "extra": "Горный микроавтобус, музеи и дополнительное питание"
    },
    "fethiye": {
      "title": "Олюдениз и Долина бабочек",
      "place": "Фетхие, Мугла",
      "duration": "На день",
      "style": "Из Олюдениза • Катер",
      "desc": "Поплавайте в бирюзовых бухтах и полюбуйтесь скалами с моря.",
      "plan": "Олюдениз / Утром встреча на пляже и посадка.|Долина бабочек / Высадка и свободное время, если позволит море.|Бухты / Обед на борту, купание и возвращение после обеда.",
      "inc": "Прогулка на катере и обед",
      "extra": "Вход в долину, напитки и трансфер к причалу"
    },
    "istanbul": {
      "title": "Исторический центр Стамбула",
      "place": "Султанахмет, Стамбул",
      "duration": "На день",
      "style": "Стамбул • Пешком",
      "desc": "От памятников ипподрома до изразцов Голубой мечети проследите историю Византии и Османской империи.",
      "plan": "Султанахмет / Встреча у Немецкого фонтана и ипподром.|Площадь / Голубая мечеть и окрестности Айя-Софии с учётом часов посещения.|Гюльхане / Вдоль дворца к парку и свободное время в Эминёню.",
      "inc": "Прогулка с гидом",
      "extra": "Питание, транспорт и входные билеты"
    },
    "pamukkale": {
      "title": "Памуккале и Иераполис",
      "place": "Памуккале, Денизли",
      "duration": "На день",
      "style": "Из Измира • Автобус",
      "desc": "Пройдите босиком по белым террасам и полюбуйтесь равниной из античного театра.",
      "plan": "Измир / Утренний выезд в Денизли.|Иераполис / С гидом по древним улицам, театру и некрополю.|Террасы / Прогулка по открытым тропам, фото и вечернее возвращение в Измир.",
      "inc": "Проезд туда и обратно и гид",
      "extra": "Билеты на объект и в бассейн, питание"
    },
    "mardin": {
      "title": "Мардин и Мидьят",
      "place": "Мардин, Турция",
      "duration": "3 дня, 2 ночи",
      "style": "Из Стамбула • Самолёт",
      "desc": "Откройте резные фасады из известняка, сводчатые улочки и мастерские серебряной филиграни.",
      "plan": "Старый Мардин / Медресе Зинджирие и старый базар после прибытия.|Мидьят / Монастырь Мор-Габриэль, гостевые дома и ювелирные мастерские.|Дара / Древние цистерны, монастырь и трансфер в аэропорт.",
      "inc": "Экономперелёт, две ночи с завтраком, местный транспорт и гид",
      "extra": "Билеты и дополнительное питание"
    },
    "efes": {
      "title": "Эфес и Шириндже",
      "place": "Сельчук, Измир",
      "duration": "На день",
      "style": "Из Измира • Автобус",
      "desc": "От мраморных улиц Эфеса и библиотеки Цельса к каменным переулкам Шириндже.",
      "plan": "Сельчук / Утром из Измира, остановка у дома Девы Марии.|Эфес / Улица Куретов, библиотека и Большой театр.|Шириндже / Свободное время и вечером обратно в Измир.",
      "inc": "Транспорт и гид",
      "extra": "Входные билеты, дегустации и питание"
    },
    "antalya": {
      "title": "Перге, Аспендос и Сиде",
      "place": "Анталья, Турция",
      "duration": "На день",
      "style": "Из Антальи • Микроавтобус",
      "desc": "Три города древней Памфилии, от колоннад до храма Аполлона у моря.",
      "plan": "Перге / Выезд из центра Антальи и прогулка по руинам.|Аспендос / Римский театр, акведуки и остановка на обед.|Сиде / Храм, гавань и свободное время до возвращения в Анталью.",
      "inc": "Местный транспорт и гид",
      "extra": "Музеи и личные расходы"
    },
    "luksor": {
      "title": "Каир, Асуан и Луксор",
      "place": "Долина Нила, Египет",
      "duration": "8 дней, 7 ночей",
      "style": "Из Стамбула • Самолёт",
      "desc": "Вдоль Нила от базаров Каира к храмам Луксора и далее к Красному морю.",
      "plan": "Каир / Прибытие и знакомство с городом.|Гиза / Пирамиды по желанию и ночной переезд в Асуан.|Асуан / Прогулка у Нила, по желанию остров Филе.|Эдфу / По долине Нила в Луксор.|Луксор / По желанию Карнак и Долина царей.|Хургада / Трансфер на побережье.|Красное море / Пляж или морская прогулка.|Возвращение / Трансфер к рейсу.",
      "inc": "Экономперелёт, шесть ночей в отеле, одна в пути и междугородние трансферы",
      "extra": "Экскурсии, музеи, виза, сборы и личные расходы"
    },
    "sarm": {
      "title": "Отдых в Шарм-эль-Шейхе",
      "place": "Шарм-эль-Шейх, Египет",
      "duration": "5 дней, 4 ночи",
      "style": "Из Стамбула • Самолёт",
      "desc": "Прогулки по пляжу и поездки к коралловым рифам Красного моря в вашем ритме.",
      "plan": "Прибытие / Трансфер и заселение.|Пляж / Свободный день и вечер в Наама-Бей.|Рифы / По желанию катер и плавание с маской.|Старый рынок / Отдых в отеле и вечер на базаре.|Возвращение / Трансфер и рейс в Стамбул.",
      "inc": "Экономперелёт, четыре ночи и трансфер из аэропорта",
      "extra": "Виза и сборы при необходимости, водные развлечения и экскурсии"
    },
    "kemer-otel": {
      "title": "Пляжный отдых в Кемере",
      "place": "Кемер, Анталья",
      "duration": "За ночь",
      "style": "Всё включено",
      "desc": "Отели с пляжем и бассейном. Укажите пожелания о семейном номере или тихом корпусе.",
      "plan": "Номер / Начальная оценка за стандартный двухместный номер.|Отель / Расстояние до пляжа, доступ и сезон бассейна уточняются при выборе.|Питание / Условия и часы зависят от отеля.",
      "inc": "Стандартный двухместный номер и питание «всё включено»",
      "extra": "Трансфер, специальные рестораны и развлечения вне отеля"
    },
    "goreme-otel": {
      "title": "Каменные отели Гёреме",
      "place": "Каппадокия, Невшехир",
      "duration": "За ночь",
      "style": "С завтраком",
      "desc": "Небольшие отели рядом с улочками Гёреме. Укажите, если хотите встречать рассвет на террасе.",
      "plan": "Номер / Каменный двухместный или аналог в бутик-отеле.|Расположение / По расстоянию пешком до центра.|Завтрак / Местные продукты.",
      "inc": "Стандартный двухместный номер и завтрак",
      "extra": "Полёт на шаре, доплата за вид и трансфер"
    },
    "sirkeci-otel": {
      "title": "Отели в Сиркеджи",
      "place": "Фатих, Стамбул",
      "duration": "За ночь",
      "style": "С завтраком",
      "desc": "Рядом с паромами, трамваем и историческим полуостровом.",
      "plan": "Номер / Стандартный двухместный в городском отеле.|Расположение / Пешком до Эминёню и Гюльхане.|Завтрак / Приоритет вариантам с завтраком.",
      "inc": "Двухместный номер с завтраком",
      "extra": "Парковка, трансфер в аэропорт и дополнительное питание"
    },
    "istanbul-transfer": {
      "title": "Аэропорт Стамбула – Султанахмет",
      "place": "Стамбул • IST",
      "duration": "В одну сторону",
      "style": "Личный автомобиль",
      "desc": "Индивидуальный трансфер. На пешеходных улицах согласуем ближайшее доступное место.",
      "plan": "Встреча / Место сообщим в WhatsApp с учётом рейса.|Поездка / Частный минивэн в одну сторону с учётом багажа.",
      "inc": "Машина с водителем в одну сторону",
      "extra": "Остановки, ожидание и обратная поездка"
    },
    "antalya-transfer": {
      "title": "Аэропорт Антальи – Белек",
      "place": "Анталья • AYT",
      "duration": "В одну сторону",
      "style": "Личный автомобиль",
      "desc": "Трансфер между аэропортом и отелями Белека с учётом рейса.",
      "plan": "Встреча / Уточним место у терминала или входа в отель.|Поездка / Прямой трансфер в выбранном направлении.",
      "inc": "Машина с водителем",
      "extra": "Объезды, ожидание и обратная поездка"
    },
    "kayseri-transfer": {
      "title": "Аэропорт Кайсери – Гёреме",
      "place": "Кайсери • ASR и Каппадокия",
      "duration": "В одну сторону",
      "style": "Личный автомобиль",
      "desc": "Индивидуальная поездка между аэропортом Кайсери Эркилет и отелем в Гёреме.",
      "plan": "Встреча / Терминал или отель подтвердим в WhatsApp.|Поездка / С багажом до согласованного адреса.",
      "inc": "Машина с водителем в одну сторону",
      "extra": "Остановка и обратная поездка"
    },
    "balon": {
      "title": "Полёт на шаре в Каппадокии",
      "place": "Гёреме, Невшехир",
      "duration": "Около часа",
      "style": "На рассвете",
      "desc": "Полюбуйтесь скалами на рассвете. Полёт зависит от погоды и разрешения утром.",
      "plan": "Подготовка / Знакомство с командой до рассвета.|Полёт / Около часа по направлению ветра.|Возвращение / Встреча при посадке и дорога в отель.",
      "inc": "Стандартная корзина и трансфер из отеля в Гёреме",
      "extra": "Частная корзина и трансфер за пределами района"
    },
    "bodrum": {
      "title": "Морская прогулка на остров Орак",
      "place": "Бодрум, Мугла",
      "duration": "На день",
      "style": "На катере",
      "desc": "Из Бодрума в прозрачные бухты. Остановки зависят от ветра.",
      "plan": "Отправление / Утром в порту Бодрума.|Орак / Купание по погоде и обед на борту.|Возвращение / В порт после последней остановки.",
      "inc": "Прогулка на катере и обед",
      "extra": "Напитки и дорога до порта"
    },
    "dalis": {
      "title": "Дайвинг в Кемере",
      "place": "Кемер, Анталья",
      "duration": "На день",
      "style": "С инструктором",
      "desc": "Изучите подводный мир Кемера по программе с учётом вашего опыта.",
      "plan": "Встреча / Посадка в порту и знакомство с инструктором.|Погружение / Инструктаж и погружение с инструктором в выбранной командой бухте.|Возвращение / Отдых на борту и путь в порт.",
      "inc": "Катер, основное снаряжение и инструктор",
      "extra": "Подводные фото и трансфер из отеля"
    },
    "atv": {
      "title": "Сафари на квадроциклах в Гёреме",
      "place": "Каппадокия, Невшехир",
      "duration": "2 часа",
      "style": "С гидом",
      "desc": "Поездка среди долин и скал. До двух человек на квадроцикл.",
      "plan": "Старт / Выдача снаряжения и знакомство с маршрутом.|Долины / Поездка с гидом и остановками для фото.",
      "inc": "Два часа на квадроцикле, шлем и гид",
      "extra": "Доплата за закат и личный трансфер"
    }
  },
  "ar": {
    "kapadokya": {
      "title": "جولة كابادوكيا",
      "place": "نوشهير، تركيا",
      "duration": "٣ أيام وليلتان",
      "style": "من إسطنبول • حافلة",
      "desc": "شاهد المناطيد فوق غوريمه وفخّاري أفانوس والغروب في الوادي الأحمر.",
      "plan": "أوتش حصار / رحلة ليلية من إسطنبول وإطلالات على وادي الحمام ثم الفندق.|غوريمه وأفانوس / منطاد اختياري عند الشروق، المتحف المفتوح وباشاباغ وورش الفخار.|مدينة تحت الأرض / زيارة كايماكلي والتوقف عند بحيرة الملح في العودة.",
      "inc": "حافلة وليلتان وإفطار ومرشد",
      "extra": "المنطاد وتذاكر المتاحف والغداء والعشاء"
    },
    "kahire": {
      "title": "القاهرة والأهرامات",
      "place": "القاهرة، مصر",
      "duration": "٤ أيام و٣ ليالٍ",
      "style": "من إسطنبول • طيران",
      "desc": "من هضبة الجيزة إلى النيل وبين أكشاك التوابل والنحاس في خان الخليلي.",
      "plan": "الوصول / استقبال بالمطار وجولة تعريفية ثم الفندق.|الجيزة / يوم اختياري للأهرامات وأبي الهول والمتحف.|القاهرة القديمة / وقت حر في السوق ورحلة نيلية مسائية اختيارية.|العودة / التوجه للمطار بعد الإفطار حسب موعد الرحلة.",
      "inc": "طيران اقتصادي ذهابًا وإيابًا وتنقلات وجولة تعريفية وثلاث ليالٍ مع الإفطار",
      "extra": "جولة الجيزة والمتحف والدخول والتأشيرة ورسوم المغادرة ورحلة النيل"
    },
    "karadeniz": {
      "title": "مرتفعات البحر الأسود",
      "place": "طرابزون وريزه، تركيا",
      "duration": "٥ أيام و٤ ليالٍ",
      "style": "من إسطنبول • حافلة",
      "desc": "خمسة أيام بين مزارع الشاي والجبال الضبابية والجسور الحجرية وبيوت آيدر الخشبية.",
      "plan": "طرابزون / جولة مشيًا وإطلالة بوزتبه بعد رحلة ليلية.|ماتشكا / دير سوميلا في وادي ألتندره واستراحة طعام.|أوزنجول / جولة حول البحيرة وصور قرب تشايكارا.|وادي فرتينا / الجسور وتشاملي همشين وآيدر ورحلة إضافية حسب الطقس.|ريزه / مزرعة شاي والعودة إلى إسطنبول.",
      "inc": "الحافلة وأربع ليالٍ والإفطار والمرشد",
      "extra": "حافلة المرتفعات والمتاحف والوجبات الإضافية"
    },
    "fethiye": {
      "title": "أولودينيز ووادي الفراشات",
      "place": "فتحية، موغلا",
      "duration": "يوم واحد",
      "style": "من أولودينيز • قارب",
      "desc": "اسبح في الخلجان الفيروزية وشاهد المنحدرات من البحر.",
      "plan": "أولودينيز / لقاء صباحي على الشاطئ وركوب القارب.|وادي الفراشات / نزول ووقت حر إذا سمح البحر.|الخلجان / غداء على القارب وسباحة وعودة بعد الظهر.",
      "inc": "القارب والغداء",
      "extra": "دخول الوادي والمشروبات والنقل للرصيف"
    },
    "istanbul": {
      "title": "إسطنبول التاريخية سيرًا",
      "place": "السلطان أحمد، إسطنبول",
      "duration": "يوم واحد",
      "style": "إسطنبول • مشيًا",
      "desc": "تتبّع آثار البيزنطيين والعثمانيين من ميدان السباق إلى بلاط المسجد الأزرق.",
      "plan": "السلطان أحمد / لقاء عند النافورة الألمانية ثم ميدان السباق.|الساحة / المسجد الأزرق ومحيط آيا صوفيا حسب مواعيد الزيارة.|غولهانة / المشي بمحاذاة القصر إلى الحديقة ووقت حر في أمينونو.",
      "inc": "جولة مشيًا مع مرشد",
      "extra": "الطعام والنقل وتذاكر الدخول"
    },
    "pamukkale": {
      "title": "باموكالي وهيرابوليس",
      "place": "باموكالي، دنيزلي",
      "duration": "يوم واحد",
      "style": "من إزمير • حافلة",
      "desc": "امشِ حافيًا على المدرجات البيضاء وشاهد السهل من المسرح القديم.",
      "plan": "إزمير / انطلاق صباحي إلى دنيزلي.|هيرابوليس / جولة مع مرشد في الشوارع القديمة والمسرح والمقبرة.|المدرجات / المسارات المفتوحة والتصوير والعودة مساءً إلى إزمير.",
      "inc": "النقل ذهابًا وإيابًا والمرشد",
      "extra": "دخول الموقع والمسبح والطعام"
    },
    "mardin": {
      "title": "ماردين ومديات",
      "place": "ماردين، تركيا",
      "duration": "٣ أيام وليلتان",
      "style": "من إسطنبول • طيران",
      "desc": "اكتشف الواجهات الحجرية المنحوتة والأزقة المعقودة وورش الفضة.",
      "plan": "ماردين القديمة / محيط مدرسة زنجيرية والسوق بعد الوصول.|مديات / دير مار غبريال وبيوت الضيافة وورش الفضة.|دارا / الصهاريج القديمة والدير ثم النقل إلى المطار.",
      "inc": "طيران اقتصادي وليلتان مع الإفطار والنقل المحلي والمرشد",
      "extra": "دخول المواقع والوجبات الإضافية"
    },
    "efes": {
      "title": "أفسس وشيرينجه",
      "place": "سلجوق، إزمير",
      "duration": "يوم واحد",
      "style": "من إزمير • حافلة",
      "desc": "من شوارع أفسس الرخامية ومكتبة سيلسوس إلى أزقة شيرينجه الحجرية.",
      "plan": "سلجوق / من إزمير صباحًا والتوقف قرب بيت مريم العذراء.|أفسس / شارع كوريتس والمكتبة والمسرح الكبير.|شيرينجه / وقت حر والعودة إلى إزمير مساءً.",
      "inc": "النقل والمرشد",
      "extra": "الدخول والمتاحف والتذوق والوجبات"
    },
    "antalya": {
      "title": "بيرغه وأسبندوس وسيده",
      "place": "أنطاليا، تركيا",
      "duration": "يوم واحد",
      "style": "من أنطاليا • حافلة صغيرة",
      "desc": "ثلاث مدن قديمة في بامفيليا من الشوارع المعمدة إلى معبد أبولو على البحر.",
      "plan": "بيرغه / الانطلاق من وسط أنطاليا وجولة بين الآثار.|أسبندوس / المسرح الروماني والقنوات واستراحة طعام.|سيده / المعبد والميناء ووقت حر قبل العودة إلى أنطاليا.",
      "inc": "النقل المحلي والمرشد",
      "extra": "المتاحف والمصاريف الشخصية"
    },
    "luksor": {
      "title": "القاهرة وأسوان والأقصر",
      "place": "وادي النيل، مصر",
      "duration": "٨ أيام و٧ ليالٍ",
      "style": "من إسطنبول • طيران",
      "desc": "اتبع النيل من أسواق القاهرة إلى معابد الأقصر ثم البحر الأحمر.",
      "plan": "القاهرة / الوصول وجولة تعريفية.|الجيزة / الأهرامات اختياريًا ثم الانطلاق ليلًا لأسوان.|أسوان / المشي على النيل وزيارة فيلة اختياريًا.|إدفو / عبر وادي النيل إلى الأقصر.|الأقصر / جولة اختيارية في الكرنك ووادي الملوك.|الغردقة / انتقال إلى الساحل.|البحر الأحمر / الشاطئ أو جولة بالقارب.|العودة / النقل للمطار حسب الرحلة.",
      "inc": "طيران اقتصادي وست ليالٍ في الفندق وليلة في الطريق والتنقل بين المدن",
      "extra": "الجولات والمتاحف والتأشيرة والرسوم والمصاريف الشخصية"
    },
    "sarm": {
      "title": "عطلة شرم الشيخ",
      "place": "شرم الشيخ، مصر",
      "duration": "٥ أيام و٤ ليالٍ",
      "style": "من إسطنبول • طيران",
      "desc": "استمتع بشاطئ البحر الأحمر ورحلات القارب إلى الشعاب المرجانية على راحتك.",
      "plan": "الوصول / النقل من المطار والفندق.|الشاطئ / يوم حر ومساء في خليج نعمة.|الشعاب / جولة قارب وغطس سطحي اختياريان.|السوق القديم / استراحة في الفندق وجولة مسائية في السوق.|العودة / النقل للمطار والطيران إلى إسطنبول.",
      "inc": "طيران اقتصادي وأربع ليالٍ والنقل من المطار",
      "extra": "التأشيرة والرسوم إن وجدت والأنشطة البحرية والجولات"
    },
    "kemer-otel": {
      "title": "عطلة شاطئية في كمر",
      "place": "كمر، أنطاليا",
      "duration": "لليلة",
      "style": "شامل كليًا",
      "desc": "منتجعات بشاطئ ومسبح. اذكر رغبتك في غرفة عائلية أو مبنى هادئ.",
      "plan": "الغرفة / تقدير أولي لغرفة مزدوجة عادية.|المنتجع / نوضح بُعد الشاطئ وإمكانية استخدامه ومواعيد المسبح عند الاختيار.|الوجبات / تختلف التغطية والمواعيد حسب المنتجع.",
      "inc": "غرفة مزدوجة عادية ونظام الإقامة الشامل",
      "extra": "النقل والمطاعم الخاصة والأنشطة خارج المنتجع"
    },
    "goreme-otel": {
      "title": "فنادق غوريمه الحجرية",
      "place": "كابادوكيا، نوشهير",
      "duration": "لليلة",
      "style": "مع الإفطار",
      "desc": "فنادق صغيرة قرب أزقة غوريمه. اذكر رغبتك في شرفة تطل على الشروق.",
      "plan": "الغرفة / غرفة حجرية لشخصين أو ما يشابهها في فندق بوتيك.|الموقع / حسب مسافة المشي إلى المركز.|الإفطار / منتجات محلية.",
      "inc": "غرفة مزدوجة عادية وإفطار",
      "extra": "المنطاد ورسوم الإطلالة والنقل"
    },
    "sirkeci-otel": {
      "title": "فنادق سيركجي",
      "place": "الفاتح، إسطنبول",
      "duration": "لليلة",
      "style": "مع الإفطار",
      "desc": "إقامة قرب العبّارات والترام وشبه الجزيرة التاريخية.",
      "plan": "الغرفة / غرفة مزدوجة عادية في المدينة.|الموقع / المشي إلى أمينونو وغولهانة.|الإفطار / الأولوية للخيارات مع الإفطار.",
      "inc": "غرفة مزدوجة وإفطار",
      "extra": "المواقف والنقل للمطار والوجبات الإضافية"
    },
    "istanbul-transfer": {
      "title": "مطار إسطنبول – السلطان أحمد",
      "place": "إسطنبول • IST",
      "duration": "اتجاه واحد",
      "style": "سيارة خاصة",
      "desc": "نقل خاص مع تحديد أقرب نقطة متاحة لشوارع المشاة.",
      "plan": "اللقاء / نرسل الموقع عبر واتساب حسب الرحلة.|الطريق / فان خاص يناسب أمتعتك في اتجاه واحد.",
      "inc": "سيارة وسائق لاتجاه واحد",
      "extra": "التوقفات الإضافية والانتظار والعودة"
    },
    "antalya-transfer": {
      "title": "مطار أنطاليا – بيليك",
      "place": "أنطاليا • AYT",
      "duration": "اتجاه واحد",
      "style": "سيارة خاصة",
      "desc": "نقل خاص بين المطار وفنادق بيليك حسب موعد الطيران.",
      "plan": "اللقاء / تفاصيل اللقاء في المطار أو مدخل الفندق.|الطريق / مباشرة في الاتجاه المختار.",
      "inc": "سيارة خاصة وسائق",
      "extra": "المسارات الإضافية والانتظار والعودة"
    },
    "kayseri-transfer": {
      "title": "مطار قيصري – غوريمه",
      "place": "قيصري • ASR وكابادوكيا",
      "duration": "اتجاه واحد",
      "style": "سيارة خاصة",
      "desc": "نقل خاص بين مطار قيصري أركيلت وفندقك في غوريمه.",
      "plan": "اللقاء / تأكيد موقع الصالة أو الفندق عبر واتساب.|الطريق / نقل الأمتعة والركاب للعنوان المتفق عليه.",
      "inc": "سيارة خاصة وسائق لاتجاه واحد",
      "extra": "توقف إضافي والعودة"
    },
    "balon": {
      "title": "منطاد كابادوكيا",
      "place": "غوريمه، نوشهير",
      "duration": "نحو ساعة",
      "style": "شروق الشمس",
      "desc": "شاهد مداخن الجنيات عند الشروق. الرحلة رهينة الطقس وتصريح الطيران صباحًا.",
      "plan": "التجهيز / لقاء الطاقم قبل الشروق.|الرحلة / نحو ساعة حسب اتجاه الرياح.|العودة / لقاء عند الهبوط والعودة للفندق.",
      "inc": "سلة عادية ونقل فنادق غوريمه",
      "extra": "سلة خاصة ونقل خارج المنطقة"
    },
    "bodrum": {
      "title": "رحلة بحرية إلى جزيرة أوراك",
      "place": "بودروم، موغلا",
      "duration": "يوم واحد",
      "style": "جولة بحرية",
      "desc": "أبحر من بودروم إلى خلجان صافية تتحدد حسب الرياح.",
      "plan": "الانطلاق / صباحًا في ميناء بودروم.|أوراك / سباحة حسب حالة البحر وغداء على القارب.|العودة / إلى الميناء بعد المحطة الأخيرة.",
      "inc": "القارب والغداء",
      "extra": "المشروبات والوصول للميناء"
    },
    "dalis": {
      "title": "الغوص في كمر",
      "place": "كمر، أنطاليا",
      "duration": "يوم واحد",
      "style": "مع مدرب",
      "desc": "اكتشف عالم كمر تحت الماء ببرنامج يناسب خبرتك.",
      "plan": "اللقاء / ركوب القارب في الميناء والتعرف على المدرب.|الغوص / شرح المعدات وغوص مع المدرب في خليج يختاره الفريق.|العودة / استراحة على القارب ثم العودة إلى الميناء.",
      "inc": "القارب والمعدات الأساسية والمدرب",
      "extra": "التصوير تحت الماء ونقل الفندق"
    },
    "atv": {
      "title": "سفاري الدراجات الرباعية في غوريمه",
      "place": "كابادوكيا، نوشهير",
      "duration": "ساعتان",
      "style": "مسار مع مرشد",
      "desc": "جولة بين الوديان والصخور لشخصين كحد أقصى على كل دراجة.",
      "plan": "البداية / استلام المعدات وشرح المسار.|الوديان / مسار يختاره المرشد مع توقفات للتصوير.",
      "inc": "دراجة رباعية لساعتين وخوذة ومرشد",
      "extra": "رسوم وقت الغروب والنقل الخاص"
    }
  },
  "fr": {
    "kapadokya": {
      "title": "Circuit en Cappadoce",
      "place": "Nevşehir, Turquie",
      "duration": "3 jours, 2 nuits",
      "style": "D’Istanbul • Autocar",
      "desc": "Admirez les ballons de Göreme, les potiers d’Avanos et le couchant sur la vallée Rouge.",
      "plan": "Uçhisar / Car de nuit d’Istanbul, vallée des Pigeons et installation.|Göreme et Avanos / Vol facultatif à l’aube, musée en plein air, Paşabağ et poteries.|Cité souterraine / Kaymaklı et arrêt au lac Salé au retour.",
      "inc": "Car, deux nuits, petits déjeuners et guide",
      "extra": "Vol en ballon, musées, déjeuners et dîners"
    },
    "kahire": {
      "title": "Le Caire et les pyramides",
      "place": "Le Caire, Égypte",
      "duration": "4 jours, 3 nuits",
      "style": "D’Istanbul • Avion",
      "desc": "De Gizeh au Nil, explorez l’Égypte antique puis les étals d’épices et de cuivre de Khan el-Khalili.",
      "plan": "Arrivée / Accueil à l’aéroport, tour panoramique et hôtel.|Gizeh / Journée facultative aux pyramides, au Sphinx et au musée.|Vieux Caire / Temps libre au souk et croisière facultative le soir.|Retour / Départ après le petit déjeuner selon le vol.",
      "inc": "Vols aller-retour en économie, transferts, tour de ville et trois nuits avec petit déjeuner",
      "extra": "Visite de Gizeh et du musée, entrées, visa, taxe de sortie et croisière"
    },
    "karadeniz": {
      "title": "Plateaux de la mer Noire",
      "place": "Trabzon et Rize, Turquie",
      "duration": "5 jours, 4 nuits",
      "style": "D’Istanbul • Autocar",
      "desc": "Cinq jours entre théiers, plateaux brumeux, ponts de pierre et maisons en bois d’Ayder.",
      "plan": "Trabzon / Après la nuit en car, balade et vue de Boztepe.|Maçka / Monastère de Sümela dans la vallée d’Altındere et pause repas.|Uzungöl / Promenade au lac et photos à Çaykara.|Vallée de Fırtına / Ponts, Çamlıhemşin et Ayder. Excursion en plus selon météo.|Rize / Plantation de thé puis retour à Istanbul.",
      "inc": "Car, quatre nuits, petits déjeuners et guide",
      "extra": "Minibus de montagne, musées et repas supplémentaires"
    },
    "fethiye": {
      "title": "Ölüdeniz et vallée des Papillons",
      "place": "Fethiye, Muğla",
      "duration": "À la journée",
      "style": "D’Ölüdeniz • Bateau",
      "desc": "Baignez-vous dans des criques turquoise et admirez les falaises depuis la mer.",
      "plan": "Ölüdeniz / Embarquement le matin à la plage.|Vallée des Papillons / Escale libre si la mer le permet.|Criques / Déjeuner à bord, baignades et retour dans l’après-midi.",
      "inc": "Bateau et déjeuner",
      "extra": "Entrée de la vallée, boissons et trajet au ponton"
    },
    "istanbul": {
      "title": "Istanbul historique à pied",
      "place": "Sultanahmet, Istanbul",
      "duration": "À la journée",
      "style": "Istanbul • À pied",
      "desc": "Remontez le temps de l’Hippodrome aux faïences de la Mosquée bleue, entre Byzance et les Ottomans.",
      "plan": "Sultanahmet / Rendez-vous à la fontaine allemande puis Hippodrome.|Place historique / Mosquée bleue et abords de Sainte-Sophie selon les horaires.|Gülhane / Le long du palais jusqu’au parc puis temps libre à Eminönü.",
      "inc": "Promenade guidée",
      "extra": "Repas, transport et entrées"
    },
    "pamukkale": {
      "title": "Pamukkale et Hiérapolis",
      "place": "Pamukkale, Denizli",
      "duration": "À la journée",
      "style": "D’Izmir • Autocar",
      "desc": "Marchez pieds nus sur les terrasses blanches et admirez la plaine du théâtre antique.",
      "plan": "Izmir / Départ matinal pour Denizli.|Hiérapolis / Visite guidée des rues antiques, du théâtre et de la nécropole.|Terrasses / Sentiers ouverts et photos, retour le soir à Izmir.",
      "inc": "Transport aller-retour et guide",
      "extra": "Entrée du site, piscine et repas"
    },
    "mardin": {
      "title": "Mardin et Midyat",
      "place": "Mardin, Turquie",
      "duration": "3 jours, 2 nuits",
      "style": "D’Istanbul • Avion",
      "desc": "Découvrez les façades calcaires sculptées, les ruelles voûtées et le filigrane d’argent.",
      "plan": "Vieux Mardin / À l’arrivée, médersa Zinciriye et ancien bazar.|Midyat / Monastère Mor Gabriel, maisons d’hôtes et ateliers de filigrane.|Dara / Citernes antiques et monastère avant le transfert aéroport.",
      "inc": "Vol économique, deux nuits avec petit déjeuner, transport local et guide",
      "extra": "Entrées et repas supplémentaires"
    },
    "efes": {
      "title": "Éphèse et Şirince",
      "place": "Selçuk, Izmir",
      "duration": "À la journée",
      "style": "D’Izmir • Autocar",
      "desc": "Des rues de marbre et de la bibliothèque de Celsus aux ruelles pavées de Şirince.",
      "plan": "Selçuk / Départ matinal d’Izmir, arrêt près de la maison de la Vierge.|Éphèse / Rue des Courètes, bibliothèque et grand théâtre.|Şirince / Temps libre et retour à Izmir le soir.",
      "inc": "Transport et guide",
      "extra": "Musées, entrées, dégustations et repas"
    },
    "antalya": {
      "title": "Pergé, Aspendos et Sidé",
      "place": "Antalya, Turquie",
      "duration": "À la journée",
      "style": "D’Antalya • Minibus",
      "desc": "Trois cités antiques de Pamphylie, des colonnades au temple d’Apollon en bord de mer.",
      "plan": "Pergé / Départ du centre d’Antalya et promenade dans les ruines.|Aspendos / Théâtre romain, aqueducs et pause repas.|Sidé / Temple, port et temps libre avant le retour à Antalya.",
      "inc": "Transport local et guide",
      "extra": "Musées et dépenses personnelles"
    },
    "luksor": {
      "title": "Le Caire, Assouan et Louxor",
      "place": "Vallée du Nil, Égypte",
      "duration": "8 jours, 7 nuits",
      "style": "D’Istanbul • Avion",
      "desc": "Suivez le Nil des souks du Caire aux temples de Louxor, puis gagnez la mer Rouge.",
      "plan": "Le Caire / Arrivée et découverte de la ville.|Gizeh / Pyramides en option, départ de nuit pour Assouan.|Assouan / Balade au Nil et Philae en option.|Edfou / Vallée du Nil vers Louxor.|Louxor / Karnak et vallée des Rois en option.|Hurghada / Transfert sur la côte.|Mer Rouge / Plage ou bateau.|Retour / Transfert aéroport selon le vol.",
      "inc": "Vol économique, six nuits à l’hôtel, une en route et transferts interurbains",
      "extra": "Excursions, musées, visa, taxes et dépenses personnelles"
    },
    "sarm": {
      "title": "Séjour à Charm el-Cheikh",
      "place": "Charm el-Cheikh, Égypte",
      "duration": "5 jours, 4 nuits",
      "style": "D’Istanbul • Avion",
      "desc": "Profitez de la mer Rouge à votre rythme, entre plage et sorties vers les récifs coralliens.",
      "plan": "Arrivée / Transfert et installation.|Plage / Journée libre et soirée à Naama Bay.|Récifs / Bateau et plongée avec tuba en option.|Vieux marché / Repos puis balade au souk le soir.|Retour / Transfert et vol pour Istanbul.",
      "inc": "Vol économique, quatre nuits et transfert aéroport",
      "extra": "Visa et taxes éventuels, activités nautiques et excursions"
    },
    "kemer-otel": {
      "title": "Séjour balnéaire à Kemer",
      "place": "Kemer, Antalya",
      "duration": "Par nuit",
      "style": "Tout compris",
      "desc": "Plage et piscine près de Kemer. Précisez si vous souhaitez une chambre familiale ou au calme.",
      "plan": "Chambre / Estimation pour une double standard.|Hôtel / Distance, accès à la plage et saison de piscine à préciser au choix.|Repas / Formule et horaires selon l’hôtel.",
      "inc": "Double standard et formule tout compris de l’hôtel",
      "extra": "Transferts, restaurants de spécialités et activités extérieures"
    },
    "goreme-otel": {
      "title": "Hôtels en pierre de Göreme",
      "place": "Cappadoce, Nevşehir",
      "duration": "Par nuit",
      "style": "Petit déjeuner inclus",
      "desc": "Séjour près des ruelles de Göreme. Demandez une terrasse avec vue au lever du soleil.",
      "plan": "Chambre / Double en pierre ou équivalent en hôtel de charme.|Situation / Selon le trajet à pied vers le centre.|Petit déjeuner / Produits locaux.",
      "inc": "Double standard avec petit déjeuner",
      "extra": "Vol en ballon, supplément vue et transfert"
    },
    "sirkeci-otel": {
      "title": "Hôtels à Sirkeci",
      "place": "Fatih, Istanbul",
      "duration": "Par nuit",
      "style": "Petit déjeuner inclus",
      "desc": "Séjour à proximité des ferries, du tram et de la péninsule historique.",
      "plan": "Chambre / Double standard en ville.|Situation / Accès à pied à Eminönü et Gülhane.|Petit déjeuner / Priorité aux offres avec petit déjeuner.",
      "inc": "Double avec petit déjeuner",
      "extra": "Parking, transfert aéroport et repas supplémentaires"
    },
    "istanbul-transfer": {
      "title": "Aéroport d’Istanbul – Sultanahmet",
      "place": "Istanbul • IST",
      "duration": "Aller simple",
      "style": "Véhicule privé",
      "desc": "Transfert privé. Pour les rues piétonnes, nous convenons du point accessible le plus proche.",
      "plan": "Accueil / Lieu communiqué sur WhatsApp selon le vol.|Trajet / Aller simple en minivan adapté aux bagages.",
      "inc": "Véhicule avec chauffeur pour un trajet",
      "extra": "Arrêts, attente et retour"
    },
    "antalya-transfer": {
      "title": "Aéroport d’Antalya – Belek",
      "place": "Antalya • AYT",
      "duration": "Aller simple",
      "style": "Véhicule privé",
      "desc": "Transfert privé entre l’aéroport et les hôtels de Belek selon le vol.",
      "plan": "Accueil / Détails pour le terminal ou l’entrée de l’hôtel.|Trajet / Direct dans le sens choisi.",
      "inc": "Véhicule privé avec chauffeur",
      "extra": "Détours, attente et retour"
    },
    "kayseri-transfer": {
      "title": "Aéroport de Kayseri – Göreme",
      "place": "Kayseri • ASR et Cappadoce",
      "duration": "Aller simple",
      "style": "Véhicule privé",
      "desc": "Trajet privé entre l’aéroport de Kayseri Erkilet et votre hôtel à Göreme.",
      "plan": "Accueil / Terminal ou hôtel confirmé par WhatsApp.|Trajet / Avec bagages jusqu’à l’adresse convenue.",
      "inc": "Véhicule privé et chauffeur, aller simple",
      "extra": "Arrêt supplémentaire et retour"
    },
    "balon": {
      "title": "Montgolfière en Cappadoce",
      "place": "Göreme, Nevşehir",
      "duration": "Environ 1 h",
      "style": "Lever du soleil",
      "desc": "Admirez les cheminées de fées à l’aube. Vol soumis à la météo et à l’autorisation du matin.",
      "plan": "Préparation / Rencontre avec l’équipage avant l’aube.|Vol / Environ une heure au gré du vent.|Retour / Accueil à l’atterrissage et retour à l’hôtel.",
      "inc": "Nacelle standard et transfert hôtel à Göreme",
      "extra": "Nacelle privée et transfert hors zone"
    },
    "bodrum": {
      "title": "Bateau vers l’île d’Orak",
      "place": "Bodrum, Muğla",
      "duration": "À la journée",
      "style": "Balade en bateau",
      "desc": "De Bodrum aux criques cristallines, avec des escales selon le vent.",
      "plan": "Départ / Le matin au port de Bodrum.|Orak / Baignade selon la mer et déjeuner à bord.|Retour / Au port après la dernière escale.",
      "inc": "Bateau et déjeuner",
      "extra": "Boissons et trajet au port"
    },
    "dalis": {
      "title": "Plongée à Kemer",
      "place": "Kemer, Antalya",
      "duration": "À la journée",
      "style": "Avec moniteur",
      "desc": "Découvrez les fonds marins de Kemer avec une plongée adaptée à votre expérience.",
      "plan": "Accueil / Embarquement au port et rencontre du moniteur.|Plongée / Présentation du matériel puis plongée encadrée dans une crique choisie par l’équipe.|Retour / Repos à bord et retour au port.",
      "inc": "Bateau, équipement de base et moniteur",
      "extra": "Photos sous-marines et transfert hôtel"
    },
    "atv": {
      "title": "Safari en quad à Göreme",
      "place": "Cappadoce, Nevşehir",
      "duration": "2 heures",
      "style": "Parcours guidé",
      "desc": "Parcourez les vallées entre les rochers. Deux personnes maximum par quad.",
      "plan": "Départ / Équipement et présentation du parcours.|Vallées / Itinéraire du guide avec arrêts photo.",
      "inc": "Deux heures de quad, casque et guide",
      "extra": "Supplément coucher du soleil et transfert privé"
    }
  },
  "es": {
    "kapadokya": {
      "title": "Tour por Capadocia",
      "place": "Nevşehir, Turquía",
      "duration": "3 días, 2 noches",
      "style": "Desde Estambul • Autobús",
      "desc": "Contempla los globos en Göreme, la alfarería de Avanos y el atardecer en el Valle Rojo.",
      "plan": "Uçhisar / Autobús nocturno desde Estambul, Valle de las Palomas y hotel.|Göreme y Avanos / Vuelo opcional al amanecer, museo al aire libre, Paşabağ y talleres de cerámica.|Ciudad subterránea / Kaymaklı y parada en el lago Salado al volver.",
      "inc": "Autobús, dos noches, desayunos y guía",
      "extra": "Globo, entradas a museos, almuerzos y cenas"
    },
    "kahire": {
      "title": "El Cairo y las pirámides",
      "place": "El Cairo, Egipto",
      "duration": "4 días, 3 noches",
      "style": "Desde Estambul • Avión",
      "desc": "De Guiza al Nilo, descubre el antiguo Egipto y los puestos de especias y cobre de Jan el-Jalili.",
      "plan": "Llegada / Recepción en el aeropuerto, visita panorámica y hotel.|Guiza / Día opcional en las pirámides, la Esfinge y el museo.|El Cairo antiguo / Tiempo libre en el bazar y paseo nocturno opcional por el Nilo.|Regreso / Salida tras el desayuno según el vuelo.",
      "inc": "Vuelos de ida y vuelta en clase turista, traslados, panorámica y tres noches con desayuno",
      "extra": "Visita a Guiza y al museo, entradas, visado, tasas de salida y barco"
    },
    "karadeniz": {
      "title": "Mesetas del mar Negro",
      "place": "Trebisonda y Rize, Turquía",
      "duration": "5 días, 4 noches",
      "style": "Desde Estambul • Autobús",
      "desc": "Cinco días entre plantaciones de té, mesetas con niebla, puentes de piedra y casas de madera en Ayder.",
      "plan": "Trebisonda / Paseo y vistas desde Boztepe tras el viaje nocturno.|Maçka / Monasterio de Sümela en Altındere y parada para comer.|Uzungöl / Paseo junto al lago y fotos en Çaykara.|Valle de Fırtına / Puentes, Çamlıhemşin y Ayder. Excursión extra según el clima.|Rize / Plantación de té y regreso a Estambul.",
      "inc": "Autobús, cuatro noches, desayunos y guía",
      "extra": "Minibús de montaña, museos y comidas extra"
    },
    "fethiye": {
      "title": "Ölüdeniz y Valle de las Mariposas",
      "place": "Fethiye, Muğla",
      "duration": "Un día",
      "style": "Desde Ölüdeniz • Barco",
      "desc": "Nada en calas turquesas y admira los acantilados desde el mar.",
      "plan": "Ölüdeniz / Encuentro en la playa y embarque por la mañana.|Valle de las Mariposas / Desembarco libre si el mar lo permite.|Calas / Almuerzo a bordo, baños y regreso por la tarde.",
      "inc": "Barco y almuerzo",
      "extra": "Entrada al valle, bebidas y traslado al muelle"
    },
    "istanbul": {
      "title": "Estambul histórico a pie",
      "place": "Sultanahmet, Estambul",
      "duration": "Un día",
      "style": "Estambul • A pie",
      "desc": "Descubre la huella bizantina y otomana entre el Hipódromo y los azulejos de la Mezquita Azul.",
      "plan": "Sultanahmet / Encuentro en la Fuente Alemana y visita al Hipódromo.|Plaza histórica / Mezquita Azul y alrededores de Santa Sofía según horarios.|Gülhane / Paseo junto al palacio hasta el parque y tiempo libre en Eminönü.",
      "inc": "Paseo guiado",
      "extra": "Comida, transporte y entradas"
    },
    "pamukkale": {
      "title": "Pamukkale y Hierápolis",
      "place": "Pamukkale, Denizli",
      "duration": "Un día",
      "style": "Desde Esmirna • Autobús",
      "desc": "Camina descalzo sobre las terrazas blancas y contempla la llanura desde el teatro antiguo.",
      "plan": "Esmirna / Salida matinal hacia Denizli.|Hierápolis / Visita guiada de calles antiguas, teatro y necrópolis.|Terrazas / Senderos abiertos y fotos, regreso al anochecer a Esmirna.",
      "inc": "Transporte de ida y vuelta y guía",
      "extra": "Entradas al recinto y piscina, comida"
    },
    "mardin": {
      "title": "Mardin y Midyat",
      "place": "Mardin, Turquía",
      "duration": "3 días, 2 noches",
      "style": "Desde Estambul • Avión",
      "desc": "Descubre fachadas de caliza tallada, callejones abovedados y talleres de filigrana.",
      "plan": "Mardin antiguo / Entorno de la madrasa Zinciriye y bazar al llegar.|Midyat / Monasterio Mor Gabriel, casas de huéspedes y talleres de filigrana.|Dara / Cisternas antiguas y monasterio antes del traslado al aeropuerto.",
      "inc": "Vuelo en clase turista, dos noches con desayuno, transporte local y guía",
      "extra": "Entradas y comidas adicionales"
    },
    "efes": {
      "title": "Éfeso y Şirince",
      "place": "Selçuk, Esmirna",
      "duration": "Un día",
      "style": "Desde Esmirna • Autobús",
      "desc": "De las calles de mármol y la biblioteca de Celso a los callejones de piedra de Şirince.",
      "plan": "Selçuk / Salida matinal de Esmirna y parada junto a la Casa de la Virgen María.|Éfeso / Calle de los Curetes, biblioteca y Gran Teatro.|Şirince / Tiempo libre y regreso a Esmirna por la tarde.",
      "inc": "Transporte y guía",
      "extra": "Museos, entradas, degustaciones y comidas"
    },
    "antalya": {
      "title": "Perge, Aspendos y Side",
      "place": "Antalya, Turquía",
      "duration": "Un día",
      "style": "Desde Antalya • Minibús",
      "desc": "Tres ciudades de Panfilia, desde las columnas hasta el templo de Apolo frente al mar.",
      "plan": "Perge / Salida del centro de Antalya y paseo por las ruinas.|Aspendos / Teatro romano, acueductos y parada para comer.|Side / Templo, puerto y tiempo libre antes de volver a Antalya.",
      "inc": "Transporte local y guía",
      "extra": "Museos y gastos personales"
    },
    "luksor": {
      "title": "El Cairo, Asuán y Lúxor",
      "place": "Valle del Nilo, Egipto",
      "duration": "8 días, 7 noches",
      "style": "Desde Estambul • Avión",
      "desc": "Sigue el Nilo desde los bazares de El Cairo hasta los templos de Lúxor y el mar Rojo.",
      "plan": "El Cairo / Llegada y visita panorámica.|Guiza / Pirámides opcionales y salida nocturna a Asuán.|Asuán / Paseo junto al Nilo y visita opcional a File.|Edfu / Por el valle del Nilo a Lúxor.|Lúxor / Karnak y Valle de los Reyes opcionales.|Hurghada / Traslado a la costa.|Mar Rojo / Playa o barco.|Regreso / Traslado al aeropuerto según vuelo.",
      "inc": "Vuelo en clase turista, seis noches de hotel, una en ruta y traslados interurbanos",
      "extra": "Excursiones, museos, visado, tasas y gastos personales"
    },
    "sarm": {
      "title": "Vacaciones en Sharm el-Sheij",
      "place": "Sharm el-Sheij, Egipto",
      "duration": "5 días, 4 noches",
      "style": "Desde Estambul • Avión",
      "desc": "Disfruta del mar Rojo a tu ritmo, entre playas y excursiones a los arrecifes de coral.",
      "plan": "Llegada / Traslado y hotel.|Playa / Día libre y noche en Naama Bay.|Arrecifes / Barco y esnórquel opcionales.|Mercado antiguo / Descanso y paseo nocturno por el bazar.|Regreso / Traslado y vuelo a Estambul.",
      "inc": "Vuelo en clase turista, cuatro noches y traslado al aeropuerto",
      "extra": "Visado y tasas si proceden, actividades acuáticas y excursiones"
    },
    "kemer-otel": {
      "title": "Vacaciones de playa en Kemer",
      "place": "Kemer, Antalya",
      "duration": "Por noche",
      "style": "Todo incluido",
      "desc": "Playa y piscina en Kemer. Indica si prefieres una habitación familiar o tranquila.",
      "plan": "Habitación / Precio orientativo para una doble estándar.|Hotel / Distancia y acceso a la playa y temporada de piscina al elegir.|Comidas / Horario y cobertura según el hotel.",
      "inc": "Doble estándar y todo incluido del hotel",
      "extra": "Traslados, restaurantes especiales y actividades externas"
    },
    "goreme-otel": {
      "title": "Hoteles de piedra en Göreme",
      "place": "Capadocia, Nevşehir",
      "duration": "Por noche",
      "style": "Con desayuno",
      "desc": "Pequeños hoteles cerca de las calles de Göreme. Pide terraza con vistas al amanecer en las notas.",
      "plan": "Habitación / Doble de piedra o similar en hotel boutique.|Ubicación / Según distancia a pie al centro.|Desayuno / Productos locales.",
      "inc": "Doble estándar y desayuno",
      "extra": "Globo, suplemento por vistas y traslado"
    },
    "sirkeci-otel": {
      "title": "Hoteles urbanos en Sirkeci",
      "place": "Fatih, Estambul",
      "duration": "Por noche",
      "style": "Con desayuno",
      "desc": "Alojamiento cerca del ferry, el tranvía y la península histórica.",
      "plan": "Habitación / Doble estándar en la ciudad.|Ubicación / A pie hasta Eminönü y Gülhane.|Desayuno / Prioridad a las ofertas con desayuno.",
      "inc": "Habitación doble y desayuno",
      "extra": "Aparcamiento, traslado al aeropuerto y comidas extra"
    },
    "istanbul-transfer": {
      "title": "Aeropuerto de Estambul – Sultanahmet",
      "place": "Estambul • IST",
      "duration": "Solo ida",
      "style": "Vehículo privado",
      "desc": "Traslado privado. Para calles peatonales acordamos el punto accesible más cercano.",
      "plan": "Encuentro / Punto enviado por WhatsApp según el vuelo.|Trayecto / Solo ida en miniván privado según tu equipaje.",
      "inc": "Vehículo y conductor para un trayecto",
      "extra": "Paradas extra, espera y vuelta"
    },
    "antalya-transfer": {
      "title": "Aeropuerto de Antalya – Belek",
      "place": "Antalya • AYT",
      "duration": "Solo ida",
      "style": "Vehículo privado",
      "desc": "Traslado privado entre el aeropuerto y los hoteles de Belek según tu vuelo.",
      "plan": "Encuentro / Detalles de la terminal o entrada del hotel.|Trayecto / Directo en el sentido elegido.",
      "inc": "Vehículo privado y conductor",
      "extra": "Desvíos, espera y vuelta"
    },
    "kayseri-transfer": {
      "title": "Aeropuerto de Kayseri – Göreme",
      "place": "Kayseri • ASR y Capadocia",
      "duration": "Solo ida",
      "style": "Vehículo privado",
      "desc": "Viaje privado entre el aeropuerto de Kayseri Erkilet y tu hotel en Göreme.",
      "plan": "Encuentro / Terminal u hotel confirmado por WhatsApp.|Trayecto / Con equipaje hasta la dirección acordada.",
      "inc": "Vehículo privado y conductor, solo ida",
      "extra": "Parada adicional y vuelta"
    },
    "balon": {
      "title": "Globo en Capadocia",
      "place": "Göreme, Nevşehir",
      "duration": "Aprox. 1 hora",
      "style": "Amanecer",
      "desc": "Contempla las chimeneas de hadas al amanecer. Vuelo sujeto al clima y permiso de esa mañana.",
      "plan": "Preparación / Encuentro con la tripulación antes del amanecer.|Vuelo / Una hora aproximadamente según el viento.|Regreso / Recogida al aterrizar y vuelta al hotel.",
      "inc": "Cesta estándar y traslado de hotel en Göreme",
      "extra": "Cesta privada y traslado fuera de zona"
    },
    "bodrum": {
      "title": "Barco a la isla de Orak",
      "place": "Bodrum, Muğla",
      "duration": "Un día",
      "style": "Paseo en barco",
      "desc": "Desde Bodrum hacia calas cristalinas con paradas según el viento.",
      "plan": "Salida / Por la mañana en el puerto de Bodrum.|Orak / Baño si el mar lo permite y almuerzo a bordo.|Regreso / Al puerto tras la última parada.",
      "inc": "Barco y almuerzo",
      "extra": "Bebidas y transporte al puerto"
    },
    "dalis": {
      "title": "Buceo en Kemer",
      "place": "Kemer, Antalya",
      "duration": "Un día",
      "style": "Con instructor",
      "desc": "Explora los fondos marinos de Kemer con una inmersión adaptada a tu experiencia.",
      "plan": "Encuentro / Embarque en el puerto y presentación del instructor.|Buceo / Explicación del equipo e inmersión con instructor en la cala elegida por el grupo.|Regreso / Descanso a bordo y vuelta al puerto.",
      "inc": "Barco, equipo básico e instructor",
      "extra": "Fotos submarinas y traslado al hotel"
    },
    "atv": {
      "title": "Safari en quad en Göreme",
      "place": "Capadocia, Nevşehir",
      "duration": "2 horas",
      "style": "Ruta guiada",
      "desc": "Recorre valles y formaciones rocosas. Máximo dos personas por quad.",
      "plan": "Inicio / Entrega de equipo y explicación de la ruta.|Valles / Ruta del guía con paradas para fotos.",
      "inc": "Dos horas en quad, casco y guía",
      "extra": "Suplemento al atardecer y traslado privado"
    }
  }
};
