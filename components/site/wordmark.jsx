import Image from "next/image";
import { cn } from "@/lib/utils";

/*
  The sidd wordmark: the sticker's letters on a pixel grid, 97 by 25 cells.
  An iris plate (green top right, yellow, pink bottom left), a hard one-cell
  ink shadow and paper letters, every edge on a whole cell. Drawn once in
  Figma ("Wordmark/Pixel") and served as /images/sidd-wordmark.svg, so every
  place it appears shows the same mark. It scales to its container's width;
  cells stay crisp at any size. Pass `eager` where it's above the fold.
*/

export function Wordmark({ alt = "", eager = false, className }) {
  return (
    <Image
      src="/images/sidd-wordmark.svg"
      width={776}
      height={200}
      alt={alt}
      aria-hidden={alt ? undefined : true}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      unoptimized
      draggable={false}
      className={cn("block h-auto w-full select-none", className)}
    />
  );
}
