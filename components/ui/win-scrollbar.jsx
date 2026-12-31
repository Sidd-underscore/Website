"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { cn } from "@/lib/utils";
import { Sprite } from "@/components/ui/sprite";

const KEY = 16;
const LINE = 40;
const DELAY = 300;
const REPEAT = 50;

function markDrawnScrollbars() {
  try {
    if (
      (!CSS.supports("selector(::-webkit-scrollbar)") &&
        matchMedia("(pointer: fine)").matches) ||
      localStorage.getItem("win98-scrollbars") === "draw"
    )
      document.documentElement.classList.add("drawn-scrollbars");
  } catch {}
}

const SCROLLBAR_SCRIPT = `(${markDrawnScrollbars.toString()})()`;

const noSubscribe = () => () => {};

export function ScrollbarScript() {
  const fromServer = useSyncExternalStore(
    noSubscribe,
    () => false,
    () => true,
  );

  useLayoutEffect(() => {
    if (!fromServer) markDrawnScrollbars();
  }, [fromServer]);

  return fromServer ? (
    <script dangerouslySetInnerHTML={{ __html: SCROLLBAR_SCRIPT }} />
  ) : null;
}

function drawn() {
  return document.documentElement.classList.contains("drawn-scrollbars");
}

function ArrowKey({ ref, icon }) {
  return (
    <div
      ref={ref}
      className="bg-win shadow-win-raised data-pressed:shadow-win-pressed flex size-[16px] shrink-0 data-pressed:*:translate-px"
    >
      <Sprite name={icon} width="16px" height="16px" />
    </div>
  );
}

export function ScrollBar({ axis = "y", page = false, target, className }) {
  const [on, setOn] = useState(page);
  const barRef = useRef(null);
  const trackRef = useRef(null);
  const thumbRef = useRef(null);
  const backRef = useRef(null);
  const forwardRef = useRef(null);
  const y = axis === "y";

  useEffect(() => {
    if (!page && drawn()) setOn(true);
  }, [page]);

  useEffect(() => {
    if (!on || !drawn()) return undefined;
    const box = page ? document.scrollingElement : target?.current;
    const bar = barRef.current;
    const track = trackRef.current;
    const thumb = thumbRef.current;
    if (!box || !bar || !track || !thumb) return undefined;

    if (!page) box.dataset.drawnScroll = axis;

    const size = () => (y ? box.clientHeight : box.clientWidth);
    const total = () => (y ? box.scrollHeight : box.scrollWidth);
    const at = () => (y ? box.scrollTop : box.scrollLeft);
    const max = () => Math.max(0, total() - size());
    const trackLength = () => (y ? track.clientHeight : track.clientWidth);
    const scrollTo = (value) =>
      box.scrollTo({ [y ? "top" : "left"]: value, behavior: "instant" });
    const scrollBy = (step) => scrollTo(at() + step);

    // The thumb's length and offset along the track, in px.
    function thumbBox() {
      const length = Math.max(
        KEY,
        Math.round((trackLength() * size()) / total()),
      );
      const room = trackLength() - length;
      return {
        length,
        offset: max() ? Math.round((room * at()) / max()) : 0,
        room,
      };
    }

    let frame = 0;
    function update() {
      frame = 0;
      const scrollable = max() > 0.5;

      if (!page) {
        if (scrollable) box.dataset.overflowing = "";
        else delete box.dataset.overflowing;
        bar.hidden = !scrollable;
        if (!scrollable) return;
        const top = box.offsetTop + box.clientTop;
        const left = box.offsetLeft + box.clientLeft;
        Object.assign(
          bar.style,
          y
            ? {
                top: `${top}px`,
                left: `${left + box.clientWidth}px`,
                height: `${box.clientHeight}px`,
              }
            : {
                top: `${top + box.clientHeight}px`,
                left: `${left}px`,
                width: `${box.clientWidth}px`,
              },
        );
      }

      const { length, offset, room } = thumbBox();
      thumb.hidden = !scrollable || room < 0;
      thumb.style[y ? "height" : "width"] = `${length}px`;
      thumb.style.transform = y
        ? `translateY(${offset}px)`
        : `translateX(${offset}px)`;
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();

    const scroller = page ? window : box;
    scroller.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const resize = new ResizeObserver(schedule);
    resize.observe(bar);
    if (page) {
      resize.observe(document.body);
    } else {
      resize.observe(box);
      for (const child of box.children) resize.observe(child);
    }

    let timer = 0;
    function hold(element, step) {
      clearTimeout(timer);
      step();
      timer = setTimeout(function again() {
        if (step() !== false) timer = setTimeout(again, REPEAT);
      }, DELAY);
      const stop = () => {
        clearTimeout(timer);
        delete element.dataset.pressed;
        element.removeEventListener("pointerup", stop);
        element.removeEventListener("pointercancel", stop);
        element.removeEventListener("lostpointercapture", stop);
      };
      element.addEventListener("pointerup", stop);
      element.addEventListener("pointercancel", stop);
      element.addEventListener("lostpointercapture", stop);
    }

    function start(event) {
      if (event.button !== 0) return false;
      event.preventDefault();
      event.currentTarget.setPointerCapture(event.pointerId);
      return true;
    }

    function onKey(direction) {
      return (event) => {
        if (!start(event)) return;
        event.currentTarget.dataset.pressed = "";
        hold(event.currentTarget, () => scrollBy(direction * LINE));
      };
    }
    const onBack = onKey(-1);
    const onForward = onKey(1);

    function onTrack(event) {
      if (event.target !== track || !start(event)) return;
      let pointer = 0;
      const read = (moved) => {
        const rect = track.getBoundingClientRect();
        pointer = y ? moved.clientY - rect.top : moved.clientX - rect.left;
      };
      read(event);
      track.addEventListener("pointermove", read);
      track.addEventListener(
        "lostpointercapture",
        () => track.removeEventListener("pointermove", read),
        { once: true },
      );
      track.dataset.pressed = "";
      hold(track, () => {
        const { length, offset } = thumbBox();
        if (pointer < offset) scrollBy(-(size() - LINE));
        else if (pointer > offset + length) scrollBy(size() - LINE);
        else return false;
      });
    }

    function onThumb(event) {
      if (!start(event)) return;
      const from = y ? event.clientY : event.clientX;
      const startAt = at();
      const { room } = thumbBox();
      const drag = (moved) => {
        const delta = (y ? moved.clientY : moved.clientX) - from;
        if (room > 0) scrollTo(startAt + (delta * max()) / room);
      };
      thumb.addEventListener("pointermove", drag);
      thumb.addEventListener(
        "lostpointercapture",
        () => thumb.removeEventListener("pointermove", drag),
        { once: true },
      );
    }

    function onWheel(event) {
      const unit =
        event.deltaMode === 1 ? LINE : event.deltaMode === 2 ? size() : 1;
      const delta =
        (y ? event.deltaY || event.deltaX : event.deltaX || event.deltaY) *
        unit;
      if (!delta) return;
      event.preventDefault();
      scrollBy(delta);
    }

    backRef.current.addEventListener("pointerdown", onBack);
    forwardRef.current.addEventListener("pointerdown", onForward);
    track.addEventListener("pointerdown", onTrack);
    thumb.addEventListener("pointerdown", onThumb);
    if (!page) bar.addEventListener("wheel", onWheel, { passive: false });

    const back = backRef.current;
    const forward = forwardRef.current;
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      scroller.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      resize.disconnect();
      back.removeEventListener("pointerdown", onBack);
      forward.removeEventListener("pointerdown", onForward);
      track.removeEventListener("pointerdown", onTrack);
      thumb.removeEventListener("pointerdown", onThumb);
      bar.removeEventListener("wheel", onWheel);
      if (!page) {
        delete box.dataset.drawnScroll;
        delete box.dataset.overflowing;
      }
    };
  }, [on, page, target, axis, y]);

  if (!on) return null;

  return (
    <div
      ref={barRef}
      aria-hidden="true"
      className={cn(
        "bg-win absolute flex touch-none select-none",
        y ? "w-4 flex-col" : "h-4",
        page &&
          "fixed inset-y-0 right-0 z-60 hidden in-[.drawn-scrollbars]:flex",
        className,
      )}
    >
      <ArrowKey ref={backRef} icon={y ? "scroll-up" : "scroll-left"} />
      <div
        ref={trackRef}
        className="bg-ink checker-win-shade relative min-h-0 min-w-0 flex-1 bg-size-[2px_2px]"
      >
        <div
          ref={thumbRef}
          className={cn(
            "bg-win shadow-win-raised absolute top-0 left-0",
            y ? "w-full" : "h-full",
          )}
          hidden
        />
      </div>
      <ArrowKey ref={forwardRef} icon={y ? "scroll-down" : "scroll-right"} />
    </div>
  );
}
