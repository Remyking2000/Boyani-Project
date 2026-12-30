import { ArrowUp } from "lucide-react";
import { directions } from "./Location";

export default function Footer({ home }: { home: boolean }) {
  const homePath = home ? "" : "index.html";
  return (
    <footer className="site-footer">
      <img
        className="footer-relief"
        src="assets/ridge-contours.png"
        width="1215"
        height="802"
        loading="lazy"
        alt=""
      />
      <div className="footer-inner">
        {home && (
          <div className="footer-invite">
            <h2 className="reveal">Come stay with us</h2>
            <a className="button button-coral reveal" href="contact.html">
              Ask about dates and rates
            </a>
          </div>
        )}
        <div className="footer-main">
          <div className="footer-identity reveal">
            <a className="brand footer-brand" href={home ? "#top" : "index.html"}>
              <img src="assets/boyani-mark.svg" width="68" height="68" alt="" />
              <span>
                Boyani Ridge<small>HOLIDAY HOME</small>
              </span>
            </a>
            <p>Rabai, Kilifi County, Kenya</p>
          </div>
          <nav className="footer-nav reveal" aria-label="Footer navigation">
            <h2>Explore</h2>
            <a href={homePath + "#the-home"}>The Home</a>
            <a href="stay.html">Stay</a>
            <a href="events.html">Events</a>
            <a href={homePath + "#explore"}>Explore Rabai</a>
            <a href={homePath + "#gallery"}>Photo gallery</a>
            <a href={homePath + "#location"}>Location</a>
          </nav>
          <div className="footer-contact reveal">
            <h2>Get in touch</h2>
            <a className="footer-phone" href="tel:+254722832123">
              0722 832123
            </a>
            <a href="contact.html">Contact us</a>
            <a href={directions}>Google Maps</a>
          </div>
        </div>
        <div className="footer-bottom">
          <small>© {new Date().getFullYear()} Boyani Ridge</small>
          <a href="privacy.html">Privacy Policy</a>
          <a className="back-top" href="#top">
            Back to top <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
