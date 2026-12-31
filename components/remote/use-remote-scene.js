import { useEffect, useEffectEvent, useRef, useState } from "react";
import { isPartlyTyped } from "@/components/remote/page-numbers";
import { digitKeyName, typedDigit } from "@/components/remote/remote-keys";

const NUDGE_TIMES = [4000, 15000];
const CURSOR_BLINK_TIME = 500;

async function loadScene(options) {
  const [{ createRemoteScene }, modelData] = await Promise.all([
    import("@/components/remote/remote-scene"),
    fetch("/models/remote.glb").then((response) => response.arrayBuffer()),
  ]);
  return createRemoteScene({ ...options, modelData });
}

export function useRemoteScene({ state, keyboardEnabled, onKeyPress, onMiss }) {
  const { open, entry, searching, currentNumber } = state;
  const [status, setStatus] = useState("loading");
  const sceneRef = useRef(null);
  const canvasRef = useRef(null);
  const zapLayerRef = useRef(null);
  const focusRingRef = useRef(null);
  const tooltipRef = useRef(null);

  function pressKey(name) {
    sceneRef.current?.sendSignal({ key: name });
    onKeyPress(name);
  }

  const readState = useEffectEvent(() => state);
  const onSceneKeyPress = useEffectEvent((name) => pressKey(name));
  const onSceneMiss = useEffectEvent(() => onMiss());

  useEffect(() => {
    let cancelled = false;

    async function start() {
      try {
        const scene = await loadScene({
          canvas: canvasRef.current,
          zapLayer: zapLayerRef.current,
          focusRing: focusRingRef.current,
          tooltip: tooltipRef.current,
          readState: () => readState(),
          onKeyPress: (name) => onSceneKeyPress(name),
          onMiss: () => onSceneMiss(),
        });
        if (cancelled) return scene.dispose();
        sceneRef.current = scene;
        setStatus("ready");
      } catch {
        if (!cancelled) setStatus("failed");
      }
    }

    start();
    return () => {
      cancelled = true;
      sceneRef.current?.dispose();
      sceneRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (status !== "ready") return;
    const nudges = NUDGE_TIMES.map((delay) =>
      setTimeout(() => sceneRef.current.nudge(), delay),
    );
    return () => nudges.forEach(clearTimeout);
  }, [status]);

  useEffect(() => {
    sceneRef.current?.refresh();
  }, [entry, searching, currentNumber, open]);

  useEffect(() => {
    if (searching !== null) sceneRef.current?.sendSignal({ zap: false });
  }, [searching]);

  useEffect(() => {
    if (!isPartlyTyped(entry)) return;
    const blink = setInterval(
      () => sceneRef.current?.blinkCursor(),
      CURSOR_BLINK_TIME,
    );
    return () => clearInterval(blink);
  }, [entry]);

  useEffect(() => {
    if (!open) sceneRef.current?.focusKey(null);
  }, [open]);

  useEffect(() => {
    if (!keyboardEnabled) return;
    function onKeyDown(event) {
      const digit = typedDigit(event);
      if (digit) sceneRef.current?.sendSignal({ key: digitKeyName(digit) });
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [keyboardEnabled]);

  return {
    status,
    pressKey,
    sceneRef,
    canvasRef,
    zapLayerRef,
    focusRingRef,
    tooltipRef,
  };
}
