// Drive only deliberate jumps and wheel steps. Touch, precision gestures,
// keyboard scrolling and scrollable controls keep their native behaviour.
export function installPageScroll() {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const mouse = matchMedia("(any-pointer: fine)");
  let frame = 0;
  let position = 0;
  let destination = 0;
  let wheeling = false;
  let lastFrame = 0;
  let nativeGestureUntil = 0;

  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
    wheeling = false;
  }

  function clamp(y: number) {
    const end = document.documentElement.scrollHeight - innerHeight;
    return Math.max(0, Math.min(end, y));
  }

  function move(y: number) {
    position = y;
    window.scrollTo({ top: y, behavior: "instant" });
  }

  function wheelFrame(time: number) {
    // Yield if the browser moved the page (e.g. focus or a scrollbar drag).
    if (Math.abs(scrollY - position) > 1) return stop();
    const distance = destination - position;
    if (Math.abs(distance) < 0.5) {
      move(destination);
      return stop();
    }
    const elapsed = Math.max(0, time - lastFrame);
    lastFrame = time;
    move(position + distance * (1 - Math.exp(-elapsed / 65)));
    frame = requestAnimationFrame(wheelFrame);
  }

  function wheel(event: WheelEvent) {
    const now = performance.now();
    const pixels = event.deltaMode === WheelEvent.DOM_DELTA_PIXEL;
    // A trackpad gesture often starts with small deltas and accelerates.
    if (pixels && (Math.abs(event.deltaY) < 45 || now < nativeGestureUntil)) {
      nativeGestureUntil = now + 150;
      return stop();
    }
    if (
      !event.cancelable || event.defaultPrevented || event.deltaX ||
      event.ctrlKey || event.metaKey || event.shiftKey || event.altKey ||
      event.deltaMode === WheelEvent.DOM_DELTA_PAGE ||
      document.querySelector('dialog[open], .site-header[data-open="true"]') ||
      (event.target instanceof Element && event.target.closest("textarea, select, [contenteditable]"))
    ) return stop();

    const delta = event.deltaY * (pixels ? 1 : 16) * 0.78;
    if (!wheeling || (destination - position) * delta < 0) {
      stop();
      position = destination = scrollY;
    }
    destination = clamp(destination + delta);
    if (destination === position) return stop();
    event.preventDefault();
    if (frame) return;
    wheeling = true;
    lastFrame = now;
    frame = requestAnimationFrame(wheelFrame);
  }

  function followLink(event: MouseEvent) {
    if (
      event.defaultPrevented || event.button !== 0 || event.ctrlKey ||
      event.metaKey || event.shiftKey || event.altKey ||
      !(event.target instanceof Element)
    ) return;
    const link = event.target.closest<HTMLAnchorElement>('a[href^="#"]');
    if (!link || link.target || link.hasAttribute("download") || link.classList.contains("skip")) return;
    const target = document.getElementById(link.hash.slice(1));
    if (!target) return;
    event.preventDefault();
    stop();
    if (location.hash !== link.hash) history.pushState(null, "", link.hash);
    // Move keyboard focus out of the fixed menu without jumping ahead.
    const focusTarget = target === document.body ? document.querySelector("main") : target;
    focusTarget?.focus({ preventScroll: true });
    const start = scrollY;
    const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
    const margin = parseFloat(getComputedStyle(target).scrollMarginTop);
    const end = clamp(target.getBoundingClientRect().top + start - padding - margin);
    const distance = end - start;
    const duration = Math.min(1350, 480 + Math.sqrt(Math.abs(distance)) * 11);
    const began = performance.now();
    function glide(time: number) {
      const t = Math.min(1, Math.max(0, (time - began) / duration));
      move(start + distance * t * t * (3 - 2 * t));
      frame = t < 1 ? requestAnimationFrame(glide) : 0;
    }
    if (Math.abs(distance) > 1) frame = requestAnimationFrame(glide);
  }

  function configure() {
    stop();
    window.removeEventListener("wheel", wheel);
    document.removeEventListener("click", followLink);
    if (reduced.matches) return;
    if (mouse.matches) window.addEventListener("wheel", wheel, { passive: false });
    document.addEventListener("click", followLink);
  }

  const interruptions = ["pointerdown", "touchstart", "keydown", "popstate", "pagehide"];
  for (const type of interruptions) window.addEventListener(type, stop, { passive: true });
  document.addEventListener("visibilitychange", stop);
  reduced.addEventListener("change", configure);
  mouse.addEventListener("change", configure);
  configure();
  return () => {
    stop();
    window.removeEventListener("wheel", wheel);
    document.removeEventListener("click", followLink);
    document.removeEventListener("visibilitychange", stop);
    for (const type of interruptions) window.removeEventListener(type, stop);
    reduced.removeEventListener("change", configure);
    mouse.removeEventListener("change", configure);
  };
}
