"use client";

import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { field } from "@/lib/colors";
import { Button } from "@/components/ui/button";
import { Photo } from "@/components/ui/photo";
import { Sprite } from "@/components/ui/sprite";
import { WinButton } from "@/components/ui/win-button";
import { WinFrame, WinWell } from "@/components/ui/win-frame";
import { DropMenu, MenuGroup, MenuItem } from "@/components/ui/drop-menu";
import { Helper } from "@/components/about/helper";
import { useReducedMotion } from "@/components/site/state";

function opensAt(item) {
  return item.external ? item.number : `P${item.number}`;
}

function FileIcon({ kind, color, size = 1 }) {
  const name = kind === "folder" ? `folder-${color}` : `file-${kind}`;
  const side = `${16 * size}px`;
  return <Sprite name={name} width={side} height={side} />;
}

// The site's buttons turn white when pointed at, which would vanish here.
const ON_PAPER = "hover:border-ink hover:bg-ink hover:text-paper";

function FileView({ folder, item }) {
  return (
    <div className="flex flex-col gap-y-4">
      <h3 className="text-title leading-tight font-bold">{item.title}</h3>

      {item.image ? (
        <WinWell className="p-0.5">
          <Photo
            src={item.image}
            alt=""
            frame={false}
            light
            sizes="(min-width: 64rem) 30vw, 100vw"
            eager
          />
        </WinWell>
      ) : null}
      <p
        className={cn("pixel w-fit px-[0.5ch] uppercase", field(folder.color))}
      >
        {item.meta}
      </p>
      <p>{item.text}</p>
      <div className="flex flex-wrap gap-3">
        {item.href ? (
          <Button
            href={item.href}
            newTab={item.external}
            color={folder.color}
            className={ON_PAPER}
          >
            Open {opensAt(item)}
          </Button>
        ) : null}
        <Button
          variant="outline"
          href={folder.href}
          className={cn("border-ink text-ink", ON_PAPER)}
        >
          Go to {folder.name} page
          <span>P{folder.number}</span>
        </Button>
      </div>
    </div>
  );
}

function FileTile({ item, selected, focusable, onSelect, onOpen, id }) {
  return (
    <li
      id={id}
      role="option"
      aria-selected={selected}
      tabIndex={focusable ? 0 : -1}
      onClick={onSelect}
      onDoubleClick={onOpen}
      className="group flex cursor-default flex-col items-center gap-y-2 select-none"
    >
      <span
        className={cn(
          "bg-win-light shadow-win-sunken block w-full p-0.5 outline-offset-2",
          selected
            ? "outline-blue outline-2 outline-solid"
            : "group-hover:outline-ink group-hover:outline-1 group-hover:outline-solid",
        )}
      >
        {item.image ? (
          <Photo
            src={item.image}
            alt=""
            ratio="4 / 3"
            frame={false}
            light
            sizes="12rem"
          />
        ) : (
          <span className="flex aspect-4/3 items-center justify-center">
            <FileIcon kind={item.kind} size={3} />
          </span>
        )}
      </span>
      <span
        className={cn(
          "line-clamp-2 px-[0.5ch] text-center text-sm leading-snug",
          selected && "bg-blue text-paper",
        )}
      >
        {item.title}
      </span>
    </li>
  );
}

export function Explorer({ folders }) {
  const router = useRouter();
  const id = useId();
  const listRef = useRef(null);
  const viewRef = useRef(null);
  const tabsRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const [folderId, setFolderId] = useState(folders[0].id);
  const [selectedKey, setSelectedKey] = useState(null);
  const [tabRoom, setTabRoom] = useState({ back: false, forward: false });

  // On narrow screens the tabs scroll sideways: keep the open one in view,
  // also when it was picked from the address menu.
  useEffect(() => {
    const strip = tabsRef.current;
    const tab = document.getElementById(`${id}-tab-${folderId}`);
    if (!strip || !tab) return;
    const box = strip.getBoundingClientRect();
    const at = tab.getBoundingClientRect();
    if (at.left < box.left) strip.scrollLeft -= box.left - at.left;
    else if (at.right > box.right) strip.scrollLeft += at.right - box.right;
  }, [id, folderId]);

  // When the tabs overflow, Windows shows a pair of arrows beside them.
  // Track which way there is more to see so the arrows can show and dim.
  useEffect(() => {
    const strip = tabsRef.current;
    if (!strip) return;
    function measure() {
      const end = strip.scrollWidth - strip.clientWidth;
      const back = strip.scrollLeft > 1;
      const forward = strip.scrollLeft < end - 1;
      setTabRoom((prev) =>
        prev.back === back && prev.forward === forward
          ? prev
          : { back, forward },
      );
    }
    const observer = new ResizeObserver(measure);
    observer.observe(strip);
    strip.addEventListener("scroll", measure, { passive: true });
    return () => {
      observer.disconnect();
      strip.removeEventListener("scroll", measure);
    };
  }, []);

  const folder = folders.find((entry) => entry.id === folderId);
  const items = folder.items;
  const index = Math.max(
    0,
    items.findIndex((entry) => entry.key === selectedKey),
  );
  const item = items[index];
  const tileId = (key) => `${id}-${folder.id}-${key}`;

  function openFolder(next) {
    setFolderId(next);
    setSelectedKey(null);
  }

  function jumpTo(nextFolder, nextKey) {
    setFolderId(nextFolder);
    setSelectedKey(nextKey);
  }

  function open(entry) {
    if (!entry?.href) return;
    if (entry.external) window.open(entry.href, "_blank", "noreferrer");
    else router.push(entry.href);
  }

  function select(key) {
    setSelectedKey(key);
    const view = viewRef.current;
    if (view && view.getBoundingClientRect().top < 0) {
      view.scrollIntoView({ block: "start" });
    }
  }

  function moveTo(next) {
    const entry = items[Math.max(0, Math.min(items.length - 1, next))];
    select(entry.key);
    document.getElementById(tileId(entry.key))?.focus();
  }

  function onListKeyDown(event) {
    const columns = listRef.current
      ? getComputedStyle(listRef.current).gridTemplateColumns.split(" ").length
      : 1;
    const moves = {
      ArrowRight: index + 1,
      ArrowLeft: index - 1,
      ArrowDown: index + columns,
      ArrowUp: index - columns,
      Home: 0,
      End: items.length - 1,
    };
    if (event.key in moves) {
      event.preventDefault();
      moveTo(moves[event.key]);
    } else if (event.key === "Enter") {
      event.preventDefault();
      open(item);
    }
  }

  function onTabKeyDown(event) {
    const at = folders.findIndex((entry) => entry.id === folderId);
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = folders[(at + step + folders.length) % folders.length];
    openFolder(next.id);
    document.getElementById(`${id}-tab-${next.id}`)?.focus();
  }

  function scrollTabs(step) {
    const strip = tabsRef.current;
    if (!strip) return;
    strip.scrollBy({
      left: step * strip.clientWidth * 0.6,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }

  const tabArrows = [
    { step: -1, glyph: "◄", enabled: tabRoom.back },
    { step: 1, glyph: "►", enabled: tabRoom.forward },
  ];

  const toolbar = (
    <div className="pixel text-ink mt-0.75 flex flex-wrap items-center gap-0.75">
      <div className="flex max-w-full min-w-0 items-stretch gap-0.75">
        <div
          ref={tabsRef}
          role="tablist"
          aria-label="Folders"
          onKeyDown={onTabKeyDown}
          className="flex min-w-0 [scrollbar-width:none] gap-0.75 overflow-x-auto sm:flex-wrap [&::-webkit-scrollbar]:hidden"
        >
          {folders.map((entry) => {
            const current = entry.id === folderId;
            return (
              <WinButton
                key={entry.id}
                id={`${id}-tab-${entry.id}`}
                role="tab"
                aria-selected={current}
                aria-controls={`${id}-panel`}
                tabIndex={current ? 0 : -1}
                onClick={() => openFolder(entry.id)}
                className="flex shrink-0 items-center px-[1ch] py-1 uppercase"
              >
                <span className="flex items-center gap-x-[0.6ch]">
                  <FileIcon kind="folder" color={entry.color} />
                  {entry.name}
                  <span className="text-win-shade">{entry.number}</span>
                </span>
              </WinButton>
            );
          })}
        </div>
        {tabRoom.back || tabRoom.forward ? (
          // The tabs stay reachable with the arrow keys, so these are only
          // for pointers and touch.
          <div aria-hidden="true" className="flex shrink-0">
            {tabArrows.map(({ step, glyph, enabled }) => (
              <WinButton
                key={step}
                tabIndex={-1}
                disabled={!enabled}
                onClick={() => scrollTabs(step)}
                className="disabled:text-win-shade disabled:hover:bg-win flex w-[1.5rem] items-center justify-center text-[0.7em] leading-none disabled:cursor-default"
              >
                <span>{glyph}</span>
              </WinButton>
            ))}
          </div>
        ) : null}
      </div>
      <div className="flex min-w-[16rem] flex-1 flex-col gap-y-0.5 sm:flex-row sm:items-center sm:gap-x-[1ch] sm:pl-[0.5ch]">
        <span id={`${id}-address`}>Address</span>

        <DropMenu
          label="Address"
          className="flex min-w-0 flex-1"
          buttonProps={{
            "aria-labelledby": `${id}-address ${id}-path`,
          }}
          buttonClassName="bg-paper text-ink shadow-win-sunken flex min-w-0 flex-1 cursor-pointer items-stretch p-[2px] text-left"
          trigger={
            <>
              <span
                id={`${id}-path`}
                className="min-w-0 flex-1 truncate px-[0.6ch]"
              >
                C:\Sidd\{folder.name}\{item.title}
              </span>
              <span
                aria-hidden="true"
                className="bg-win text-ink shadow-win-raised flex w-[1.2rem] shrink-0 items-center justify-center text-[0.7em] leading-none"
              >
                {"\u25bc"}
              </span>
            </>
          }
          menuClassName="min-w-full max-sm:max-w-full"
        >
          {folders.map((entry) => (
            <MenuGroup
              key={entry.id}
              label={`C:\\Sidd\\${entry.name}\\`}
              icon={<FileIcon kind="folder" color={entry.color} />}
            >
              {entry.items.map((file) => (
                <MenuItem
                  key={file.key}
                  role="menuitemradio"
                  checked={entry.id === folder.id && file.key === item.key}
                  detail={file.href ? opensAt(file) : null}
                  closes
                  onSelect={() => jumpTo(entry.id, file.key)}
                >
                  {file.title}
                </MenuItem>
              ))}
            </MenuGroup>
          ))}
        </DropMenu>
      </div>
    </div>
  );

  return (
    <WinFrame
      as="div"
      title={`C:\\Sidd\\${folder.name}`}
      icon={<FileIcon kind="folder" color={folder.color} />}
      toolbar={toolbar}
      status={[
        `${items.length} object(s), 1 selected`,
        item.href ? opensAt(item) : `P${folder.number}`,
      ]}
    >
      <div
        id={`${id}-panel`}
        role="tabpanel"
        aria-labelledby={`${id}-tab-${folder.id}`}
        className="grid grid-cols-[minmax(0,1fr)] gap-x-8 gap-y-8 p-4 sm:p-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
      >
        <div
          ref={viewRef}
          className="lg:border-win-shade scroll-mt-4 lg:border-r lg:pr-8"
        >
          <FileView key={item.key} folder={folder} item={item} />
        </div>
        <div className="flex min-w-0 flex-col gap-y-8">
          <ul
            ref={listRef}
            role="listbox"
            aria-label={`${folder.name}: projects, roles and awards`}
            onKeyDown={onListKeyDown}
            className="grid grid-cols-[repeat(auto-fill,minmax(8rem,1fr))] content-start gap-x-4 gap-y-6"
          >
            {items.map((entry, entryIndex) => (
              <FileTile
                key={entry.key}
                id={tileId(entry.key)}
                item={entry}
                selected={entryIndex === index}
                focusable={entryIndex === index}
                onSelect={() => select(entry.key)}
                onOpen={() => open(entry)}
              />
            ))}
          </ul>
          <Helper className="mt-auto justify-end" />
        </div>
      </div>
    </WinFrame>
  );
}
