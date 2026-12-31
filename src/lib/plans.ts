export type PlanKey = "monthly" | "annual";

export interface Plan {
  key: PlanKey;
  name: string;
  price: string;
  billing: string;
  cta: string;
  note: string;
  highlight?: string;
}

export const PLANS: Plan[] = [
  {
    key: "monthly",
    name: "Monthly",
    price: "$9",
    billing: "per month",
    cta: "Join monthly",
    note: "Billed every month. Cancel at any time.",
  },
  {
    key: "annual",
    name: "Annual",
    price: "$79",
    billing: "per year",
    cta: "Join for a year",
    note: "One payment for 12 months. Save $29 compared with monthly.",
    highlight: "Best value",
  },
];

export function isPlanKey(value: string): value is PlanKey {
  return PLANS.some((p) => p.key === value);
}

export function planLabel(plan: string | null | undefined): string {
  const found = PLANS.find((p) => p.key === plan);
  return found ? found.name : "Member";
}
