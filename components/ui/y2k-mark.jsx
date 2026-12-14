import { useId } from "react";
import { cn } from "@/lib/utils";
import { spriteStyle } from "@/components/ui/sprite";
import { SHEET, SPRITE } from "@/lib/sprite";

const FILLS = {
  iris: "y2k-iris",
  paper: "bg-paper",
  ink: "bg-ink",
  red: "bg-red",
  green: "bg-green",
  yellow: "bg-yellow",
  blue: "bg-blue",
  magenta: "bg-magenta",
  cyan: "bg-cyan",
};

const HORIZON = [
  [0, "#c3cde3"],
  [0.3, "#eef2fa"],
  [0.47, "#ffffff"],
  [0.5, "#ffffff"],
  [0.5, "#8c94a6"],
  [0.64, "#b4bac7"],
  [0.86, "#e8ebf0"],
  [1, "#ffffff"],
];

const LIGHT = { azimuth: 235, elevation: 55 };

const SHADE = 0.45;

function ChromeGlobe({ alt, className, style }) {
  const id = useId().replace(/[^\w-]/g, "");
  const [x, y, w, h] = SPRITE.StarGlobe;
  const [sheetW, sheetH] = SHEET;
  const ref = (name) => `url(#${name}-${id})`;

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      role={alt ? "img" : undefined}
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : true}
      className={cn("y2k-mark inline-block shrink-0 overflow-visible", className)}
      style={{ width: "2em", height: "1em", ...style }}
    >
      <defs>
        <mask
          id={`stencil-${id}`}
          maskUnits="userSpaceOnUse"
          x="0"
          y="0"
          width={w}
          height={h}
          style={{ maskType: "alpha" }}
        >
          <image href="/icons.svg" x={-x} y={-y} width={sheetW} height={sheetH} />
        </mask>
        <linearGradient
          id={`horizon-${id}`}
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="0"
          x2="0"
          y2={h}
        >
          {HORIZON.map(([offset, color], index) => (
            <stop key={index} offset={offset} stopColor={color} />
          ))}
        </linearGradient>
        <filter
          id={`metal-${id}`}
          x="-5%"
          y="-10%"
          width="110%"
          height="120%"
          colorInterpolationFilters="sRGB"
        >
          <feGaussianBlur in="SourceAlpha" stdDeviation="0.7" result="bump" />
          <feSpecularLighting
            in="bump"
            surfaceScale="1.8"
            specularConstant="0.42"
            specularExponent="26"
            lightingColor="#fff"
            result="glint"
          >
            <feDistantLight {...LIGHT} />
          </feSpecularLighting>
          <feComposite in="glint" in2="SourceAlpha" operator="in" result="glint" />
          <feDiffuseLighting
            in="bump"
            surfaceScale="1.8"
            diffuseConstant="1.2"
            lightingColor="#fff"
            result="shade"
          >
            <feDistantLight azimuth={LIGHT.azimuth} elevation="65" />
          </feDiffuseLighting>
          <feBlend in="SourceGraphic" in2="shade" mode="multiply" result="shaded" />
          <feComposite
            in="shaded"
            in2="SourceGraphic"
            operator="arithmetic"
            k1="0"
            k2={SHADE}
            k3={1 - SHADE}
            k4="0"
          />
          <feComposite in2="SourceAlpha" operator="in" result="body" />
          <feComposite
            in="body"
            in2="glint"
            operator="arithmetic"
            k1="0"
            k2="1"
            k3="1"
            k4="0"
          />
        </filter>
      </defs>
      <g filter={ref("metal")}>
        <rect width={w} height={h} fill={ref("horizon")} mask={ref("stencil")} />
      </g>
    </svg>
  );
}

export function GlobeMark({ fill = "chrome", alt = "", className, style }) {
  if (fill === "chrome" || !FILLS[fill]) {
    return <ChromeGlobe alt={alt} className={className} style={style} />;
  }
  return (
    <span
      role={alt ? "img" : undefined}
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : true}
      className={cn("y2k-mark inline-block shrink-0", FILLS[fill], className)}
      style={{
        ...spriteStyle("StarGlobe", "2em", "1em", "mask"),
        ...style,
      }}
    />
  );
}
