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
          loading={eager ? "eager" : undefined}
          fetchPriority={eager ? "high" : undefined}
          className={fit === "contain" ? "object-contain" : "object-cover"}
          style={position ? { objectPosition: position } : undefined}
        />
      ) : null}
      {children}
    </div>
  );
}
