import {
  Box3,
  CanvasTexture,
  Group,
  Mesh,
  MeshBasicMaterial,
  PlaneGeometry,
  SRGBColorSpace,
  ShaderMaterial,
  Vector3,
} from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { REMOTE_KEYS } from "@/components/remote/remote-keys";

const LIGHT_DIRECTION = new Vector3(-1, 1.4, -1).normalize();
const NAMEPLATE = "sidd.studio";

const VERTEX_SHADER = `
  varying vec3 vNormal;
  void main() {
    vNormal = normal;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;
const STEPPED_LIGHT_SHADER = `
  uniform vec3 uColor;
  uniform vec3 uLight;
  uniform float uGlow;
  uniform vec3 uEmit;
  varying vec3 vNormal;
  void main() {
    float d = dot(normalize(vNormal), uLight);
    float k = d > 0.78 ? 1.33 : d > 0.6 ? 1.0 : d > 0.3 ? 1.16 : d > -0.05 ? 0.667 : 0.14;
    vec3 color = clamp(uColor * k, 0.0, 1.0);
    color = mix(color, vec3(1.0), uGlow * 0.18) + uEmit;
    gl_FragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
  }
`;

function cssVariable(name) {
  return getComputedStyle(document.documentElement)
    .getPropertyValue(name)
    .trim();
}

function plasticMaterial(color) {
  const { r, g, b } = color.clone().convertLinearToSRGB();
  return new ShaderMaterial({
    vertexShader: VERTEX_SHADER,
    fragmentShader: STEPPED_LIGHT_SHADER,
    uniforms: {
      uColor: { value: new Vector3(r, g, b) },
      uLight: { value: LIGHT_DIRECTION },
      uGlow: { value: 0 },
      uEmit: { value: new Vector3() },
    },
  });
}

function canvasTexture(canvas, anisotropy) {
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = anisotropy;
  return texture;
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

function boundsOf(mesh) {
  mesh.geometry.computeBoundingBox();
  const { min, max } = mesh.geometry.boundingBox;
  return { min, max, width: max.x - min.x, depth: max.z - min.z };
}

function printNameplate(plate, font, anisotropy) {
  const { min, max, width, depth } = boundsOf(plate);
  const margin = width * 0.06;
  const print = createPrint({
    width: width - margin,
    depth,
    coverage: { x: 1, z: 0.9 },
    resolution: 512,
    anisotropy,
    draw(context, canvasWidth, canvasHeight) {
      const size = Math.round(canvasHeight * 0.95);
      context.font = `${size}px ${font}`;
      const textWidth = context.measureText(NAMEPLATE).width;
      if (textWidth > canvasWidth) {
        const smaller = Math.floor((size * canvasWidth) / textWidth);
        context.font = `${smaller}px ${font}`;
      }
      context.textBaseline = "middle";
      context.fillText(NAMEPLATE, 0, canvasHeight * 0.54);
    },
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

function drawKeyLabel(context, width, height, label, font) {
  const size = Math.min(
    height * (label.length > 1 ? 0.9 : 1.15),
    (width * 1.5) / label.length,
  );
  const baseline = height / 2 + size * 0.04;
  context.font = `${Math.round(size)}px ${font}`;
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.lineWidth = size * 0.03;
  context.lineJoin = "round";
  context.strokeText(label, width / 2, baseline);
  context.fillText(label, width / 2, baseline);
}

function printKey(mesh, { name, label }, font, anisotropy) {
  const { max, width, depth } = boundsOf(mesh);
  const print = createPrint({
    width,
    depth,
    coverage: { x: 0.86, z: 0.86 },
    resolution: 256,
    anisotropy,
    draw(context, canvasWidth, canvasHeight) {
      if (label) drawKeyLabel(context, canvasWidth, canvasHeight, label, font);
      else drawPowerSymbol(context, canvasWidth, canvasHeight);
    },
  });
  print.position.y = max.y + 0.00008;
  print.name = name;
  mesh.add(print);
}

function createDisplay(mesh, font, anisotropy) {
  const canvas = document.createElement("canvas");
  canvas.width = 640;
  canvas.height = 256;
  const context = canvas.getContext("2d");
  context.scale(2, 2);

  const texture = canvasTexture(canvas, anisotropy);
  texture.flipY = false;
  mesh.material.dispose();
  mesh.material = new MeshBasicMaterial({ map: texture });

  return function show({ number, caption, color }) {
    context.fillStyle = cssVariable("--color-ink");
    context.fillRect(0, 0, 320, 128);
    context.fillStyle = cssVariable(color);
    context.font = `84px ${font}`;
    context.fillText(`P${number}`, 16, 74);
    context.fillStyle = cssVariable("--color-paper");
    context.font = `44px ${font}`;
    context.fillText(caption.slice(0, 13), 18, 116);
    texture.needsUpdate = true;
  };
}

export async function loadRemoteModel(data, anisotropy) {
  const font = cssVariable("--font-vt323");
  const [{ scene: model }] = await Promise.all([
    new GLTFLoader().parseAsync(data, ""),
    document.fonts.load(`32px ${font}`).catch(() => []),
  ]);
  const part = (name) => model.getObjectByName(name);

  model.rotation.x = Math.PI / 2;
  const handset = new Group();
  handset.add(model);

  model.traverse((object) => {
    if (!object.isMesh || object.name === "lcd") return;
    const { color } = object.material;
    object.material.dispose();
    object.material = plasticMaterial(color);
  });

  model.updateWorldMatrix(true, true);
  const body = new Box3().setFromObject(model);
  const middle = body.getCenter(new Vector3());
  const nose = middle.clone().setY(body.max.y);

  const keys = new Map(
    REMOTE_KEYS.map((key) => {
      const mesh = part(key.name);
      const { min, max } = boundsOf(mesh);
      if (key.label || key.name === "key_power")
        printKey(mesh, key, font, anisotropy);
      return [
        key.name,
        {
          mesh,
          restingHeight: mesh.position.y,
          travel: Math.min(0.0016, (max.y - min.y) * 0.55),
          pressed: 0,
          pressTarget: 0,
          glow: 0,
        },
      ];
    }),
  );
  printNameplate(part("status_l"), font, anisotropy);

  return {
    handset,
    model,
    keys,
    lamps: [part("ir"), part("led")],
    middle,
    nose,
    showOnDisplay: createDisplay(part("lcd"), font, anisotropy),
    dispose() {
      model.traverse((object) => {
        if (!object.isMesh) return;
        object.geometry.dispose();
        object.material.map?.dispose();
        object.material.dispose();
      });
    },
  };
}
