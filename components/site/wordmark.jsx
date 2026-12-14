import Image from "next/image";
import { cn } from "@/lib/utils";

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
