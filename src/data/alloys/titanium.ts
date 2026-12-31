import type { Alloy } from "../types";

export const TITANIUM: Alloy[] = [
  {
    slug: "titanium-grade-2",
    name: "Titanium Grade 2 (commercially pure)",
    family: "titanium",
    alsoKnownAs: ["Grade 2 titanium", "Ti Gr 2", "UNS R50400", "CP titanium"],
    summary:
      "Commercially pure titanium with good strength, low weight and excellent corrosion resistance. It welds well when the hot metal is fully shielded from air. Oxygen, nitrogen and hydrogen at welding heat make the weld hard and brittle.",
    commonUses: [
      "Chemical tanks, piping and heat exchangers",
      "Desalination and seawater equipment",
      "Medical and dental parts",
      "Marine and aerospace components",
    ],
    processes: [
      { process: "GTAW (TIG)", note: "The main process. Needs a trailing shield and a back purge so the hot metal never sees air." },
      { process: "GMAW (MIG)", note: "Only possible inside a full inert-atmosphere chamber. Not for open shop work." },
      { process: "SMAW (Stick)", note: "Not used on titanium." },
    ],
    fillerMetals: [
      { name: "ERTi-2 (GTAW)", note: "Commercially pure matching filler. Good ductility." },
      { name: "ERTi-1 (GTAW)", note: "Lower-strength, softer pure filler. Used where formability matters." },
    ],
    settings: [
      { process: "GTAW (DCEN), ERTi-2, 1/16 in (1.6 mm) rod, sheet about 0.06 in (1.5 mm)", amperage: "60 to 100 A", voltage: "Set by arc length", gas: "Pure argon (99.99% or better), torch 15 to 20 cfh, trailing shield 25 to 40 cfh, back purge 10 to 20 cfh", note: "General starting point only. Lighter sheet needs less current. Shield gas flow matters more than current here." },
    ],
    preheat: [
      "Never preheat. Preheat adds oxygen and nitrogen pickup.",
      "Weld in a clean, draft-free area. Wind blows the shielding gas away.",
      "Clean with a dedicated stainless brush and a solvent made for titanium. Do not use steel wool or carbon steel tools. Some cleaning chemicals, such as chlorinated solvents, are not allowed on titanium.",
    ],
    postWeld: [
      "No post-weld heat treatment is usually needed for Grade 2.",
      "Keep the purge and trailing shield on until the weld is cool. A useful guide: the weld must be cool enough that it no longer glows.",
      "No heat tint cleaning is a substitute for good shielding. If the weld turned blue, purple or grey, it was overheated or under-shielded.",
    ],
    defects: [
      { defect: "Embrittlement (hard, brittle weld)", cause: "Air reaching the hot metal. Oxygen and nitrogen dissolve into the weld.", fix: "Improve the trailing shield, back purge and draft control. Weld only with a straw or light gold color." },
      { defect: "Porosity", cause: "Oil, moisture, fingerprints or dirt on the joint or filler.", fix: "Degrease, wear clean gloves and brush the joint right before welding." },
      { defect: "Iron contamination (rust spots)", cause: "Carbon steel brushes, clamps or tools touching the hot metal.", fix: "Use titanium-only tools and clean clamps." },
      { defect: "Contaminated weld color", cause: "Too much heat, too little gas or a nozzle that is too small.", fix: "Lower the current, increase the shield gas and use a larger nozzle and trailing shield." },
    ],
    safety: [
      "Titanium fume and grinding dust can be harmful. Use ventilation.",
      "Titanium chips and fine dust can catch fire. Keep them away from heat and sparks.",
      "Do not use chlorinated or fluorinated cleaning products on titanium. They can cause cracking and give off harmful fume.",
      "The weld stays hot for a while. Keep shields in place and handle with clean tools.",
    ],
  },
  {
    slug: "titanium-grade-5",
    name: "Titanium Grade 5 (Ti-6Al-4V)",
    family: "titanium",
    alsoKnownAs: ["Ti-6Al-4V", "Grade 5 titanium", "Ti 6-4", "UNS R56400"],
    summary:
      "A titanium alloy with 6% aluminum and 4% vanadium. It is much stronger than pure titanium and is the most common titanium alloy. It welds like pure titanium but needs the same full inert shielding and more care with heat input.",
    commonUses: [
      "Aerospace structures and engine parts",
      "Medical implants and surgical tools",
      "Motorsport and high-strength lightweight parts",
      "Marine and defense components",
    ],
    processes: [
      { process: "GTAW (TIG)", note: "The main process. Needs a trailing shield and a back purge." },
      { process: "GMAW (MIG)", note: "Only inside a full inert-atmosphere chamber." },
      { process: "SMAW (Stick)", note: "Not used on titanium." },
    ],
    fillerMetals: [
      { name: "ERTi-5 (GTAW)", note: "Matching filler for Grade 5. Gives a strong weld." },
      { name: "ERTi-2 (GTAW)", note: "Softer pure filler. Sometimes used for repairs where ductility is more important than strength." },
    ],
    settings: [
      { process: "GTAW (DCEN), ERTi-5, 1/16 in (1.6 mm) rod, sheet about 0.06 in (1.5 mm)", amperage: "60 to 100 A", voltage: "Set by arc length", gas: "Pure argon (99.99% or better), torch 15 to 20 cfh, trailing shield 25 to 40 cfh, back purge 10 to 20 cfh", note: "General starting point only. Use low heat input and keep the arc tight." },
    ],
    preheat: [
      "Never preheat.",
      "Clean with a dedicated stainless brush and an approved titanium solvent. Wear clean, lint-free gloves.",
      "Weld in a draft-free area with a good trailing shield and back purge.",
    ],
    postWeld: [
      "Post-weld heat treatment is used for some aerospace and high-stress parts. Follow the procedure for the job.",
      "Keep the shielding gas on until the weld is cool.",
      "A straw or light gold color is fine. Blue, purple, grey or white means contamination.",
    ],
    defects: [
      { defect: "Embrittlement", cause: "Air reaching the hot metal. Aluminum and vanadium in the alloy make the weld even less forgiving.", fix: "Use a full trailing shield, back purge and draft control." },
      { defect: "Porosity", cause: "Oil, moisture or fingerprints.", fix: "Degrease and wear clean gloves. Use clean, dry filler." },
      { defect: "Cracking in thick sections", cause: "High restraint and a weld that is less ductile than the base metal.", fix: "Use the specified filler, preheat the part only if the procedure says so and follow the weld sequence." },
      { defect: "Weld color too dark", cause: "Too much heat or too little shielding.", fix: "Lower the current, increase gas flow and use a larger trailing shield." },
    ],
    safety: [
      "Titanium fume and grinding dust can be harmful. Use ventilation.",
      "Fine titanium dust can catch fire. It should be kept away from heat and sparks.",
      "Do not use chlorinated or fluorinated cleaning products on titanium.",
      "Handle hot parts with clean tools to avoid contamination and burns.",
    ],
  },
];
