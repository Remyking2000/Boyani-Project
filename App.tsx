import { useEffect } from "react";
import Header from "./Header";
import Home from "./Home";
import Contact from "./Contact";
import Stay from "./Stay";
import Events from "./Events";
import Privacy from "./Privacy";
import Footer from "./Footer";
import { installPageScroll } from "./pageScroll";

export default function App({ page }: { page: string }) {
  const Page =
    page === "contact.html"
      ? Contact
      : page === "privacy.html"
        ? Privacy
        : page === "stay.html"
          ? Stay
          : page === "events.html"
            ? Events
            : Home;
  useEffect(installPageScroll, []);
  useEffect(() => {
    const groups = [
      ".property-facts > div, .estate-copy, .explore-copy",
      ".location-intro, .location-details, .contact-copy",
      ".privacy-head,.privacy-body section,.footer-invite > *, .footer-main > *",
    ];
    document
      .querySelectorAll(groups.join(","))
      .forEach((el) => el.classList.add("reveal"));
    if (CSS.supports("animation-timeline: view(block 0px)") || !("IntersectionObserver" in window)) return;

    // Match the CSS view timeline on browsers without scroll-driven animations.
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const nearby = new Set<HTMLElement>();
    let frame = 0;
    function update() {
      frame = 0;
      const height = innerHeight;
      const samples = Array.from(nearby, (el) => {
        const rect = el.getBoundingClientRect();
        const edge = Math.min(height - rect.top, rect.bottom);
        const progress = Math.max(0, Math.min(1, edge / ((height + rect.height) * 0.1)));
        return { el, progress };
      });
      for (const { el, progress } of samples) {
        el.style.setProperty("--visibility", String(progress));
      }
    }
    function schedule() {
      if (!frame && nearby.size) frame = requestAnimationFrame(update);
    }
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const el = entry.target as HTMLElement;
        if (entry.isIntersecting) nearby.add(el);
        else nearby.delete(el);
      }
      schedule();
    }, { rootMargin: "160px 0px" });
    function stop() {
      observer.disconnect();
      nearby.clear();
      cancelAnimationFrame(frame);
      frame = 0;
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    }
    function configure() {
      stop();
      if (reduced.matches) return;
      document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule);
    }
    configure();
    reduced.addEventListener("change", configure);
    return () => {
      stop();
      reduced.removeEventListener("change", configure);
    };
  }, []);
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header page={page} />
      <Page />
      <Footer home={Page === Home} />
    </>
  );
}
