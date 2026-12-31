import type { Alloy } from "../types";

export const CARBON_STEEL: Alloy[] = [
  {
    slug: "mild-carbon-steel",
    name: "Mild carbon steel (A36 / S275 / 1018)",
    family: "carbon-steel",
    alsoKnownAs: ["A36", "S275", "AISI 1018", "low-carbon steel", "mild steel"],
    summary:
      "Low-carbon steel with about 0.15 to 0.25% carbon. It is the most common welding steel. It is easy to weld, bends well and takes filler metal readily. It is not very strong compared with alloy steel, so it is used for general work.",
    commonUses: [
      "Structural frames, brackets and base plates",
      "Trailers, gates, railings and general fabrication",
      "Pipe supports and machine guards",
      "Repair work on everyday steel parts",
    ],
    processes: [
      { process: "GMAW (MIG)", note: "Fast and clean for short runs and thin sheet. Short-circuit transfer for thin metal, spray or pulsed spray for thicker plate." },
      { process: "FCAW (Flux-cored)", note: "High deposition for thick plate and outdoor work. Good for structural welds." },
      { process: "SMAW (Stick)", note: "Good for field work and windy sites. E7018 for structural work, E6010 or E6011 for dirty or rusty steel." },
      { process: "GTAW (TIG)", note: "Clean, precise welds on thin wall tubing and small parts. Slower than MIG." },
      { process: "SAW (Submerged arc)", note: "For long straight welds on thick plate in the shop." },
    ],
    fillerMetals: [
      { name: "ER70S-6 (GMAW)", note: "The usual MIG wire. It has silicon and manganese that help with mill scale." },
      { name: "E7018 (SMAW)", note: "Low-hydrogen electrode for structural and high-quality welds. Keep it dry." },
      { name: "E6010 / E6011 (SMAW)", note: "Deep-penetrating electrode for roots, dirty steel and field repairs." },
      { name: "E71T-1 (FCAW)", note: "Common flux-cored wire for general fabrication." },
      { name: "ER70S-2 / ER70S-6 (GTAW)", note: "Bare rod for TIG welding." },
    ],
    settings: [
      { process: "GMAW (MIG), short-circuit, 0.030 in (0.8 mm) wire", amperage: "120 to 170 A", voltage: "17 to 20 V", gas: "C25 (75% argon / 25% CO2) or 100% CO2, 15 to 20 cfh", note: "General starting point only. Lighter wire and thinner metal need less current." },
      { process: "FCAW, E71T-1, 0.045 in (1.2 mm) wire", amperage: "160 to 220 A", voltage: "22 to 26 V", gas: "100% CO2 or C25, 20 to 25 cfh", note: "General starting point only. Check the wire maker's table for your thickness." },
      { process: "SMAW, E7018, 1/8 in (3.2 mm)", amperage: "90 to 130 A", voltage: "Set by arc length (about 22 to 26 V)", gas: "None", note: "General starting point only. Use the maker's range on the electrode pack." },
      { process: "GTAW, ER70S-6, 1/16 in (1.6 mm) rod", amperage: "90 to 130 A", voltage: "Set by arc length", gas: "100% argon, 10 to 15 cfh", note: "General starting point only, for steel about 1/8 in (3 mm) thick." },
    ],
    preheat: [
      "Usually none for material under about 1 in (25 mm) thick at normal shop temperature.",
      "For thick sections, cold weather or high restraint, a preheat of about 150 to 400 F (65 to 200 C) is a common starting point. Follow the procedure for the job.",
      "Warm, dry steel welds better. Remove ice, standing water, rust, oil and paint from the joint area.",
    ],
    postWeld: [
      "No heat treatment is usually needed for A36 work.",
      "Stress relief at about 1100 to 1250 F (595 to 675 C) is used for thick or highly restrained parts when the procedure calls for it.",
      "Let the weld cool slowly in still air. Do not quench with water.",
    ],
    defects: [
      { defect: "Porosity (gas bubbles)", cause: "Oil, rust, paint or moisture on the steel, or a gas problem on MIG.", fix: "Clean and dry the joint. Check gas flow and shielding for MIG." },
      { defect: "Undercut", cause: "Too many amps, a long arc or fast travel.", fix: "Lower the current, shorten the arc and slow down." },
      { defect: "Lack of fusion", cause: "Too little heat, or fast travel that leaves the edges cold.", fix: "Raise the current a little, slow down and aim at the joint line." },
      { defect: "Spatter", cause: "CO2-rich gas, a long arc or a short-circuit MIG setup on thick metal.", fix: "Use the right gas mix and settings. Use anti-spatter spray where allowed." },
      { defect: "Cracking", cause: "High restraint, small welds with high carbon steel, or hydrogen from damp electrodes.", fix: "Use dry low-hydrogen electrodes, preheat thick parts and follow the weld sequence." },
    ],
    safety: [
      "Mild steel fume contains manganese and iron. Weld with good ventilation or extraction.",
      "Remove galvanized (zinc) coating before welding. Zinc fume causes metal fume fever. Wear a respirator if you cannot remove it all.",
      "Wear a welding helmet with the right shade, a leather jacket and gloves. Protect others from arc flash.",
      "Get a hot work permit where one is required, and keep a fire extinguisher nearby.",
    ],
  },
  {
    slug: "a516-grade-70",
    name: "A516 Grade 70 (pressure vessel steel)",
    family: "carbon-steel",
    alsoKnownAs: ["SA-516 Gr 70", "A516-70", "P355GH"],
    summary:
      "A carbon-manganese steel plate made for pressure vessels. It has good strength and toughness. It is often welded with low-hydrogen processes and strict procedures.",
    commonUses: [
      "Pressure vessels and air receivers",
      "Storage tanks and boilers",
      "Process piping components and flanges",
    ],
    processes: [
      { process: "SMAW (Stick)", note: "Common for vessel seams and repairs. Use low-hydrogen E7018 kept in a hot box or oven." },
      { process: "SAW (Submerged arc)", note: "For long straight seams on thick plate." },
      { process: "FCAW (Flux-cored)", note: "Used in shop fabrication with an approved procedure." },
      { process: "GMAW (MIG)", note: "Used on thinner sections with an approved procedure." },
    ],
    fillerMetals: [
      { name: "E7018 (SMAW)", note: "Standard low-hydrogen electrode for this steel." },
      { name: "ER70S-6 or ER70S-3 (GMAW / SAW)", note: "Matching solid wire for MIG and submerged arc." },
      { name: "E71T-1 (FCAW)", note: "Common flux-cored wire. Use it only under an approved procedure." },
    ],
    settings: [
      { process: "SMAW, E7018, 1/8 in (3.2 mm)", amperage: "100 to 140 A", voltage: "Set by arc length", gas: "None", note: "General starting point only. Pressure work must follow the qualified welding procedure." },
      { process: "SMAW, E7018, 3/16 in (4.8 mm)", amperage: "140 to 190 A", voltage: "Set by arc length", gas: "None", note: "General starting point only, for thicker plate." },
      { process: "GMAW, ER70S-6, 0.035 in (0.9 mm) wire", amperage: "140 to 190 A", voltage: "20 to 24 V", gas: "C25 or 100% CO2, 20 to 25 cfh", note: "General starting point only, for spray or pulsed spray on plate." },
    ],
    preheat: [
      "Follow the job's welding procedure. Preheat needs depend on thickness, heat input and code.",
      "Many procedures ask for a minimum preheat of about 100 to 200 F (40 to 95 C) on thicker plate or cold steel.",
      "Preheat and dry the joint area if the steel is wet or cold.",
    ],
    postWeld: [
      "Post-weld heat treatment (PWHT) is often required for thick plate or certain service. Follow the procedure.",
      "Where PWHT is not required, let the weld cool slowly and keep it dry.",
      "Low-hydrogen electrodes must be stored dry and kept in a holding oven after opening.",
    ],
    defects: [
      { defect: "Hydrogen cracking (underbead cracking)", cause: "Damp electrodes, a wet joint, high restraint or no preheat on thick plate.", fix: "Use dry low-hydrogen electrodes, preheat per procedure and slow cooling." },
      { defect: "Lack of fusion", cause: "Low heat input or poor angle.", fix: "Use the procedure settings and aim the arc at the joint face." },
      { defect: "Porosity", cause: "Moisture, rust or contamination in the joint.", fix: "Clean and dry the joint before welding." },
    ],
    safety: [
      "Pressure vessel work must be done by qualified welders to a qualified procedure. This app gives general guidance only.",
      "Weld fume can contain manganese. Use good ventilation or fume extraction.",
      "Follow all hot work and confined space rules for vessel work.",
    ],
  },
  {
    slug: "aisi-1045",
    name: "Medium carbon steel (AISI 1045 / C45)",
    family: "carbon-steel",
    alsoKnownAs: ["1045", "C45", "S45C", "medium carbon steel"],
    summary:
      "Carbon steel with about 0.45% carbon. It can be heat treated to be strong and wear resistant. It is harder to weld than mild steel because the weld area can form hard, crack-prone structure as it cools.",
    commonUses: [
      "Shafts, axles and gears",
      "Bolts, pins and machine parts",
      "Repair and build-up of worn parts",
    ],
    processes: [
      { process: "SMAW (Stick)", note: "Common for repairs. Use low-hydrogen electrodes and preheat." },
      { process: "GMAW (MIG)", note: "Possible on thin parts with preheat and an approved procedure." },
      { process: "GTAW (TIG)", note: "For small, clean repair welds." },
      { process: "FCAW (Flux-cored)", note: "Some shops use it on thick parts. Low hydrogen and preheat are important." },
    ],
    fillerMetals: [
      { name: "E7018 (SMAW)", note: "Common low-hydrogen choice. The weld is softer than the base metal but tough." },
      { name: "ER70S-6 (GMAW / GTAW)", note: "General filler for repairs that do not need matching strength." },
      { name: "ER80S-D2 or E8018-B2", note: "Used when higher weld strength is wanted. Follow the procedure." },
    ],
    settings: [
      { process: "SMAW, E7018, 1/8 in (3.2 mm)", amperage: "100 to 140 A", voltage: "Set by arc length", gas: "None", note: "General starting point only. Preheat is the key factor for this steel." },
      { process: "GTAW, ER70S-6, 1/16 in (1.6 mm) rod", amperage: "90 to 140 A", voltage: "Set by arc length", gas: "100% argon, 10 to 15 cfh", note: "General starting point only, for small parts." },
    ],
    preheat: [
      "Preheat is usually needed. A common starting range is about 400 to 700 F (200 to 370 C), depending on carbon and thickness.",
      "Preheat slowly and evenly. Check with a temperature stick or infrared thermometer.",
      "Keep the part warm between passes.",
    ],
    postWeld: [
      "Slow, controlled cooling is important. Wrap the part in an insulating blanket or place it in dry sand.",
      "A post-weld heat treatment such as stress relief at about 1100 to 1250 F (595 to 675 C) is often used when the procedure calls for it.",
      "Do not quench in water. Fast cooling can create hard, crack-prone areas.",
    ],
    defects: [
      { defect: "Cracking in the heat-affected zone", cause: "No preheat, fast cooling or hydrogen from damp electrodes.", fix: "Preheat, use dry low-hydrogen electrodes and cool slowly." },
      { defect: "Hard, brittle heat-affected zone", cause: "Fast cooling that forms martensite.", fix: "Preheat and slow cooling, or a post-weld heat treatment per procedure." },
      { defect: "Porosity", cause: "Oil or scale on the part.", fix: "Grind clean to bright metal before welding." },
    ],
    safety: [
      "Preheated parts are very hot. Use tongs, gloves and heat-resistant surfaces.",
      "Weld fume can contain manganese. Use ventilation.",
      "Keep quenching water away from hot parts and welding equipment.",
    ],
  },
  {
    slug: "4130-chromoly",
    name: "4130 chromoly steel",
    family: "carbon-steel",
    alsoKnownAs: ["AISI 4130", "Cr-Mo steel", "chromoly", "25CrMo4"],
    summary:
      "A low-alloy steel with chromium and molybdenum, about 0.30% carbon. It is strong and heat treatable. It is common in tubing for roll cages, frames and aircraft. It needs careful preheat and, in some cases, post-weld heat treatment.",
    commonUses: [
      "Roll cages and race car chassis tubing",
      "Bicycle and motorcycle frames",
      "Aircraft tubular structures",
      "High-strength brackets and shafts",
    ],
    processes: [
      { process: "GTAW (TIG)", note: "The usual choice for thin-wall tubing. Gives clean, precise welds with good control of heat input." },
      { process: "GMAW (MIG)", note: "Used in some shops on thicker parts. Use the right wire and keep heat input under control." },
      { process: "SMAW (Stick)", note: "Used on thicker sections with low-hydrogen electrodes and preheat." },
    ],
    fillerMetals: [
      { name: "ER80S-D2 (GTAW / GMAW)", note: "The common filler for 4130 tubing. It gives a weld stronger than ER70S-6." },
      { name: "E8018-B2 (SMAW)", note: "Low-hydrogen electrode for stick welding thicker parts." },
      { name: "ER70S-6", note: "Some builders use it on mild, non-heat-treated parts. It gives a lower-strength weld. Check the design." },
    ],
    settings: [
      { process: "GTAW, ER80S-D2, 1/16 in (1.6 mm) rod, tubing about 0.065 in (1.6 mm) wall", amperage: "70 to 110 A", voltage: "Set by arc length", gas: "100% argon, 10 to 15 cfh", note: "General starting point only. Use a sharp tungsten and a tight arc." },
      { process: "SMAW, E8018-B2, 3/32 in (2.4 mm)", amperage: "70 to 110 A", voltage: "Set by arc length", gas: "None", note: "General starting point only, for thicker parts with preheat." },
    ],
    preheat: [
      "Preheat is common on 4130, even on thin tubing. A starting point for thin-wall tubing is about 300 to 400 F (150 to 200 C).",
      "Thicker sections need more preheat. Follow the procedure for the job.",
      "Heat slowly and evenly with a torch. Do not overheat one spot.",
    ],
    postWeld: [
      "Thin-wall tubing (under about 0.25 in / 6 mm) often needs no post-weld heat treatment if the design allows the heat-affected zone to stay hard. Check the design and procedure.",
      "Thicker sections or highly restrained parts often need stress relief at about 1100 to 1200 F (595 to 650 C).",
      "Let the part cool slowly. Do not quench.",
    ],
    defects: [
      { defect: "Cracking in the heat-affected zone", cause: "No preheat, fast cooling or high restraint.", fix: "Preheat, cool slowly and follow the weld sequence." },
      { defect: "Hard, brittle weld area", cause: "Fast cooling and a filler that is too different from the base metal.", fix: "Use the specified filler, preheat and post-weld heat treatment when required." },
      { defect: "Lack of fusion at the tube root", cause: "Low current or poor fit-up.", fix: "Improve fit-up, raise the current a little and keep a tight arc." },
    ],
    safety: [
      "4130 fume contains chromium. Use good ventilation or a supplied-air respirator where needed.",
      "Preheated tubing is hot. Handle with gloves and supports.",
      "Follow the roll cage or airframe rules for your sport or authority. This app gives general guidance only.",
    ],
  },
];
