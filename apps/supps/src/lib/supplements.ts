// Ingredient list for the blend builder preview. Descriptions are plain
// ingredient facts only: no structure/function or efficacy claims (DSHEA/FTC).
export type Supplement = {
  id: string
  name: string
  description: string
  minDose: number
  maxDose: number
  defaultDose: number
  step: number
  unit: string
}

export const SUPPLEMENTS: Supplement[] = [
  {
    id: "creatine",
    name: "Creatine Monohydrate",
    description:
      "A compound made from amino acids, also found in meat and fish.",
    minDose: 3000,
    maxDose: 10000,
    defaultDose: 5000,
    step: 500,
    unit: "mg",
  },
  {
    id: "beta-alanine",
    name: "Beta-Alanine",
    description:
      "A non-essential amino acid. It can cause a harmless tingling feeling.",
    minDose: 1600,
    maxDose: 6400,
    defaultDose: 3200,
    step: 400,
    unit: "mg",
  },
  {
    id: "citrulline",
    name: "L-Citrulline Malate",
    description: "The amino acid L-citrulline bound to malic acid.",
    minDose: 3000,
    maxDose: 10000,
    defaultDose: 6000,
    step: 500,
    unit: "mg",
  },
  {
    id: "caffeine",
    name: "Caffeine Anhydrous",
    description:
      "Dehydrated caffeine powder. 200 mg is about two cups of coffee.",
    minDose: 50,
    maxDose: 400,
    defaultDose: 200,
    step: 50,
    unit: "mg",
  },
  {
    id: "alpha-gpc",
    name: "Alpha-GPC",
    description: "A choline compound (L-alpha-glycerylphosphorylcholine).",
    minDose: 150,
    maxDose: 600,
    defaultDose: 300,
    step: 150,
    unit: "mg",
  },
]
