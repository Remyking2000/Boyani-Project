import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Play, X } from "lucide-react";

const slides = [
  ["ridge-at-dusk", "Boyani Ridge above flowering hedges at dusk"],
  ["terrace", "A shaded veranda overlooking the hillside"],
  ["house", "Courtyard and upper balcony of Boyani Ridge"],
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
  step?: (delta: number) => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const swipe = usePhotoSwipe(step);
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog
      {...swipe}
      ref={ref}
      aria-label="Boyani Ridge media viewer"
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") step?.(-1);
        if (e.key === "ArrowRight") step?.(1);
      }}
    >
      <button
        className="circle absolute top-4 right-4"
        aria-label="Close"
        onClick={close}
      >
        <X />
      </button>
      {children}
      {step && (
        <div className="flex gap-4 justify-center mt-3">
          <Controls step={step} />
        </div>
      )}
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
export function Gallery({ children }: { children: ReactNode }) {
  const [index, setIndex] = useState<number | null>(null);
  const grid = useRef<HTMLDivElement>(null);
  const photos = grid.current?.querySelectorAll("img");
  return (
    <>
      <div
        ref={grid}
        className="grid grid-cols-2 md:grid-cols-3 gap-x-4 md:gap-x-8 gap-y-10"
        onClick={(event) => {
          const link = (event.target as Element).closest("a");
          if (!link) return;
          event.preventDefault();
          setIndex(
            Array.from(grid.current!.querySelectorAll("a")).indexOf(link),
          );
        }}
      >
        {children}
      </div>
      {photos && index !== null && (
        <Viewer
          close={() => setIndex(null)}
          step={(delta) =>
            setIndex((index + delta + photos.length) % photos.length)
          }
        >
          <img src={photos[index].src} alt={photos[index].alt} />
          <p className="text-sm mt-3 text-center" aria-live="polite">
            {photos[index].alt}
          </p>
        </Viewer>
      )}
    </>
  );
}
export function Hero() {
  const [slide, setSlide] = useState(0);
  function changeSlide(delta: number) {
    setSlide((current) => (current + delta + slides.length) % slides.length);
  }
  const [film, setFilm] = useState(false);
  const swipe = usePhotoSwipe(film ? undefined : changeSlide);
  const hero = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = hero.current!;
    function update() {
      const progress = Math.min(1, Math.max(0, scrollY / el.offsetHeight));
      el.style.setProperty("--fade", String(Math.max(0, 1 - progress * 1.8)));
      el.style.setProperty("--shift", progress * 12 + "%");
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  const [name, alt] = slides[slide];
  return (
    <section ref={hero} className="hero" {...swipe}>
      <picture key={name}>
        {slide === 0 && (
          <source
            media="(max-width:650px)"
            srcSet="assets/ridge-at-dusk-small.webp 1x, assets/ridge-at-dusk.webp 2x"
          />
        )}
        <img src={"assets/" + name + ".webp"} alt={alt} fetchPriority="high" />
      </picture>
      <div className="hero-content">
        <p className="eyebrow flex items-center justify-center gap-4">
          Rabai, Kilifi · Kenya
        </p>
        <h1>
          Escape to
          <br />
          tranquil <em>luxury</em>
        </h1>
        <a className="button button-coral" href="contact.html">
          Enquire about your stay <ArrowUpRight size={19} />
        </a>
      </div>
      <div className="hero-bottom flex items-center justify-between">
        <button
          onClick={() => setFilm(true)}
          className="flex items-center gap-3"
        >
          <span className="circle">
            <Play fill="currentColor" size={14} />
          </span>
          Watch film
        </button>
        <div className="flex items-center gap-2">
          <span className="counter mr-3" aria-live="polite">
            0{slide + 1} <i /> 03
          </span>
          <Controls step={changeSlide} />
        </div>
      </div>
      {film && (
        <Viewer close={() => setFilm(false)}>
          <video
            controls
            playsInline
            autoPlay
            muted
            src="assets/garden.mp4"
            aria-label="A silent walk past the garden hedges, house and flowers at dusk"
          />
        </Viewer>
      )}
    </section>
  );
}
