import type { Alloy } from "../types";

export const NICKEL_ALLOYS: Alloy[] = [
  {
    slug: "inconel-625",
    name: "Inconel 625 (UNS N06625)",
    family: "nickel-alloys",
    alsoKnownAs: ["625", "N06625", "Alloy 625", "Inconel625"],
    summary:
      "A nickel-chromium-molybdenum alloy with high strength and excellent resistance to corrosion and high temperature. It is used in aggressive chemical service and in hot aircraft parts. It welds well when clean and when heat input is kept low.",
    commonUses: [
      "Chemical and petrochemical equipment",
      "Aircraft and gas turbine parts",
      "Marine and offshore components",
      "Overlay cladding on steel parts",
    ],
    processes: [
      { process: "GTAW (TIG)", note: "The most common process. Clean welds with good heat control." },
      { process: "GMAW (MIG)", note: "Used on thicker parts with pulsed spray." },
      { process: "SMAW (Stick)", note: "Common for repairs and field work with matching electrodes." },
      { process: "SAW (Submerged arc)", note: "Used for overlay cladding and thick sections." },
    ],
    fillerMetals: [
      { name: "ERNiCrMo-3 (GTAW / GMAW)", note: "Standard matching filler for 625." },
      { name: "ENiCrMo-3 (SMAW)", note: "Standard stick electrode for 625." },
    ],
    settings: [
      { process: "GTAW (DCEN), ERNiCrMo-3, 1/16 in (1.6 mm) rod, sheet about 1/8 in (3 mm)", amperage: "70 to 110 A", voltage: "Set by arc length", gas: "100% argon, 15 to 20 cfh", note: "General starting point only. Keep heat input low and use a tight arc." },
      { process: "SMAW, ENiCrMo-3, 3/32 in (2.4 mm)", amperage: "60 to 95 A", voltage: "Set by arc length", gas: "None", note: "General starting point only. Use DCEP unless the electrode maker says otherwise." },
    ],
    preheat: [
      "Preheat is normally not needed. Weld at room temperature or warm.",
      "Keep the interpass temperature below about 300 F (150 C) as a common starting point. High heat input can cause hot cracking.",
      "Clean the joint thoroughly. Remove oil, grease, paint, markers and sulfur-bearing compounds.",
    ],
    postWeld: [
      "No post-weld heat treatment is usually needed for 625.",
      "Clean the weld. Pickling or wire brushing with a clean stainless brush removes heat tint.",
      "For overlay work, check the weld thickness and chemistry as the job requires.",
    ],
    defects: [
      { defect: "Hot cracking", cause: "High heat input, high restraint, or contamination from sulfur, lead, phosphorus or zinc.", fix: "Keep heat input low, use low interpass temperature and clean the joint and filler." },
      { defect: "Porosity", cause: "Oil, moisture or dirt on the joint or filler.", fix: "Degrease the joint and use clean, dry filler." },
      { defect: "Lack of fusion", cause: "Low current or fast travel.", fix: "Raise the current a little and slow down." },
      { defect: "Weld discoloration", cause: "Heat tint on the clean surface.", fix: "Clean after welding. Use a pickling product made for nickel alloys." },
    ],
    safety: [
      "Fume contains nickel, chromium and molybdenum. Nickel and hexavalent chromium are harmful to breathe. Use local extraction, good ventilation or a supplied-air respirator.",
      "Grinding dust from nickel alloys is also harmful. Use dust extraction or a respirator.",
      "Hot parts stay hot. Handle with care.",
    ],
  },
  {
    slug: "inconel-600",
    name: "Inconel 600 (UNS N06600)",
    family: "nickel-alloys",
    alsoKnownAs: ["600", "N06600", "Alloy 600", "Inconel600"],
    summary:
      "A nickel-chromium alloy with good resistance to high-temperature oxidation and to many chemicals. It is used in furnace parts and heat exchangers. It welds well with matching nickel-chromium-iron filler.",
    commonUses: [
      "Furnace parts, trays and baskets",
      "Heat exchangers and process equipment",
      "Chemical and nuclear components",
      "Electrical and electronic parts",
    ],
    processes: [
      { process: "GTAW (TIG)", note: "The common process for clean welds and thin parts." },
      { process: "GMAW (MIG)", note: "Used on thicker parts with pulsed spray." },
      { process: "SMAW (Stick)", note: "Used for repairs and field work." },
    ],
    fillerMetals: [
      { name: "ERNiCr-3 (GTAW / GMAW)", note: "Standard filler for 600." },
      { name: "ENiCrFe-3 (SMAW)", note: "Standard stick electrode for 600 and for joining nickel alloys to steel." },
    ],
    settings: [
      { process: "GTAW (DCEN), ERNiCr-3, 1/16 in (1.6 mm) rod, sheet about 1/8 in (3 mm)", amperage: "70 to 110 A", voltage: "Set by arc length", gas: "100% argon, 15 to 20 cfh", note: "General starting point only. Keep heat input low." },
      { process: "SMAW, ENiCrFe-3, 3/32 in (2.4 mm)", amperage: "60 to 95 A", voltage: "Set by arc length", gas: "None", note: "General starting point only." },
    ],
    preheat: [
      "Preheat is normally not needed.",
      "Keep interpass temperature below about 300 F (150 C) as a common starting point.",
      "Clean the joint well. Remove oil, grease, paint and sulfur-bearing compounds.",
    ],
    postWeld: [
      "No post-weld heat treatment is usually needed.",
      "Clean the weld. Remove heat tint by pickling or light grinding.",
      "Do not use carbon steel brushes for cleaning.",
    ],
    defects: [
      { defect: "Hot cracking", cause: "High heat input, restraint, or contamination from sulfur, lead or phosphorus.", fix: "Keep heat input low and clean the joint and filler." },
      { defect: "Porosity", cause: "Oil, moisture or dirt.", fix: "Clean the joint and use dry filler." },
      { defect: "Lack of fusion", cause: "Low heat input or fast travel.", fix: "Adjust the settings and use a steady travel speed." },
    ],
    safety: [
      "Fume contains nickel and chromium. Use extraction, ventilation or a supplied-air respirator.",
      "Grinding dust from nickel alloys is harmful. Use dust extraction or a respirator.",
      "Follow all hot work rules for furnace and process plant work.",
    ],
  },
  {
    slug: "monel-400",
    name: "Monel 400 (UNS N04400)",
    family: "nickel-alloys",
    alsoKnownAs: ["Monel", "N04400", "Alloy 400", "NiCu 30Fe"],
    summary:
      "A nickel-copper alloy with good strength and excellent resistance to seawater and many acids. It is used in marine and chemical service. It welds well but is sensitive to sulfur and lead contamination and to too much heat.",
    commonUses: [
      "Seawater valves, pumps and piping",
      "Chemical process equipment",
      "Salt production and brine systems",
      "Marine propellers and shafts",
    ],
    processes: [
      { process: "GTAW (TIG)", note: "Common for pipe and clean welds." },
      { process: "GMAW (MIG)", note: "Used on thicker parts with pulsed spray." },
      { process: "SMAW (Stick)", note: "Common for repairs and pipe work." },
    ],
    fillerMetals: [
      { name: "ERNiCu-7 (GTAW / GMAW)", note: "Standard matching filler for Monel 400." },
      { name: "ENiCu-7 (SMAW)", note: "Standard stick electrode for Monel 400." },
    ],
    settings: [
      { process: "GTAW (DCEN), ERNiCu-7, 1/16 in (1.6 mm) rod, sheet about 1/8 in (3 mm)", amperage: "65 to 105 A", voltage: "Set by arc length", gas: "100% argon, 15 to 20 cfh", note: "General starting point only. Keep heat input low." },
      { process: "SMAW, ENiCu-7, 3/32 in (2.4 mm)", amperage: "60 to 90 A", voltage: "Set by arc length", gas: "None", note: "General starting point only. Use DCEP unless the electrode maker says otherwise." },
    ],
    preheat: [
      "No preheat is normally needed. Some procedures ask for a warm part.",
      "Keep interpass temperature below about 250 F (120 C) as a common starting point.",
      "Clean the joint well. Remove oil, grease, paint and sulfur-bearing compounds.",
    ],
    postWeld: [
      "No post-weld heat treatment is usually needed.",
      "Clean the weld. Remove heat tint by pickling or wire brushing with a clean stainless brush.",
      "Flush piping and check for leaks as the job requires.",
    ],
    defects: [
      { defect: "Hot cracking", cause: "High heat input or contamination from sulfur, lead or phosphorus.", fix: "Keep heat input low, clean the joint and use the right filler." },
      { defect: "Porosity", cause: "Oil, moisture or dirt.", fix: "Clean the joint and use dry filler." },
      { defect: "Loss of corrosion resistance", cause: "Heat tint left on the weld or iron contamination.", fix: "Pickle the weld and use stainless tools kept for Monel only." },
    ],
    safety: [
      "Fume contains nickel and copper. Use extraction, ventilation or a supplied-air respirator.",
      "Monel is magnetic and can spark. Keep flammable material away from grinding.",
      "Pipes that carried seawater or chemicals must be cleaned and purged before hot work.",
    ],
  },
];
