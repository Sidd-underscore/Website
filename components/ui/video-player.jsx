"use client";

import { useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/components/site/state";
import { PixelIcon } from "@/components/ui/pixel-icon";
import { WinButton } from "@/components/ui/win-button";
import { WinFrame, WinWell } from "@/components/ui/win-frame";
import { YouTubeScreen } from "@/components/ui/youtube-screen";

const twoDigits = (n) => String(n).padStart(2, "0");
const youtubePoster = (id) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

function PlayKey({ item, pressed, onPlay }) {
  return (
    <WinButton
      aria-pressed={pressed}
      onClick={onPlay}
      className="flex min-w-[10ch] flex-1 items-center justify-center px-[1.2ch] py-[0.2em]"
    >
      <span className="flex items-center gap-x-[0.8ch]">
        <PixelIcon name="play" />
        {item.title}
      </span>
    </WinButton>
  );
}

function PlayList({
  items,
  start,
  current,
  playing,
  columns,
  labelledBy,
  onPlay,
}) {
  return (
    <WinWell
      as="ol"
      aria-labelledby={labelledBy}
      className={cn("bg-paper gap-x-[2ch] p-1", columns && "sm:columns-2")}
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
                "group hover:bg-blue hover:text-paper focus-visible:bg-blue focus-visible:text-paper flex w-full cursor-pointer gap-x-[1ch] px-[0.5ch] text-left",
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
    </WinWell>
  );
}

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
    screenRef.current?.scrollIntoView({
      block: "nearest",
      behavior: reduced ? "auto" : "smooth",
    });
  }
  const step = (by) => play((index + by + videos.length) % videos.length);

  return (
    <WinFrame
      as="div"
      icon="play"
      title={`${name} - Media Player`}
      className={className}
      footer={
        <div className="pixel text-ink flex flex-col gap-y-3 px-1 pt-3 pb-1 normal-case">
          <div className="grid gap-3 sm:grid-cols-2">
            {groups.map((group, groupIndex) => {
              const legendId = `${baseId}-${groupIndex}`;
              const start = starts[groupIndex];
              const body =
                group.layout === "keys" ? (
                  <div className="flex flex-wrap gap-1">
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
                <fieldset
                  key={legendId}
                  className={cn(
                    "border-win-shade shadow-win-etched border px-[0.6em] pt-[0.35em] pb-[0.6em]",
                    span,
                  )}
                >
                  <legend id={legendId} className="bg-paper px-[0.8ch]">
                    {group.label}
                  </legend>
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
            <div className="flex items-center gap-1">
              <WinButton
                onClick={() => step(-1)}
                className="flex items-center px-[0.8ch] py-[0.1em]"
              >
                <PixelIcon name="prev" label="Previous video" />
              </WinButton>
              <span className="min-w-[5ch] text-center">
                {twoDigits(index + 1)}/{twoDigits(videos.length)}
              </span>
              <WinButton
                onClick={() => step(1)}
                className="flex items-center px-[0.8ch] py-[0.1em]"
              >
                <PixelIcon name="next" label="Next video" />
              </WinButton>
            </div>
            <p aria-live="polite" className="min-w-0 flex-1 truncate">
              {playing ? (
                <>
                  Playing: <span className="font-bold">{video.title}</span>
                </>
              ) : null}
            </p>
            {playing ? (
              <WinButton
                onClick={() => setPlaying(false)}
                className="flex items-center px-[1.2ch] py-[0.1em]"
              >
                <span className="flex items-center gap-x-[0.8ch]">
                  <PixelIcon name="stop" />
                  Stop
                </span>
              </WinButton>
            ) : null}
          </div>
        </div>
      }
    >
      <YouTubeScreen
        ref={screenRef}
        embed={`/${video.id}?autoplay=1&rel=0`}
        title={label ? `${label}: ${video.title}` : video.title}
        playLabel={video.title}
        poster={poster ?? youtubePoster(video.id)}
        playing={playing}
        onPlay={() => play(index)}
        className="scroll-my-20"
      />
    </WinFrame>
  );
}
