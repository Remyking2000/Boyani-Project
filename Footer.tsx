import { ArrowUp, ArrowUpRight } from "lucide-react";
import { directions } from "./Location";

export default function Footer({ home }: { home: boolean }) {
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
            <h2>Come stay with us</h2>
            <a className="button button-coral" href="contact.html">
              Enquire about your stay <ArrowUpRight size={19} />
            </a>
          </div>
        )}
        <div className="footer-main">
          <div className="footer-identity">
            <a className="brand footer-brand" href="index.html">
              <img src="assets/boyani-mark.svg" width="58" height="58" alt="" />
              <span>
                Boyani Ridge<small>HOLIDAY HOME</small>
              </span>
            </a>
            <p>
              A private hillside holiday home
              <br />
              in Rabai, Kilifi County, Kenya.
            </p>
          </div>
          <nav className="footer-nav" aria-label="Footer navigation">
            <h2>Explore</h2>
            <a href="index.html#the-home">The Home</a>
            <a href="stay.html">Amenities &amp; Stay</a>
            <a href="events.html">Events &amp; Gatherings</a>
            <a href="index.html#explore">Explore Rabai</a>
            <a href="index.html#gallery">Photo Gallery</a>
            <a href="index.html#location">Location</a>
          </nav>
          <div className="footer-contact">
            <h2>Get in touch</h2>
            <a className="footer-phone" href="tel:+254722832123">
              0722 832123
            </a>
            <a href="contact.html">
              Contact Us <ArrowUpRight size={16} />
            </a>
            <a href={directions}>
              Google Maps <ArrowUpRight size={16} />
            </a>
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
