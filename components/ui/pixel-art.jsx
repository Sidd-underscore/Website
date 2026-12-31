import { useId } from "react";
import { cn } from "@/lib/utils";

function TiledPattern({ width, height, pixelSize, className, children }) {
  const id = useId();
  return (
    <svg
      aria-hidden="true"
      width="100%"
      height={height * pixelSize}
      shapeRendering="crispEdges"
      fill="currentColor"
      className={cn("pointer-events-none block shrink-0", className)}
    >
      <defs>
        <pattern
          id={id}
          width={width}
          height={height}
          patternUnits="userSpaceOnUse"
          patternTransform={`scale(${pixelSize})`}
        >
          {children}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

const DITHER_THRESHOLDS = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];
const TRAIL_LENGTH = 72;
const TRAIL_HEIGHT = DITHER_THRESHOLDS.length;

function fadingTrailPath() {
  const squares = [];
  for (let y = 0; y < TRAIL_HEIGHT; y++) {
    for (let x = 0; x < TRAIL_LENGTH; x++) {
      const density = 1 - x / TRAIL_LENGTH;
      const isFilled = density * 16 > DITHER_THRESHOLDS[y][x % 4];
      if (isFilled) squares.push(`M${x} ${y}h1v1h-1z`);
    }
  }
  return squares.join("");
}

const TRAIL_PATH = fadingTrailPath();

export function DitherTrail({ className }) {
  return (
    <span
      aria-hidden="true"
      className={cn("block min-w-0 overflow-hidden", className)}
    >
      <TiledPattern
        width={TRAIL_LENGTH}
        height={TRAIL_HEIGHT}
        pixelSize={4}
        className="h-full w-[288px]"
      >
        <path d={TRAIL_PATH} />
      </TiledPattern>
    </span>
  );
}

const DIAGONAL_STEPS = [0, 1, 2, 3, 4, 5];

export function Truss({ className }) {
  return (
    <TiledPattern width={12} height={8} pixelSize={2} className={className}>
      <rect width={12} height={1} />
      <rect y={7} width={12} height={1} />
      {DIAGONAL_STEPS.map((step) => (
        <g key={step}>
          <rect x={step} y={6 - step} width={1} height={1} />
          <rect x={6 + step} y={1 + step} width={1} height={1} />
        </g>
      ))}
    </TiledPattern>
  );
}

const GRILLE_HOLES = [
  { x: 0, y: 0 },
  { x: 2, y: 2 },
  { x: 0, y: 4 },
  { x: 2, y: 6 },
  { x: 0, y: 8 },
];

export function Grille() {
  return (
    <TiledPattern width={4} height={10} pixelSize={2}>
      {GRILLE_HOLES.map(({ x, y }) => (
        <g key={y}>
          <rect x={x} y={y} width={1} height={1} className="fill-ink" />
          <rect
            x={x + 1}
            y={y + 1}
            width={1}
            height={1}
            className="fill-paper"
          />
        </g>
      ))}
    </TiledPattern>
  );
}

const RULER_MARKS = [
  { x: 0, height: 4 },
  { x: 8, height: 2 },
  { x: 16, height: 2 },
  { x: 24, height: 2 },
  { x: 32, height: 2 },
];

export function Ruler({ className }) {
  return (
    <TiledPattern width={40} height={4} pixelSize={2} className={className}>
      {RULER_MARKS.map(({ x, height }) => (
        <rect key={x} x={x} width={1} height={height} />
      ))}
    </TiledPattern>
  );
}
