import { spriteStyle } from "@/components/ui/sprite";
import { SPRITE } from "@/lib/sprite";

const STEPS = [
  { name: "zap-1", ms: 70, root: [3.94, 0.81], tip: [0.28, 13.73] },
  { name: "zap-2", ms: 80, root: [7.64, 0.81], tip: [0.42, 28.27] },
  { name: "zap-3", ms: 110, root: [9.37, 0.81], tip: [0.47, 39.58] },
].map((step) => ({
  ...step,
  axis: Math.atan2(step.tip[1] - step.root[1], step.tip[0] - step.root[0]),
}));

const BURST = [
  { turn: 0.05, along: -5, across: 0, size: 1.65, flip: false },
  { turn: -0.85, along: -3, across: -5, size: 1.05, flip: true },
  { turn: 0.8, along: -4, across: 5, size: 0.9, flip: false },
];

const WOBBLE = 0.2;

function makeZap() {
  const zap = document.createElement("span");
  Object.assign(zap.style, {
    position: "absolute",
    left: "0",
    top: "0",
    transformOrigin: "0 0",
  });
  zap.hidden = true;
  return zap;
}

function stepAt(elapsed) {
  let left = elapsed;
  for (const step of STEPS) {
    if (left < step.ms) return step;
    left -= step.ms;
  }
  return null;
}

function place(zaps, step, wobbles, { x, y, angle, reach }) {
  const scale = Math.min(1.75, Math.max(0.9, reach / 150));
  const [, , width, height] = SPRITE[step.name];
  const out = [Math.cos(angle), Math.sin(angle)];
  const side = [-out[1], out[0]];
  BURST.forEach((burst, index) => {
    const zap = zaps[index];
    const k = scale * burst.size;
    const axis = burst.flip ? Math.PI - step.axis : step.axis;
    const left = x + (out[0] * burst.along + side[0] * burst.across) * scale;
    const top = y + (out[1] * burst.along + side[1] * burst.across) * scale;
    Object.assign(
      zap.style,
      spriteStyle(step.name, `${width * k}px`, `${height * k}px`),
    );
    zap.style.transform = [
      `translate(${left}px, ${top}px)`,
      `rotate(${angle + burst.turn + wobbles[index] - axis}rad)`,
      `scaleX(${burst.flip ? -1 : 1})`,
      `translate(${-step.root[0] * k}px, ${-step.root[1] * k}px)`,
    ].join(" ");
    zap.hidden = false;
  });
}

export function createZapper(host, aim) {
  const live = new Set();
  let raf = 0;

  function end(burst) {
    for (const zap of burst.zaps) zap.remove();
    live.delete(burst);
  }

  function follow() {
    if (!live.size) return;
    const where = aim();
    for (const burst of live) {
      if (where) place(burst.zaps, burst.step, burst.wobbles, where);
      else for (const zap of burst.zaps) zap.hidden = true;
    }
  }

  function frame(now) {
    for (const burst of live) {
      burst.step = stepAt(now - burst.start);
      if (!burst.step) end(burst);
    }
    follow();
    raf = live.size ? requestAnimationFrame(frame) : 0;
  }

  function fire() {
    const zaps = BURST.map(makeZap);
    host.append(...zaps);
    live.add({
      zaps,
      start: performance.now(),
      step: STEPS[0],
      wobbles: BURST.map(() => (Math.random() * 2 - 1) * WOBBLE),
    });
    follow();
    raf ||= requestAnimationFrame(frame);
  }

  function stop() {
    cancelAnimationFrame(raf);
    raf = 0;
    for (const burst of live) end(burst);
  }

  return { fire, follow, stop };
}
