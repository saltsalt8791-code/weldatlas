export interface LearnSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  figure?: string;
}

export interface LearnGuide {
  slug: string;
  title: string;
  summary: string;
  readMinutes: number;
  sections: LearnSection[];
}

export const LEARN_GUIDES: LearnGuide[] = [
  {
    slug: "parts-of-a-weld",
    title: "Parts of a weld: face, toe, root and more",
    summary:
      "A labelled picture of a weld and the names for each part, so you can follow drawings, procedures and inspection notes.",
    readMinutes: 5,
    sections: [
      {
        heading: "Why the names matter",
        paragraphs: [
          "Drawings, welding procedures and inspection reports all use the same names for the parts of a weld. When a report says there is undercut at the toe, or porosity at the root, you need to know where to look.",
          "The pictures below show two common welds in cross-section: a butt weld and a fillet weld. Not every name applies to every weld, but most of them come from these two shapes.",
        ],
      },
      {
        heading: "The outside of a butt weld",
        paragraphs: [
          "A butt weld joins two pieces edge to edge. The face is the exposed top surface of the weld. On a good weld it is fairly flat, or slightly raised, and blends smoothly into the plates.",
          "The toe is where the face of the weld meets the base metal on each side. Check the toes first when you inspect a weld. A groove melted into the base metal at the toe is undercut. Weld metal sitting on top of the plate without melting in is overlap.",
          "Reinforcement, also called the crown, is the weld metal that stands above the plate surface. A little is normal. Too much adds no strength and can cause a sharp edge.",
        ],
        figure: "butt-weld-parts",
      },
      {
        heading: "The inside and bottom of a butt weld",
        paragraphs: [
          "The root is the bottom of the weld, where the two plates meet or where the first pass starts. It is the hardest part to reach and a common place for defects. If the root does not melt into the plates all the way, it is called incomplete penetration.",
          "Penetration is how deep the weld goes into the joint. The groove is the gap or bevel cut between the plates that the weld fills.",
          "Base metal is the plate or part being welded. Beside the weld is the heat-affected zone (HAZ). This is base metal that did not melt, but got hot enough to change its structure. On hard steels this zone can become brittle, so the welding procedure may set preheat and heat input limits.",
        ],
        bullets: [
          "Face: the exposed surface of the weld.",
          "Toe: the edge where the weld face meets the base metal.",
          "Reinforcement (crown): weld metal above the base metal surface.",
          "Root: the bottom of the weld in the joint.",
          "Penetration: how deep the weld goes into the joint.",
          "Heat-affected zone (HAZ): base metal changed by the heat, not melted.",
        ],
      },
      {
        heading: "Fillet weld names",
        paragraphs: [
          "A fillet weld fills a corner, like a T-joint or a lap joint. Its cross-section looks like a triangle. The leg is the length of each side of that triangle along a plate. On most drawings the size of a fillet weld is the leg length.",
          "The throat is the shortest distance from the root to the face, through the middle of the weld. It is the weak line of a fillet weld, so it matters more than the leg for strength. Root is the corner where the two plates meet. Toe is the edge where the weld meets each plate, same as on a butt weld.",
        ],
        figure: "fillet-weld-parts",
      },
      {
        heading: "When in doubt, check the procedure",
        paragraphs: [
          "These names are for learning and for reading reports. The welding procedure for the job says which size, shape and finish the weld must have. For code work, pressure work and safety-critical parts, follow the approved procedure and the inspector's instructions.",
        ],
      },
    ],
  },
  {
    slug: "reading-weld-symbols",
    title: "How to read weld symbols on blueprints",
    summary:
      "What the arrow, reference line, tail and common weld symbols mean, with simple pictures so you can read a drawing.",
    readMinutes: 6,
    sections: [
      {
        heading: "A symbol is a short code",
        paragraphs: [
          "A drawing cannot show every weld in words. Instead it uses a weld symbol: a short code made of an arrow, a line, a shape and some numbers. The symbol tells the welder where to weld, what weld to make and how big it should be.",
          "Each symbol points at the joint with an arrow. The line the symbol sits on is called the reference line. The shape of the weld goes on the reference line, and the tail at the end holds notes like the welding process.",
        ],
        figure: "symbol-anatomy",
      },
      {
        heading: "Which side of the joint gets the weld",
        paragraphs: [
          "The arrow side is the side of the joint the arrow touches. The other side is the opposite face of the joint. This is the rule that new welders mix up most, so learn it well.",
        ],
        bullets: [
          "Symbol above the reference line: weld on the arrow side.",
          "Symbol below the reference line: weld on the other side.",
          "Symbol above and below the line: weld on both sides.",
          "Circle at the arrow junction: weld all around the joint.",
          "Flag on the line: field weld. Do it on site, not in the shop.",
          "No circle and no flag: weld in the shop at the place the arrow shows.",
        ],
      },
      {
        heading: "The numbers beside a symbol",
        paragraphs: [
          "Numbers on a weld symbol give size and length. The number to the left of the symbol is the size. For a fillet weld that is the leg length. For a groove weld it is the depth of the groove.",
          "The numbers to the right give length and pitch. A single number is the length of the weld. Two numbers, like 50 (75), mean 50 mm of weld, then 75 mm from the start of one weld to the start of the next. That is an intermittent fillet weld: short welds with gaps between them.",
          "The tail holds a short note, such as the process (for example GTAW or TIG) or the filler metal. Always read the tail and the drawing notes before you start.",
        ],
      },
      {
        heading: "Common symbols you will see",
        paragraphs: [
          "Most welding drawings use a small set of basic symbols. The shape tells you the type of joint, and the name is the type of weld.",
        ],
        figure: "symbol-chart",
        bullets: [
          "Fillet: a triangular weld in a corner or T-joint. The number is the leg size.",
          "Square groove: two square edges with a gap. Common on thin plate.",
          "V groove: both edges bevelled to make a V. Common on thicker plate.",
          "Bevel groove: one edge bevelled and one square. Use it for a T-joint or corner.",
          "U and J grooves: curved grooves, used on thick metal or when the weld needs a better shape at the root.",
          "Plug and spot: round welds that join plates through a hole or at one spot.",
        ],
      },
      {
        heading: "Reading a drawing, step by step",
        paragraphs: [
          "Find the arrow and follow it to the joint. Mark the arrow side and the other side. Read the symbol and the size. Read the length, the circle or flag and the tail. Then check the drawing notes for the code, the process and the finish.",
          "If a symbol is not clear, or the job is safety critical, ask the engineer or the inspector. Do not guess. This guide is a simple introduction, not a substitute for the drawing, the project specification or the welding procedure.",
        ],
      },
    ],
  },
  {
    slug: "reading-a-weld",
    title: "How to read a weld",
    summary: "A simple way to look at a finished or half-finished weld and tell what went right and what went wrong.",
    readMinutes: 4,
    sections: [
      {
        heading: "Look at it after you clean it",
        paragraphs: [
          "A weld is hard to read while it is covered in spatter and soot. Clean it first with a wire brush or a chipping hammer. Then look at it in good light, from a few angles.",
          "You do not need to know a lot of theory to read a weld. Look at four things: the shape, the edges, the surface and the color.",
        ],
      },
      {
        heading: "The shape and size",
        paragraphs: [
          "A good weld is about the size the drawing asks for. For a fillet weld, the face should be flat or slightly convex. A face that bulges out like a ball has too much weld metal. A face that is sunk in has too little.",
        ],
        bullets: [
          "A fillet weld size is the length of the largest triangle that fits inside the weld. Use a weld gauge to check it.",
          "A cap that is much wider than the joint can mean the arc wandered over the base metal.",
          "A bead that is too narrow can mean low current or fast travel.",
        ],
      },
      {
        heading: "The edges (the toes)",
        paragraphs: [
          "The toe is where the weld meets the base metal. This is the easiest place to find problems. The transition from weld to base metal should be smooth.",
        ],
        bullets: [
          "A groove melted into the base metal along the edge is called undercut. It weakens the part. It usually comes from too many amps, a long arc or fast travel.",
          "Weld metal that sits on top of the base metal without melting into it is called overlap. It comes from slow travel or the wrong angle.",
          "Sharp, sudden edges can act as stress points. A smooth edge is better.",
        ],
      },
      {
        heading: "The surface",
        paragraphs: [
          "The surface should be even, with a fine ripple pattern. Spatter should be small and easy to knock off. Large spatter often means the arc was long or the gas mix was wrong.",
          "Small holes on the surface are porosity. If they are many and deep, the weld may need to be cut out and redone.",
        ],
        bullets: [
          "Even ripples: steady travel and steady current.",
          "Ripples that are too far apart: fast travel or low current.",
          "Ripples that pile up: slow travel or too much wire.",
          "A dark, sooty bead: bad gas coverage or contamination.",
        ],
      },
      {
        heading: "Color as a clue",
        paragraphs: [
          "Color is most useful on stainless and titanium. On stainless, a light straw color is normal. Dark blue, purple or black heat tint means the metal got too hot or the shielding was poor. On titanium, straw or light gold is fine. Blue, purple, grey or white is not acceptable.",
          "Heat tint on stainless and titanium can reduce corrosion resistance. Clean it off after welding if the job requires it.",
        ],
      },
      {
        heading: "What you cannot see",
        paragraphs: [
          "The outside of a weld can look perfect and still have problems inside. Cracks, lack of fusion and trapped slag can hide under a good-looking cap.",
          "If the job is safety critical, the weld may need testing such as visual inspection, dye penetrant, ultrasonic or X-ray. Follow the inspection plan for the job.",
        ],
      },
    ],
  },
  {
    slug: "common-weld-defects",
    title: "Common weld defects and how to stop them",
    summary: "What the most common defects look like, why they happen and the first things to change.",
    readMinutes: 6,
    sections: [
      {
        heading: "Porosity (gas bubbles)",
        paragraphs: [
          "Porosity is small holes or pits in the weld. It happens when gas gets trapped in the molten metal as it freezes.",
        ],
        bullets: [
          "Cause: oil, grease, rust, paint or moisture on the base metal or filler.",
          "Cause: poor gas coverage on MIG or TIG, wrong flow, drafts or a leaking hose.",
          "Cause: damp electrodes on stick welding.",
          "Fix: clean and dry the joint. Check gas flow and shielding. Store electrodes properly.",
        ],
      },
      {
        heading: "Undercut",
        paragraphs: [
          "Undercut is a groove melted into the base metal at the edge of the weld. It leaves a thin section that can start a crack.",
        ],
        bullets: [
          "Cause: too many amps, a long arc, fast travel or the wrong electrode angle.",
          "Fix: lower the current, shorten the arc, slow down and aim the arc at the joint faces.",
        ],
      },
      {
        heading: "Lack of fusion",
        paragraphs: [
          "Lack of fusion means the weld metal did not melt into the base metal or into the pass below. It is a serious defect because it leaves a crack-like gap.",
        ],
        bullets: [
          "Cause: too little heat, fast travel, poor fit-up or dirt on the joint faces.",
          "Cause: on aluminum, the base metal pulls heat away so fast that the joint stays cold.",
          "Fix: raise the current a little, slow down, clean the joint and aim at the faces. Preheat thick aluminum where allowed.",
        ],
      },
      {
        heading: "Slag inclusions",
        paragraphs: [
          "Slag is the glassy layer that forms on top of a stick or flux-cored weld. If it gets trapped between passes, it becomes a defect.",
        ],
        bullets: [
          "Cause: welding over slag that was not cleaned off, or a bead shape that traps slag.",
          "Fix: chip and brush every pass before the next one. Use the right travel angle and speed.",
        ],
      },
      {
        heading: "Cracking",
        paragraphs: [
          "Cracks are the defect to take most seriously. They can grow in service and cause sudden failure. There are different kinds of cracks, and each has its own causes.",
        ],
        bullets: [
          "Hot cracking happens while the weld is still hot. It is common in restrained joints and in some stainless and aluminum alloys with the wrong filler.",
          "Hydrogen cracking happens hours or days after welding. It is common in high-strength steel, thick steel and cast iron. Damp electrodes, water and grease bring in hydrogen.",
          "Crater cracks form at the end of a weld if you pull the arc away quickly. Fill the crater before you stop.",
          "Fix: use the right filler, clean and dry the joint, preheat when the procedure calls for it, cool slowly on hard steels and follow the weld sequence.",
        ],
      },
      {
        heading: "Burn-through",
        paragraphs: [
          "Burn-through is a hole melted through thin metal. It is common on thin sheet, tube and aluminum.",
        ],
        bullets: [
          "Cause: too many amps, slow travel or poor fit-up with a gap.",
          "Fix: lower the current, speed up, use a heat sink or backing bar and tighten the fit-up.",
        ],
      },
      {
        heading: "Spatter",
        paragraphs: [
          "Spatter is small balls of metal thrown out of the arc. It is mostly a cleanup problem, but heavy spatter can show a setup issue.",
        ],
        bullets: [
          "Cause: CO2-rich gas on MIG, a long arc, too much current or a damp electrode.",
          "Fix: use the right gas mix and settings. Use anti-spatter spray where allowed.",
        ],
      },
    ],
  },
  {
    slug: "picking-an-alloy",
    title: "How to pick an alloy and filler metal",
    summary: "A short guide to choosing the base metal, the filler and the process for a job.",
    readMinutes: 5,
    sections: [
      {
        heading: "Start with the base metal",
        paragraphs: [
          "The base metal decides most of the rest. You need to know what it is before you pick a filler or a process. If you do not know, do not guess on a safety-critical part.",
        ],
        bullets: [
          "Check the drawing, the material certificate or the part marking.",
          "A magnet is a quick first test. Most carbon and stainless steels are magnetic, but some stainless grades are weak or not magnetic. Aluminum, copper, titanium and nickel alloys are not magnetic like steel.",
          "Look at the color and weight. Aluminum is light and silver. Copper is reddish. Titanium is grey and light for its strength.",
          "A spark test on steel gives clues about carbon content, but it takes practice. Have an experienced person check if unsure.",
        ],
      },
      {
        heading: "Think about the service",
        paragraphs: [
          "Ask what the part will face. The answer narrows the alloy and filler choice.",
        ],
        bullets: [
          "Rust or water: stainless, aluminum or galvanized steel. For salt water, 316L, aluminum 5083 or copper-nickel are common.",
          "Heat: carbon steel for moderate heat, stainless or nickel alloys for high heat.",
          "Weight: aluminum or titanium save weight.",
          "Food or medical: 304L or 316L stainless, cleaned and passivated.",
          "Electrical conductivity: copper.",
        ],
      },
      {
        heading: "Pick the filler",
        paragraphs: [
          "The filler should match the base metal in strength and corrosion resistance, unless the job says otherwise. Manufacturers publish filler selection charts. Use them.",
        ],
        bullets: [
          "Carbon steel: ER70S-6 for MIG, E7018 for structural stick welds.",
          "304 stainless: ER308L or E308L. 316 stainless: ER316L or E316L.",
          "Aluminum 6061: ER4043 for easier welding and crack resistance, ER5356 for more strength.",
          "Copper: ERCu or ERCuSi-A for pure copper. ERCuSi-A for silicon bronze.",
          "Nickel alloys: use the matching nickel filler listed on each alloy page.",
          "Cast iron: nickel-based filler (ENi-Cl or ENiFe-Cl), not mild steel.",
        ],
      },
      {
        heading: "Pick the process",
        paragraphs: [
          "Each process has strengths. Pick the one that fits the metal, the place and your skill.",
        ],
        bullets: [
          "SMAW (stick): field work, wind, dirty steel, repairs. Slower but versatile.",
          "GMAW (MIG): speed and ease on steel and aluminum. Needs gas or flux-cored wire.",
          "FCAW (flux-cored): thick steel and outdoor work where wind is a problem.",
          "GTAW (TIG): clean, precise welds on thin parts, stainless, aluminum, titanium and nickel alloys. Slower.",
          "Oxy-fuel: cutting, heating, brazing and bronze welding of cast iron.",
        ],
      },
      {
        heading: "When in doubt, get the procedure",
        paragraphs: [
          "This app gives general starting points. Real jobs often have a welding procedure specification (WPS) that tells you the exact filler, current, gas and preheat. For code work, pressure work, aircraft and safety-critical parts, the procedure and a qualified welder are required.",
        ],
      },
    ],
  },
  {
    slug: "welding-safety-basics",
    title: "Welding safety basics",
    summary: "The main risks in a welding shop and simple ways to stay safe.",
    readMinutes: 4,
    sections: [
      {
        heading: "Protect your eyes and skin",
        paragraphs: [
          "The arc is very bright. It can burn your eyes and skin in seconds. A welding helmet with the right shade is a must. Shade 10 is common for most arc welding; lower for light work and higher for heavy current. Use a lighter shade for oxy-fuel cutting and brazing.",
        ],
        bullets: [
          "Wear a helmet with the right shade for the current and process.",
          "Wear leather gloves, long sleeves and a welding jacket. No shorts or open shoes.",
          "Use safety glasses under the helmet for chipping and grinding.",
          "Protect people nearby with screens. Flashes can hurt their eyes too.",
        ],
      },
      {
        heading: "Watch the fume",
        paragraphs: [
          "Welding makes fume. Some of it is harmful. Stainless steel, nickel alloys and painted or plated metal are the biggest concerns.",
        ],
        bullets: [
          "Weld in a well-ventilated area. Use a fume extractor near the arc.",
          "Stainless steel and nickel fume contain chromium and nickel. Use extraction or a supplied-air respirator.",
          "Galvanized (zinc) coating causes metal fume fever. Remove it before welding.",
          "Never weld parts that held fuel, oil or chemicals until they are cleaned and checked.",
        ],
      },
      {
        heading: "Fire and burns",
        paragraphs: [
          "Sparks and hot slag can travel far and start fires. Keep the area clear and check for smoldering material after the work.",
        ],
        bullets: [
          "Keep paper, rags, cardboard and solvents away from the welding area.",
          "Have a fire extinguisher nearby. Know how to use it and how to call for help.",
          "Do not weld on or near fuel tanks or sealed containers.",
          "Use tongs and heat-resistant gloves for hot parts. Hot metal looks the same as cold metal.",
        ],
      },
      {
        heading: "Equipment and gases",
        paragraphs: [
          "Gas cylinders and electrical equipment can hurt you if they are damaged or used wrong.",
        ],
        bullets: [
          "Stand gas cylinders upright and chain them to a wall or cart. Keep caps on when moving them.",
          "Check hoses for leaks with soapy water, not a flame.",
          "Use the right regulator and the right gas for the job.",
          "Inspect leads, clamps and torch parts for damage before you weld.",
        ],
      },
      {
        heading: "Follow your site rules",
        paragraphs: [
          "Most shops and job sites have safety rules, hot work permits and confined space rules. Follow them. This guide is a basic reminder, not a replacement for your training or your site's rules.",
        ],
      },
    ],
  },
];

export function getGuide(slug: string): LearnGuide | undefined {
  return LEARN_GUIDES.find((g) => g.slug === slug);
}
