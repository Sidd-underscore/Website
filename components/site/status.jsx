import { FIXED_PAGES } from "@/data/pages";
import { MosaicText } from "@/components/site/mosaic";
import { Searching } from "@/components/site/searching";
import { TEXT } from "@/lib/colors";
import { cn } from "@/lib/utils";
import { Frame, PageRows, PageTitle, pageRow } from "@/components/site/text";
import { Button } from "@/components/ui/button";

export function StatusScreen({
  number,
  color,
  title,
  numeral,
  directoryTitle = "Directory",
  directoryPages = FIXED_PAGES,
  children,
}) {
  return (
    <Frame className="flex flex-col gap-y-10 pt-8">
      <PageTitle number={number} title={title} color={color} />
      <div className="grid gap-x-12 gap-y-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <div className="flex min-w-0 flex-col gap-y-6">
          <div className="w-full max-w-160">
            {numeral ?? (
              <MosaicText text={String(number)} className={TEXT[color]} />
            )}
          </div>
          {children}
        </div>
        <nav aria-label={directoryTitle} className="min-w-0">
          <h2 className="pixel border-line text-mute border-b pb-1">
            {directoryTitle.toUpperCase()}
          </h2>
          <PageRows rows={directoryPages.map(pageRow)} className="pt-2" />
        </nav>
      </div>
    </Frame>
  );
}

export function NotFoundScreen(props) {
  return (
    <StatusScreen number={404} color="yellow" {...props}>
      <Searching />
    </StatusScreen>
  );
}

const BARS = [
  "bg-paper",
  "bg-yellow",
  "bg-cyan",
  "bg-green",
  "bg-magenta",
  "bg-red",
  "bg-blue",
];

export function TestCard({ caption = "SIDD.STUDIO" }) {
  return (
    <div
      role="img"
      aria-label={`Colour bars: ${caption}`}
      className="flex flex-col"
    >
      <div className="grid h-32 grid-cols-7">
        {BARS.map((bar) => (
          <span key={bar} className={bar} />
        ))}
      </div>
      <div className="grid h-6 grid-cols-7">
        {[...BARS].reverse().map((bar, index) => (
          <span key={bar} className={index % 2 ? "bg-ink" : bar} />
        ))}
      </div>
      <div className="bg-ink checker-blue flex h-16 items-center justify-center bg-size-[0.6rem_0.6rem]">
        <span className="pixel border-paper bg-ink text-paper border-2 px-[2ch]">
          {caption}
        </span>
      </div>
    </div>
  );
}

export function ErrorMessage({ code, onRetry, children }) {
  return (
    <>
      <p className="text-body-lg max-w-[52ch] leading-snug">{children}</p>
      {code ? (
        <p className="pixel text-mute">
          ERROR CODE <span className="text-paper">{code}</span>
        </p>
      ) : null}
      <div className="flex flex-wrap gap-3">
        <Button color="red" onClick={() => onRetry()}>
          Try again
        </Button>
        <Button variant="outline" href="/">
          Back to the index
        </Button>
      </div>
    </>
  );
}

// Shade blocks, teletext sextants from Symbols for Legacy Computing, and
// a few technical symbols.
const SCRAMBLE = [
  ..."░▒▓█▚▞",
  ...Array.from({ length: 30 }, (_, i) =>
    String.fromCodePoint(0x1fb00 + i * 2),
  ),
  ..."⟁⌁⌬⍟⎔⏣⧖⧗⧫◈◇◆",
];

// Four kinds of row, so neighbours drift and flicker at different speeds.
const NOISE = [
  { blur: "blur-[0.3px]", duration: "18s, 5s" },
  { blur: "blur-[0.7px]", duration: "25s, 7s" },
  { blur: "", duration: "15s, 4s" },
  { blur: "blur-[1px]", duration: "32s, 9s" },
];

const SCRAMBLE_COLUMNS = 48;

export function Scrambled({ rows = 8 }) {
  const lines = Array.from({ length: rows }, (_, row) =>
    Array.from({ length: SCRAMBLE_COLUMNS }, (_, col) => {
      const seed = Math.abs(Math.sin((row + 1) * 91.7 + col * 13.3) * 10000);
      return SCRAMBLE[Math.floor(seed) % SCRAMBLE.length];
    }).join(""),
  );

  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden mask-t-from-88% mask-b-from-85% leading-[1.15] whitespace-pre"
    >
      {lines.map((line, row) => (
        <p
          key={row}
          className={cn(
            "motion-safe:animate-scramble w-max tracking-[0.08em] will-change-[transform,opacity]",
            NOISE[row % NOISE.length].blur,
          )}
          style={{
            animationDuration: NOISE[row % NOISE.length].duration,
            animationDelay: `${row * -0.7}s`,
            animationDirection: row % 2 ? "reverse" : "normal",
            opacity: 0.2 + ((row * 7) % 5) * 0.12,
          }}
        >
          {line}
          {line}
        </p>
      ))}

      <div className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(to_bottom,transparent_0_3px,currentColor_4px)] opacity-[0.035]" />
      <div className="pointer-events-none absolute inset-0 bg-radial/srgb from-transparent from-15% to-current to-150% opacity-[0.08]" />
    </div>
  );
}
