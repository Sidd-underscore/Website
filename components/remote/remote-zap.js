import { spriteStyle } from "@/components/ui/sprite";
import { SPRITES } from "@/lib/sprites";

const FRAMES = [
  {
    sprite: "zap-1",
    duration: 70,
    root: { x: 3.94, y: 0.81 },
    tip: { x: 0.28, y: 13.73 },
  },
  {
    sprite: "zap-2",
    duration: 80,
    root: { x: 7.64, y: 0.81 },
    tip: { x: 0.42, y: 28.27 },
  },
  {
    sprite: "zap-3",
    duration: 110,
    root: { x: 9.37, y: 0.81 },
    tip: { x: 0.47, y: 39.58 },
  },
];

const BOLTS = [
  { turn: 0.05, along: -5, across: 0, size: 1.65, flipped: false },
  { turn: -0.85, along: -3, across: -5, size: 1.05, flipped: true },
  { turn: 0.8, along: -4, across: 5, size: 0.9, flipped: false },
];

const LARGEST_WOBBLE = 0.2;
const REACH_AT_FULL_SIZE = 150;

function createBoltElement() {
  const element = document.createElement("span");
  Object.assign(element.style, {
    position: "absolute",
    left: "0",
    top: "0",
    transformOrigin: "0 0",
  });
  return element;
}

function frameAt(elapsed) {
  let remaining = elapsed;
  for (const frame of FRAMES) {
    if (remaining < frame.duration) return frame;
    remaining -= frame.duration;
  }
  return null;
}

function drawnAngle({ root, tip }, flipped) {
  const angle = Math.atan2(tip.y - root.y, tip.x - root.x);
  return flipped ? Math.PI - angle : angle;
}

function placeBolt(element, { bolt, wobble, frame, aim }) {
  const { turn, along, across, size, flipped } = bolt;
  const { sprite, root } = frame;
  const { width, height } = SPRITES[sprite];

  const scale = Math.min(1.75, Math.max(0.9, aim.reach / REACH_AT_FULL_SIZE));
  const boltScale = scale * size;
  const cosine = Math.cos(aim.angle);
  const sine = Math.sin(aim.angle);
  const left = aim.x + (cosine * along - sine * across) * scale;
  const top = aim.y + (sine * along + cosine * across) * scale;
  const rotation = aim.angle + turn + wobble - drawnAngle(frame, flipped);

  Object.assign(
    element.style,
    spriteStyle(sprite, `${width * boltScale}px`, `${height * boltScale}px`),
  );
  element.style.transform = [
    `translate(${left}px, ${top}px)`,
    `rotate(${rotation}rad)`,
    `scaleX(${flipped ? -1 : 1})`,
    `translate(${-root.x * boltScale}px, ${-root.y * boltScale}px)`,
  ].join(" ");
}

export function createZapper(layer, readAim) {
  const zaps = new Set();
  let animation = 0;

  function remove(zap) {
    for (const element of zap.elements) element.remove();
    zaps.delete(zap);
  }

  function follow() {
    if (zaps.size === 0) return;
    const aim = readAim();
    for (const { elements, wobbles, frame } of zaps) {
      BOLTS.forEach((bolt, index) => {
        const wobble = wobbles[index];
        placeBolt(elements[index], { bolt, wobble, frame, aim });
      });
    }
  }

  function advance(now) {
    for (const zap of zaps) {
      zap.frame = frameAt(now - zap.startedAt);
      if (!zap.frame) remove(zap);
    }
    follow();
    animation = zaps.size > 0 ? requestAnimationFrame(advance) : 0;
  }

  function fire() {
    const elements = BOLTS.map(createBoltElement);
    layer.append(...elements);
    zaps.add({
      elements,
      startedAt: performance.now(),
      frame: FRAMES[0],
      wobbles: BOLTS.map(() => (Math.random() * 2 - 1) * LARGEST_WOBBLE),
    });
    follow();
    animation ||= requestAnimationFrame(advance);
  }

  function stop() {
    cancelAnimationFrame(animation);
    animation = 0;
    for (const zap of zaps) remove(zap);
  }

  return { fire, follow, stop };
}
