"use client";

import NextLink from "next/link";
import { useMemo, useState } from "react";
import { Photo } from "@/components/ui/photo";
import { WinFrame, fileName } from "@/components/ui/win-frame";
import { PageTitle, SectionTitle } from "@/components/site/text";
import { FilterBar, NothingFound, countValues } from "@/components/site/filters";

function unique(values) {
  return [...new Set(values)];
}

export function ProjectPicture({ image, imageName, screen, name, ratio = "16 / 10", sizes, priority, status }) {
  return (
    <WinFrame title={imageName ?? fileName(image)} status={status}>
      <Photo
        src={image}
        alt={screen ? `${name}, a screenshot` : name}
        ratio={ratio}
        position={screen ? "50% 0%" : undefined}
        sizes={sizes}
        priority={priority}
        frame={false}
      />
    </WinFrame>
  );
}

export function ProjectDirectory({
  items,
  title,
  intro,
  defaultTypes,
  defaultTech,
  headingLevel = "h2",
  className,
}) {
  const allTypes = useMemo(() => unique(items.flatMap((item) => item.types)), [items]);
  const allTech = useMemo(() => unique(items.flatMap((item) => item.tech)), [items]);
  const [types, setTypes] = useState(defaultTypes);
  const [tech, setTech] = useState(defaultTech);
  const [previewId, setPreviewId] = useState(null);

  const shown = items.filter(
    (item) =>
      (types.length === 0 || item.types.some((type) => types.includes(type))) &&
      (tech.length === 0 || item.tech.some((name) => tech.includes(name))),
  );
  const preview =
    shown.find((item) => item.id === previewId && item.image) ??
    shown.find((item) => item.image);
  const clear = () => {
    setTypes([]);
    setTech([]);
  };

  return (
    <section aria-labelledby="projects-heading" data-accent={headingLevel === "h1" ? "green" : undefined} className={className}>
      <div className="flex flex-col gap-y-5">
        {headingLevel === "h1" ? (
          <PageTitle id="projects-heading" number={500} title={title} color="green">
            {intro ? <p className="max-w-[60ch] text-lg text-mute">{intro}</p> : null}
          </PageTitle>
        ) : (
          <SectionTitle id="projects-heading" title={title} color="accent" />
        )}

        <FilterBar
          shown={shown.length}
          total={items.length}
          noun="projects"
          onClear={clear}
          filters={[
            { label: "Type", values: allTypes, selected: types, counts: countValues(items, "types"), onChange: setTypes },
            { label: "Built with", values: allTech, selected: tech, counts: countValues(items, "tech"), onChange: setTech },
          ]}
        />

        {shown.length === 0 ? (
          <NothingFound what="projects" onClear={clear} />
        ) : (
          <div className="grid gap-x-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
            <ul className="flex flex-col">
              {shown.map((item) => (
                <li
                  key={item.id}
                  onPointerEnter={() => setPreviewId(item.id)}
                  onFocus={() => setPreviewId(item.id)}
                  className="group relative flex flex-col gap-y-1.5 border-b border-line py-4 first:pt-1"
                >
                  <div className="flex items-baseline justify-between gap-x-4">
                    <h3 className="min-w-0 text-title leading-tight font-bold">
                      <NextLink
                        href={item.href}
                        className="decoration-2 underline-offset-[0.15em] group-hover:text-accent-hover group-hover:underline after:absolute after:inset-0 after:content-['']"
                      >
                        {item.name}
                      </NextLink>
                    </h3>
                    <span className="pixel shrink-0 text-mute">P{item.number}</span>
                  </div>
                  <p className="line-clamp-2 max-w-[72ch] text-mute">{item.description}</p>
                  <p className="flex flex-wrap items-center gap-x-[1.2ch] gap-y-1 font-pixel text-caption uppercase">
                    {item.types.map((type) => (
                      <span key={type} className="text-mute">
                        {type}
                      </span>
                    ))}
                    {item.tech.length > 0 ? (
                      <span aria-hidden="true" className="text-edge">
                        /
                      </span>
                    ) : null}
                    {item.tech.map((name) => (
                      <button
                        key={name}
                        type="button"
                        onClick={() => setTech([name])}
                        className="relative z-10 cursor-pointer text-accent hover:text-paper hover:underline"
                        aria-label={`Only show projects built with ${name}`}
                      >
                        {name}
                      </button>
                    ))}
                  </p>
                </li>
              ))}
            </ul>

            {preview ? (
              <aside
                aria-label="Preview"
                className="hidden self-start lg:sticky lg:top-20 lg:block"
              >
                <ProjectPicture
                  key={preview.id}
                  image={preview.image}
                  imageName={preview.imageName}
                  screen={preview.screen}
                  name={preview.name}
                  ratio="4 / 3"
                  sizes="40vw"
                  status={[preview.name, `P${preview.number}`]}
                />
              </aside>
            ) : null}
          </div>
        )}
      </div>
    </section>
  );
}
