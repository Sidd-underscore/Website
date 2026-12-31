import { useId } from "react";
import {
  destinationLabel,
  FolderIcon,
} from "@/components/about/explorer-files";
import { Menu, MenuChoice, MenuChoices, MenuGroup } from "@/components/ui/menu";

export function folderPath(folder) {
  return `C:\\Sidd\\${folder.name}`;
}

export function AddressMenu({ folders, folder, file, onOpen }) {
  const labelId = useId();
  const pathId = useId();

  function openAddress(address) {
    const [folderId, fileKey] = address.split("/");
    onOpen(folderId, fileKey);
  }

  return (
    <div className="flex min-w-64 flex-1 flex-col gap-y-0.5 sm:flex-row sm:items-center sm:gap-x-2 sm:pl-1">
      <span id={labelId}>Address</span>

      <Menu
        className="min-w-[max(14rem,var(--radix-dropdown-menu-trigger-width))]"
        trigger={
          <button
            type="button"
            aria-labelledby={`${labelId} ${pathId}`}
            className="bg-paper text-ink shadow-windows-sunken flex min-w-0 flex-1 cursor-pointer items-stretch p-0.5 text-left"
          >
            <span id={pathId} className="min-w-0 flex-1 truncate px-1.5">
              {folderPath(folder)}\{file.title}
            </span>
            <span
              aria-hidden="true"
              className="bg-windows text-ink shadow-windows-raised flex w-5 shrink-0 items-center justify-center text-sm leading-none"
            >
              ▼
            </span>
          </button>
        }
      >
        <MenuChoices value={`${folder.id}/${file.key}`} onChange={openAddress}>
          {folders.map((entry) => (
            <MenuGroup
              key={entry.id}
              label={`${folderPath(entry)}\\`}
              icon={<FolderIcon color={entry.color} />}
            >
              {entry.files.map((choice) => (
                <MenuChoice
                  key={choice.key}
                  value={`${entry.id}/${choice.key}`}
                  detail={choice.href ? destinationLabel(choice) : null}
                >
                  {choice.title}
                </MenuChoice>
              ))}
            </MenuGroup>
          ))}
        </MenuChoices>
      </Menu>
    </div>
  );
}
