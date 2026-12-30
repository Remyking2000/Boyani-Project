import Picture from "./Picture";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowDown, Pause, ArrowLeft, ArrowRight, Play, X } from "lucide-react";

const slides = [
  { name: "ridge-at-dusk", alt: "Boyani Ridge above flowering hedges at dusk" },
  { name: "terrace", alt: "A shaded veranda overlooking the hillside" },
  {
    name: "pool-courtyard",
    alt: "Swimming pool beside palms and a shaded pavilion at Boyani Ridge",
  },
];

const gallery = [
  {
    name: "living-room",
    title: "The living room",
    alt: "Double-height living room with timber-framed windows and grey sofas",
  },
  {
    name: "bedroom",
    title: "A bedroom",
    alt: "White netting around the bed and daylight through the veranda doors",
  },
  {
    name: "staircase",
    title: "The timber staircase",
    alt: "The timber staircase seen from below against tall windows",
  },
  {
    name: "garden-at-dusk",
    title: "The garden at dusk",
    alt: "A stone path between clipped hedges below the balconies at sunset",
  },
  {
    name: "covered-terrace",
    title: "The covered terrace",
    alt: "Timber posts and a woven roof above the open-sided terrace",
  },
  {
    name: "house",
    title: "The courtyard",
    alt: "Boyani Ridge from the stone courtyard",
  },
  {
    name: "pool-ridge-view",
    title: "The pool and hillside",
    alt: "Swimming pool and stone terrace overlooking the Rabai hills",
  },
  {
    name: "pool-pavilion",
    title: "The pool pavilion",
    alt: "Swimming pool beside the roofed pavilion and palm trees",
  },
  {
    name: "kitchen-cooking",
    title: "The kitchen",
    alt: "Kitchen with a stove, refrigerator, blue cupboards and stone worktops",
  },
];

function usePhotoSwipe(step?: (delta: number) => void) {
  const start = useRef<React.Touch | null>(null);
  return {
    onTouchStart(event: React.TouchEvent) {
      start.current = event.touches.length === 1 ? event.touches[0] : null;
    },
    onTouchCancel() {
      start.current = null;
    },
    onTouchEnd(event: React.TouchEvent) {
      const origin = start.current;
      start.current = null;
      if (!origin || !step) return;
      const end = event.changedTouches[0];
      if (!end) return;
      const dx = end.clientX - origin.clientX;
      const dy = end.clientY - origin.clientY;
      if (Math.abs(dx) > Math.max(50, Math.abs(dy) * 1.5)) {
        step(dx < 0 ? 1 : -1);
      }
    },
  };
}

function Viewer({
  index,
  close,
  step,
  select,
}: {
  index: number;
  close: () => void;
  step: (delta: number) => void;
  select: (index: number) => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const opener = useRef<Element | null>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const previousButton = useRef<HTMLButtonElement>(null);
  const nextButton = useRef<HTMLButtonElement>(null);
  const initial = useRef(index).current;
  const [shown, setShown] = useState(index);
  const [ready, setReady] = useState<Set<number>>(() => new Set());
  const [details, setDetails] = useState<Set<number>>(() => new Set());
  const [sharp, setSharp] = useState<Set<number>>(() => new Set());
  const [visible, setVisible] = useState(false);
  const [closing, setClosing] = useState(false);
  const closingRef = useRef(false);
  const closeTimer = useRef(0);
  const frames = useRef<number[]>([]);
  const suppressPreviewClick = useRef(0);
  const motion = () => !matchMedia("(prefers-reduced-motion: reduce)").matches;
  const swipe = usePhotoSwipe((delta) => {
    if (closingRef.current) return;
    suppressPreviewClick.current = performance.now() + 400;
    step(delta);
  });

  useLayoutEffect(() => {
    const dialog = ref.current!;
    return () => {
      frames.current.forEach(cancelAnimationFrame);
      window.clearTimeout(closeTimer.current);
      if (dialog.open) dialog.close();
      if (opener.current instanceof HTMLElement)
        opener.current.focus({ preventScroll: true });
    };
  }, []);

  // A selected thumbnail already belongs to the grid. Wait for its decoded
  // pixels before showing the modal; don't cover the page with a blank viewer.
  useLayoutEffect(() => {
    const dialog = ref.current!;
    if (dialog.open || !ready.has(index)) return;
    opener.current = document.activeElement;
    dialog.showModal();
    closeButton.current?.focus({ preventScroll: true });
    if (!motion()) {
      setVisible(true);
      return;
    }
    frames.current.push(requestAnimationFrame(() => {
      frames.current.push(requestAnimationFrame(() => {
        if (!closingRef.current) setVisible(true);
      }));
    }));
  }, [index, ready]);

  // Rapid inputs may change the requested photo before its small image is
  // ready. Keep the current photo visible and move directly to the newest
  // decoded target; never animate toward an empty frame.
  useLayoutEffect(() => {
    if (ready.has(index)) setShown(index);
  }, [index, ready]);

  useEffect(() => {
    if (!visible || closingRef.current) return;
    const offsets = matchMedia("(max-width: 700px)").matches ? [0] : [-1, 0, 1];
    setDetails((loaded) => {
      const wanted = offsets.map((offset) =>
        (shown + offset + gallery.length) % gallery.length,
      );
      if (wanted.every((i) => loaded.has(i))) return loaded;
      return new Set([...loaded, ...wanted]);
    });
  }, [shown, visible]);

  function markReady(i: number, detail = false) {
    const setter = detail ? setSharp : setReady;
    setter((loaded) => loaded.has(i) ? loaded : new Set([...loaded, i]));
  }

  function decodePhoto(img: HTMLImageElement, i: number, detail = false) {
    img.decode().then(() => {
      if (img.isConnected) markReady(i, detail);
    }, () => {
      // A failed enhancement must not hide the decoded thumbnail.
      if (!detail && img.isConnected) markReady(i);
    });
  }

  function requestClose() {
    if (closingRef.current) return;
    closingRef.current = true;
    if (!visible || !motion()) {
      close();
      return;
    }
    setClosing(true);
    setVisible(false);
    // Fallback for browsers that suppress transitionend (background tabs).
    closeTimer.current = window.setTimeout(close, 320);
  }

  const length = gallery.length;
  const half = Math.floor(length / 2);
  return (
    <dialog
      className="photo-viewer"
      data-visible={visible}
      data-closing={closing}
      ref={ref}
      aria-label="Photo gallery"
      onCancel={(e) => {
        e.preventDefault();
        requestClose();
      }}
      onTransitionEnd={(e) => {
        if (closingRef.current && e.target === ref.current && e.propertyName === "opacity")
          close();
      }}
      onClick={(e) => {
        if (e.target === ref.current) requestClose();
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault();
          if (!closingRef.current) step(e.key === "ArrowLeft" ? -1 : 1);
        }
      }}
    >
      <button
        className="circle viewer-close"
        ref={closeButton}
        aria-label="Close"
        onClick={requestClose}
      >
        <X />
      </button>
      <div className="viewer-stage" {...swipe}>
        {gallery.map((photo, i) => {
          const offset = ((i - shown + length + half) % length) - half;
          const preview = Math.abs(offset) === 1;
          return (
            <div key={photo.name} className="viewer-slide" data-offset={offset} data-square={photo.name === "garden-at-dusk"}>
              <Picture
                file={photo.name}
                avifSet={"assets/" + photo.name + "-small.avif"}
                alt={offset === 0 ? photo.alt : ""}
                aria-hidden={offset !== 0}
                draggable={false}
                loading="eager"
                decoding="async"
                fetchPriority={i === initial ? "high" : "auto"}
                onLoad={(e) => decodePhoto(e.currentTarget, i)}
                onError={() => markReady(i)}
              />
              {details.has(i) && (
                <div className="viewer-detail" data-ready={sharp.has(i)} aria-hidden="true">
                  <Picture
                    file={photo.name}
                    alt=""
                    draggable={false}
                    loading="eager"
                    decoding="async"
                    fetchPriority={offset === 0 ? "high" : "low"}
                    onLoad={(e) => decodePhoto(e.currentTarget, i, true)}
                  />
                </div>
              )}
              {preview && (
                <button
                  className="viewer-preview"
                  aria-label={"Show " + photo.title.toLowerCase()}
                  onClick={() => {
                    if (closingRef.current || performance.now() < suppressPreviewClick.current) return;
                    (offset < 0 ? previousButton : nextButton).current?.focus({ preventScroll: true });
                    select(i);
                  }}
                />
              )}
            </div>
          );
        })}
      </div>
      <p role="status" aria-atomic="true">
        {gallery[shown].title}
        <span className="sr-only">, {shown + 1} of {length}</span>
      </p>
      <div className="viewer-controls">
        <button ref={previousButton} aria-label="Previous photo" onClick={() => !closingRef.current && step(-1)}>
          <ArrowLeft />
        </button>
        <span aria-hidden="true">
          {String(shown + 1).padStart(2, "0")} / {String(length).padStart(2, "0")}
        </span>
        <button ref={nextButton} aria-label="Next photo" onClick={() => !closingRef.current && step(1)}>
          <ArrowRight />
        </button>
      </div>
    </dialog>
  );
}

function Controls({ step }: { step: (delta: number) => void }) {
  return (
    <>
      <button
        className="circle"
        aria-label="Previous photo"
        onClick={() => step(-1)}
      >
        <ArrowLeft />
      </button>
      <button
        className="circle"
        aria-label="Next photo"
        onClick={() => step(1)}
      >
        <ArrowRight />
      </button>
    </>
  );
}

export function Gallery() {
  const [index, setIndex] = useState<number | null>(null);
  return (
    <>
      <div className="gallery-grid grid grid-cols-2 md:grid-cols-3 gap-x-4 md:gap-x-8 gap-y-8">
        {gallery.map((photo, i) => (
          <figure className="gallery-item reveal" key={photo.name}>
            <a
              href={"assets/" + photo.name + ".webp"}
              data-gallery=""
              aria-label={"Enlarge photo of " + photo.title.toLowerCase()}
              onClick={(event) => {
                if (
                  event.metaKey ||
                  event.ctrlKey ||
                  event.shiftKey ||
                  event.altKey
                )
                  return;
                event.preventDefault();
                event.currentTarget.focus({ preventScroll: true });
                setIndex(i);
              }}
            >
              <Picture
                file={photo.name}
                avifSet={"assets/" + photo.name + "-small.avif"}
                alt={photo.alt}
                width="640"
                height={photo.name === "garden-at-dusk" ? 640 : 480}
                loading="lazy"
                decoding="async"
              />
            </a>
            <figcaption>{photo.title}</figcaption>
          </figure>
        ))}
      </div>
      {index !== null && (
        <Viewer
          index={index}
          close={() => setIndex(null)}
          select={setIndex}
          step={(delta) =>
            setIndex((i) => i === null ? null : (i + delta + gallery.length) % gallery.length)
          }
        />
      )}
    </>
  );
}

// Only mount photos people ask for. Keep the last one visible as the next loads.
function HeroPhotos({ slide }: { slide: number }) {
  const [loaded, setLoaded] = useState([0]);
  const [visible, setVisible] = useState(0);
  const [moving, setMoving] = useState([0]);
  const ready = loaded.includes(slide) ? slide : visible;
  useEffect(() => {
    setVisible(ready);
    setMoving((active) =>
      active.includes(ready) ? active : [...active, ready],
    );
  }, [ready]);
  return (
    <div className="hero-photos">
      {slides.map(({ name, alt }, i) => {
        if (!loaded.includes(i) && slide !== i) return null;
        return (
          <picture
            key={name}
            aria-hidden={ready !== i}
            data-zoom={moving.includes(i)}
            onTransitionEnd={(event) => {
              // Reset the scale only after the outgoing photo is transparent.
              if (event.propertyName === "opacity" && ready !== i) {
                setMoving((active) => active.filter((index) => index !== i));
              }
            }}
          >
            {i === 0 && (
              <source
                type="image/avif"
                media="(max-aspect-ratio: 4/5)"
                srcSet="assets/ridge-portrait.avif"
              />
            )}
            <source type="image/avif" srcSet={"assets/" + name + ".avif"} />
            {i === 0 && (
              <source
                media="(max-aspect-ratio: 4/5)"
                srcSet="assets/ridge-portrait.webp"
              />
            )}
            <img
              src={"assets/" + name + ".webp"}
              alt={alt}
              width="1600"
              height="1200"
              fetchPriority="high"
              onLoad={({ currentTarget }) => {
                if (loaded.includes(i)) return;
                // Give even cached photos a transparent frame before the crossfade.
                const show = () =>
                  requestAnimationFrame(() =>
                    requestAnimationFrame(() =>
                      setLoaded((prev) =>
                        prev.includes(i) ? prev : [...prev, i],
                      ),
                    ),
                  );
                currentTarget.decode().then(show, show);
              }}
            />
          </picture>
        );
      })}
    </div>
  );
}

function useHeroMotion() {
  const hero = useRef<HTMLElement>(null);
  useEffect(() => {
    // Let the browser drive the effect directly where scroll timelines exist.
    if (
      CSS.supports("animation-timeline: view()") &&
      CSS.supports("animation-range: exit 0% exit 100%")
    )
      return;
    const element = hero.current!;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const photos = element.querySelector<HTMLElement>(".hero-photos")!;
    const content = element.querySelector<HTMLElement>(".hero-content")!;
    let height = element.offsetHeight;
    function update() {
      frame = 0;
      const progress = Math.max(0, Math.min(1, window.scrollY / height));
      const fade = Math.min(1, progress / 0.6);
      content.style.setProperty(
        "--fade",
        String(1 - fade * fade * (3 - 2 * fade)),
      );
      photos.style.transform = "translate3d(0," + progress * 3 + "%,0)";
    }
    function requestUpdate() {
      if (!frame && window.scrollY <= height)
        frame = requestAnimationFrame(update);
    }
    function sync() {
      cancelAnimationFrame(frame);
      frame = 0;
      if (preference.matches) {
        window.removeEventListener("scroll", requestUpdate);
        content.style.removeProperty("--fade");
        photos.style.removeProperty("transform");
        return;
      }
      height = element.offsetHeight;
      update();
      window.addEventListener("scroll", requestUpdate, { passive: true });
    }
    sync();
    preference.addEventListener("change", sync);
    const resize = new ResizeObserver(sync);
    resize.observe(element);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", requestUpdate);
      resize.disconnect();
      preference.removeEventListener("change", sync);
    };
  }, []);
  return hero;
}

export function Hero() {
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [canRotate, setCanRotate] = useState(false);
  const hero = useHeroMotion();
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const element = hero.current!;
    let inView = false;
    const sync = () =>
      setCanRotate(!motion.matches && !document.hidden && inView);
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.intersectionRatio > 0.5;
        sync();
      },
      { threshold: [0, 0.5, 1] },
    );
    observer.observe(element);
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [hero]);
  const rotating = canRotate && !paused && !hovered;
  useEffect(() => {
    if (!rotating) return;
    const timer = window.setInterval(
      () => setSlide((index) => (index + 1) % slides.length),
      8500,
    );
    return () => window.clearInterval(timer);
  }, [rotating]);
  function changeSlide(delta: number) {
    setPaused(true);
    setSlide((current) => (current + delta + slides.length) % slides.length);
  }
  const swipe = usePhotoSwipe(changeSlide);
  return (
    <section
      ref={hero}
      className="hero"
      data-in-view={canRotate}
      {...swipe}
      onFocus={(event) => {
        if (event.target.matches(":focus-visible")) setPaused(true);
      }}
      aria-label="Boyani Ridge photographs"
      aria-roledescription="carousel"
    >
      <HeroPhotos slide={slide} />
      <div className="hero-content">
        <p className="eyebrow flex items-center justify-center gap-4">
          Kilifi County · Kenya
        </p>
        <h1>
          <span>A private home</span> <span>in Rabai</span>
        </h1>
        <a className="button button-coral" href="contact.html">
          Enquire about your stay
        </a>
      </div>
      <div className="hero-bottom flex items-center justify-between">
        <a
          className="hero-down flex items-center gap-3"
          href="#the-home"
          aria-label="Explore the house"
        >
          <span className="circle">
            <ArrowDown size={20} />
          </span>
          <span>Explore the house</span>
        </a>
        <div
          className="hero-switch flex items-center gap-2"
          onPointerEnter={(e) => {
            if (e.pointerType === "mouse") setHovered(true);
          }}
          onPointerLeave={() => setHovered(false)}
        >
          <button
            className="rotation circle"
            type="button"
            aria-label={paused ? "Play slideshow" : "Pause slideshow"}
            onClick={() => setPaused(!paused)}
          >
            {paused ? <Play size={15} /> : <Pause size={15} />}
          </button>
          <span className="counter mr-3" aria-hidden="true">
            0{slide + 1}
            <i />0{slides.length}
          </span>
          <span
            className="sr-only"
            aria-live={rotating ? "off" : "polite"}
            aria-atomic="true"
          >
            Photo {slide + 1} of {slides.length}. {slides[slide].alt}.
          </span>
          <Controls step={changeSlide} />
        </div>
      </div>
    </section>
  );
}
