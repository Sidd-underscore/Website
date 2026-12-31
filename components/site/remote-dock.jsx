"use client";

import NextLink from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { CheckMark } from "@/components/ui/check-mark";
import { PixelIcon } from "@/components/ui/pixel-icon";
import { WIN_BUTTON, WinButton } from "@/components/ui/win-button";
import {
  TitleBar,
  TitleBox,
  WIN_PANEL,
  WinWell,
} from "@/components/ui/win-frame";
import { isTyping, useReducedMotion } from "@/components/site/state";
import { createZapper } from "@/components/site/remote-zap";
import { BADGE_PAGES, FIXED_PAGES } from "@/data/pages";

const MODEL_URL = "/models/remote.glb";

const COLOR_KEYS = Object.fromEntries(
  BADGE_PAGES.map((badge) => [`key_${badge.key}`, badge]),
);

const KEYPAD = [..."123456789", "Clear", "0"];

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
  }
}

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

function stepPage(current, direction) {
  if (direction > 0) {
    return PAGE_NUMBERS.find((n) => n > current) ?? PAGE_NUMBERS[0];
  }
  return (
    [...PAGE_NUMBERS].reverse().find((n) => n < current) ??
    PAGE_NUMBERS[PAGE_NUMBERS.length - 1]
  );
}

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

function parkedLength(dockHeight) {
  return Math.max(72, Math.min(150, dockHeight * 0.3));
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
  keyboardEnabled,
  onKeyboardToggle,
}) {
  const reducedMotion = useReducedMotion();
  const [size, setSize] = useState({ w: 220, h: 560 });
  const [status, setStatus] = useState("loading");
  const [tip, setTip] = useState(null);

  const dockRef = useRef(null);
  const canvasRef = useRef(null);
  const zapRef = useRef(null);
  const focusRingRef = useRef(null);
  const buttonRef = useRef(null);
  const keypadRef = useRef(null);

  const scene = useRef({});
  const live = useRef({});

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
      let nameplate = null;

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
        if (object.name === "status_l") nameplate = object;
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

      model.updateWorldMatrix(true, true);
      const body = new THREE.Box3().setFromObject(model);
      const middle = body.getCenter(new THREE.Vector3());
      const irMesh = indicators.find((object) => object.name === "ir");
      let nose = null;
      if (irMesh) {
        const ir = new THREE.Box3()
          .setFromObject(irMesh)
          .getCenter(new THREE.Vector3());
        const off = ir.clone().sub(middle);
        const axis = ["x", "y", "z"].reduce((best, name) =>
          Math.abs(off[name]) > Math.abs(off[best]) ? name : best,
        );
        nose = middle.clone();
        nose[axis] = off[axis] > 0 ? body.max[axis] : body.min[axis];
      }

      function printNameplate() {
        const text = "sidd.studio";
        const margin = 0.06;
        nameplate.geometry.computeBoundingBox();
        const box = nameplate.geometry.boundingBox;
        const w = (box.max.x - box.min.x) * (1 - margin);
        const d = box.max.z - box.min.z;
        const canvas2d = document.createElement("canvas");
        canvas2d.width = 512;
        canvas2d.height = Math.round((512 * d) / w);
        const ctx = canvas2d.getContext("2d");
        ctx.fillStyle = "#000000";

        let size = Math.round(canvas2d.height * 0.95);
        ctx.font = `${size}px ${fontFamily}`;
        const fit = ctx.measureText(text).width;
        if (fit > canvas2d.width) {
          size = Math.floor((size * canvas2d.width) / fit);
          ctx.font = `${size}px ${fontFamily}`;
        }
        ctx.textBaseline = "middle";
        ctx.fillText(text, 0, canvas2d.height * 0.54);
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
          box.min.x + (box.max.x - box.min.x) * margin + w / 2,
          box.max.y + 0.00006,
          (box.min.z + box.max.z) / 2,
        );
        nameplate.add(decal);
        disposables.push(texture, geometry, material);
      }
      printNameplate();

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

      const lcdCanvas = document.createElement("canvas");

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
        let colour = "#646dff";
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
        const length = parkedLength(h);
        const parked = {
          x: w / 2 - length * 0.36,
          y: -h / 2 + length * 0.56,
          length: length * (1 + state.lift * 0.06),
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
        placeFocusRing();
        zapper.follow();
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

      function toCanvas(worldPoint) {
        const v = worldPoint.project(camera);
        return {
          x: ((v.x + 1) / 2) * state.width,
          y: ((1 - v.y) / 2) * state.height,
        };
      }

      function onScreen(point) {
        return toCanvas(pose.localToWorld(point.clone()));
      }

      function placeFocusRing() {
        const ring = focusRingRef.current;
        const key = keyMeshes.get(state.focusKey);
        ring.hidden = !key || !live.current.open;
        if (ring.hidden) return;
        const { min, max } = key.mesh.geometry.boundingBox;
        const corners = [min.x, max.x].flatMap((x) =>
          [min.z, max.z].map((z) =>
            toCanvas(key.mesh.localToWorld(new THREE.Vector3(x, max.y, z))),
          ),
        );
        const xs = corners.map((corner) => corner.x);
        const ys = corners.map((corner) => corner.y);
        const left = Math.min(...xs);
        const top = Math.min(...ys);
        Object.assign(ring.style, {
          left: `${left}px`,
          top: `${top}px`,
          width: `${Math.max(...xs) - left}px`,
          height: `${Math.max(...ys) - top}px`,
        });
      }
      const zapper = zapRef.current
        ? createZapper(zapRef.current, () => {
            const from = onScreen(nose);
            const back = onScreen(middle);
            return {
              x: from.x,
              y: from.y,
              angle: Math.atan2(from.y - back.y, from.x - back.x),
              reach: Math.hypot(from.x - back.x, from.y - back.y),
            };
          })
        : { fire() {}, follow() {}, stop() {} };
      function zap() {
        if (!nose || live.current.reducedMotion) return;
        zapper.fire();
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
        pulse(name, { zap: withZap = true } = {}) {
          const key = keyMeshes.get(name);
          state.irGlow = 1;
          if (key && key.target === 0) key.press = 1;
          if (withZap) zap();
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
        zapper.stop();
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

    const idle = window.requestIdleCallback ?? ((fn) => setTimeout(fn, 200));
    const cancelIdle = window.cancelIdleCallback ?? clearTimeout;
    const handle = idle(() => start(), { timeout: 1500 });
    return () => {
      cancelled = true;
      cancelIdle(handle);
      cleanup();
    };
  }, [close]);

  useEffect(() => {
    scene.current.redraw?.();
  }, [entry, searching, currentNumber, status]);

  useEffect(() => {
    if (searching !== null) scene.current.pulse?.(null, { zap: false });
  }, [searching]);

  useEffect(() => {
    if (!entry || entry.length >= 3) return;
    const id = setInterval(() => scene.current.blink?.(), 500);
    return () => clearInterval(id);
  }, [entry]);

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

  useEffect(() => {
    if (status !== "ready") return;
    const nudges = [4000, 15000].map((delay) =>
      setTimeout(() => scene.current.nudge?.(), delay),
    );
    return () => nudges.forEach(clearTimeout);
  }, [status]);

  useEffect(() => {
    if (!keyboardEnabled) return;
    function onKeyDown(event) {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (!/^[0-9]$/.test(event.key) || isTyping(event)) return;
      scene.current.pulse?.(`key_${event.key}`);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [keyboardEnabled]);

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

  const blanks = 3 - entry.length;
  const failed = status === "failed";
  const parked = parkedLength(size.h);

  function onBlur(event) {
    const next = event.relatedTarget;
    if (open && next && !event.currentTarget.contains(next)) close(false);
  }

  return (
    <aside
      ref={dockRef}
      aria-label="Remote control"
      onBlur={onBlur}
      className="hand-none pointer-events-none fixed right-2 bottom-2 z-30 sm:right-4 sm:bottom-4"
      style={{ width: size.w, height: size.h }}
    >
      <div
        ref={zapRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={cn(
          "absolute inset-0 size-full touch-none",
          open && !failed ? "pointer-events-auto" : "pointer-events-none",
          status === "ready" ? "opacity-100" : "opacity-0",
        )}
      />

      <div
        ref={focusRingRef}
        hidden
        aria-hidden="true"
        className="outline-ink pointer-events-none absolute outline-2 outline-dashed"
      />

      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={open ? "remote" : undefined}
        aria-label="Remote"
        onClick={() => onOpenChange(!open)}
        onPointerEnter={() => scene.current.hover?.(true)}
        onPointerLeave={() => scene.current.hover?.(false)}
        onPointerMove={(event) => scene.current.aim?.(event)}
        className={cn(
          "absolute",
          open ? "pointer-events-none" : "pointer-events-auto",
          failed
            ? cn(
                WIN_BUTTON,
                "focus-inset-4",
                "pixel right-0 bottom-0 flex h-8 w-22 items-center justify-center gap-x-1.5",
              )
            : "outline-blue-lit focus-visible:ring-ink cursor-pointer focus-visible:ring-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dashed",
        )}
        style={
          failed
            ? undefined
            : {
                width: parked * 0.6,
                height: parked,
                right: parked * 0.06,
                bottom: parked * 0.06,
              }
        }
      >
        {failed ? (
          <>
            <PixelIcon name="keypad" />
            Remote
          </>
        ) : null}
      </button>

      {open ? (
        <div id="remote">
          {!failed ? (
            <div
              ref={keypadRef}
              role="group"
              aria-label="Keys"
              className="sr-only"
            >
              {KEY_ORDER.map((name) => (
                <button
                  key={name}
                  type="button"
                  data-autofocus={name === "key_1" ? true : undefined}
                  onFocus={(event) => {
                    const byKeyboard = event.target.matches(":focus-visible");
                    scene.current.focus?.(byKeyboard ? name : null);
                  }}
                  onBlur={() => scene.current.focus?.(null)}
                  onClick={() => press(name)}
                >
                  {keyInfo(name).tip}
                </button>
              ))}
            </div>
          ) : null}

          <section
            aria-labelledby="remote-directory-title"
            className={cn(
              WIN_PANEL,
              "motion-safe:animate-wipe-down pointer-events-auto absolute overflow-y-auto p-0.5",
              failed
                ? "right-0 bottom-10 max-h-[calc(100dvh-4rem)] w-60"
                : "tall:top-[7%] tall:bottom-auto right-full bottom-0 mr-2.5 max-h-[calc(100dvh-2rem)] w-52 max-w-[calc(100vw-100%-1.75rem)]",
            )}
          >
            <TitleBar
              icon="keypad"
              className="py-1 pr-1"
              boxes={
                <>
                  <TitleBox onClick={() => close(true)}>
                    <span className="sr-only">Put the remote down</span>
                    <span aria-hidden="true">_</span>
                  </TitleBox>
                  <TitleBox className="text-win-shade">□</TitleBox>
                  <TitleBox onClick={() => close(true)}>
                    <PixelIcon
                      name="close"
                      label="Close, put the remote down"
                      className="text-base"
                    />
                  </TitleBox>
                </>
              }
            >
              <h2
                id="remote-directory-title"
                className="min-w-0 flex-1 truncate uppercase"
              >
                Remote
              </h2>
            </TitleBar>

            <p className="pixel text-ink mx-1 mt-1">Directory:</p>

            <WinWell as="ul" className="bg-paper pixel mx-1 mt-1 p-1">
              {FIXED_PAGES.map((page) => {
                const here = page.number === currentNumber;
                return (
                  <li key={page.number}>
                    <NextLink
                      href={page.path}
                      aria-current={here ? "page" : undefined}
                      onClick={() => scene.current.pulse?.(null)}
                      className={cn(
                        "group focus-dotted-paper focus-inset-2 flex gap-x-2 px-1",
                        here
                          ? "bg-blue text-paper"
                          : "text-ink hover:bg-blue hover:text-paper focus-visible:bg-blue focus-visible:text-paper",
                      )}
                    >
                      <span
                        className={
                          here
                            ? undefined
                            : "text-blue group-hover:text-paper group-focus-visible:text-paper"
                        }
                      >
                        {page.number}
                      </span>
                      <span className="min-w-0 truncate">{page.title}</span>
                    </NextLink>
                  </li>
                );
              })}
            </WinWell>

            {failed ? (
              <div className="pixel mx-1 mt-1 grid grid-cols-3 gap-1">
                {KEYPAD.map((key) => (
                  <WinButton
                    key={key}
                    onClick={() => (key === "Clear" ? onClear() : onDigit(key))}
                    className={key === "Clear" ? "col-span-2" : undefined}
                  >
                    {key}
                  </WinButton>
                ))}
              </div>
            ) : null}

            <label className="pixel mx-1 mt-1 flex cursor-pointer items-center gap-x-2 pointer-coarse:hidden">
              <input
                type="checkbox"
                checked={keyboardEnabled}
                onChange={onKeyboardToggle}
                className="peer sr-only"
              />
              <CheckMark
                checked={keyboardEnabled}
                className="outline-ink outline-offset-2 peer-focus-visible:outline-1 peer-focus-visible:outline-dotted"
              />
              Use keyboard to type
            </label>

            <div className="pixel mt-1 flex gap-1">
              <WinWell
                as="output"
                aria-label="Number keyed in"
                className="min-w-0 flex-1 px-2"
              >
                P{entry}
                {blanks > 0 ? (
                  <>
                    <span className="motion-safe:animate-blink">_</span>
                    {"_".repeat(blanks - 1)}
                  </>
                ) : null}
              </WinWell>
              <WinWell as="span" className="px-2">
                {searching !== null ? "TUNING" : `P${currentNumber}`}
              </WinWell>
            </div>
          </section>
        </div>
      ) : null}

      {tip ? (
        <p
          aria-hidden="true"
          className="pixel bg-win-tip text-ink border-ink pointer-events-none absolute z-10 border px-1.5 whitespace-nowrap"
          style={{ left: tip.x, top: tip.y + 22, translate: "-50% 0" }}
        >
          {tip.text}
        </p>
      ) : null}
    </aside>
  );
}
