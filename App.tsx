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
    if (
      !("IntersectionObserver" in window) ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("visible-photo");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "96px 0px" },
    );
    const groups = [
      ".property-facts > div, .estate-copy, .explore-copy",
      ".location-intro, .location-details, .contact-copy",
      ".privacy-head,.privacy-body section,.footer-invite > *, .footer-main > *",
    ];
    document
      .querySelectorAll(groups.join(","))
      .forEach((el) => el.classList.add("reveal"));
    // Never hide content that was already painted before hydration.
    const pending = Array.from(document.querySelectorAll(".reveal")).filter(
      (el) => el.getBoundingClientRect().top >= window.innerHeight,
    );
    for (const el of pending) {
      el.classList.add("awaiting-reveal");
      observer.observe(el);
    }
    return () => observer.disconnect();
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
