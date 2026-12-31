"use client";

import { useState } from "react";
import { Listing } from "@/components/listings/listing";
import { ProjectPicture } from "@/components/listings/project-picture";
import { useFilter } from "@/components/listings/use-filter";
import { EntryLink } from "@/components/ui/link";

function ProjectTags({ types, technologies, onPickTechnology, onPickType }) {
  return (
    <p className="font-pixel text-small flex flex-wrap items-center gap-y-1 uppercase">
      <span className="text-muted mr-1">TYPE:</span>
      {types.map((type, index) => (
        <span key={type}>
          <button
            type="button"
            onClick={() => onPickType(type)}
            className="text-accent hover:text-paper relative z-10 cursor-pointer uppercase underline hover:no-underline"
            aria-label={`Only show ${type} projects`}
          >
            {type}
          </button>
          {index != types.length - 1 ? <span className="mr-1">,</span> : ""}
        </span>
      ))}
      {technologies.length > 0 ? (
        <>
          <span aria-hidden="true" className="text-edge mx-2">
            /
          </span>
          <span className="text-muted mr-1">Built with:</span>
        </>
      ) : null}

      {technologies.map((technology, index) => (
        <span key={technology}>
          <button
            key={technology}
            type="button"
            onClick={() => onPickTechnology(technology)}
            className="text-accent hover:text-paper relative z-10 cursor-pointer uppercase underline hover:no-underline"
            aria-label={`Only show projects built with ${technology}`}
          >
            {technology}
          </button>
          {index != technologies.length - 1 ? (
            <span className="mr-1">,</span>
          ) : (
            ""
          )}
        </span>
      ))}
    </p>
  );
}

function ProjectRow({
  project,
  heading: Heading,
  onPreview,
  onPickTechnology,
  onPickType,
}) {
  return (
    <li
      onPointerEnter={onPreview}
      onFocus={onPreview}
      className="group border-line relative flex flex-col gap-y-2 border-b py-4 last:border-b-0"
    >
      <div className="flex items-baseline justify-between gap-x-4">
        <Heading className="text-entry-title min-w-0 leading-tight font-bold">
          <EntryLink href={project.href}>{project.name}</EntryLink>
        </Heading>
        <span className="pixel text-muted lg:group-hover:bg-accent lg:group-hover:text-ink lg:group-has-focus-visible:bg-accent lg:group-has-focus-visible:text-ink shrink-0 px-1">
          P{project.number}
        </span>
      </div>
      <p className="text-muted">{project.description}</p>
      <ProjectTags
        types={project.types}
        technologies={project.technologies}
        onPickTechnology={onPickTechnology}
        onPickType={onPickType}
      />
    </li>
  );
}

export function ProjectList({
  projects,
  types,
  technologies,
  headingLevel,
  ...listing
}) {
  const typeFilter = useFilter({
    label: "Type",
    field: "types",
    items: projects,
    initial: types,
  });
  const technologyFilter = useFilter({
    label: "Built with",
    field: "technologies",
    items: projects,
    initial: technologies,
  });
  const [previewId, setPreviewId] = useState(null);

  const isWholePage = headingLevel === "h1";
  const shown = projects.filter(
    (project) => typeFilter.allows(project) && technologyFilter.allows(project),
  );
  const withPicture = shown.filter((project) => project.picture);
  const preview =
    withPicture.find((project) => project.id === previewId) ?? withPicture[0];

  return (
    <Listing
      {...listing}
      id="projects-heading"
      number={500}
      color="green"
      headingLevel={headingLevel}
      data-accent={isWholePage ? "green" : undefined}
      noun="projects"
      shownCount={shown.length}
      totalCount={projects.length}
      filters={[typeFilter, technologyFilter]}
    >
      <div className="grid gap-x-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <ul className="flex flex-col">
          {shown.map((project) => (
            <ProjectRow
              key={project.id}
              project={project}
              heading={isWholePage ? "h2" : "h3"}
              onPreview={() => setPreviewId(project.id)}
              onPickTechnology={technologyFilter.showOnly}
              onPickType={typeFilter.showOnly}
            />
          ))}
        </ul>

        {preview ? (
          <aside
            aria-label="Preview"
            className="hidden self-start pt-5 lg:sticky lg:top-16 lg:block"
          >
            <ProjectPicture
              key={preview.id}
              picture={preview.picture}
              sizes="(min-width: 64rem) 40vw, 1px"
              eager={isWholePage}
              status={[preview.name, `P${preview.number}`]}
            />
          </aside>
        ) : null}
      </div>
    </Listing>
  );
}
