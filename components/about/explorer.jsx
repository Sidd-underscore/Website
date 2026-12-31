"use client";

import { useRouter } from "next/navigation";
import { RadioGroup, Tabs } from "radix-ui";
import { useRef, useState } from "react";
import { DesktopHelper } from "@/components/about/desktop-helper";
import { AddressMenu, folderPath } from "@/components/about/explorer-address";
import {
  destinationLabel,
  FileDetails,
  FileTile,
  FolderIcon,
} from "@/components/about/explorer-files";
import { FolderTabs } from "@/components/about/explorer-tabs";
import { WindowsFrame } from "@/components/ui/windows-frame";

const ROWS_MOVED_BY_KEY = { ArrowUp: -1, ArrowDown: 1 };

function countColumns(grid) {
  return getComputedStyle(grid).gridTemplateColumns.split(" ").length;
}

export function Explorer({ folders }) {
  const router = useRouter();
  const tilesRef = useRef(null);
  const detailsRef = useRef(null);
  const [folderId, setFolderId] = useState(folders[0].id);
  const [selectedKey, setSelectedKey] = useState(null);

  const folder = folders.find((entry) => entry.id === folderId);
  const { files } = folder;
  const selected = files.find(({ key }) => key === selectedKey) ?? files[0];

  function openFolder(nextFolderId, fileKey = null) {
    setFolderId(nextFolderId);
    setSelectedKey(fileKey);
  }

  function selectFile(key) {
    setSelectedKey(key);
    const details = detailsRef.current;
    const isAboveScreen = details.getBoundingClientRect().top < 0;
    if (isAboveScreen) details.scrollIntoView({ block: "start" });
  }

  function openFile({ href, external }) {
    if (!href) return;
    if (external) window.open(href, "_blank", "noreferrer");
    else router.push(href);
  }

  function onTileKeyDown(event) {
    if (event.key === "Enter") openFile(selected);

    const rows = ROWS_MOVED_BY_KEY[event.key];
    if (!rows) return;
    event.preventDefault();

    const grid = tilesRef.current;
    const target = files.indexOf(selected) + rows * countColumns(grid);
    const nextIndex = Math.max(0, Math.min(files.length - 1, target));
    selectFile(files[nextIndex].key);
    grid.children[nextIndex].focus();
  }

  return (
    <Tabs.Root value={folder.id} onValueChange={openFolder}>
      <WindowsFrame
        title={folderPath(folder)}
        icon={<FolderIcon color={folder.color} />}
        toolbar={
          <div className="pixel text-ink mt-0.75 flex flex-wrap items-center gap-0.75">
            <FolderTabs folders={folders} openFolderId={folder.id} />
            <AddressMenu
              folders={folders}
              folder={folder}
              file={selected}
              onOpen={openFolder}
            />
          </div>
        }
        status={[
          `${files.length} object(s), 1 selected`,
          selected.href ? destinationLabel(selected) : `P${folder.number}`,
        ]}
      >
        <Tabs.Content
          value={folder.id}
          tabIndex={-1}
          className="grid grid-cols-[minmax(0,1fr)] gap-x-8 gap-y-8 p-4 sm:p-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
        >
          <div
            ref={detailsRef}
            className="lg:border-windows-shade scroll-mt-4 lg:border-r lg:pr-8"
          >
            <FileDetails key={selected.key} folder={folder} file={selected} />
          </div>
          <div className="flex min-w-0 flex-col gap-y-8">
            <RadioGroup.Root
              ref={tilesRef}
              aria-label={`${folder.name}: projects, roles and awards`}
              value={selected.key}
              onValueChange={selectFile}
              className="grid grid-cols-[repeat(auto-fill,minmax(8rem,1fr))] content-start gap-x-4 gap-y-6"
            >
              {files.map((file) => (
                <FileTile
                  key={file.key}
                  file={file}
                  onDoubleClick={() => openFile(file)}
                  onKeyDown={onTileKeyDown}
                />
              ))}
            </RadioGroup.Root>
            <DesktopHelper className="mt-auto justify-end" />
          </div>
        </Tabs.Content>
      </WindowsFrame>
    </Tabs.Root>
  );
}
