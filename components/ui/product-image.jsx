import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * A screenshot in a project write-up, shown as itself rather than in mosaic:
 * it's the evidence. The frame is a link to the full-size file.
 */
export function ProductImage({
  src,
  staticImage = false,
  alt = "",
  className,
  size,
  ...props
}) {
  const href = typeof src === "string" ? src : src.src;
  const height = size === "large" ? "h-[min(40rem,70vh)]" : "h-[min(24rem,60vh)]";

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group block w-fit cursor-zoom-in"
    >
      <Image
        height={1080}
        width={1024}
        alt={alt}
        quality={100}
        placeholder={staticImage ? "empty" : "blur"}
        className={cn(
          "block w-auto max-w-none border-2 border-paper group-hover:border-yellow",
          height,
          className,
        )}
        src={src}
        {...props}
      />
      <span className="sr-only">
        {alt ? alt + ": " : ""}open the full-size image in a new tab
      </span>
    </a>
  );
}
