"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

const WIDTH = 72;
const HEIGHT = 24;
const GAP = 0.22;

function sample(image) {
  const canvas = document.createElement("canvas");
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  context.imageSmoothingQuality = "high";
  context.drawImage(image, 0, 0, WIDTH, HEIGHT);
  const { data } = context.getImageData(0, 0, WIDTH, HEIGHT);
  const grid = new Uint8Array(WIDTH * HEIGHT);
  for (let index = 0; index < grid.length; index++) {
    grid[index] = data[index * 4 + 3] > 127 ? 1 : 0;
  }
  return grid;
}

function paint(canvas, grid) {
  const bounds = canvas.getBoundingClientRect();
  const ratio = window.devicePixelRatio || 1;
  const pixelWidth = Math.round(bounds.width * ratio);
  const pixelHeight = Math.round(bounds.height * ratio);
  if (!pixelWidth || !pixelHeight) return;

  canvas.width = pixelWidth;
  canvas.height = pixelHeight;
  const context = canvas.getContext("2d");
  context.fillStyle = getComputedStyle(canvas).color;

  const sixelWidth = pixelWidth / WIDTH;
  const sixelHeight = pixelHeight / HEIGHT;
  const gapX = Math.max(1, Math.round(sixelWidth * GAP));
  const gapY = Math.max(1, Math.round(sixelHeight * GAP));

  for (let y = 0; y < HEIGHT; y++) {
    const y0 = Math.round(y * sixelHeight);
    const y1 = Math.round((y + 1) * sixelHeight);
    for (let x = 0; x < WIDTH; x++) {
      if (!grid[y * WIDTH + x]) continue;
      const x0 = Math.round(x * sixelWidth);
      const x1 = Math.round((x + 1) * sixelWidth);
      context.fillRect(x0 + gapX, y0, x1 - x0 - gapX, y1 - y0 - gapY);
    }
  }
}

export function MosaicText({ text, className }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    const svg =
      `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH * 10}" height="${HEIGHT * 10}">` +
      `<text x="50%" y="50%" dominant-baseline="central" text-anchor="middle" ` +
      `font-family="Arial Black, Arial, Helvetica, sans-serif" font-weight="900" ` +
      `font-size="${Math.round(HEIGHT * 10 * 1.05)}" fill="#fff">${text}</text></svg>`;

    let grid = null;
    const observer = new ResizeObserver(() => paint(canvas, grid));
    const image = new Image();
    image.onload = () => {
      grid = sample(image);
      observer.observe(canvas);
    };
    image.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);

    return () => {
      image.onload = null;
      observer.disconnect();
    };
  }, [text]);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label={text}
      className={cn("block w-full", className)}
      style={{ aspectRatio: `${WIDTH} / ${HEIGHT}` }}
    />
  );
}
