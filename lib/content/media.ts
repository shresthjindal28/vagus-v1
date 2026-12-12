export const photos = {
  solar: "/photos/solar.webp",
  renewables: "/photos/renewables.webp",
  residential: "/photos/residential.webp",
  commercial: "/photos/commercial.webp",
  battery: "/photos/battery.webp",
  ev: "/photos/ev.webp",
  installation: "/photos/installation.webp",
  inverter: "/photos/inverter.webp",
  grid: "/photos/grid.webp",
} as const;

const photoSubjects: [RegExp, string][] = [
  [/charging|\bev\b|fleet|mobility/, photos.ev],
  [/battery|batteries|storage|off-grid/, photos.battery],
  [/grid|community energy|microgrid/, photos.grid],
  [/efficiency|monitoring|heat pump|hot water|inverter/, photos.inverter],
  [/install|commissioning|maintenance|engineer|practice|technical/, photos.installation],
  [/commercial|business|industr|farm|manufactur|warehouse/, photos.commercial],
  [/home|residen|house|rooftop/, photos.residential],
  [/renewable|vision|community/, photos.renewables],
];

export function photoFor(label: string): string {
  return photoSubjects.find(([subject]) => subject.test(label.toLowerCase()))?.[1] ?? photos.solar;
}
