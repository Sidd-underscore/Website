import { Box3, Group, ShaderMaterial, Vector3 } from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { POWER_KEY, REMOTE_KEYS } from "@/components/remote/remote-keys";
import {
  createDisplay,
  printKey,
  printNameplate,
} from "@/components/remote/remote-prints";
import { cssVariable } from "@/lib/css-variable";

const PARTS = {
  display: "lcd",
  nameplate: "status_l",
  infraredLamp: "ir",
  statusLamp: "led",
};

const LONGEST_KEY_TRAVEL = 0.0016;
const LIGHT_DIRECTION = new Vector3(-1, 1.4, -1).normalize();

const VERTEX_SHADER = `
  varying vec3 surfaceNormal;
  void main() {
    surfaceNormal = normal;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;
const STEPPED_LIGHT_SHADER = `
  uniform vec3 plasticColor;
  uniform vec3 lightDirection;
  uniform float glow;
  uniform vec3 emittedLight;
  varying vec3 surfaceNormal;

  float steppedBrightness(float facingLight) {
    if (facingLight > 0.78) return 1.33;
    if (facingLight > 0.6) return 1.0;
    if (facingLight > 0.3) return 1.16;
    if (facingLight > -0.05) return 0.667;
    return 0.14;
  }

  void main() {
    float facingLight = dot(normalize(surfaceNormal), lightDirection);
    float brightness = steppedBrightness(facingLight);
    vec3 color = clamp(plasticColor * brightness, 0.0, 1.0);
    color = mix(color, vec3(1.0), glow * 0.18) + emittedLight;
    gl_FragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
  }
`;

function plasticMaterial(color) {
  const { r, g, b } = color.clone().convertLinearToSRGB();
  return new ShaderMaterial({
    vertexShader: VERTEX_SHADER,
    fragmentShader: STEPPED_LIGHT_SHADER,
    uniforms: {
      plasticColor: { value: new Vector3(r, g, b) },
      lightDirection: { value: LIGHT_DIRECTION },
      glow: { value: 0 },
      emittedLight: { value: new Vector3() },
    },
  });
}

function makePlastic(model) {
  model.traverse((object) => {
    if (!object.isMesh || object.name === PARTS.display) return;
    const { color } = object.material;
    object.material.dispose();
    object.material = plasticMaterial(color);
  });
}

function findMiddleAndNose(model) {
  model.updateWorldMatrix(true, true);
  const body = new Box3().setFromObject(model);
  const middle = body.getCenter(new Vector3());
  const nose = middle.clone().setY(body.max.y);
  return { middle, nose };
}

function createKeyState(mesh) {
  mesh.geometry.computeBoundingBox();
  const { min, max } = mesh.geometry.boundingBox;
  return {
    mesh,
    restingHeight: mesh.position.y,
    travel: Math.min(LONGEST_KEY_TRAVEL, (max.y - min.y) * 0.55),
    pressed: 0,
    pressTarget: 0,
    glow: 0,
  };
}

function disposeModel(model) {
  model.traverse((object) => {
    if (!object.isMesh) return;
    object.geometry.dispose();
    object.material.map?.dispose();
    object.material.dispose();
  });
}

export async function loadRemoteModel(modelData, anisotropy) {
  const font = cssVariable("--font-vt323");
  const [{ scene: model }] = await Promise.all([
    new GLTFLoader().parseAsync(modelData, ""),
    document.fonts.load(`32px ${font}`).catch(() => []),
  ]);
  const findPart = (name) => model.getObjectByName(name);

  model.rotation.x = Math.PI / 2;
  const handset = new Group();
  handset.add(model);
  makePlastic(model);
  const { middle, nose } = findMiddleAndNose(model);

  const printing = { font, anisotropy };
  const keys = new Map();
  for (const key of REMOTE_KEYS) {
    const mesh = findPart(key.name);
    const isPrinted = key.printed || key.name === POWER_KEY;
    if (isPrinted) printKey(mesh, key, printing);
    keys.set(key.name, createKeyState(mesh));
  }
  printNameplate(findPart(PARTS.nameplate), printing);

  return {
    handset,
    model,
    keys,
    lamps: [findPart(PARTS.infraredLamp), findPart(PARTS.statusLamp)],
    middle,
    nose,
    showOnDisplay: createDisplay(findPart(PARTS.display), printing),
    dispose: () => disposeModel(model),
  };
}
