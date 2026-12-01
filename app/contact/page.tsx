import type { Metadata } from "next";
import { site } from "@/lib/content/site";
import { routes } from "@/lib/routes";
import { ButtonLink } from "@/components/ui/button";
import { Kicker, Section } from "@/components/ui/primitives";
import { PageMasthead } from "@/components/ui/page-masthead";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a consultation with a Vagus Energy engineer. No obligation, free site assessment, usually a call back within one business day.",
  alternates: { canonical: routes.contact },
};

export default async function ContactPage({ searchParams }: PageProps<"/contact">) {
  const query = await searchParams;
  const context = typeof query.context === "string" ? query.context : null;
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: site.name,
    url: `${site.url}${routes.contact}`,
    description: site.positioning,
    areaServed: { "@type": "State", name: "Victoria, Australia" },
  };

  return (
    <div data-surface="cream">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <PageMasthead
        kicker="Contact"
        title="Find us at our Melbourne base."
        lead="From our studio in Carlton, our engineers design and deliver solar, storage and EV charging systems for homes, businesses and communities across Victoria."
        imageSrc="/vagus%20images/pexels-quang-nguyen-vinh-222549-35105432.jpg"
      >
        <ButtonLink href="#contact-enquiry" variant="secondary">Start an enquiry</ButtonLink>
      </PageMasthead>

      <Section surface="tint" label="Visit our Melbourne studio">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <Kicker>Visit us</Kicker>
            <h2 className="mt-6 text-display-3">Melbourne is our home base.</h2>
            <p className="measure mt-6 text-body-lg">
              We’re close to the homes and sites we work on, so assessments, installs and aftercare all come from the same local team.
            </p>
            <dl className="mt-8 space-y-4 border-y border-hairline py-6 text-ink">
              <div><dt className="kicker">Visit</dt><dd>139 Cardigan Street, Carlton VIC 3053</dd></div>
              <div><dt className="kicker">Call</dt><dd><a className="hover:text-accent hover:underline" href="tel:1300698248">1300 698 248</a></dd></div>
              <div><dt className="kicker">Email</dt><dd><a className="hover:text-accent hover:underline" href="mailto:hello@vagus.energy">hello@vagus.energy</a></dd></div>
            </dl>
            <ButtonLink className="mt-6" variant="secondary" href="https://www.google.com/maps/dir/?api=1&destination=139%20Cardigan%20Street%2C%20Carlton%20VIC%203053%2C%20Australia" target="_blank" rel="noopener noreferrer">
              Get directions <span aria-hidden="true">↗</span>
            </ButtonLink>
          </div>
          <iframe
            title="Map showing Vagus Energy at 139 Cardigan Street, Carlton"
            src="https://maps.google.com/maps?q=139%20Cardigan%20Street%2C%20Carlton%20VIC%203053&z=15&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="aspect-[4/3] min-h-64 w-full border border-hairline bg-surface"
          />
        </div>
      </Section>

      <Section surface="light" id="contact-enquiry" className="scroll-mt-nav" label="Start an enquiry">
        <div className="grid gap-10 xl:grid-cols-[1fr_1.5fr]">
          <div>
            <Kicker>Get started</Kicker>
            <h2 className="mt-6 text-display-3">An engineer will call you back.</h2>
            <p className="measure mt-6 text-body-lg">
              Tell us about your property and what you want to achieve. Our team will help you work out the next step.
            </p>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
              <li className="mono-fact">No obligation</li>
              <li className="mono-fact">Free site assessment</li>
              <li className="mono-fact">NETCC Approved Seller</li>
            </ul>
          </div>
          <ContactForm context={context} />
        </div>
      </Section>
    </div>
  );
}
