"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/*
  Text in teletext graphics. Each character cell is two sixels wide and
  three tall; a sixel is on where the text covers more than half of it.
  The sixels take the element's text colour.
*/

/** Which sixels the image covers, sampled down to the grid. */
function sample(image, width, height) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  context.imageSmoothingQuality = "high";
  context.drawImage(image, 0, 0, width, height);
  const { data } = context.getImageData(0, 0, width, height);
  const grid = new Uint8Array(width * height);
  for (let index = 0; index < grid.length; index++) {
    grid[index] = data[index * 4 + 3] > 127 ? 1 : 0;
  }
  return grid;
}

function paint(canvas, grid, width, height, separated) {
  const bounds = canvas.getBoundingClientRect();
  const ratio = window.devicePixelRatio || 1;
  const pixelWidth = Math.round(bounds.width * ratio);
  const pixelHeight = Math.round(bounds.height * ratio);
  if (!pixelWidth || !pixelHeight) return;

  canvas.width = pixelWidth;
  canvas.height = pixelHeight;
  const context = canvas.getContext("2d");
  context.fillStyle = getComputedStyle(canvas).color;

  const sixelWidth = pixelWidth / width;
  const sixelHeight = pixelHeight / height;
  // Separated graphics: a gap round each sixel.
  const gapX = separated ? Math.max(1, Math.round(sixelWidth * 0.22)) : 0;
  const gapY = separated ? Math.max(1, Math.round(sixelHeight * 0.22)) : 0;

  for (let y = 0; y < height; y++) {
    const y0 = Math.round(y * sixelHeight);
    const y1 = Math.round((y + 1) * sixelHeight);
    for (let x = 0; x < width; x++) {
      if (!grid[y * width + x]) continue;
      const x0 = Math.round(x * sixelWidth);
      const x1 = Math.round((x + 1) * sixelWidth);
      context.fillRect(x0 + gapX, y0, x1 - x0 - gapX, y1 - y0 - gapY);
    }
  }
}

export function MosaicText({
  text,
  cols = 30,
  rows = 8,
  separated = false,
  alt = "",
  className,
}) {
  const canvasRef = useRef(null);
  const width = cols * 2;
  const height = rows * 3;

  useEffect(() => {
    const canvas = canvasRef.current;
    // Set ten times the grid's size, then sampled down to it.
    const escaped = String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
    const svg =
      `<svg xmlns="http://www.w3.org/2000/svg" width="${width * 10}" height="${height * 10}">` +
      `<text x="50%" y="50%" dominant-baseline="central" text-anchor="middle" ` +
      `font-family="Arial Black, Arial, Helvetica, sans-serif" font-weight="900" ` +
      `font-size="${Math.round(height * 10 * 1.05)}" fill="#fff">${escaped}</text></svg>`;

    let grid = null;
    const observer = new ResizeObserver(() => {
      if (grid) paint(canvas, grid, width, height, separated);
    });
    const image = new Image();
    image.onload = () => {
      grid = sample(image, width, height);
      observer.observe(canvas);
    };
    image.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);

    return () => {
      image.onload = null;
      observer.disconnect();
    };
  }, [text, width, height, separated]);

  return (
    <canvas
      ref={canvasRef}
      role={alt ? "img" : undefined}
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : true}
      className={cn("block w-full", className)}
      style={{ aspectRatio: `${width} / ${height}` }}
    />
  );
}
