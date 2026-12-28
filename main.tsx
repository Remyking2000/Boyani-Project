import { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { Menu, X, ArrowUpRight } from "lucide-react";
import Home from "./Home";
import Contact from "./Contact";
import Privacy from "./Privacy";
import Footer from "./Footer";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "@fontsource-variable/manrope/index.css";
import "./styles.css";

const page = location.pathname.split("/").pop();
const Page =
  page === "contact.html" ? Contact : page === "privacy.html" ? Privacy : Home;
function App() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    function dismiss(event: PointerEvent) {
      if (!(event.target as Element).closest(".site-header")) setOpen(false);
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);
  useEffect(() => {
    const observer = new IntersectionObserver((entries) =>
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible-photo");
          observer.unobserve(entry.target);
        }
      }),
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    if (location.hash)
      document
        .getElementById(location.hash.slice(1))
        ?.scrollIntoView({ behavior: "instant" });
    return () => observer.disconnect();
  }, []);
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header
        className="site-header"
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            setOpen(false);
            document.getElementById("toggle")?.focus();
          }
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
        }}
      >
        <a href="index.html" className="brand">
          <img src="assets/boyani-mark.svg" alt="" width="44" />
          Boyani Ridge
        </a>
        <button
          id="toggle"
          aria-label="Toggle navigation"
          aria-expanded={open}
          aria-controls="links"
          className="md:hidden p-3"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          id="links"
          className={open ? "flex" : "hidden md:flex"}
          onClick={() => setOpen(false)}
        >
          <a href="index.html#the-home">The Home</a>
          <a href="index.html#explore">Explore Rabai</a>
          <a href="index.html#gallery">Gallery</a>
          <a className="nav-contact" href="contact.html">
            Contact Us <ArrowUpRight size={16} />
          </a>
        </nav>
      </header>
      <Page />
      <Footer />
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
