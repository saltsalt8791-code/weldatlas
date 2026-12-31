import type { Alloy } from "../types";

export const COPPER_ALLOYS: Alloy[] = [
  {
    slug: "c11000-copper",
    name: "C11000 copper (electrolytic tough pitch)",
    family: "copper-alloys",
    alsoKnownAs: ["C110", "ETP copper", "110 copper", "pure copper"],
    summary:
      "Commercial pure copper with high electrical and thermal conductivity. It conducts heat away from the weld very fast, so it needs high current and often preheat. Oxygen in the metal can cause porosity if the filler is not deoxidized.",
    commonUses: [
      "Busbars, terminals and electrical connections",
      "Heat exchangers and heat sinks",
      "Roofing, gutters and architectural work",
      "Cooling plates and induction coils",
    ],
    processes: [
      { process: "GTAW (TIG)", note: "Common for clean, high-quality welds on copper. Use DCEN and often helium mixed with argon for thicker parts." },
      { process: "GMAW (MIG)", note: "Used on thick parts with high current and preheat. Spray transfer." },
      { process: "SMAW (Stick)", note: "Rare. Some copper electrodes exist but are not common." },
    ],
    fillerMetals: [
      { name: "ERCu (GTAW / GMAW)", note: "Deoxidized copper filler. Good for electrical conductivity. Best where the job needs high conductivity." },
      { name: "ERCuSi-A (GTAW / GMAW)", note: "Silicon bronze filler. Flows well, tolerates some contamination and gives a strong, ductile weld." },
      { name: "ERCuSn-A (GTAW / GMAW)", note: "Phosphor bronze filler. Used for some repair and wear work." },
    ],
    settings: [
      { process: "GTAW (DCEN), ERCu or ERCuSi-A, 1/16 to 3/32 in (1.6 to 2.4 mm) rod, plate about 1/8 in (3 mm)", amperage: "150 to 250 A", voltage: "Set by arc length", gas: "Pure argon, or a helium-rich mix (about 75% He / 25% Ar) for thicker parts, 15 to 25 cfh", note: "General starting point only. Copper needs much more current than steel of the same thickness. Preheating thick parts helps a lot." },
      { process: "GMAW (spray), ERCu, 0.035 in (0.9 mm) wire", amperage: "200 to 300 A", voltage: "26 to 30 V", gas: "Pure argon or argon-helium mix, 25 to 35 cfh", note: "General starting point only. Preheat thick parts." },
    ],
    preheat: [
      "Preheat is common on copper thicker than about 1/8 in (3 mm). A starting range is about 400 to 800 F (200 to 425 C), depending on thickness.",
      "Preheat slowly and evenly. Copper heats up fast at the surface and spreads heat slowly inside.",
      "Clean the joint to bright metal. Remove oil and oxide right before welding.",
    ],
    postWeld: [
      "No heat treatment is needed for pure copper.",
      "Cool in air. Clean the weld with a wire brush or pickling if needed.",
      "For electrical joints, check resistance and cross-section as the job requires.",
    ],
    defects: [
      { defect: "Porosity", cause: "Oxygen in the base metal reacts with hydrogen in the arc. Also oil or moisture on the joint.", fix: "Use deoxidized filler (ERCu or ERCuSi-A), clean the joint and preheat to drive off moisture." },
      { defect: "Lack of fusion", cause: "Copper pulls heat away from the joint faster than the arc can heat it.", fix: "Raise the current, preheat thick parts and use a helium mix." },
      { defect: "Cracking", cause: "High restraint or contamination such as lead, sulfur or bismuth.", fix: "Clean the joint, use a ductile filler and a balanced weld sequence." },
      { defect: "Weld metal too soft", cause: "Use of a low-strength filler where high strength is needed.", fix: "Choose the filler for the job. ERCuSi-A is stronger than pure copper." },
    ],
    safety: [
      "Copper fume can cause metal fume fever. Use good ventilation or extraction.",
      "Preheated copper is very hot and conducts heat to nearby areas. Handle with tools and heat-resistant gloves.",
      "Beryllium copper and some other copper alloys are far more dangerous. This page is only for C11000 copper. Check the alloy before welding an unknown part.",
      "Remove all coatings, paints and platings before welding. Some coatings give off toxic fume.",
    ],
  },
  {
    slug: "c65500-silicon-bronze",
    name: "C65500 silicon bronze",
    family: "copper-alloys",
    alsoKnownAs: ["silicon bronze", "Everdur", "C655", "high-silicon bronze A"],
    summary:
      "A copper alloy with about 3% silicon. It is strong, ductile and resists corrosion in water and seawater. It welds and braze-welds well. It is a common filler metal for copper alloys and for joining dissimilar metals.",
    commonUses: [
      "Marine hardware, shafts and propellers",
      "Pumps, valves and chemical equipment",
      "Sculptures and architectural metalwork",
      "Filler for welding copper and copper alloys",
    ],
    processes: [
      { process: "GTAW (TIG)", note: "Common. Smooth, clean welds on thin and medium parts." },
      { process: "GMAW (MIG)", note: "Used on thick parts. Spray transfer. Less common than TIG." },
      { process: "SMAW (Stick)", note: "Possible with copper-alloy electrodes. Less common." },
      { process: "Oxy-fuel", note: "Bronze welding (brazing) with a flux is common for repair and sculpture." },
    ],
    fillerMetals: [
      { name: "ERCuSi-A (GTAW / GMAW)", note: "The standard silicon bronze filler. Often called 'silicon bronze rod'." },
      { name: "ECuSi (SMAW)", note: "Covered electrode for stick welding. Less common." },
      { name: "BCuSi (Oxy-fuel)", note: "Bare bronze rod for oxy-fuel bronze welding, used with flux." },
    ],
    settings: [
      { process: "GTAW (DCEN), ERCuSi-A, 1/16 to 3/32 in (1.6 to 2.4 mm) rod, plate about 1/8 in (3 mm)", amperage: "70 to 140 A", voltage: "Set by arc length", gas: "100% argon, 15 to 20 cfh", note: "General starting point only. Silicon bronze needs less current than pure copper." },
      { process: "GMAW (spray), ERCuSi-A, 0.035 in (0.9 mm) wire", amperage: "120 to 180 A", voltage: "24 to 28 V", gas: "100% argon or an argon-helium mix, 25 to 35 cfh", note: "General starting point only, for thicker parts." },
    ],
    preheat: [
      "Thin material usually needs no preheat.",
      "Thick castings and large parts may need a preheat of about 200 to 400 F (95 to 200 C) to reduce cracking. Follow the procedure.",
      "Clean the joint. Remove oil, paint and oxide right before welding.",
    ],
    postWeld: [
      "No heat treatment is needed.",
      "Clean off flux residue if any was used. Flux residue can cause corrosion.",
      "A light pickling or wire brushing restores the surface color.",
    ],
    defects: [
      { defect: "Cracking in thick sections", cause: "High heat input, high restraint or a casting that cooled too fast.", fix: "Preheat thick parts, use low heat input and peen lightly between passes if the procedure allows." },
      { defect: "Porosity", cause: "Hydrogen from moisture or oil, or a dirty casting.", fix: "Clean the joint, preheat to dry it and use dry filler." },
      { defect: "Loss of ductility", cause: "Overheating the weld pool.", fix: "Keep the arc moving and do not overheat the puddle." },
      { defect: "Hard spots in the weld", cause: "Iron or other metal picked up from tools or the workpiece.", fix: "Use clean tools and keep the filler separate from steel." },
    ],
    safety: [
      "Fume from copper and zinc (in some bronzes) can cause metal fume fever. Use ventilation or extraction.",
      "Some cast bronze parts contain lead. Grinding and welding leaded bronze gives off harmful fume. Check the alloy first.",
      "Flux for bronze welding can give off harmful fume. Work in a ventilated area.",
      "Hot parts and tools can burn. Use heat-resistant gloves.",
    ],
  },
  {
    slug: "cuni-90-10",
    name: "Copper-nickel 90/10 (C70600)",
    family: "copper-alloys",
    alsoKnownAs: ["CuNi 90/10", "C70600", "90-10 cupronickel", "CW352H"],
    summary:
      "A copper alloy with about 10% nickel. It resists seawater corrosion very well and resists biofouling. It is used for marine piping and heat exchangers. It needs controlled heat input and clean handling to avoid hot cracking.",
    commonUses: [
      "Seawater piping and cooling systems on ships",
      "Heat exchangers and condensers",
      "Desalination and offshore piping",
      "Marine fittings",
    ],
    processes: [
      { process: "GTAW (TIG)", note: "Common for pipe and fittings. Clean, controlled heat input." },
      { process: "GMAW (MIG)", note: "Used on thicker parts with spray transfer." },
      { process: "SMAW (Stick)", note: "Used on pipe and repairs with matching electrodes." },
    ],
    fillerMetals: [
      { name: "ERCuNi (GTAW / GMAW)", note: "Standard matching filler with about 30% nickel. The weld has good corrosion resistance." },
      { name: "ECuNi (SMAW)", note: "Covered electrode for stick welding of copper-nickel." },
    ],
    settings: [
      { process: "GTAW (DCEN), ERCuNi, 1/16 to 3/32 in (1.6 to 2.4 mm) rod, wall about 1/8 in (3 mm)", amperage: "80 to 140 A", voltage: "Set by arc length", gas: "100% argon, 15 to 20 cfh", note: "General starting point only. Keep heat input low." },
      { process: "GMAW (spray), ERCuNi, 0.035 in (0.9 mm) wire", amperage: "130 to 190 A", voltage: "24 to 28 V", gas: "100% argon or argon-helium mix, 25 to 35 cfh", note: "General starting point only." },
    ],
    preheat: [
      "Normally no preheat. High heat input can cause hot cracking.",
      "Keep interpass temperature low. Let the joint cool between passes if needed.",
      "Clean with a dedicated stainless brush and degreaser. Iron contamination from carbon steel tools can cause problems.",
    ],
    postWeld: [
      "No heat treatment is usually needed.",
      "Remove heat tint and clean the weld. Pickling is common on marine piping.",
      "Flush piping and check for leaks as the job requires.",
    ],
    defects: [
      { defect: "Hot cracking", cause: "Too much heat input, high restraint or contamination from sulfur, lead or phosphorus.", fix: "Keep heat input low, clean the joint and use a balanced weld sequence." },
      { defect: "Porosity", cause: "Hydrogen from oil or moisture, or a dirty surface.", fix: "Clean the joint and use dry filler." },
      { defect: "Iron contamination and rust spots", cause: "Grinding or brushing with tools used on carbon steel.", fix: "Use stainless tools kept only for copper-nickel." },
      { defect: "Lack of fusion", cause: "Low current, or heat pulled away too fast on thick parts.", fix: "Raise the current a little and use the right joint shape." },
    ],
    safety: [
      "Fume contains nickel and copper. Use good ventilation or extraction.",
      "Pipes that carried seawater or chemicals must be cleaned and purged before hot work.",
      "Keep tools and brushes dedicated to copper-nickel to avoid iron contamination.",
    ],
  },
];
