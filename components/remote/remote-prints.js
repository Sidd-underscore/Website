import {
  CanvasTexture,
  Mesh,
  MeshBasicMaterial,
  PlaneGeometry,
  SRGBColorSpace,
} from "three";
import { POWER_KEY } from "@/components/remote/remote-keys";
import { cssVariable } from "@/lib/css-variable";

const NAMEPLATE = "sidd.studio";

const DISPLAY_WIDTH = 320;
const DISPLAY_HEIGHT = 128;
const DISPLAY_SCALE = 2;
const LONGEST_CAPTION = 13;

function canvasTexture(canvas, anisotropy) {
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = anisotropy;
  return texture;
}

function boundsOf(mesh) {
  mesh.geometry.computeBoundingBox();
  const { min, max } = mesh.geometry.boundingBox;
  return { min, max, width: max.x - min.x, depth: max.z - min.z };
}

function createPrint({ width, depth, coverage, resolution, anisotropy, draw }) {
  const canvas = document.createElement("canvas");
  canvas.width = resolution;
  canvas.height = Math.round((resolution * depth) / width);
  draw(canvas.getContext("2d"), canvas.width, canvas.height);

  const geometry = new PlaneGeometry(width * coverage.x, depth * coverage.z);
  geometry.rotateX(-Math.PI / 2);
  const material = new MeshBasicMaterial({
    map: canvasTexture(canvas, anisotropy),
    transparent: true,
    depthWrite: false,
  });
  return new Mesh(geometry, material);
}

function drawNameplate(context, width, height, font) {
  const size = Math.round(height * 0.95);
  context.font = `${size}px ${font}`;
  const textWidth = context.measureText(NAMEPLATE).width;
  if (textWidth > width) {
    const smallerSize = Math.floor((size * width) / textWidth);
    context.font = `${smallerSize}px ${font}`;
  }
  context.textBaseline = "middle";
  context.fillText(NAMEPLATE, 0, height * 0.54);
}

export function printNameplate(plate, { font, anisotropy }) {
  const { min, max, width, depth } = boundsOf(plate);
  const margin = width * 0.06;
  const print = createPrint({
    width: width - margin,
    depth,
    coverage: { x: 1, z: 0.9 },
    resolution: 512,
    anisotropy,
    draw: (context, canvasWidth, canvasHeight) =>
      drawNameplate(context, canvasWidth, canvasHeight, font),
  });
  print.position.set(
    min.x + (width + margin) / 2,
    max.y + 0.00006,
    (min.z + max.z) / 2,
  );
  plate.add(print);
}

function drawPowerSymbol(context, width, height) {
  const unit = height / 9;
  const middle = width / 2;
  context.strokeStyle = cssVariable("--color-paper");
  context.lineWidth = unit * 1.1;
  context.lineCap = "square";
  context.beginPath();
  context.arc(
    middle,
    height / 2 + unit * 0.4,
    unit * 2.6,
    -Math.PI / 2 + 0.75,
    (3 * Math.PI) / 2 - 0.75,
  );
  context.moveTo(middle, height / 2 - unit * 3);
  context.lineTo(middle, height / 2 - unit * 0.2);
  context.stroke();
}

function drawKeyLabel(context, width, height, { label, font }) {
  const tallest = height * (label.length > 1 ? 0.9 : 1.15);
  const widest = (width * 1.5) / label.length;
  const size = Math.min(tallest, widest);
  const baseline = height / 2 + size * 0.04;
  context.font = `${Math.round(size)}px ${font}`;
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.lineWidth = size * 0.03;
  context.lineJoin = "round";
  context.strokeText(label, width / 2, baseline);
  context.fillText(label, width / 2, baseline);
}

export function printKey(mesh, { name, printed }, { font, anisotropy }) {
  const { max, width, depth } = boundsOf(mesh);
  const print = createPrint({
    width,
    depth,
    coverage: { x: 0.86, z: 0.86 },
    resolution: 256,
    anisotropy,
    draw(context, canvasWidth, canvasHeight) {
      if (name === POWER_KEY) {
        drawPowerSymbol(context, canvasWidth, canvasHeight);
        return;
      }
      const text = { label: printed, font };
      drawKeyLabel(context, canvasWidth, canvasHeight, text);
    },
  });
  print.position.y = max.y + 0.00008;
  print.name = name;
  mesh.add(print);
}

export function createDisplay(mesh, { font, anisotropy }) {
  const canvas = document.createElement("canvas");
  canvas.width = DISPLAY_WIDTH * DISPLAY_SCALE;
  canvas.height = DISPLAY_HEIGHT * DISPLAY_SCALE;
  const context = canvas.getContext("2d");
  context.scale(DISPLAY_SCALE, DISPLAY_SCALE);

  const texture = canvasTexture(canvas, anisotropy);
  texture.flipY = false;
  mesh.material.dispose();
  mesh.material = new MeshBasicMaterial({ map: texture });

  return function show({ number, caption, color }) {
    context.fillStyle = cssVariable("--color-ink");
    context.fillRect(0, 0, DISPLAY_WIDTH, DISPLAY_HEIGHT);
    context.fillStyle = cssVariable(color);
    context.font = `84px ${font}`;
    context.fillText(`P${number}`, 16, 74);
    context.fillStyle = cssVariable("--color-paper");
    context.font = `44px ${font}`;
    context.fillText(caption.slice(0, LONGEST_CAPTION), 18, 116);
    texture.needsUpdate = true;
  };
}
