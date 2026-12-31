"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Stepper } from "@/components/ui/stepper";
import { ScrollBar } from "@/components/ui/win-scrollbar";

function GalleryPhoto({ src, alt, width = src.width, height = src.height }) {
  const ratio = width / height;
  const widestInRem = Math.round(48 * ratio);
  const widestInVh = Math.round(70 * ratio);
  return (
    <li
      className="w-[min(100%,calc(40rem*var(--ratio)),calc(70vh*var(--ratio)))] shrink-0"
      style={{ "--ratio": ratio }}
    >
      <a
        href={src.src ?? src}
        target="_blank"
        rel="noreferrer"
        className="group before:bg-indigo-9 before:text-paper relative block cursor-zoom-in before:absolute before:top-0 before:left-0 before:z-10 before:w-auto before:px-2 before:text-3xl"
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={`min(${widestInRem}rem, ${widestInVh}vh, 100vw)`}
          quality={90}
          placeholder={src.blurDataURL ? "blur" : "empty"}
          className="border-paper group-hover:border-indigo-11 block h-auto w-full border-2"
        />
        <span className="sr-only"> (opens the full image in a new tab)</span>
      </a>
    </li>
  );
}

export function PhotoGallery({ photos }) {
  const strip = useRef(null);
  const [index, setIndex] = useState(0);

  function nearest() {
    const { children, scrollLeft } = strip.current;
    const distances = [...children].map((child) =>
      Math.abs(child.offsetLeft - scrollLeft),
    );
    return distances.indexOf(Math.min(...distances));
  }

  function show(next) {
    strip.current.scrollTo({
      left: strip.current.children[next].offsetLeft,
      behavior: "instant",
    });
    setIndex(next);
  }

  function onFocus(event) {
    if (!event.target.matches(":focus-visible")) return;
    const photo = event.target.closest("li");
    show([...strip.current.children].indexOf(photo));
  }

  return (
    <div className="not-prose relative my-6">
      <ul
        ref={strip}
        onScroll={() => setIndex(nearest())}
        onFocus={onFocus}
        className="relative flex gap-4 overflow-x-auto pb-3"
      >
        {photos.map((photo) => (
          <GalleryPhoto key={photo.alt} {...photo} />
        ))}
      </ul>
      <ScrollBar axis="x" target={strip} />
      {photos.length > 1 ? (
        <Stepper
          label="image"
          index={index}
          count={photos.length}
          onStep={(step) => show(nearest() + step)}
        />
      ) : null}
    </div>
  );
}
