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
    body: "Use Solar Victoria to check eligibility for the Victorian solar panel rebate. Check the separate Australian Government program for battery support and the rules that apply to your installation.",
    sources: [
      { label: "Solar Victoria solar panel rebate", href: "https://www.solar.vic.gov.au/solar-panel-rebate" },
      { label: "Cheaper Home Batteries Program", href: "https://www.dcceew.gov.au/energy/programs/cheaper-home-batteries" },
    ],
  },
  {
    title: "Tax treatment of business solar",
    body: "Ask your tax adviser which depreciation or capital allowance rules apply to your business, how the system is owned and how it will be used.",
    sources: [{
      label: "Australian Taxation Office guide to depreciating assets",
      href: "https://www.ato.gov.au/law/view/document?docid=SAV%2FDEPRECIATING",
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

      <Section surface="light" data-treatment="C" label="Rebates and incentives explained">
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
