"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Listing, listingFilter } from "@/components/home/listing";
import { passes } from "@/components/site/filters";
import { EntryLink } from "@/components/ui/link";
import { Photo } from "@/components/ui/photo";
import { Hand } from "@/components/ui/hand";
import { WinFrame } from "@/components/ui/win-frame";

function fileName(url) {
  const parts = url.split("?")[0].split("/").pop().split(".");
  return `${parts[0]}.${parts.at(-1)}`.toLowerCase();
}

export function ProjectPicture({
  image,
  imageName,
  screen,
  name,
  sizes,
  eager,
  status,
}) {
  return (
    <WinFrame title={imageName ?? fileName(image)} status={status}>
      <Photo
        src={image}
        alt={screen ? `${name}, a screenshot` : name}
        ratio="4 / 3"
        position={screen ? "50% 0%" : undefined}
        sizes={sizes}
        eager={eager}
        frame={false}
        light
      />
    </WinFrame>
  );
}

export function ProjectDirectory({
  items,
  title,
  defaultTypes,
  defaultTech,
  headingLevel,
  className,
}) {
  const [types, setTypes] = useState(defaultTypes);
  const [tech, setTech] = useState(defaultTech);
  const [previewId, setPreviewId] = useState(null);

  const shown = items.filter(
    (item) => passes(item.types, types) && passes(item.tech, tech),
  );
  const preview =
    shown.find((item) => item.id === previewId && item.image) ??
    shown.find((item) => item.image);

  return (
    <Listing
      id="projects-heading"
      number={500}
      title={title}
      color="green"
      headingLevel={headingLevel}
      data-accent={headingLevel === "h1" ? "green" : undefined}
      className={className}
      noun="projects"
      shown={shown.length}
      total={items.length}
      filters={[
        listingFilter("Type", "types", items, types, setTypes),
        listingFilter("Built with", "tech", items, tech, setTech),
      ]}
    >
      <div className="grid gap-x-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <ul className="flex flex-col">
          {shown.map((item) => (
            <li
              key={item.id}
              onPointerEnter={() => setPreviewId(item.id)}
              onFocus={() => setPreviewId(item.id)}
              className="group border-line relative flex flex-col gap-y-1.5 border-b py-4 last:border-b-0"
            >
              <div className="flex items-baseline justify-between gap-x-4">
                <h3 className="text-title min-w-0 leading-tight font-bold">
                  <EntryLink href={item.href}>
                    <Hand />
                    {item.name}
                  </EntryLink>
                </h3>

                <span
                  className={cn(
                    "pixel text-mute shrink-0 px-[0.4ch]",
                    item === preview && "lg:bg-accent lg:text-ink",
                  )}
                >
                  P{item.number}
                </span>
              </div>
              <p className="text-mute line-clamp-2 max-w-[72ch]">
                {item.description}
              </p>
              <p className="font-pixel text-caption flex flex-wrap items-center gap-x-[1.2ch] gap-y-1 uppercase">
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
                    className="text-accent hover:text-paper relative z-10 cursor-pointer hover:underline"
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
            className="hidden self-start pt-5 lg:sticky lg:top-16 lg:block"
          >
            <ProjectPicture
              key={preview.id}
              image={preview.image}
              imageName={preview.imageName}
              screen={preview.screen}
              name={preview.name}
              sizes="40vw"
              status={[preview.name, `P${preview.number}`]}
            />
          </aside>
        ) : null}
      </div>
    </Listing>
  );
}
