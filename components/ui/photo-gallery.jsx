"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { AltTextCaption } from "@/components/ui/caption";
import { Stepper } from "@/components/ui/stepper";
import { WindowsScrollbar } from "@/components/ui/windows-scrollbar";

const MAX_HEIGHT_IN_BROWSER_REM = 48;
const MAX_HEIGHT_IN_VH = 70;

function GalleryPhoto({ src, alt, width = src.width, height = src.height }) {
  const ratio = width / height;
  const widestInRem = Math.round(MAX_HEIGHT_IN_BROWSER_REM * ratio);
  const widestInVh = Math.round(MAX_HEIGHT_IN_VH * ratio);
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
      <AltTextCaption>{alt}</AltTextCaption>
    </li>
  );
}

export function PhotoGallery({ photos }) {
  const stripRef = useRef(null);
  const [index, setIndex] = useState(0);

  function nearestPhoto() {
    const { children, scrollLeft } = stripRef.current;
    const distances = [...children].map((photo) =>
      Math.abs(photo.offsetLeft - scrollLeft),
    );
    return distances.indexOf(Math.min(...distances));
  }

  function showPhoto(nextIndex) {
    const strip = stripRef.current;
    strip.scrollTo({
      left: strip.children[nextIndex].offsetLeft,
      behavior: "instant",
    });
    setIndex(nextIndex);
  }

  function showFocusedPhoto(event) {
    if (!event.target.matches(":focus-visible")) return;
    const photo = event.target.closest("li");
    showPhoto([...stripRef.current.children].indexOf(photo));
  }

  return (
    <div className="not-prose relative my-6">
      <ul
        ref={stripRef}
        onScroll={() => setIndex(nearestPhoto())}
        onFocus={showFocusedPhoto}
        className="relative flex gap-4 overflow-x-auto pb-3"
      >
        {photos.map((photo) => (
          <GalleryPhoto key={photo.alt} {...photo} />
        ))}
      </ul>
      <WindowsScrollbar axis="x" target={stripRef} />
      {photos.length > 1 ? (
        <Stepper
          label="image"
          index={index}
          count={photos.length}
          onStep={(by) => showPhoto(nearestPhoto() + by)}
        />
      ) : null}
    </div>
  );
}
