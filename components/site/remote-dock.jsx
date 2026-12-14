"use client";

import NextLink from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { PixelIcon } from "@/components/ui/pixel-icon";
import { useReducedMotion, useSite } from "@/components/site/state";
import { BADGE_PAGES, FIXED_PAGES } from "@/data/pages";

/*
  The remote: a little silver handset (public/models/remote.glb, modelled in
  Blender) parked in the bottom-right corner. Clicking it lifts it up to face
  you; its keys are the real controls, and the directory floats beside it as
  a Windows 98 window. three.js loads after the page does, so the corner is
  empty for a moment on a cold visit. Keyboard users get the same keys as
  hidden buttons; focusing one lights its key on the model.
*/

const MODEL_URL = "/models/remote.glb";

// What each key on the model is called, says and does.
const COLOR_KEYS = Object.fromEntries(
  BADGE_PAGES.map((badge) => [`key_${badge.key}`, badge]),
);

const KEY_ORDER = [
  "key_power",
  ...BADGE_PAGES.map((badge) => `key_${badge.key}`),
  "key_1",
  "key_2",
  "key_3",
  "key_4",
  "key_5",
  "key_6",
  "key_7",
  "key_8",
  "key_9",
  "key_clr",
  "key_0",
  "key_home",
  "key_up",
  "key_down",
];

function keyInfo(name) {
  const digit = /^key_(\d)$/.exec(name)?.[1];
  if (digit) return { label: digit, tip: digit };
  if (COLOR_KEYS[name]) {
    const badge = COLOR_KEYS[name];
    return { label: "", tip: `${badge.label}, page ${badge.number}` };
  }
  switch (name) {
    case "key_power":
      return { icon: "power", tip: "Put the remote down" };
    case "key_home":
      return { label: "100", tip: "Index, page 100" };
    case "key_clr":
      return { label: "CLR", tip: "Clear the number" };
    case "key_up":
      return { label: "P +", tip: "Next page" };
    case "key_down":
      return { label: "P -", tip: "Previous page" };
    default:
      return { label: "", tip: "" };
  }
}

/*
  Windows 98 shading. Every face takes one of the bevel tones by which way
  it faces, lit from the top left of the screen whatever angle the handset
  is held at: facing the light is white, the face is the colour itself,
  sides catching some light are a step lighter, faces turned away go to
  the shadow grey and the far sides to near black. On silver (#c0c0c0)
  that gives exactly #ffffff, #c0c0c0, #dfdfdf, #808080 and a dark edge.
*/
const WIN98_VERTEX = `
  varying vec3 vNormal;
  void main() {
    vNormal = normal;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;
const WIN98_FRAGMENT = `
  uniform vec3 uColor;
  uniform vec3 uLight;
  uniform float uGlow;
  uniform vec3 uEmit;
  varying vec3 vNormal;
  void main() {
    float d = dot(normalize(vNormal), uLight);
    float k = d > 0.78 ? 1.33 : d > 0.6 ? 1.0 : d > 0.3 ? 1.16 : d > -0.05 ? 0.667 : 0.14;
    vec3 colour = clamp(uColor * k, 0.0, 1.0);
    colour = mix(colour, vec3(1.0), uGlow * 0.18) + uEmit;
    gl_FragColor = vec4(clamp(colour, 0.0, 1.0), 1.0);
  }
`;

const PAGE_NUMBERS = FIXED_PAGES.map((page) => page.number);

/** The page P+ or P- tunes to from `current`, wrapping round the dial. */
function stepPage(current, direction) {
  if (direction > 0) {
    return PAGE_NUMBERS.find((n) => n > current) ?? PAGE_NUMBERS[0];
  }
  return (
    [...PAGE_NUMBERS].reverse().find((n) => n < current) ??
    PAGE_NUMBERS[PAGE_NUMBERS.length - 1]
  );
}

/** How big the remote's corner is, from the window's size. */
function dockSize() {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  let h = Math.min(620, vh - 96);
  let w = Math.round(Math.min(280, Math.max(170, h * 0.4)));
  if (vw < 640) {
    w = Math.round(Math.min(w, vw * 0.46));
    h = Math.min(h, Math.round(w / 0.4));
  }
  return { w, h: Math.round(h) };
}

const ease = (current, target, dt, speed) =>
  current + (target - current) * (1 - Math.exp(-dt * speed));

export function RemoteDock({
  directory,
  entry,
  searching,
  currentNumber,
  open,
  onOpenChange,
  onDigit,
  onClear,
  onJump,
}) {
  const { keys, toggleKeys } = useSite();
  const reducedMotion = useReducedMotion();
  const [size, setSize] = useState({ w: 220, h: 560 });
  const [status, setStatus] = useState("loading");
  const [tip, setTip] = useState(null);

  const dockRef = useRef(null);
  const canvasRef = useRef(null);
  const buttonRef = useRef(null);
  const keypadRef = useRef(null);
  // The three.js side reads everything through here, so it never needs to
  // be rebuilt when React state moves.
  const scene = useRef({});
  const live = useRef({});
  // Declared first, so the effects below always read this render's values.
  useEffect(() => {
    live.current = {
      open,
      entry,
      searching,
      currentNumber,
      reducedMotion,
      directory,
    };
  });

  const close = useCallback(
    (refocus) => {
      onOpenChange(false);
      setTip(null);
      if (refocus) buttonRef.current?.focus();
    },
    [onOpenChange],
  );

  // A key on the remote, pressed by mouse, finger or hidden button.
  const press = useCallback(
    (name) => {
      scene.current.pulse?.(name);
      const digit = /^key_(\d)$/.exec(name)?.[1];
      if (digit) return onDigit(digit);
      if (COLOR_KEYS[name]) return onJump(String(COLOR_KEYS[name].number));
      switch (name) {
        case "key_power":
          return close(true);
        case "key_home":
          return onJump("100");
        case "key_clr":
          return onClear();
        case "key_up":
        case "key_down":
          return onJump(
            String(
              stepPage(live.current.currentNumber, name === "key_up" ? 1 : -1),
            ),
          );
      }
    },
    [close, onClear, onDigit, onJump],
  );
  const pressRef = useRef(press);
  useEffect(() => {
    pressRef.current = press;
  }, [press]);

  useEffect(() => {
    const update = () => setSize(dockSize());
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  /* ---------------------------------------------------------------- three */
  useEffect(() => {
    let cancelled = false;
    let cleanup = () => {};

    async function start() {
      const THREE = await import("three");
      const { GLTFLoader } = await import("three/addons/loaders/GLTFLoader.js");
      if (cancelled) return;

      const canvas = canvasRef.current;
      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({
          canvas,
          alpha: true,
          antialias: true,
        });
      } catch {
        setStatus("failed");
        return;
      }
      // Full screen resolution, capped at 2x to keep big screens cheap.
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setClearColor(0x000000, 0);

      const camera = new THREE.PerspectiveCamera(22, 1, 0.1, 50);
      camera.position.set(0, 0, 10);
      const world = new THREE.Scene();

      const fontFamily =
        getComputedStyle(document.documentElement)
          .getPropertyValue("--font-vt323")
          .trim() || "monospace";
      await document.fonts.load(`32px ${fontFamily}`).catch(() => {});

      let gltf;
      try {
        gltf = await new GLTFLoader().loadAsync(MODEL_URL);
      } catch {
        if (!cancelled) setStatus("failed");
        renderer.dispose();
        return;
      }
      if (cancelled) {
        renderer.dispose();
        return;
      }

      // pose: where the handset sits; model: the handset turned upright,
      // front end up and keys toward you.
      const pose = new THREE.Group();
      const model = gltf.scene;
      model.rotation.x = Math.PI / 2;
      pose.add(model);
      world.add(pose);

      const disposables = [];
      const keyMeshes = new Map();
      const hitTargets = [];
      let lcd = null;
      const indicators = [];
      const decalHosts = [];
      // The light, in the handset's own frame: up and left on the screen
      // (-x, -z) and out toward you (+y).
      const light = new THREE.Vector3(-1, 1.4, -1).normalize();

      model.traverse((object) => {
        if (!object.isMesh) return;
        if (object.name === "lcd") {
          lcd = object;
          return;
        }
        const colour = object.material.color.clone().convertLinearToSRGB();
        object.material.dispose();
        object.material = new THREE.ShaderMaterial({
          vertexShader: WIN98_VERTEX,
          fragmentShader: WIN98_FRAGMENT,
          uniforms: {
            uColor: { value: new THREE.Vector3(colour.r, colour.g, colour.b) },
            uLight: { value: light },
            uGlow: { value: 0 },
            uEmit: { value: new THREE.Vector3() },
          },
        });
        if (object.name === "ir" || object.name === "led")
          indicators.push(object);
        if (object.name.startsWith("status_")) {
          decalHosts.push(object);
        }
        if (object.name.startsWith("key_")) {
          object.geometry.computeBoundingBox();
          const box = object.geometry.boundingBox;
          keyMeshes.set(object.name, {
            mesh: object,
            rest: object.position.y,
            travel: Math.min(0.0016, (box.max.y - box.min.y) * 0.55),
            press: 0,
            target: 0,
            glow: 0,
          });
          hitTargets.push(object);
        }
      });

      // Printed text on the title bar and status bar.
      const PRINTS = {
        status_l: { text: "Ready", ink: "#000000", from: 0.06, to: 1 },
      };
      for (const host of decalHosts) {
        const print = PRINTS[host.name];
        if (!print) continue;
        host.geometry.computeBoundingBox();
        const box = host.geometry.boundingBox;
        const w = (box.max.x - box.min.x) * (print.to - print.from);
        const d = box.max.z - box.min.z;
        const canvas2d = document.createElement("canvas");
        canvas2d.width = 512;
        canvas2d.height = Math.round((512 * d) / w);
        const ctx = canvas2d.getContext("2d");
        ctx.fillStyle = print.ink;
        // As tall as the strip allows, then shrunk to fit its width.
        let size = Math.round(canvas2d.height * 0.95);
        ctx.font = `${size}px ${fontFamily}`;
        const fit = ctx.measureText(print.text).width;
        if (fit > canvas2d.width) {
          size = Math.floor((size * canvas2d.width) / fit);
          ctx.font = `${size}px ${fontFamily}`;
        }
        ctx.textBaseline = "middle";
        ctx.fillText(print.text, 0, canvas2d.height * 0.54);
        const texture = new THREE.CanvasTexture(canvas2d);
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
        const geometry = new THREE.PlaneGeometry(w, d * 0.9);
        geometry.rotateX(-Math.PI / 2);
        const material = new THREE.MeshBasicMaterial({
          map: texture,
          transparent: true,
          depthWrite: false,
        });
        const decal = new THREE.Mesh(geometry, material);
        decal.position.set(
          box.min.x + (box.max.x - box.min.x) * print.from + w / 2,
          box.max.y + 0.00006,
          (box.min.z + box.max.z) / 2,
        );
        host.add(decal);
        disposables.push(texture, geometry, material);
      }

      // Each key's legend, printed on a decal laid over its top.
      for (const [name, key] of keyMeshes) {
        const info = keyInfo(name);
        if (!info.label && !info.icon) continue;
        key.mesh.geometry.computeBoundingBox();
        const box = key.mesh.geometry.boundingBox;
        const w = box.max.x - box.min.x;
        const d = box.max.z - box.min.z;
        const px = 256;
        const label = document.createElement("canvas");
        label.width = px;
        label.height = Math.round((px * d) / w);
        const ctx = label.getContext("2d");
        ctx.fillStyle = "#000000";
        ctx.strokeStyle = "#000000";
        if (info.icon === "power") {
          // The power symbol in white on the red key, square-ended like
          // Windows' own glyphs.
          const h = label.height;
          const u = h / 9;
          const cx = px / 2;
          ctx.strokeStyle = "#ffffff";
          ctx.lineWidth = u * 1.1;
          ctx.lineCap = "square";
          ctx.beginPath();
          ctx.arc(
            cx,
            h / 2 + u * 0.4,
            u * 2.6,
            -Math.PI / 2 + 0.75,
            (3 * Math.PI) / 2 - 0.75,
          );
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(cx, h / 2 - u * 3);
          ctx.lineTo(cx, h / 2 - u * 0.2);
          ctx.stroke();
        } else {
          // VT323 is a hairline face; a light stroke gives it the weight
          // of a printed key legend.
          const height = Math.min(
            label.height * (info.label.length > 1 ? 0.9 : 1.15),
            (px * 1.5) / info.label.length,
          );
          ctx.font = `${Math.round(height)}px ${fontFamily}`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.lineWidth = height * 0.03;
          ctx.lineJoin = "round";
          ctx.strokeText(info.label, px / 2, label.height / 2 + height * 0.04);
          ctx.fillText(info.label, px / 2, label.height / 2 + height * 0.04);
        }
        const texture = new THREE.CanvasTexture(label);
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
        const geometry = new THREE.PlaneGeometry(w * 0.86, d * 0.86);
        geometry.rotateX(-Math.PI / 2);
        const material = new THREE.MeshBasicMaterial({
          map: texture,
          transparent: true,
          depthWrite: false,
        });
        const decal = new THREE.Mesh(geometry, material);
        decal.position.y = box.max.y + 0.00008;
        decal.name = name;
        key.mesh.add(decal);
        hitTargets.push(decal);
        disposables.push(texture, geometry, material);
      }

      // The readout: yellow on black, like a teletext page number.
      const lcdCanvas = document.createElement("canvas");
      // Drawn at 2x so the readout stays sharp when the remote is in hand.
      lcdCanvas.width = 640;
      lcdCanvas.height = 256;
      const lcdTexture = new THREE.CanvasTexture(lcdCanvas);
      lcdTexture.flipY = false;
      lcdTexture.colorSpace = THREE.SRGBColorSpace;
      lcdTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();
      disposables.push(lcdTexture);
      if (lcd) {
        lcd.material = new THREE.MeshBasicMaterial({ map: lcdTexture });
        disposables.push(lcd.material);
      }
      let blinkOn = true;
      function drawLcd() {
        const { entry, searching, currentNumber, directory } = live.current;
        const ctx = lcdCanvas.getContext("2d");
        ctx.setTransform(2, 0, 0, 2, 0, 0);
        ctx.fillStyle = "#000000";
        ctx.fillRect(0, 0, 320, 128);
        ctx.textBaseline = "alphabetic";
        ctx.textAlign = "left";
        let big;
        let small;
        let colour = "#ffe121";
        if (entry && entry.length < 3) {
          big =
            "P" + entry + (blinkOn ? "_" : " ") + "_".repeat(2 - entry.length);
          small = "TUNING";
        } else if (searching !== null) {
          big = "P" + String(searching).padStart(3, "0");
          small = "SEARCHING";
          colour = "#00d7ff";
        } else {
          big = "P" + String(currentNumber).padStart(3, "0");
          small = (
            directory.find((page) => page.number === currentNumber)?.title ??
            "NO SIGNAL"
          ).toUpperCase();
        }
        ctx.fillStyle = colour;
        ctx.font = `84px ${fontFamily}`;
        ctx.fillText(big, 16, 74);
        ctx.fillStyle = "#ffffff";
        ctx.font = `44px ${fontFamily}`;
        ctx.fillText(small.slice(0, 13), 18, 116);
        lcdTexture.needsUpdate = true;
      }
      drawLcd();

      /* ----------------------------------------------------------- motion */
      const raycaster = new THREE.Raycaster();
      const ndc = new THREE.Vector2();
      const state = {
        t: 0,
        lift: 0,
        hovered: false,
        tiltX: 0,
        tiltY: 0,
        aimX: 0,
        aimY: 0,
        irGlow: 0,
        nudgeAt: -1,
        hoverKey: null,
        focusKey: null,
        width: 1,
        height: 1,
      };
      let running = false;
      let last = 0;
      let raf = 0;

      function resize() {
        const w = canvas.clientWidth || 1;
        const h = canvas.clientHeight || 1;
        state.width = w;
        state.height = h;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      }

      // Where the handset sits, in canvas pixels from the middle, and how
      // long it is, for parked (0) and in hand (1).
      function placeAt(t, now) {
        const { width: w, height: h } = state;
        const unit =
          (2 * camera.position.z * Math.tan((22 * Math.PI) / 360)) / h;
        const parkedLength = Math.min(150, h * 0.3);
        const parked = {
          x: w / 2 - parkedLength * 0.36,
          y: -h / 2 + parkedLength * 0.56,
          length: parkedLength * (1 + state.lift * 0.06),
          rx: -0.55 + state.lift * 0.25,
          ry: -0.45 + state.lift * 0.15,
          rz: 0.32 - state.lift * 0.08,
        };
        const held = {
          x: 0,
          y: h * 0.01,
          length: h * 0.88,
          rx: -0.1,
          ry: 0.18,
          rz: 0,
        };
        const k = t * t * (3 - 2 * t);
        const mix = (a, b) => a + (b - a) * k;
        let rz = mix(parked.rz, held.rz);
        if (state.nudgeAt >= 0) {
          const age = (now - state.nudgeAt) / 700;
          if (age >= 1) state.nudgeAt = -1;
          else rz += Math.sin(age * Math.PI * 6) * 0.12 * (1 - age);
        }
        pose.position.set(
          mix(parked.x, held.x) * unit,
          mix(parked.y, held.y) * unit,
          0,
        );
        pose.scale.setScalar((mix(parked.length, held.length) * unit) / 0.205);
        pose.rotation.set(
          mix(parked.rx, held.rx) + state.tiltX,
          mix(parked.ry, held.ry) + state.tiltY,
          rz,
        );
      }

      function frame(now) {
        const dt = Math.min(0.05, (now - (last || now)) / 1000);
        last = now;
        const { open, reducedMotion } = live.current;
        const target = open ? 1 : 0;
        state.t = reducedMotion ? target : ease(state.t, target, dt, 7);
        if (Math.abs(state.t - target) < 0.001) state.t = target;
        const liftTarget = state.hovered && !open ? 1 : 0;
        state.lift = reducedMotion
          ? liftTarget
          : ease(state.lift, liftTarget, dt, 12);
        const aimX = reducedMotion ? 0 : state.aimX;
        const aimY = reducedMotion ? 0 : state.aimY;
        state.tiltX = ease(state.tiltX, aimY, dt, 6);
        state.tiltY = ease(state.tiltY, aimX, dt, 6);
        state.irGlow = Math.max(0, state.irGlow - dt * 3.5);

        let moving =
          state.t !== target ||
          Math.abs(state.lift - liftTarget) > 0.002 ||
          Math.abs(state.tiltX - aimY) > 0.0005 ||
          Math.abs(state.tiltY - aimX) > 0.0005 ||
          state.irGlow > 0 ||
          state.nudgeAt >= 0;

        for (const [name, key] of keyMeshes) {
          key.press = ease(key.press, key.target, dt, 30);
          if (Math.abs(key.press - key.target) > 0.002) moving = true;
          else key.press = key.target;
          key.mesh.position.y = key.rest - key.press * key.travel;
          const lit = name === state.hoverKey || name === state.focusKey;
          const glowTarget = lit ? 1 : 0;
          key.glow = ease(key.glow, glowTarget, dt, 18);
          if (Math.abs(key.glow - glowTarget) > 0.002) moving = true;
          else key.glow = glowTarget;
          key.mesh.material.uniforms.uGlow.value = key.glow;
        }
        for (const indicator of indicators) {
          indicator.material.uniforms.uEmit.value.set(
            state.irGlow * 0.9,
            state.irGlow * 0.12,
            0,
          );
        }

        placeAt(state.t, now);
        renderer.render(world, camera);
        if (moving) raf = requestAnimationFrame(frame);
        else {
          running = false;
          last = 0;
        }
      }

      function kick() {
        if (running) return;
        running = true;
        raf = requestAnimationFrame(frame);
      }

      function pickKey(event) {
        const rect = canvas.getBoundingClientRect();
        ndc.set(
          ((event.clientX - rect.left) / rect.width) * 2 - 1,
          -((event.clientY - rect.top) / rect.height) * 2 + 1,
        );
        raycaster.setFromCamera(ndc, camera);
        const hits = raycaster.intersectObject(model, true);
        if (!hits.length) return { hit: false, key: null };
        const first = hits[0].object;
        const key = keyMeshes.has(first.name) ? first.name : null;
        return { hit: true, key };
      }

      function aimAt(event) {
        const rect = canvas.getBoundingClientRect();
        // A lean toward the cursor, kept small in hand so a key stays put
        // under the pointer that's aiming at it.
        const reach = live.current.open ? 0.06 : 0.3;
        state.aimX = ((event.clientX - rect.left) / rect.width - 0.5) * reach;
        state.aimY =
          ((event.clientY - rect.top) / rect.height - 0.5) * reach * 0.7;
      }

      let downKey = null;
      function onPointerMove(event) {
        if (!live.current.open) return;
        aimAt(event);
        const { key } = pickKey(event);
        if (key !== state.hoverKey) {
          state.hoverKey = key;
          canvas.style.cursor = key ? "pointer" : "default";
          const rect = dockRef.current.getBoundingClientRect();
          setTip(
            key
              ? {
                  text: keyInfo(key).tip,
                  x: event.clientX - rect.left,
                  y: event.clientY - rect.top,
                }
              : null,
          );
        } else if (key) {
          const rect = dockRef.current.getBoundingClientRect();
          setTip((tip) =>
            tip
              ? {
                  ...tip,
                  x: event.clientX - rect.left,
                  y: event.clientY - rect.top,
                }
              : tip,
          );
        }
        kick();
      }
      function onPointerDown(event) {
        if (!live.current.open) return;
        const { hit, key } = pickKey(event);
        if (!hit) {
          // Empty glass around the handset: put it down.
          scene.current.close?.();
          return;
        }
        if (!key) return;
        event.preventDefault();
        downKey = key;
        keyMeshes.get(key).target = 1;
        canvas.setPointerCapture?.(event.pointerId);
        kick();
      }
      function onPointerUp(event) {
        if (!downKey) return;
        const key = downKey;
        downKey = null;
        keyMeshes.get(key).target = 0;
        const { key: over } = pickKey(event);
        if (over === key) {
          state.irGlow = 1;
          pressRef.current(key);
        }
        kick();
      }
      function onPointerLeave() {
        state.hoverKey = null;
        state.aimX = 0;
        state.aimY = 0;
        setTip(null);
        kick();
      }

      canvas.addEventListener("pointermove", onPointerMove);
      canvas.addEventListener("pointerdown", onPointerDown);
      canvas.addEventListener("pointerup", onPointerUp);
      canvas.addEventListener("pointerleave", onPointerLeave);

      const observer = new ResizeObserver(() => {
        resize();
        kick();
      });
      observer.observe(canvas);
      resize();

      scene.current = {
        kick,
        redraw() {
          drawLcd();
          kick();
        },
        blink() {
          blinkOn = !blinkOn;
          drawLcd();
          kick();
        },
        // A key pressed some other way: dip it and flash the IR window.
        pulse(name) {
          const key = keyMeshes.get(name);
          state.irGlow = 1;
          if (key && key.target === 0) {
            key.press = 1;
          }
          kick();
        },
        focus(name) {
          state.focusKey = name;
          kick();
        },
        hover(on) {
          state.hovered = on;
          kick();
        },
        aim(event) {
          aimAt(event);
          kick();
        },
        nudge() {
          if (live.current.open || state.hovered || live.current.reducedMotion)
            return;
          state.nudgeAt = performance.now();
          kick();
        },
        close: () => close(false),
      };

      setStatus("ready");
      kick();

      cleanup = () => {
        cancelAnimationFrame(raf);
        observer.disconnect();
        canvas.removeEventListener("pointermove", onPointerMove);
        canvas.removeEventListener("pointerdown", onPointerDown);
        canvas.removeEventListener("pointerup", onPointerUp);
        canvas.removeEventListener("pointerleave", onPointerLeave);
        model.traverse((object) => {
          if (!object.isMesh) return;
          object.geometry.dispose();
          object.material.map?.dispose();
          object.material.dispose();
        });
        disposables.forEach((item) => item.dispose());
        renderer.dispose();
        scene.current = {};
      };
    }

    // Wait for the page to settle before fetching three.js and the model.
    const idle = window.requestIdleCallback ?? ((fn) => setTimeout(fn, 200));
    const cancelIdle = window.cancelIdleCallback ?? clearTimeout;
    const handle = idle(() => start(), { timeout: 1500 });
    return () => {
      cancelled = true;
      cancelIdle(handle);
      cleanup();
    };
  }, [close]);

  // Redraw the readout whenever what it shows changes.
  useEffect(() => {
    scene.current.redraw?.();
  }, [entry, searching, currentNumber, status]);

  // A jump sets the IR window glowing.
  useEffect(() => {
    if (searching !== null) scene.current.pulse?.(null);
  }, [searching]);

  // The cursor blinks while a number is half keyed in.
  useEffect(() => {
    if (!entry || entry.length >= 3) return;
    const id = setInterval(() => scene.current.blink?.(), 500);
    return () => clearInterval(id);
  }, [entry]);

  // Opening and closing animate on the model.
  useEffect(() => {
    scene.current.kick?.();
    if (!open) {
      scene.current.focus?.(null);
      return;
    }
    keypadRef.current
      ?.querySelector("[data-autofocus]")
      ?.focus({ preventScroll: true });
  }, [open]);

  // Every so often the parked remote wiggles, a nudge that it does something.
  useEffect(() => {
    if (status !== "ready") return;
    const first = setTimeout(() => scene.current.nudge?.(), 4000);
    const id = setInterval(() => scene.current.nudge?.(), 11000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, [status]);

  // Digits typed on the keyboard press the same keys on the model.
  useEffect(() => {
    if (!keys) return;
    function onKeyDown(event) {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (!/^[0-9]$/.test(event.key)) return;
      const target = event.target;
      if (
        target instanceof Element &&
        target.closest(
          "input, textarea, select, [contenteditable='true'], [contenteditable='']",
        )
      ) {
        return;
      }
      scene.current.pulse?.(`key_${event.key}`);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [keys]);

  // Escape or a click anywhere else puts the remote down.
  useEffect(() => {
    if (!open) return;
    function onPointerDown(event) {
      if (!dockRef.current?.contains(event.target)) close(false);
    }
    function onKeyDown(event) {
      if (event.key === "Escape") close(true);
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, close]);

  const pages = FIXED_PAGES.map((page) =>
    directory.find((item) => item.number === page.number),
  ).filter(Boolean);
  const blanks = 3 - entry.length;
  const failed = status === "failed";

  return (
    <div
      ref={dockRef}
      className="pointer-events-none fixed right-2 bottom-2 z-30 sm:right-4 sm:bottom-4"
      style={{ width: size.w, height: size.h }}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={cn(
          "absolute inset-0 size-full touch-none",
          open && !failed ? "pointer-events-auto" : "pointer-events-none",
          status === "ready" ? "opacity-100" : "opacity-0",
        )}
      />

      {/* The parked handset is this button; the model draws behind it. */}
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="remote"
        aria-label={open ? "Put the remote down" : "Pick up the remote"}
        onClick={() => onOpenChange(!open)}
        onPointerEnter={() => scene.current.hover?.(true)}
        onPointerLeave={() => scene.current.hover?.(false)}
        onPointerMove={(event) => scene.current.aim?.(event)}
        className={cn(
          "focus-visible:outline-yellow absolute right-0 bottom-0 focus-visible:outline-2 focus-visible:outline-dashed",
          open ? "pointer-events-none" : "pointer-events-auto",
          failed
            ? "win-button pixel flex h-[31px] w-[88px] items-center justify-center gap-x-[0.6ch]"
            : "h-[170px] w-[110px] cursor-pointer",
        )}
      >
        {failed ? (
          <>
            <PixelIcon name="keypad" />
            Remote
          </>
        ) : null}
      </button>

      {open ? (
        <div id="remote" role="group" aria-label="Remote">
          {/* The model's keys for the keyboard and screen readers. Focus one
              and its key lights up on the handset. */}
          {!failed ? (
            <div ref={keypadRef} className="sr-only">
              {KEY_ORDER.map((name) => (
                <button
                  key={name}
                  type="button"
                  data-autofocus={name === "key_1" ? true : undefined}
                  onFocus={() => scene.current.focus?.(name)}
                  onBlur={() => scene.current.focus?.(null)}
                  onClick={() => press(name)}
                >
                  {keyInfo(name).tip}
                </button>
              ))}
            </div>
          ) : null}

          {/* remote.exe: the handset's window, with the page directory in it.
              Minimise and close put the remote down; maximise is greyed out,
              as on a fixed-size Windows dialog. */}
          <section
            aria-labelledby="remote-directory-title"
            className={cn(
              "win win-raised remote-in pointer-events-auto absolute p-[2px]",
              failed
                ? "right-0 bottom-[calc(31px+8px)] w-[15rem]"
                : "top-[7%] right-[calc(100%+10px)] w-[13rem] max-w-[calc(100vw-100%-1.75rem)]",
            )}
          >
            <div className="pixel bg-blue text-paper flex items-center gap-x-[0.6ch] py-[2px] pr-[2px] pl-[0.5ch]">
              <PixelIcon name="keypad" className="shrink-0" />
              <h2
                id="remote-directory-title"
                className="min-w-0 flex-1 truncate"
              >
                REMOTE.EXE
              </h2>
              <span className="flex shrink-0 gap-[2px]">
                <button
                  type="button"
                  aria-label="Minimize, put the remote down"
                  onClick={() => close(true)}
                  className="win-button flex h-[1.05rem] w-[1.2rem] items-center justify-center text-[0.85em] leading-none"
                >
                  <span aria-hidden="true">_</span>
                </button>
                <span
                  aria-hidden="true"
                  className="win-raised text-win-shade flex h-[1.05rem] w-[1.2rem] items-center justify-center text-[0.85em] leading-none"
                >
                  □
                </span>
                <button
                  type="button"
                  onClick={() => close(true)}
                  className="win-button ml-[2px] flex h-[1.05rem] w-[1.2rem] items-center justify-center"
                >
                  <PixelIcon
                    name="close"
                    label="Close, put the remote down"
                    className="text-[0.8em]"
                  />
                </button>
              </span>
            </div>

            <p className="pixel text-ink mx-[3px] mt-[4px]">Directory:</p>

            <ul className="win-sunken bg-paper pixel mx-[3px] mt-[2px] p-[3px]">
              {pages.map((page) => {
                const here = page.number === currentNumber;
                return (
                  <li key={page.number}>
                    <NextLink
                      href={page.path}
                      aria-current={here ? "page" : undefined}
                      onClick={() => scene.current.pulse?.(null)}
                      className={cn(
                        "group flex gap-x-[1ch] px-[0.5ch]",
                        here
                          ? "bg-blue text-paper"
                          : "text-ink hover:bg-blue hover:text-paper focus-visible:bg-blue focus-visible:text-paper",
                      )}
                    >
                      <span
                        className={cn(
                          here
                            ? "text-yellow"
                            : "text-blue group-hover:text-paper group-focus-visible:text-paper",
                        )}
                      >
                        {page.number}
                      </span>
                      <span className="min-w-0 truncate">{page.title}</span>
                    </NextLink>
                  </li>
                );
              })}
            </ul>

            {failed ? (
              <div className="pixel mx-[3px] mt-[6px] grid grid-cols-3 gap-[6px]">
                {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((digit) => (
                  <button
                    key={digit}
                    type="button"
                    onClick={() => onDigit(digit)}
                    className="win-button py-[0.15em] text-center"
                  >
                    <span className="inline-block">{digit}</span>
                  </button>
                ))}
                <button
                  type="button"
                  onClick={onClear}
                  className="win-button col-span-2 py-[0.15em] text-center"
                >
                  <span className="inline-block">Clear</span>
                </button>
                <button
                  type="button"
                  onClick={() => onDigit("0")}
                  className="win-button py-[0.15em] text-center"
                >
                  <span className="inline-block">0</span>
                </button>
              </div>
            ) : null}

            <div className="pixel mx-[3px] mt-[6px] hidden items-center sm:flex">
              <button
                type="button"
                role="checkbox"
                aria-checked={keys}
                onClick={toggleKeys}
                className="flex cursor-pointer items-center gap-x-[0.8ch]"
              >
                <span
                  aria-hidden="true"
                  className="win-sunken bg-paper text-ink flex size-[0.85em] items-center justify-center"
                >
                  {keys ? (
                    <PixelIcon name="check" className="text-[0.75em]" />
                  ) : null}
                </span>
                Use keyboard to type
              </button>
            </div>

            <div className="pixel mt-[5px] flex gap-[2px]">
              <output
                aria-label="Number keyed in"
                className="win-sunken min-w-0 flex-1 px-[0.8ch]"
              >
                P{entry}
                {blanks > 0 ? (
                  <>
                    <span className="blink">_</span>
                    {"_".repeat(blanks - 1)}
                  </>
                ) : null}
              </output>
              <span className="win-sunken px-[0.8ch]">
                {searching !== null ? "TUNING" : `CH ${currentNumber}`}
              </span>
            </div>
          </section>
        </div>
      ) : null}

      {tip ? (
        <p
          aria-hidden="true"
          className="pixel bg-win-tip text-ink border-ink pointer-events-none absolute z-10 border px-[0.6ch] whitespace-nowrap"
          style={{ left: tip.x, top: tip.y + 22, translate: "-50% 0" }}
        >
          {tip.text}
        </p>
      ) : null}
    </div>
  );
}
