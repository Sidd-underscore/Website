import { Tabs } from "radix-ui";
import { useEffect, useRef, useState } from "react";
import { FolderIcon } from "@/components/about/explorer-files";
import { WindowsButton } from "@/components/ui/windows-button";
import { useReducedMotion } from "@/lib/hooks";

const SHARE_SCROLLED_PER_CLICK = 0.6;

function useHiddenTabs(stripRef) {
  const [hiddenBefore, setHiddenBefore] = useState(false);
  const [hiddenAfter, setHiddenAfter] = useState(false);

  useEffect(() => {
    const strip = stripRef.current;
    function measure() {
      const furthest = strip.scrollWidth - strip.clientWidth;
      setHiddenBefore(strip.scrollLeft > 1);
      setHiddenAfter(strip.scrollLeft < furthest - 1);
    }
    const observer = new ResizeObserver(measure);
    observer.observe(strip);
    strip.addEventListener("scroll", measure, { passive: true });
    return () => {
      observer.disconnect();
      strip.removeEventListener("scroll", measure);
    };
  }, [stripRef]);

  return { hiddenBefore, hiddenAfter };
}

function scrollOpenTabIntoView(strip) {
  const openTab = strip.querySelector("[aria-selected=true]");
  const tab = openTab.getBoundingClientRect();
  const visible = strip.getBoundingClientRect();
  const hiddenLeft = visible.left - tab.left;
  const hiddenRight = tab.right - visible.right;
  if (hiddenLeft > 0) strip.scrollLeft -= hiddenLeft;
  else if (hiddenRight > 0) strip.scrollLeft += hiddenRight;
}

function PointerOnlyArrow({ glyph, disabled, onClick }) {
  return (
    <WindowsButton
      tabIndex={-1}
      disabled={disabled}
      onClick={onClick}
      className="disabled:text-windows-shade disabled:hover:bg-windows w-6 px-0 text-sm leading-none disabled:cursor-default"
    >
      {glyph}
    </WindowsButton>
  );
}

export function FolderTabs({ folders, openFolderId }) {
  const stripRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const { hiddenBefore, hiddenAfter } = useHiddenTabs(stripRef);

  useEffect(() => {
    scrollOpenTabIntoView(stripRef.current);
  }, [openFolderId]);

  function scrollTabs(direction) {
    const strip = stripRef.current;
    strip.scrollBy({
      left: direction * strip.clientWidth * SHARE_SCROLLED_PER_CLICK,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }

  return (
    <div className="flex max-w-full min-w-0 items-stretch gap-0.75">
      <Tabs.List
        ref={stripRef}
        aria-label="Folders"
        className="flex min-w-0 [scrollbar-width:none] gap-0.75 overflow-x-auto sm:flex-wrap [&::-webkit-scrollbar]:hidden"
      >
        {folders.map((folder) => (
          <Tabs.Trigger key={folder.id} value={folder.id} asChild>
            <WindowsButton className="shrink-0 uppercase">
              <FolderIcon color={folder.color} />
              {folder.name}
              <span className="text-windows-muted">{folder.number}</span>
            </WindowsButton>
          </Tabs.Trigger>
        ))}
      </Tabs.List>
      {hiddenBefore || hiddenAfter ? (
        <div aria-hidden="true" className="flex shrink-0">
          <PointerOnlyArrow
            glyph="◄"
            disabled={!hiddenBefore}
            onClick={() => scrollTabs(-1)}
          />
          <PointerOnlyArrow
            glyph="►"
            disabled={!hiddenAfter}
            onClick={() => scrollTabs(1)}
          />
        </div>
      ) : null}
    </div>
  );
}
