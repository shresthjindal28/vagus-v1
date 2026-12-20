import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { allSolutions, findSolution } from "@/lib/content/categories";
import { projectsForSolution } from "@/lib/content/projects";
import { photos } from "@/lib/content/media";
import { servicePages } from "@/lib/content/service-pages";
import { site } from "@/lib/content/site";
import { routes, contactWithContext } from "@/lib/routes";
import { ButtonLink } from "@/components/ui/button";
import { Kicker, Section, TierBadge } from "@/components/ui/primitives";
import { MediaSlot } from "@/components/ui/media-slot";
import { Breadcrumbs } from "@/components/nav/breadcrumbs";
import { SolutionSubBar } from "@/components/solution-sub-bar";
import { FaqList } from "@/components/faq-list";

export function generateStaticParams() {
  return allSolutions()
    .filter((solution) => solution.status === "live")
    .map((solution) => ({
      category: solution.category.slug,
      solution: solution.slug,
    }));
}

export async function generateMetadata({
  params,
}: PageProps<"/what-we-do/[category]/[solution]">): Promise<Metadata> {
  const { category, solution: solutionSlug } = await params;
  const solution = findSolution(category, solutionSlug);
  if (!solution) return {};
  const service = servicePages[solution.slug];

  return {
    title: service ? { absolute: `${service.title} | ${site.name}` } : `${solution.name} — Victoria`,
    description: service?.description ?? solution.outcome,
    alternates: {
      canonical: routes.solution(solution.category.slug, solution.slug),
    },
  };
}

const systemStages = [
  { title: "Generate", detail: "Solar energy from your roof", icon: "M12 3v2m0 14v2M3 12h2m14 0h2M5.6 5.6 7 7m10 10 1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0" },
  { title: "Store", detail: "Energy ready when you need it", icon: "M9 4V2h6v2M6 4h12v18H6zM13 8l-3 5h4l-3 5" },
  { title: "Use", detail: "Power your building and your drive", icon: "m3 11 9-8 9 8M5 9v12h14V9M10 21v-7h4v7" },
  { title: "Optimise", detail: "Monitor, manage and fine-tune", icon: "M4 3v18h17M8 16l4-5 4 2 5-7" },
];

const keyFeatures = [
  {
    title: "Designed to your load profile",
    body: "Sized to how the building actually draws power, not a catalogue default.",
  },
  {
    title: "Network-aware engineering",
    body: "Export limits, switchboard and connection constraints resolved before install.",
  },
  {
    title: "Battery- and EV-ready",
    body: "Architecture sized so storage or charging can be added without re-engineering.",
  },
  {
    title: "One accountable team",
    body: "The engineer who designs the system stays with it through commissioning.",
  },
  {
    title: "Measured after handover",
    body: "Performance is monitored against the design and tuned, not assumed.",
  },
  {
    title: "Single warranty relationship",
    body: "Workmanship and equipment answer to one party, not a chain of subcontractors.",
  },
];

const batteryFeatures = [
  {
    title: "Usable capacity and reserve",
    body: "Define the usable kWh, reserve level and expected household or business loads in the proposed design.",
  },
  {
    title: "Inverter compatibility",
    body: "Check the proposed battery against the existing or planned inverter and the AC- or DC-coupled architecture.",
  },
  {
    title: "Essential-circuit backup",
    body: "Identify essential circuits, changeover equipment and backup limitations before choosing a system. Backup is included only where specified in the design.",
  },
  {
    title: "Charge and discharge power",
    body: "Match the proposed power rating to peak demand and the appliances expected to run together, alongside the storage capacity.",
  },
  {
    title: "Placement and access",
    body: "Confirm the installation location, access, clearances and manufacturer siting requirements during the site assessment.",
  },
  {
    title: "Commissioning and monitoring",
    body: "Include charge and discharge checks, backup testing where specified, monitoring setup and operating guidance in the handover plan.",
  },
];

const installProcess = [
  { when: "Wk 0", title: "Site assessment" },
  { when: "Wk 1", title: "Engineered design" },
  { when: "Wk 2", title: "Approvals" },
  { when: "Wk 4", title: "Installation" },
  { when: "Wk 5", title: "Switch-on" },
];

function CoreServiceContent({
  name,
  slug,
  service,
}: {
  name: string;
  slug: string;
  service: NonNullable<(typeof servicePages)[string]>;
}) {
  const contextHref = contactWithContext(slug);
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faqs.map(({ title, body }) => ({
      "@type": "Question",
      name: title,
      acceptedAnswer: { "@type": "Answer", text: body },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Section surface="cream" data-treatment="B" label={name}>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <Kicker>{name}</Kicker>
            <h1 className="mt-6 max-w-[18ch] text-display-2">{service.heading}</h1>
            <p className="measure mt-6 text-body-lg">{service.lead}</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <ButtonLink href={contextHref} size="lg">{service.cta.label}</ButtonLink>
              <ButtonLink href="#specifications" variant="secondary" size="lg">View specifications</ButtonLink>
            </div>
          </div>
          <MediaSlot label={name} className="aspect-[4/3]" />
        </div>
      </Section>

      {service.sections.map(({ heading, id, paragraphs, items, ordered, links, checked }, index) => {
        const List = ordered ? "ol" : "ul";
        return (
          <Section
            key={heading}
            id={id}
            surface={index % 2 === 0 ? "light" : "tint"}
            className={id ? "scroll-mt-32" : undefined}
            label={heading}
          >
            <h2 className="max-w-[26ch] text-display-3">{heading}</h2>
            {paragraphs?.map((paragraph) => (
              <p key={paragraph} className="measure mt-6 text-body-lg">{paragraph}</p>
            ))}
            {items ? (
              <List className="mt-10 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
                {items.map(({ title, body }, itemIndex) => (
                  <li key={title} className="border-t border-hairline pt-6">
                    {ordered ? <span className="kicker">Step {itemIndex + 1}</span> : null}
                    <h3 className="text-display-4">{title}</h3>
                    <p className="mt-3 text-body-sm">{body}</p>
                  </li>
                ))}
              </List>
            ) : null}
            {links ? (
              <ul className="mt-8 space-y-3">
                {links.map(({ label, href }) => (
                  <li key={href}>
                    <Link href={href} className="text-body-sm text-accent underline">{label}</Link>
                  </li>
                ))}
              </ul>
            ) : null}
            {checked ? <p className="mt-6 text-body-sm">Official links checked <time dateTime="2026-12-20">20 December 2026</time>.</p> : null}
          </Section>
        );
      })}

      <Section surface="cream" label={service.faqHeading}>
        <div className="max-w-4xl">
          <h2 className="mb-10 text-display-3">{service.faqHeading}</h2>
          <FaqList faqs={service.faqs.map(({ title, body }) => ({ question: title, answer: body }))} />
        </div>
      </Section>

      <Section surface="light" label={service.cta.title}>
        <div className="flex flex-col items-start justify-between gap-8 border-t border-hairline pt-12 lg:flex-row lg:items-end">
          <div>
            <h2 className="max-w-[20ch] text-display-3">{service.cta.title}</h2>
            <p className="measure mt-6 text-body-lg">{service.cta.body}</p>
          </div>
          <ButtonLink href={contextHref} size="lg">{service.cta.label}</ButtonLink>
        </div>
      </Section>
    </>
  );
}

export default async function SolutionPage({
  params,
}: PageProps<"/what-we-do/[category]/[solution]">) {
  const { category: categorySlug, solution: solutionSlug } = await params;
  const solution = findSolution(categorySlug, solutionSlug);
  if (!solution || solution.status !== "live") notFound();
  const service = servicePages[solution.slug];

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: solution.name,
    description: service?.description ?? solution.outcome,
    provider: { "@type": "Organization", name: site.name, url: site.url },
    areaServed: { "@type": "State", name: "Victoria, Australia" },
    url: `${site.url}${routes.solution(solution.category.slug, solution.slug)}`,
  };

  return (
    <div data-surface="cream">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <Breadcrumbs
        trail={[
          { label: "What we do", href: routes.whatWeDo },
          { label: solution.category.name, href: routes.category(solution.category.slug) },
          {
            label: solution.name,
            href: routes.solution(solution.category.slug, solution.slug),
          },
        ]}
      />

      <SolutionSubBar
        name={solution.name}
        contextHref={contactWithContext(solution.slug)}
      />

      {service ? (
        <CoreServiceContent name={solution.name} slug={solution.slug} service={service} />
      ) : (
        <OtherSolutionContent solution={solution} />
      )}
    </div>
  );
}

function OtherSolutionContent({ solution }: { solution: NonNullable<ReturnType<typeof findSolution>> }) {
  const relatedProjects = projectsForSolution(solution.slug);
  const specs = (solution.spec ?? "").split("·").map((part) => part.trim()).filter(Boolean);

  return (
    <>
      <Section surface="cream" data-treatment="B" label={solution.name}>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <Kicker>
              {solution.category.index} / {solution.category.name}
            </Kicker>
            <span className="mt-4 inline-flex">
              <TierBadge tier={solution.tier} />
            </span>
            <h1 className="mt-6 max-w-[14ch] text-display-2">{solution.outcome}</h1>
            <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
              {specs.map((spec) => (
                <li key={spec} className="mono-fact">
                  {spec}
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap gap-4">
              <ButtonLink href={contactWithContext(solution.slug)} size="lg">
                {site.consultationCta}
              </ButtonLink>
              <ButtonLink href="#specifications" variant="secondary" size="lg">
                View specifications
              </ButtonLink>
            </div>
          </div>
          <MediaSlot label={solution.name} className="aspect-[4/3]" />
        </div>
      </Section>

      <Section surface="cream" data-treatment="D" label="System architecture">
        <Kicker>Connected by design</Kicker>
        <h2 className="mt-6 text-display-3">Every part. Working together.</h2>
        <p className="measure mt-4 text-body-lg">Your system is designed around your property, your usage and your plans.</p>
        <ol className="mt-10 grid gap-px border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-4">
          {systemStages.map((stage) => (
            <li key={stage.title} className="bg-bg p-6">
              <svg className="size-8 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={stage.icon} />
              </svg>
              <h3 className="mt-4 text-display-4">{stage.title}</h3>
              <p className="mt-3 text-body-sm">{stage.detail}</p>
            </li>
          ))}
        </ol>
        <p className="mono-fact mt-6">Components depend on your engineered design.</p>
      </Section>

      <Section surface="light" data-treatment="A" label="Key features">
        <Kicker>Key features</Kicker>
        <ul className="mt-10 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {(solution.slug === "battery-storage" ? batteryFeatures : keyFeatures).map((feature) => (
            <li key={feature.title} className="border-t border-hairline pt-6">
              <h3 className="text-display-4">{feature.title}</h3>
              <p className="mt-3 text-body-sm">{feature.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section surface="tint" data-treatment="C" label="Installation process">
        <Kicker>Installation</Kicker>
        <h2 className="mt-6 max-w-[18ch] text-display-3">From assessment to switch-on.</h2>
        <p className="measure mt-6 text-body-sm">
          This five-week schedule is illustrative. Timing is confirmed for each project and depends on site assessment, network approvals and equipment availability.
        </p>
        <ol className="mt-12 grid gap-px border border-hairline bg-hairline md:grid-cols-2 xl:grid-cols-5">
          {installProcess.map((step) => (
            <li key={step.title} className="bg-bg p-6">
              <span className="kicker">{step.when}</span>
              <span className="mt-3 block text-body-sm text-ink">{step.title}</span>
            </li>
          ))}
        </ol>
      </Section>

      <Section surface="cream" data-treatment="A" label="Installation photography">
        <Kicker>On site</Kicker>
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {["Commissioning", "Switchboard", "Array"].map((label) => (
            <li key={label}>
              <MediaSlot label={`Install photography — ${label}`} className="aspect-[3/4]" />
            </li>
          ))}
        </ul>
      </Section>

      {relatedProjects.length ? (
        <Section surface="light" data-treatment="B" label="Illustrative project examples">
          <h2 className="text-display-3">Illustrative project examples</h2>
          <ul className="mt-10 grid gap-8 lg:grid-cols-3">
            {relatedProjects.map((project) => (
              <li key={project.slug}>
                <Link href={routes.project(project.slug)} className="group block">
                  <MediaSlot label={project.photoAlt} src={photos[project.photo]} alt={project.photoAlt} className="aspect-[4/3]" />
                  <span className="mt-4 block font-display text-display-4 text-ink group-hover:text-accent">
                    {project.name}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      {solution.investment ? (
        <Section surface="cream" data-treatment="F" label="Investment">
          <Kicker>Typical investment, rebates applied</Kicker>
          <p className="mt-6 font-display text-display-2 text-ink">{solution.investment}</p>
          <p className="measure mt-6 text-body-sm">
            An indicative range, not a quote. The figure depends on your roof, switchboard
            and network conditions — the site assessment resolves all three.
          </p>
        </Section>
      ) : null}

      <Section surface="light" data-treatment="C" id="specifications" className="scroll-mt-32" label="Specifications">
        <Kicker>Specifications</Kicker>
        <h2 className="mt-6 text-display-3">The full detail.</h2>
        {specs.length > 0 ? (
          <ul className="mt-10 grid gap-px border border-hairline bg-hairline sm:grid-cols-2 xl:grid-cols-3">
            {specs.map((spec) => (
              <li key={spec} className="bg-bg p-6 font-mono text-body-sm text-ink">{spec}</li>
            ))}
          </ul>
        ) : null}
        <p className="measure mt-8 text-body-sm">
          Full component schedules and datasheets are issued with your engineered design.
        </p>
      </Section>

      <Section surface="cream" data-treatment="F" label="Start a consultation">
        <div className="flex flex-col items-start justify-between gap-8 border-t border-hairline pt-12 lg:flex-row lg:items-end">
          <h2 className="max-w-[16ch] text-display-3">
            An engineer will call you back.
          </h2>
          <ButtonLink href={contactWithContext(solution.slug)} size="lg">
            {site.consultationCta}
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
