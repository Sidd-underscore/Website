import { cn } from "@/lib/utils";
import { Photo } from "@/components/ui/photo";
import { PixelIcon } from "@/components/ui/pixel-icon";
import { WinButton } from "@/components/ui/win-button";

export function YouTubeScreen({
  embed,
  title,
  playLabel = title,
  poster,
  playing,
  onPlay,
  className,
  ...props
}) {
  return (
    <div
      className={cn("bg-ink relative aspect-video overflow-hidden", className)}
      {...props}
    >
      {playing ? (
        <iframe
          key={embed}
          src={`https://www.youtube-nocookie.com/embed${embed}`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="absolute inset-0 size-full"
        />
      ) : (
        <>
          <Photo
            key={poster}
            frame={false}
            src={poster}
            sizes="(min-width: 64rem) 60vw, 100vw"
            className="absolute inset-0"
          />
          <div className="bg-ink/30 absolute inset-0 flex items-end justify-center p-4">
            <WinButton
              onClick={onPlay}
              className="pixel flex max-w-full items-center px-[1.2ch] py-[0.2em] normal-case"
            >
              <span className="flex min-w-0 items-center gap-x-[0.8ch]">
                <PixelIcon name="play" />
                <span className="truncate">Play {playLabel}</span>
              </span>
            </WinButton>
          </div>
        </>
      )}
    </div>
  );
}
