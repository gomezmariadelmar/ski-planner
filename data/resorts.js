/*
 * Epic Local Pass 2026/27 — Resort planning dataset
 *
 * Data sources & caveats:
 *  - Coordinates & pass tiers: from the user's Epic_Pass_Complete.csv (official pass access list).
 *  - Vail, Beaver Creek, Okemo and the NH/NY resorts: researched (winter 2025/26 season data, fares, reviews).
 *  - Remaining resorts: knowledge-based good-faith estimates, same schema, marked "est." where relevant.
 *  - Costs are SNAPSHOTS, not live. SUV fuel = round-trip miles / 19 mpg x ~$3.80/gal (5-passenger SUV).
 *    Flights are typical winter economy round-trip ranges; verify live before booking.
 *  - Google ratings/counts are approximate and should be spot-checked on Google Maps.
 *  - European resorts use green/blue/red/black grading; here "black" ~ red, "doubleBlack" ~ black/off-piste.
 */
const RESORTS = [
  /* ============================ ROCKIES / CANADA ============================ */
  {
    id: "vail", name: "Vail", location: "Colorado, USA", region: "Rockies", country: "USA",
    lat: 39.6061444, lng: -106.3549717, passTier: "10 Total Days, Excludes Peak Dates",
    nearestAirport: { code: "EGE", name: "Eagle County Regional (or DEN, 2 hr)", driveTimeFromAirport: "40 min from EGE" },
    travelFromChicago: {
      driveMiles: 1095, driveTimeHours: 16,
      suvRoundTrip5pax: { fuelCost: 438, tollsCost: 20, totalCost: 458, costPerPerson: 92 },
      flightRoundTripPerPerson: "$150 - $350 to DEN, or $330 - $600 direct to EGE",
      flightTimeHours: 3, recommendedMode: "fly",
      notes: "Direct ORD-DEN nonstops are cheap and frequent (~2.5 hr) then a 2 hr drive; seasonal direct ORD-EGE flights land 40 min from the village. The ~16 hr drive needs an overnight."
    },
    travelFromMilwaukee: {
      driveMiles: 1137, driveTimeHours: 17,
      suvRoundTrip5pax: { fuelCost: 455, tollsCost: 20, totalCost: 475, costPerPerson: 95 },
      flightRoundTripPerPerson: "$180 - $400 to DEN; MKE-EGE requires a connection ($250 - $450)",
      flightTimeHours: 3, recommendedMode: "fly",
      notes: "Fly MKE-DEN direct (~2.5 hr) then drive, or connect to EGE. Driving from Milwaukee is 17+ hours."
    },
    seasonDates: { typicalOpening: "Mid-November", typicalClosing: "Mid-April", note: "2025/26 opened Nov 14, closed early Apr 8 after a poor snow year. Back Bowls/Blue Sky Basin open later depending on snowpack." },
    pistes: {
      baseElevationFt: 8120, summitElevationFt: 11570, verticalDropFt: 3450, totalTrails: 278, skiableAcres: 5317,
      runsByDifficulty: { green: { count: 50, totalLengthMiles: 35 }, blue: { count: 81, totalLengthMiles: 57 }, black: { count: 100, totalLengthMiles: 70 }, doubleBlack: { count: 47, totalLengthMiles: 33 } },
      qualityNotes: "Largest single ski area in Colorado. Front-side high-speed groomers plus the legendary Back Bowls (2,785 acres of open powder) and gladed Blue Sky Basin. Best for intermediate-to-expert skiers (est. per-color lengths)."
    },
    reviews: { googleRating: 4.5, numRatings: 12000, recentReviewHighlights: "Reviewers praise the terrain variety, top-tier ski school, and ongoing lift upgrades. Common complaints: extremely high food/drink prices ($26 burgers), holiday crowding, and the priciest window lift ticket in North America. 2025/26 drew snow-quality complaints in a weak year." },
    lodging: { nearestTown: "Vail Village / Lionshead (Avon for value)", hotelAvgPerNight: "$250 - $600 (mid-range condo/hotel, in-season)", airbnbAvgPerNight: "$450 - $1,200 (2-3BR, in-season)", comparisonNote: "For 5, a shared 2-3BR rental ($90-$240/person/night) beats 2-3 hotel rooms and adds a kitchen — a real saving given Vail's steep dining prices." }
  },
  {
    id: "beaver-creek", name: "Beaver Creek", location: "Colorado, USA", region: "Rockies", country: "USA",
    lat: 39.6016505, lng: -106.5316112, passTier: "10 Total Days, Excludes Peak Dates",
    nearestAirport: { code: "EGE", name: "Eagle County Regional (or DEN, 2.5 hr)", driveTimeFromAirport: "35 min from EGE" },
    travelFromChicago: {
      driveMiles: 1108, driveTimeHours: 16,
      suvRoundTrip5pax: { fuelCost: 443, tollsCost: 20, totalCost: 463, costPerPerson: 93 },
      flightRoundTripPerPerson: "$150 - $350 to DEN, or $300 - $600 direct to EGE",
      flightTimeHours: 3, recommendedMode: "fly",
      notes: "Same access as Vail — fly to DEN and drive, or take a seasonal direct ORD-EGE flight (35 min from the village)."
    },
    travelFromMilwaukee: {
      driveMiles: 1147, driveTimeHours: 18,
      suvRoundTrip5pax: { fuelCost: 459, tollsCost: 20, totalCost: 479, costPerPerson: 96 },
      flightRoundTripPerPerson: "$180 - $400 to DEN; MKE-EGE needs a connection ($350 - $700)",
      flightTimeHours: 3.5, recommendedMode: "fly",
      notes: "No direct MKE-EGE; connect via DEN. The 18 hr drive is impractical for a weekend."
    },
    seasonDates: { typicalOpening: "Late November", typicalClosing: "Mid-April", note: "Opens ~1 week after Vail. 2025/26 opened Nov 26, closed early (~Mar 29) in a record-warm, low-snow year." },
    pistes: {
      baseElevationFt: 8100, summitElevationFt: 11440, verticalDropFt: 3340, totalTrails: 167, skiableAcres: 2080,
      runsByDifficulty: { green: { count: 47, totalLengthMiles: 26 }, blue: { count: 63, totalLengthMiles: 35 }, black: { count: 42, totalLengthMiles: 24 }, doubleBlack: { count: 15, totalLengthMiles: 8 } },
      qualityNotes: "Upscale, uncrowded and family-friendly (crowds exit earlier at Vail). Excellent grooming and mellow cruisers, plus expert-only Grouse Mountain and the double-black Stone Creek Chutes (est. per-color lengths)."
    },
    reviews: { googleRating: 4.5, numRatings: 6000, recentReviewHighlights: "Praised for short/nonexistent lift lines, easy parking, and a polished family atmosphere with warm cookies at 3pm. Complaints center on high prices across dining, lodging (valet/parking fees) and lessons; a March 2026 note flagged thin snow in a weak year." },
    lodging: { nearestTown: "Beaver Creek Village / Avon", hotelAvgPerNight: "$300 - $600 (mid-range, in-season)", airbnbAvgPerNight: "$400 - $900 (2-3BR, in-season)", comparisonNote: "A shared 2-3BR condo in Avon or the village beats 2-3 hotel rooms for a group of 5 and provides a kitchen to offset pricey village dining." }
  },
  {
    id: "whistler-blackcomb", name: "Whistler Blackcomb", location: "British Columbia, Canada", region: "Canada", country: "Canada",
    lat: 50.1149639, lng: -122.9486474, passTier: "10 Total Days, Excludes Peak Dates",
    nearestAirport: { code: "YVR", name: "Vancouver International", driveTimeFromAirport: "2 hr (Sea-to-Sky Hwy)" },
    travelFromChicago: {
      driveMiles: 2050, driveTimeHours: 32,
      suvRoundTrip5pax: { fuelCost: 820, tollsCost: 0, totalCost: 820, costPerPerson: 164 },
      flightRoundTripPerPerson: "$300 - $650 (economy ORD-YVR, often 1 stop; est.)",
      flightTimeHours: 4.7, recommendedMode: "fly",
      notes: "Fly into Vancouver (YVR); some seasonal ORD-YVR nonstops (~4.5 hr), then the scenic 2 hr Sea-to-Sky drive. Driving from Chicago is a multi-day cross-country trip — fly."
    },
    travelFromMilwaukee: {
      driveMiles: 2010, driveTimeHours: 31,
      suvRoundTrip5pax: { fuelCost: 804, tollsCost: 0, totalCost: 804, costPerPerson: 161 },
      flightRoundTripPerPerson: "$350 - $700 (economy MKE-YVR, 1 stop; est.)",
      flightTimeHours: 6, recommendedMode: "fly",
      notes: "MKE-YVR requires a connection (via ORD/DEN/SEA). Book a shuttle or rental for the Sea-to-Sky Highway."
    },
    seasonDates: { typicalOpening: "Late November", typicalClosing: "Late May (Blackcomb glacier)", note: "One of North America's longest seasons; Blackbomb's Horstman Glacier can run into summer. Peak blackout dates apply on the pass." },
    pistes: {
      baseElevationFt: 2140, summitElevationFt: 7494, verticalDropFt: 5280, totalTrails: 200, skiableAcres: 8171,
      runsByDifficulty: { green: { count: 36, totalLengthMiles: 40 }, blue: { count: 110, totalLengthMiles: 120 }, black: { count: 40, totalLengthMiles: 45 }, doubleBlack: { count: 14, totalLengthMiles: 20 } },
      qualityNotes: "The largest ski resort in North America — two massive mountains linked by the Peak 2 Peak gondola, a mile of vertical, huge alpine bowls and glaciers. Something for every level (est. per-color lengths)."
    },
    reviews: { googleRating: 4.7, numRatings: 15000, recentReviewHighlights: "Consistently rated among the best resorts anywhere — enormous terrain, vibrant pedestrian village, reliable snow. Complaints: expensive everything, weekend/holiday crowds and lift lines, and lower-mountain rain/slush in warm spells." },
    lodging: { nearestTown: "Whistler Village", hotelAvgPerNight: "$200 - $500 USD (mid-range, in-season)", airbnbAvgPerNight: "$350 - $800 USD (2-3BR condo, in-season)", comparisonNote: "A shared ski-in/ski-out condo is great value for 5 and gives a kitchen; the walkable village also has many hotels if you prefer amenities. Watch the USD/CAD exchange for extra savings." }
  },
  {
    id: "park-city", name: "Park City Mountain", location: "Utah, USA", region: "Rockies", country: "USA",
    lat: 40.6588596, lng: -111.5468477, passTier: "Unlimited Access, Excludes Peak Dates",
    nearestAirport: { code: "SLC", name: "Salt Lake City International", driveTimeFromAirport: "40 min" },
    travelFromChicago: {
      driveMiles: 1400, driveTimeHours: 21,
      suvRoundTrip5pax: { fuelCost: 560, tollsCost: 15, totalCost: 575, costPerPerson: 115 },
      flightRoundTripPerPerson: "$150 - $380 (economy ORD-SLC, frequent nonstops)",
      flightTimeHours: 3.5, recommendedMode: "fly",
      notes: "The most convenient major resort to reach — frequent nonstop ORD-SLC (~3.5 hr) and just a 40 min drive to town. Driving is a 21 hr slog; fly."
    },
    travelFromMilwaukee: {
      driveMiles: 1440, driveTimeHours: 21.5,
      suvRoundTrip5pax: { fuelCost: 576, tollsCost: 15, totalCost: 591, costPerPerson: 118 },
      flightRoundTripPerPerson: "$200 - $450 (economy MKE-SLC, some nonstops; est.)",
      flightTimeHours: 3.6, recommendedMode: "fly",
      notes: "Delta/others fly MKE-SLC; short transfer to Park City makes this an easy fly-in weekend."
    },
    seasonDates: { typicalOpening: "Mid-to-late November", typicalClosing: "Mid-April", note: "Largest ski resort in the U.S. by acreage. Dates vary with snow; the town's altitude helps early-season snowmaking." },
    pistes: {
      baseElevationFt: 6800, summitElevationFt: 10026, verticalDropFt: 3226, totalTrails: 341, skiableAcres: 7300,
      runsByDifficulty: { green: { count: 30, totalLengthMiles: 30 }, blue: { count: 170, totalLengthMiles: 90 }, black: { count: 100, totalLengthMiles: 60 }, doubleBlack: { count: 41, totalLengthMiles: 25 } },
      qualityNotes: "Two former resorts (Park City + Canyons) linked by gondola into the biggest U.S. ski area. Vast intermediate cruising, famous Utah powder, easy town access (est. per-color lengths)."
    },
    reviews: { googleRating: 4.5, numRatings: 9000, recentReviewHighlights: "Loved for its huge, varied terrain, dry powder, and a lively historic Main Street. Complaints: peak-week crowds and gondola lines, high prices, and a 2025 ski-patrol labor dispute that briefly cut open terrain. Excellent airport access is a recurring positive." },
    lodging: { nearestTown: "Park City, UT", hotelAvgPerNight: "$250 - $550 (mid-range, in-season)", airbnbAvgPerNight: "$350 - $800 (2-3BR, in-season)", comparisonNote: "A shared condo near Main Street or the base is strong value for 5, with free town bus service; hotels suit those wanting slopeside amenities." }
  },
  {
    id: "breckenridge", name: "Breckenridge", location: "Colorado, USA", region: "Rockies", country: "USA",
    lat: 39.4782643, lng: -106.0723156, passTier: "Unlimited Access, Every Day",
    nearestAirport: { code: "DEN", name: "Denver International", driveTimeFromAirport: "1 hr 45 min" },
    travelFromChicago: {
      driveMiles: 1090, driveTimeHours: 16,
      suvRoundTrip5pax: { fuelCost: 436, tollsCost: 20, totalCost: 456, costPerPerson: 91 },
      flightRoundTripPerPerson: "$150 - $350 (economy ORD-DEN, frequent nonstops)",
      flightTimeHours: 2.6, recommendedMode: "fly",
      notes: "Cheap frequent ORD-DEN nonstops (~2.5 hr) then a ~1 hr 45 min drive over Loveland Pass. The 16 hr drive needs an overnight."
    },
    travelFromMilwaukee: {
      driveMiles: 1130, driveTimeHours: 17,
      suvRoundTrip5pax: { fuelCost: 452, tollsCost: 20, totalCost: 472, costPerPerson: 94 },
      flightRoundTripPerPerson: "$180 - $400 (economy MKE-DEN, nonstops)",
      flightTimeHours: 2.6, recommendedMode: "fly",
      notes: "MKE-DEN nonstops make this an easy fly-in; allow extra time for I-70 mountain traffic on weekends."
    },
    seasonDates: { typicalOpening: "Early-to-mid November", typicalClosing: "Late May", note: "One of the earliest openers and latest closers in Colorado thanks to high altitude; Peak 6/7 alpine terrain opens later." },
    pistes: {
      baseElevationFt: 9600, summitElevationFt: 12998, verticalDropFt: 3398, totalTrails: 187, skiableAcres: 2908,
      runsByDifficulty: { green: { count: 25, totalLengthMiles: 20 }, blue: { count: 55, totalLengthMiles: 45 }, black: { count: 65, totalLengthMiles: 40 }, doubleBlack: { count: 42, totalLengthMiles: 25 } },
      qualityNotes: "Five peaks with terrain from gentle greens to lift-served above-treeline bowls topping out near 13,000 ft (highest chairlift in North America). Great town at the base (est. per-color lengths)."
    },
    reviews: { googleRating: 4.6, numRatings: 11000, recentReviewHighlights: "Praised for its charming historic town, huge terrain range, and high-alpine bowls. Common gripes: high altitude affects some visitors, cold/windy upper peaks, holiday lift lines, and pricey dining. Very accessible from Denver." },
    lodging: { nearestTown: "Breckenridge, CO", hotelAvgPerNight: "$200 - $450 (mid-range, in-season)", airbnbAvgPerNight: "$300 - $700 (2-3BR, in-season)", comparisonNote: "A shared condo in town (free Breck bus/gondola to lifts) is excellent value for 5; the walkable Main Street means you may not need to drive once there." }
  },
  {
    id: "keystone", name: "Keystone", location: "Colorado, USA", region: "Rockies", country: "USA",
    lat: 39.5816989, lng: -105.9436688, passTier: "Unlimited Access, Every Day",
    nearestAirport: { code: "DEN", name: "Denver International", driveTimeFromAirport: "1 hr 30 min" },
    travelFromChicago: {
      driveMiles: 1075, driveTimeHours: 15.7,
      suvRoundTrip5pax: { fuelCost: 430, tollsCost: 20, totalCost: 450, costPerPerson: 90 },
      flightRoundTripPerPerson: "$150 - $350 (economy ORD-DEN, frequent nonstops)",
      flightTimeHours: 2.6, recommendedMode: "fly",
      notes: "Closest Colorado Epic resort to Denver — fly ORD-DEN then ~1.5 hr drive. Family-friendly with lots of night skiing."
    },
    travelFromMilwaukee: {
      driveMiles: 1115, driveTimeHours: 16.7,
      suvRoundTrip5pax: { fuelCost: 446, tollsCost: 20, totalCost: 466, costPerPerson: 93 },
      flightRoundTripPerPerson: "$180 - $400 (economy MKE-DEN, nonstops)",
      flightTimeHours: 2.6, recommendedMode: "fly",
      notes: "MKE-DEN nonstops plus a short mountain drive make Keystone an easy fly-in weekend."
    },
    seasonDates: { typicalOpening: "Early November", typicalClosing: "Mid-April", note: "Usually one of Colorado's first resorts to open. Famous for the longest night-skiing operation in Colorado." },
    pistes: {
      baseElevationFt: 9280, summitElevationFt: 12408, verticalDropFt: 3128, totalTrails: 130, skiableAcres: 3149,
      runsByDifficulty: { green: { count: 25, totalLengthMiles: 22 }, blue: { count: 45, totalLengthMiles: 40 }, black: { count: 40, totalLengthMiles: 28 }, doubleBlack: { count: 20, totalLengthMiles: 15 } },
      qualityNotes: "Three peaks of mostly cruising terrain with above-treeline bowls in back and lift-served, hike-to, or cat-served advanced zones. Big on family/beginner programs and night skiing (est. per-color lengths)."
    },
    reviews: { googleRating: 4.5, numRatings: 7000, recentReviewHighlights: "Great for families and beginners, praised for long groomers, night skiing, and easier Denver access than Vail/Breck. Complaints: sprawling layout requires shuttles, cold shaded lower runs, and rising prices. Generally lighter crowds than nearby Breck." },
    lodging: { nearestTown: "Keystone / Dillon, CO", hotelAvgPerNight: "$180 - $400 (mid-range condo/lodge, in-season)", airbnbAvgPerNight: "$280 - $650 (2-3BR condo, in-season)", comparisonNote: "Ski-in/ski-out condos in River Run or Lakeside villages are great value for 5; nearby Dillon/Silverthorne are cheaper if you don't mind a short drive." }
  },
  {
    id: "crested-butte", name: "Crested Butte", location: "Colorado, USA", region: "Rockies", country: "USA",
    lat: 38.8991036, lng: -106.9657648, passTier: "Unlimited Access, Every Day",
    nearestAirport: { code: "GUC", name: "Gunnison-Crested Butte (or MTJ/DEN)", driveTimeFromAirport: "40 min from GUC" },
    travelFromChicago: {
      driveMiles: 1230, driveTimeHours: 18.5,
      suvRoundTrip5pax: { fuelCost: 492, tollsCost: 20, totalCost: 512, costPerPerson: 102 },
      flightRoundTripPerPerson: "$300 - $600 (ORD-GUC via DEN/DFW; or fly DEN + 4 hr drive)",
      flightTimeHours: 5, recommendedMode: "fly",
      notes: "Remote southern Colorado — fly into tiny Gunnison (GUC, 40 min away) via a connection, or DEN with a long ~4.5 hr drive. Worth the effort for uncrowded steeps."
    },
    travelFromMilwaukee: {
      driveMiles: 1270, driveTimeHours: 19.5,
      suvRoundTrip5pax: { fuelCost: 508, tollsCost: 20, totalCost: 528, costPerPerson: 106 },
      flightRoundTripPerPerson: "$350 - $650 (MKE-GUC, 1-2 stops; est.)",
      flightTimeHours: 6, recommendedMode: "fly",
      notes: "All routings connect; GUC has limited winter service, so book early. The payoff is one of Colorado's least crowded big mountains."
    },
    seasonDates: { typicalOpening: "Late November", typicalClosing: "Mid-April", note: "Known for legendary extreme terrain that opens progressively as snowpack builds. A true powder/steeps destination." },
    pistes: {
      baseElevationFt: 9375, summitElevationFt: 12162, verticalDropFt: 2787, totalTrails: 121, skiableAcres: 1547,
      runsByDifficulty: { green: { count: 18, totalLengthMiles: 12 }, blue: { count: 35, totalLengthMiles: 22 }, black: { count: 38, totalLengthMiles: 20 }, doubleBlack: { count: 30, totalLengthMiles: 15 } },
      qualityNotes: "Cult-favorite for expert terrain — steep chutes, the Extreme Limits, and North America's most challenging lift-served skiing, plus a mellow front side for beginners/intermediates and a beautiful Victorian town (est. per-color lengths)."
    },
    reviews: { googleRating: 4.7, numRatings: 3500, recentReviewHighlights: "Beloved for its authentic, laid-back vibe, uncrowded slopes, and jaw-dropping extreme terrain. Complaints are mostly about the remote access (long drive/limited flights) and cold temps. Repeat visitors call it Colorado's last 'real' ski town." },
    lodging: { nearestTown: "Mt. Crested Butte / Crested Butte town", hotelAvgPerNight: "$180 - $400 (mid-range, in-season)", airbnbAvgPerNight: "$280 - $600 (2-3BR, in-season)", comparisonNote: "A shared condo at the base (Mt. Crested Butte) or a house in the historic town 3 miles away is good value for 5; a free shuttle links the two." }
  },

  /* ============================ WEST (CA / NV / WA) ============================ */
  {
    id: "heavenly", name: "Heavenly", location: "California / Nevada, USA", region: "West", country: "USA",
    lat: 38.9287152, lng: -119.9051153, passTier: "Unlimited Access, Excludes Peak Dates",
    nearestAirport: { code: "RNO", name: "Reno-Tahoe International", driveTimeFromAirport: "1 hr 15 min" },
    travelFromChicago: {
      driveMiles: 2050, driveTimeHours: 30,
      suvRoundTrip5pax: { fuelCost: 820, tollsCost: 15, totalCost: 835, costPerPerson: 167 },
      flightRoundTripPerPerson: "$180 - $450 (ORD-RNO, some nonstops; or SFO/SMF + drive)",
      flightTimeHours: 4.5, recommendedMode: "fly",
      notes: "Fly into Reno (RNO, ~1.25 hr away) — some seasonal ORD-RNO nonstops. The drive from Chicago is a 30 hr cross-country trip; fly."
    },
    travelFromMilwaukee: {
      driveMiles: 2010, driveTimeHours: 29,
      suvRoundTrip5pax: { fuelCost: 804, tollsCost: 15, totalCost: 819, costPerPerson: 164 },
      flightRoundTripPerPerson: "$220 - $500 (MKE-RNO, 1 stop; est.)",
      flightTimeHours: 6, recommendedMode: "fly",
      notes: "MKE-RNO connects; the mountain road up from Reno can require chains in storms."
    },
    seasonDates: { typicalOpening: "Mid-to-late November", typicalClosing: "Mid-April", note: "Sierra snowpack is highly variable — huge dumps some years, lean others. Casinos at the base run year-round." },
    pistes: {
      baseElevationFt: 6540, summitElevationFt: 10067, verticalDropFt: 3500, totalTrails: 97, skiableAcres: 4800,
      runsByDifficulty: { green: { count: 19, totalLengthMiles: 18 }, blue: { count: 43, totalLengthMiles: 40 }, black: { count: 25, totalLengthMiles: 22 }, doubleBlack: { count: 10, totalLengthMiles: 8 } },
      qualityNotes: "Spans the CA/NV state line above Lake Tahoe with unmatched lake views. Wide cruisers, tree skiing, and the steep Mott/Killebrew Canyons for experts (est. per-color lengths)."
    },
    reviews: { googleRating: 4.4, numRatings: 8000, recentReviewHighlights: "Reviewers rave about the Lake Tahoe views and the gondola from town. Complaints: wind holds on upper lifts, getting stuck on the wrong side of the mountain at day's end, variable Sierra snow, and South Lake Tahoe traffic on powder weekends." },
    lodging: { nearestTown: "South Lake Tahoe, CA", hotelAvgPerNight: "$150 - $350 (mid-range/casino hotels, in-season)", airbnbAvgPerNight: "$250 - $600 (2-3BR cabin, in-season)", comparisonNote: "South Lake Tahoe has abundant casino hotels (often cheap midweek) and cabins. For 5, a shared cabin is great value, but casino hotel deals can undercut it midweek." }
  },
  {
    id: "northstar", name: "Northstar", location: "California, USA", region: "West", country: "USA",
    lat: 39.2646579, lng: -120.1331868, passTier: "Unlimited Access, Every Day",
    nearestAirport: { code: "RNO", name: "Reno-Tahoe International", driveTimeFromAirport: "50 min" },
    travelFromChicago: {
      driveMiles: 2010, driveTimeHours: 29.5,
      suvRoundTrip5pax: { fuelCost: 804, tollsCost: 15, totalCost: 819, costPerPerson: 164 },
      flightRoundTripPerPerson: "$180 - $450 (ORD-RNO, some nonstops)",
      flightTimeHours: 4.5, recommendedMode: "fly",
      notes: "Fly into Reno (~50 min away). Northstar is the most sheltered, family-oriented of the Tahoe Epic resorts."
    },
    travelFromMilwaukee: {
      driveMiles: 1970, driveTimeHours: 28.5,
      suvRoundTrip5pax: { fuelCost: 788, tollsCost: 15, totalCost: 803, costPerPerson: 161 },
      flightRoundTripPerPerson: "$220 - $500 (MKE-RNO, 1 stop; est.)",
      flightTimeHours: 6, recommendedMode: "fly",
      notes: "Connect via a western hub to RNO; the Truckee approach is easier than the South Lake climb."
    },
    seasonDates: { typicalOpening: "Mid-to-late November", typicalClosing: "Mid-April", note: "North Tahoe location; season length tracks the variable Sierra snowpack." },
    pistes: {
      baseElevationFt: 6330, summitElevationFt: 8610, verticalDropFt: 2280, totalTrails: 100, skiableAcres: 3170,
      runsByDifficulty: { green: { count: 13, totalLengthMiles: 12 }, blue: { count: 60, totalLengthMiles: 50 }, black: { count: 20, totalLengthMiles: 15 }, doubleBlack: { count: 7, totalLengthMiles: 5 } },
      qualityNotes: "Sheltered, tree-lined runs make it the best Tahoe choice in bad weather, with immaculate grooming and a polished pedestrian village. Skews intermediate; experts head to the backside/Lookout (est. per-color lengths)."
    },
    reviews: { googleRating: 4.4, numRatings: 5000, recentReviewHighlights: "Praised as the most family-friendly Tahoe resort — great grooming, wind protection, and an upscale village with fire pits and s'mores. Complaints: limited expert terrain, pricey food/lodging (Ritz-Carlton on-mountain), and gondola/lift lines on peak days." },
    lodging: { nearestTown: "Truckee / Northstar Village", hotelAvgPerNight: "$200 - $450 (mid-range, in-season)", airbnbAvgPerNight: "$300 - $700 (2-3BR, in-season)", comparisonNote: "Truckee (10 min away) has good-value rentals for 5; the on-mountain village is pricier but ski-in/ski-out. A shared house in Truckee usually wins on cost." }
  },
  {
    id: "kirkwood", name: "Kirkwood", location: "California, USA", region: "West", country: "USA",
    lat: 38.6847514, lng: -120.0651665, passTier: "Unlimited Access, Every Day",
    nearestAirport: { code: "RNO", name: "Reno-Tahoe (or SMF Sacramento)", driveTimeFromAirport: "1 hr 45 min from RNO" },
    travelFromChicago: {
      driveMiles: 2080, driveTimeHours: 30,
      suvRoundTrip5pax: { fuelCost: 832, tollsCost: 15, totalCost: 847, costPerPerson: 169 },
      flightRoundTripPerPerson: "$180 - $450 (ORD-RNO or SMF, then a long mountain drive)",
      flightTimeHours: 4.5, recommendedMode: "fly",
      notes: "Most remote Tahoe resort — fly to Reno or Sacramento then a 1.5-2 hr drive over passes that can close in storms. The reward is the deepest Tahoe snow and steepest terrain."
    },
    travelFromMilwaukee: {
      driveMiles: 2040, driveTimeHours: 29,
      suvRoundTrip5pax: { fuelCost: 816, tollsCost: 15, totalCost: 831, costPerPerson: 166 },
      flightRoundTripPerPerson: "$220 - $500 (MKE-RNO/SMF, 1 stop; est.)",
      flightTimeHours: 6, recommendedMode: "fly",
      notes: "Connect to RNO/SMF; check pass/road status (Carson Pass) before driving in storms."
    },
    seasonDates: { typicalOpening: "Late November", typicalClosing: "Mid-to-late April", note: "Highest base in Tahoe and a snow magnet — often the deepest snowpack and one of the longer local seasons." },
    pistes: {
      baseElevationFt: 7800, summitElevationFt: 9800, verticalDropFt: 2000, totalTrails: 86, skiableAcres: 2300,
      runsByDifficulty: { green: { count: 12, totalLengthMiles: 10 }, blue: { count: 30, totalLengthMiles: 22 }, black: { count: 25, totalLengthMiles: 18 }, doubleBlack: { count: 19, totalLengthMiles: 12 } },
      qualityNotes: "Tahoe's most rugged, snow-sure mountain — steep chutes, cornices, and legendary powder off the Wall and Sisters. Small base village; it's about the terrain, not the amenities (est. per-color lengths)."
    },
    reviews: { googleRating: 4.6, numRatings: 3000, recentReviewHighlights: "Advanced skiers love the steep, deep, uncrowded terrain and reliable snow. Complaints: very limited dining/lodging at the base, difficult access roads in storms, and few beginner options. A powder-day favorite for those willing to make the trek." },
    lodging: { nearestTown: "Kirkwood base (or South Lake Tahoe, 45 min)", hotelAvgPerNight: "$180 - $400 (limited base condos, in-season)", airbnbAvgPerNight: "$250 - $550 (2-3BR condo/cabin, in-season)", comparisonNote: "On-mountain options are limited; many groups of 5 base in South Lake Tahoe (45 min) for cheaper lodging and dining, or grab a ski-in condo at the base for powder-day convenience." }
  },
  {
    id: "stevens-pass", name: "Stevens Pass", location: "Washington, USA", region: "West", country: "USA",
    lat: 47.7446937, lng: -121.0894306, passTier: "Unlimited Access, Excludes Peak Dates",
    nearestAirport: { code: "SEA", name: "Seattle-Tacoma International", driveTimeFromAirport: "2 hr" },
    travelFromChicago: {
      driveMiles: 2020, driveTimeHours: 30,
      suvRoundTrip5pax: { fuelCost: 808, tollsCost: 0, totalCost: 808, costPerPerson: 162 },
      flightRoundTripPerPerson: "$180 - $450 (economy ORD-SEA, frequent nonstops)",
      flightTimeHours: 4.5, recommendedMode: "fly",
      notes: "Frequent ORD-SEA nonstops (~4.5 hr) then a 2 hr drive up US-2. It's primarily a day area (little base lodging), so plan to stay in Leavenworth or Seattle."
    },
    travelFromMilwaukee: {
      driveMiles: 1980, driveTimeHours: 29,
      suvRoundTrip5pax: { fuelCost: 792, tollsCost: 0, totalCost: 792, costPerPerson: 158 },
      flightRoundTripPerPerson: "$220 - $500 (MKE-SEA, some nonstops; est.)",
      flightTimeHours: 4.6, recommendedMode: "fly",
      notes: "Fly MKE-SEA then drive US-2 (can require chains). No lodging at the pass itself."
    },
    seasonDates: { typicalOpening: "Late November / early December", typicalClosing: "Mid-April", note: "Cascade concrete — heavy, abundant snow. Night skiing on weekends. Weather can close US-2 access." },
    pistes: {
      baseElevationFt: 4061, summitElevationFt: 5845, verticalDropFt: 1800, totalTrails: 52, skiableAcres: 1125,
      runsByDifficulty: { green: { count: 6, totalLengthMiles: 5 }, blue: { count: 20, totalLengthMiles: 15 }, black: { count: 18, totalLengthMiles: 12 }, doubleBlack: { count: 8, totalLengthMiles: 6 } },
      qualityNotes: "A locals' mountain with big Cascade snowfall, good tree skiing, a fun terrain-park scene, and a back-side bowl. No on-mountain lodging — a pure ski day area (est. per-color lengths)."
    },
    reviews: { googleRating: 4.2, numRatings: 4000, recentReviewHighlights: "Locals love the abundant snow, tree runs, and lack of pretension. Persistent complaints since the Vail takeover: parking reservations, weekend congestion, staffing/lift-ops issues, and traffic jams on US-2. Best enjoyed midweek or on a powder day." },
    lodging: { nearestTown: "Leavenworth (35 min) or Skykomish", hotelAvgPerNight: "$150 - $300 (Leavenworth, in-season)", airbnbAvgPerNight: "$220 - $450 (2-3BR cabin, in-season)", comparisonNote: "No lodging at the pass — base in Bavarian-themed Leavenworth (35 min east). A shared cabin there is good value and a fun town for 5." }
  },

  /* ============================ NORTHEAST (VT) ============================ */
  {
    id: "stowe", name: "Stowe", location: "Vermont, USA", region: "Northeast", country: "USA",
    lat: 44.5274516, lng: -72.7839220, passTier: "Unlimited Access, Excludes Peak Dates",
    nearestAirport: { code: "BTV", name: "Burlington International", driveTimeFromAirport: "45 min" },
    travelFromChicago: {
      driveMiles: 1010, driveTimeHours: 15.5,
      suvRoundTrip5pax: { fuelCost: 404, tollsCost: 30, totalCost: 434, costPerPerson: 87 },
      flightRoundTripPerPerson: "$220 - $500 (ORD-BTV, some nonstops)",
      flightTimeHours: 2.3, recommendedMode: "fly",
      notes: "Fly ORD-BTV (~2.3 hr, seasonal nonstops) then a scenic 45 min drive. The ~15.5 hr drive is impractical for a weekend."
    },
    travelFromMilwaukee: {
      driveMiles: 1080, driveTimeHours: 17,
      suvRoundTrip5pax: { fuelCost: 432, tollsCost: 30, totalCost: 462, costPerPerson: 92 },
      flightRoundTripPerPerson: "$280 - $550 (MKE-BTV, 1 stop; est.)",
      flightTimeHours: 3.5, recommendedMode: "fly",
      notes: "MKE-BTV connects (often via a hub); fly and rent a car for the short drive to Stowe."
    },
    seasonDates: { typicalOpening: "Mid-November", typicalClosing: "Mid-to-late April", note: "Vermont's premier resort on Mt. Mansfield (highest peak in VT). Strong snowmaking backs up natural snow." },
    pistes: {
      baseElevationFt: 1559, summitElevationFt: 3719, verticalDropFt: 2160, totalTrails: 116, skiableAcres: 485,
      runsByDifficulty: { green: { count: 18, totalLengthMiles: 12 }, blue: { count: 48, totalLengthMiles: 25 }, black: { count: 35, totalLengthMiles: 18 }, doubleBlack: { count: 15, totalLengthMiles: 8 } },
      qualityNotes: "Classic New England skiing on two mountains (Mansfield + Spruce Peak, linked by gondola). The legendary 'Front Four' are among the East's toughest trails; polished Spruce Peak village at the base (est. per-color lengths)."
    },
    reviews: { googleRating: 4.6, numRatings: 6000, recentReviewHighlights: "Praised for classic Vermont charm, excellent grooming, the upscale Spruce Peak village, and a genuinely tough expert quartet. Complaints: expensive lift tickets/lodging, cold and occasionally icy conditions, and holiday-weekend crowds. A perennial 'best of the East' pick." },
    lodging: { nearestTown: "Stowe village, VT", hotelAvgPerNight: "$200 - $450 (mid-range inn/hotel, in-season)", airbnbAvgPerNight: "$300 - $650 (2-3BR condo/chalet, in-season)", comparisonNote: "Stowe village and the Mountain Road have many inns; for 5, a shared chalet with a fireplace and kitchen is great value and fits the New England vibe." }
  },
  {
    id: "mount-snow", name: "Mount Snow", location: "Vermont, USA", region: "Northeast", country: "USA",
    lat: 42.9678846, lng: -72.8944588, passTier: "Unlimited Access, Every Day",
    nearestAirport: { code: "ALB", name: "Albany International (or BDL Hartford)", driveTimeFromAirport: "1 hr 30 min" },
    travelFromChicago: {
      driveMiles: 970, driveTimeHours: 15,
      suvRoundTrip5pax: { fuelCost: 388, tollsCost: 40, totalCost: 428, costPerPerson: 86 },
      flightRoundTripPerPerson: "$180 - $450 (ORD-ALB or BDL, often 1 stop)",
      flightTimeHours: 2.2, recommendedMode: "fly",
      notes: "The southernmost VT resort — closest to Chicago of the VT trio. Fly into Albany then ~1.5 hr drive, or fly Hartford (BDL)."
    },
    travelFromMilwaukee: {
      driveMiles: 1040, driveTimeHours: 16.5,
      suvRoundTrip5pax: { fuelCost: 416, tollsCost: 40, totalCost: 456, costPerPerson: 91 },
      flightRoundTripPerPerson: "$280 - $550 (MKE-ALB/BDL, 1 stop; est.)",
      flightTimeHours: 3.3, recommendedMode: "fly",
      notes: "Connect to Albany or Hartford; both are ~1.5 hr drives to Mount Snow."
    },
    seasonDates: { typicalOpening: "Mid-November", typicalClosing: "Mid-April", note: "Southern Vermont's largest snowmaking operation makes it reliable early; the closest major VT resort to the NY/CT metro area (so it gets busy)." },
    pistes: {
      baseElevationFt: 1900, summitElevationFt: 3600, verticalDropFt: 1700, totalTrails: 86, skiableAcres: 588,
      runsByDifficulty: { green: { count: 12, totalLengthMiles: 9 }, blue: { count: 40, totalLengthMiles: 24 }, black: { count: 26, totalLengthMiles: 14 }, doubleBlack: { count: 8, totalLengthMiles: 4 } },
      qualityNotes: "Wide, well-groomed intermediate cruisers on the main face plus the expert North Face and the huge Carinthia terrain-park area (one of the East's best park scenes). Excellent snowmaking (est. per-color lengths)."
    },
    reviews: { googleRating: 4.3, numRatings: 5500, recentReviewHighlights: "Popular with the NYC/Boston crowd for its accessible cruisers, huge terrain parks, and reliable snowmaking. Complaints: weekend/holiday crowds and lift lines, icy conditions in cold snaps, and pricey food. Midweek is far quieter." },
    lodging: { nearestTown: "West Dover / Wilmington, VT", hotelAvgPerNight: "$160 - $340 (mid-range, in-season)", airbnbAvgPerNight: "$250 - $500 (2-3BR condo/house, in-season)", comparisonNote: "West Dover and Wilmington have condos and inns; a shared 2-3BR rental is the better value for 5, with kitchens to save on the pricey mountain food." }
  },
  {
    id: "okemo", name: "Okemo", location: "Vermont, USA", region: "Northeast", country: "USA",
    lat: 43.4104106, lng: -72.7290044, passTier: "Unlimited Access, Every Day",
    nearestAirport: { code: "ALB", name: "Albany Intl / Manchester-Boston (MHT)", driveTimeFromAirport: "~2 hr from either" },
    travelFromChicago: {
      driveMiles: 940, driveTimeHours: 15.5,
      suvRoundTrip5pax: { fuelCost: 376, tollsCost: 40, totalCost: 416, costPerPerson: 83 },
      flightRoundTripPerPerson: "$250 - $500 (ORD-ALB nonstop ~2.3 hr, then ~2 hr drive)",
      flightTimeHours: 2.3, recommendedMode: "fly",
      notes: "Fly into Albany (nonstop from ORD) or Manchester, then ~2 hr drive. The ~15.5 hr drive needs an overnight."
    },
    travelFromMilwaukee: {
      driveMiles: 1010, driveTimeHours: 17,
      suvRoundTrip5pax: { fuelCost: 404, tollsCost: 40, totalCost: 444, costPerPerson: 89 },
      flightRoundTripPerPerson: "$280 - $550 (MKE-ALB/MHT, usually 1 stop; est.)",
      flightTimeHours: 3.3, recommendedMode: "fly",
      notes: "MKE-ALB/MHT typically connects; fly and drive ~2 hr into Ludlow."
    },
    seasonDates: { typicalOpening: "Mid-to-late November", typicalClosing: "Mid-to-late April", note: "2025/26 opened Nov 22, closed ~Apr 19 (its 70th season). Heavy snowmaking investment (98% coverage) keeps it reliable." },
    pistes: {
      baseElevationFt: 1144, summitElevationFt: 3344, verticalDropFt: 2200, totalTrails: 123, skiableAcres: 667,
      runsByDifficulty: { green: { count: 36, totalLengthMiles: 12 }, blue: { count: 46, totalLengthMiles: 15 }, black: { count: 33, totalLengthMiles: 12 }, doubleBlack: { count: 8, totalLengthMiles: 3 } },
      qualityNotes: "Largest vertical in southern Vermont, famous for grooming and snowmaking reliability and one of the East's best resorts for beginners/families. Thin on natural/glade expert terrain (est. per-color lengths)."
    },
    reviews: { googleRating: 4.4, numRatings: 2500, recentReviewHighlights: "Praised for immaculate grooming, snowmaking reliability, and excellent family/beginner terrain and service. Complaints center on sharply rising prices since the Vail acquisition and holiday-period lift lines (20-30 min on bubble lifts). Ground-level staff are frequently commended." },
    lodging: { nearestTown: "Ludlow, VT", hotelAvgPerNight: "$175 - $350 (mid-range hotel/condo, in-season)", airbnbAvgPerNight: "$300 - $650 (2-3BR, in-season)", comparisonNote: "For a group of 5, a shared 2-3BR condo/house in Ludlow beats 2-3 hotel rooms and adds a kitchen and living space — the default recommendation." }
  },

  /* ============================ NH / NY (researched) ============================ */
  {
    id: "mount-sunapee", name: "Mount Sunapee", location: "New Hampshire, USA", region: "Northeast", country: "USA",
    lat: 43.3313962, lng: -72.0804797, passTier: "Unlimited Access, Every Day",
    nearestAirport: { code: "MHT", name: "Manchester-Boston Regional", driveTimeFromAirport: "1 hr" },
    travelFromChicago: {
      driveMiles: 1010, driveTimeHours: 15.8,
      suvRoundTrip5pax: { fuelCost: 404, tollsCost: 45, totalCost: 449, costPerPerson: 90 },
      flightRoundTripPerPerson: "$220 - $500 (economy, ORD-MHT direct)",
      flightTimeHours: 2.3, recommendedMode: "fly",
      notes: "American offers frequent direct ORD-MHT flights (~2 hr 15 min); at nearly 16 hours each way the drive is impractical for a weekend."
    },
    travelFromMilwaukee: {
      driveMiles: 1085, driveTimeHours: 17.3,
      suvRoundTrip5pax: { fuelCost: 434, tollsCost: 45, totalCost: 479, costPerPerson: 96 },
      flightRoundTripPerPerson: "$280 - $550 (economy MKE-MHT, likely 1 stop; est.)",
      flightTimeHours: 3.3, recommendedMode: "fly",
      notes: "Direct MKE-MHT is limited/seasonal, so expect a connection; a 17+ hr drive isn't realistic for a weekend."
    },
    seasonDates: { typicalOpening: "Mid-November", typicalClosing: "Mid-April", note: "Dates shift with natural snowfall and snowmaking temps; holiday and April closing can vary by 1-2 weeks." },
    pistes: {
      baseElevationFt: 1233, summitElevationFt: 2743, verticalDropFt: 1510, totalTrails: 67, skiableAcres: 232,
      runsByDifficulty: { green: { count: 19, totalLengthMiles: 6.5 }, blue: { count: 32, totalLengthMiles: 10.5 }, black: { count: 14, totalLengthMiles: 4.0 }, doubleBlack: { count: 2, totalLengthMiles: 0.5 } },
      qualityNotes: "97% snowmaking keeps conditions reliable and well-groomed; friendly for beginners/intermediates with southern NH's highest vertical, though small for advanced skiers (est. trail-length breakdown)."
    },
    reviews: { googleRating: 4.3, numRatings: 2200, recentReviewHighlights: "Reviews praise the easy day-trip access from Boston, family programs, and base parking, but flag long lift lines on weekends/holidays (30+ min) at the two main quads. Weekdays are far quieter." },
    lodging: { nearestTown: "Newbury / Sunapee, NH", hotelAvgPerNight: "$140 - $260 (mid-range hotel/inn, in-season)", airbnbAvgPerNight: "$220 - $400 (2-3BR cabin/house, in-season)", comparisonNote: "For 5, a shared 2-3BR Airbnb near Lake Sunapee beats two hotel rooms per person and adds a kitchen." }
  },
  {
    id: "attitash-mountain-resort", name: "Attitash Mountain Resort", location: "New Hampshire, USA", region: "Northeast", country: "USA",
    lat: 44.0833228, lng: -71.2312831, passTier: "Unlimited Access, Every Day",
    nearestAirport: { code: "PWM", name: "Portland International Jetport", driveTimeFromAirport: "1 hr 30 min" },
    travelFromChicago: {
      driveMiles: 1085, driveTimeHours: 17.2,
      suvRoundTrip5pax: { fuelCost: 434, tollsCost: 40, totalCost: 474, costPerPerson: 95 },
      flightRoundTripPerPerson: "$300 - $600 (economy ORD-PWM, often 1 stop; est.)",
      flightTimeHours: 2.7, recommendedMode: "fly",
      notes: "No reliable direct ORD-PWM in winter (expect a connection), but the ~17 hr drive makes flying to Portland + a 1.5 hr drive far more practical."
    },
    travelFromMilwaukee: {
      driveMiles: 1155, driveTimeHours: 18.5,
      suvRoundTrip5pax: { fuelCost: 462, tollsCost: 40, totalCost: 502, costPerPerson: 100 },
      flightRoundTripPerPerson: "$350 - $650 (economy MKE-PWM, 1 stop; est.)",
      flightTimeHours: 3.7, recommendedMode: "fly",
      notes: "Milwaukee has no direct Portland service; a connection is required, and the drive is over 18 hours."
    },
    seasonDates: { typicalOpening: "Mid-November", typicalClosing: "Mid-April", note: "Higher White Mountains elevation supports a slightly longer season than southern NH; dates vary with snowfall." },
    pistes: {
      baseElevationFt: 600, summitElevationFt: 2350, verticalDropFt: 1750, totalTrails: 68, skiableAcres: 311,
      runsByDifficulty: { green: { count: 20, totalLengthMiles: 7.0 }, blue: { count: 30, totalLengthMiles: 10.0 }, black: { count: 15, totalLengthMiles: 4.5 }, doubleBlack: { count: 3, totalLengthMiles: 0.8 } },
      qualityNotes: "Two-peak layout (Attitash + Bear Peak) with 60+ acres of glades; the Mountaineer high-speed quad (2023-24) spreads crowds, though it can turn icy in cold snaps despite strong snowmaking (est. trail-length breakdown)."
    },
    reviews: { googleRating: 4.1, numRatings: 1900, recentReviewHighlights: "The new high-speed quad has cut lift lines meaningfully; some report no waits even on holiday weekends. Complaints center on high food/lodge prices and Saturday crowds given the Boston proximity and on-site lodging." },
    lodging: { nearestTown: "Bartlett, NH", hotelAvgPerNight: "$165 - $300 (mid-range hotel/inn, in-season)", airbnbAvgPerNight: "$200 - $380 (2-3BR condo/cabin, in-season)", comparisonNote: "For 5, a shared Airbnb condo in Bartlett beats two hotel rooms, since hotel rooms rarely sleep 5 and rentals add kitchens." }
  },
  {
    id: "wildcat-mountain", name: "Wildcat Mountain", location: "New Hampshire, USA", region: "Northeast", country: "USA",
    lat: 44.2589548, lng: -71.2014625, passTier: "Unlimited Access, Every Day",
    nearestAirport: { code: "PWM", name: "Portland International Jetport", driveTimeFromAirport: "1 hr 45 min" },
    travelFromChicago: {
      driveMiles: 1095, driveTimeHours: 17.4,
      suvRoundTrip5pax: { fuelCost: 438, tollsCost: 40, totalCost: 478, costPerPerson: 96 },
      flightRoundTripPerPerson: "$300 - $600 (economy ORD-PWM, often 1 stop; est.)",
      flightTimeHours: 2.7, recommendedMode: "fly",
      notes: "No reliable direct ORD-PWM in winter; the ~17.5 hr drive strongly favors flying into Portland."
    },
    travelFromMilwaukee: {
      driveMiles: 1165, driveTimeHours: 18.7,
      suvRoundTrip5pax: { fuelCost: 466, tollsCost: 40, totalCost: 506, costPerPerson: 101 },
      flightRoundTripPerPerson: "$350 - $650 (economy MKE-PWM, 1 stop; est.)",
      flightTimeHours: 3.7, recommendedMode: "fly",
      notes: "No direct Milwaukee-Portland flights; connect, since the drive is nearly 19 hours."
    },
    seasonDates: { typicalOpening: "Mid-November", typicalClosing: "Late April", note: "High summit and northerly Pinkham Notch location give it one of NH's longer seasons; varies with snowfall." },
    pistes: {
      baseElevationFt: 1950, summitElevationFt: 4062, verticalDropFt: 2112, totalTrails: 49, skiableAcres: 225,
      runsByDifficulty: { green: { count: 9, totalLengthMiles: 3.0 }, blue: { count: 20, totalLengthMiles: 7.5 }, black: { count: 16, totalLengthMiles: 5.5 }, doubleBlack: { count: 4, totalLengthMiles: 1.0 } },
      qualityNotes: "Second-largest vertical in NH with sustained, steep, expert-friendly terrain and Mount Washington views; cold and windy up top, with some black terrain left ungroomed (est. trail-length breakdown)."
    },
    reviews: { googleRating: 4.4, numRatings: 1300, recentReviewHighlights: "Praised for dramatic scenery and light crowds thanks to the remote location — the Express Quad line is typically 10-15 min even on busy days. Complaints: limited on-mountain dining/lodging and cold, windy exposed upper trails." },
    lodging: { nearestTown: "Jackson, NH", hotelAvgPerNight: "$160 - $310 (mid-range inn/hotel, in-season)", airbnbAvgPerNight: "$220 - $400 (2-3BR cabin, in-season)", comparisonNote: "For 5, a shared cabin in Jackson village fits the rustic character and beats splitting across small B&B-style hotel rooms." }
  },
  {
    id: "crotched-mountain", name: "Crotched Mountain", location: "New Hampshire, USA", region: "Northeast", country: "USA",
    lat: 42.9984151, lng: -71.8736895, passTier: "Unlimited Access, Every Day",
    nearestAirport: { code: "MHT", name: "Manchester-Boston Regional", driveTimeFromAirport: "40 min" },
    travelFromChicago: {
      driveMiles: 985, driveTimeHours: 15.5,
      suvRoundTrip5pax: { fuelCost: 394, tollsCost: 40, totalCost: 434, costPerPerson: 87 },
      flightRoundTripPerPerson: "$220 - $500 (economy, ORD-MHT direct)",
      flightTimeHours: 2.3, recommendedMode: "fly",
      notes: "Frequent direct ORD-MHT flights make flying clearly preferable to a ~15.5 hr drive for a weekend."
    },
    travelFromMilwaukee: {
      driveMiles: 1060, driveTimeHours: 16.9,
      suvRoundTrip5pax: { fuelCost: 424, tollsCost: 40, totalCost: 464, costPerPerson: 93 },
      flightRoundTripPerPerson: "$280 - $550 (economy MKE-MHT, may connect; est.)",
      flightTimeHours: 3.3, recommendedMode: "fly",
      notes: "Direct MKE-MHT is limited, so a connection is likely, but it still beats a ~17 hr drive."
    },
    seasonDates: { typicalOpening: "Late November", typicalClosing: "Late March", note: "Lower elevation and southern NH give it a shorter season; heavy reliance on snowmaking." },
    pistes: {
      baseElevationFt: 1050, summitElevationFt: 2066, verticalDropFt: 1016, totalTrails: 24, skiableAcres: 100,
      runsByDifficulty: { green: { count: 7, totalLengthMiles: 2.5 }, blue: { count: 8, totalLengthMiles: 3.0 }, black: { count: 8, totalLengthMiles: 2.5 }, doubleBlack: { count: 1, totalLengthMiles: 0.3 } },
      qualityNotes: "Smaller, family-oriented mountain with wide, well-groomed trails and strong snowmaking; great for beginners/intermediates and less crowded, but lacks the scale of the White Mountains resorts (est. trail-length breakdown)."
    },
    reviews: { googleRating: 4.3, numRatings: 900, recentReviewHighlights: "Reviews highlight excellent grooming, wide open trails, and a crowd-free feel even on many weekends. A few mention the small lodge feeling cramped at peak and parking filling on the busiest days." },
    lodging: { nearestTown: "Francestown / Bennington, NH", hotelAvgPerNight: "$110 - $220 (mid-range hotel, in-season)", airbnbAvgPerNight: "$180 - $340 (2-3BR house, in-season)", comparisonNote: "For 5, a shared Airbnb in the Francestown/New Boston area offers better value and space than the limited local hotels." }
  },
  {
    id: "hunter-mountain", name: "Hunter Mountain", location: "New York, USA", region: "Northeast", country: "USA",
    lat: 42.2028872, lng: -74.2246369, passTier: "Unlimited Access, Every Day",
    nearestAirport: { code: "ALB", name: "Albany International", driveTimeFromAirport: "1 hr 20 min" },
    travelFromChicago: {
      driveMiles: 800, driveTimeHours: 12.9,
      suvRoundTrip5pax: { fuelCost: 320, tollsCost: 40, totalCost: 360, costPerPerson: 72 },
      flightRoundTripPerPerson: "$180 - $400 (economy ORD-ALB, often 1 stop)",
      flightTimeHours: 2.2, recommendedMode: "drive",
      notes: "At under 13 hours this is the most drivable resort here for an overnight trip; ORD-ALB usually connects, narrowing flying's time advantage."
    },
    travelFromMilwaukee: {
      driveMiles: 875, driveTimeHours: 14.2,
      suvRoundTrip5pax: { fuelCost: 350, tollsCost: 40, totalCost: 390, costPerPerson: 78 },
      flightRoundTripPerPerson: "$280 - $500 (economy MKE-ALB, 1 stop; est.)",
      flightTimeHours: 3.2, recommendedMode: "drive",
      notes: "No direct MKE-ALB flights, so driving (~14 hr) is competitive once connections and transfers are counted."
    },
    seasonDates: { typicalOpening: "Mid-November", typicalClosing: "Early April", note: "100% snowmaking lets Hunter open early and close reliably regardless of natural snow; exact dates shift with weather." },
    pistes: {
      baseElevationFt: 1600, summitElevationFt: 3200, verticalDropFt: 1600, totalTrails: 67, skiableAcres: 320,
      runsByDifficulty: { green: { count: 17, totalLengthMiles: 6.0 }, blue: { count: 20, totalLengthMiles: 7.5 }, black: { count: 25, totalLengthMiles: 8.0 }, doubleBlack: { count: 5, totalLengthMiles: 1.2 } },
      qualityNotes: "Full snowmaking makes conditions reliable but often firm/hardpack; skews advanced (45%) with a 2-mile longest run, and can feel congested as the closest major resort to NYC (est. trail-length breakdown)."
    },
    reviews: { googleRating: 4.0, numRatings: 3500, recentReviewHighlights: "Frequent complaints about long lift lines (45-60 min at the Kaatskill Flyer) on weekends/holidays, and lifts kept closed on busy days. Positives: reliable snowmaking, varied advanced terrain, and near-empty midweek; new lifts should ease congestion." },
    lodging: { nearestTown: "Hunter / Tannersville, NY", hotelAvgPerNight: "$150 - $280 (mid-range hotel/motel, in-season)", airbnbAvgPerNight: "$220 - $400 (2-3BR house or ski-in condo, in-season)", comparisonNote: "For 5, a shared Airbnb condo near the base beats two hotel rooms — many are ski-in/ski-out with kitchens to cut dining costs." }
  },

  /* ============================ MID-ATLANTIC (PA) ============================ */
  {
    id: "liberty-mountain", name: "Liberty Mountain Resort", location: "Pennsylvania, USA", region: "Mid-Atlantic", country: "USA",
    lat: 39.7636600, lng: -77.3754590, passTier: "Unlimited Access, Every Day",
    nearestAirport: { code: "BWI", name: "Baltimore/Washington (or IAD)", driveTimeFromAirport: "1 hr 15 min" },
    travelFromChicago: {
      driveMiles: 680, driveTimeHours: 11,
      suvRoundTrip5pax: { fuelCost: 272, tollsCost: 60, totalCost: 332, costPerPerson: 66 },
      flightRoundTripPerPerson: "N/A - long weekend drive trip",
      flightTimeHours: null, recommendedMode: "drive",
      notes: "An 11 hr drive — an overnight or long-weekend trip from Chicago, not a day trip. A small hill best paired with a DC/Gettysburg visit."
    },
    travelFromMilwaukee: {
      driveMiles: 750, driveTimeHours: 12,
      suvRoundTrip5pax: { fuelCost: 300, tollsCost: 60, totalCost: 360, costPerPerson: 72 },
      flightRoundTripPerPerson: "N/A - long weekend drive trip",
      flightTimeHours: null, recommendedMode: "drive",
      notes: "Similar 12 hr drive from Milwaukee; only worth it as part of a longer East Coast trip."
    },
    seasonDates: { typicalOpening: "Early-to-mid December", typicalClosing: "Mid-March", note: "Relies heavily on snowmaking given the mild southern-PA climate; night skiing available." },
    pistes: {
      baseElevationFt: 700, summitElevationFt: 1190, verticalDropFt: 620, totalTrails: 16, skiableAcres: 100,
      runsByDifficulty: { green: { count: 4, totalLengthMiles: 2.0 }, blue: { count: 7, totalLengthMiles: 3.0 }, black: { count: 4, totalLengthMiles: 1.5 }, doubleBlack: { count: 1, totalLengthMiles: 0.3 } },
      qualityNotes: "A small snowmaking-dependent hill serving the DC/Baltimore metro; good for beginners, lessons, night skiing and terrain-park laps (est. trail-length breakdown)."
    },
    reviews: { googleRating: 4.2, numRatings: 2500, recentReviewHighlights: "Popular with DC-area families and first-timers for its convenient location, lessons, and night skiing. Complaints: crowded on weekends, icy/slushy conditions in warm spells, and long rental/lift lines at peak times." },
    lodging: { nearestTown: "Fairfield / Gettysburg, PA", hotelAvgPerNight: "$120 - $220 (Liberty base hotel or Gettysburg, in-season)", airbnbAvgPerNight: "$180 - $320 (2-3BR house, in-season)", comparisonNote: "Mostly a day trip for locals; if overnighting, the on-site Liberty hotel or a Gettysburg Airbnb works. For 5, a shared house is cheaper than multiple rooms." }
  },
  {
    id: "roundtop-mountain", name: "Roundtop Mountain Resort", location: "Pennsylvania, USA", region: "Mid-Atlantic", country: "USA",
    lat: 40.1094506, lng: -76.9275492, passTier: "Unlimited Access, Every Day",
    nearestAirport: { code: "MDT", name: "Harrisburg International", driveTimeFromAirport: "35 min" },
    travelFromChicago: {
      driveMiles: 660, driveTimeHours: 10.5,
      suvRoundTrip5pax: { fuelCost: 264, tollsCost: 60, totalCost: 324, costPerPerson: 65 },
      flightRoundTripPerPerson: "N/A - long weekend drive trip",
      flightTimeHours: null, recommendedMode: "drive",
      notes: "A ~10.5 hr drive from Chicago — an overnight trip, not a day trip. Small central-PA hill near Harrisburg."
    },
    travelFromMilwaukee: {
      driveMiles: 730, driveTimeHours: 11.5,
      suvRoundTrip5pax: { fuelCost: 292, tollsCost: 60, totalCost: 352, costPerPerson: 70 },
      flightRoundTripPerPerson: "N/A - long weekend drive trip",
      flightTimeHours: null, recommendedMode: "drive",
      notes: "Similar drive from Milwaukee; only worth it within a longer East Coast trip."
    },
    seasonDates: { typicalOpening: "Mid-December", typicalClosing: "Mid-March", note: "Snowmaking-dependent central-PA hill; night skiing and a big snow-tubing operation." },
    pistes: {
      baseElevationFt: 700, summitElevationFt: 1355, verticalDropFt: 600, totalTrails: 16, skiableAcres: 90,
      runsByDifficulty: { green: { count: 4, totalLengthMiles: 1.8 }, blue: { count: 7, totalLengthMiles: 2.8 }, black: { count: 4, totalLengthMiles: 1.3 }, doubleBlack: { count: 1, totalLengthMiles: 0.3 } },
      qualityNotes: "Small family/learner hill near Harrisburg with reliable snowmaking, night skiing and a popular tubing park; limited advanced terrain (est. trail-length breakdown)."
    },
    reviews: { googleRating: 4.1, numRatings: 2000, recentReviewHighlights: "Local families praise the friendly vibe, lessons and tubing. Complaints: weekend crowds, icy conditions late season, and lift/rental waits at peak times." },
    lodging: { nearestTown: "Lewisberry / Harrisburg, PA", hotelAvgPerNight: "$110 - $200 (Harrisburg-area hotels, in-season)", airbnbAvgPerNight: "$160 - $300 (2-3BR house, in-season)", comparisonNote: "A day trip for locals; overnight visitors usually stay in Harrisburg. For 5, a shared house or a couple of budget hotel rooms are both cheap here." }
  },
  {
    id: "whitetail-resort", name: "Whitetail Resort", location: "Pennsylvania, USA", region: "Mid-Atlantic", country: "USA",
    lat: 39.7417652, lng: -77.9333126, passTier: "Unlimited Access, Every Day",
    nearestAirport: { code: "BWI", name: "Baltimore/Washington (or IAD/HGR)", driveTimeFromAirport: "1 hr 30 min" },
    travelFromChicago: {
      driveMiles: 660, driveTimeHours: 10.5,
      suvRoundTrip5pax: { fuelCost: 264, tollsCost: 55, totalCost: 319, costPerPerson: 64 },
      flightRoundTripPerPerson: "N/A - long weekend drive trip",
      flightTimeHours: null, recommendedMode: "drive",
      notes: "A ~10.5 hr drive from Chicago; an overnight or long-weekend outing. Best of the southern-PA hills for terrain quality."
    },
    travelFromMilwaukee: {
      driveMiles: 730, driveTimeHours: 11.5,
      suvRoundTrip5pax: { fuelCost: 292, tollsCost: 55, totalCost: 347, costPerPerson: 69 },
      flightRoundTripPerPerson: "N/A - long weekend drive trip",
      flightTimeHours: null, recommendedMode: "drive",
      notes: "Similar drive from Milwaukee; a stop within a longer East Coast trip."
    },
    seasonDates: { typicalOpening: "Early-to-mid December", typicalClosing: "Mid-March", note: "Modern snowmaking; considered one of the better-run day resorts near DC/Baltimore." },
    pistes: {
      baseElevationFt: 810, summitElevationFt: 1745, verticalDropFt: 935, totalTrails: 23, skiableAcres: 120,
      runsByDifficulty: { green: { count: 6, totalLengthMiles: 2.5 }, blue: { count: 10, totalLengthMiles: 4.0 }, black: { count: 6, totalLengthMiles: 2.5 }, doubleBlack: { count: 1, totalLengthMiles: 0.4 } },
      qualityNotes: "The most well-rounded of the southern-PA hills — good grooming, a solid learning area, and enough pitch to keep intermediates happy; snowmaking-reliant (est. trail-length breakdown)."
    },
    reviews: { googleRating: 4.3, numRatings: 2800, recentReviewHighlights: "Praised for grooming, a strong ski school, and better terrain than nearby hills. Complaints: crowded weekends, long peak-time lift lines, and warm-spell conditions. A reliable DC/Baltimore day resort." },
    lodging: { nearestTown: "Mercersburg, PA", hotelAvgPerNight: "$110 - $210 (nearby hotels, in-season)", airbnbAvgPerNight: "$170 - $320 (2-3BR house, in-season)", comparisonNote: "Mostly a day trip; overnight groups of 5 do best in a shared Mercersburg/Chambersburg-area rental rather than several hotel rooms." }
  },
  {
    id: "jack-frost", name: "Jack Frost", location: "Pennsylvania, USA", region: "Mid-Atlantic", country: "USA",
    lat: 41.1100060, lng: -75.6512300, passTier: "Unlimited Access, Every Day",
    nearestAirport: { code: "ABE", name: "Lehigh Valley (or AVP)", driveTimeFromAirport: "45 min" },
    travelFromChicago: {
      driveMiles: 750, driveTimeHours: 12,
      suvRoundTrip5pax: { fuelCost: 300, tollsCost: 70, totalCost: 370, costPerPerson: 74 },
      flightRoundTripPerPerson: "N/A - long weekend drive trip",
      flightTimeHours: null, recommendedMode: "drive",
      notes: "A 12 hr drive from Chicago — overnight trip only. Poconos hill; sister resort to Big Boulder (day skiing at Jack Frost, night skiing/parks at Big Boulder)."
    },
    travelFromMilwaukee: {
      driveMiles: 820, driveTimeHours: 13,
      suvRoundTrip5pax: { fuelCost: 328, tollsCost: 70, totalCost: 398, costPerPerson: 80 },
      flightRoundTripPerPerson: "N/A - long weekend drive trip",
      flightTimeHours: null, recommendedMode: "drive",
      notes: "Similar drive from Milwaukee; worth it only within a longer East Coast trip."
    },
    seasonDates: { typicalOpening: "Mid-December", typicalClosing: "Mid-March", note: "Poconos snowmaking hill; typically day-skiing operations (Big Boulder handles nights/parks)." },
    pistes: {
      baseElevationFt: 1480, summitElevationFt: 2000, verticalDropFt: 600, totalTrails: 21, skiableAcres: 100,
      runsByDifficulty: { green: { count: 5, totalLengthMiles: 2.0 }, blue: { count: 10, totalLengthMiles: 3.5 }, black: { count: 5, totalLengthMiles: 1.8 }, doubleBlack: { count: 1, totalLengthMiles: 0.3 } },
      qualityNotes: "Family-oriented Poconos hill with top-loading trails and reliable snowmaking; paired with Big Boulder a few miles away for a combined ticket (est. trail-length breakdown)."
    },
    reviews: { googleRating: 4.0, numRatings: 1800, recentReviewHighlights: "Families like the mellow, uncrowded feel versus busier Poconos resorts. Complaints: limited terrain, icy conditions, and dated facilities. Good for beginners and a relaxed day." },
    lodging: { nearestTown: "White Haven / Lake Harmony, PA", hotelAvgPerNight: "$120 - $230 (Poconos hotels, in-season)", airbnbAvgPerNight: "$180 - $350 (2-3BR cabin, in-season)", comparisonNote: "The Poconos are full of cabins; for 5, a shared lakeside cabin near Lake Harmony is great value and central to both Jack Frost and Big Boulder." }
  },
  {
    id: "big-boulder", name: "Big Boulder", location: "Pennsylvania, USA", region: "Mid-Atlantic", country: "USA",
    lat: 41.0501890, lng: -75.6012820, passTier: "Unlimited Access, Every Day",
    nearestAirport: { code: "ABE", name: "Lehigh Valley (or AVP)", driveTimeFromAirport: "45 min" },
    travelFromChicago: {
      driveMiles: 755, driveTimeHours: 12,
      suvRoundTrip5pax: { fuelCost: 302, tollsCost: 70, totalCost: 372, costPerPerson: 74 },
      flightRoundTripPerPerson: "N/A - long weekend drive trip",
      flightTimeHours: null, recommendedMode: "drive",
      notes: "A 12 hr drive from Chicago — overnight only. The night-skiing and terrain-park half of the Jack Frost / Big Boulder pair."
    },
    travelFromMilwaukee: {
      driveMiles: 825, driveTimeHours: 13,
      suvRoundTrip5pax: { fuelCost: 330, tollsCost: 70, totalCost: 400, costPerPerson: 80 },
      flightRoundTripPerPerson: "N/A - long weekend drive trip",
      flightTimeHours: null, recommendedMode: "drive",
      notes: "Similar drive from Milwaukee; part of a longer trip only."
    },
    seasonDates: { typicalOpening: "Mid-December", typicalClosing: "Mid-March", note: "Poconos hill focused on night skiing and terrain parks; snowmaking-dependent." },
    pistes: {
      baseElevationFt: 1580, summitElevationFt: 2175, verticalDropFt: 475, totalTrails: 14, skiableAcres: 70,
      runsByDifficulty: { green: { count: 4, totalLengthMiles: 1.2 }, blue: { count: 6, totalLengthMiles: 2.0 }, black: { count: 3, totalLengthMiles: 1.0 }, doubleBlack: { count: 1, totalLengthMiles: 0.2 } },
      qualityNotes: "Small hill with one of the region's best terrain-park and night-skiing scenes; short runs but a fun, energetic vibe (est. trail-length breakdown)."
    },
    reviews: { googleRating: 4.0, numRatings: 1600, recentReviewHighlights: "Park riders and night skiers like the rail features and lit trails. Complaints: very short runs, crowded lifts on weekend nights, and icy conditions. Best for park laps rather than all-day skiing." },
    lodging: { nearestTown: "Lake Harmony / White Haven, PA", hotelAvgPerNight: "$120 - $230 (Poconos hotels, in-season)", airbnbAvgPerNight: "$180 - $350 (2-3BR cabin, in-season)", comparisonNote: "Same Lake Harmony cabin scene as Jack Frost; a shared cabin for 5 covers both resorts on one trip." }
  },
  {
    id: "seven-springs", name: "Seven Springs Mountain Resort", location: "Pennsylvania, USA", region: "Mid-Atlantic", country: "USA",
    lat: 40.0229768, lng: -79.2977032, passTier: "Unlimited Access, Every Day",
    nearestAirport: { code: "PIT", name: "Pittsburgh International", driveTimeFromAirport: "1 hr 15 min" },
    travelFromChicago: {
      driveMiles: 540, driveTimeHours: 8.5,
      suvRoundTrip5pax: { fuelCost: 216, tollsCost: 50, totalCost: 266, costPerPerson: 53 },
      flightRoundTripPerPerson: "N/A - weekend drive trip",
      flightTimeHours: null, recommendedMode: "drive",
      notes: "An 8.5 hr drive — the most doable PA resort for a Chicago weekend. The largest ski resort in Pennsylvania, with a full base village."
    },
    travelFromMilwaukee: {
      driveMiles: 610, driveTimeHours: 9.5,
      suvRoundTrip5pax: { fuelCost: 244, tollsCost: 50, totalCost: 294, costPerPerson: 59 },
      flightRoundTripPerPerson: "N/A - weekend drive trip",
      flightTimeHours: null, recommendedMode: "drive",
      notes: "A 9.5 hr drive from Milwaukee; feasible as a weekend with an overnight."
    },
    seasonDates: { typicalOpening: "Early December", typicalClosing: "Mid-to-late March", note: "Largest resort in PA with a big snowmaking system and a full slopeside hotel; best-rounded of the PA options." },
    pistes: {
      baseElevationFt: 2240, summitElevationFt: 2994, verticalDropFt: 750, totalTrails: 33, skiableAcres: 285,
      runsByDifficulty: { green: { count: 8, totalLengthMiles: 4.0 }, blue: { count: 15, totalLengthMiles: 6.0 }, black: { count: 8, totalLengthMiles: 3.0 }, doubleBlack: { count: 2, totalLengthMiles: 0.6 } },
      qualityNotes: "Pennsylvania's largest ski area — the widest trail variety in the state, big terrain parks, night skiing, and a full-service base resort (hotel, tubing, dining). Snowmaking-reliant (est. trail-length breakdown)."
    },
    reviews: { googleRating: 4.2, numRatings: 6500, recentReviewHighlights: "Praised as the biggest, most complete PA resort with lodging, tubing, and lots of terrain. Complaints: heavy weekend crowds and lift lines, icy conditions, and higher prices since the Vail acquisition. Great for a group with mixed abilities." },
    lodging: { nearestTown: "Seven Springs / Champion, PA", hotelAvgPerNight: "$150 - $300 (slopeside hotel/condos, in-season)", airbnbAvgPerNight: "$200 - $400 (2-3BR chalet, in-season)", comparisonNote: "The on-site hotel and condos make a car-free weekend easy; for 5, a shared slopeside chalet or condo beats multiple hotel rooms and keeps everyone together." }
  },
  {
    id: "laurel-mountain", name: "Laurel Mountain", location: "Pennsylvania, USA", region: "Mid-Atlantic", country: "USA",
    lat: 40.1638863, lng: -79.1653833, passTier: "Unlimited Access, Every Day",
    nearestAirport: { code: "PIT", name: "Pittsburgh International", driveTimeFromAirport: "1 hr 20 min" },
    travelFromChicago: {
      driveMiles: 550, driveTimeHours: 8.7,
      suvRoundTrip5pax: { fuelCost: 220, tollsCost: 50, totalCost: 270, costPerPerson: 54 },
      flightRoundTripPerPerson: "N/A - weekend drive trip",
      flightTimeHours: null, recommendedMode: "drive",
      notes: "A ~8.7 hr drive; a small, historic, no-frills mountain near Seven Springs (same ownership) — often paired on one trip."
    },
    travelFromMilwaukee: {
      driveMiles: 620, driveTimeHours: 9.7,
      suvRoundTrip5pax: { fuelCost: 248, tollsCost: 50, totalCost: 298, costPerPerson: 60 },
      flightRoundTripPerPerson: "N/A - weekend drive trip",
      flightTimeHours: null, recommendedMode: "drive",
      notes: "A ~9.7 hr drive from Milwaukee; combine with nearby Seven Springs / Hidden Valley."
    },
    seasonDates: { typicalOpening: "Mid-December", typicalClosing: "Mid-March", note: "Small historic hill with the steepest run in PA (Lower Wildcat); snowmaking-dependent and sometimes weather-limited hours." },
    pistes: {
      baseElevationFt: 2040, summitElevationFt: 2800, verticalDropFt: 761, totalTrails: 20, skiableAcres: 70,
      runsByDifficulty: { green: { count: 6, totalLengthMiles: 2.5 }, blue: { count: 8, totalLengthMiles: 3.0 }, black: { count: 5, totalLengthMiles: 1.8 }, doubleBlack: { count: 1, totalLengthMiles: 0.3 } },
      qualityNotes: "Low-key, uncrowded historic mountain with a genuinely steep signature run and a relaxed vibe; limited amenities (est. trail-length breakdown)."
    },
    reviews: { googleRating: 4.4, numRatings: 900, recentReviewHighlights: "Locals love the quiet, uncrowded slopes and old-school charm versus busy Seven Springs. Complaints: limited terrain/amenities and reduced hours in poor weather. A hidden-gem day trip." },
    lodging: { nearestTown: "Ligonier, PA", hotelAvgPerNight: "$120 - $230 (Ligonier-area, in-season)", airbnbAvgPerNight: "$170 - $320 (2-3BR house, in-season)", comparisonNote: "Base near Seven Springs or in charming Ligonier; a shared rental for 5 lets you hit Laurel, Seven Springs and Hidden Valley on one Epic weekend." }
  },
  {
    id: "hidden-valley-pa", name: "Hidden Valley (PA)", location: "Pennsylvania, USA", region: "Mid-Atlantic", country: "USA",
    lat: 40.0578958, lng: -79.2582388, passTier: "Unlimited Access, Every Day",
    nearestAirport: { code: "PIT", name: "Pittsburgh International", driveTimeFromAirport: "1 hr 15 min" },
    travelFromChicago: {
      driveMiles: 545, driveTimeHours: 8.6,
      suvRoundTrip5pax: { fuelCost: 218, tollsCost: 50, totalCost: 268, costPerPerson: 54 },
      flightRoundTripPerPerson: "N/A - weekend drive trip",
      flightTimeHours: null, recommendedMode: "drive",
      notes: "A ~8.6 hr drive; a family-focused hill in the Laurel Highlands cluster with Seven Springs and Laurel Mountain."
    },
    travelFromMilwaukee: {
      driveMiles: 615, driveTimeHours: 9.6,
      suvRoundTrip5pax: { fuelCost: 246, tollsCost: 50, totalCost: 296, costPerPerson: 59 },
      flightRoundTripPerPerson: "N/A - weekend drive trip",
      flightTimeHours: null, recommendedMode: "drive",
      notes: "A ~9.6 hr drive from Milwaukee; combine with the other two Laurel Highlands resorts."
    },
    seasonDates: { typicalOpening: "Mid-December", typicalClosing: "Mid-March", note: "Small family/beginner hill; snowmaking-dependent with night skiing." },
    pistes: {
      baseElevationFt: 2405, summitElevationFt: 2905, verticalDropFt: 500, totalTrails: 26, skiableAcres: 110,
      runsByDifficulty: { green: { count: 8, totalLengthMiles: 3.0 }, blue: { count: 12, totalLengthMiles: 4.0 }, black: { count: 5, totalLengthMiles: 1.5 }, doubleBlack: { count: 1, totalLengthMiles: 0.3 } },
      qualityNotes: "Gentle, family-oriented terrain with lots of green/blue runs, night skiing and terrain parks; ideal for beginners and kids (est. trail-length breakdown)."
    },
    reviews: { googleRating: 4.1, numRatings: 1200, recentReviewHighlights: "Families praise the mellow slopes, lessons and friendly staff. Complaints: limited advanced terrain and icy late-season conditions. A good learner hill in the Laurel Highlands." },
    lodging: { nearestTown: "Hidden Valley / Somerset, PA", hotelAvgPerNight: "$120 - $240 (area hotels/condos, in-season)", airbnbAvgPerNight: "$170 - $330 (2-3BR house, in-season)", comparisonNote: "The Laurel Highlands has many rentals; for 5, one shared house covers Hidden Valley, Seven Springs and Laurel Mountain in a single Epic trip." }
  },

  /* ============================ MIDWEST (day trips from Chicago/Milwaukee) ============================ */
  {
    id: "afton-alps", name: "Afton Alps", location: "Minnesota, USA", region: "Midwest", country: "USA",
    lat: 44.8576608, lng: -92.7878062, passTier: "Unlimited Access, Every Day",
    nearestAirport: { code: "MSP", name: "Minneapolis-St. Paul Intl", driveTimeFromAirport: "40 min" },
    travelFromChicago: {
      driveMiles: 430, driveTimeHours: 6.5,
      suvRoundTrip5pax: { fuelCost: 172, tollsCost: 20, totalCost: 192, costPerPerson: 38 },
      flightRoundTripPerPerson: "N/A - drive trip (or fly ORD-MSP if preferred)",
      flightTimeHours: null, recommendedMode: "drive",
      notes: "A 6.5 hr drive from Chicago — an overnight or long-day trip. Largest ski area near the Twin Cities."
    },
    travelFromMilwaukee: {
      driveMiles: 335, driveTimeHours: 5,
      suvRoundTrip5pax: { fuelCost: 134, tollsCost: 15, totalCost: 149, costPerPerson: 30 },
      flightRoundTripPerPerson: "N/A - drive trip",
      flightTimeHours: null, recommendedMode: "drive",
      notes: "A 5 hr drive from Milwaukee — doable as a long day trip or easy overnight."
    },
    seasonDates: { typicalOpening: "Late November / early December", typicalClosing: "Mid-March", note: "Big snowmaking operation on Mississippi River bluffs; extensive night skiing." },
    pistes: {
      baseElevationFt: 690, summitElevationFt: 1040, verticalDropFt: 350, totalTrails: 48, skiableAcres: 300,
      runsByDifficulty: { green: { count: 12, totalLengthMiles: 5.0 }, blue: { count: 22, totalLengthMiles: 8.0 }, black: { count: 12, totalLengthMiles: 4.0 }, doubleBlack: { count: 2, totalLengthMiles: 0.5 } },
      qualityNotes: "Sprawling for a Midwest hill — 48 runs across four chutes/bluffs, tons of night skiing, good for families and progression; short vertical but lots of variety (est. trail-length breakdown)."
    },
    reviews: { googleRating: 4.3, numRatings: 3500, recentReviewHighlights: "Twin Cities locals value the size, night skiing, and lesson programs. Complaints: crowded weekends, icy man-made snow, and lift lines at peak. Great value on the Epic pass for MSP-area skiers." },
    lodging: { nearestTown: "Hastings / Woodbury, MN", hotelAvgPerNight: "$100 - $180 (Twin Cities suburbs, in-season)", airbnbAvgPerNight: "$140 - $280 (2-3BR house, in-season)", comparisonNote: "Usually a day trip; if overnighting, Woodbury/Hastings hotels are cheap. For 5, a shared suburban Airbnb is fine but rarely needed." }
  },
  {
    id: "mt-brighton", name: "Mt Brighton", location: "Michigan, USA", region: "Midwest", country: "USA",
    lat: 42.5408300, lng: -83.8115217, passTier: "Unlimited Access, Every Day",
    nearestAirport: { code: "DTW", name: "Detroit Metro", driveTimeFromAirport: "45 min" },
    travelFromChicago: {
      driveMiles: 285, driveTimeHours: 4.5,
      suvRoundTrip5pax: { fuelCost: 114, tollsCost: 20, totalCost: 134, costPerPerson: 27 },
      flightRoundTripPerPerson: "N/A - drive trip",
      flightTimeHours: null, recommendedMode: "drive",
      notes: "A 4.5 hr drive from Chicago — a doable day trip. Small hill between Detroit and Lansing."
    },
    travelFromMilwaukee: {
      driveMiles: 375, driveTimeHours: 5.7,
      suvRoundTrip5pax: { fuelCost: 150, tollsCost: 20, totalCost: 170, costPerPerson: 34 },
      flightRoundTripPerPerson: "N/A - drive trip",
      flightTimeHours: null, recommendedMode: "drive",
      notes: "A 5.7 hr drive from Milwaukee (or via Chicago); a long day trip or overnight."
    },
    seasonDates: { typicalOpening: "Early December", typicalClosing: "Mid-March", note: "Fully snowmaking-dependent southeast-Michigan hill; lots of night skiing and terrain parks." },
    pistes: {
      baseElevationFt: 900, summitElevationFt: 1130, verticalDropFt: 230, totalTrails: 26, skiableAcres: 130,
      runsByDifficulty: { green: { count: 8, totalLengthMiles: 2.5 }, blue: { count: 12, totalLengthMiles: 3.5 }, black: { count: 5, totalLengthMiles: 1.5 }, doubleBlack: { count: 1, totalLengthMiles: 0.2 } },
      qualityNotes: "A learner and terrain-park hill for the Detroit metro with reliable snowmaking and night skiing; short runs, good for lessons and park laps (est. trail-length breakdown)."
    },
    reviews: { googleRating: 4.2, numRatings: 2200, recentReviewHighlights: "Detroit-area families like the convenience, lessons and park features. Complaints: very short runs, crowds on weekend nights, and icy conditions. Best for beginners and park riders." },
    lodging: { nearestTown: "Brighton / Ann Arbor, MI", hotelAvgPerNight: "$100 - $180 (area hotels, in-season)", airbnbAvgPerNight: "$140 - $260 (2-3BR house, in-season)", comparisonNote: "A day trip for most; if overnighting, Brighton/Ann Arbor hotels are inexpensive. Lodging rarely needed for a group of 5." }
  },
  {
    id: "wilmot-mountain", name: "Wilmot Mountain", location: "Wisconsin, USA", region: "Midwest", country: "USA",
    lat: 42.4989548, lng: -88.1876602, passTier: "Unlimited Access, Every Day",
    nearestAirport: { code: "ORD", name: "Chicago O'Hare / MKE", driveTimeFromAirport: "1 hr 15 min" },
    travelFromChicago: {
      driveMiles: 65, driveTimeHours: 1.2,
      suvRoundTrip5pax: { fuelCost: 26, tollsCost: 10, totalCost: 36, costPerPerson: 7 },
      flightRoundTripPerPerson: "N/A - easy day trip",
      flightTimeHours: null, recommendedMode: "drive",
      notes: "Just over the WI border — the closest Epic resort to Chicago at ~1 hr 15 min. The obvious after-work / night-ski option."
    },
    travelFromMilwaukee: {
      driveMiles: 40, driveTimeHours: 0.7,
      suvRoundTrip5pax: { fuelCost: 16, tollsCost: 5, totalCost: 21, costPerPerson: 4 },
      flightRoundTripPerPerson: "N/A - easy day trip",
      flightTimeHours: null, recommendedMode: "drive",
      notes: "Only ~40 min from Milwaukee — the easiest possible day/night trip on the whole pass."
    },
    seasonDates: { typicalOpening: "Early December", typicalClosing: "Mid-March", note: "Vail rebuilt Wilmot in 2016 with modern snowmaking and lifts; heavy night-skiing focus." },
    pistes: {
      baseElevationFt: 740, summitElevationFt: 970, verticalDropFt: 230, totalTrails: 23, skiableAcres: 135,
      runsByDifficulty: { green: { count: 6, totalLengthMiles: 2.0 }, blue: { count: 11, totalLengthMiles: 3.5 }, black: { count: 5, totalLengthMiles: 1.5 }, doubleBlack: { count: 1, totalLengthMiles: 0.2 } },
      qualityNotes: "Modernized after Vail's 2016 rebuild — reliable snowmaking, high-speed lifts, night skiing and a terrain park. Short runs, but the closest/quickest option for Chicago and Milwaukee (est. trail-length breakdown)."
    },
    reviews: { googleRating: 4.2, numRatings: 3000, recentReviewHighlights: "Chicago/Milwaukee locals love the proximity, night skiing and modern lifts. Complaints: gets very crowded on weekend nights, short runs, and icy man-made snow. Unbeatable convenience for a quick session." },
    lodging: { nearestTown: "Wilmot / Lake Geneva, WI", hotelAvgPerNight: "$110 - $220 (Lake Geneva-area, in-season)", airbnbAvgPerNight: "N/A - day trip, no overnight needed", comparisonNote: "No overnight needed from Chicago/Milwaukee. If you want a weekend of it, Lake Geneva (20 min) has resorts and rentals." }
  },
  {
    id: "alpine-valley-oh", name: "Alpine Valley", location: "Ohio, USA", region: "Midwest", country: "USA",
    lat: 41.5268700, lng: -81.2597450, passTier: "Unlimited Access, Every Day",
    nearestAirport: { code: "CLE", name: "Cleveland Hopkins Intl", driveTimeFromAirport: "45 min" },
    travelFromChicago: {
      driveMiles: 380, driveTimeHours: 6,
      suvRoundTrip5pax: { fuelCost: 152, tollsCost: 40, totalCost: 192, costPerPerson: 38 },
      flightRoundTripPerPerson: "N/A - drive trip",
      flightTimeHours: null, recommendedMode: "drive",
      notes: "A 6 hr drive from Chicago — an overnight trip. Small hill east of Cleveland (not to be confused with Alpine Valley, WI)."
    },
    travelFromMilwaukee: {
      driveMiles: 470, driveTimeHours: 7,
      suvRoundTrip5pax: { fuelCost: 188, tollsCost: 40, totalCost: 228, costPerPerson: 46 },
      flightRoundTripPerPerson: "N/A - drive trip",
      flightTimeHours: null, recommendedMode: "drive",
      notes: "A 7 hr drive from Milwaukee; only worth it as part of a Cleveland-area visit."
    },
    seasonDates: { typicalOpening: "Mid-December", typicalClosing: "Early March", note: "Snowmaking-dependent northeast-Ohio hill; night skiing." },
    pistes: {
      baseElevationFt: 1000, summitElevationFt: 1230, verticalDropFt: 230, totalTrails: 12, skiableAcres: 72,
      runsByDifficulty: { green: { count: 4, totalLengthMiles: 1.2 }, blue: { count: 5, totalLengthMiles: 1.8 }, black: { count: 3, totalLengthMiles: 1.0 }, doubleBlack: { count: 0, totalLengthMiles: 0 } },
      qualityNotes: "Small Cleveland-area learner hill with night skiing and lessons; very short runs, best for beginners (est. trail-length breakdown)."
    },
    reviews: { googleRating: 4.1, numRatings: 1400, recentReviewHighlights: "Cleveland-area families like the lessons and convenience. Complaints: tiny hill, crowded weekends, and icy conditions. A beginner/night-ski option only." },
    lodging: { nearestTown: "Chesterland / Cleveland, OH", hotelAvgPerNight: "$100 - $180 (Cleveland suburbs, in-season)", airbnbAvgPerNight: "$140 - $260 (2-3BR house, in-season)", comparisonNote: "A day trip for locals; overnight visitors stay in the eastern Cleveland suburbs. Lodging rarely needed." }
  },
  {
    id: "boston-mills", name: "Boston Mills", location: "Ohio, USA", region: "Midwest", country: "USA",
    lat: 41.2648274, lng: -81.5643802, passTier: "Unlimited Access, Every Day",
    nearestAirport: { code: "CLE", name: "Cleveland Hopkins Intl", driveTimeFromAirport: "35 min" },
    travelFromChicago: {
      driveMiles: 360, driveTimeHours: 5.7,
      suvRoundTrip5pax: { fuelCost: 144, tollsCost: 40, totalCost: 184, costPerPerson: 37 },
      flightRoundTripPerPerson: "N/A - drive trip",
      flightTimeHours: null, recommendedMode: "drive",
      notes: "A 5.7 hr drive from Chicago; paired with Brandywine (same operation, one ticket) between Cleveland and Akron."
    },
    travelFromMilwaukee: {
      driveMiles: 450, driveTimeHours: 6.7,
      suvRoundTrip5pax: { fuelCost: 180, tollsCost: 40, totalCost: 220, costPerPerson: 44 },
      flightRoundTripPerPerson: "N/A - drive trip",
      flightTimeHours: null, recommendedMode: "drive",
      notes: "A 6.7 hr drive from Milwaukee; part of a Cleveland/Akron visit."
    },
    seasonDates: { typicalOpening: "Mid-December", typicalClosing: "Early-to-mid March", note: "Snowmaking hill in Cuyahoga Valley; shares a lift ticket and operations with nearby Brandywine." },
    pistes: {
      baseElevationFt: 800, summitElevationFt: 1064, verticalDropFt: 264, totalTrails: 8, skiableAcres: 70,
      runsByDifficulty: { green: { count: 2, totalLengthMiles: 0.8 }, blue: { count: 4, totalLengthMiles: 1.5 }, black: { count: 2, totalLengthMiles: 0.8 }, doubleBlack: { count: 0, totalLengthMiles: 0 } },
      qualityNotes: "Compact Cleveland/Akron hill paired with Brandywine; good for lessons and quick laps, with night skiing. Very short runs (est. trail-length breakdown)."
    },
    reviews: { googleRating: 4.2, numRatings: 1500, recentReviewHighlights: "Locals value the convenient learn-to-ski setup and combined Brandywine access. Complaints: short runs, weekend crowds, and icy man-made snow. A beginner-focused day hill." },
    lodging: { nearestTown: "Peninsula / Akron, OH", hotelAvgPerNight: "$100 - $180 (Akron/Cleveland suburbs, in-season)", airbnbAvgPerNight: "$140 - $260 (2-3BR house, in-season)", comparisonNote: "A day trip for locals; if overnighting, Akron-area hotels are cheap. One ticket covers both Boston Mills and Brandywine." }
  },
  {
    id: "brandywine", name: "Brandywine", location: "Ohio, USA", region: "Midwest", country: "USA",
    lat: 41.2849233, lng: -81.5517795, passTier: "Unlimited Access, Every Day",
    nearestAirport: { code: "CLE", name: "Cleveland Hopkins Intl", driveTimeFromAirport: "35 min" },
    travelFromChicago: {
      driveMiles: 360, driveTimeHours: 5.7,
      suvRoundTrip5pax: { fuelCost: 144, tollsCost: 40, totalCost: 184, costPerPerson: 37 },
      flightRoundTripPerPerson: "N/A - drive trip",
      flightTimeHours: null, recommendedMode: "drive",
      notes: "A 5.7 hr drive from Chicago; the terrain-park/night-ski sibling of Boston Mills, minutes apart on one ticket."
    },
    travelFromMilwaukee: {
      driveMiles: 450, driveTimeHours: 6.7,
      suvRoundTrip5pax: { fuelCost: 180, tollsCost: 40, totalCost: 220, costPerPerson: 44 },
      flightRoundTripPerPerson: "N/A - drive trip",
      flightTimeHours: null, recommendedMode: "drive",
      notes: "A 6.7 hr drive from Milwaukee; part of a Cleveland/Akron visit."
    },
    seasonDates: { typicalOpening: "Mid-December", typicalClosing: "Early-to-mid March", note: "Cuyahoga Valley snowmaking hill; shares ticket/operations with Boston Mills. Strong terrain-park scene." },
    pistes: {
      baseElevationFt: 780, summitElevationFt: 1044, verticalDropFt: 264, totalTrails: 10, skiableAcres: 70,
      runsByDifficulty: { green: { count: 3, totalLengthMiles: 1.0 }, blue: { count: 5, totalLengthMiles: 1.6 }, black: { count: 2, totalLengthMiles: 0.8 }, doubleBlack: { count: 0, totalLengthMiles: 0 } },
      qualityNotes: "Sister hill to Boston Mills with more terrain-park features and night skiing; short runs, good for beginners and park riders (est. trail-length breakdown)."
    },
    reviews: { googleRating: 4.2, numRatings: 1600, recentReviewHighlights: "Park riders and beginners like the features and combined ticket with Boston Mills. Complaints: short runs, weekend crowds, and icy conditions. Best for park laps and lessons." },
    lodging: { nearestTown: "Sagamore Hills / Akron, OH", hotelAvgPerNight: "$100 - $180 (area suburbs, in-season)", airbnbAvgPerNight: "$140 - $260 (2-3BR house, in-season)", comparisonNote: "A day trip for locals; overnight in the Akron area. One ticket covers both Brandywine and Boston Mills." }
  },
  {
    id: "mad-river-mountain", name: "Mad River Mountain", location: "Ohio, USA", region: "Midwest", country: "USA",
    lat: 40.3174093, lng: -83.6788614, passTier: "Unlimited Access, Every Day",
    nearestAirport: { code: "CMH", name: "John Glenn Columbus Intl", driveTimeFromAirport: "50 min" },
    travelFromChicago: {
      driveMiles: 340, driveTimeHours: 5.5,
      suvRoundTrip5pax: { fuelCost: 136, tollsCost: 30, totalCost: 166, costPerPerson: 33 },
      flightRoundTripPerPerson: "N/A - drive trip",
      flightTimeHours: null, recommendedMode: "drive",
      notes: "A 5.5 hr drive from Chicago; Ohio's largest ski area, northwest of Columbus. An overnight trip."
    },
    travelFromMilwaukee: {
      driveMiles: 430, driveTimeHours: 6.5,
      suvRoundTrip5pax: { fuelCost: 172, tollsCost: 30, totalCost: 202, costPerPerson: 40 },
      flightRoundTripPerPerson: "N/A - drive trip",
      flightTimeHours: null, recommendedMode: "drive",
      notes: "A 6.5 hr drive from Milwaukee; worth it only within a broader Ohio visit."
    },
    seasonDates: { typicalOpening: "Early-to-mid December", typicalClosing: "Mid-March", note: "Largest ski area in Ohio; snowmaking-dependent with night skiing and a big tubing park." },
    pistes: {
      baseElevationFt: 1160, summitElevationFt: 1460, verticalDropFt: 300, totalTrails: 20, skiableAcres: 144,
      runsByDifficulty: { green: { count: 6, totalLengthMiles: 2.2 }, blue: { count: 9, totalLengthMiles: 3.2 }, black: { count: 4, totalLengthMiles: 1.4 }, doubleBlack: { count: 1, totalLengthMiles: 0.3 } },
      qualityNotes: "Ohio's biggest hill — the most trail variety in the state, night skiing, tubing and terrain parks. Short vertical, best for beginners/intermediates (est. trail-length breakdown)."
    },
    reviews: { googleRating: 4.2, numRatings: 2400, recentReviewHighlights: "Central-Ohio families praise it as the best option in the state, with tubing and lessons. Complaints: crowds on weekends, icy snow, and short runs. Good value for Columbus-area skiers on the pass." },
    lodging: { nearestTown: "Bellefontaine / Zanesfield, OH", hotelAvgPerNight: "$100 - $180 (Bellefontaine-area, in-season)", airbnbAvgPerNight: "$140 - $270 (2-3BR house, in-season)", comparisonNote: "A day trip for locals; overnight groups can find cheap Bellefontaine hotels or a shared house. Lodging seldom required." }
  },
  {
    id: "hidden-valley-mo", name: "Hidden Valley (MO)", location: "Missouri, USA", region: "Midwest", country: "USA",
    lat: 38.5353168, lng: -90.6506898, passTier: "Unlimited Access, Every Day",
    nearestAirport: { code: "STL", name: "St. Louis Lambert Intl", driveTimeFromAirport: "40 min" },
    travelFromChicago: {
      driveMiles: 300, driveTimeHours: 4.7,
      suvRoundTrip5pax: { fuelCost: 120, tollsCost: 20, totalCost: 140, costPerPerson: 28 },
      flightRoundTripPerPerson: "N/A - drive trip",
      flightTimeHours: null, recommendedMode: "drive",
      notes: "A 4.7 hr drive from Chicago; a small St. Louis-area hill, an overnight trip at most."
    },
    travelFromMilwaukee: {
      driveMiles: 390, driveTimeHours: 6,
      suvRoundTrip5pax: { fuelCost: 156, tollsCost: 20, totalCost: 176, costPerPerson: 35 },
      flightRoundTripPerPerson: "N/A - drive trip",
      flightTimeHours: null, recommendedMode: "drive",
      notes: "A 6 hr drive from Milwaukee; part of a St. Louis visit."
    },
    seasonDates: { typicalOpening: "Mid-December", typicalClosing: "Early March", note: "Snowmaking-dependent St. Louis-area hill; night skiing and tubing." },
    pistes: {
      baseElevationFt: 550, summitElevationFt: 850, verticalDropFt: 300, totalTrails: 17, skiableAcres: 70,
      runsByDifficulty: { green: { count: 5, totalLengthMiles: 1.6 }, blue: { count: 8, totalLengthMiles: 2.4 }, black: { count: 3, totalLengthMiles: 1.0 }, doubleBlack: { count: 1, totalLengthMiles: 0.2 } },
      qualityNotes: "Small St. Louis learner hill with night skiing, tubing and lessons; short runs, family-focused (est. trail-length breakdown)."
    },
    reviews: { googleRating: 4.1, numRatings: 1800, recentReviewHighlights: "St. Louis families like the convenience, lessons and tubing. Complaints: tiny hill, crowded weekends, and icy conditions. A beginner/night-ski option for the region." },
    lodging: { nearestTown: "Wildwood / Eureka, MO", hotelAvgPerNight: "$100 - $180 (St. Louis suburbs, in-season)", airbnbAvgPerNight: "$140 - $260 (2-3BR house, in-season)", comparisonNote: "A day trip for locals; overnight visitors stay in the western St. Louis suburbs. Lodging rarely needed for 5." }
  },
  {
    id: "snow-creek", name: "Snow Creek", location: "Missouri, USA", region: "Midwest", country: "USA",
    lat: 39.4673048, lng: -94.9707416, passTier: "Unlimited Access, Every Day",
    nearestAirport: { code: "MCI", name: "Kansas City Intl", driveTimeFromAirport: "40 min" },
    travelFromChicago: {
      driveMiles: 520, driveTimeHours: 8,
      suvRoundTrip5pax: { fuelCost: 208, tollsCost: 20, totalCost: 228, costPerPerson: 46 },
      flightRoundTripPerPerson: "N/A - long drive trip",
      flightTimeHours: null, recommendedMode: "drive",
      notes: "An 8 hr drive from Chicago; a small Kansas City-area hill, only worth it within a KC visit."
    },
    travelFromMilwaukee: {
      driveMiles: 550, driveTimeHours: 8.5,
      suvRoundTrip5pax: { fuelCost: 220, tollsCost: 20, totalCost: 240, costPerPerson: 48 },
      flightRoundTripPerPerson: "N/A - long drive trip",
      flightTimeHours: null, recommendedMode: "drive",
      notes: "An 8.5 hr drive from Milwaukee; part of a Kansas City trip only."
    },
    seasonDates: { typicalOpening: "Mid-December", typicalClosing: "Early March", note: "Snowmaking-dependent hill north of Kansas City; night skiing and tubing." },
    pistes: {
      baseElevationFt: 810, summitElevationFt: 1110, verticalDropFt: 300, totalTrails: 10, skiableAcres: 55,
      runsByDifficulty: { green: { count: 3, totalLengthMiles: 1.0 }, blue: { count: 5, totalLengthMiles: 1.6 }, black: { count: 2, totalLengthMiles: 0.7 }, doubleBlack: { count: 0, totalLengthMiles: 0 } },
      qualityNotes: "Small Kansas City-area learner hill with night skiing and tubing; short runs, family and first-timer focused (est. trail-length breakdown)."
    },
    reviews: { googleRating: 4.0, numRatings: 1500, recentReviewHighlights: "KC-area first-timers like the lessons and proximity. Complaints: very small, crowded weekends, and icy man-made snow. Strictly a beginner/night-ski hill." },
    lodging: { nearestTown: "Weston / Kansas City, MO", hotelAvgPerNight: "$100 - $180 (KC-area, in-season)", airbnbAvgPerNight: "$140 - $260 (2-3BR house, in-season)", comparisonNote: "A day trip for locals; overnight in the KC area. Lodging rarely needed for a group of 5." }
  },
  {
    id: "paoli-peaks", name: "Paoli Peaks", location: "Indiana, USA", region: "Midwest", country: "USA",
    lat: 38.5555868, lng: -86.5122305, passTier: "Unlimited Access, Every Day",
    nearestAirport: { code: "SDF", name: "Louisville Intl", driveTimeFromAirport: "1 hr" },
    travelFromChicago: {
      driveMiles: 300, driveTimeHours: 4.8,
      suvRoundTrip5pax: { fuelCost: 120, tollsCost: 20, totalCost: 140, costPerPerson: 28 },
      flightRoundTripPerPerson: "N/A - drive trip",
      flightTimeHours: null, recommendedMode: "drive",
      notes: "A 4.8 hr drive from Chicago; a southern-Indiana hill near Louisville, best as an overnight trip."
    },
    travelFromMilwaukee: {
      driveMiles: 390, driveTimeHours: 6,
      suvRoundTrip5pax: { fuelCost: 156, tollsCost: 20, totalCost: 176, costPerPerson: 35 },
      flightRoundTripPerPerson: "N/A - drive trip",
      flightTimeHours: null, recommendedMode: "drive",
      notes: "A 6 hr drive from Milwaukee; worth it within a Louisville-area visit."
    },
    seasonDates: { typicalOpening: "Mid-December", typicalClosing: "Early March", note: "Snowmaking-dependent southern-Indiana hill known for late-night/overnight skiing sessions." },
    pistes: {
      baseElevationFt: 750, summitElevationFt: 1050, verticalDropFt: 300, totalTrails: 17, skiableAcres: 65,
      runsByDifficulty: { green: { count: 5, totalLengthMiles: 1.6 }, blue: { count: 8, totalLengthMiles: 2.4 }, black: { count: 3, totalLengthMiles: 1.0 }, doubleBlack: { count: 1, totalLengthMiles: 0.2 } },
      qualityNotes: "Southern-Indiana/Louisville learner hill famous for its late-night and midnight-madness sessions; short runs, family and park focused (est. trail-length breakdown)."
    },
    reviews: { googleRating: 4.1, numRatings: 1900, recentReviewHighlights: "Louisville-area skiers enjoy the night sessions, lessons and value. Complaints: small hill, crowded weekend nights, and icy conditions. A fun regional night-ski option." },
    lodging: { nearestTown: "Paoli / French Lick, IN", hotelAvgPerNight: "$110 - $220 (French Lick resort area, in-season)", airbnbAvgPerNight: "$150 - $290 (2-3BR house, in-season)", comparisonNote: "A day trip for many; nearby French Lick has resort hotels if you want an overnight. For 5, a shared house is cheaper." }
  },

  /* ============================ INTERNATIONAL (SWITZERLAND / JAPAN) ============================ */
  {
    id: "andermatt-sedrun-disentis", name: "Andermatt-Sedrun-Disentis", location: "Uri / Graubünden, Switzerland", region: "International", country: "Switzerland",
    lat: 46.6375582, lng: 8.5930394, passTier: "5 Days (of the season, at this resort)",
    nearestAirport: { code: "ZRH", name: "Zurich Airport", driveTimeFromAirport: "1 hr 45 min (or ~2 hr by train)" },
    travelFromChicago: {
      driveMiles: null, driveTimeHours: null, suvRoundTrip5pax: null,
      flightRoundTripPerPerson: "$700 - $1,200 (economy ORD-ZRH; some nonstops, else 1 stop)",
      flightTimeHours: 10, recommendedMode: "fly",
      notes: "Fly ORD-Zurich (seasonal nonstop ~8.5 hr, or via a European hub), then a scenic ~2 hr train/drive to Andermatt via the Gotthard corridor."
    },
    travelFromMilwaukee: {
      driveMiles: null, driveTimeHours: null, suvRoundTrip5pax: null,
      flightRoundTripPerPerson: "$750 - $1,300 (economy MKE-ZRH, 1-2 stops; est.)",
      flightTimeHours: 12, recommendedMode: "fly",
      notes: "Connect through a US hub then to Zurich; Swiss rail from the airport reaches Andermatt easily without a car."
    },
    seasonDates: { typicalOpening: "Late November", typicalClosing: "Late April", note: "High-altitude Gemsstock glacier terrain gives a long, snow-sure season; the SkiArena links Andermatt, Sedrun and Disentis." },
    pistes: {
      baseElevationFt: 4750, summitElevationFt: 9840, verticalDropFt: 5090, totalTrails: 65, skiableAcres: 3700,
      runsByDifficulty: { green: { count: 0, totalLengthMiles: 0 }, blue: { count: 20, totalLengthMiles: 35 }, black: { count: 30, totalLengthMiles: 50 }, doubleBlack: { count: 15, totalLengthMiles: 25 } },
      qualityNotes: "European grading (blue/red/black) — 'black' here ≈ red runs, 'doubleBlack' ≈ true black/off-piste. ~180 km of runs across three linked areas; the Gemsstock is a serious freeride/steep destination, with mellower cruising at Sedrun/Disentis (est. mapping)."
    },
    reviews: { googleRating: 4.5, numRatings: 2500, recentReviewHighlights: "Praised for modern lifts, snow-sure high terrain, world-class off-piste on the Gemsstock, and the revitalized Andermatt village. Complaints: pricey, weather/wind can close the upper glacier, and the linked area involves long transfers. A rising star among Swiss resorts." },
    lodging: { nearestTown: "Andermatt (or Sedrun/Disentis)", hotelAvgPerNight: "$180 - $450 USD (mid-range, in-season)", airbnbAvgPerNight: "$250 - $600 USD (2-3BR apartment/chalet, in-season)", comparisonNote: "For 5, a self-catered apartment/chalet is far better value than Swiss hotels (dining out is very expensive); Andermatt has the most lodging and nightlife of the three villages." }
  },
  {
    id: "crans-montana", name: "Crans-Montana", location: "Valais, Switzerland", region: "International", country: "Switzerland",
    lat: 46.3118579, lng: 7.4823527, passTier: "5 Days (of the season, at this resort)",
    nearestAirport: { code: "GVA", name: "Geneva Airport", driveTimeFromAirport: "2 hr (or ~2.5 hr by train)" },
    travelFromChicago: {
      driveMiles: null, driveTimeHours: null, suvRoundTrip5pax: null,
      flightRoundTripPerPerson: "$700 - $1,250 (economy ORD-GVA/ZRH, usually 1 stop)",
      flightTimeHours: 11, recommendedMode: "fly",
      notes: "Fly to Geneva (or Zurich), then ~2 hr up the Rhône Valley to the sunny Valais plateau. A funicular climbs from Sierre to the resort."
    },
    travelFromMilwaukee: {
      driveMiles: null, driveTimeHours: null, suvRoundTrip5pax: null,
      flightRoundTripPerPerson: "$750 - $1,350 (economy MKE-GVA, 1-2 stops; est.)",
      flightTimeHours: 13, recommendedMode: "fly",
      notes: "Connect through a US/European hub to Geneva; Swiss rail plus the Sierre-Montana funicular gets you there car-free."
    },
    seasonDates: { typicalOpening: "Late November / early December", typicalClosing: "Mid-April", note: "Sunny south-facing Valais plateau with glacier skiing up top (Plaine Morte); lower runs soften in spring sun." },
    pistes: {
      baseElevationFt: 4920, summitElevationFt: 9843, verticalDropFt: 4920, totalTrails: 70, skiableAcres: 3200,
      runsByDifficulty: { green: { count: 5, totalLengthMiles: 6 }, blue: { count: 25, totalLengthMiles: 35 }, black: { count: 30, totalLengthMiles: 45 }, doubleBlack: { count: 10, totalLengthMiles: 15 } },
      qualityNotes: "European grading — 'black' ≈ red, 'doubleBlack' ≈ black. ~140 km of sunny, mostly intermediate cruising with a glacier at the top and grand Alpine panoramas; a relaxed, upscale resort town (est. mapping)."
    },
    reviews: { googleRating: 4.4, numRatings: 2000, recentReviewHighlights: "Loved for sunshine, panoramic views, gentle cruising, and an upscale town with golf and lakes. Complaints: lower slopes get slushy in spring sun, prices are high, and it's less suited to hardcore experts. Great for intermediates and scenery." },
    lodging: { nearestTown: "Crans-Montana", hotelAvgPerNight: "$200 - $500 USD (mid-range, in-season)", airbnbAvgPerNight: "$280 - $650 USD (2-3BR apartment, in-season)", comparisonNote: "For 5, a self-catered apartment beats Swiss hotel rates and pricey dining; the town is walkable with plenty of rental stock." }
  },
  {
    id: "verbier-4-vallees", name: "Verbier 4 Vallées", location: "Valais, Switzerland", region: "International", country: "Switzerland",
    lat: 46.0936338, lng: 7.2336374, passTier: "5 Consecutive Days, Excludes Peak Dates",
    nearestAirport: { code: "GVA", name: "Geneva Airport", driveTimeFromAirport: "2 hr (or ~2.5 hr by train + bus)" },
    travelFromChicago: {
      driveMiles: null, driveTimeHours: null, suvRoundTrip5pax: null,
      flightRoundTripPerPerson: "$700 - $1,250 (economy ORD-GVA, usually 1 stop)",
      flightTimeHours: 11, recommendedMode: "fly",
      notes: "Fly to Geneva, then ~2 hr to Verbier (train to Le Châble + gondola, or drive). Note the pass excludes peak dates plus Feb 6-20, 2027."
    },
    travelFromMilwaukee: {
      driveMiles: null, driveTimeHours: null, suvRoundTrip5pax: null,
      flightRoundTripPerPerson: "$750 - $1,350 (economy MKE-GVA, 1-2 stops; est.)",
      flightTimeHours: 13, recommendedMode: "fly",
      notes: "Connect to Geneva; the train-plus-gondola route to Verbier is car-free and scenic."
    },
    seasonDates: { typicalOpening: "Late November / early December", typicalClosing: "Late April", note: "Pass access is 5 consecutive days and excludes peak dates including Feb 6-20, 2027. Mont-Fort glacier extends the high-season snow." },
    pistes: {
      baseElevationFt: 4920, summitElevationFt: 10925, verticalDropFt: 6000, totalTrails: 200, skiableAcres: 8600,
      runsByDifficulty: { green: { count: 10, totalLengthMiles: 15 }, blue: { count: 60, totalLengthMiles: 90 }, black: { count: 70, totalLengthMiles: 110 }, doubleBlack: { count: 25, totalLengthMiles: 40 } },
      qualityNotes: "European grading — 'black' ≈ red, 'doubleBlack' ≈ black/off-piste. The 4 Vallées is one of the world's great freeride arenas (~410 km of runs); legendary off-piste and steeps off Mont-Fort/Mont-Gelé, plus vast intermediate cruising and famous après-ski (est. mapping)."
    },
    reviews: { googleRating: 4.6, numRatings: 4000, recentReviewHighlights: "World-famous for off-piste, steep terrain, and lively après-ski. Complaints: expensive, gets crowded, some old lifts create bottlenecks between valleys, and lower runs can be icy/mogully. A bucket-list resort for advanced skiers." },
    lodging: { nearestTown: "Verbier", hotelAvgPerNight: "$250 - $700 USD (mid-range, in-season)", airbnbAvgPerNight: "$350 - $900 USD (2-3BR chalet/apartment, in-season)", comparisonNote: "Verbier is pricey; for 5, a shared chalet or apartment is the sensible choice over hotel rooms and offsets very expensive restaurant meals. Book early given the 5-consecutive-day window." }
  },
  {
    id: "hakuba-valley", name: "Hakuba Valley", location: "Nagano, Japan", region: "International", country: "Japan",
    lat: 36.7019841, lng: 137.8369446, passTier: "5 Consecutive Days",
    nearestAirport: { code: "NRT/HND", name: "Tokyo (Narita/Haneda)", driveTimeFromAirport: "~4-5 hr by train+bus (or ~4 hr drive)" },
    travelFromChicago: {
      driveMiles: null, driveTimeHours: null, suvRoundTrip5pax: null,
      flightRoundTripPerPerson: "$900 - $1,600 (economy ORD-Tokyo; some nonstops ~13 hr, else 1 stop)",
      flightTimeHours: 14, recommendedMode: "fly",
      notes: "Fly ORD-Tokyo (nonstop ~13 hr on ANA/JAL/United), then bullet train to Nagano + bus to Hakuba (~4-5 hr total), or a chartered van. Bring the physical Epic card — mobile pass not accepted in Japan."
    },
    travelFromMilwaukee: {
      driveMiles: null, driveTimeHours: null, suvRoundTrip5pax: null,
      flightRoundTripPerPerson: "$950 - $1,700 (economy MKE-Tokyo via a US hub; est.)",
      flightTimeHours: 16, recommendedMode: "fly",
      notes: "Connect through Chicago/West Coast to Tokyo, then rail+bus to Hakuba. Allow a buffer day for the long transfer."
    },
    seasonDates: { typicalOpening: "Early December", typicalClosing: "Early May (upper areas)", note: "Ten linked resorts on one ticket; famous for deep, light Japan powder (JANUARY 'Japow'). Peak blackout dates on the pass: Nov 27-28, Dec 26-31, Jan 16, Feb 13-14." },
    pistes: {
      baseElevationFt: 2500, summitElevationFt: 6070, verticalDropFt: 3570, totalTrails: 200, skiableAcres: 2500,
      runsByDifficulty: { green: { count: 60, totalLengthMiles: 50 }, blue: { count: 80, totalLengthMiles: 70 }, black: { count: 45, totalLengthMiles: 40 }, doubleBlack: { count: 15, totalLengthMiles: 15 } },
      qualityNotes: "Ten resorts (Happo-One, Goryu, Hakuba 47, Cortina, Iwatake, etc.) on one pass — the 1998 Olympic venue. Legendary powder and tree runs, huge terrain variety, and increasingly Western-friendly. Counts across all ten areas (est.)."
    },
    reviews: { googleRating: 4.5, numRatings: 6000, recentReviewHighlights: "Skiers rave about the abundant dry powder, tree skiing, and unique onsen/food culture. Complaints: variable weather (rain lower down in warm spells), busy at peak, and long travel from Tokyo. A bucket-list powder destination." },
    lodging: { nearestTown: "Hakuba village (Happo)", hotelAvgPerNight: "$120 - $350 USD (ryokan/hotel, in-season)", airbnbAvgPerNight: "$200 - $500 USD (2-3BR chalet/apartment, in-season)", comparisonNote: "Hakuba has grown a big Western-facing lodging scene; for 5, a shared chalet is great value, but a traditional ryokan with onsen and meals is a worthwhile splurge for part of the trip." }
  },
  {
    id: "rusutsu-resort", name: "Rusutsu Resort", location: "Hokkaido, Japan", region: "International", country: "Japan",
    lat: 42.7368025, lng: 140.9110223, passTier: "5 Consecutive Days",
    nearestAirport: { code: "CTS", name: "New Chitose (Sapporo)", driveTimeFromAirport: "1 hr 30 min - 2 hr" },
    travelFromChicago: {
      driveMiles: null, driveTimeHours: null, suvRoundTrip5pax: null,
      flightRoundTripPerPerson: "$1,000 - $1,800 (economy ORD-Tokyo then Tokyo-Sapporo/CTS; est.)",
      flightTimeHours: 17, recommendedMode: "fly",
      notes: "Fly ORD-Tokyo (~13 hr) then a ~1.5 hr domestic hop to New Chitose (CTS), then ~1.5-2 hr by bus/van to Rusutsu. Bring the physical Epic card — mobile pass not accepted in Japan."
    },
    travelFromMilwaukee: {
      driveMiles: null, driveTimeHours: null, suvRoundTrip5pax: null,
      flightRoundTripPerPerson: "$1,050 - $1,900 (economy MKE-Tokyo-CTS via US hub; est.)",
      flightTimeHours: 19, recommendedMode: "fly",
      notes: "Connect through a US hub to Tokyo, then to Sapporo (CTS), then bus/van. A long haul — plan a buffer day."
    },
    seasonDates: { typicalOpening: "Late November", typicalClosing: "Early April", note: "Hokkaido's famous ultra-light powder. Pass blackout dates: Nov 27-28, Dec 26-31, Jan 16, Feb 13-14, 2026/27." },
    pistes: {
      baseElevationFt: 1300, summitElevationFt: 3300, verticalDropFt: 2000, totalTrails: 37, skiableAcres: 425,
      runsByDifficulty: { green: { count: 12, totalLengthMiles: 12 }, blue: { count: 15, totalLengthMiles: 14 }, black: { count: 8, totalLengthMiles: 8 }, doubleBlack: { count: 2, totalLengthMiles: 3 } },
      qualityNotes: "Three linked peaks on Hokkaido with some of the lightest, driest powder on earth and excellent tree skiing; a self-contained resort with gondolas, hotels, and famous consistent snowfall (est. mapping)."
    },
    reviews: { googleRating: 4.5, numRatings: 3500, recentReviewHighlights: "Powder hounds love the endless light snow, uncrowded tree runs, and ski-in/ski-out convenience. Complaints: limited dining outside the resort hotels, isolated location, and lift access that can feel spread out. A powder paradise near Niseko." },
    lodging: { nearestTown: "Rusutsu (self-contained resort)", hotelAvgPerNight: "$150 - $400 USD (resort hotels, in-season)", airbnbAvgPerNight: "$200 - $500 USD (2-3BR condo/chalet nearby, in-season)", comparisonNote: "Rusutsu is a self-contained resort, so the big on-site hotels (ski-in/ski-out, onsen, food courts) are convenient; for 5, a resort suite or nearby chalet both work — compare total cost including meals." }
  }
];

if (typeof module !== "undefined" && module.exports) { module.exports = RESORTS; }
