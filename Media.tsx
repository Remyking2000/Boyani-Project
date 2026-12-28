import Picture from "./Picture";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowDown,
  Pause,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Maximize2,
  Play,
  X,
} from "lucide-react";

const slides = [
  { name: "ridge-at-dusk", alt: "Boyani Ridge above flowering hedges at dusk" },
  { name: "terrace", alt: "A shaded veranda overlooking the hillside" },
  { name: "pool-courtyard", alt: "Swimming pool beside palms and a shaded pavilion at Boyani Ridge" },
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
    title: "The staircase",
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
];

function usePhotoSwipe(step?: (delta: number) => void) {
  const start = useRef<React.Touch | null>(null);
  return {
    onTouchStart(event: React.TouchEvent) {
      start.current = event.touches.length === 1 ? event.touches[0] : null;
    },
    onTouchEnd(event: React.TouchEvent) {
      const origin = start.current;
      start.current = null;
      if (!origin || !step) return;
      const end = event.changedTouches[0];
      const dx = end.clientX - origin.clientX;
      const dy = end.clientY - origin.clientY;
      if (Math.abs(dx) > Math.max(50, Math.abs(dy) * 1.5)) {
        step(dx < 0 ? 1 : -1);
      }
    },
  };
}

function Viewer({
  children,
  close,
  step,
}: {
  children: ReactNode;
  close: () => void;
  step: (delta: number) => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const swipe = usePhotoSwipe(step);
  useEffect(() => {
    const dialog = ref.current!;
    const previousFocus = document.activeElement;
    dialog.showModal();
    return () => {
      dialog.close();
      if (previousFocus instanceof HTMLElement)
        previousFocus.focus({ preventScroll: true });
    };
  }, []);
  return (
    <dialog
      {...swipe}
      ref={ref}
      aria-label="Photo gallery"
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") step(-1);
        if (e.key === "ArrowRight") step(1);
      }}
    >
      <button
        className="circle viewer-close"
        aria-label="Close"
        onClick={close}
      >
        <X />
      </button>
      {children}
      <div className="flex gap-4 justify-center mt-3">
        <Controls step={step} />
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
  const current = index === null ? null : gallery[index];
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
              <Maximize2 size={18} />
            </a>
            <figcaption>{photo.title}</figcaption>
          </figure>
        ))}
      </div>
      {current && index !== null && (
        <Viewer
          close={() => setIndex(null)}
          step={(delta) =>
            setIndex((index + delta + gallery.length) % gallery.length)
          }
        >
          <Picture key={current.name} file={current.name} alt={current.alt} />
          <p className="mt-3 text-center" role="status">
            {current.title}{" "}
            <span className="ml-4 text-sm">
              {index + 1} / {gallery.length}
            </span>
          </p>
        </Viewer>
      )}
    </>
  );
}

// The outgoing photo is cropped to the same five columns and three rows
// as the hero grid. Each cell shares the browser's decoded image.
function PhotoPages({
  src,
  reverse,
  zoom,
}: {
  src: string;
  reverse: boolean;
  zoom: string;
}) {
  return (
    <div className="photo-pages" aria-hidden="true" data-reverse={reverse}>
      {Array.from({ length: 15 }, (_, index) => {
        const column = index % 5;
        const row = Math.floor(index / 5);
        const delay = (reverse ? 4 - column : column) * 115 + row * 90;
        return (
          <div key={index} style={{ animationDelay: delay + "ms" }}>
            <img
              src={src}
              alt=""
              style={{
                left: -column * 100 + "%",
                top: -row * 100 + "%",
                transform: zoom,
              }}
            />
          </div>
        );
      })}
    </div>
  );
}

function HeroPhotos({ slide }: { slide: number }) {
  const [loaded, setLoaded] = useState([0]);
  const [visible, setVisible] = useState(0);
  const [pages, setPages] = useState<React.ComponentProps<
    typeof PhotoPages
  > | null>(null);
  const photos = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // Finish the current turn before showing the latest requested photo.
    if (pages || slide === visible || !loaded.includes(slide)) return;
    const image = photos.current?.querySelector<HTMLImageElement>(
      'picture[aria-hidden="false"] img',
    );
    if (
      image?.naturalWidth &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setPages({
        src: image.currentSrc,
        reverse: slide === (visible + slides.length - 1) % slides.length,
        zoom: getComputedStyle(image).transform,
      });
    }
    setVisible(slide);
  }, [slide, loaded, visible, pages]);
  useEffect(() => {
    if (!pages) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const finish = () => setPages(null);
    const turns = photos
      .current!.querySelector(".photo-pages")!
      .getAnimations({ subtree: true });
    Promise.all(turns.map((turn) => turn.finished)).then(finish, finish);
    motion.addEventListener("change", finish);
    return () => motion.removeEventListener("change", finish);
  }, [pages]);
  return (
    <div className="hero-photos" ref={photos}>
      {slides.map(({ name, alt }, i) => {
        if (!loaded.includes(i) && slide !== i) return null;
        return (
          <picture key={name} aria-hidden={visible !== i}>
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
                const show = () =>
                  setLoaded((prev) => (prev.includes(i) ? prev : [...prev, i]));
                currentTarget.decode().then(show, show);
              }}
            />
          </picture>
        );
      })}
      {pages && <PhotoPages {...pages} />}
    </div>
  );
}

function useHeroMotion() {
  const hero = useRef<HTMLElement>(null);
  useEffect(() => {
    const element = hero.current!;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let height = element.offsetHeight;
    function update() {
      frame = 0;
      const progress = Math.max(0, Math.min(1, window.scrollY / height));
      element.style.setProperty(
        "--fade",
        String(Math.max(0, 1 - progress * 1.85)),
      );
      element.style.setProperty("--shift", progress * 12 + "%");
    }
    function requestUpdate() {
      if (!frame && window.scrollY < height + window.innerHeight)
        frame = requestAnimationFrame(update);
    }
    function sync() {
      window.removeEventListener("scroll", requestUpdate);
      cancelAnimationFrame(frame);
      frame = 0;
      if (preference.matches) {
        element.style.removeProperty("--fade");
        element.style.removeProperty("--shift");
        return;
      }
      height = element.offsetHeight;
      update();
      window.addEventListener("scroll", requestUpdate, { passive: true });
    }
    sync();
    preference.addEventListener("change", sync);
    window.addEventListener("resize", sync);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", sync);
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
          Rabai, Kilifi · Kenya
        </p>
        <h1>
          <span>Escape to</span>{" "}
          <span>
            tranquil <em>luxury</em>
          </span>
        </h1>
        <a className="button button-coral" href="contact.html">
          Enquire about your stay <ArrowUpRight size={19} />
        </a>
      </div>
      <div className="hero-bottom flex items-center justify-between">
        <a
          className="hero-down flex items-center gap-3"
          href="#the-home"
          aria-label="Discover the home"
        >
          <span className="circle">
            <ArrowDown size={20} />
          </span>
          <span>Discover the home</span>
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
