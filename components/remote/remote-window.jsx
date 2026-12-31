import { Dialog } from "radix-ui";
import { NUMBER_LENGTH } from "@/components/remote/page-numbers";
import { CheckMark } from "@/components/ui/check-mark";
import { PixelIcon } from "@/components/ui/pixel-icon";
import { WindowsButton } from "@/components/ui/windows-button";
import {
  TitleBar,
  TitleBox,
  TitleButton,
  WINDOWS_PANEL,
  WindowsWell,
} from "@/components/ui/windows-frame";
import { WindowsListRow } from "@/components/ui/windows-list-row";
import { FIXED_PAGES } from "@/data/pages";
import { cn } from "@/lib/utils";

const DIGITS_IN_ORDER = [..."123456789"];

function RemoteTitleBar() {
  return (
    <TitleBar
      icon={<PixelIcon name="keypad" />}
      className="py-1 pr-1"
      boxes={
        <>
          <Dialog.Close asChild>
            <TitleButton>
              <span className="sr-only">Put the remote down</span>
              <span aria-hidden="true">_</span>
            </TitleButton>
          </Dialog.Close>
          <TitleBox className="text-windows-shade">□</TitleBox>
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
  );
}

function Directory({ currentNumber, onVisit }) {
  return (
    <WindowsWell as="ul" className="bg-paper pixel mx-1 mt-1 p-1">
      {FIXED_PAGES.map(({ number, path, title }) => {
        const isCurrent = number === currentNumber;
        return (
          <li key={number}>
            <WindowsListRow
              href={path}
              number={number}
              title={title}
              truncate
              active={isCurrent}
              aria-current={isCurrent ? "page" : undefined}
              onClick={onVisit}
            />
          </li>
        );
      })}
    </WindowsWell>
  );
}

function Keypad({ onDigit, onClear }) {
  return (
    <div className="pixel mx-1 mt-1 grid grid-cols-3 gap-1">
      {DIGITS_IN_ORDER.map((digit) => (
        <WindowsButton key={digit} onClick={() => onDigit(digit)}>
          {digit}
        </WindowsButton>
      ))}
      <WindowsButton onClick={onClear} className="col-span-2">
        Clear
      </WindowsButton>
      <WindowsButton onClick={() => onDigit("0")}>0</WindowsButton>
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
  const blanks = NUMBER_LENGTH - entry.length;
  return (
    <WindowsWell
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
    </WindowsWell>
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
        WINDOWS_PANEL,
        "motion-safe:animate-wipe-down pointer-events-auto absolute overflow-y-auto p-0.5",
        className,
      )}
    >
      <RemoteTitleBar />
      <p className="pixel text-ink mx-1 mt-1">Directory:</p>
      <Directory currentNumber={currentNumber} onVisit={onVisit} />
      {showKeypad ? <Keypad onDigit={onDigit} onClear={onClear} /> : null}
      <KeyboardSetting enabled={keyboardEnabled} onToggle={onKeyboardToggle} />

      <div className="pixel mt-1 flex gap-1">
        <TypedNumber entry={entry} />
        <WindowsWell as="span" className="px-2">
          {searching === null ? `P${currentNumber}` : "TUNING"}
        </WindowsWell>
      </div>
    </div>
  );
}
