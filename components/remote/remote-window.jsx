import NextLink from "next/link";
import { Dialog } from "radix-ui";
import { cn } from "@/lib/utils";
import { CheckMark } from "@/components/ui/check-mark";
import { PixelIcon } from "@/components/ui/pixel-icon";
import { WinButton } from "@/components/ui/win-button";
import {
  TitleBar,
  TitleBox,
  TitleButton,
  WIN_PANEL,
  WinWell,
} from "@/components/ui/win-frame";
import { FIXED_PAGES } from "@/data/pages";

const KEYPAD = [..."123456789", "Clear", "0"];

function Directory({ currentNumber, onVisit }) {
  return (
    <WinWell as="ul" className="bg-paper pixel mx-1 mt-1 p-1">
      {FIXED_PAGES.map((page) => {
        const here = page.number === currentNumber;
        return (
          <li key={page.number}>
            <NextLink
              href={page.path}
              aria-current={here ? "page" : undefined}
              onClick={onVisit}
              className={cn(
                "group focus-dotted-paper focus-inset-2 flex gap-x-2 px-1",
                here
                  ? "bg-indigo-9 text-paper"
                  : "text-ink hover:bg-indigo-9 hover:text-paper focus-visible:bg-indigo-9 focus-visible:text-paper",
              )}
            >
              <span
                className={
                  here
                    ? undefined
                    : "text-indigo-9 group-hover:text-paper group-focus-visible:text-paper"
                }
              >
                {page.number}
              </span>
              <span className="min-w-0 truncate">{page.title}</span>
            </NextLink>
          </li>
        );
      })}
    </WinWell>
  );
}

function Keypad({ onDigit, onClear }) {
  return (
    <div className="pixel mx-1 mt-1 grid grid-cols-3 gap-1">
      {KEYPAD.map((key) => (
        <WinButton
          key={key}
          onClick={() => (key === "Clear" ? onClear() : onDigit(key))}
          className={key === "Clear" ? "col-span-2" : undefined}
        >
          {key}
        </WinButton>
      ))}
    </div>
  );
}

function KeyboardSetting({ enabled, onToggle }) {
  return (
    <label className="pixel mx-1 mt-1 flex cursor-pointer items-center gap-x-2 pointer-coarse:hidden">
      <input
        type="checkbox"
        checked={enabled}
        onChange={onToggle}
        className="peer sr-only"
      />
      <CheckMark
        checked={enabled}
        className="outline-ink outline-offset-2 peer-focus-visible:outline-1 peer-focus-visible:outline-dotted"
      />
      Use keyboard to type
    </label>
  );
}

function TypedNumber({ entry }) {
  const blanks = 3 - entry.length;
  return (
    <WinWell
      as="output"
      aria-label="Number keyed in"
      className="min-w-0 flex-1 px-2"
    >
      P{entry}
      {blanks > 0 ? (
        <>
          <span className="motion-safe:animate-blink">_</span>
          {"_".repeat(blanks - 1)}
        </>
      ) : null}
    </WinWell>
  );
}

export function RemoteWindow({
  entry,
  searching,
  currentNumber,
  keyboardEnabled,
  showKeypad,
  className,
  onVisit,
  onDigit,
  onClear,
  onKeyboardToggle,
}) {
  return (
    <div
      className={cn(
        WIN_PANEL,
        "motion-safe:animate-wipe-down pointer-events-auto absolute overflow-y-auto p-0.5",
        className,
      )}
    >
      <TitleBar
        icon="keypad"
        className="py-1 pr-1"
        boxes={
          <>
            <Dialog.Close asChild>
              <TitleButton>
                <span className="sr-only">Put the remote down</span>
                <span aria-hidden="true">_</span>
              </TitleButton>
            </Dialog.Close>
            <TitleBox className="text-win-shade">□</TitleBox>
            <Dialog.Close asChild>
              <TitleButton>
                <PixelIcon
                  name="close"
                  label="Close, put the remote down"
                  className="text-base"
                />
              </TitleButton>
            </Dialog.Close>
          </>
        }
      >
        <Dialog.Title className="min-w-0 flex-1 truncate uppercase">
          Remote
        </Dialog.Title>
      </TitleBar>

      <p className="pixel text-ink mx-1 mt-1">Directory:</p>
      <Directory currentNumber={currentNumber} onVisit={onVisit} />
      {showKeypad ? <Keypad onDigit={onDigit} onClear={onClear} /> : null}
      <KeyboardSetting enabled={keyboardEnabled} onToggle={onKeyboardToggle} />

      <div className="pixel mt-1 flex gap-1">
        <TypedNumber entry={entry} />
        <WinWell as="span" className="px-2">
          {searching === null ? `P${currentNumber}` : "TUNING"}
        </WinWell>
      </div>
    </div>
  );
}
