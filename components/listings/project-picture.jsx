import { AltTextCaption } from "@/components/ui/caption";
import { Photo } from "@/components/ui/photo";
import { WindowsFrame } from "@/components/ui/windows-frame";

const PHOTO_TYPES = ["technical theatre", "video", "lighting"];

function originalFileName(url) {
  const [path] = url.split("?");
  const parts = path.split("/").at(-1).split(".");
  return `${parts[0]}.${parts.at(-1)}`.toLowerCase();
}

export function describePicture(project) {
  const { types, featuredImage, featuredImageName, featuredImageAlt } = project;
  if (!featuredImage) return null;

  return {
    src: featuredImage.src,
    alt: featuredImageAlt,
    fileName: featuredImageName ?? originalFileName(featuredImage.src),
    isScreenshot: !types.some((type) => PHOTO_TYPES.includes(type)),
  };
}

export function ProjectPicture({ picture, sizes, eager, status }) {
  return (
    <div className="min-w-0">
      <WindowsFrame title={picture.fileName} status={status}>
        <Photo
          src={picture.src}
          alt={picture.alt}
          ratio="4 / 3"
          position={picture.isScreenshot ? "50% 0%" : undefined}
          sizes={sizes}
          eager={eager}
          frame={false}
          light
        />
      </WindowsFrame>
      {status ? null : <AltTextCaption>{picture.alt}</AltTextCaption>}
    </div>
  );
}
