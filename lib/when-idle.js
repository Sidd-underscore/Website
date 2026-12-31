const LONGEST_WAIT = 1500;
const FALLBACK_WAIT = 200;

export function whenLoadedAndIdle(callback) {
  const requestIdle =
    window.requestIdleCallback ?? ((run) => setTimeout(run, FALLBACK_WAIT));
  const cancelIdle = window.cancelIdleCallback ?? clearTimeout;
  let request;

  function waitForIdle() {
    request = requestIdle(callback, { timeout: LONGEST_WAIT });
  }

  if (document.readyState === "complete") waitForIdle();
  else window.addEventListener("load", waitForIdle, { once: true });

  return function cancel() {
    window.removeEventListener("load", waitForIdle);
    cancelIdle(request);
  };
}
