import { categories } from "./categories";

export type Industry =
  | "Residential"
  | "Manufacturing"
  | "Commercial"
  | "Community"
  | "Government"
  | "Agriculture";

export const projectTypes = ["Residential", "Commercial", "Agricultural", "Battery", "EV charging"] as const;

export type ProjectType = (typeof projectTypes)[number];

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface Project {
  slug: string;
  name: string;
  industry: Industry;
  suburb: string;
  year: number;
  categorySlugs: string[];
  solutionSlugs: string[];
  metrics: [ProjectMetric, ProjectMetric, ProjectMetric];
  featured: boolean;
  hasBeforeAfter: boolean;
  types: ProjectType[];
  photo: "residential" | "commercial" | "battery" | "ev" | "installation" | "solar" | "inverter" | "gridBattery";
  photoAlt: string;
  challenge: string;
  design: string;
}

export const projects: Project[] = [
  {
    slug: "norwood-manufacturing",
    name: "Solar and storage for a manufacturing site",
    industry: "Manufacturing",
    suburb: "Norwood",
    year: 2025,
    categorySlugs: ["renewable-energy", "energy-efficiency"],
    solutionSlugs: ["commercial-solar", "battery-storage", "energy-optimisation"],
    metrics: [
      { value: "Rooftop solar", label: "Generation" },
      { value: "Battery storage", label: "Storage" },
      { value: "Peak demand", label: "Design focus" },
    ],
    featured: true,
    hasBeforeAfter: false,
    types: ["Commercial", "Battery"],
    photo: "commercial",
    photoAlt: "Solar panels on a commercial rooftop",
    challenge: "A workshop with steady daytime electricity use and short spikes when heavy equipment starts.",
    design: "Use interval meter data to size rooftop solar and model storage against the site’s peak demand.",
  },
  {
    slug: "brighton-residence",
    name: "Solar and storage for an all-electric home",
    industry: "Residential",
    suburb: "Brighton",
    year: 2026,
    categorySlugs: ["renewable-energy", "electric-mobility"],
    solutionSlugs: ["residential-solar", "battery-storage", "home-ev-charging"],
    metrics: [
      { value: "Rooftop solar", label: "Generation" },
      { value: "Home battery", label: "Storage" },
      { value: "Solar charging", label: "Design focus" },
    ],
    featured: true,
    hasBeforeAfter: false,
    types: ["Residential", "Battery", "EV charging"],
    photo: "residential",
    photoAlt: "Solar panels on a residential roof",
    challenge: "A household with rising electricity use as heating, hot water and transport move to electricity.",
    design: "Model the home’s daily load, size solar and battery storage together, and allow for charging from daytime surplus.",
  },
  {
    slug: "geelong-fleet-depot",
    name: "EV charging for a fleet depot",
    industry: "Commercial",
    suburb: "Geelong",
    year: 2025,
    categorySlugs: ["electric-mobility"],
    solutionSlugs: ["fleet-infrastructure", "commercial-ev-charging"],
    metrics: [
      { value: "Depot charging", label: "Infrastructure" },
      { value: "Load sharing", label: "Controls" },
      { value: "Staged rollout", label: "Design focus" },
    ],
    featured: true,
    hasBeforeAfter: false,
    types: ["Commercial", "EV charging"],
    photo: "ev",
    photoAlt: "An electric vehicle connected to a charging cable",
    challenge: "A fleet that returns to the depot in the evening and needs vehicles ready for the next shift.",
    design: "Model vehicle dwell times and site capacity, then plan charging in stages with shared load limits.",
  },
  {
    slug: "bendigo-community-battery",
    name: "Battery storage for a neighbourhood",
    industry: "Community",
    suburb: "Bendigo",
    year: 2026,
    categorySlugs: ["community-energy", "renewable-energy"],
    solutionSlugs: ["community-batteries", "grid-integration-vpp"],
    metrics: [
      { value: "Shared battery", label: "Storage" },
      { value: "Local solar", label: "Generation" },
      { value: "Grid connection", label: "Design focus" },
    ],
    featured: true,
    hasBeforeAfter: false,
    types: ["Battery"],
    photo: "gridBattery",
    photoAlt: "Containerised batteries at an illustrative grid storage facility",
    challenge: "A neighbourhood with rooftop solar generation during the day and higher local demand after sunset.",
    design: "Assess local generation and demand, potential connection points and how the battery would charge and discharge.",
  },
  {
    slug: "kew-heritage-retrofit",
    name: "Solar for a heritage home",
    industry: "Residential",
    suburb: "Kew",
    year: 2025,
    categorySlugs: ["renewable-energy", "energy-efficiency"],
    solutionSlugs: ["residential-solar", "heat-pumps-hot-water"],
    metrics: [
      { value: "Rooftop solar", label: "Generation" },
      { value: "Heat pump", label: "Hot water" },
      { value: "Roof placement", label: "Design focus" },
    ],
    featured: true,
    hasBeforeAfter: false,
    types: ["Residential"],
    photo: "installation",
    photoAlt: "A technician fitting a solar panel on a roof",
    challenge: "A household looking to reduce electricity use while keeping street-facing rooflines clear.",
    design: "Compare discreet roof layouts, model shade throughout the day and coordinate solar with a heat pump.",
  },
  {
    slug: "ballarat-public-charging",
    name: "EV charging for a public car park",
    industry: "Government",
    suburb: "Ballarat",
    year: 2026,
    categorySlugs: ["electric-mobility"],
    solutionSlugs: ["public-ev-charging"],
    metrics: [
      { value: "Public charging", label: "Infrastructure" },
      { value: "Load management", label: "Controls" },
      { value: "Site access", label: "Design focus" },
    ],
    featured: false,
    hasBeforeAfter: false,
    types: ["EV charging"],
    photo: "ev",
    photoAlt: "An electric vehicle connected to a charging cable",
    challenge: "A public car park that needs accessible charging without exceeding the electrical supply.",
    design: "Review site access and power capacity, then plan charger locations and load management.",
  },
  {
    slug: "farm-solar",
    name: "Solar for farm operations",
    industry: "Agriculture",
    suburb: "Regional Victoria",
    year: 2026,
    categorySlugs: ["renewable-energy"],
    solutionSlugs: ["commercial-solar"],
    metrics: [
      { value: "Farm solar", label: "Generation" },
      { value: "Pumps and motors", label: "Equipment" },
      { value: "Seasonal usage", label: "Design focus" },
    ],
    featured: true,
    hasBeforeAfter: false,
    types: ["Agricultural"],
    photo: "solar",
    photoAlt: "Rows of ground-mounted solar panels across a valley",
    challenge: "A farm that needs to manage seasonal electricity costs from pumps and other equipment.",
    design: "Match the solar layout to seasonal workloads and compare roof and ground-mounted options based on site access and available space.",
  },
];

export function findProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function featuredProjects(): Project[] {
  return projects.filter((project) => project.featured);
}

export function projectsInCategory(categorySlug: string, limit = 3): Project[] {
  return projects
    .filter((project) => project.categorySlugs.includes(categorySlug))
    .slice(0, limit);
}

export function projectsForSolution(solutionSlug: string, limit = 3): Project[] {
  return projects
    .filter((project) => project.solutionSlugs.includes(solutionSlug))
    .slice(0, limit);
}

export function projectsInSuburb(suburb: string): Project[] {
  return projects.filter(
    (project) => project.suburb.toLowerCase() === suburb.toLowerCase(),
  );
}

export function projectFilters() {
  return {
    industries: [...new Set(projects.map((project) => project.industry))].sort(),
    categories: categories.map(({ slug, name }) => ({ slug, name })),
    locations: [...new Set(projects.map((project) => project.suburb))].sort(),
    years: [...new Set(projects.map((project) => project.year))].sort((a, b) => b - a),
  };
}
