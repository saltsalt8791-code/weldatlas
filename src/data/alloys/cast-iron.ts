import type { Alloy } from "../types";

export const CAST_IRON: Alloy[] = [
  {
    slug: "grey-cast-iron",
    name: "Grey cast iron (A48 / GG25)",
    family: "cast-iron",
    alsoKnownAs: ["gray iron", "grey iron", "cast iron", "A48 Class 30", "GG25", "EN-GJL-250"],
    summary:
      "Cast iron with flake graphite and high carbon (usually over 3%). It is strong in compression and good at damping vibration, but brittle. Welding it is a repair job. Fast cooling forms a very hard, crack-prone zone next to the weld, so low heat input, nickel filler and slow cooling are key.",
    commonUses: [
      "Engine blocks and cylinder heads",
      "Machine bases and frames",
      "Pump housings and valve bodies",
      "Stove parts, manhole covers and older castings",
    ],
    processes: [
      { process: "SMAW (Stick)", note: "The most common repair method. Use nickel-based electrodes made for cast iron." },
      { process: "GTAW (TIG)", note: "Used for small, clean repairs with nickel-based bare rod. Good heat control." },
      { process: "Oxy-fuel", note: "Bronze welding or brazing with flux is a common repair method that avoids melting the cast iron." },
      { process: "FCAW (Flux-cored)", note: "Flux-cored nickel wires exist. Less common. Check with the supplier." },
    ],
    fillerMetals: [
      { name: "ENi-Cl (SMAW)", note: "Near-pure nickel electrode for cast iron. Easy to machine and good for thin sections and crack-sensitive parts." },
      { name: "ENiFe-Cl (SMAW)", note: "Nickel-iron electrode. Stronger and cheaper than ENi-Cl, but a little harder to machine." },
      { name: "Nickel-based bare rod (GTAW)", note: "Used for TIG repair of cast iron. Ask your supplier for a cast-iron TIG rod." },
      { name: "Bronze rod with flux (Oxy-fuel)", note: "For bronze welding (brazing) repairs. The base metal is not melted." },
    ],
    settings: [
      { process: "SMAW, ENi-Cl, 3/32 in (2.4 mm)", amperage: "50 to 85 A", voltage: "Set by arc length", gas: "None", note: "General starting point only. Use short stringer beads and let the part cool between beads. Use the low end of the maker's range." },
      { process: "SMAW, ENi-Cl, 1/8 in (3.2 mm)", amperage: "70 to 110 A", voltage: "Set by arc length", gas: "None", note: "General starting point only, for thicker sections." },
      { process: "GTAW (DCEN), nickel-based rod, 1/16 in (1.6 mm)", amperage: "40 to 80 A", voltage: "Set by arc length", gas: "100% argon, 10 to 15 cfh", note: "General starting point only. Keep the heat input very low." },
    ],
    preheat: [
      "Large or complex castings are often preheated slowly and evenly to about 400 to 600 F (200 to 315 C). Service temperature must not be too high: some guidance limits preheat to avoid graphitization and cracking.",
      "Small, simple repairs can be done cold with low heat input and peening. Ask for the procedure for the part.",
      "Clean the part first. Cast iron is porous and holds oil. Heat it gently to burn out oil, or use a degreaser. Grind the area to bright metal.",
    ],
    postWeld: [
      "Cool slowly. Cover the part with an insulating blanket, dry sand or lime, or leave it in a warm oven that cools slowly.",
      "Peen each pass with a ball-peen hammer while it cools to reduce stress. Wear eye protection.",
      "Do not quench. Do not let cold air blow on the part.",
      "Machining after repair is possible, but the weld and heat-affected zone will be harder than the casting.",
    ],
    defects: [
      { defect: "Cracking in the heat-affected zone", cause: "Fast cooling forms a very hard, brittle layer (white iron) next to the weld.", fix: "Use low current, short beads, peening and slow cooling. Preheat large parts." },
      { defect: "Cracking in the weld", cause: "High restraint or a weld that is too big.", fix: "Use short beads, peen each pass and let the part cool between welds." },
      { defect: "Porosity and blowholes", cause: "Oil and gas trapped in the porous casting.", fix: "Clean and heat the part gently to drive out oil. Grind open the area before welding." },
      { defect: "Hard spots", cause: "Cast iron melted into the weld pool.", fix: "Use low current and a technique that does not melt too much base metal. Nickel filler helps." },
    ],
    safety: [
      "Cast iron repairs often release carbon monoxide and other fume. Use good ventilation.",
      "Grinding cast iron gives off fine dust that contains graphite and silica. Wear a dust mask and eye protection.",
      "Old castings can hold oil that catches fire. Clean and check before welding.",
      "Preheated castings are very hot and heavy. Use proper lifting and heat-resistant gloves.",
    ],
  },
  {
    slug: "ductile-iron",
    name: "Ductile iron (60-40-18 / 65-45-12)",
    family: "cast-iron",
    alsoKnownAs: ["nodular iron", "spheroidal graphite iron", "ductile cast iron", "SG iron", "EN-GJS-400-18"],
    summary:
      "Cast iron with graphite in round nodules instead of flakes. This makes it much stronger and more ductile than grey cast iron. It is more weldable, but repairs still need nickel filler, controlled heat and slow cooling.",
    commonUses: [
      "Water and sewer pipes and fittings",
      "Crankshafts, camshafts and gears",
      "Heavy equipment housings and brackets",
      "Wind turbine and machine parts",
    ],
    processes: [
      { process: "SMAW (Stick)", note: "The most common repair method. Nickel-iron electrodes are usual." },
      { process: "GTAW (TIG)", note: "Good for small, clean repairs with nickel-based bare rod." },
      { process: "Oxy-fuel", note: "Bronze welding can be used for some repairs." },
      { process: "FCAW (Flux-cored)", note: "Flux-cored nickel wires exist. Less common." },
    ],
    fillerMetals: [
      { name: "ENiFe-Cl (SMAW)", note: "The most common electrode for ductile iron. Stronger than pure nickel and less costly." },
      { name: "ENi-Cl (SMAW)", note: "Pure nickel electrode. Good for machinable welds and thin sections." },
      { name: "Nickel-based bare rod (GTAW)", note: "Ask your supplier for a TIG rod for cast iron." },
    ],
    settings: [
      { process: "SMAW, ENiFe-Cl, 3/32 in (2.4 mm)", amperage: "60 to 95 A", voltage: "Set by arc length", gas: "None", note: "General starting point only. Use short beads and let the part cool between beads." },
      { process: "SMAW, ENiFe-Cl, 1/8 in (3.2 mm)", amperage: "80 to 120 A", voltage: "Set by arc length", gas: "None", note: "General starting point only, for thicker sections." },
      { process: "GTAW (DCEN), nickel-based rod, 1/16 in (1.6 mm)", amperage: "40 to 80 A", voltage: "Set by arc length", gas: "100% argon, 10 to 15 cfh", note: "General starting point only. Keep heat input very low." },
    ],
    preheat: [
      "Preheat is common on ductile iron repairs. A starting range is about 300 to 600 F (150 to 315 C), depending on the part and the procedure.",
      "Clean and degrease the part. Cast iron is porous and holds oil. Grind the repair area to bright metal.",
      "Heat slowly and evenly. Avoid hot spots.",
    ],
    postWeld: [
      "Cool slowly. Cover the part with an insulating blanket or place it in dry sand.",
      "Peen each pass while it cools to reduce stress. Wear eye protection.",
      "Do not quench. Fast cooling can form hard, crack-prone areas in the heat-affected zone.",
      "A post-weld heat treatment may be used on some parts. Follow the procedure.",
    ],
    defects: [
      { defect: "Cracking in the heat-affected zone", cause: "Fast cooling or too much heat input.", fix: "Preheat, use short beads and cool slowly." },
      { defect: "Hard zone next to the weld", cause: "Martensite forming from fast cooling.", fix: "Control cooling and follow the procedure. Machining may need carbide tools." },
      { defect: "Porosity", cause: "Oil, gas or dirt in a porous casting.", fix: "Clean and heat gently to drive out oil. Grind open the area." },
      { defect: "Cracking in the weld", cause: "High restraint or a weld that is too large.", fix: "Use short beads, peen each pass and let the part cool between welds." },
    ],
    safety: [
      "Cast iron repairs release carbon monoxide and other fume. Use good ventilation.",
      "Grinding dust is harmful. Wear a dust mask and eye protection.",
      "Preheated parts are very hot and heavy. Use proper lifting and heat-resistant gloves.",
      "Clean old parts that held oil or fuel before any hot work.",
    ],
  },
];
