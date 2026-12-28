import { useEffect, useRef, useState } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

const sections = [
  { id: "the-home", title: "The Home" },
  { id: "explore", title: "Explore Rabai" },
  { id: "gallery", title: "Gallery" },
  { id: "location", title: "Location" },
];

export default function Header({ page }: { page: string }) {
  const home = page === "index.html";
  const contact = page === "contact.html";
  const [open, setOpen] = useState(false);
  const [arriving, setArriving] = useState(true);
  const [compact, setCompact] = useState(false);
  const [current, setCurrent] = useState(home ? "the-home" : "");
  const [preview, setPreview] = useState("");
  const rail = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const restoreFocus = useRef(false);
  const highlight = preview || current;

  useEffect(() => {
    const timer = window.setTimeout(() => setArriving(false), 380);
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
    function sync() {
      frame = 0;
      // Ignore overscroll bounce and accumulate small trackpad movements.
      const end = Math.max(
        0,
        document.documentElement.scrollHeight - innerHeight,
      );
      const y = Math.min(end, Math.max(0, window.scrollY));
      const delta = y - anchor;
      const navigating = header.current?.matches(
        '[data-open="true"], :has(:focus-visible)',
      );
      if (y <= 40 || navigating) {
        anchor = y;
        setCompact(false);
      } else if (delta > 28 || delta < -14) {
        anchor = y;
        setArriving(false);
        setCompact(delta > 0);
        setPreview("");
      }
      const threshold = Math.max(140, innerHeight * 0.35);
      let active = home ? "the-home" : "";
      for (const target of targets) {
        if (target.getBoundingClientRect().top <= threshold) active = target.id;
      }
      setCurrent(active);
    }
    function onScroll() {
      if (!frame) frame = requestAnimationFrame(sync);
    }
    sync();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [home]);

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
        onFocus={() => setArriving(false)}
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
          <img src="assets/boyani-mark.svg" width="42" height="42" alt="" />
          <span>Boyani Ridge</span>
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
                    href={(local ? "" : "index.html") + "#" + id}
                    aria-current={current === id ? "location" : undefined}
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
