import { RadioGroup } from "radix-ui";
import { Button } from "@/components/ui/button";
import { Photo } from "@/components/ui/photo";
import { Sprite } from "@/components/ui/sprite";
import { WindowsWell } from "@/components/ui/windows-frame";
import { FILL_COLOR } from "@/lib/colors";
import { cn } from "@/lib/utils";

const HOVER_ON_PAPER = "hover:border-ink hover:bg-ink hover:text-paper";

export function destinationLabel(file) {
  return file.external ? file.number : `P${file.number}`;
}

export function FolderIcon({ color }) {
  return <Sprite name={`folder-${color}`} width="16px" height="16px" />;
}

export function FileDetails({ folder, file }) {
  return (
    <div className="flex flex-col gap-y-4">
      <h3 className="text-entry-title leading-tight font-bold">{file.title}</h3>

      {file.image ? (
        <WindowsWell className="p-0.5">
          <Photo
            src={file.image}
            frame={false}
            light
            sizes="(min-width: 64rem) 36vw, 100vw"
            eager
          />
        </WindowsWell>
      ) : null}
      <p className={cn("pixel w-fit px-1 uppercase", FILL_COLOR[folder.color])}>
        {file.meta}
      </p>
      <p>{file.text}</p>
      <div className="flex flex-wrap gap-3">
        {file.href ? (
          <Button
            href={file.href}
            newTab={file.external}
            color={folder.color}
            className={HOVER_ON_PAPER}
          >
            Open {destinationLabel(file)}
          </Button>
        ) : null}
        <Button
          variant="outline"
          href={folder.href}
          className={cn("border-ink text-ink", HOVER_ON_PAPER)}
        >
          Go to {folder.name} page
          <span>P{folder.number}</span>
        </Button>
      </div>
    </div>
  );
}

export function FileTile({ file, ...props }) {
  return (
    <RadioGroup.Item
      value={file.key}
      className="group flex cursor-default flex-col items-center gap-y-2 select-none focus-visible:outline-none"
      {...props}
    >
      <span className="bg-windows-light shadow-windows-sunken group-hover:outline-ink group-data-[state=checked]:outline-indigo-9 block w-full p-0.5 outline-offset-2 group-hover:outline-1 group-data-[state=checked]:outline-2 group-data-[state=checked]:group-focus-visible:outline-4">
        {file.image ? (
          <Photo
            src={file.image}
            ratio="4 / 3"
            frame={false}
            light
            sizes="12rem"
          />
        ) : (
          <span className="flex aspect-4/3 items-center justify-center">
            <Sprite name={`file-${file.icon}`} width="48px" height="48px" />
          </span>
        )}
      </span>
      <span className="group-data-[state=checked]:bg-indigo-9 group-data-[state=checked]:text-paper line-clamp-2 px-1 text-center text-sm leading-snug">
        {file.title}
      </span>
    </RadioGroup.Item>
  );
}
