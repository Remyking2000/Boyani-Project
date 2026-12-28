import { useEffect } from "react";
import Header from "./Header";
import Home from "./Home";
import Contact from "./Contact";
import Privacy from "./Privacy";
import Footer from "./Footer";

export default function App({ page }: { page: string }) {
  const Page =
    page === "contact.html"
      ? Contact
      : page === "privacy.html"
        ? Privacy
        : Home;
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
      { rootMargin: "0px 0px -4% 0px" },
    );
    const groups = [
      ".editorial-head > *, .property-facts > div, .estate-copy, .explore-copy",
      ".gallery-section h2, .location-intro, .location-details, .contact-copy,.contact-photo",
      ".privacy-head,.privacy-body section,.footer-invite > *, .footer-main > *",
    ];
    document
      .querySelectorAll(groups.join(","))
      .forEach((el) => el.classList.add("reveal"));
    document
      .querySelectorAll(".reveal, .section-label")
      .forEach((el) => observer.observe(el));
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
