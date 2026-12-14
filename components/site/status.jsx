import { FIXED_PAGES } from "@/data/pages";
import { MosaicText } from "@/components/site/mosaic";
import { Frame, PageRow, PageTitle, textColour } from "@/components/site/text";

/*
  The status screens (401, 403, 404, 500): the number in teletext graphics,
  a word on what happened, and the directory to go somewhere else.
*/

export function StatusScreen({
  number,
  color = "yellow",
  title,
  numeral,
  aside,
  children,
}) {
  return (
    <Frame className="flex flex-col gap-y-10 pt-8">
      <PageTitle number={number} title={title} color={color} />
      <div className="grid gap-x-12 gap-y-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <div className="flex min-w-0 flex-col gap-y-6">
          <div className="w-full max-w-160">
            {numeral ?? (
              <MosaicText
                text={String(number)}
                cols={36}
                rows={8}
                separated
                alt={String(number)}
                className={textColour(color)}
              />
            )}
          </div>
          {children}
        </div>
        <div className="min-w-0">{aside ?? <StatusDirectory />}</div>
      </div>
    </Frame>
  );
}

export function StatusDirectory({ title = "Directory", pages = FIXED_PAGES }) {
  return (
    <nav aria-label={title}>
      <h2 className="pixel border-line text-mute border-b pb-1">
        {title.toUpperCase()}
      </h2>
      <ul className="pt-2">
        {pages.map((page) => (
          <li key={page.number}>
            <PageRow
              href={page.path}
              label={page.title.toUpperCase()}
              number={page.number}
              color={page.color}
            />
          </li>
        ))}
      </ul>
    </nav>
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
      <div className="checker-surface flex h-16 items-center justify-center">
        <span className="pixel border-paper bg-ink text-paper border-2 px-[2ch]">
          {caption}
        </span>
      </div>
    </div>
  );
}

// Shade blocks, teletext sextants from Symbols for Legacy Computing, and
// a few technical symbols.
const SCRAMBLE = [
  ..."░▒▓█▚▞",
  ...Array.from({ length: 30 }, (_, i) => String.fromCodePoint(0x1fb00 + i * 2)),
  ..."⟁⌁⌬⍟⎔⏣⧖⧗⧫◈◇◆",
];

/** Rows of drifting, flickering glyph noise: a locked page's static. */
export function Scrambled({ rows = 8, cols = 48 }) {
  const lines = Array.from({ length: rows }, (_, row) =>
    Array.from({ length: cols }, (_, col) => {
      const seed = Math.abs(Math.sin((row + 1) * 91.7 + col * 13.3) * 10000);
      return SCRAMBLE[Math.floor(seed) % SCRAMBLE.length];
    }).join(""),
  );

  return (
    <div
      aria-hidden="true"
      className="scramble relative overflow-hidden leading-[1.15] whitespace-pre"
    >
      {lines.map((line, row) => (
        <p
          key={row}
          className={`scramble-row scramble-row-${row % 4} w-max`}
          style={{
            animationDelay: `${row * -0.7}s`,
            animationDirection: row % 2 ? "reverse" : "normal",
            opacity: 0.2 + ((row * 7) % 5) * 0.12,
          }}
        >
          {line}
          {line}
        </p>
      ))}
      <div className="scramble-scanlines" />
      <div className="scramble-glow" />
    </div>
  );
}
