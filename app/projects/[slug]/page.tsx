import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { projects, findProject } from "@/lib/content/projects";
import { photos } from "@/lib/content/media";
import { findSolution } from "@/lib/content/categories";
import { site } from "@/lib/content/site";
import { routes, contactWithContext } from "@/lib/routes";
import { ButtonLink } from "@/components/ui/button";
import { Kicker, Section } from "@/components/ui/primitives";
import { MediaSlot } from "@/components/ui/media-slot";
import { Breadcrumbs } from "@/components/nav/breadcrumbs";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = findProject(slug);
  if (!project) return {};

  return {
    title: project.name,
    description: `Illustrative project scope. ${project.design}`,
    alternates: { canonical: routes.project(project.slug) },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = findProject(slug);
  if (!project) notFound();

  const solutions = project.solutionSlugs
    .map((solutionSlug) => {
      for (const categorySlug of project.categorySlugs) {
        const match = findSolution(categorySlug, solutionSlug);
        if (match) return match;
      }
      return undefined;
    })
    .filter((solution) => solution !== undefined);

  return (
    <div data-surface="light">
      <Breadcrumbs
        trail={[
          { label: "Projects", href: routes.projects },
          { label: project.name, href: routes.project(project.slug) },
        ]}
      />

      <Section surface="light" data-treatment="B" label={project.name}>
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <Kicker>Project example</Kicker>
            <h1 className="mt-5 max-w-[20ch] text-display-2">{project.name}</h1>
            <p className="mono-fact mt-5">{project.types.join(" · ")}</p>
          </div>
          <figure>
            <MediaSlot label={project.photoAlt} src={photos[project.photo]} alt={project.photoAlt} className="aspect-[4/3]" />
            <figcaption className="mt-3 text-body-sm">Illustrative photograph</figcaption>
          </figure>
        </div>
      </Section>

      <Section surface="tint" data-treatment="C" label="Example scope">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-display-4">The challenge</h2>
            <p className="mt-4 max-w-[58ch] text-body-lg">{project.challenge}</p>
          </div>
          <div>
            <h2 className="text-display-4">What we would design</h2>
            <p className="mt-4 max-w-[58ch] text-body-lg">{project.design}</p>
          </div>
        </div>

        {solutions.length > 0 && (
          <div className="mt-12">
            <h2 className="text-display-4">Related solutions</h2>
            <ul className="mt-6 border-t border-hairline">
              {solutions.map((solution) => (
                <li key={solution.slug} className="border-b border-hairline">
                  <Link
                    href={routes.solution(solution.category.slug, solution.slug)}
                    className="group flex min-h-14 items-center justify-between gap-4 py-4"
                  >
                    <span className="text-body-lg text-ink group-hover:text-accent">{solution.name}</span>
                    <span className="text-accent" aria-hidden="true">↗</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </Section>

      <Section surface="light" data-treatment="F" label="Discuss a similar project">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <h2 className="max-w-[18ch] text-display-3">
            Discuss a similar project
          </h2>
          <div className="flex flex-wrap gap-4">
            <ButtonLink href={contactWithContext(project.slug)} size="lg">
              {site.consultationCta}
            </ButtonLink>
            <ButtonLink href={routes.projects} variant="secondary" size="lg">
              All projects
            </ButtonLink>
          </div>
        </div>
      </Section>
    </div>
  );
}
