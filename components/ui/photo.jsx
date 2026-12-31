import Image from "next/image";
import { cn } from "@/lib/utils";

export function Photo({
  src,
  alt = "",
  ratio = "16 / 9",
  fit = "cover",
  position,
  sizes,
  eager = false,
  frame = true,
  light = false,
  className,
}) {
  return (
    <span
      className={cn(
        "relative block overflow-hidden bg-size-[16px_16px]",
        light ? "bg-paper checker-windows-light" : "bg-ink checker-shade",
        frame && "border-paper border-2",
        className,
      )}
      style={{ aspectRatio: ratio }}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          loading={eager ? "eager" : undefined}
          fetchPriority={eager ? "high" : undefined}
          className={fit === "contain" ? "object-contain" : "object-cover"}
          style={position ? { objectPosition: position } : undefined}
        />
      ) : null}
    </span>
  );
}
