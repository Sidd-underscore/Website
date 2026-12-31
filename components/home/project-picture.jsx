import { Photo } from "@/components/ui/photo";
import { WinFrame } from "@/components/ui/win-frame";

function fileName(url) {
  const parts = url.split("?")[0].split("/").pop().split(".");
  return `${parts[0]}.${parts.at(-1)}`.toLowerCase();
}

export function ProjectPicture({
  image,
  imageName,
  imageAlt,
  screen,
  sizes,
  eager,
  status,
}) {
  return (
    <WinFrame title={imageName ?? fileName(image)} status={status}>
      <Photo
        src={image}
        alt={imageAlt}
        ratio="4 / 3"
        position={screen ? "50% 0%" : undefined}
        sizes={sizes}
        eager={eager}
        frame={false}
        light
      />
    </WinFrame>
  );
}
