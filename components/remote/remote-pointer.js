import { Raycaster, Vector2 } from "three";
import { findKey } from "@/components/remote/remote-keys";

const TOOLTIP_DROP = 22;
const TILT_WHILE_HELD = 0.06;
const TILT_WHILE_PARKED = 0.3;
const TILT_UP_SHARE = 0.7;

export function createPointer({
  canvas,
  tooltip,
  camera,
  remote,
  motion,
  isOpen,
  onKeyPress,
  onMiss,
  onChange,
}) {
  const raycaster = new Raycaster();
  const listening = new AbortController();
  let hoveredKey = null;
  let pressedKey = null;

  function locate({ clientX, clientY }) {
    const bounds = canvas.getBoundingClientRect();
    const left = clientX - bounds.left;
    const top = clientY - bounds.top;
    return {
      left,
      top,
      shareAcross: left / bounds.width,
      shareDown: top / bounds.height,
    };
  }

  function findTarget(event) {
    const { shareAcross, shareDown } = locate(event);
    const point = new Vector2(shareAcross * 2 - 1, 1 - shareDown * 2);
    raycaster.setFromCamera(point, camera);
    const [hit] = raycaster.intersectObject(remote.model, true);
    const name = hit?.object.name;
    return {
      isRemote: Boolean(hit),
      key: remote.keys.has(name) ? name : null,
    };
  }

  function aimAt(event) {
    const { shareAcross, shareDown } = locate(event);
    const reach = isOpen() ? TILT_WHILE_HELD : TILT_WHILE_PARKED;
    motion.aimAt(
      (shareAcross - 0.5) * reach,
      (shareDown - 0.5) * reach * TILT_UP_SHARE,
    );
    onChange();
  }

  function showTooltip(key, event) {
    tooltip.hidden = !key;
    if (!key) return;
    const { left, top } = locate(event);
    tooltip.textContent = findKey(key).description;
    tooltip.style.left = `${left}px`;
    tooltip.style.top = `${top + TOOLTIP_DROP}px`;
  }

  function onPointerMove(event) {
    if (!isOpen()) return;
    hoveredKey = findTarget(event).key;
    canvas.style.cursor = hoveredKey ? "pointer" : "default";
    showTooltip(hoveredKey, event);
    aimAt(event);
  }

  function onPointerDown(event) {
    if (!isOpen()) return;
    const { isRemote, key } = findTarget(event);
    if (!isRemote) onMiss();
    if (!key) return;
    event.preventDefault();
    canvas.setPointerCapture(event.pointerId);
    pressedKey = key;
    remote.keys.get(key).pressTarget = 1;
    onChange();
  }

  function onPointerUp(event) {
    if (!pressedKey) return;
    const key = pressedKey;
    pressedKey = null;
    remote.keys.get(key).pressTarget = 0;
    if (findTarget(event).key === key) onKeyPress(key);
    onChange();
  }

  function onPointerLeave() {
    hoveredKey = null;
    tooltip.hidden = true;
    motion.aimAt(0, 0);
    onChange();
  }

  const { signal } = listening;
  canvas.addEventListener("pointermove", onPointerMove, { signal });
  canvas.addEventListener("pointerdown", onPointerDown, { signal });
  canvas.addEventListener("pointerup", onPointerUp, { signal });
  canvas.addEventListener("pointerleave", onPointerLeave, { signal });

  return {
    aimAt,
    readHoveredKey: () => hoveredKey,
    stop: () => listening.abort(),
  };
}
