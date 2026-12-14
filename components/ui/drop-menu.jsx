"use client";

import { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { PixelIcon } from "@/components/ui/pixel-icon";
import { ScrollBar } from "@/components/ui/win-scrollbar";

/*
  The site's drop-down: a button that drops a Windows 98 menu. The button is
  whatever its caller draws (a filter key, an address box); the menu is
  always the same silver panel of rows. Opened, focus goes to the row that's
  on, or else the first; arrows, Home and End move; Escape closes and
  returns to the button, and Tab or a click elsewhere closes it.

  `children` is the menu's rows, or a function given `close(refocus)` that
  returns them, for rows that should shut the menu when picked.
*/

const ROW_SELECTOR = "[role^=menuitem]";

export function DropMenu({
  label,
  trigger,
  className,
  buttonClassName,
  buttonProps,
  menuClassName,
  children,
}) {
  const [open, setOpen] = useState(false);
  const [alignRight, setAlignRight] = useState(false);
  const id = useId();
  const wrapRef = useRef(null);
  const buttonRef = useRef(null);
  const menuRef = useRef(null);

  function rows() {
    return [...(menuRef.current?.querySelectorAll(ROW_SELECTOR) ?? [])];
  }

  function show() {
    const rect = buttonRef.current.getBoundingClientRect();
    // A menu that would run off the right of a phone opens leftwards.
    setAlignRight(rect.left + Math.max(256, rect.width) > window.innerWidth - 8);
    setOpen(true);
  }

  function close(refocus) {
    setOpen(false);
    if (refocus) buttonRef.current?.focus();
  }

  // Opened, the menu takes focus on the row that's on, as Windows menus do.
  useEffect(() => {
    if (!open) return;
    const list = rows();
    const on = list.find((row) => row.getAttribute("aria-checked") === "true");
    (on ?? list[0])?.focus();
    on?.scrollIntoView({ block: "nearest" });
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onPointer = (event) => {
      if (!wrapRef.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    return () => document.removeEventListener("pointerdown", onPointer);
  }, [open]);

  function onMenuKeyDown(event) {
    const list = rows();
    const at = list.indexOf(document.activeElement);
    const moves = {
      ArrowDown: at + 1,
      ArrowUp: at - 1,
      Home: 0,
      End: list.length - 1,
    };
    if (event.key in moves) {
      event.preventDefault();
      list[(moves[event.key] + list.length) % list.length]?.focus();
    } else if (event.key === "Escape") {
      event.preventDefault();
      close(true);
    } else if (event.key === "Tab") {
      setOpen(false);
    }
  }

  return (
    <div ref={wrapRef} className={cn("relative", className)}>
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        onClick={() => (open ? close(false) : show())}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" && !open) {
            event.preventDefault();
            show();
          }
        }}
        className={
          typeof buttonClassName === "function"
            ? buttonClassName(open)
            : buttonClassName
        }
        {...buttonProps}
      >
        {typeof trigger === "function" ? trigger(open) : trigger}
      </button>
      {open ? (
        <>
          <div
            ref={menuRef}
            id={id}
            role="menu"
            aria-label={label}
            onKeyDown={onMenuKeyDown}
            className={cn(
              "win-raised absolute top-full z-40 mt-1 max-h-[min(24rem,60vh)] w-max max-w-[calc(100vw-2rem)] min-w-[14rem] overflow-y-auto p-[3px]",
              alignRight ? "right-0" : "left-0",
              menuClassName,
            )}
          >
            {typeof children === "function" ? children({ close }) : children}
          </div>
          <ScrollBar target={menuRef} className="z-40" />
        </>
      ) : null}
    </div>
  );
}

/**
 * One row of a menu: a tick when it's on, its words, and something small at
 * the end in grey (a count, a page number). `role` is "menuitemcheckbox"
 * for rows that toggle, "menuitemradio" for one-of-many, "menuitem" for
 * plain actions.
 */
export function MenuItem({
  role = "menuitem",
  checked = false,
  detail,
  onSelect,
  children,
}) {
  return (
    <button
      type="button"
      role={role}
      aria-checked={role === "menuitem" ? undefined : checked}
      onClick={onSelect}
      className="group font-pixel text-body-lg hover:bg-blue hover:text-paper focus-visible:bg-blue focus-visible:text-paper grid w-full cursor-pointer grid-cols-[1.4rem_minmax(0,1fr)_auto] items-center gap-x-[1ch] px-[0.6ch] py-[1px] text-left uppercase outline-none"
    >
      <span aria-hidden="true">
        {checked ? <PixelIcon name="check" /> : null}
      </span>
      <span className="truncate">{children}</span>
      <span className="text-win-shade group-hover:text-paper group-focus-visible:text-paper">
        {detail ?? ""}
      </span>
    </button>
  );
}

/** A group of rows under a grey heading that can't be picked. */
export function MenuGroup({ label, icon, children }) {
  const id = useId();
  return (
    <div role="group" aria-labelledby={id}>
      <div
        id={id}
        className="font-pixel text-body-lg text-win-shade flex items-center gap-x-[0.6ch] px-[0.6ch] pt-[3px] uppercase select-none"
      >
        {icon}
        {label}
      </div>
      {children}
    </div>
  );
}

/** The etched line Windows draws between parts of a menu. */
export function MenuSeparator() {
  return (
    <div
      role="separator"
      className="border-win-shade border-b-paper my-[3px] border-t border-b"
    />
  );
}
