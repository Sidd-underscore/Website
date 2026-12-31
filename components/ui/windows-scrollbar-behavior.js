const SHORTEST_THUMB = 16;
const LINE = 40;
const REPEAT_DELAY = 300;
const REPEAT_INTERVAL = 50;
const RELEASE_EVENTS = ["pointerup", "pointercancel", "lostpointercapture"];

const AXES = {
  x: {
    visible: "clientWidth",
    total: "scrollWidth",
    position: "scrollLeft",
    start: "left",
    length: "width",
    pointer: "clientX",
    wheel: "deltaX",
    translate: "translateX",
  },
  y: {
    visible: "clientHeight",
    total: "scrollHeight",
    position: "scrollTop",
    start: "top",
    length: "height",
    pointer: "clientY",
    wheel: "deltaY",
    translate: "translateY",
  },
};

function furthestPosition(box, axis) {
  return Math.max(0, box[axis.total] - box[axis.visible]);
}

function scrollTo(box, axis, position) {
  box.scrollTo({ [axis.start]: position, behavior: "instant" });
}

function measureThumb(box, track, axis) {
  const trackLength = track[axis.visible];
  const proportional = (trackLength * box[axis.visible]) / box[axis.total];
  const length = Math.max(SHORTEST_THUMB, Math.round(proportional));
  const room = trackLength - length;
  const furthest = furthestPosition(box, axis);
  const offset =
    furthest > 0 ? Math.round((room * box[axis.position]) / furthest) : 0;
  return { length, room, offset };
}

function placeBarBeside(box, bar, axis) {
  const top = box.offsetTop + box.clientTop;
  const left = box.offsetLeft + box.clientLeft;
  const isVertical = axis === AXES.y;
  Object.assign(bar.style, {
    top: `${isVertical ? top : top + box.clientHeight}px`,
    left: `${isVertical ? left + box.clientWidth : left}px`,
    [axis.length]: `${box[axis.visible]}px`,
  });
}

function wheelDistance(event, box, axis) {
  const distance = event[axis.wheel] || event.deltaY || event.deltaX;
  if (event.deltaMode === WheelEvent.DOM_DELTA_LINE) return distance * LINE;
  if (event.deltaMode === WheelEvent.DOM_DELTA_PAGE) {
    return distance * box[axis.visible];
  }
  return distance;
}

function capturePointer(event) {
  if (event.button !== 0) return false;
  event.preventDefault();
  event.currentTarget.setPointerCapture(event.pointerId);
  return true;
}

function followWhilePressed(element, onMove, disconnected) {
  const released = new AbortController();
  const { signal } = released;

  function release() {
    released.abort();
  }

  element.addEventListener("pointermove", onMove, { signal });
  element.addEventListener("lostpointercapture", release, { signal });
  disconnected.addEventListener("abort", release, { signal });
}

function repeatWhilePressed(element, step, disconnected) {
  const released = new AbortController();
  const { signal } = released;
  let timer = setTimeout(repeat, REPEAT_DELAY);

  function repeat() {
    const hasMoreToDo = step();
    if (hasMoreToDo) timer = setTimeout(repeat, REPEAT_INTERVAL);
  }

  function release() {
    clearTimeout(timer);
    delete element.dataset.pressed;
    released.abort();
  }

  for (const type of RELEASE_EVENTS) {
    element.addEventListener(type, release, { signal });
  }
  disconnected.addEventListener("abort", release, { signal });

  element.dataset.pressed = "";
  step();
}

export function connectScrollbar({ bar, box, axisName, isPage }) {
  const axis = AXES[axisName];
  const [backButton, track, forwardButton] = bar.children;
  const [thumb] = track.children;
  const connection = new AbortController();
  const { signal } = connection;
  let nextFrame = 0;

  function scrollBy(distance) {
    scrollTo(box, axis, box[axis.position] + distance);
  }

  function drawBar(isScrollable) {
    box.toggleAttribute("data-overflowing", isScrollable);
    bar.hidden = !isScrollable;
    if (isScrollable) placeBarBeside(box, bar, axis);
  }

  function drawThumb(isScrollable) {
    const { length, offset, room } = measureThumb(box, track, axis);
    thumb.hidden = !isScrollable || room < 0;
    thumb.style[axis.length] = `${length}px`;
    thumb.style.transform = `${axis.translate}(${offset}px)`;
  }

  function draw() {
    nextFrame = 0;
    const isScrollable = furthestPosition(box, axis) > 0.5;
    if (!isPage) drawBar(isScrollable);
    drawThumb(isScrollable);
  }

  function scheduleDraw() {
    nextFrame ||= requestAnimationFrame(draw);
  }

  function pressButton(direction) {
    return (event) => {
      if (!capturePointer(event)) return;
      function scrollLine() {
        scrollBy(direction * LINE);
        return true;
      }
      repeatWhilePressed(event.currentTarget, scrollLine, signal);
    };
  }

  function pressTrack(event) {
    if (event.target !== track || !capturePointer(event)) return;
    const trackStart = track.getBoundingClientRect()[axis.start];
    const pageLength = box[axis.visible] - LINE;
    let pointer = event[axis.pointer] - trackStart;

    function followPointer(moved) {
      pointer = moved[axis.pointer] - trackStart;
    }

    function scrollPageTowardsPointer() {
      const { offset, length } = measureThumb(box, track, axis);
      if (pointer < offset) scrollBy(-pageLength);
      else if (pointer > offset + length) scrollBy(pageLength);
      else return false;
      return true;
    }

    followWhilePressed(track, followPointer, signal);
    repeatWhilePressed(track, scrollPageTowardsPointer, signal);
  }

  function dragThumb(event) {
    if (!capturePointer(event)) return;
    const pointerStart = event[axis.pointer];
    const positionStart = box[axis.position];
    const { room } = measureThumb(box, track, axis);
    if (room <= 0) return;

    function followPointer(moved) {
      const share = (moved[axis.pointer] - pointerStart) / room;
      const distance = share * furthestPosition(box, axis);
      scrollTo(box, axis, positionStart + distance);
    }

    followWhilePressed(thumb, followPointer, signal);
  }

  function scrollWithWheel(event) {
    const distance = wheelDistance(event, box, axis);
    if (!distance) return;
    event.preventDefault();
    scrollBy(distance);
  }

  const sizeObserver = new ResizeObserver(scheduleDraw);
  const measured = isPage ? [document.body] : [box, ...box.children];
  for (const element of [bar, ...measured]) sizeObserver.observe(element);

  const scroller = isPage ? window : box;
  scroller.addEventListener("scroll", scheduleDraw, { passive: true, signal });
  window.addEventListener("resize", scheduleDraw, { signal });
  backButton.addEventListener("pointerdown", pressButton(-1), { signal });
  forwardButton.addEventListener("pointerdown", pressButton(1), { signal });
  track.addEventListener("pointerdown", pressTrack, { signal });
  thumb.addEventListener("pointerdown", dragThumb, { signal });

  if (!isPage) {
    box.dataset.drawnScroll = axisName;
    bar.addEventListener("wheel", scrollWithWheel, { passive: false, signal });
  }
  draw();

  return function disconnect() {
    connection.abort();
    sizeObserver.disconnect();
    cancelAnimationFrame(nextFrame);
    if (isPage) return;
    delete box.dataset.drawnScroll;
    delete box.dataset.overflowing;
  };
}
