import { useId } from "react";
import { cn } from "@/lib/utils";

const DITHER = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

function ditherPath(width, height, density) {
  let path = "";
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const start = x;
      while (x < width && density(x, y) * 16 > DITHER[y % 4][x % 4]) x++;
      if (x > start) path += `M${start} ${y}h${x - start}v1h${start - x}z`;
    }
  }
  return path;
}

function Tiles({ width, height, size, rainbow = false, className, children }) {
  const id = useId();
  return (
    <svg
      aria-hidden="true"
      width="100%"
      height={height * size}
      shapeRendering="crispEdges"
      fill="currentColor"
      className={cn("pointer-events-none block shrink-0", className)}
    >
      <defs>
        <pattern
          id={id + "tile"}
          width={width}
          height={height}
          patternUnits="userSpaceOnUse"
          patternTransform={`scale(${size})`}
          // A mask reads white as "show".
          fill={rainbow ? "white" : undefined}
        >
          {children}
        </pattern>
        {rainbow ? (
          <>
            <linearGradient id={id + "rainbow"}>
              <stop offset="0" className="[stop-color:var(--color-magenta)]" />
              <stop
                offset="0.55"
                className="[stop-color:var(--color-yellow)]"
              />
              <stop offset="1" className="[stop-color:var(--color-green)]" />
            </linearGradient>
            <mask id={id + "mask"}>
              <rect width="100%" height="100%" fill={`url(#${id}tile)`} />
            </mask>
          </>
        ) : null}
      </defs>
      <rect
        width="100%"
        height="100%"
        fill={rainbow ? `url(#${id}rainbow)` : `url(#${id}tile)`}
        mask={rainbow ? `url(#${id}mask)` : undefined}
      />
    </svg>
  );
}

const TRAIL = 72;
const TRAIL_PATH = ditherPath(TRAIL, 4, (x) => 1 - x / TRAIL);

export function DitherTrail({ size = 4, rainbow, className }) {
  return (
    <span
      aria-hidden="true"
      className={cn("block min-w-0 overflow-hidden", className)}
    >
      <Tiles
        width={TRAIL}
        height={4}
        size={size}
        rainbow={rainbow}
        className="h-full w-[288px]"
      >
        <path d={TRAIL_PATH} />
      </Tiles>
    </span>
  );
}

export function Truss({ className }) {
  const steps = [0, 1, 2, 3, 4, 5];
  return (
    <Tiles width={12} height={8} size={2} className={className}>
      <rect width={12} height={1} />
      <rect y={7} width={12} height={1} />
      {steps.map((step) => (
        <rect key={step} x={step} y={6 - step} width={1} height={1} />
      ))}
      {steps.map((step) => (
        <rect key={step} x={6 + step} y={1 + step} width={1} height={1} />
      ))}
    </Tiles>
  );
}

export function Grille({ className }) {
  return (
    <Tiles width={4} height={10} size={2} className={className}>
      {[
        [0, 0],
        [2, 2],
        [0, 4],
        [2, 6],
        [0, 8],
      ].map(([x, y]) => (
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
    </Tiles>
  );
}

export function Ruler({ className }) {
  return (
    <Tiles width={40} height={4} size={2} className={className}>
      {[0, 8, 16, 24, 32].map((x) => (
        <rect key={x} x={x} width={1} height={x === 0 ? 4 : 2} />
      ))}
    </Tiles>
  );
}
