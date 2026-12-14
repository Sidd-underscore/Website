import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * A photograph or screenshot, shown as itself in a box of a fixed shape, so
 * swapping one for another never moves the page. A dark checker shows while
 * it loads and through any transparent edges. A paper frame lifts it off the
 * black page; inside a link or button the frame lights yellow on hover.
 */
export function Photo({
  src,
  alt = "",
  ratio = "16 / 9",
  fit = "cover",
  position,
  sizes = "100vw",
  priority = false,
  frame = true,
  className,
  children,
}) {
  const url = typeof src === "string" ? src : src?.src;
  return (
    <div
      className={cn("photo-ground relative overflow-hidden", frame && "photo-frame", className)}
      style={{ aspectRatio: ratio }}
    >
      {url ? (
        <Image
          src={url}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={fit === "contain" ? "object-contain" : "object-cover"}
          style={position ? { objectPosition: position } : undefined}
        />
      ) : null}
      {children}
    </div>
  );
}
