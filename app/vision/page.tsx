import type { Metadata } from "next";
import { site } from "@/lib/content/site";
import { photos } from "@/lib/content/media";
import { contactWithContext, routes } from "@/lib/routes";
import { ButtonLink } from "@/components/ui/button";
import { Section } from "@/components/ui/primitives";
import { PageMasthead } from "@/components/ui/page-masthead";
import { MediaSlot } from "@/components/ui/media-slot";

export const metadata: Metadata = {
  title: { absolute: "Our Vision for Australia's Energy Future | Vagus Energy" },
  description:
    "Vagus Energy believes in engineered, accessible renewable energy for every Australian home and business. Learn where we are heading.",
  alternates: { canonical: routes.vision },
};

const principles = [
  {
    title: "Good engineering pays off",
    body: "Good design starts with how a site uses power, what the roof can deliver and what the grid can accept. Those decisions shape how the system performs over its life.",
  },
  {
    title: "Every roof can do more",
    body: "Homes, farms and factories can generate electricity where they use it. A well-sized system makes the most of the roof and the site's energy needs.",
  },
  {
    title: "Energy independence builds resilience",
    body: "Using your own solar power can reduce exposure to changes in electricity prices. A battery with the right backup setup can also keep selected circuits running during an outage.",
  },
];

const priorities = [
  {
    title: "Smarter, connected energy",
    body: "Solar panels, batteries and EV chargers can work together. Controls help decide when to use, store or charge with the power a site generates.",
  },
  {
    title: "Stronger local communities",
    body: "We want more schools, businesses and community organisations to have access to renewable energy that suits their sites and budgets.",
  },
  {
    title: "Lower emissions, measured honestly",
    body: "We aim to measure what systems generate and explain the assumptions behind any estimate of avoided emissions.",
  },
];

export default function VisionPage() {
  return (
    <>
      <PageMasthead
        kicker="Vision"
        title="A vision for an energy future that works for Australians"
        lead="Australia has abundant sunshine. We want more homes and businesses to put it to work with reliable, accessible renewable energy systems."
        imageSrc={photos.renewables}
      />

      <Section surface="tint" data-treatment="C" label="What we believe">
        <h2 className="text-display-3">What we believe</h2>
        <ul className="mt-12 grid gap-8 lg:grid-cols-3">
          {principles.map((principle) => (
            <li key={principle.title} className="border-t border-hairline pt-6">
              <h3 className="text-display-4">{principle.title}</h3>
              <p className="mt-4 text-body-sm">{principle.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section surface="light" data-treatment="B" label="Where we are heading">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <MediaSlot label="Solar installation" src={photos.installation} alt="A technician fitting a solar panel on a roof" className="aspect-[4/3] motion-safe:[&_img]:animate-[hero-photo-in_800ms_ease-out_both]" />
          <div>
            <h2 className="text-display-3">Where we are heading</h2>
            <ul className="mt-8 space-y-6">
              {priorities.map((priority) => (
                <li key={priority.title}>
                  <h3 className="text-display-4">{priority.title}</h3>
                  <p className="measure mt-2 text-body-sm">{priority.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section surface="light" label="How we use project data">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-display-3">What we measure on a project</h2>
            <dl className="mt-8 divide-y divide-hairline border-y border-hairline">
              <div className="py-4">
                <dt className="text-body-lg text-ink">Energy use</dt>
                <dd className="mt-1 text-body-sm">Bills and usage data show when the site needs the most power.</dd>
              </div>
              <div className="py-4">
                <dt className="text-body-lg text-ink">Expected generation</dt>
                <dd className="mt-1 text-body-sm">Roof orientation, shade and export limits inform the generation estimate.</dd>
              </div>
              <div className="py-4">
                <dt className="text-body-lg text-ink">Performance after handover</dt>
                <dd className="mt-1 text-body-sm">Monitoring shows what a system is generating and helps identify changes over time.</dd>
              </div>
            </dl>
            <ButtonLink href={routes.projects} variant="secondary" className="mt-6">Explore project examples</ButtonLink>
          </div>
          <MediaSlot label="Commercial solar" src={photos.commercial} alt="Solar panel array on an industrial rooftop" className="aspect-[4/3]" />
        </div>
      </Section>

      <Section surface="tint" data-treatment="F" label="Join the shift">
        <h2 className="text-center text-display-2">Join the shift</h2>
        <div className="mt-8 flex justify-center">
          <ButtonLink href={contactWithContext("vision")} size="lg">
            {site.consultationCta}
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
