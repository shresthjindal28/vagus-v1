export type PriorityTier = "P1" | "P2" | "P3";

export type SolutionStatus = "live" | "soon" | "reserved";

export interface Solution {
  slug: string;
  name: string;
  tier: PriorityTier;
  status: SolutionStatus;
  spec: string | null;
  outcome: string;
  investment: string | null;
}

export interface Category {
  slug: string;
  index: string;
  name: string;
  descriptor: string;
  promise: string;
  facts: string[];
  solutions: Solution[];
}

export const categories: Category[] = [
  {
    slug: "renewable-energy",
    index: "01",
    name: "Renewable Energy",
    descriptor: "Rooftop solar and energy storage for homes, farms and businesses.",
    promise: "Generation and storage, designed as one system.",
    facts: ["Rooftop solar", "Battery storage", "Site assessment"],
    solutions: [
      {
        slug: "residential-solar",
        name: "Residential Solar",
        tier: "P1",
        status: "live",
        spec: "Designed for your roof",
        outcome: "Sized to your load profile, not to a brochure.",
        investment: null,
      },
      {
        slug: "battery-storage",
        name: "Battery Storage",
        tier: "P1",
        status: "live",
        spec: "Capacity sized to your usage",
        outcome: "Power, held quietly — and released when it costs most.",
        investment: null,
      },
      {
        slug: "commercial-solar",
        name: "Commercial Solar",
        tier: "P2",
        status: "live",
        spec: "Sized to site demand",
        outcome: "Rooftop generation matched to a business load curve.",
        investment: null,
      },
      {
        slug: "off-grid-systems",
        name: "Off-grid Systems",
        tier: "P3",
        status: "live",
        spec: "Standalone",
        outcome: "Full independence where the network does not reach.",
        investment: null,
      },
    ],
  },
  {
    slug: "electric-mobility",
    index: "02",
    name: "Electric Mobility",
    descriptor: "Charging infrastructure from driveway to depot.",
    promise: "Charging, from driveway to depot.",
    facts: ["Home chargers", "Workplace charging", "Fleet charging"],
    solutions: [
      {
        slug: "home-ev-charging",
        name: "Home EV Charging",
        tier: "P1",
        status: "live",
        spec: "Solar-aware charging options",
        outcome: "Use surplus solar or schedule for the lower-cost hours on your plan.",
        investment: null,
      },
      {
        slug: "commercial-ev-charging",
        name: "Commercial EV Charging",
        tier: "P2",
        status: "live",
        spec: "Workplace and customer charging",
        outcome: "Workplace and customer charging on one control layer.",
        investment: null,
      },
      {
        slug: "public-ev-charging",
        name: "Public EV Charging",
        tier: "P2",
        status: "live",
        spec: "Shared and public charging",
        outcome: "Plan charger placement, access and electrical capacity for public sites.",
        investment: null,
      },
      {
        slug: "fleet-infrastructure",
        name: "Fleet Infrastructure",
        tier: "P3",
        status: "live",
        spec: "Depot scale",
        outcome: "Depot charging sequenced to shift patterns and tariffs.",
        investment: null,
      },
    ],
  },
  {
    slug: "energy-efficiency",
    index: "03",
    name: "Energy Efficiency",
    descriptor: "Using less, and using it at the right time.",
    promise: "Using less, and using it at the right time.",
    facts: ["Hot water", "Usage monitoring", "System maintenance"],
    solutions: [
      {
        slug: "heat-pumps-hot-water",
        name: "Heat Pumps & Hot Water",
        tier: "P2",
        status: "live",
        spec: "Heat pump options",
        outcome: "The largest remaining gas load, electrified.",
        investment: null,
      },
      {
        slug: "energy-optimisation",
        name: "Energy Optimisation",
        tier: "P2",
        status: "live",
        spec: "Tariff-aware",
        outcome: "Shifts consumption to the cheapest hour without you noticing.",
        investment: null,
      },
      {
        slug: "monitoring-analytics",
        name: "Monitoring & Analytics",
        tier: "P3",
        status: "live",
        spec: "Circuit level",
        outcome: "Performance is monitored and tuned, not assumed.",
        investment: null,
      },
      {
        slug: "solar-maintenance",
        name: "Solar Maintenance",
        tier: "P3",
        status: "live",
        spec: "Scheduled",
        outcome: "Assess monitoring, panel condition and inverter servicing needs.",
        investment: null,
      },
    ],
  },
  {
    slug: "community-energy",
    index: "04",
    name: "Community Energy",
    descriptor: "Shared infrastructure at precinct scale.",
    promise: "Shared infrastructure at precinct scale.",
    facts: ["Shared storage", "Microgrids", "Grid integration"],
    solutions: [
      {
        slug: "community-batteries",
        name: "Community Batteries",
        tier: "P2",
        status: "live",
        spec: "Shared energy storage",
        outcome: "One asset, shared across a street or a precinct.",
        investment: null,
      },
      {
        slug: "microgrids-precincts",
        name: "Microgrids & Precincts",
        tier: "P3",
        status: "live",
        spec: "Islandable",
        outcome: "Plan how local generation and storage could support a precinct during an outage.",
        investment: null,
      },
      {
        slug: "grid-integration-vpp",
        name: "Grid Integration & VPP",
        tier: "P3",
        status: "live",
        spec: "Network connection and coordination",
        outcome: "Explore how eligible energy storage can participate in grid services.",
        investment: null,
      },
    ],
  },
  {
    slug: "future-services",
    index: "05",
    name: "Future Services",
    descriptor: "Explore the areas we are considering for future development.",
    promise: "What we are engineering next.",
    facts: ["Engineering consulting", "Renewable technology"],
    solutions: [
      {
        slug: "engineering-consulting",
        name: "Engineering Consulting",
        tier: "P3",
        status: "soon",
        spec: null,
        outcome: "Design review and grid-integration advice for other builders.",
        investment: null,
      },
      {
        slug: "new-renewable-tech",
        name: "New Renewable Tech",
        tier: "P3",
        status: "soon",
        spec: null,
        outcome: "Explore emerging technologies and how they might fit future energy systems.",
        investment: null,
      },
    ],
  },
];

export interface SolutionWithCategory extends Solution {
  category: Category;
}

export function allSolutions(): SolutionWithCategory[] {
  return categories.flatMap((category) =>
    category.solutions.map((solution) => ({ ...solution, category })),
  );
}

export function liveSolutions(): SolutionWithCategory[] {
  return allSolutions().filter((solution) => solution.status === "live");
}

export function mostRequested(): SolutionWithCategory[] {
  return allSolutions().filter((solution) => solution.tier === "P1");
}

export function findCategory(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}

export function findSolution(
  categorySlug: string,
  solutionSlug: string,
): SolutionWithCategory | undefined {
  const category = findCategory(categorySlug);
  if (!category) return undefined;
  const solution = category.solutions.find((entry) => entry.slug === solutionSlug);
  return solution ? { ...solution, category } : undefined;
}

export function solutionsByTier(category: Category): Record<PriorityTier, Solution[]> {
  return {
    P1: category.solutions.filter((solution) => solution.tier === "P1"),
    P2: category.solutions.filter((solution) => solution.tier === "P2"),
    P3: category.solutions.filter((solution) => solution.tier === "P3"),
  };
}

export function exceedsGridCapacity(category: Category): boolean {
  return category.solutions.length > 12;
}
