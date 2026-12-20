import Link from "next/link";
import type { Metadata } from "next";
import { routes } from "@/lib/routes";
import { Section } from "@/components/ui/primitives";
import { PageMasthead } from "@/components/ui/page-masthead";
import { FaqList } from "@/components/faq-list";

export const metadata: Metadata = {
  title: { absolute: "Solar & Battery Guides and FAQs | Vagus Energy Resources" },
  description:
    "Practical Australian guides to home and business solar, batteries, EV charging, rebates and energy savings.",
  alternates: { canonical: routes.resources },
};

const guides = [
  {
    title: "Home solar in Australia",
    body: "Start with when you use electricity, how much sunny roof space you have and what your electricity plan pays for exports.",
    href: routes.solution("renewable-energy", "residential-solar"),
  },
  {
    title: "The business case for commercial solar",
    body: "Compare generation against your business’s operating hours. Solar can offset daytime power purchases, and the value depends on your tariff and export conditions.",
    href: routes.solution("renewable-energy", "commercial-solar"),
  },
  {
    title: "Are solar batteries worth it?",
    body: "A battery stores energy for later use. Compare your evening electricity use, available solar generation and backup needs before choosing a capacity.",
    href: routes.solution("renewable-energy", "battery-storage"),
  },
  {
    title: "EV charging at home and at work",
    body: "Consider where vehicles park and how long they stay there. Available supply and demand from other equipment affect how much charging power the site can support.",
    href: routes.category("electric-mobility"),
  },
];

const incentives = [
  {
    title: "How the federal STC discount works",
    body: "Eligible systems can create small-scale technology certificates (STCs). Assigning your certificates to a registered agent may reduce the upfront price. Ask for the value to be shown separately on your quote.",
    sources: [{
      label: "Clean Energy Regulator eligibility and certificates",
      href: "https://cer.gov.au/schemes/renewable-energy-target/small-scale-renewable-energy-scheme/small-scale-technology-certificates",
    }],
  },
  {
    title: "Victorian solar and battery programs",
    body: "Check Solar Victoria for the solar panel rebate. Victoria’s Solar Homes battery loan has closed to new applicants. Check the federal Cheaper Home Batteries Program for current battery support.",
    sources: [
      { label: "Solar Victoria solar panel rebate", href: "https://www.solar.vic.gov.au/solar-panel-rebate" },
      { label: "Solar Victoria battery loan status", href: "https://www.solar.vic.gov.au/solar-battery-loan" },
      { label: "Cheaper Home Batteries Program", href: "https://www.dcceew.gov.au/energy/programs/cheaper-home-batteries" },
    ],
  },
  {
    title: "Tax treatment of business solar",
    body: "Ask your tax adviser which depreciation or capital allowance rules apply to your business, how the system is owned and how it will be used.",
    sources: [{
      label: "Australian Taxation Office general depreciation rules",
      href: "https://www.ato.gov.au/businesses-and-organisations/income-deductions-and-concessions/depreciation-and-capital-expenses-and-allowances/general-depreciation-rules-capital-allowances",
    }],
  },
];

const faqs = [
  {
    question: "How much does solar cost in Victoria?",
    answer: "The price depends on system size, roof and switchboard work, equipment and any incentives you qualify for. Compare itemised quotes for the same scope and confirm what each includes before signing.",
  },
  {
    question: "What size solar system do I need?",
    answer: "Start with your electricity use by time of day and season, then assess sunny roof area, budget and any limits on exporting to the grid. Allow for planned changes such as an electric vehicle.",
  },
  {
    question: "What is a solar feed-in tariff?",
    answer: "It’s the rate your electricity retailer pays you for surplus solar energy you export to the grid. Compare it alongside the price you pay for electricity and the daily supply charge.",
  },
  {
    question: "How does a solar battery work?",
    answer: "A battery stores electricity from solar generation for use later, such as after sunset. If you want power during an outage, you need a system designed and wired for backup.",
  },
  {
    question: "How long does commercial solar take to pay back?",
    answer: "Payback depends on the upfront cost, how much generation the site uses directly, electricity tariffs and export credits. Ask for a site-specific estimate with the assumptions shown.",
  },
  {
    question: "Is solar worth it for farms?",
    answer: "Compare when pumps, refrigeration and processing equipment run with when the array would generate. Seasonal demand, site access and grid export limits can affect the return.",
  },
  {
    question: "How do batteries reduce demand charges?",
    answer: "On tariffs with a demand charge, a battery can discharge while a site’s load is high. The benefit depends on how the tariff measures demand and whether the battery can cover the relevant peaks.",
  },
  {
    question: "How do I install EV charging at work?",
    answer: "Start with how many vehicles need to charge, how long they’re parked and what spare capacity the site has. Ask a licensed electrician to assess the supply and discuss scheduling and load management.",
  },
  {
    question: "How do I choose a solar installer in Australia?",
    answer: "Compare itemised quotes, equipment and warranties. Ask who will install the system and check their electrical licence and Solar Accreditation Australia accreditation.",
  },
  {
    question: "Do solar panels need cleaning?",
    answer: "Cleaning and service needs depend on where the panels are and what accumulates on them. Follow the maintenance schedule from your installer and arrange professional help for roof or electrical work.",
  },
  {
    question: "Does solar affect home insurance?",
    answer: "Ask your insurer how it treats panels, inverters and batteries. Check whether you need to update your policy or the amount you insure the property for.",
  },
  {
    question: "How long does solar grid approval take?",
    answer: "Timing depends on your distributor, the proposed system and any export or network constraints. Ask who is lodging the application and when approval is needed for your installation.",
  },
];

export default function ResourcesPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <PageMasthead
        kicker="Resources"
        title="Clear answers about solar, batteries and energy in Australia"
        lead="Learn how the technology works, what affects the cost and where to check which rebates and incentives apply."
        imageLabel="Solar panels on a residential roof"
      />

      <Section surface="tint" data-treatment="A" label="Start here">
        <h2 className="text-display-3">Start here</h2>
        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          {guides.map((guide) => (
            <li key={guide.title} className="border border-hairline p-6">
              <h3 className="text-display-4">
                <Link href={guide.href} className="hover:text-accent hover:underline">{guide.title}</Link>
              </h3>
              <p className="mt-3 text-body-sm">{guide.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section surface="light" id="incentives" className="scroll-mt-nav" data-treatment="C" label="Rebates and incentives explained">
        <h2 className="text-display-3">Rebates and incentives explained</h2>
        <ul className="mt-10 grid gap-8 lg:grid-cols-3">
          {incentives.map((incentive) => (
            <li key={incentive.title} className="border-t border-hairline pt-6">
              <h3 className="text-display-4">{incentive.title}</h3>
              <p className="mt-3 text-body-sm">{incentive.body}</p>
              <ul className="mt-4 space-y-2 text-body-sm">
                {incentive.sources.map((source) => (
                  <li key={source.href}>
                    <a href={source.href} className="text-accent underline underline-offset-4">{source.label}</a>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-body-sm">Official links checked <time dateTime="2026-12-20">20 December 2026</time>.</p>
      </Section>

      <Section surface="tint" data-treatment="C" label="Frequently asked questions">
        <div className="grid gap-8 lg:grid-cols-[1fr_2fr]">
          <div>
            <h2 className="text-display-3">Frequently asked questions</h2>
            <Link href={routes.faq} className="mt-5 inline-flex min-h-11 items-center text-accent underline underline-offset-4">
              Read more solar and battery FAQs
            </Link>
          </div>
          <FaqList faqs={faqs} />
        </div>
      </Section>
    </>
  );
}
