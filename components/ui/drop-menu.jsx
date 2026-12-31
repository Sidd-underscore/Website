"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { PixelIcon } from "@/components/ui/pixel-icon";
import { ScrollBar } from "@/components/ui/win-scrollbar";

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
  const id = useId();
  const wrapRef = useRef(null);
  const buttonRef = useRef(null);
  const menuRef = useRef(null);

  function rows() {
    return [...(menuRef.current?.querySelectorAll(ROW_SELECTOR) ?? [])];
  }

  function show() {
    setOpen(true);
  }

  function close(refocus) {
    setOpen(false);
    if (refocus) buttonRef.current?.focus();
  }

  useLayoutEffect(() => {
    const menu = menuRef.current;
    const wrap = wrapRef.current;
    if (!open || !menu || !wrap) return;
    const margin = 8;
    const viewport = document.documentElement.clientWidth;
    const box = wrap.getBoundingClientRect();
    const width = menu.offsetWidth;
    let left = box.left + width > viewport - margin ? box.width - width : 0;
    left = Math.min(left, viewport - margin - box.left - width);
    left = Math.max(left, margin - box.left);
    menu.style.left = `${left}px`;
  }, [open]);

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
            onClick={(event) => {
              if (event.target.closest("[data-closes]")) close(true);
            }}
            className={cn(
              "bg-win text-ink shadow-win-raised absolute top-full left-0 z-40 mt-1 max-h-[min(24rem,60vh)] w-max max-w-[calc(100vw-2rem)] min-w-56 overflow-y-auto p-1",
              menuClassName,
            )}
          >
            {children}
          </div>
          <ScrollBar target={menuRef} className="z-40" />
        </>
      ) : null}
    </div>
  );
}

export function MenuItem({
  role = "menuitem",
  checked = false,
  closes = false,
  detail,
  onSelect,
  children,
}) {
  return (
    <button
      type="button"
      role={role}
      aria-checked={role === "menuitem" ? undefined : checked}
      data-closes={closes || undefined}
      onClick={onSelect}
      className="group font-pixel text-body-lg hover:bg-blue hover:text-paper focus-visible:bg-blue focus-visible:text-paper grid w-full cursor-pointer grid-cols-[1.4rem_minmax(0,1fr)_auto] items-center gap-x-[1ch] px-[0.6ch] py-px text-left uppercase outline-none"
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

export function MenuGroup({ label, icon, children }) {
  const id = useId();
  return (
    <div role="group" aria-labelledby={id}>
      <div
        id={id}
        className="font-pixel text-body-lg text-win-shade flex items-center gap-x-[0.6ch] px-[0.6ch] pt-1 uppercase select-none"
      >
        {icon}
        {label}
      </div>
      {children}
    </div>
  );
}

export function MenuSeparator() {
  return (
    <div
      role="separator"
      className="border-win-shade border-b-paper my-1 border-t border-b"
    />
  );
}
