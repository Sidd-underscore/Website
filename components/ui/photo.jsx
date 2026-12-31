import Image from "next/image";
import { cn } from "@/lib/utils";

export function Photo({
  src,
  alt = "",
  ratio = "16 / 9",
  fit = "cover",
  position,
  sizes = "100vw",
  eager = false,
  frame = true,
  light = false,
  className,
}) {
  const url = typeof src === "string" ? src : src?.src;
  return (
    <div
      className={cn(
        "relative overflow-hidden bg-size-[16px_16px]",
        light ? "bg-paper checker-win-light" : "bg-ink checker-shade",
        frame && "border-paper border-2",
        className,
      )}
      style={{ aspectRatio: ratio }}
    >
      {url ? (
        <Image
          src={url}
          alt={alt}
          fill
          sizes={sizes}
          loading={eager ? "eager" : undefined}
          fetchPriority={eager ? "high" : undefined}
          className={fit === "contain" ? "object-contain" : "object-cover"}
          style={position ? { objectPosition: position } : undefined}
        />
      ) : null}
    </div>
  );
}
