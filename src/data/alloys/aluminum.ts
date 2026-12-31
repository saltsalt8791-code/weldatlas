import type { Alloy } from "../types";

export const ALUMINUM: Alloy[] = [
  {
    slug: "6061-t6-aluminum",
    name: "6061-T6 aluminum",
    family: "aluminum",
    alsoKnownAs: ["6061", "T6", "UNS A96061", "structural aluminum"],
    summary:
      "A magnesium-silicon aluminum alloy that is heat treated to the T6 temper for good strength. It is the most common structural aluminum. It welds well, but the heat of welding softens the area near the weld.",
    commonUses: [
      "Trailer frames, truck beds and structural frames",
      "Boat fittings, dock parts and marine hardware",
      "Bicycle parts, brackets and fixtures",
      "Machine guards and enclosures",
    ],
    processes: [
      { process: "GTAW (TIG)", note: "Best control for thin parts. Use alternating current (AC) to break up the oxide layer." },
      { process: "GMAW (MIG)", note: "Faster for thick plate. Pulsed spray is common. Short-circuit MIG is not recommended for aluminum." },
      { process: "SMAW (Stick)", note: "Not used on aluminum." },
    ],
    fillerMetals: [
      { name: "ER4043 (GTAW / GMAW)", note: "Flows well, good for beginners and for crack-sensitive parts. Lower weld strength than 5356 and not for high-temperature service." },
      { name: "ER5356 (GTAW / GMAW)", note: "Stronger weld and better for anodizing. Good general choice for 6061." },
    ],
    settings: [
      { process: "GTAW (AC), ER4043 or ER5356, 1/16 in (1.6 mm) rod, sheet about 1/8 in (3 mm)", amperage: "120 to 170 A", voltage: "Set by arc length", gas: "100% argon, 15 to 20 cfh", note: "General starting point only. A rough shop rule is about 1 A per 0.001 in (0.025 mm) of thickness. Set the balance toward cleaning on dirty or oxidized metal." },
      { process: "GMAW (pulsed spray), ER4043 or ER5356, 0.035 in (0.9 mm) wire", amperage: "130 to 180 A", voltage: "22 to 24 V", gas: "100% argon, 25 to 35 cfh", note: "General starting point only, for plate about 1/4 in (6 mm) and up." },
    ],
    preheat: [
      "Usually none on thin material.",
      "On thick sections (over about 1/2 in / 12 mm), a mild preheat of about 200 to 300 F (95 to 150 C) helps fusion. Do not go higher: 6061-T6 can lose strength from too much heat.",
      "Clean both sides of the joint right before welding. Remove oil, paint and the oxide layer with a stainless brush or a degreaser made for aluminum.",
    ],
    postWeld: [
      "Wire-brush the weld with a clean stainless brush to remove smut and oxide.",
      "The heat-affected zone loses strength in the T6 temper. Post-weld heat treatment can restore some strength but can also distort the part. Follow the procedure.",
      "Wash off any cleaning chemicals. Do not leave flux or acid residue on the part.",
    ],
    defects: [
      { defect: "Porosity", cause: "Hydrogen from oil, moisture or paint, and a dirty oxide layer.", fix: "Degrease, brush with a clean stainless brush and weld soon after cleaning. Use clean, dry filler." },
      { defect: "Oxide inclusions", cause: "The hard oxide layer melts at a much higher temperature than the aluminum and gets trapped in the weld.", fix: "Clean the oxide off and use AC on TIG so the arc breaks it up." },
      { defect: "Cracking in thick sections", cause: "A filler that is too crack-sensitive, or too much restraint.", fix: "Use ER4043 for crack resistance, or preheat thick parts per procedure." },
      { defect: "Lack of fusion", cause: "Aluminum pulls heat away fast, so the base metal stays cold.", fix: "Raise the current, preheat thick parts and aim the arc at the joint faces." },
      { defect: "Black soot around the weld", cause: "Contamination, or too much cleaning action on AC.", fix: "Clean the metal and adjust the AC balance toward penetration." },
    ],
    safety: [
      "Aluminum fume is low, but cleaning chemicals can be dangerous. Read the safety data sheet.",
      "Aluminum reflects arc light and heat. Wear the right shade and protect nearby people.",
      "Never weld aluminum parts that held fuel, oil or chemicals until they are fully cleaned and safe.",
      "Use a clean, dedicated stainless brush for aluminum only. Other metals on the brush cause contamination.",
    ],
  },
  {
    slug: "5052-aluminum",
    name: "5052-H32 aluminum",
    family: "aluminum",
    alsoKnownAs: ["5052", "UNS A95052", "marine aluminum sheet"],
    summary:
      "An aluminum-magnesium alloy with good corrosion resistance and good formability. It is stronger than pure aluminum and welds well. It is a common sheet metal alloy for boats, tanks and panels.",
    commonUses: [
      "Boat hulls, decks and marine panels",
      "Fuel tanks and fluid tanks",
      "Sheet metal enclosures and signage",
      "Pressure vessels for low pressure service",
    ],
    processes: [
      { process: "GTAW (TIG)", note: "Common on sheet and thin plate. Use AC." },
      { process: "GMAW (MIG)", note: "Good for thicker sheet and plate with pulsed spray." },
      { process: "SMAW (Stick)", note: "Not used on aluminum." },
    ],
    fillerMetals: [
      { name: "ER5356 (GTAW / GMAW)", note: "Common matching filler for 5052. Good strength and corrosion resistance." },
      { name: "ER4043 (GTAW / GMAW)", note: "Used where easier flowing filler is wanted. The weld is lower strength and not for high-temperature or marine service." },
    ],
    settings: [
      { process: "GTAW (AC), ER5356, 1/16 in (1.6 mm) rod, sheet about 1/8 in (3 mm)", amperage: "100 to 150 A", voltage: "Set by arc length", gas: "100% argon, 15 to 20 cfh", note: "General starting point only. A rough shop rule is about 1 A per 0.001 in (0.025 mm) of thickness." },
      { process: "GMAW (pulsed spray), ER5356, 0.035 in (0.9 mm) wire", amperage: "120 to 170 A", voltage: "22 to 24 V", gas: "100% argon, 25 to 35 cfh", note: "General starting point only." },
    ],
    preheat: [
      "Preheat is usually not needed. On thick plate a mild preheat can help, but keep it below about 300 F (150 C).",
      "Clean with a degreaser and a dedicated stainless brush.",
      "5052 is a strain-hardened alloy. Keep heat input low to limit softening.",
    ],
    postWeld: [
      "Brush the weld clean with a stainless brush.",
      "No heat treatment is used for 5052.",
      "For tanks, check for leaks after welding. Aluminum is easy to overheat and burn through.",
    ],
    defects: [
      { defect: "Porosity", cause: "Oil, moisture or oxide on the metal.", fix: "Degrease and brush clean right before welding." },
      { defect: "Burn-through on sheet", cause: "Too much current or slow travel.", fix: "Lower the current and move faster. Use a backing bar where possible." },
      { defect: "Cracking", cause: "High restraint or the wrong filler.", fix: "Use ER5356 or ER4043 as the job requires and a balanced weld sequence." },
      { defect: "Soft heat-affected zone", cause: "Heat from welding removes some of the H32 temper.", fix: "Keep heat input low and use the design that the job requires." },
    ],
    safety: [
      "Fuel tanks are dangerous. Only trained people should weld tanks that held fuel. Purge and test them before any hot work.",
      "Wear eye protection. Aluminum reflects arc light.",
      "Keep cleaning chemicals away from your skin and eyes. Read the safety data sheet.",
    ],
  },
  {
    slug: "5083-aluminum",
    name: "5083 aluminum plate",
    family: "aluminum",
    alsoKnownAs: ["5083", "UNS A95083", "5083-H116", "5083-H321", "marine plate"],
    summary:
      "A high-magnesium aluminum alloy with excellent strength, toughness and corrosion resistance, especially in seawater. It is a common alloy for marine plate and welded structures. It keeps its strength well when welded.",
    commonUses: [
      "Ship hulls, decks and superstructures",
      "Cryogenic tanks and pressure vessels",
      "Mining trucks, dump bodies and heavy trailers",
      "Offshore structures",
    ],
    processes: [
      { process: "GMAW (MIG)", note: "The main process for thick 5083 plate. Pulsed spray is common." },
      { process: "GTAW (TIG)", note: "Used on thinner sections and for repairs." },
      { process: "SMAW (Stick)", note: "Not used on aluminum." },
    ],
    fillerMetals: [
      { name: "ER5183 (GTAW / GMAW)", note: "High-strength matching filler. Most common for 5083 plate." },
      { name: "ER5356 (GTAW / GMAW)", note: "Very common filler with good strength and corrosion resistance." },
    ],
    settings: [
      { process: "GMAW (pulsed spray), ER5183 or ER5356, 0.045 in (1.2 mm) wire, plate about 1/4 to 1/2 in (6 to 12 mm)", amperage: "180 to 250 A", voltage: "24 to 27 V", gas: "100% argon, 30 to 40 cfh", note: "General starting point only. Follow the shop procedure for thick plate." },
      { process: "GTAW (AC), ER5183 or ER5356, 3/32 in (2.4 mm) rod, plate about 1/4 in (6 mm)", amperage: "180 to 240 A", voltage: "Set by arc length", gas: "100% argon, 20 to 30 cfh", note: "General starting point only." },
    ],
    preheat: [
      "Usually none. Keep heat input low. Some procedures limit interpass temperature to protect properties. Follow the procedure.",
      "Clean both sides of the joint. Remove oil, moisture and oxide.",
      "For thick plate, a backing bar or a mild preheat can help fusion. Keep it mild.",
    ],
    postWeld: [
      "No post-weld heat treatment is typical. Follow the procedure for pressure or cryogenic service.",
      "Brush the weld clean with a dedicated stainless brush.",
      "Check critical welds for leaks and cracks as the job requires.",
    ],
    defects: [
      { defect: "Porosity", cause: "Hydrogen from oil, moisture or dirty filler.", fix: "Clean the joint and use clean, dry filler. Store filler in a dry place." },
      { defect: "Lack of fusion on thick plate", cause: "Low current or wrong groove shape.", fix: "Use the procedure settings, preheat mildly if allowed and set up the joint correctly." },
      { defect: "Hot cracking", cause: "High restraint or the wrong filler.", fix: "Use ER5183 or ER5356 and follow the weld sequence." },
      { defect: "Oxide inclusions", cause: "Dirty surface or poor cleaning action.", fix: "Clean the metal and set the AC balance for cleaning." },
    ],
    safety: [
      "Marine work involves confined spaces and fuel tanks. Follow all confined space and hot work rules.",
      "Use good ventilation. Aluminum fume is low, but cleaning and coating fumes can be harmful.",
      "Wear eye, ear and skin protection for grinding and welding.",
    ],
  },
  {
    slug: "3003-aluminum",
    name: "3003 aluminum sheet",
    family: "aluminum",
    alsoKnownAs: ["3003", "UNS A93003", "3003-H14"],
    summary:
      "A manganese-aluminum alloy with moderate strength and very good workability and corrosion resistance. It is a common general-purpose sheet alloy. It is easy to weld and a good choice for learning TIG on aluminum.",
    commonUses: [
      "Tanks, pans and heat exchanger parts",
      "Signs, trim and decorative sheet",
      "Vents, ducts and covers",
      "General sheet metal work",
    ],
    processes: [
      { process: "GTAW (TIG)", note: "Good choice for thin sheet. Use AC." },
      { process: "GMAW (MIG)", note: "Used on thicker sheet." },
      { process: "SMAW (Stick)", note: "Not used on aluminum." },
    ],
    fillerMetals: [
      { name: "ER1100 (GTAW / GMAW)", note: "Soft, pure aluminum filler. Matches the low strength of 3003. Good for forming and anodizing." },
      { name: "ER4043 (GTAW / GMAW)", note: "Higher strength than ER1100 and flows well. Common general choice." },
    ],
    settings: [
      { process: "GTAW (AC), ER4043 or ER1100, 1/16 in (1.6 mm) rod, sheet about 1/16 to 1/8 in (1.6 to 3 mm)", amperage: "60 to 130 A", voltage: "Set by arc length", gas: "100% argon, 15 to 20 cfh", note: "General starting point only. A rough shop rule is about 1 A per 0.001 in (0.025 mm) of thickness." },
    ],
    preheat: [
      "Usually none.",
      "Clean the sheet right before welding. Degrease and brush with a dedicated stainless brush.",
    ],
    postWeld: [
      "No heat treatment is used for 3003.",
      "Brush the weld clean and wash off any cleaning residue.",
      "Anodizing after welding can look uneven on the weld. Check with the customer first.",
    ],
    defects: [
      { defect: "Burn-through", cause: "Too much current or too slow travel on thin sheet.", fix: "Lower the current, speed up and use a backing plate." },
      { defect: "Porosity", cause: "Oil, moisture or dirt.", fix: "Clean the sheet and use dry filler." },
      { defect: "Dirty weld", cause: "Oxide not removed.", fix: "Brush the joint and use AC cleaning action." },
    ],
    safety: [
      "Wear the right shade for aluminum. It reflects arc light.",
      "Aluminum sheet can cut hands. Wear gloves when handling.",
      "Keep the work area clear of flammable materials. Spatter can travel far.",
    ],
  },
];
