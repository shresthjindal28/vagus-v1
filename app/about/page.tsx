import Image from "next/image";
import type { Metadata } from "next";
import { site } from "@/lib/content/site";
import { routes, contactWithContext } from "@/lib/routes";
import { ButtonLink } from "@/components/ui/button";
import { Kicker, Section } from "@/components/ui/primitives";
import { PageMasthead } from "@/components/ui/page-masthead";

export const metadata: Metadata = {
  title: "About",
  description:
    "Vagus Energy is a renewable-infrastructure engineering company operating across Victoria since 2014. NETCC Approved Seller and Solar Victoria Approved Retailer.",
  alternates: { canonical: routes.about },
};

const timeline = [
  { year: "2014", event: "Founded in Victoria as an electrical engineering practice." },
  { year: "2017", event: "First commercial rooftop array above 100 kWp." },
  { year: "2020", event: "Storage and grid-integration division established." },
  { year: "2023", event: "EV charging infrastructure added from driveway to depot." },
  { year: "2026", event: "Community energy and precinct-scale projects." },
];

export default function AboutPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: site.url,
    description: site.positioning,
    areaServed: { "@type": "State", name: "Victoria, Australia" },
    hasCredential: site.accreditations.map((item) => item.label),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <PageMasthead
        kicker="About"
        title="Renewable energy, built by the people who deliver it."
        lead="Since 2014, we’ve designed and delivered renewable energy systems across Victoria. From the first conversation to the final connection, we see the whole system."
        index="02 / The practice"
        imageSrc="/hero-renewable.png"
      >
        <ButtonLink href={contactWithContext("about")}>Start a project</ButtonLink>
      </PageMasthead>

      <Section surface="light" data-treatment="B" label="About Vagus Energy">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <Kicker>About Vagus Energy</Kicker>
            <h2 className="mt-6 text-display-3">One team, from design to installation.</h2>
            <p className="measure mt-6 text-body-lg">
              Our engineers and installation crews work as one team across solar, storage,
              EV charging and grid integration. We make better energy practical for the
              places we live and work.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden bg-surface">
            <Image src="/hero-electrician.jpg" alt="Electrician working on an installation" fill sizes="(max-width: 1023px) 100vw, 50vw" className="object-cover" />
          </div>
        </div>
      </Section>

      <Section surface="dark" data-treatment="B" label="Why we exist">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="relative aspect-[4/3] overflow-hidden bg-surface">
            <Image src="/hero-solar-homes.png" alt="Solar-powered homes in a green valley" fill sizes="(max-width: 1023px) 100vw, 50vw" className="object-cover" />
          </div>
          <div>
            <Kicker>Why we exist</Kicker>
            <h2 className="mt-6 text-display-3">A better energy future takes more than good hardware.</h2>
            <div className="measure mt-6 space-y-4 text-body-lg">
              <p>Homes, businesses and communities need systems designed to work together and keep working long after installation.</p>
              <p>We bring design, equipment and delivery under one roof with practical advice and a team that stays accountable from start to finish.</p>
            </div>
            <ButtonLink href={routes.vision} className="mt-8" variant="secondary">How we think</ButtonLink>
          </div>
        </div>
      </Section>

      <Section surface="tint" data-treatment="C" label="Accreditation">
        <Kicker>Accreditation</Kicker>
        <h2 className="mt-6 max-w-[18ch] text-display-3">Current, verifiable, listed.</h2>
        <ul className="mt-12 grid gap-8 md:grid-cols-3">
          {site.accreditations.map((item) => (
            <li key={item.label} className="border-t border-hairline pt-6">
              <span className="block text-body-lg text-ink">{item.label}</span>
              {item.number ? (
                <span className="mono-fact mt-2 block">{item.number}</span>
              ) : null}
            </li>
          ))}
        </ul>
      </Section>

      <Section surface="light" data-treatment="A" label="Timeline">
        <Kicker>Timeline</Kicker>
        <ol className="mt-12 border-t border-hairline">
          {timeline.map((entry) => (
            <li
              key={entry.year}
              className="flex flex-wrap gap-x-12 gap-y-2 border-b border-hairline py-6"
            >
              <span className="mono-fact w-16 shrink-0">{entry.year}</span>
              <span className="text-body-lg text-ink">{entry.event}</span>
            </li>
          ))}
        </ol>
      </Section>

      <Section surface="dark" data-treatment="F" label="Start a consultation">
        <div className="flex flex-col items-start justify-between gap-8 border-t border-hairline pt-12 lg:flex-row lg:items-end">
          <h2 className="max-w-[16ch] text-display-3">Work with our engineers.</h2>
          <div className="flex flex-wrap gap-4">
            <ButtonLink href={contactWithContext("about")} size="lg">
              {site.consultationCta}
            </ButtonLink>
            <ButtonLink href={routes.careers} variant="secondary" size="lg">
              Careers
            </ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}
