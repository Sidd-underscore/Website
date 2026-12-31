"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { Sprite } from "@/components/ui/sprite";
import { connectScrollbar } from "@/components/ui/windows-scrollbar-behavior";
import { useHydrated } from "@/lib/hooks";
import { cn } from "@/lib/utils";

function markDrawnScrollbars() {
  const canStyleScrollbars = CSS.supports("selector(::-webkit-scrollbar)");
  const hasMouse = matchMedia("(pointer: fine)").matches;
  if (!canStyleScrollbars && hasMouse) {
    document.documentElement.classList.add("drawn-scrollbars");
  }
}

const SCROLLBAR_SCRIPT = `(${markDrawnScrollbars.toString()})()`;

export function WindowsScrollbarScript() {
  const hydrated = useHydrated();

  useLayoutEffect(() => {
    if (hydrated) markDrawnScrollbars();
  }, [hydrated]);

  if (hydrated) return null;
  return <script dangerouslySetInnerHTML={{ __html: SCROLLBAR_SCRIPT }} />;
}

function hasDrawnScrollbars() {
  return document.documentElement.classList.contains("drawn-scrollbars");
}

function ArrowButton({ icon }) {
  return (
    <div className="bg-windows shadow-windows-raised data-pressed:shadow-windows-pressed flex size-4 shrink-0 data-pressed:*:translate-px">
      <Sprite name={icon} width="16px" height="16px" />
    </div>
  );
}

export function WindowsScrollbar({ axis = "y", page = false, target }) {
  const hydrated = useHydrated();
  const barRef = useRef(null);
  const shown = page || (hydrated && hasDrawnScrollbars());
  const isVertical = axis === "y";

  useEffect(() => {
    if (!shown || !hasDrawnScrollbars()) return undefined;
    return connectScrollbar({
      bar: barRef.current,
      box: page ? document.scrollingElement : target.current,
      axisName: axis,
      isPage: page,
    });
  }, [shown, page, target, axis]);

  if (!shown) return null;

  return (
    <div
      ref={barRef}
      aria-hidden="true"
      className={cn(
        "bg-windows absolute flex touch-none select-none",
        isVertical ? "w-4 flex-col" : "h-4",
        page &&
          "fixed inset-y-0 right-0 z-60 hidden in-[.drawn-scrollbars]:flex",
      )}
    >
      <ArrowButton icon={isVertical ? "scroll-up" : "scroll-left"} />
      <div className="bg-ink checker-windows-shade relative min-h-0 min-w-0 flex-1 bg-size-[2px_2px]">
        <div
          className={cn(
            "bg-windows shadow-windows-raised absolute top-0 left-0",
            isVertical ? "w-full" : "h-full",
          )}
          hidden
        />
      </div>
      <ArrowButton icon={isVertical ? "scroll-down" : "scroll-right"} />
    </div>
  );
}
