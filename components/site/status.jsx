import { FIXED_PAGES } from "@/data/pages";
import { MosaicText } from "@/components/site/mosaic";
import { Frame, PageRow, PageTitle } from "@/components/site/text";

/*
  Error screens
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
                color={color}
                separated
                alt={String(number)}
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
              external={page.external}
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

// Shade blocks and teletext sextants from Symbols for Legacy Computing.

import { useMemo } from "react";

const SCRAMBLE = [
  ..."░▒▓█▚▞",
  ...Array.from({ length: 30 }, (_, i) =>
    String.fromCodePoint(0x1fb00 + i * 2),
  ),
  ..."⟁⌁⌬⍟⎔⏣⧖⧗⧫◈◇◆",
];

export function Scrambled({ rows = 8, cols = 48 }) {
  const lines = useMemo(
    () =>
      Array.from({ length: rows }, (_, row) => {
        return Array.from({ length: cols }, (_, col) => {
          const seed = Math.abs(
            Math.sin((row + 1) * 91.7 + col * 13.3) * 10000,
          );
          return SCRAMBLE[Math.floor(seed) % SCRAMBLE.length];
        }).join("");
      }),
    [rows, cols],
  );

  return (
    <>
      <div
        aria-hidden="true"
        className="scramble-container relative overflow-hidden leading-[1.15] whitespace-pre"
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

        <div className="scramble-scanline" />
        <div className="scramble-glow" />
      </div>

      <style>{`
        .scramble-container {
          mask-image: linear-gradient(
            to bottom,
            transparent,
            black 12%,
            black 85%,
            transparent
          );
        }

        .scramble-row {
          animation: drift 18s linear infinite,
                     flicker 5s steps(8) infinite;
          will-change: transform, opacity;
          letter-spacing: 0.08em;
        }

        .scramble-row-0 {
          color: currentColor;
          filter: blur(0.3px);
        }

        .scramble-row-1 {
          animation-duration: 25s, 7s;
          filter: blur(0.7px);
        }

        .scramble-row-2 {
          animation-duration: 15s, 4s;
          opacity: 0.35;
        }

        .scramble-row-3 {
          animation-duration: 32s, 9s;
          filter: blur(1px);
        }

        .scramble-scanline {
          position: absolute;
          inset: 0;
          pointer-events: none;
          background: repeating-linear-gradient(
            to bottom,
            transparent 0px,
            transparent 3px,
            currentColor 4px
          );
          opacity: 0.035;
        }

        .scramble-glow {
          position: absolute;
          inset: 0;
          pointer-events: none;
          background: radial-gradient(
            ellipse at 50% 50%,
            transparent 15%,
            currentColor 150%
          );
          opacity: 0.08;
        }

        @keyframes drift {
          from {
            transform: translateX(-18%);
          }
          to {
            transform: translateX(-3%);
          }
        }

        @keyframes flicker {
          0%, 100% { opacity: 0.7; }
          12% { opacity: 0.9; }
          13% { opacity: 0.25; }
          14% { opacity: 0.8; }
          45% { opacity: 0.65; }
          46% { opacity: 0.95; }
          47% { opacity: 0.35; }
          48% { opacity: 0.8; }
        }

        @media (prefers-reduced-motion: reduce) {
          .scramble-row {
            animation: none;
          }
        }
      `}</style>
    </>
  );
}
