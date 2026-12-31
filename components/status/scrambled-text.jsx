import { cn } from "@/lib/utils";

const SHADE_BLOCKS = [..."░▒▓█▚▞"];
const TELETEXT_BLOCKS = Array.from({ length: 30 }, (_, index) =>
  String.fromCodePoint(0x1fb00 + index * 2),
);
const TECHNICAL_SYMBOLS = [..."⟁⌁⌬⍟⎔⏣⧖⧗⧫◈◇◆"];
const SYMBOLS = [...SHADE_BLOCKS, ...TELETEXT_BLOCKS, ...TECHNICAL_SYMBOLS];

const COLUMNS = 48;

const ROW_STYLES = [
  { blur: "blur-[0.3px]", durations: "4s, 1.8s" },
  { blur: "blur-[0.7px]", durations: "4.4s, 2.1s" },
  { blur: "", durations: "3.6s, 1.5s" },
  { blur: "blur-[1px]", durations: "4.6s, 2.2s" },
];

function scrambledSymbol(row, column) {
  const noise = Math.sin((row + 1) * 91.7 + column * 13.3) * 10000;
  return SYMBOLS[Math.floor(Math.abs(noise)) % SYMBOLS.length];
}

function ScrambledRow({ row }) {
  const symbols = Array.from({ length: COLUMNS }, (_, column) =>
    scrambledSymbol(row, column),
  );
  const line = symbols.join("");
  const { blur, durations } = ROW_STYLES[row % ROW_STYLES.length];
  return (
    <p
      className={cn(
        "motion-safe:animate-scramble w-max tracking-[0.08em] will-change-[transform,opacity]",
        blur,
      )}
      style={{
        animationDuration: durations,
        animationDirection: row % 2 === 0 ? "normal" : "reverse",
        opacity: 0.2 + ((row * 7) % 5) * 0.12,
      }}
    >
      {line}
      {line}
    </p>
  );
}

export function ScrambledText({ rows = 8 }) {
  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden mask-t-from-88% mask-b-from-85% leading-[1.15] whitespace-pre"
    >
      {Array.from({ length: rows }, (_, row) => (
        <ScrambledRow key={row} row={row} />
      ))}
      <div className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(to_bottom,transparent_0_3px,currentColor_4px)] opacity-[0.035]" />
      <div className="pointer-events-none absolute inset-0 bg-radial/srgb from-transparent from-15% to-current to-150% opacity-[0.08]" />
    </div>
  );
}
