"use client";

import { useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/components/site/state";
import { Photo } from "@/components/ui/photo";
import { PixelIcon } from "@/components/ui/pixel-icon";
import { WinFrame } from "@/components/ui/win-frame";

const twoDigits = (n) => String(n).padStart(2, "0");
const youtubePoster = (id) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

/** A key on the silver face: pressed while its video plays. */
function PlayKey({ item, pressed, onPlay }) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onPlay}
      className="win-button flex min-w-[10ch] flex-1 items-center justify-center px-[1.2ch] py-[0.2em]"
    >
      <span className="flex items-center gap-x-[0.8ch]">
        <PixelIcon name="play" />
        {item.title}
      </span>
    </button>
  );
}

/** A sunken white list box, numbered in blue, highlighted like a selection. */
function PlayList({ items, start, current, playing, columns, labelledBy, onPlay }) {
  return (
    <ol
      aria-labelledby={labelledBy}
      className={cn("win-sunken gap-x-[2ch] bg-paper p-[3px]", columns && "sm:columns-2")}
    >
      {items.map((item, offset) => {
        const at = start + offset;
        const active = playing && at === current;
        return (
          <li key={item.id} className="break-inside-avoid">
            <button
              type="button"
              aria-current={active ? "true" : undefined}
              onClick={() => onPlay(at)}
              title={item.title}
              className={cn(
                "group flex w-full cursor-pointer gap-x-[1ch] px-[0.5ch] text-left hover:bg-blue hover:text-paper focus-visible:bg-blue focus-visible:text-paper",
                active ? "bg-blue text-paper" : "text-ink",
              )}
            >
              <span
                className={cn(
                  "group-hover:text-paper group-focus-visible:text-paper",
                  active ? "text-paper" : "text-blue",
                )}
              >
                {twoDigits(offset + 1)}
              </span>
              <span className="min-w-0 truncate">{item.title}</span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}

/**
 * A Windows 98 media player for YouTube videos. The screen waits on a poster
 * and loads YouTube only when something plays. Under it, the videos come in
 * groups: `keys` (a row of wide silver keys) or `list` (a numbered list box,
 * in two columns with `columns`). A group with a `label` sits in a group box;
 * `half` puts two groups side by side. A pressed key or highlighted row means
 * that video is playing; Stop lets everything go.
 *
 * groups: [{ label?, layout: "keys" | "list", columns?, half?, items: [{ id, title, poster? }] }]
 */
export function VideoPlayer({ name, label, poster, groups, className }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const reduced = useReducedMotion();
  const screenRef = useRef(null);
  const baseId = useId();

  const starts = [];
  const videos = [];
  for (const group of groups) {
    starts.push(videos.length);
    videos.push(...group.items);
  }
  const video = videos[index];

  function play(next) {
    setIndex(next);
    setPlaying(true);
    screenRef.current?.scrollIntoView({ block: "nearest", behavior: reduced ? "auto" : "smooth" });
  }
  const step = (by) => play((index + by + videos.length) % videos.length);

  return (
    <WinFrame
      as="div"
      icon="play"
      title={`${name} - Media Player`}
      className={className}
      footer={
        <div className="pixel flex flex-col gap-y-3 px-[3px] pt-[10px] pb-[5px] text-ink normal-case">
          <div className="grid gap-3 sm:grid-cols-2">
            {groups.map((group, groupIndex) => {
              const legendId = `${baseId}-${groupIndex}`;
              const start = starts[groupIndex];
              const body =
                group.layout === "keys" ? (
                  <div className="flex flex-wrap gap-[4px]">
                    {group.items.map((item, offset) => (
                      <PlayKey
                        key={item.id}
                        item={item}
                        pressed={playing && index === start + offset}
                        onPlay={() => play(start + offset)}
                      />
                    ))}
                  </div>
                ) : (
                  <PlayList
                    items={group.items}
                    start={start}
                    current={index}
                    playing={playing}
                    columns={group.columns}
                    labelledBy={group.label ? legendId : undefined}
                    onPlay={play}
                  />
                );
              const span = group.half ? "min-w-0" : "min-w-0 sm:col-span-2";
              return group.label ? (
                <fieldset key={legendId} className={cn("win-group", span)}>
                  <legend id={legendId}>{group.label}</legend>
                  {body}
                </fieldset>
              ) : (
                <div key={legendId} className={span}>
                  {body}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <div className="flex items-center gap-[3px]">
              <button
                type="button"
                onClick={() => step(-1)}
                className="win-button flex items-center px-[0.8ch] py-[0.1em]"
              >
                <PixelIcon name="prev" label="Previous video" />
              </button>
              <span className="min-w-[5ch] text-center">
                {twoDigits(index + 1)}/{twoDigits(videos.length)}
              </span>
              <button
                type="button"
                onClick={() => step(1)}
                className="win-button flex items-center px-[0.8ch] py-[0.1em]"
              >
                <PixelIcon name="next" label="Next video" />
              </button>
            </div>
            <p aria-live="polite" className="min-w-0 flex-1 truncate">
              {playing ? (
                <>
                  Playing: <span className="font-bold">{video.title}</span>
                </>
              ) : null}
            </p>
            {playing ? (
              <button
                type="button"
                onClick={() => setPlaying(false)}
                className="win-button flex items-center px-[1.2ch] py-[0.1em]"
              >
                <span className="flex items-center gap-x-[0.8ch]">
                  <PixelIcon name="stop" />
                  Stop
                </span>
              </button>
            ) : null}
          </div>
        </div>
      }
    >
      <div ref={screenRef} className="relative aspect-video scroll-mt-20 scroll-mb-20 overflow-hidden bg-ink">
        {playing ? (
          <iframe
            key={video.id}
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
            title={label ? `${label}: ${video.title}` : video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <div className="absolute inset-0">
            <Photo
              key={video.id}
              frame={false}
              src={video.poster ?? poster ?? youtubePoster(video.id)}
              alt=""
              ratio="16 / 9"
              sizes="(min-width: 64rem) 60vw, 100vw"
            />
            <div className="absolute inset-0 flex items-end justify-center bg-ink/30 p-4">
              <button
                type="button"
                onClick={() => play(index)}
                className="win-button pixel flex max-w-full items-center px-[1.2ch] py-[0.2em] text-ink normal-case"
              >
                <span className="flex min-w-0 items-center gap-x-[0.8ch]">
                  <PixelIcon name="play" className="shrink-0" />
                  <span className="truncate">Play {video.title}</span>
                </span>
              </button>
            </div>
          </div>
        )}
      </div>
    </WinFrame>
  );
}
