"use client";

import { DropdownMenu } from "radix-ui";
import { useId, useRef, useState } from "react";
import { PixelIcon } from "@/components/ui/pixel-icon";
import { WindowsScrollbar } from "@/components/ui/windows-scrollbar";
import { cn } from "@/lib/utils";

const ITEM =
  "group pixel data-highlighted:bg-indigo-9 data-highlighted:text-paper focus-dotted-paper focus-inset-2 grid cursor-pointer grid-cols-[1.4rem_minmax(0,1fr)_auto] items-center gap-x-2 px-1.5 py-px uppercase select-none";

export function Menu({ trigger, className, children }) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef(null);
  const listRef = useRef(null);

  function keepOpenForTrigger(event) {
    if (triggerRef.current.contains(event.target)) event.preventDefault();
  }

  return (
    <DropdownMenu.Root open={open} onOpenChange={setOpen} modal={false}>
      <DropdownMenu.Trigger
        ref={triggerRef}
        asChild
        onPointerDown={(event) => event.preventDefault()}
        onClick={() => setOpen(!open)}
      >
        {trigger}
      </DropdownMenu.Trigger>
      <DropdownMenu.Content
        align="start"
        sideOffset={4}
        collisionPadding={8}
        loop
        onInteractOutside={keepOpenForTrigger}
        className={cn(
          "bg-windows text-ink shadow-windows-raised z-40 max-w-[calc(100vw-1rem)] min-w-56 outline-none",
          className,
        )}
      >
        <div
          ref={listRef}
          className="max-h-[min(24rem,var(--radix-dropdown-menu-content-available-height,24rem))] overflow-y-auto p-1"
        >
          {children}
        </div>
        <WindowsScrollbar target={listRef} />
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}

function ItemContent({ detail, children }) {
  return (
    <>
      <span className="col-start-2">{children}</span>
      <span className="text-windows-muted group-data-highlighted:text-paper">
        {detail}
      </span>
    </>
  );
}

function CheckIndicator() {
  return (
    <DropdownMenu.ItemIndicator className="col-start-1 row-start-1">
      <PixelIcon name="check" />
    </DropdownMenu.ItemIndicator>
  );
}

export function MenuItem({ onSelect, children }) {
  return (
    <DropdownMenu.Item onSelect={onSelect} className={ITEM}>
      <ItemContent>{children}</ItemContent>
    </DropdownMenu.Item>
  );
}

export function MenuCheckbox({ checked, detail, onChange, children }) {
  return (
    <DropdownMenu.CheckboxItem
      checked={checked}
      onCheckedChange={onChange}
      onSelect={(event) => event.preventDefault()}
      className={ITEM}
    >
      <CheckIndicator />
      <ItemContent detail={detail}>{children}</ItemContent>
    </DropdownMenu.CheckboxItem>
  );
}

export function MenuChoices({ value, onChange, children }) {
  return (
    <DropdownMenu.RadioGroup value={value} onValueChange={onChange}>
      {children}
    </DropdownMenu.RadioGroup>
  );
}

export function MenuChoice({ value, detail, children }) {
  return (
    <DropdownMenu.RadioItem value={value} className={ITEM}>
      <CheckIndicator />
      <ItemContent detail={detail}>{children}</ItemContent>
    </DropdownMenu.RadioItem>
  );
}

export function MenuGroup({ label, icon, children }) {
  const id = useId();
  return (
    <DropdownMenu.Group aria-labelledby={id}>
      <DropdownMenu.Label
        id={id}
        className="pixel text-windows-muted flex items-center gap-x-1.5 px-1.5 pt-1 uppercase select-none"
      >
        {icon}
        {label}
      </DropdownMenu.Label>
      {children}
    </DropdownMenu.Group>
  );
}

export function MenuSeparator() {
  return (
    <DropdownMenu.Separator className="border-windows-shade border-b-paper my-1 border-t border-b" />
  );
}
