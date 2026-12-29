import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

const sections = [
  { id: "the-home", title: "The Home" },
  { id: "stay", title: "Stay" },
  { id: "events", title: "Events" },
  { id: "explore", title: "Explore Rabai" },
  { id: "gallery", title: "Gallery" },
  { id: "location", title: "Location" },
];

// Keep every part on one reversible timeline. A change in direction
// preserves the current position, including partially revealed text.
function createUnwind(bar: HTMLElement) {
  const duration = 820;
  const curves: Animation[] = [];
  function track(selector: string, frames: Keyframe[]) {
    const element = bar.querySelector(selector)!;
    const animation = element.animate(frames, { duration, fill: "both" });
    animation.pause();
    animation.currentTime = 0;
    curves.push(animation);
  }
  const easing = "cubic-bezier(.48,0,.2,1)";
  track(".nav-surface", [
    { clipPath: "inset(calc(50% - 27px) round 34px)", easing },
    { clipPath: "inset(0px round 34px)" },
  ]);
  track(".mark-track", [
    { transform: "translateX(50%)", easing },
    { transform: "translateX(0%)" },
  ]);
  track(".mark-track img", [
    { transform: "rotate(360deg)", easing },
    { transform: "rotate(0deg)" },
  ]);
  for (const selector of [".wordmark", "#toggle", ".menu-panel"]) {
    track(selector, [
      { opacity: 0, offset: 0 },
      { opacity: 0, offset: selector === ".wordmark" ? 0.76 : 0.64 },
      { opacity: 1, offset: 1 },
    ]);
  }
  return {
    set(folded: boolean, instant: boolean) {
      const end = folded ? 0 : duration;
      for (const animation of curves) {
        if (instant || animation.currentTime === end) {
          animation.pause();
          animation.currentTime = end;
        } else {
          animation.updatePlaybackRate(folded ? -1.12 : 1);
          animation.play();
        }
      }
    },
    dispose: () => curves.forEach((animation) => animation.cancel()),
  };
}

export default function Header({ page }: { page: string }) {
  const home = page === "index.html";
  const contact = page === "contact.html";
  const stay = page === "stay.html";
  const events = page === "events.html";
  const [open, setOpen] = useState(false);
  const [arriving, setArriving] = useState(true);
  const [compact, setCompact] = useState(false);
  const [current, setCurrent] = useState(events ? "events" : stay ? "stay" : home ? "the-home" : "");
  const [preview, setPreview] = useState("");
  const rail = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const restoreFocus = useRef(false);
  const motion = useRef<ReturnType<typeof createUnwind> | null>(null);
  const highlight = preview || current;

  useLayoutEffect(() => {
    const bar = header.current!;
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    function configure() {
      motion.current?.dispose();
      motion.current = null;
      if (!preference.matches && typeof bar.animate === "function") {
        motion.current = createUnwind(bar);
        motion.current.set(
          bar.dataset.compact === "true" || bar.dataset.arriving === "true",
          true,
        );
      }
    }
    configure();
    preference.addEventListener("change", configure);
    return () => {
      preference.removeEventListener("change", configure);
      motion.current?.dispose();
    };
  }, []);

  useLayoutEffect(() => {
    motion.current?.set(compact || arriving, restoreFocus.current || open);
  }, [compact, arriving, open]);

  useEffect(() => {
    const timer = window.setTimeout(() => setArriving(false), 250);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (compact || !restoreFocus.current) return;
    restoreFocus.current = false;
    const target = toggle.current?.offsetWidth
      ? toggle.current
      : header.current?.querySelector<HTMLAnchorElement>(".brand");
    target?.focus({ preventScroll: true });
  }, [compact]);

  useEffect(() => {
    const targets = sections
      .map((s) => document.getElementById(s.id))
      .filter((el) => el !== null);
    let frame = 0;
    let anchor = window.scrollY;
    let end = 0;
    let positions: { id: string; boundary: number }[] = [];
    let active = events ? "events" : stay ? "stay" : home ? "the-home" : "";
    // The section boundaries only need recalculating when layout changes.
    function measure() {
      end = Math.max(0, document.documentElement.scrollHeight - innerHeight);
      const threshold = Math.max(140, innerHeight * 0.35);
      positions = targets.map((target) => ({
        id: target.id,
        boundary:
          target.getBoundingClientRect().top + window.scrollY - threshold,
      }));
      onScroll();
    }
    function sync() {
      frame = 0;
      // Ignore overscroll bounce and accumulate small trackpad movements.
      const y = Math.min(end, Math.max(0, window.scrollY));
      const delta = y - anchor;
      const folded = header.current?.dataset.compact === "true";
      const navigating =
        header.current?.dataset.open === "true" ||
        (header.current?.contains(document.activeElement) &&
          document.activeElement?.matches(":focus-visible"));
      if (y <= 40 || navigating) {
        anchor = y;
        if (folded) setCompact(false);
      } else if (delta > 36 || delta < -22) {
        anchor = y;
        if (folded !== delta > 0) {
          setArriving(false);
          setCompact(delta > 0);
          setPreview("");
        }
      }
      let next = events ? "events" : stay ? "stay" : home ? "the-home" : "";
      for (const target of positions) {
        if (y >= target.boundary) next = target.id;
      }
      if (active !== next) {
        active = next;
        setCurrent(active);
      }
    }
    function onScroll() {
      if (!frame) frame = requestAnimationFrame(sync);
    }
    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(document.body);
    targets.forEach((target) => resize.observe(target));
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      resize.disconnect();
    };
  }, [home, stay, events]);

  useEffect(() => {
    const row = rail.current!;
    const link = row.querySelector<HTMLElement>(
      '[data-section="' + highlight + '"]',
    );
    if (!link) return;
    function placeLine() {
      if (!link || !link.offsetWidth) return;
      row.style.setProperty("--line-x", link.offsetLeft + "px");
      row.style.setProperty("--line-width", link.offsetWidth + "px");
    }
    placeLine();
    const resize = new ResizeObserver(placeLine);
    resize.observe(row);
    return () => resize.disconnect();
  }, [highlight]);

  useEffect(() => {
    if (!open) return;
    const desktop = matchMedia("(min-width: 768px)");
    const close = () => setOpen(false);
    function dismiss(event: KeyboardEvent) {
      if (event.key === "Escape") {
        close();
        toggle.current?.focus();
      }
    }
    desktop.addEventListener("change", close);
    document.addEventListener("keydown", dismiss);
    return () => {
      desktop.removeEventListener("change", close);
      document.removeEventListener("keydown", dismiss);
    };
  }, [open]);

  return (
    <>
      <header
        ref={header}
        className="site-header"
        data-open={open}
        data-arriving={arriving}
        data-compact={compact}
        onFocus={(event) => {
          if (event.target.matches(":focus-visible") && !compact) {
            setArriving(false);
            motion.current?.set(false, true);
          }
        }}
        onBlur={(event) => {
          if (
            event.relatedTarget &&
            !event.currentTarget.contains(event.relatedTarget)
          ) {
            setOpen(false);
            setPreview("");
          }
        }}
      >
        <span className="nav-shadow" aria-hidden="true">
          <span className="nav-surface" />
        </span>
        {compact && (
          <button
            className="expand-nav"
            aria-label="Show navigation"
            aria-controls="links"
            type="button"
            onClick={(event) => {
              restoreFocus.current =
                event.currentTarget.matches(":focus-visible");
              setCompact(false);
            }}
          />
        )}
        <a
          inert={compact}
          href={home ? "#top" : "index.html"}
          className="brand"
          onClick={() => setOpen(false)}
        >
          <span className="mark-track">
            <img src="assets/boyani-mark.svg" width="42" height="42" alt="" />
          </span>
          <span className="wordmark">Boyani Ridge</span>
        </a>
        <button
          id="toggle"
          inert={compact}
          ref={toggle}
          type="button"
          aria-expanded={open}
          aria-controls="links"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
          <span className="menu-icon" aria-hidden="true" />
        </button>
        <nav
          id="links"
          inert={compact}
          aria-label="Main navigation"
          onClick={() => {
            setOpen(false);
            setPreview("");
          }}
        >
          <div className="menu-panel">
            <div
              className="nav-rail"
              ref={rail}
              data-highlight={Boolean(highlight)}
              onPointerLeave={() => setPreview("")}
              onBlur={() => setPreview("")}
            >
              {sections.map(({ id, title }) => {
                const local = home || (id === "location" && contact);
                return (
                  <a
                    key={id}
                    data-section={id}
                    href={id === "stay" || id === "events" ? id + ".html" : (local ? "" : "index.html") + "#" + id}
                    aria-current={current === id ? (id === "stay" || id === "events" ? "page" : "location") : undefined}
                    onPointerEnter={(e) => {
                      if (e.pointerType === "mouse") setPreview(id);
                    }}
                    onFocus={(e) => {
                      if (e.target.matches(":focus-visible")) setPreview(id);
                    }}
                  >
                    {title}
                    <ArrowDownRight size={20} strokeWidth={1.45} />
                  </a>
                );
              })}
            </div>
            <a
              className="nav-contact"
              href={contact ? "#top" : "contact.html"}
              aria-current={contact && !current ? "page" : undefined}
            >
              Contact Us <ArrowUpRight size={18} strokeWidth={1.8} />
            </a>
          </div>
        </nav>
      </header>
      <div
        className="menu-veil"
        aria-hidden="true"
        onClick={() => setOpen(false)}
      />
    </>
  );
}
