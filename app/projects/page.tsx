import Image from "next/image";
import type { Metadata } from "next";
import { featuredProjects, projectTypes } from "@/lib/content/projects";
import { photos } from "@/lib/content/media";
import { site } from "@/lib/content/site";
import { routes, contactWithContext } from "@/lib/routes";
import { ButtonLink } from "@/components/ui/button";
import { Section } from "@/components/ui/primitives";
import { PageMasthead } from "@/components/ui/page-masthead";
import { ProjectFilters } from "@/components/project-filters";
import victoriaMap from "./victoria-map.webp";

export const metadata: Metadata = {
  title: { absolute: "Solar & Battery Projects Across Victoria | Vagus Energy" },
  description:
    "Explore illustrative solar, battery storage and EV charging project scopes for homes, businesses and farms in Victoria.",
  alternates: { canonical: routes.projects },
};

export default async function ProjectsPage({ searchParams }: PageProps<"/projects">) {
  const projects = featuredProjects();
  const { industry } = await searchParams;
  const initialFilter = typeof industry === "string"
    ? [...projectTypes, ...projects.map((project) => project.industry)].find(
        (value) => value.toLowerCase() === industry.toLowerCase(),
      )
    : undefined;

  return (
    <div data-surface="light">
      <PageMasthead
        kicker="Projects"
        title="Renewable infrastructure for real-world sites"
        lead="Explore how different energy needs shape the design of solar, battery storage and EV charging systems."
        imageSrc={photos.commercial}
      />

      <ProjectFilters key={initialFilter} projects={projects} initialFilter={initialFilter} />

      <Section surface="tint" data-treatment="D" label="Service area">
        <h2 className="text-display-3">Melbourne and regional Victoria</h2>
        <p className="mt-5 max-w-[54ch] text-body-lg">
          Tell us where you’re based and what you’d like to install. We’ll confirm coverage and discuss what your site needs.
        </p>
        <figure className="mt-8 grid gap-4 lg:grid-cols-[1.35fr_1fr] lg:items-end">
          <div className="relative aspect-[3/2] overflow-hidden rounded-xl lg:aspect-[2/1]">
            <Image
              className="object-cover"
              src={photos.melbourne}
              alt="Melbourne skyline and the Yarra River at twilight"
              fill
              sizes="(max-width: 1023px) 100vw, 58vw"
            />
          </div>
          <div className="overflow-hidden rounded-xl border border-hairline lg:relative lg:-ml-16 lg:mb-6 lg:border-white lg:shadow-menu">
            <Image
              className="h-auto w-full"
              src={victoriaMap}
              alt="Map of Victoria showing Melbourne on the state’s southern coast"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <figcaption className="text-body-sm lg:col-span-2">
            Map data from <a className="underline" href="https://www.naturalearthdata.com/downloads/50m-cultural-vectors/50m-admin-1-states-provinces/">Natural Earth</a>.
          </figcaption>
        </figure>
      </Section>

      <Section surface="light" label="What our customers say" tight>
        <div className="flex flex-wrap items-end justify-between gap-6 border-t border-hairline pt-8">
          <div>
            <h2 className="text-display-3">What our customers say</h2>
            <p className="mt-4 text-body">Read independent customer reviews of Vagus Energy’s installations and service.</p>
          </div>
          <ButtonLink href="https://www.productreview.com.au/listings/vagus-energy" variant="secondary">Read customer reviews</ButtonLink>
        </div>
      </Section>

      <Section surface="light" data-treatment="C" label="Start a consultation">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <h2 className="max-w-[18ch] text-display-3">Your project could be next</h2>
          <div className="flex flex-wrap gap-4">
            <ButtonLink href={contactWithContext("projects")} size="lg">
              {site.consultationCta}
            </ButtonLink>
            <ButtonLink href={routes.whatWeDo} variant="secondary" size="lg">
              What we do
            </ButtonLink>
          </div>
        </div>
      </Section>
    </div>
  );
}
