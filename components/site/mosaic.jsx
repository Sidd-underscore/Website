"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { COLORS } from "@/lib/palette";

/*
  Sixel mosaic renderer.
*/

const { ink, red, green, yellow, blue, magenta, cyan, paper } = COLORS;
const MOSAIC_COLORS = { ink, red, green, yellow, blue, magenta, cyan, paper };

const PALETTE = [
  [0, 0, 0],
  [255, 59, 48],
  [69, 229, 44],
  [255, 225, 33],
  [31, 43, 255],
  [255, 89, 242],
  [0, 215, 255],
  [255, 255, 255],
];

const PALETTE_CSS = [
  MOSAIC_COLORS.ink,
  MOSAIC_COLORS.red,
  MOSAIC_COLORS.green,
  MOSAIC_COLORS.yellow,
  MOSAIC_COLORS.blue,
  MOSAIC_COLORS.magenta,
  MOSAIC_COLORS.cyan,
  MOSAIC_COLORS.paper,
];

// 4x4 Bayer matrix
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(
  (value) => (value + 0.5) / 16 - 0.5,
);

const imageCache = new Map();

function sourceUrl(src) {
  return typeof src === "string" ? src : src?.src;
}

function isVector(url) {
  return /\.svg($|\?)/.test(url) || url.startsWith("data:");
}

function samplingUrl(url, sixelWidth) {
  if (isVector(url)) return url;
  const width = sixelWidth > 200 ? 384 : 256;
  return `/_next/image?url=${encodeURIComponent(url)}&w=${width}&q=75`;
}

function loadImage(url) {
  if (!imageCache.has(url)) {
    imageCache.set(
      url,
      new Promise((resolve, reject) => {
        const image = new window.Image();
        image.decoding = "async";
        image.onload = () => resolve(image);
        image.onerror = () => {
          imageCache.delete(url);
          reject(new Error("Mosaic source failed to load: " + url));
        };
        image.src = url;
      }),
    );
  }
  return imageCache.get(url);
}

function nearestColour(r, g, b) {
  let best = 0;
  let bestDistance = Infinity;
  for (let index = 0; index < PALETTE.length; index++) {
    const [pr, pg, pb] = PALETTE[index];
    const distance =
      2 * (r - pr) ** 2 + 4 * (g - pg) ** 2 + 3 * (b - pb) ** 2;
    if (distance < bestDistance) {
      bestDistance = distance;
      best = index;
    }
  }
  return best;
}

function computeGrid(image, options) {
  const { cols, rows, crop, fit, focus, palette, channel, threshold } =
    options;
  const { dither, contrast, gain, invert, levels } = options;
  const width = cols * 2;
  const height = rows * 3;

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  context.imageSmoothingEnabled = true;
  context.imageSmoothingQuality = "high";

  let [sx, sy, sw, sh] = crop ?? [
    0,
    0,
    image.naturalWidth || image.width,
    image.naturalHeight || image.height,
  ];
  let dx = 0;
  let dy = 0;
  let dw = width;
  let dh = height;
  const targetAspect = width / height;
  const sourceAspect = sw / sh;

  if (fit === "cover") {
    if (sourceAspect > targetAspect) {
      const cropped = sh * targetAspect;
      sx += (sw - cropped) * focus[0];
      sw = cropped;
    } else {
      const cropped = sw / targetAspect;
      sy += (sh - cropped) * focus[1];
      sh = cropped;
    }
  } else if (sourceAspect > targetAspect) {
    dh = width / sourceAspect;
    dy = (height - dh) / 2;
  } else {
    dw = height * sourceAspect;
    dx = (width - dw) / 2;
  }

  context.drawImage(image, sx, sy, sw, sh, dx, dy, dw, dh);
  const { data } = context.getImageData(0, 0, width, height);

  if (palette === "full" && levels === "auto") {
    const luma = new Float32Array(width * height);
    for (let index = 0; index < luma.length; index++) {
      const offset = index * 4;
      luma[index] =
        0.2126 * data[offset] + 0.7152 * data[offset + 1] + 0.0722 * data[offset + 2];
    }
    luma.sort();
    const low = luma[Math.floor(luma.length * 0.02)];
    const high = luma[Math.floor(luma.length * 0.995)];
    if (high - low > 12) {
      const scale = 255 / (high - low);
      for (let offset = 0; offset < data.length; offset += 4) {
        data[offset] = (data[offset] - low) * scale;
        data[offset + 1] = (data[offset + 1] - low) * scale;
        data[offset + 2] = (data[offset + 2] - low) * scale;
      }
    }
  }
  const grid = new Uint8Array(width * height);

  const values = palette === "full" ? null : new Float32Array(width * height);

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const offset = (y * width + x) * 4;
      const alpha = data[offset + 3] / 255;
      const bayer = BAYER[(y & 3) * 4 + (x & 3)];

      if (palette === "full") {
        const spread = 72 * dither;
        const adjust = (value) =>
          (value * alpha * gain - 128) * contrast + 128 + bayer * spread;
        grid[y * width + x] = nearestColour(
          adjust(data[offset]),
          adjust(data[offset + 1]),
          adjust(data[offset + 2]),
        );
        continue;
      }

      values[y * width + x] =
        channel === "alpha"
          ? alpha
          : ((0.2126 * data[offset] +
              0.7152 * data[offset + 1] +
              0.0722 * data[offset + 2]) /
              255) *
            alpha *
            gain;
    }
  }

  if (values) {
    let low = 0;
    let high = 1;
    if (levels === "auto") {
      const sorted = Float32Array.from(values).sort();
      low = sorted[Math.floor(sorted.length * 0.02)];
      high = sorted[Math.floor(sorted.length * 0.98)];
      if (high - low < 0.04) {
        low = 0;
        high = 1;
      }
    }
    let mean = 0;
    for (let index = 0; index < values.length; index++) mean += values[index];
    mean /= values.length;
    const flip = invert === "auto" ? mean > 0.6 : invert;

    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const index = y * width + x;
        let value = Math.min(1, Math.max(0, (values[index] - low) / (high - low)));
        if (flip) value = 1 - value;
        value =
          (value - 0.5) * contrast + 0.5 + BAYER[(y & 3) * 4 + (x & 3)] * dither;
        grid[index] = value > threshold ? 1 : 0;
      }
    }
  }

  if (palette === "full") {
    const counts = new Uint8Array(PALETTE.length);
    for (let cellY = 0; cellY < rows; cellY++) {
      for (let cellX = 0; cellX < cols; cellX++) {
        counts.fill(0);
        for (let y = cellY * 3; y < cellY * 3 + 3; y++) {
          for (let x = cellX * 2; x < cellX * 2 + 2; x++) {
            counts[grid[y * width + x]]++;
          }
        }
        let foreground = 0;
        let most = 0;
        for (let index = 1; index < PALETTE.length; index++) {
          if (counts[index] > most) {
            most = counts[index];
            foreground = index;
          }
        }
        for (let y = cellY * 3; y < cellY * 3 + 3; y++) {
          for (let x = cellX * 2; x < cellX * 2 + 2; x++) {
            if (grid[y * width + x] !== foreground) grid[y * width + x] = 0;
          }
        }
      }
    }
  }

  return grid;
}

function paint(canvas, grid, options) {
  const { cols, rows, palette, separated } = options;
  const width = cols * 2;
  const height = rows * 3;
  const bounds = canvas.getBoundingClientRect();
  const ratio = window.devicePixelRatio || 1;
  const pixelWidth = Math.round(bounds.width * ratio);
  const pixelHeight = Math.round(bounds.height * ratio);
  if (!pixelWidth || !pixelHeight) return;

  canvas.width = pixelWidth;
  canvas.height = pixelHeight;
  const context = canvas.getContext("2d");
  context.clearRect(0, 0, pixelWidth, pixelHeight);

  const sixelWidth = pixelWidth / width;
  const sixelHeight = pixelHeight / height;
  const gapX = separated ? Math.max(1, Math.round(sixelWidth * 0.22)) : 0;
  const gapY = separated ? Math.max(1, Math.round(sixelHeight * 0.22)) : 0;
  const rowColours = options.rowColours;

  for (let y = 0; y < height; y++) {
    const y0 = Math.round(y * sixelHeight);
    const y1 = Math.round((y + 1) * sixelHeight);
    const textRow = Math.floor(y / 3);
    for (let x = 0; x < width; x++) {
      const value = grid[y * width + x];
      if (!value) continue;
      const x0 = Math.round(x * sixelWidth);
      const x1 = Math.round((x + 1) * sixelWidth);
      context.fillStyle =
        palette === "full"
          ? PALETTE_CSS[value]
          : rowColours[Math.floor((textRow * rowColours.length) / rows)];
      context.fillRect(x0 + gapX, y0, x1 - x0 - gapX, y1 - y0 - gapY);
    }
  }
}

/**
 * A picture drawn in teletext graphics cells.
 *
 * @param {object} props
 * @param {string|object} props.src Image URL or static import.
 * @param {number} [props.cols] Width in character cells (two sixels each).
 * @param {number} [props.rows] Height in character cells (three sixels each).
 * @param {number[]} [props.crop] Source rectangle [x, y, width, height].
 * @param {"cover"|"contain"} [props.fit]
 * @param {string} [props.color] One teletext colour name for a dithered picture.
 * @param {string[]} [props.colors] One colour per band of text rows.
 * @param {number} [props.gain] Exposure before quantising; lift dark stage photos.
 * @param {boolean|"auto"} [props.invert] Mono only. "auto" inverts mostly white pictures.
 * @param {"fixed"|"auto"} [props.levels] "auto" stretches the picture's own range.
 * @param {boolean} [props.separated] Separated graphics: a gap around each sixel.
 */
function Mosaic({
  src,
  cols = 32,
  rows = 12,
  crop,
  fit = "cover",
  focus = [0.5, 0.5],
  color,
  colors,
  channel = "luma",
  threshold = 0.5,
  dither = 0.5,
  contrast = 1.15,
  gain = 1,
  invert = false,
  levels = "fixed",
  separated = false,
  alt = "",
  className,
}) {
  const canvasRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [failed, setFailed] = useState(false);

  const url = sourceUrl(src);
  const palette = color || colors ? "mono" : "full";
  const rowColours = (colors ?? [color ?? "paper"]).map(
    (name) => MOSAIC_COLORS[name] ?? name,
  );
  const cropKey = crop?.join(",");
  const focusKey = focus.join(",");
  const coloursKey = rowColours.join(",");

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px" },
    );
    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !visible || !url) return;
    let cancelled = false;
    let grid = null;
    const options = {
      cols,
      rows,
      crop: cropKey ? cropKey.split(",").map(Number) : undefined,
      fit,
      focus: focusKey.split(",").map(Number),
      palette,
      channel,
      threshold,
      dither,
      contrast,
      gain,
      invert,
      levels,
      separated,
      rowColours: coloursKey.split(","),
    };

    const redraw = () => grid && paint(canvas, grid, options);
    const resizeObserver = new ResizeObserver(redraw);

    loadImage(samplingUrl(url, cols * 2))
      .then((image) => {
        if (cancelled) return;
        grid = computeGrid(image, options);
        redraw();
        resizeObserver.observe(canvas);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });

    return () => {
      cancelled = true;
      resizeObserver.disconnect();
    };
  }, [
    visible,
    url,
    cols,
    rows,
    cropKey,
    fit,
    focusKey,
    palette,
    channel,
    threshold,
    dither,
    contrast,
    gain,
    invert,
    levels,
    separated,
    coloursKey,
  ]);

  return (
    <div
      className={cn("relative w-full overflow-hidden bg-ink", className)}
      style={{ aspectRatio: `${cols * 2} / ${rows * 3}` }}
    >
      <canvas
        ref={canvasRef}
        role={alt ? "img" : undefined}
        aria-label={alt || undefined}
        aria-hidden={alt ? undefined : true}
        className="absolute inset-0 block h-full w-full"
      />
      {failed ? (
        <span className="pixel absolute inset-0 flex items-center justify-center text-mute">
          NO PICTURE
        </span>
      ) : null}
    </div>
  );
}

export function MosaicText({
  text,
  cols = 30,
  rows = 8,
  color = "paper",
  colors,
  separated = false,
  alt = "",
  className,
}) {
  const width = cols * 20;
  const height = rows * 30;
  const escaped = String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">` +
    `<text x="50%" y="50%" dominant-baseline="central" text-anchor="middle" ` +
    `font-family="Arial Black, Arial, Helvetica, sans-serif" font-weight="900" ` +
    `font-size="${Math.round(height * 1.05)}" fill="#fff">${escaped}</text></svg>`;
  return (
    <Mosaic
      src={"data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg)}
      cols={cols}
      rows={rows}
      fit="contain"
      color={color}
      colors={colors}
      channel="alpha"
      dither={0}
      contrast={1}
      separated={separated}
      alt={alt}
      className={cn("bg-transparent", className)}
    />
  );
}
