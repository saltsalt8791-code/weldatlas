import type { Alloy } from "../types";
import { CARBON_STEEL } from "./carbon";
import { STAINLESS_STEEL } from "./stainless";
import { ALUMINUM } from "./aluminum";
import { COPPER_ALLOYS } from "./copper";
import { NICKEL_ALLOYS } from "./nickel";
import { TITANIUM } from "./titanium";
import { CAST_IRON } from "./cast-iron";

export const ALLOYS: Alloy[] = [
  ...CARBON_STEEL,
  ...STAINLESS_STEEL,
  ...ALUMINUM,
  ...COPPER_ALLOYS,
  ...NICKEL_ALLOYS,
  ...TITANIUM,
  ...CAST_IRON,
];

export const ALLOY_SLUGS = new Set(ALLOYS.map((a) => a.slug));

export function getAlloy(slug: string): Alloy | undefined {
  return ALLOYS.find((a) => a.slug === slug);
}

export function alloyName(slug: string | null | undefined): string | null {
  if (!slug) return null;
  return getAlloy(slug)?.name ?? null;
}

export function searchAlloys(alloys: Alloy[], query: string): Alloy[] {
  const q = query.trim().toLowerCase();
  if (!q) return alloys;
  return alloys.filter((a) => {
    const haystack = [a.name, a.slug, ...(a.alsoKnownAs ?? []), a.summary].join(" ").toLowerCase();
    return haystack.includes(q);
  });
}
