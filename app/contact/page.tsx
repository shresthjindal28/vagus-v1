import type { Metadata } from "next";
import { site } from "@/lib/content/site";
import { routes } from "@/lib/routes";
import { ButtonLink } from "@/components/ui/button";
import { Section } from "@/components/ui/primitives";
import { PageMasthead } from "@/components/ui/page-masthead";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
  title: { absolute: "Solar & Battery Consultation | Vagus Energy" },
  description:
    "Start a consultation with Vagus Energy about solar, battery storage or EV charging for your home or business in Victoria.",
  alternates: { canonical: routes.contact },
};

const appointmentSteps = [
  {
    title: "We review your details",
    body: "Your property details and a recent bill help us understand how much electricity you use.",
  },
  {
    title: "We talk through your goals",
    body: "We discuss what matters to you, from lowering bills to backup power or charging an EV.",
  },
  {
    title: "We prepare a proposal",
    body: "We set out the recommended system, expected performance and costs for your site.",
  },
];

export default async function ContactPage({ searchParams }: PageProps<"/contact">) {
  const query = await searchParams;
  const context = typeof query.context === "string" ? query.context : null;
  const { address, email, phone, phoneHref } = site.contact;
  const mapAddress = encodeURIComponent(address.join(", "));
  const emailHref = `mailto:${email}${context === "shop" ? "?subject=Product%20enquiry" : ""}`;

  return (
    <div data-surface="cream">
      <PageMasthead
        kicker="Contact"
        title={context === "shop" ? "Ask us about energy products" : "Start your consultation"}
        lead={context === "shop" ? "Tell us what you’re looking for, or call or email the team directly for pricing, availability and compatibility." : "Tell us about your home or business and what you’d like to achieve with solar, battery storage or EV charging."}
        imageLabel="Rooftop solar installation"
      >
        <ButtonLink href="#contact-enquiry" variant="secondary">Go to the enquiry form</ButtonLink>
      </PageMasthead>

      <Section surface="light" id="contact-enquiry" className="scroll-mt-nav" label="Enquiry form">
        <div className="grid gap-10 xl:grid-cols-[1fr_1.5fr]">
          <div>
            <h2 className="text-display-3">Enquiry form</h2>
            <p className="measure mt-6 text-body-lg">
              Use the form to prepare an email, or reach us directly on <a className="text-accent underline underline-offset-4" href={phoneHref}>{phone}</a> or at <a className="text-accent underline underline-offset-4" href={emailHref}>{email}</a>.
            </p>
          </div>
          <ContactForm context={context} />
        </div>
      </Section>

      <Section surface="tint" label="What happens next">
        <h2 className="text-display-3">What happens next</h2>
        <ol className="mt-10 grid gap-8 md:grid-cols-3">
          {appointmentSteps.map((step, index) => (
            <li key={step.title} className="border-t border-hairline pt-6">
              <h3 className="text-display-4">{index + 1}. {step.title}</h3>
              <p className="mt-3 text-body-sm">{step.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section surface="light" label="Contact details">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-display-3">Contact details</h2>
            <dl className="mt-8 space-y-4 border-y border-hairline py-6 text-ink">
              <div><dt className="kicker">Address</dt><dd>{address.join(", ")}</dd></div>
              <div><dt className="kicker">Phone</dt><dd><a className="hover:text-accent hover:underline" href={phoneHref}>{phone}</a></dd></div>
              <div><dt className="kicker">Email</dt><dd><a className="hover:text-accent hover:underline" href={emailHref}>{email}</a></dd></div>
            </dl>
            <ButtonLink className="mt-6" variant="secondary" href={`https://www.google.com/maps/dir/?api=1&destination=${mapAddress}`} target="_blank" rel="noopener noreferrer">
              Get directions <span aria-hidden="true">↗</span>
            </ButtonLink>
          </div>
          <iframe
            title="Map of the Vagus Energy address in Carlton"
            src={`https://maps.google.com/maps?q=${mapAddress}&z=15&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="aspect-[4/3] min-h-64 w-full border border-hairline bg-surface"
          />
        </div>
      </Section>

      <Section surface="tint" label="Frequently asked before booking">
        <h2 className="text-display-3">Frequently asked before booking</h2>
        <dl className="mt-8 grid gap-8 md:grid-cols-2">
          <div>
            <dt className="text-display-4">What should I have ready?</dt>
            <dd className="measure mt-3 text-body-sm">Have a recent electricity bill and your suburb or postcode handy. Let us know about any existing solar panels, batteries or EV chargers.</dd>
          </div>
          <div>
            <dt className="text-display-4">Which areas do you service?</dt>
            <dd className="measure mt-3 text-body-sm">We work across Melbourne and regional Victoria. Share your postcode so we can confirm availability for your location and project.</dd>
          </div>
        </dl>
      </Section>
    </div>
  );
}
