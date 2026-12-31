import {
  PerspectiveCamera,
  Raycaster,
  Scene,
  Vector2,
  Vector3,
  WebGLRenderer,
} from "three";
import { threeDigits } from "@/lib/utils";
import { findKey } from "@/components/remote/remote-keys";
import { loadRemoteModel } from "@/components/remote/remote-model";
import { createZapper } from "@/components/remote/remote-zap";

const FIELD_OF_VIEW = 22;
const CAMERA_DISTANCE = 10;
const MODEL_LENGTH = 0.205;
const NUDGE_TIME = 700;
const LONGEST_FRAME = 0.05;
const TOOLTIP_DROP = 22;

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const mix = (from, to, amount) => from + (to - from) * amount;
const smooth = (amount) => amount * amount * (3 - 2 * amount);

function parkedPose(width, height, lift) {
  const length = clamp(height * 0.3, 72, 150);
  return {
    x: width / 2 - length * 0.36,
    y: length * 0.56 - height / 2,
    length: length * (1 + lift * 0.06),
    turnX: -0.55 + lift * 0.25,
    turnY: -0.45 + lift * 0.15,
    turnZ: 0.32 - lift * 0.08,
  };
}

function heldPose(height) {
  return {
    x: 0,
    y: height * 0.01,
    length: height * 0.88,
    turnX: -0.1,
    turnY: 0.18,
    turnZ: 0,
  };
}

function displayContent(state, cursorShown) {
  const { entry, searching, currentNumber, directory } = state;
  if (entry && entry.length < 3) {
    const cursor = cursorShown ? "_" : " ";
    return {
      number: entry + cursor + "_".repeat(2 - entry.length),
      caption: "TUNING",
      color: "--color-indigo-11",
    };
  }
  if (searching !== null) {
    return {
      number: threeDigits(searching),
      caption: "SEARCHING",
      color: "--color-cyan-11",
    };
  }
  const page = directory.find(({ number }) => number === currentNumber);
  return {
    number: threeDigits(currentNumber),
    caption: (page?.title ?? "NO SIGNAL").toUpperCase(),
    color: "--color-indigo-11",
  };
}

export async function createRemoteScene({
  canvas,
  zapLayer,
  focusRing,
  tooltip,
  modelData,
  readState,
  onKeyPress,
  onMiss,
}) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const remote = await loadRemoteModel(
    modelData,
    renderer.capabilities.getMaxAnisotropy(),
  ).catch((error) => {
    renderer.dispose();
    throw error;
  });

  const world = new Scene();
  world.add(remote.handset);
  const camera = new PerspectiveCamera(FIELD_OF_VIEW, 1, 0.1, 50);
  camera.position.z = CAMERA_DISTANCE;
  const raycaster = new Raycaster();

  const motion = { held: 0, lift: 0, tiltX: 0, tiltY: 0, lampGlow: 0 };
  const aim = { x: 0, y: 0 };
  let width;
  let height;
  let hovered = false;
  let hoveredKey = null;
  let focusedKey = null;
  let pressedKey = null;
  let cursorShown = true;
  let nudgedAt = null;
  let animation = 0;
  let lastFrame = null;

  function placeHandset(now) {
    const parked = parkedPose(width, height, motion.lift);
    const held = heldPose(height);
    const amount = smooth(motion.held);
    const between = (name) => mix(parked[name], held[name], amount);

    const viewHeight =
      2 * CAMERA_DISTANCE * Math.tan(((FIELD_OF_VIEW / 2) * Math.PI) / 180);
    const pixel = viewHeight / height;

    let wiggle = 0;
    if (nudgedAt !== null) {
      const progress = (now - nudgedAt) / NUDGE_TIME;
      if (progress >= 1) nudgedAt = null;
      else wiggle = Math.sin(progress * Math.PI * 6) * 0.12 * (1 - progress);
    }

    const { handset } = remote;
    handset.position.set(between("x") * pixel, between("y") * pixel, 0);
    handset.scale.setScalar((between("length") * pixel) / MODEL_LENGTH);
    handset.rotation.set(
      between("turnX") + motion.tiltX,
      between("turnY") + motion.tiltY,
      between("turnZ") + wiggle,
    );
  }

  function advance(seconds) {
    const { open, reducedMotion } = readState();
    let moving = motion.lampGlow > 0 || nudgedAt !== null;

    function ease(holder, name, target, speed, tolerance = 0.002) {
      const next = mix(holder[name], target, 1 - Math.exp(-seconds * speed));
      holder[name] = Math.abs(next - target) < tolerance ? target : next;
      moving ||= holder[name] !== target;
    }

    const held = open ? 1 : 0;
    const lift = hovered && !open ? 1 : 0;
    if (reducedMotion) {
      Object.assign(motion, { held, lift });
    } else {
      ease(motion, "held", held, 7, 0.001);
      ease(motion, "lift", lift, 12);
    }
    ease(motion, "tiltX", reducedMotion ? 0 : aim.y, 6, 0.0005);
    ease(motion, "tiltY", reducedMotion ? 0 : aim.x, 6, 0.0005);

    motion.lampGlow = Math.max(0, motion.lampGlow - seconds * 3.5);
    for (const lamp of remote.lamps) {
      const { uEmit } = lamp.material.uniforms;
      uEmit.value.set(motion.lampGlow * 0.9, motion.lampGlow * 0.12, 0);
    }

    for (const [name, key] of remote.keys) {
      const lit = name === hoveredKey || name === focusedKey;
      ease(key, "pressed", key.pressTarget, 30);
      ease(key, "glow", lit ? 1 : 0, 18);
      key.mesh.position.y = key.restingHeight - key.pressed * key.travel;
      key.mesh.material.uniforms.uGlow.value = key.glow;
    }
    return moving;
  }

  function toScreen(point) {
    const { x, y } = point.project(camera);
    return { x: ((x + 1) / 2) * width, y: ((1 - y) / 2) * height };
  }

  function placeFocusRing() {
    const mesh = remote.keys.get(focusedKey)?.mesh;
    focusRing.hidden = !mesh || !readState().open;
    if (focusRing.hidden) return;

    const { min, max } = mesh.geometry.boundingBox;
    const corners = [
      [min.x, min.z],
      [min.x, max.z],
      [max.x, min.z],
      [max.x, max.z],
    ].map(([x, z]) => toScreen(mesh.localToWorld(new Vector3(x, max.y, z))));
    const xs = corners.map((corner) => corner.x);
    const ys = corners.map((corner) => corner.y);
    const left = Math.min(...xs);
    const top = Math.min(...ys);
    Object.assign(focusRing.style, {
      left: `${left}px`,
      top: `${top}px`,
      width: `${Math.max(...xs) - left}px`,
      height: `${Math.max(...ys) - top}px`,
    });
  }

  const zapper = createZapper(zapLayer, () => {
    const { handset, nose, middle } = remote;
    const from = toScreen(handset.localToWorld(nose.clone()));
    const back = toScreen(handset.localToWorld(middle.clone()));
    return {
      x: from.x,
      y: from.y,
      angle: Math.atan2(from.y - back.y, from.x - back.x),
      reach: Math.hypot(from.x - back.x, from.y - back.y),
    };
  });

  function frame(now) {
    const seconds = Math.min(LONGEST_FRAME, (now - (lastFrame ?? now)) / 1000);
    const moving = advance(seconds);
    placeHandset(now);
    renderer.render(world, camera);
    placeFocusRing();
    zapper.follow();
    lastFrame = moving ? now : null;
    animation = moving ? requestAnimationFrame(frame) : 0;
  }

  function wake() {
    animation ||= requestAnimationFrame(frame);
  }

  function refresh() {
    const state = readState();
    if (!state.open) tooltip.hidden = true;
    remote.showOnDisplay(displayContent(state, cursorShown));
    wake();
  }

  function findTarget({ clientX, clientY }) {
    const bounds = canvas.getBoundingClientRect();
    const pointer = new Vector2(
      ((clientX - bounds.left) / bounds.width) * 2 - 1,
      1 - ((clientY - bounds.top) / bounds.height) * 2,
    );
    raycaster.setFromCamera(pointer, camera);
    const [hit] = raycaster.intersectObject(remote.model, true);
    const name = hit?.object.name;
    return { hit: Boolean(hit), key: remote.keys.has(name) ? name : null };
  }

  function aimAt({ clientX, clientY }) {
    const bounds = canvas.getBoundingClientRect();
    const reach = readState().open ? 0.06 : 0.3;
    aim.x = ((clientX - bounds.left) / bounds.width - 0.5) * reach;
    aim.y = ((clientY - bounds.top) / bounds.height - 0.5) * reach * 0.7;
    wake();
  }

  function showTooltip(key, { clientX, clientY }) {
    tooltip.hidden = !key;
    if (!key) return;
    const bounds = canvas.getBoundingClientRect();
    tooltip.textContent = findKey(key).tip;
    tooltip.style.left = `${clientX - bounds.left}px`;
    tooltip.style.top = `${clientY - bounds.top + TOOLTIP_DROP}px`;
  }

  function onPointerMove(event) {
    if (!readState().open) return;
    hoveredKey = findTarget(event).key;
    canvas.style.cursor = hoveredKey ? "pointer" : "default";
    showTooltip(hoveredKey, event);
    aimAt(event);
  }

  function onPointerDown(event) {
    if (!readState().open) return;
    const { hit, key } = findTarget(event);
    if (!hit) onMiss();
    if (!key) return;
    event.preventDefault();
    canvas.setPointerCapture(event.pointerId);
    pressedKey = key;
    remote.keys.get(key).pressTarget = 1;
    wake();
  }

  function onPointerUp(event) {
    if (!pressedKey) return;
    const key = pressedKey;
    pressedKey = null;
    remote.keys.get(key).pressTarget = 0;
    if (findTarget(event).key === key) onKeyPress(key);
    wake();
  }

  function onPointerLeave() {
    hoveredKey = null;
    tooltip.hidden = true;
    Object.assign(aim, { x: 0, y: 0 });
    wake();
  }

  const listeners = {
    pointermove: onPointerMove,
    pointerdown: onPointerDown,
    pointerup: onPointerUp,
    pointerleave: onPointerLeave,
  };
  for (const [type, listener] of Object.entries(listeners))
    canvas.addEventListener(type, listener);

  function fitToCanvas() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    wake();
  }

  const resizeObserver = new ResizeObserver(fitToCanvas);
  resizeObserver.observe(canvas);
  fitToCanvas();
  refresh();

  return {
    refresh,
    blinkCursor() {
      cursorShown = !cursorShown;
      refresh();
    },
    sendSignal({ key, zap = true } = {}) {
      motion.lampGlow = 1;
      const pressed = remote.keys.get(key);
      if (pressed && pressed.pressTarget === 0) pressed.pressed = 1;
      if (zap && !readState().reducedMotion) zapper.fire();
      wake();
    },
    focusKey(key) {
      focusedKey = key;
      wake();
    },
    setHovered(value) {
      hovered = value;
      wake();
    },
    aimAt,
    nudge() {
      const { open, reducedMotion } = readState();
      if (open || hovered || reducedMotion) return;
      nudgedAt = performance.now();
      wake();
    },
    dispose() {
      cancelAnimationFrame(animation);
      zapper.stop();
      resizeObserver.disconnect();
      for (const [type, listener] of Object.entries(listeners))
        canvas.removeEventListener(type, listener);
      remote.dispose();
      renderer.dispose();
    },
  };
}
