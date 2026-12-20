"use client";

import Link from "next/link";
import { useState } from "react";
import { projectTypes, type Project, type ProjectType } from "@/lib/content/projects";
import { photos } from "@/lib/content/media";
import { routes } from "@/lib/routes";
import { track } from "@/lib/analytics";
import { MediaSlot } from "./ui/media-slot";

const allTypes = ["All", ...projectTypes] as const;
type FilterValue = (typeof allTypes)[number];

export function ProjectFilters({
  projects,
  initialFilter,
}: {
  projects: Project[];
  initialFilter?: string;
}) {
  const [filter, setFilter] = useState(initialFilter ?? "All");
  const visible = projects.filter(
    (project) =>
      filter === "All" ||
      project.industry === filter ||
      project.types.includes(filter as ProjectType),
  );

  function selectFilter(value: FilterValue) {
    setFilter(value);
    track("filter_use", { facet: "project_type", value });
  }

  return (
    <section className="section-tight" data-surface="light" aria-labelledby="featured-projects">
      <div className="container-grid">
        <h2 id="featured-projects" className="text-display-3">Featured project examples</h2>
        <p className="mt-4 max-w-[58ch] text-body">
          Illustrative scopes show how solar, battery storage and EV charging can be designed for different sites. Photos are illustrative.
        </p>

        <div className="mt-8 flex flex-wrap gap-2 border-y border-hairline py-5" role="group" aria-label="Filter by project type">
          {allTypes.map((value) => (
            <button
              key={value}
              type="button"
              aria-pressed={filter === value}
              onClick={() => selectFilter(value)}
              className={`min-h-11 rounded-pill border px-4 text-body-sm ${
                filter === value
                  ? "border-accent bg-accent text-on-accent"
                  : "border-hairline text-body hover:border-ink hover:text-ink"
              }`}
            >
              {value}
            </button>
          ))}
        </div>

        <p role="status" className="mono-fact py-4">
          {visible.length} {visible.length === 1 ? "example" : "examples"}
        </p>

        <ul className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {visible.map((project, index) => (
            <li key={project.slug} className={visible.length >= 3 && index % 3 === 0 ? "xl:col-span-2" : undefined}>
              <Link href={routes.project(project.slug)} className="group block h-full overflow-hidden rounded-xl border border-hairline bg-surface">
                <MediaSlot label={project.photoAlt} src={photos[project.photo]} alt={project.photoAlt} className="aspect-[3/2] border-0 xl:aspect-auto xl:h-60 motion-safe:[&_img]:transition-transform motion-safe:[&_img]:duration-500 motion-safe:group-hover:[&_img]:scale-105 motion-safe:group-focus-visible:[&_img]:scale-105" />
                <div className="p-5">
                  <span className="mono-fact">{project.types.join(" · ")}</span>
                  <h3 className="mt-2 font-display text-display-4 text-ink group-hover:text-accent">
                    {project.name}
                  </h3>
                  <p className="mt-3 text-body-sm">{project.challenge}</p>
                  <dl className="mt-4 border-t border-hairline pt-3 text-body-sm">
                    <dt className="text-muted">{project.metrics[0].label}</dt>
                    <dd className="text-ink">{project.metrics[0].value}</dd>
                  </dl>
                  <span className="mt-5 block text-body-sm text-accent">Explore the scope <span aria-hidden="true">↗</span></span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
