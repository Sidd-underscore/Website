"use client";

import { useId, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { PixelIcon } from "@/components/ui/pixel-icon";
import { WindowsButton } from "@/components/ui/windows-button";
import { WindowsFrame, WindowsWell } from "@/components/ui/windows-frame";
import { WindowsListRow } from "@/components/ui/windows-list-row";
import { YouTubeScreen } from "@/components/ui/youtube-screen";
import { useReducedMotion } from "@/lib/hooks";
import { cn, twoDigits } from "@/lib/utils";

function youtubePoster(id) {
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}

function VideoButtons({ videos, playingId, className, onPlay }) {
  return (
    <div className={cn("flex min-w-0 flex-wrap gap-1", className)}>
      {videos.map((video) => (
        <WindowsButton
          key={video.id}
          aria-pressed={video.id === playingId}
          onClick={() => onPlay(video.id)}
          className="min-w-24 flex-1"
        >
          <PixelIcon name="play" />
          {video.title}
        </WindowsButton>
      ))}
    </div>
  );
}

function VideoList({
  label,
  videos,
  twoColumns,
  playingId,
  className,
  onPlay,
}) {
  const labelId = useId();
  return (
    <fieldset
      className={cn(
        "border-windows-shade shadow-windows-etched min-w-0 border px-3 pt-2 pb-3",
        className,
      )}
    >
      <legend id={labelId} className="bg-paper px-2">
        {label}
      </legend>
      <WindowsWell
        as="ol"
        aria-labelledby={labelId}
        className={cn("bg-paper gap-x-4 p-1", twoColumns && "sm:columns-2")}
      >
        {videos.map((video, index) => {
          const active = video.id === playingId;
          return (
            <li key={video.id} className="break-inside-avoid">
              <WindowsListRow
                number={twoDigits(index + 1)}
                title={video.title}
                active={active}
                aria-current={active ? "true" : undefined}
                onClick={() => onPlay(video.id)}
              />
            </li>
          );
        })}
      </WindowsWell>
    </fieldset>
  );
}

function PlayerControls({ index, count, playingTitle, onStep, onStop }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
      <div className="flex items-center gap-1">
        <WindowsButton onClick={() => onStep(-1)}>
          <PixelIcon name="previous" label="Previous video" />
        </WindowsButton>
        <span className="min-w-12 text-center">
          {twoDigits(index + 1)}/{twoDigits(count)}
        </span>
        <WindowsButton onClick={() => onStep(1)}>
          <PixelIcon name="next" label="Next video" />
        </WindowsButton>
      </div>
      <p aria-live="polite" className="min-w-0 flex-1">
        {playingTitle ? (
          <>
            Playing: <span className="font-bold">{playingTitle}</span>
          </>
        ) : null}
      </p>
      {playingTitle ? (
        <WindowsButton onClick={onStop}>
          <PixelIcon name="stop" />
          Stop
        </WindowsButton>
      ) : null}
    </div>
  );
}

export function VideoPlayer({
  fileName,
  label,
  poster,
  sizes = "(min-width: 64rem) 60vw, 100vw",
  eager,
  groups,
}) {
  const videos = groups.flatMap((group) => group.videos);
  const [currentId, setCurrentId] = useState(videos[0].id);
  const [playing, setPlaying] = useState(false);
  const reducedMotion = useReducedMotion();
  const screenRef = useRef(null);

  const index = videos.findIndex((video) => video.id === currentId);
  const current = videos[index];
  const playingId = playing ? currentId : null;

  function play(id) {
    setCurrentId(id);
    setPlaying(true);
    screenRef.current.scrollIntoView({
      block: "nearest",
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }

  function step(by) {
    const next = videos[(index + by + videos.length) % videos.length];
    play(next.id);
  }

  function stop() {
    flushSync(() => setPlaying(false));
    screenRef.current.querySelector("button").focus();
  }

  return (
    <WindowsFrame
      icon={<PixelIcon name="play" />}
      title={`${fileName} - Media Player`}
      className="max-w-240"
      footer={
        <div className="pixel text-ink flex flex-col gap-y-3 px-1 pt-3 pb-1 normal-case">
          <div className="grid gap-3 sm:grid-cols-2">
            {groups.map(({ layout, halfWidth, ...group }) => {
              const Videos = layout === "buttons" ? VideoButtons : VideoList;
              return (
                <Videos
                  key={group.videos[0].id}
                  {...group}
                  playingId={playingId}
                  className={halfWidth ? undefined : "sm:col-span-2"}
                  onPlay={play}
                />
              );
            })}
          </div>
          <PlayerControls
            index={index}
            count={videos.length}
            playingTitle={playing ? current.title : null}
            onStep={step}
            onStop={stop}
          />
        </div>
      }
    >
      <YouTubeScreen
        ref={screenRef}
        embed={`/${current.id}?autoplay=1&rel=0`}
        title={`${label}: ${current.title}`}
        playLabel={current.title}
        poster={poster ?? youtubePoster(current.id)}
        sizes={sizes}
        eager={eager}
        playing={playing}
        onPlay={() => play(current.id)}
        className="scroll-my-20"
      />
    </WindowsFrame>
  );
}
