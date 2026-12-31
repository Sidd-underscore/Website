"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

const COLUMNS = 72;
const ROWS = 24;
const GAP_SHARE = 0.22;
const HALF_OPAQUE = 127;
const DRAWING_SCALE = 10;

function textImageUrl(text) {
  const width = COLUMNS * DRAWING_SCALE;
  const height = ROWS * DRAWING_SCALE;
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
      <text
        x="50%"
        y="50%"
        dominant-baseline="central"
        text-anchor="middle"
        font-family="Arial Black, Arial, Helvetica, sans-serif"
        font-weight="900"
        font-size="${Math.round(height * 1.05)}"
        fill="#fff"
      >${text}</text>
    </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function readFilledCells(image) {
  const canvas = document.createElement("canvas");
  canvas.width = COLUMNS;
  canvas.height = ROWS;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  context.imageSmoothingQuality = "high";
  context.drawImage(image, 0, 0, COLUMNS, ROWS);
  const { data } = context.getImageData(0, 0, COLUMNS, ROWS);

  const cells = [];
  for (let row = 0; row < ROWS; row++) {
    for (let column = 0; column < COLUMNS; column++) {
      const opacity = data[(row * COLUMNS + column) * 4 + 3];
      if (opacity > HALF_OPAQUE) cells.push({ row, column });
    }
  }
  return cells;
}

function drawCells(canvas, cells) {
  const bounds = canvas.getBoundingClientRect();
  const pixelRatio = window.devicePixelRatio || 1;
  const width = Math.round(bounds.width * pixelRatio);
  const height = Math.round(bounds.height * pixelRatio);
  if (!width || !height) return;

  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  context.fillStyle = getComputedStyle(canvas).color;

  const cellWidth = width / COLUMNS;
  const cellHeight = height / ROWS;
  const gapAcross = Math.max(1, Math.round(cellWidth * GAP_SHARE));
  const gapDown = Math.max(1, Math.round(cellHeight * GAP_SHARE));

  for (const { row, column } of cells) {
    const left = Math.round(column * cellWidth) + gapAcross;
    const right = Math.round((column + 1) * cellWidth);
    const top = Math.round(row * cellHeight);
    const bottom = Math.round((row + 1) * cellHeight) - gapDown;
    context.fillRect(left, top, right - left, bottom - top);
  }
}

export function MosaicText({ text, className }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    let cells = [];
    const sizeObserver = new ResizeObserver(() => drawCells(canvas, cells));

    const image = new Image();
    image.onload = () => {
      cells = readFilledCells(image);
      sizeObserver.observe(canvas);
    };
    image.src = textImageUrl(text);

    return () => {
      image.onload = null;
      sizeObserver.disconnect();
    };
  }, [text]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn("block w-full", className)}
      style={{ aspectRatio: `${COLUMNS} / ${ROWS}` }}
    />
  );
}
