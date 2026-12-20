import type { Metadata } from "next";
import { photos } from "@/lib/content/media";
import { site } from "@/lib/content/site";
import { routes, contactWithContext } from "@/lib/routes";
import { ButtonLink } from "@/components/ui/button";
import { Section } from "@/components/ui/primitives";
import { PageMasthead } from "@/components/ui/page-masthead";
import { MediaSlot } from "@/components/ui/media-slot";

export const metadata: Metadata = {
  title: { absolute: "About Vagus Energy | Victorian Renewable Energy Experts" },
  description:
    "Vagus Energy is a Victorian renewable energy company designing and installing solar, battery storage and EV charging for homes and businesses.",
  alternates: { canonical: routes.about },
};

const values = [
  { title: "Craft", description: "We care how each system is designed, wired and finished." },
  { title: "Honesty", description: "We explain the numbers behind a proposal, including the assumptions that affect savings and payback." },
  { title: "Longevity", description: "We select equipment with long-term performance in mind and plan for servicing from the start." },
];

export default function AboutPage() {
  return (
    <>
      <PageMasthead
        kicker="About"
        title="About Vagus Energy"
        lead="From Carlton, Victoria, we design, install and support solar, battery storage and EV charging for homes and businesses."
        imageSrc={photos.renewables}
      />

      <Section surface="light" data-treatment="B" label="Our story">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-display-3">Our story</h2>
            <div className="measure mt-6 space-y-4 text-body-lg">
              <p>Vagus Energy began in Victoria with a simple idea. Every solar installation deserves careful design. That means understanding how you use electricity, what your site can support and what the investment is likely to return.</p>
              <p>Today we apply that approach to solar, storage and charging, from the first conversation through to installation and support.</p>
            </div>
          </div>
          <MediaSlot label="Solar installation" src={photos.maintenance} alt="Technicians servicing a rooftop solar array" className="aspect-[4/3]" />
        </div>
      </Section>

      <Section surface="tint" data-treatment="C" label="What drives us">
        <h2 className="text-display-3">What drives us</h2>
        <ul className="mt-10 grid gap-8 md:grid-cols-3">
          {values.map((value) => (
            <li key={value.title} className="border-t border-hairline pt-6">
              <h3 className="text-display-4">{value.title}</h3>
              <p className="mt-3 text-body-sm">{value.description}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section surface="light" data-treatment="B" label="Our team">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-display-3">Meet the team</h2>
            <h3 className="mt-6 text-display-4">Dushyant Singh, Founder and Managing Director</h3>
            <p className="measure mt-3 text-body-sm">
              Dushyant’s background includes residential and business energy sales and operations. <a className="text-accent underline underline-offset-4" href="https://vagus.energy/about-us.html">Read the company profile</a>.
            </p>
            <p className="measure mt-6 text-body-lg">
              The enquiries team helps you work through your options. Design and technical staff develop the system, operations coordinates installation, and accounts helps with billing.
            </p>
          </div>
          <div>
            <h2 className="text-display-3">Accreditations and memberships</h2>
            <p className="measure mt-6 text-body-lg">
              Check retailer authorisation and approved seller status through the official registers. Ask us for the licence and accreditation details for the team assigned to your installation.
            </p>
            <ul className="mt-6 space-y-3 text-body">
              <li><a className="text-accent underline underline-offset-4" href="https://www.solar.vic.gov.au/solar-homes-program-reporting">Solar Homes participation records</a></li>
              <li><a className="text-accent underline underline-offset-4" href="https://www.solar.vic.gov.au/retailers">Solar Victoria authorised retailer directory</a></li>
              <li><a className="text-accent underline underline-offset-4" href="https://www.newenergytech.org.au/find-an-approved-seller">New Energy Tech Approved Seller directory</a></li>
              <li><a className="text-accent underline underline-offset-4" href="https://saaustralia.com.au/accreditation-status-check/">Check your installer’s Solar Accreditation Australia status</a></li>
            </ul>
          </div>
        </div>
      </Section>

      <Section surface="tint" data-treatment="F" label="Work with us">
        <div className="flex flex-col items-start justify-between gap-8 border-t border-hairline pt-12 lg:flex-row lg:items-end">
          <h2 className="text-display-3">Work with us</h2>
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
