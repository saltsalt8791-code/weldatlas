import type { Alloy } from "../types";

export const STAINLESS_STEEL: Alloy[] = [
  {
    slug: "304-304l-stainless",
    name: "304 / 304L stainless steel",
    family: "stainless-steel",
    alsoKnownAs: ["18-8 stainless", "AISI 304", "UNS S30400", "304L", "1.4301"],
    summary:
      "The most common austenitic stainless steel. It has about 18% chromium and 8% nickel, which gives it good corrosion resistance and good weldability. The low-carbon 304L grade is less likely to lose corrosion resistance near welds.",
    commonUses: [
      "Food and dairy equipment, sinks and benches",
      "Tanks, hoppers and process piping",
      "Kitchen and architectural trim",
      "General corrosion-resistant fabrication",
    ],
    processes: [
      { process: "GTAW (TIG)", note: "Great control of heat input. Used on thin sheet, tubing and sanitary work. Back-purge pipe when possible." },
      { process: "GMAW (MIG)", note: "Good for thicker plate. Use a tri-mix gas and keep heat input under control. Short-circuit transfer is not ideal for stainless." },
      { process: "SMAW (Stick)", note: "Common for repairs and field work. Use stainless electrodes kept dry." },
      { process: "FCAW (Flux-cored)", note: "Used on thick plate in some shops." },
      { process: "SAW (Submerged arc)", note: "For thick plate and long welds." },
    ],
    fillerMetals: [
      { name: "ER308L / ER308LSi (GTAW / GMAW)", note: "Matches 304 and 304L. The L means low carbon." },
      { name: "E308L-16 or E308L-17 (SMAW)", note: "Stick electrode for 304. Keep it dry." },
      { name: "ER347 (GTAW / GMAW)", note: "Used for higher-temperature service where the procedure calls for it." },
    ],
    settings: [
      { process: "GTAW, ER308L, 1/16 in (1.6 mm) rod, sheet about 1/8 in (3 mm)", amperage: "60 to 100 A", voltage: "Set by arc length", gas: "100% argon, 10 to 15 cfh; back purge 5 to 10 cfh when possible", note: "General starting point only. Lighter sheet needs less current." },
      { process: "SMAW, E308L-16, 3/32 in (2.4 mm)", amperage: "60 to 95 A", voltage: "Set by arc length", gas: "None", note: "General starting point only. Use DCEP unless the electrode maker says otherwise." },
      { process: "GMAW, ER308LSi, 0.035 in (0.9 mm) wire, spray or pulsed spray", amperage: "140 to 200 A", voltage: "24 to 28 V", gas: "Tri-mix: about 90% He / 7.5% Ar / 2.5% CO2, 25 to 35 cfh", note: "General starting point only, for plate about 1/4 in (6 mm) and up." },
    ],
    preheat: [
      "Preheat is usually not needed and is often avoided.",
      "Keep the interpass temperature below about 300 F (150 C) as a common starting point. Too much heat can reduce corrosion resistance near the weld.",
      "Make sure the joint is clean and dry. Remove oil, grease and paint.",
    ],
    postWeld: [
      "Clean the weld. Remove heat tint (discoloration) and restore the passive layer.",
      "Pickling paste or a pickling solution, then passivation, is common on sanitary and architectural work. Follow the product instructions.",
      "Stress relief is not usually done on 304 because it can reduce corrosion resistance. Follow the procedure if it is required.",
    ],
    defects: [
      { defect: "Heat tint (dark discoloration)", cause: "Too much heat or oxygen reaching the hot metal.", fix: "Use less heat input, purge the back of the joint and clean up after welding." },
      { defect: "Sensitization (corrosion near the weld)", cause: "Chromium carbides form in the heat-affected zone when 304 is held in a certain temperature range.", fix: "Use 304L or low heat input. Keep interpass temperature low." },
      { defect: "Hot cracking", cause: "Poor filler choice or a very restrained joint.", fix: "Use the correct 308L filler and a good weld sequence." },
      { defect: "Porosity", cause: "Oil, grease, moisture or poor shielding gas coverage.", fix: "Degrease the joint, check gas flow and shield the weld from drafts." },
    ],
    safety: [
      "Stainless fume contains chromium, including hexavalent chromium, and nickel. Both are harmful to breathe. Use local extraction, good ventilation or a supplied-air respirator.",
      "Pickling paste is a strong acid. Wear acid-resistant gloves, eye protection and follow the safety data sheet.",
      "Hot stainless stays hot for a while. Handle with care.",
      "Protect adjacent surfaces from spatter. Stainless spatter can rust later.",
    ],
  },
  {
    slug: "316-316l-stainless",
    name: "316 / 316L stainless steel",
    family: "stainless-steel",
    alsoKnownAs: ["AISI 316", "UNS S31600", "316L", "1.4404", "marine grade stainless"],
    summary:
      "An austenitic stainless steel like 304, but with molybdenum added. The molybdenum gives better resistance to chlorides (salt) and to many chemicals. 316L is the low-carbon grade, which welds better.",
    commonUses: [
      "Chemical and pharmaceutical process equipment",
      "Marine hardware and coastal structures",
      "Food processing with salt or acids",
      "Medical and laboratory equipment",
    ],
    processes: [
      { process: "GTAW (TIG)", note: "Common for tubing and sanitary work. Back-purge when possible." },
      { process: "GMAW (MIG)", note: "Good for plate with a tri-mix gas and controlled heat input." },
      { process: "SMAW (Stick)", note: "Common for repairs and pipe work." },
      { process: "FCAW (Flux-cored)", note: "Used on thick sections." },
    ],
    fillerMetals: [
      { name: "ER316L / ER316LSi (GTAW / GMAW)", note: "Matches 316 and 316L. Keeps the molybdenum content of the weld." },
      { name: "E316L-16 or E316L-17 (SMAW)", note: "Stick electrode for 316 and 316L." },
      { name: "ER308L", note: "Sometimes used for joints that are not exposed to chlorides. Use 316L filler where the molybdenum is needed for corrosion." },
    ],
    settings: [
      { process: "GTAW, ER316L, 1/16 in (1.6 mm) rod, sheet about 1/8 in (3 mm)", amperage: "60 to 100 A", voltage: "Set by arc length", gas: "100% argon, 10 to 15 cfh; back purge 5 to 10 cfh when possible", note: "General starting point only." },
      { process: "SMAW, E316L-16, 3/32 in (2.4 mm)", amperage: "60 to 95 A", voltage: "Set by arc length", gas: "None", note: "General starting point only." },
      { process: "GMAW, ER316LSi, 0.035 in (0.9 mm) wire", amperage: "140 to 200 A", voltage: "24 to 28 V", gas: "Tri-mix: about 90% He / 7.5% Ar / 2.5% CO2, 25 to 35 cfh", note: "General starting point only, for plate about 1/4 in (6 mm) and up." },
    ],
    preheat: [
      "Preheat is usually not needed. Avoid it unless the procedure asks for it.",
      "Keep interpass temperature below about 300 F (150 C) as a common starting point.",
      "Clean and degrease the joint. Remove iron particles from carbon steel tools.",
    ],
    postWeld: [
      "Remove heat tint by pickling. Passivate afterward to restore the surface.",
      "Do not use carbon steel wire brushes or grinding wheels that have been used on plain steel. Iron particles can cause rust spots.",
      "Stress relief is not usually done. Follow the procedure if required.",
    ],
    defects: [
      { defect: "Rust spots on the weld", cause: "Iron contamination from carbon steel brushes or tools, or a missing passive layer.", fix: "Use clean stainless tools and pickle and passivate the weld." },
      { defect: "Heat tint", cause: "Too much heat or oxygen at the hot metal.", fix: "Lower heat input, purge the back and clean after welding." },
      { defect: "Hot cracking", cause: "Wrong filler or high restraint.", fix: "Use 316L filler and a balanced weld sequence." },
      { defect: "Porosity", cause: "Contamination or poor gas coverage.", fix: "Clean the joint and check gas flow." },
    ],
    safety: [
      "Fume contains chromium (including hexavalent chromium) and nickel. Use extraction, ventilation or a supplied-air respirator.",
      "Pickling paste is a strong acid. Use gloves and eye protection and read the safety data sheet.",
      "Clean stainless with dedicated tools to avoid contamination.",
    ],
  },
  {
    slug: "409-stainless",
    name: "409 stainless steel (ferritic)",
    family: "stainless-steel",
    alsoKnownAs: ["AISI 409", "UNS S40900", "exhaust stainless", "1.4512"],
    summary:
      "A ferritic stainless steel with about 11% chromium and little nickel. It is much cheaper than 304 and resists hot exhaust gas. It is used a lot in car exhaust systems. It has low toughness and needs low heat input.",
    commonUses: [
      "Automotive exhaust pipes, mufflers and catalytic converter shells",
      "Heat shields and furnace parts",
      "Some agricultural and appliance parts",
    ],
    processes: [
      { process: "GTAW (TIG)", note: "Common for thin exhaust tubing. Good heat control." },
      { process: "GMAW (MIG)", note: "Common in exhaust shops. Pulsed or short-circuit on thin tube." },
      { process: "SMAW (Stick)", note: "Possible on thicker parts, but less common." },
    ],
    fillerMetals: [
      { name: "ER409Cb (GTAW / GMAW)", note: "Matching filler with niobium to stabilize the weld." },
      { name: "ER308L (GTAW / GMAW)", note: "Often used in exhaust repair shops for its toughness. The weld has a different expansion rate from 409. Check what the job requires." },
      { name: "ER430 (GTAW / GMAW)", note: "Ferritic filler sometimes used where a closer match is wanted." },
    ],
    settings: [
      { process: "GTAW, ER409Cb or ER308L, 1/16 in (1.6 mm) rod, tube about 0.06 in (1.5 mm) wall", amperage: "45 to 80 A", voltage: "Set by arc length", gas: "100% argon, 10 to 15 cfh", note: "General starting point only. Thin exhaust tube needs low current." },
      { process: "GMAW, short-circuit, 0.023 to 0.030 in (0.6 to 0.8 mm) wire", amperage: "70 to 110 A", voltage: "16 to 19 V", gas: "C25 or tri-mix for stainless, 15 to 20 cfh", note: "General starting point only. Use short welds to limit heat." },
    ],
    preheat: [
      "Usually none. Some procedures limit preheat to keep toughness.",
      "Keep the part cool. Skip-weld or stagger welds on thin tube.",
      "Clean oil and coatings from the joint.",
    ],
    postWeld: [
      "No post-weld heat treatment is usually needed. Avoid heating the part more than necessary.",
      "Clean the weld. Pickling can help remove heat tint.",
      "Ferritic stainless can crack if it is cooled too fast under restraint. Let it cool in air.",
    ],
    defects: [
      { defect: "Cracking in the weld or heat-affected zone", cause: "Excessive heat input, big welds or high restraint with a low-toughness metal.", fix: "Use low current, small stringer beads and short welds. Let the part cool between welds." },
      { defect: "Grain growth and low toughness", cause: "Too much heat for too long.", fix: "Keep heat input low and travel at a steady speed." },
      { defect: "Burn-through on thin tube", cause: "Too many amps or slow travel.", fix: "Lower the current and use a faster travel speed." },
    ],
    safety: [
      "Exhaust parts may have oil, soot or coatings that must be cleaned before welding.",
      "Stainless fume contains chromium. Use ventilation or extraction.",
      "Wear eye and ear protection when cutting and grinding exhaust parts.",
    ],
  },
  {
    slug: "2205-duplex-stainless",
    name: "2205 duplex stainless steel",
    family: "stainless-steel",
    alsoKnownAs: ["UNS S32205", "S31803", "duplex 2205", "1.4462"],
    summary:
      "A duplex stainless steel with roughly equal parts ferrite and austenite. It has high strength and very good resistance to chloride stress corrosion cracking. It needs careful control of heat input to keep its properties.",
    commonUses: [
      "Chemical process tanks and piping",
      "Offshore and marine structures",
      "Desalination plants and water systems",
      "Pulp and paper equipment",
    ],
    processes: [
      { process: "GTAW (TIG)", note: "Common for pipe roots and thin parts. Use a purge on pipe." },
      { process: "GMAW (MIG)", note: "Common for plate with pulsed spray." },
      { process: "SMAW (Stick)", note: "Common for pipe and repairs." },
      { process: "FCAW (Flux-cored)", note: "Used on thick parts with an approved procedure." },
    ],
    fillerMetals: [
      { name: "ER2209 (GTAW / GMAW)", note: "Standard matching filler. It keeps the balance of ferrite and austenite." },
      { name: "E2209-16 or E2209-17 (SMAW)", note: "Standard stick electrode for 2205." },
    ],
    settings: [
      { process: "GTAW, ER2209, 1/16 in (1.6 mm) rod, sheet about 1/8 in (3 mm)", amperage: "70 to 110 A", voltage: "Set by arc length", gas: "100% argon, 10 to 15 cfh; back purge where possible", note: "General starting point only." },
      { process: "SMAW, E2209-16, 3/32 in (2.4 mm)", amperage: "70 to 105 A", voltage: "Set by arc length", gas: "None", note: "General starting point only." },
      { process: "GMAW, ER2209, 0.035 in (0.9 mm) wire, pulsed spray", amperage: "140 to 200 A", voltage: "24 to 28 V", gas: "Tri-mix with low CO2 (about 2.5% or less), 25 to 35 cfh", note: "General starting point only. Keep heat input in the range the procedure gives." },
    ],
    preheat: [
      "Preheat is normally not needed and is often not allowed. Follow the procedure.",
      "Control heat input. Too much heat input can form unwanted phases and reduce corrosion resistance and toughness.",
      "Keep interpass temperature below about 300 F (150 C) as a common starting point.",
    ],
    postWeld: [
      "Post-weld heat treatment is generally not done on 2205. It can form harmful phases. Follow the procedure.",
      "Clean and pickle the weld to restore corrosion resistance.",
      "Remove all heat tint and iron contamination.",
    ],
    defects: [
      { defect: "Loss of corrosion resistance", cause: "Too much heat input or the wrong filler.", fix: "Use ER2209, keep heat input in the procedure range and pickle afterward." },
      { defect: "Cracking", cause: "Hydrogen from damp electrodes or contamination, or high restraint.", fix: "Use dry electrodes, clean the joint and follow the weld sequence." },
      { defect: "Porosity", cause: "Contamination or poor purging.", fix: "Clean the joint and purge the back of the pipe." },
    ],
    safety: [
      "Fume contains chromium and nickel. Use extraction or a supplied-air respirator.",
      "Pickling acids are corrosive. Wear gloves and eye protection and read the safety data sheet.",
      "Duplex steel is strong and springy. Support parts safely during fit-up.",
    ],
  },
];
