import Link from "next/link";
import type { Metadata } from "next";
import { categories } from "@/lib/content/categories";
import { coreServices, solutionsFaqs } from "@/lib/content/service-pages";
import { site } from "@/lib/content/site";
import { routes, contactWithContext } from "@/lib/routes";
import { ButtonLink } from "@/components/ui/button";
import { Section } from "@/components/ui/primitives";
import { PageMasthead } from "@/components/ui/page-masthead";
import { MediaSlot } from "@/components/ui/media-slot";
import { FaqList } from "@/components/faq-list";

export const metadata: Metadata = {
  title: { absolute: `Solar, Battery & EV Charging Solutions | ${site.name}` },
  description:
    "Explore Vagus Energy’s engineered solar, battery storage and EV charging solutions for Australian homes and businesses. Start a consultation.",
  alternates: { canonical: routes.whatWeDo },
};

const process = [
  { title: "Assess", body: "We review your usage, site and electricity tariff. For businesses, we also look at interval data, site operations and network connection limits where relevant." },
  { title: "Design", body: "We compare options and show you the recommended system size, estimated annual generation, cost, savings and payback, with the assumptions behind each estimate." },
  { title: "Install", body: "We coordinate equipment, installation and network connection where required, then test and commission your system." },
  { title: "Support", body: "We show you how to read your monitoring data and explain the servicing and warranty support available for your system." },
];

const audiences = [
  { title: "Homeowners", body: "Start with residential solar for lower bills. If you use a lot of power after dark or plan to buy an EV, ask us to include storage or charging in the design." },
  { title: "Small and medium businesses", body: "For offices, retail and workshops operating during the day, solar generation often aligns with demand. We can model the effect using a recent bill or meter data." },
  { title: "Large commercial and industrial sites", body: "We account for demand charges, network limits, storage and sustainability reporting. Your decision-makers can review the financial assumptions in the proposal." },
  { title: "Farms and agribusiness", body: "Irrigation, cooling and processing can draw large amounts of electricity. Design starts with those loads, seasonal peaks and the capacity of your network connection." },
  { title: "Community organisations and schools", body: "We assess whether solar, storage or energy management could help bring down running costs for schools, councils and community buildings." },
];

export default function WhatWeDoPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ItemList",
        itemListElement: coreServices.map((service, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: service.name,
          url: `${site.url}${routes.solution(service.category, service.slug)}`,
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: solutionsFaqs.map(({ title, body }) => ({
          "@type": "Question",
          name: title,
          acceptedAnswer: { "@type": "Answer", text: body },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <PageMasthead
        kicker="Solutions"
        title="Renewable energy solutions, engineered around you"
        lead="A family home with a busy evening routine needs something different from a warehouse running refrigeration all day. We design solar, batteries and EV charging around how your property uses power. Start with one and build from there."
        imageLabel="Renewable energy"
      />

      <Section surface="tint" label="Choose your starting point">
        <h2 className="text-display-3">Choose your starting point</h2>
        <ul className="mt-10 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {coreServices.map((service) => (
            <li key={service.slug} className="flex flex-col border border-hairline p-6">
              <MediaSlot label={service.name} className="aspect-[3/2]" />
              <h3 className="mt-6 text-display-4">{service.name}</h3>
              <p className="mt-3 text-body-sm">{service.description}</p>
              <Link href={routes.solution(service.category, service.slug)} className="mt-auto pt-6 text-body-sm text-accent underline">
                Learn more about {service.name}
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section surface="light" label="How every Vagus solution is built">
        <h2 className="max-w-[22ch] text-display-3">How every Vagus solution is built</h2>
        <ol className="mt-10 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {process.map(({ title, body }) => (
            <li key={title} className="border-t border-hairline pt-6">
              <h3 className="text-display-4">{title}</h3>
              <p className="mt-3 text-body-sm">{body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section surface="cream" label="Why a combined approach works better">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <MediaSlot label="Engineering an integrated energy system" className="aspect-[4/3]" />
          <div>
            <h2 className="max-w-[19ch] text-display-3">Why a combined approach works better</h2>
            <p className="measure mt-6 text-body-lg">Solar generates the power. A battery can store the surplus, and a compatible EV charger can use it to charge your car. Monitoring helps you see what the system is doing.</p>
            <p className="measure mt-6 text-body-lg">Planning together lets us choose compatible equipment from the start. We can also leave room in the design for a battery or charger you plan to add later.</p>
          </div>
        </div>
      </Section>

      <Section surface="light" label="Solutions by customer type">
        <h2 className="text-display-3">Solutions by customer type</h2>
        <ul className="mt-10 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {audiences.map(({ title, body }) => (
            <li key={title} className="border-t border-hairline pt-6">
              <h3 className="text-display-4">{title}</h3>
              <p className="mt-3 text-body-sm">{body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section surface="tint" label="Explore our capabilities">
        <h2 className="text-display-3">Explore our capabilities</h2>
        <ul className="mt-10 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {categories.map((category) => (
            <li key={category.slug} id={category.slug} className="scroll-mt-32 border-t border-hairline pt-6">
              <h3 className="text-display-4">
                <Link href={routes.category(category.slug)} className="hover:text-accent">{category.name}</Link>
              </h3>
              <p className="mt-3 text-body-sm">{category.descriptor}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {category.solutions.map((solution) => (
                  <li key={solution.slug}>
                    {solution.status === "live" ? (
                      <Link href={routes.solution(category.slug, solution.slug)} className="flex min-h-11 items-center border border-hairline px-3 text-body-sm hover:border-accent hover:text-accent">{solution.name}</Link>
                    ) : (
                      <span className="flex min-h-11 items-center gap-2 border border-dashed border-hairline px-3 text-body-sm text-muted">
                        {solution.name}<span className="mono-fact">Coming soon</span>
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Section>

      <Section surface="cream" label="Questions about our solutions">
        <div className="max-w-4xl">
          <h2 className="mb-10 text-display-3">Questions about our solutions</h2>
          <FaqList faqs={solutionsFaqs.map(({ title, body }) => ({ question: title, answer: body }))} />
        </div>
      </Section>

      <Section surface="light" label="Start a consultation">
        <div className="flex flex-col items-start justify-between gap-8 border-t border-hairline pt-12 lg:flex-row lg:items-end">
          <div>
            <h2 className="max-w-[18ch] text-display-3">Not sure what you need?</h2>
            <p className="measure mt-6 text-body-lg">Talk to our team about your property, usage and plans. We’ll explain which combination could work for you and show you the numbers behind it.</p>
          </div>
          <ButtonLink href={contactWithContext("what-we-do")} size="lg">
            {site.consultationCta}
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
