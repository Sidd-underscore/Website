"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { cn } from "@/lib/utils";

/*
  A Windows 98 scrollbar drawn in HTML, for browsers that won't draw the CSS
  one (Firefox, whose own bar is a thin line that fades away). The
  ScrollbarScript in app/layout.jsx marks <html> with .drawn-scrollbars where it is
  needed; everywhere else the CSS ::-webkit-scrollbar does the job and these
  stay switched off.

  The element still scrolls natively, with its own bar hidden: this only
  mirrors the scroll position and drives it with the arrow keys, the track
  and the thumb, as Windows 98 did.
*/

const KEY = 16; // the arrow keys are square, and the thumb never smaller
const LINE = 40; // one arrow press, in px
const DELAY = 300; // ms before a held key starts repeating
const REPEAT = 50; // ms between repeats

// Marks <html> where the bars have to be drawn. The "win98-scrollbars" key set
// to "draw" forces them on in any browser, for testing them in Chrome. It uses
// only browser globals, because it also runs as an inline script.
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

/**
 * Runs `markDrawnScrollbars` before anything paints. In the server HTML that
 * is an inline <script>. When React builds the layout in the browser instead
 * (the error and not-found screens do), a <script> would never run, so the
 * check runs in a layout effect and no script is rendered.
 */
export function ScrollbarScript() {
  // The server snapshot (true) is used for SSR and for hydration, so the
  // inline script hydrates in place; a fresh client render reads false.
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

/**
 * @param {object} props
 * @param {"x"|"y"} [props.axis] Which way the bar scrolls.
 * @param {boolean} [props.page] The page's own bar: fixed to the right of the
 *   window and always shown. Otherwise the bar follows `target`.
 * @param {{ current: HTMLElement | null }} [props.target] The scrolling box,
 *   a sibling in the same positioned parent. Its bar shows only while its
 *   content overflows, like overflow: auto.
 * @param {string} [props.className]
 */
export function ScrollBar({ axis = "y", page = false, target, className }) {
  // The page's bar is in the server HTML, so it is there from the first paint
  // (CSS hides it where it isn't needed). An element's bar waits for the
  // browser check.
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
        // The box makes room for the bar the way a native one would, with a
        // 16px border on that side (see .drawn-scrollbars in globals.css).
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

    // A held key or track press repeats after a beat, as on Windows.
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

    // Pressing the track pages towards the pointer until the thumb reaches it.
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

    // The wheel over an element's bar scrolls that element, not the page.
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
      data-axis={axis}
      className={cn("win-scrollbar", page && "page-scrollbar", className)}
    >
      <div ref={backRef} className="win-scrollbar-key" data-key="back" />
      <div ref={trackRef} className="win-scrollbar-track">
        <div ref={thumbRef} className="win-scrollbar-thumb" hidden />
      </div>
      <div ref={forwardRef} className="win-scrollbar-key" data-key="forward" />
    </div>
  );
}
