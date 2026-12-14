"use client";

import { useRef, useState } from "react";
import { ScrollBar } from "@/components/ui/win-scrollbar";

function pad(value) {
  return String(value).padStart(2, "0");
}

/**
 * A strip of screenshots that scrolls sideways. PREV and NEXT cut straight to
 * the next picture: no easing, like everything else on the service.
 */
export function PhotoGallery({ photos }) {
  const strip = useRef(null);
  const [index, setIndex] = useState(0);

  function nearest() {
    const element = strip.current;
    if (!element) return 0;
    const children = [...element.children];
    let best = 0;
    children.forEach((child, childIndex) => {
      if (
        Math.abs(child.offsetLeft - element.scrollLeft) <
        Math.abs(children[best].offsetLeft - element.scrollLeft)
      ) {
        best = childIndex;
      }
    });
    return best;
  }

  function go(step) {
    const element = strip.current;
    if (!element) return;
    const next = Math.max(0, Math.min(photos.length - 1, nearest() + step));
    element.scrollTo({
      left: element.children[next].offsetLeft,
      behavior: "instant",
    });
    setIndex(next);
  }

  return (
    <div className="not-prose relative my-[1.2em]">
      <div
        ref={strip}
        onScroll={() => setIndex(nearest())}
        className="relative flex gap-[2ch] overflow-x-auto pb-[0.6em]"
      >
        {photos.map((photo, photoIndex) => (
          <div key={photoIndex} className="shrink-0">
            {photo}
          </div>
        ))}
      </div>
      <ScrollBar axis="x" target={strip} />
      {photos.length > 1 ? (
        <div className="flex items-baseline gap-[2ch]">
          <button
            type="button"
            onClick={() => go(-1)}
            disabled={index === 0}
            className="text-paper hover:bg-paper hover:text-ink disabled:text-edge cursor-pointer px-[1ch] disabled:cursor-default disabled:hover:bg-transparent"
          >
            PREV
          </button>
          <span className="text-cyan" aria-live="polite">
            {pad(index + 1)}/{pad(photos.length)}
          </span>
          <button
            type="button"
            onClick={() => go(1)}
            disabled={index === photos.length - 1}
            className="text-paper hover:bg-paper hover:text-ink disabled:text-edge cursor-pointer px-[1ch] disabled:cursor-default disabled:hover:bg-transparent"
          >
            NEXT
          </button>
        </div>
      ) : null}
    </div>
  );
}
