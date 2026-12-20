import { routes } from "@/lib/routes";

export const coreServices = [
  {
    slug: "residential-solar",
    name: "Residential solar",
    category: "renewable-energy",
    description: "Solar panels, inverters and smart monitoring designed around your household, roof and budget. Add a battery or EV charger now or plan for one later.",
  },
  {
    slug: "commercial-solar",
    name: "Commercial solar",
    category: "renewable-energy",
    description: "Solar for offices, farms, factories, warehouses and community buildings. We model the return from your electricity data and schedule installation around your operations.",
  },
  {
    slug: "battery-storage",
    name: "Battery storage",
    category: "renewable-energy",
    description: "Store the energy you generate for later use. Explore home and commercial battery systems for existing or new solar, with backup where specified in the design.",
  },
  {
    slug: "home-ev-charging",
    name: "EV charging",
    category: "electric-mobility",
    description: "Charging for homes, workplaces and fleets. Compatible smart chargers can prioritise surplus solar and manage demand on your electrical supply.",
  },
] as const;

export const solutionsFaqs = [
  { title: "Can I start with solar and add a battery later?", body: "Yes. We can design a new solar system with space and compatible equipment for a battery later." },
  { title: "Do I need to replace my old solar system to add a battery?", body: "Many existing systems can be retrofitted. We check the inverter and switchboard and explain whether any equipment needs to change." },
  { title: "How long does it take to get a system installed?", body: "The timeline depends on site conditions, equipment, approvals and grid connection. Your proposal sets out the schedule for your property or business." },
  { title: "Do you work with renters or apartment owners?", body: "If you rent or share a building, start by checking what your property owner or owners corporation will allow. Tell us about any restrictions during your consultation." },
  { title: "What warranties come with a Vagus system?", body: "Warranty terms depend on the equipment and installation. Ask us to explain the product and workmanship coverage in your proposal." },
  { title: "How do I get a quote?", body: "Start a consultation and send us a recent electricity bill. We’ll review it with you and prepare a proposal based on your property and usage." },
];

type ServiceSection = {
  heading: string;
  id?: string;
  paragraphs?: string[];
  items?: { title: string; body: string }[];
  links?: { label: string; href: string }[];
  ordered?: boolean;
  checked?: boolean;
};

type ServicePage = {
  title: string;
  description: string;
  heading: string;
  lead: string;
  sections: ServiceSection[];
  faqHeading: string;
  faqs: { title: string; body: string }[];
  cta: { title: string; body: string; label: string };
};

const certificates = {
  label: "Small-scale Technology Certificates · Clean Energy Regulator",
  href: "https://cer.gov.au/schemes/renewable-energy-target/small-scale-renewable-energy-scheme/small-scale-technology-certificates",
};
const victoriaSolar = {
  label: "Solar panel rebate · Solar Victoria",
  href: "https://www.solar.vic.gov.au/solar-panel-rebate",
};
const batteryProgram = {
  label: "Cheaper Home Batteries Program · Australian Government",
  href: "https://www.dcceew.gov.au/energy/programs/cheaper-home-batteries",
};
const batteryLink = {
  label: "Explore battery storage",
  href: routes.solution("renewable-energy", "battery-storage"),
};
const chargingLink = {
  label: "Explore EV charging",
  href: routes.solution("electric-mobility", "home-ev-charging"),
};

export const servicePages: Readonly<Partial<Record<string, ServicePage>>> = {
  "residential-solar": {
    title: "Home Solar Panels & Batteries Victoria",
    description: "Cut your power bills with a home solar system designed around your household. Explore solar panels, battery-ready design and local support from Vagus Energy.",
    heading: "Home solar systems designed around the way you live",
    lead: "Your air conditioner works hardest on the days your roof could be producing the most power. Vagus Energy designs home solar around your electricity bills, your roof, your routine and what you’re planning next.",
    sections: [
      {
        heading: "Why a designed system beats an off-the-shelf one",
        paragraphs: ["Two homes on the same street can need very different solar systems. One uses most of its power during the day. The other is empty until six. Roof orientation, shade and plans for an electric vehicle, pool or battery all matter.", "We review your bills, roof, switchboard and grid connection. The assessment informs how many panels you need, where they go, which inverter suits them and whether a battery makes sense now or later."],
      },
      {
        id: "specifications",
        heading: "What’s included in a Vagus home solar system",
        items: [
          { title: "Quality solar panels", body: "We select panels for your roof, considering efficiency, performance in heat and the manufacturer’s warranty and local support." },
          { title: "A matched inverter", body: "The inverter converts the power from your panels into electricity your home can use. We match it to your solar array and any planned battery." },
          { title: "Battery-ready or battery-included design", body: "We plan space, equipment and cabling around the storage you need now or want to add later." },
          { title: "Mounting and cabling", body: "We choose mounting suited to your roof type and consider the site’s exposure when planning the installation." },
          { title: "Monitoring you can read", body: "We set up monitoring and show you how to see what your system generates and, where consumption monitoring is included, how much power your home uses." },
        ],
      },
      {
        heading: "How much can I save with solar?",
        paragraphs: ["Your savings depend on system size, the share of your electricity use that falls during daylight hours, your electricity rates and your feed-in tariff. The more solar you use directly, the less electricity you buy from the grid.", "We model your estimated annual generation, how much you’ll use on site, what you might export to the grid and how that could affect your bill."],
      },
      {
        heading: "Solar rebates and incentives for Australian homes",
        items: [
          { title: "The federal STC discount", body: "Eligible rooftop systems can earn Small-scale Technology Certificates. Assigning the certificates to a registered agent may reduce the upfront price." },
          { title: "Victorian and other state programs", body: "Check Solar Victoria for current rebates, finance options and eligibility. We review which incentives may apply at quote stage." },
          { title: "Battery incentives", body: "If you’re considering storage, check the Australian Government’s Cheaper Home Batteries Program for current eligibility." },
        ],
        links: [certificates, victoriaSolar, batteryProgram],
        checked: true,
      },
      {
        heading: "Our home solar process",
        ordered: true,
        items: [
          { title: "Consultation and bill review", body: "Share a recent bill and tell us about your household, goals and budget." },
          { title: "Roof and switchboard assessment", body: "We assess your roof, shade, switchboard and meter, with a site visit where needed." },
          { title: "A clear proposal with payback", body: "Review the recommended system, expected generation, estimated savings, pricing and payback assumptions." },
          { title: "Installation and testing", body: "The installation team fits and tests the system on the agreed schedule." },
          { title: "Approvals, connection and switch-on", body: "We coordinate the network paperwork and meter changes where required, then confirm the system is operating." },
          { title: "Monitoring and aftercare", body: "We set up monitoring, walk you through the app and explain how to get support." },
        ],
      },
      {
        heading: "Things to consider before you go solar",
        items: [
          { title: "Your roof", body: "Orientation and shade affect when and how much your panels generate. East and west arrays can suit homes with morning and afternoon demand." },
          { title: "Your electricity plan", body: "Your rates and feed-in tariff affect the return. Review your plan once you know how much power you’re likely to use and export." },
          { title: "Your future plans", body: "Tell us if you’re considering an EV, heat pump, induction cooktop or pool so we can account for the added load." },
          { title: "Your home’s electrical condition", body: "An older switchboard may need upgrading. We check early so you can include that work in your decision." },
          { title: "Insurance and property", body: "Ask your insurer about covering the new system. If you live in a strata or heritage property, check which approvals apply before work begins." },
        ],
      },
      {
        heading: "How solar and a battery work together",
        paragraphs: ["Solar panels generate power during daylight hours. A battery stores surplus generation for later. With equipment designed for backup, it can also keep selected circuits running during an outage.", "We can model solar on its own and solar with a battery so you can compare the upfront cost, bill savings and payback."],
        links: [batteryLink],
      },
    ],
    faqHeading: "Home solar FAQs",
    faqs: [
      { title: "How many panels do I need?", body: "The right number depends on how much electricity you use, how much roof space you have and your plans for electrification. We size the system from your bills and roof assessment." },
      { title: "How long does installation take?", body: "Timing depends on the site, the proposed equipment, approvals and grid connection. We confirm your schedule in the proposal." },
      { title: "Will solar work on cloudy days?", body: "Yes. Panels still generate power in overcast weather, although their output is lower." },
      { title: "What happens during a blackout?", body: "Standard grid-connected systems switch off during a blackout for safety. A system with battery backup can keep selected circuits running, subject to its design and available charge." },
      { title: "How long do solar panels last?", body: "Output declines gradually and warranty periods vary by model. We explain the panel performance warranty and inverter warranty in your proposal." },
      { title: "Do I need to clean my panels?", body: "That depends on their location and how much dirt and debris accumulate. We explain appropriate care at handover." },
      { title: "Can I install solar if I am renting?", body: "You’ll need to speak to the owner first. We can prepare a proposal for them to consider." },
      { title: "Can I add panels or a battery later?", body: "Often, yes. Tell us what you may add so we can check equipment compatibility, roof space and network limits as part of the design." },
    ],
    cta: { title: "Start your home solar journey", body: "Tell us about your home. We’ll work through the numbers with you and explain the options.", label: "Request a home solar quote" },
  },
  "commercial-solar": {
    title: "Commercial Solar Installation Australia",
    description: "Reduce operating costs with commercial solar engineered around your site, tariffs and operations. Book a consultation with Vagus Energy.",
    heading: "Commercial solar that turns your roof into a business asset",
    lead: "Your energy bill moves with electricity prices and network charges. We analyse how your site uses power, design a system around your operations and show the projected costs and savings before you commit.",
    sections: [
      {
        heading: "Why businesses are turning to solar",
        paragraphs: ["Generating electricity on site can reduce what you buy from the grid. For businesses with strong daytime demand, solar generation can line up closely with their operating hours. Monitoring also gives your team a record of how much electricity the system generates and how much you use on site."],
      },
      {
        heading: "Who we build for",
        items: [
          { title: "Warehouses and manufacturing", body: "Rooftop solar can offset power used by machinery, refrigeration and other loads during daytime shifts." },
          { title: "Offices and retail", body: "Lighting, cooling and equipment often run while solar is generating." },
          { title: "Farms and agribusiness", body: "Planning accounts for irrigation, cooling or processing loads, seasonal peaks and rural network constraints." },
          { title: "Schools, councils and community organisations", body: "Regular daytime use can make solar a good fit for public and community buildings." },
          { title: "Hospitality and healthcare", body: "We consider continuous demand and whether storage designed for backup would be useful for critical loads." },
        ],
      },
      {
        id: "specifications",
        heading: "From load profile to switch-on",
        ordered: true,
        items: [
          { title: "Start with your data", body: "We analyse your bills and interval meter data where available to see when you use power, how high your peaks are and how your tariff affects the bill." },
          { title: "Assess the site", body: "We review roof area, structure and condition, site access, electrical infrastructure and network connection limits." },
          { title: "Model the return", body: "The proposal covers expected generation, on-site consumption, project cost, estimated savings and payback. We include tariff and performance assumptions so your finance team can review them." },
          { title: "Coordinate approvals and compliance", body: "We plan for network approval, protection, metering and commissioning requirements for your site." },
          { title: "Schedule around your operations", body: "We plan site access, installation and any required shutdowns with your team." },
          { title: "Monitor the result", body: "We set up performance reporting your finance, operations or sustainability team can use." },
        ],
      },
      {
        heading: "The business case for commercial solar",
        items: [
          { title: "Lower and more predictable energy costs", body: "Using the power you generate on site can reduce exposure to grid prices. The proposal shows how much you’re likely to use under your current tariff." },
          { title: "Tax and financing options", body: "Talk to your accountant about current depreciation and asset rules and how different ways of paying for the system could affect your business." },
          { title: "Sustainability reporting", body: "Use metered generation and consumption data to support reporting on electricity use and emissions." },
          { title: "Resilience with storage", body: "A battery can reduce demand peaks and, if designed for backup, support critical equipment during an outage." },
        ],
      },
      {
        heading: "Commercial battery storage and EV charging",
        paragraphs: ["Storage can shift surplus solar into later hours or help reduce demand charges. EV charging can put on-site generation to work for staff, customers and company vehicles. We consider these additions during design, including the electrical and network capacity they’ll need."],
        links: [batteryLink, { label: "Explore workplace charging", href: routes.solution("electric-mobility", "commercial-ev-charging") }],
      },
      {
        heading: "How we manage your project",
        paragraphs: ["We agree on the scope, installation schedule and site access with your team. At handover, we explain how to monitor the system and review the commissioning documentation with you."],
      },
    ],
    faqHeading: "Commercial solar FAQs",
    faqs: [
      { title: "How big a system can my business install?", body: "Size depends on roof area and structure, available network capacity, your electricity use and your budget. We assess all four." },
      { title: "How much does commercial solar cost?", body: "Cost depends on system size and complexity, including the roof, electrical work and any network requirements. We provide an itemised quote after reviewing the site and your bills." },
      { title: "What is the payback period?", body: "It depends on your demand, tariff, installation cost and any applicable incentives. We model payback for your site and show the inputs we used." },
      { title: "Can we finance it?", body: "Businesses can explore upfront purchase, equipment finance, leasing or a power purchase agreement. Your accountant or finance provider can help you compare the options." },
      { title: "Who owns the roof and the system if we lease the building?", body: "Check your lease with the owner and your advisers. Agree in writing who owns the system, how the savings are shared and what happens at the end of the lease." },
      { title: "Will construction disrupt our operations?", body: "We agree on access and any electrical shutdowns with your team. Much of the work takes place on the roof and around the electrical infrastructure." },
      { title: "Do you maintain systems after installation?", body: "We offer solar maintenance and can discuss monitoring, servicing and warranty support for your system during the consultation." },
    ],
    cta: { title: "Let’s model your business case", body: "Share a recent electricity bill or your interval data. We’ll walk you through how solar could change your costs and the assumptions behind the estimate.", label: "Book a commercial consultation" },
  },
  "battery-storage": {
    title: "Home & Business Battery Storage Australia",
    description: "Store your solar energy and use it when you need it. Vagus Energy designs home and commercial battery systems around your electricity use and backup needs.",
    heading: "Battery storage: keep the sun you paid for",
    lead: "Your solar panels may make more electricity than you can use in the middle of the day. A battery can store some of that surplus so it’s available when you need it, including during your busiest hours after sunset.",
    sections: [
      {
        heading: "What a battery actually does",
        paragraphs: ["Surplus solar charges the battery during the day. When the sun goes down or demand exceeds solar generation, the battery can discharge to meet some of the load. Storing surplus solar can reduce the amount you buy from the grid later.", "A battery can also shift usage away from higher-priced periods or supply selected circuits during an outage if the system is designed for backup."],
      },
      {
        heading: "Is a battery right for you?",
        items: [
          { title: "When storage can make sense", body: "A battery is worth modelling if you use more power after dark, pay high peak rates, receive a low feed-in credit or want backup for essential circuits." },
          { title: "When you could wait", body: "If you use most of your solar as it’s generated, earn a strong feed-in credit or need to keep upfront costs down, consider a battery-ready system. We can compare both options." },
        ],
      },
      {
        id: "specifications",
        heading: "How we size your battery",
        paragraphs: ["We review evening and overnight consumption, surplus solar, your tariff and your backup goals. Capacity in kilowatt-hours determines how much energy you can store. Power in kilowatts determines how much the battery can supply at once."],
      },
      {
        heading: "Battery options we install",
        items: [
          { title: "Home batteries", body: "We assess usable capacity, output, backup capability, room for expansion and how the battery would work with your solar." },
          { title: "AC-coupled and DC-coupled systems", body: "An AC-coupled battery may suit an existing solar system. A hybrid inverter may suit a new solar and battery installation. We check compatibility before recommending either." },
          { title: "Commercial and industrial storage", body: "Storage can reduce demand peaks, shift solar to later hours or help support critical loads where the system includes backup." },
        ],
      },
      {
        heading: "Backup power during an outage",
        paragraphs: ["A battery with backup capability can supply designated circuits, such as the fridge, lights or internet equipment. How long it lasts depends on the battery’s available charge, its output rating and how much those circuits draw. We review the loads you want to keep running and explain what each design can support."],
      },
      {
        heading: "Incentives for batteries",
        paragraphs: ["Check the Australian Government’s Cheaper Home Batteries Program for eligibility. Victoria’s Solar Homes battery loan has closed to new applicants. During the consultation we explain how any applicable incentive affects the proposed cost."],
        links: [batteryProgram, { label: "Battery loan status · Solar Victoria", href: "https://www.solar.vic.gov.au/solar-battery-loan" }],
        checked: true,
      },
      {
        heading: "Battery safety, installation and compliance",
        paragraphs: ["The site assessment covers placement, access, clearances, electrical protection and manufacturer requirements. We confirm a suitable location and explain how the battery will be installed and tested before work begins."],
      },
      {
        heading: "The life of a battery",
        paragraphs: ["A battery gradually loses capacity over time. Usage, temperature and the product itself influence its lifespan. We explain the proposed product’s warranty, including any cycle or retained-capacity terms, and the support available after handover."],
      },
      {
        heading: "Pairing a battery with EV charging",
        paragraphs: ["A battery may cover part of your evening EV charging with power stored earlier in the day. If you usually park at home during daylight hours, a compatible charger can use surplus solar as it’s generated. We look at your driving and charging habits before sizing either."],
        links: [chargingLink],
      },
      {
        heading: "Our battery process",
        ordered: true,
        items: [
          { title: "Usage and tariff review", body: "We review your bills, retail plan and available meter data, especially your evening usage." },
          { title: "Site and system assessment", body: "We check your solar equipment, inverter, switchboard and proposed battery location." },
          { title: "A proposal with and without storage", body: "Compare cost, incentives where applicable and estimated payback before deciding when to proceed." },
          { title: "Installation and commissioning", body: "We set up the equipment and test the operating modes, including backup where specified." },
          { title: "Monitoring and optimisation", body: "We show you how to track charging and discharging and explain how tariff or usage changes may affect your settings." },
        ],
      },
    ],
    faqHeading: "Battery FAQs",
    faqs: [
      { title: "How long does a home battery last?", body: "Lifespan depends on the battery, where it’s installed and how it’s used. Your proposal explains the manufacturer’s warranty for the model we recommend." },
      { title: "Can I add a battery to my existing solar system?", body: "Often, yes. We check your inverter, switchboard and solar generation to see which options fit." },
      { title: "Will a battery power my whole house in a blackout?", body: "It depends on the system’s backup configuration, available charge and output rating. Tell us which circuits matter most so we can design around those loads." },
      { title: "How much does a home battery cost?", body: "The cost depends on capacity, equipment, backup requirements and any switchboard work. We show installation costs and applicable incentives in your proposal." },
      { title: "Does a battery increase the value of my home?", body: "A battery can appeal to buyers who value lower bills or backup. The effect on resale value varies." },
      { title: "Can a battery work without solar?", body: "Some systems can charge from the grid. The financial case depends on what you pay to charge it and which higher-priced usage it offsets." },
      { title: "What maintenance does a battery need?", body: "Follow the manufacturer’s requirements for the model installed. At handover we explain what to check and how to get support." },
    ],
    cta: { title: "Find out if a battery pays off for you", body: "Send us a recent bill so we can model your usage and explain what adding storage could change.", label: "Request a battery assessment" },
  },
  "home-ev-charging": {
    title: "EV Charger Installation Victoria",
    description: "Charge your electric vehicle with your own solar. Explore Vagus Energy’s home, workplace and fleet EV charging installation and load management.",
    heading: "Drive on sunshine: EV charging powered by your own solar",
    lead: "Charge on surplus solar during the day or schedule charging around your electricity plan. Vagus Energy plans how the charger, vehicle, solar, battery and switchboard will work together at your home, workplace or depot.",
    sections: [
      {
        heading: "Why EV charging needs planning",
        paragraphs: ["An EV can draw significant power for several hours. We assess your supply, switchboard capacity, parking location, driving pattern and electricity plan before recommending equipment and a charging schedule."],
      },
      {
        heading: "Charging solutions for every setting",
        items: [
          { title: "Home EV chargers", body: "A compatible home charger can schedule charging, respond to solar generation and show energy use in an app. We assess your garage, carport or outdoor location and plan the circuit and cabling." },
          { title: "Workplace charging", body: "Plan charging around your car park, electrical capacity and the needs of staff and visitors. Tell us if you need access control or usage tracking." },
          { title: "Fleet charging", body: "We plan depot charging around vehicle schedules and site capacity, using load management and integrating solar or storage where it makes sense." },
        ],
        links: [
          { label: "Explore workplace charging", href: routes.solution("electric-mobility", "commercial-ev-charging") },
          { label: "Explore fleet infrastructure", href: routes.solution("electric-mobility", "fleet-infrastructure") },
        ],
      },
      {
        heading: "Smart charging: using your solar first",
        paragraphs: ["A compatible smart charger can adjust the charging rate to use surplus solar. If you’re away during the day, you can schedule charging for lower-priced periods where your plan offers them. Load management can reduce the charger’s draw while other large appliances are running."],
      },
      {
        id: "specifications",
        heading: "Choosing the right charger",
        items: [
          { title: "Charging speed", body: "We match charging speed to your driving pattern, vehicle’s onboard charger and electrical supply. Single-phase charging can suit overnight use. Faster charging may be possible with three-phase supply and a compatible vehicle." },
          { title: "Vehicle compatibility", body: "We check your vehicle’s connector and its supported charging speed before recommending a charger." },
          { title: "Smart features", body: "Scheduling, solar integration, load balancing and app control are available on compatible chargers. We explain which features suit your installation." },
          { title: "Outdoor installation", body: "We choose equipment with a suitable weather rating and plan where to route and protect the cables." },
        ],
      },
      {
        heading: "Installation: what to expect",
        ordered: true,
        items: [
          { title: "Consultation and site check", body: "We review your vehicle and charging habits, then check the switchboard, supply and proposed charger location." },
          { title: "An itemised quote", body: "The quote covers equipment, cabling, installation and any required switchboard work." },
          { title: "Installation by licensed electricians", body: "The electrician installs the charger, tests the circuit and confirms it operates as designed." },
          { title: "Setup and handover", body: "We show you how to use the charger and configure scheduling and app features where available." },
        ],
      },
      {
        heading: "What does it cost to charge an EV at home?",
        paragraphs: ["Running cost depends on your electricity rate, vehicle efficiency and how much you drive. We can estimate a cost per kilometre from your vehicle and electricity plan, including how charging from surplus solar could change it."],
      },
      {
        heading: "Incentives and costs",
        paragraphs: ["Charging programs have specific funding windows and eligibility rules. Check current government information for your location and type of installation. For business tax treatment, discuss the equipment and your circumstances with your accountant."],
        links: [
          { label: "Zero emissions vehicles · Energy Victoria", href: "https://www.energy.vic.gov.au/renewable-energy/zero-emission-vehicles" },
          { label: "Australian Government grants and programs", href: "https://business.gov.au/grants-and-programs" },
        ],
        checked: true,
      },
      {
        heading: "Planning for a future EV",
        paragraphs: ["If you’re building, renovating or considering an EV, we can assess switchboard capacity and plan a cable route so you have options when you’re ready for a charger."],
      },
    ],
    faqHeading: "EV charging FAQs",
    faqs: [
      { title: "How much does a home EV charger cost to install?", body: "Costs depend on the equipment, distance from the switchboard, cable route and any electrical upgrades. Your quote itemises those costs after the site check." },
      { title: "Can I charge my EV with solar?", body: "Yes. A compatible smart charger can start or adjust charging to use surplus solar during the day." },
      { title: "Do I need a three-phase charger?", body: "Single-phase charging suits many EV drivers. We check your supply, vehicle and mileage to recommend a charging speed." },
      { title: "Can I just plug into a normal power point?", body: "Ask a licensed electrician to check your wiring and the manufacturer’s requirements before regularly using a portable charger. A dedicated charging circuit can support faster charging." },
      { title: "Do I need approval to install a charger?", body: "Requirements depend on the size and location of the installation. Shared parking or larger sites may require building or network approval. Ask us to check what applies at your site." },
      { title: "Can I take the charger with me if I move?", body: "A licensed electrician can assess whether your charger can be removed and fitted at the new property." },
      { title: "Can you install workplace or fleet chargers?", body: "Yes. We design charging for workplaces and fleets, with load management and solar integration where suitable." },
    ],
    cta: { title: "Get your EV charging plan", body: "Tell us about your vehicle, property and driving habits. We’ll recommend a charger, explain the cost and plan how it fits with your electrical supply and solar.", label: "Start a consultation" },
  },
};
