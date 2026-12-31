export type FamilyId =
  | "carbon-steel"
  | "stainless-steel"
  | "aluminum"
  | "copper-alloys"
  | "nickel-alloys"
  | "titanium"
  | "cast-iron";

export interface Family {
  id: FamilyId;
  name: string;
  blurb: string;
}

export const FAMILIES: Family[] = [
  { id: "carbon-steel", name: "Carbon steel", blurb: "Everyday structural and pressure steel. The place most welders start." },
  { id: "stainless-steel", name: "Stainless steel", blurb: "Chromium-rich steels that resist rust. Heat control matters." },
  { id: "aluminum", name: "Aluminum", blurb: "Light, soft and fast to oxidize. Needs cleaning and the right process." },
  { id: "copper-alloys", name: "Copper alloys", blurb: "Great heat and electrical conductors. They pull heat away fast." },
  { id: "nickel-alloys", name: "Nickel alloys", blurb: "High-temperature and corrosion-resistant alloys for tough service." },
  { id: "titanium", name: "Titanium", blurb: "Strong, light and reactive when hot. Shielding must be perfect." },
  { id: "cast-iron", name: "Cast iron", blurb: "High-carbon iron castings. Repairs need low heat and slow cooling." },
];

export const FAMILY_NAMES: Record<FamilyId, string> = Object.fromEntries(
  FAMILIES.map((f) => [f.id, f.name]),
) as Record<FamilyId, string>;

export interface ProcessEntry {
  process: string;
  note: string;
}

export interface FillerEntry {
  name: string;
  note: string;
}

export interface SettingEntry {
  process: string;
  amperage: string;
  voltage: string;
  gas: string;
  note?: string;
}

export interface DefectEntry {
  defect: string;
  cause: string;
  fix: string;
}

export interface Alloy {
  slug: string;
  name: string;
  family: FamilyId;
  alsoKnownAs?: string[];
  summary: string;
  commonUses: string[];
  processes: ProcessEntry[];
  fillerMetals: FillerEntry[];
  settings: SettingEntry[];
  preheat: string[];
  postWeld: string[];
  defects: DefectEntry[];
  safety: string[];
}

export interface TipSeed {
  title: string;
  body: string;
  alloySlug: string | null;
  process: string | null;
  authorName: string;
}

export const PROCESS_KEYS = ["SMAW", "GMAW", "FCAW", "GTAW", "SAW", "Oxy-fuel"] as const;
export type ProcessKey = (typeof PROCESS_KEYS)[number];

export const PROCESS_LABELS: Record<ProcessKey, string> = {
  SMAW: "SMAW (Stick)",
  GMAW: "GMAW (MIG)",
  FCAW: "FCAW (Flux-cored)",
  GTAW: "GTAW (TIG)",
  SAW: "SAW (Submerged arc)",
  "Oxy-fuel": "Oxy-fuel",
};
