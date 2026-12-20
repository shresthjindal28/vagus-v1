export const photos = {
  solar: "/photos/solar-farm-valley.webp",
  renewables: "/photos/solar-and-wind.webp",
  residential: "/photos/home-rooftop-solar.webp",
  commercial: "/photos/industrial-rooftop-solar.webp",
  battery: "/photos/battery-installation.webp",
  ev: "/photos/electric-car-charging.webp",
  installation: "/photos/rooftop-installation.webp",
  inverter: "/photos/residential-inverter.webp",
  grid: "/photos/electrical-substation.webp",
  gridBattery: "/photos/grid-battery-storage.webp",
  maintenance: "/photos/maintenance.webp",
  melbourne: "/photos/melbourne.webp",
} as const;

const photoSubjects: [RegExp, string][] = [
  [/charging|\bev\b|fleet|mobility/, photos.ev],
  [/community energy|community batter/, photos.gridBattery],
  [/battery|batteries|storage|off-grid/, photos.battery],
  [/grid|microgrid/, photos.grid],
  [/efficiency|monitoring|heat pump|hot water|inverter/, photos.inverter],
  [/maintenance|servicing/, photos.maintenance],
  [/install|commissioning|engineer|practice|technical/, photos.installation],
  [/commercial|business|industr|farm|manufactur|warehouse/, photos.commercial],
  [/home|residen|house|rooftop/, photos.residential],
  [/renewable|vision|community/, photos.renewables],
];

export function photoFor(label: string): string {
  return photoSubjects.find(([subject]) => subject.test(label.toLowerCase()))?.[1] ?? photos.solar;
}
