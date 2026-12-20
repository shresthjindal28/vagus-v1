import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { photos } from "@/lib/content/media";
import { site } from "@/lib/content/site";
import { routes } from "@/lib/routes";
import { ButtonLink } from "@/components/ui/button";
import { Kicker, Section } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: { absolute: "Vagus Energy | Solar, Battery & Renewable Energy Victoria" },
  description:
    "Vagus Energy designs solar, battery and EV charging systems around the way Australian homes, farms and businesses use power.",
  alternates: { canonical: routes.home },
};

const solutions = [
  {
    title: "Home solar and battery",
    body: "Lower your bills and gain more control with a system sized around your household.",
    href: routes.solution("renewable-energy", "residential-solar"),
    photo: photos.residential,
  },
  {
    title: "Commercial and industrial solar",
    body: "Model returns against your site’s energy use before committing to a system.",
    href: routes.solution("renewable-energy", "commercial-solar"),
    photo: photos.commercial,
  },
  {
    title: "Battery storage",
    body: "Keep surplus solar energy for the evening or use it when grid power costs more.",
    href: routes.solution("renewable-energy", "battery-storage"),
    photo: photos.battery,
  },
  {
    title: "EV charging",
    body: "Plan home, workplace or fleet charging around your power supply and solar generation.",
    href: routes.solution("electric-mobility", "home-ev-charging"),
    photo: photos.ev,
  },
];

const steps = [
  ["We listen to how you use energy", "We study your bills, roof and daily routine or site operations before we draw a single panel."],
  ["We engineer the right system", "We match the panels, inverter, battery and monitoring to your energy use, roof and budget. Your proposal explains the assumptions behind the estimates."],
  ["We install it properly", "We plan the installation and coordinate connection paperwork where applicable, with attention to cabling, mounting and handover."],
  ["We stay with you", "We help you set up monitoring and explain the support, servicing and warranty terms for your proposed system."],
];

const showcase = [
  {
    title: "Residential rooftop solar",
    body: "Match generation to household usage and plan space for storage or an EV charger.",
    href: routes.project("brighton-residence"),
    photo: photos.residential,
  },
  {
    title: "Commercial rooftop solar",
    body: "Use site demand and roof capacity to compare system sizes and estimate operating savings.",
    href: routes.project("norwood-manufacturing"),
    photo: photos.commercial,
  },
  {
    title: "Fleet EV charging",
    body: "Plan charging around vehicle schedules, available site power and tariffs.",
    href: routes.project("geelong-fleet-depot"),
    photo: photos.ev,
  },
];

const benefits = [
  ["Lower grid purchases", "The electricity your system generates and uses on site replaces electricity you would otherwise buy."],
  ["More predictable energy costs", "Solar and storage can reduce your exposure to retail price changes. Backup capability can also help keep selected circuits running."],
  ["Measurable emissions reductions", "On-site generation can reduce reliance on grid electricity. Commercial customers can use measured generation in their reporting."],
  ["A system designed to last", "We plan for access, maintenance and future additions, with clear assumptions behind the design and payback."],
];

const reasons = [
  ["Energy sector experience", "Our team brings more than a decade of Australian energy sector experience."],
  ["Engineering first", "We size the system from your electricity use, roof and plans for the site."],
  ["Residential and commercial expertise", "Households, farms and businesses use power differently. We account for those patterns in the design."],
  ["Transparent pricing and payback", "Your itemised proposal shows the assumptions behind estimated savings and payback."],
  ["Victorian support and aftercare", "We explain how to monitor your system and what to do if you need support after installation."],
];

const questions = [
  ["How does solar work?", "Panels turn sunlight into electricity and an inverter makes it usable in your home or business. Surplus can charge a battery or be exported where permitted."],
  ["How much does solar cost?", "Cost depends on the equipment, system size, roof and electrical work. An itemised proposal sets out the price after a site and usage review."],
  ["How long will solar take to pay for itself?", "Payback depends on how much energy you use on site, your electricity tariff and system cost. We model your usage and show the assumptions behind your estimate."],
  ["Is a home battery worth it?", "It often depends on your evening usage, feed-in tariff, energy plan and eligibility for incentives. Comparing solar with and without storage helps you decide."],
  ["Do you install for businesses as well as homes?", "Yes. We design renewable energy systems around residential and commercial usage, with options for farms, workplaces and fleets."],
  ["What areas do you serve?", "We’re based in Carlton, Victoria. Share your postcode so we can confirm availability for your address or project."],
  ["How do I know what size solar system I need?", "We look at how much electricity you use and when, how much suitable roof space you have, and what you plan to add, such as an EV or a heat pump."],
];

export default function HomePage() {
  return (
    <>
      <section className="hero" data-surface="light">
        <div className="container-grid hero__inner">
          <div className="hero__top">
            <span className="hero__eyebrow">Victoria, Australia</span>
            <span className="hero__index">Renewable infrastructure</span>
          </div>
          <div className="hero__main">
            <h1 className="hero__title">
              <span className="hero__line">Engineered for</span>
              <em className="hero__line hero__line--accent">Australian sunlight</em>
            </h1>
          </div>
          <div className="hero__base">
            <p className="hero__lead">
              Vagus Energy designs solar, battery and EV charging systems around the way
              homes, farms and businesses use power across Victoria and Australia.
            </p>
            <div className="hero__actions">
              <ButtonLink href={routes.contact} size="lg">{site.consultationCta}</ButtonLink>
              <ButtonLink href={routes.projects} size="lg" variant="secondary">See our projects</ButtonLink>
            </div>
          </div>
          <div className="hero__media">
            <Image
              src={photos.solar}
              alt="Rows of solar panels across a valley"
              fill
              sizes="(max-width: 1664px) 100vw, 1600px"
              fetchPriority="high"
              className="hero__image"
            />
          </div>
        </div>
      </section>

      <Section surface="light" label="The Vagus story">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-display-3">Australia has the sun. Most systems don’t make the most of it.</h2>
            <p className="measure mt-6 text-lead">
              A roof can generate plenty of electricity while a home or business still buys most
              of its power after dark. Shade, roof orientation and when you use electricity all
              affect how much a system can save.
            </p>
            <h3 className="mt-6 text-display-4">The Vagus story</h3>
            <p className="measure mt-4">
              We started Vagus Energy to design systems from the customer’s usage data. We
              check what the site can generate, compare equipment and sizing options, and explain
              the numbers before you choose a system.
            </p>
            <Link href={routes.about} className="mt-6 inline-block text-accent">About Vagus Energy →</Link>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-hairline">
            <Image
              src={photos.inverter}
              alt="Wall-mounted residential inverter and electrical equipment"
              fill
              sizes="(max-width: 1023px) 100vw, 50vw"
              className="object-contain"
            />
          </div>
        </div>
      </Section>

      <Section surface="light" label="How we work" tight>
        <Kicker>How we work</Kicker>
        <h2 className="mt-5 text-display-3">How Vagus turns sunlight into savings</h2>
        <ul className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {steps.map(([title, body], index) => (
            <li key={title} className="rounded-xl border border-hairline bg-surface p-6">
              <span className="kicker">0{index + 1}</span>
              <h3 className="mt-4 text-display-4">{title}</h3>
              <p className="mt-3 text-body-sm">{body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section surface="light" label="Solutions for every kind of energy user" tight>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="max-w-[22ch] text-display-3">Solutions for every kind of energy user</h2>
          <Link href={routes.whatWeDo} className="text-accent">See all solutions →</Link>
        </div>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {solutions.map(({ title, body, href, photo }) => (
            <li key={href} className="overflow-hidden rounded-xl border border-hairline bg-surface">
              <Link href={href} className="group block h-full">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src={photo} alt="" fill sizes="(max-width: 479px) 100vw, (max-width: 1279px) 50vw, 25vw" className="object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="text-display-4 group-hover:text-accent">{title}</h3>
                  <p className="mt-3 text-body-sm">{body}</p>
                  <span className="mt-5 block text-body-sm text-accent">Explore the solution →</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section surface="light" label="Project showcase" tight>
        <Kicker>Project showcase</Kicker>
        <h2 className="mt-5 text-display-3">Renewable energy in practice</h2>
        <p className="mt-4 max-w-prose">Explore three project scenarios and the decisions behind each design. Photographs illustrate the equipment and sites.</p>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          {showcase.map(({ title, body, href, photo }, index) => (
            <li key={href} className={`overflow-hidden rounded-xl border border-hairline bg-surface ${index === 0 ? "sm:col-span-2 lg:col-span-1" : ""}`}>
              <Link href={href} className="group block h-full">
                <div className="relative aspect-[3/2] overflow-hidden lg:aspect-auto lg:h-64">
                  <Image src={photo} alt="" fill sizes={index === 0 ? "(max-width: 1023px) 100vw, 42vw" : "(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 30vw"} className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105 motion-safe:group-focus-visible:scale-105" />
                </div>
                <div className="p-6">
                  <h3 className="text-display-4 group-hover:text-accent">{title}</h3>
                  <p className="mt-3 text-body-sm">{body}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        <ButtonLink href={routes.projects} variant="secondary" className="mt-8">View all projects</ButtonLink>
      </Section>

      <Section surface="light" label="System benefits" tight>
        <h2 className="mt-5 text-display-3">What a well-designed system does for you</h2>
        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          {benefits.map(([title, body]) => (
            <li key={title} className="rounded-xl border border-hairline bg-surface p-6">
              <h3 className="text-display-4">{title}</h3>
              <p className="mt-3 text-body-sm">{body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section surface="light" label="Why Australians choose Vagus Energy" tight>
        <h2 className="text-display-3">Why Australians choose Vagus Energy</h2>
        <ul className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {reasons.map(([title, body]) => (
            <li key={title} className="border-t border-hairline pt-5">
              <h3 className="text-display-4">{title}</h3>
              <p className="mt-2 text-body-sm">{body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section surface="light" label="Common questions" tight>
        <h2 className="text-display-3">Common questions about solar and batteries in Australia</h2>
        <div className="mt-8 divide-y divide-hairline border-y border-hairline">
          {questions.map(([question, answer]) => (
            <details key={question} className="py-5">
              <summary className="cursor-pointer text-body-lg text-ink">{question}</summary>
              <p className="measure mt-3 text-body-sm">{answer}</p>
            </details>
          ))}
        </div>
        <Link href={`${routes.resources}#incentives`} className="mt-6 inline-block text-accent">Check current solar and battery incentives →</Link>
      </Section>

      <Section surface="light" label="Start a consultation" tight>
        <div className="flex flex-col items-start justify-between gap-8 border-t border-hairline pt-10 lg:flex-row lg:items-end">
          <div>
            <h2 className="text-display-3">Ready to see what your roof can do?</h2>
            <p className="measure mt-4">Tell us about your home or business and we’ll explain what we’d need to design a system and estimate its cost and payback.</p>
          </div>
          <ButtonLink href={routes.contact} size="lg">{site.consultationCta}</ButtonLink>
        </div>
      </Section>

      <Section surface="light" label="Our commitments" tight>
        <h2 className="text-display-4">Our commitments</h2>
        <ul className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {site.trustBar.map((label) => (
            <li key={label} className="grid min-h-24 place-items-center rounded-xl border border-hairline bg-surface p-4 text-center text-body-sm font-medium text-ink">{label}</li>
          ))}
        </ul>
      </Section>
    </>
  );
}
