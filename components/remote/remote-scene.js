import { PerspectiveCamera, Scene, Vector3, WebGLRenderer } from "three";
import { displayContent } from "@/components/remote/remote-display";
import { loadRemoteModel } from "@/components/remote/remote-model";
import { createMotion } from "@/components/remote/remote-motion";
import { createPointer } from "@/components/remote/remote-pointer";
import { createZapper } from "@/components/remote/remote-zap";

const FIELD_OF_VIEW = 22;
const CAMERA_DISTANCE = 10;
const HALF_VIEW_ANGLE = ((FIELD_OF_VIEW / 2) * Math.PI) / 180;
const VIEW_HEIGHT = 2 * CAMERA_DISTANCE * Math.tan(HALF_VIEW_ANGLE);
const LONGEST_FRAME = 0.05;
const LARGEST_PIXEL_RATIO = 2;

function createRenderer(canvas) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(
    Math.min(window.devicePixelRatio, LARGEST_PIXEL_RATIO),
  );
  return renderer;
}

async function loadModel(modelData, renderer) {
  try {
    const anisotropy = renderer.capabilities.getMaxAnisotropy();
    return await loadRemoteModel(modelData, anisotropy);
  } catch (error) {
    renderer.dispose();
    throw error;
  }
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
  const renderer = createRenderer(canvas);
  const remote = await loadModel(modelData, renderer);
  const world = new Scene();
  world.add(remote.handset);
  const camera = new PerspectiveCamera(FIELD_OF_VIEW, 1, 0.1, 50);
  camera.position.z = CAMERA_DISTANCE;

  const motion = createMotion(remote);
  const pointer = createPointer({
    canvas,
    tooltip,
    camera,
    remote,
    motion,
    isOpen: () => readState().open,
    onKeyPress,
    onMiss,
    onChange: wake,
  });
  const zapper = createZapper(zapLayer, readZapAim);

  const size = { width: 0, height: 0, unitsPerPixel: 0 };
  let hovered = false;
  let focusedKey = null;
  let cursorShown = true;
  let animation = 0;
  let lastFrameAt = null;

  function toScreen(point) {
    const { x, y } = point.project(camera);
    return {
      x: ((x + 1) / 2) * size.width,
      y: ((1 - y) / 2) * size.height,
    };
  }

  function readZapAim() {
    const { handset, nose, middle } = remote;
    const start = toScreen(handset.localToWorld(nose.clone()));
    const center = toScreen(handset.localToWorld(middle.clone()));
    const across = start.x - center.x;
    const down = start.y - center.y;
    return {
      x: start.x,
      y: start.y,
      angle: Math.atan2(down, across),
      reach: Math.hypot(across, down),
    };
  }

  function placeFocusRing() {
    const mesh = remote.keys.get(focusedKey)?.mesh;
    focusRing.hidden = !mesh || !readState().open;
    if (focusRing.hidden) return;

    const { min, max } = mesh.geometry.boundingBox;
    const corners = [
      new Vector3(min.x, max.y, min.z),
      new Vector3(min.x, max.y, max.z),
      new Vector3(max.x, max.y, min.z),
      new Vector3(max.x, max.y, max.z),
    ].map((corner) => toScreen(mesh.localToWorld(corner)));
    const across = corners.map((corner) => corner.x);
    const down = corners.map((corner) => corner.y);
    const left = Math.min(...across);
    const top = Math.min(...down);
    Object.assign(focusRing.style, {
      left: `${left}px`,
      top: `${top}px`,
      width: `${Math.max(...across) - left}px`,
      height: `${Math.max(...down) - top}px`,
    });
  }

  function drawFrame(now) {
    const sinceLastFrame = (now - (lastFrameAt ?? now)) / 1000;
    const { open, reducedMotion } = readState();
    const moving = motion.advance(Math.min(LONGEST_FRAME, sinceLastFrame), {
      open,
      reducedMotion,
      hovered,
      litKeys: [pointer.readHoveredKey(), focusedKey],
    });
    motion.placeHandset(now, size);
    renderer.render(world, camera);
    placeFocusRing();
    zapper.follow();
    lastFrameAt = moving ? now : null;
    animation = moving ? requestAnimationFrame(drawFrame) : 0;
  }

  function wake() {
    animation ||= requestAnimationFrame(drawFrame);
  }

  function refresh() {
    const state = readState();
    if (!state.open) tooltip.hidden = true;
    remote.showOnDisplay(displayContent(state, cursorShown));
    wake();
  }

  function fitToCanvas() {
    size.width = canvas.clientWidth;
    size.height = canvas.clientHeight;
    size.unitsPerPixel = VIEW_HEIGHT / size.height;
    renderer.setSize(size.width, size.height, false);
    camera.aspect = size.width / size.height;
    camera.updateProjectionMatrix();
    wake();
  }

  const sizeObserver = new ResizeObserver(fitToCanvas);
  sizeObserver.observe(canvas);
  fitToCanvas();
  refresh();

  return {
    refresh,
    aimAt: pointer.aimAt,
    blinkCursor() {
      cursorShown = !cursorShown;
      refresh();
    },
    sendSignal({ key, zap = true } = {}) {
      motion.flashLamps();
      motion.tapKey(key);
      if (zap && !readState().reducedMotion) zapper.fire();
      wake();
    },
    focusKey(key) {
      focusedKey = key;
      wake();
    },
    setHovered(isHovered) {
      hovered = isHovered;
      wake();
    },
    nudge() {
      const { open, reducedMotion } = readState();
      if (open || hovered || reducedMotion) return;
      motion.nudge();
      wake();
    },
    dispose() {
      cancelAnimationFrame(animation);
      zapper.stop();
      sizeObserver.disconnect();
      pointer.stop();
      remote.dispose();
      renderer.dispose();
    },
  };
}
