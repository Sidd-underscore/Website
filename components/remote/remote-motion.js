const MODEL_LENGTH = 0.205;
const NUDGE_TIME = 700;
const LAMP_FADE_SPEED = 3.5;

function clamp(value, smallest, largest) {
  return Math.min(largest, Math.max(smallest, value));
}

function mix(from, to, share) {
  return from + (to - from) * share;
}

function smooth(share) {
  return share * share * (3 - 2 * share);
}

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

export function createMotion({ handset, lamps, keys }) {
  const current = { held: 0, lift: 0, tiltX: 0, tiltY: 0 };
  const aim = { x: 0, y: 0 };
  let lampGlow = 0;
  let nudgedAt = null;
  let moving = false;

  function ease(values, name, target, { seconds, speed, tolerance = 0.002 }) {
    const share = 1 - Math.exp(-seconds * speed);
    const next = mix(values[name], target, share);
    values[name] = Math.abs(next - target) < tolerance ? target : next;
    moving ||= values[name] !== target;
  }

  function advanceHandset(seconds, { open, hovered, reducedMotion }) {
    const held = open ? 1 : 0;
    const lift = hovered && !open ? 1 : 0;
    if (reducedMotion) {
      Object.assign(current, { held, lift });
    } else {
      ease(current, "held", held, { seconds, speed: 7, tolerance: 0.001 });
      ease(current, "lift", lift, { seconds, speed: 12 });
    }

    const tilt = { seconds, speed: 6, tolerance: 0.0005 };
    ease(current, "tiltX", reducedMotion ? 0 : aim.y, tilt);
    ease(current, "tiltY", reducedMotion ? 0 : aim.x, tilt);
  }

  function advanceLamps(seconds) {
    lampGlow = Math.max(0, lampGlow - seconds * LAMP_FADE_SPEED);
    for (const lamp of lamps) {
      const { emittedLight } = lamp.material.uniforms;
      emittedLight.value.set(lampGlow * 0.9, lampGlow * 0.12, 0);
    }
  }

  function advanceKeys(seconds, litKeys) {
    for (const [name, key] of keys) {
      const glow = litKeys.includes(name) ? 1 : 0;
      ease(key, "pressed", key.pressTarget, { seconds, speed: 30 });
      ease(key, "glow", glow, { seconds, speed: 18 });
      key.mesh.position.y = key.restingHeight - key.pressed * key.travel;
      key.mesh.material.uniforms.glow.value = key.glow;
    }
  }

  function readWiggle(now) {
    if (nudgedAt === null) return 0;
    const progress = (now - nudgedAt) / NUDGE_TIME;
    if (progress >= 1) {
      nudgedAt = null;
      return 0;
    }
    return Math.sin(progress * Math.PI * 6) * 0.12 * (1 - progress);
  }

  return {
    advance(seconds, { litKeys, ...state }) {
      moving = lampGlow > 0 || nudgedAt !== null;
      advanceHandset(seconds, state);
      advanceLamps(seconds);
      advanceKeys(seconds, litKeys);
      return moving;
    },
    placeHandset(now, { width, height, unitsPerPixel }) {
      const parked = parkedPose(width, height, current.lift);
      const held = heldPose(height);
      const share = smooth(current.held);
      const between = (name) => mix(parked[name], held[name], share);

      handset.position.set(
        between("x") * unitsPerPixel,
        between("y") * unitsPerPixel,
        0,
      );
      handset.scale.setScalar(
        (between("length") * unitsPerPixel) / MODEL_LENGTH,
      );
      handset.rotation.set(
        between("turnX") + current.tiltX,
        between("turnY") + current.tiltY,
        between("turnZ") + readWiggle(now),
      );
    },
    aimAt(x, y) {
      Object.assign(aim, { x, y });
    },
    flashLamps() {
      lampGlow = 1;
    },
    tapKey(name) {
      const key = keys.get(name);
      if (key && key.pressTarget === 0) key.pressed = 1;
    },
    nudge() {
      nudgedAt = performance.now();
    },
  };
}
