import { ArrowUpRight } from "lucide-react";
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-main">
          <div className="footer-identity">
            <a
              className="brand footer-brand"
              href="index.html"
              aria-label="Boyani Ridge home"
            >
              <img src="assets/boyani-mark.svg" width="43" height="43" alt="" />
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
            <a href="index.html#explore">Explore Rabai</a>
            <a href="index.html#gallery">Photo Gallery</a>
          </nav>
          <div className="footer-contact">
            <h2>Get in touch</h2>
            <a className="footer-phone" href="tel:+254722832123">
              0722 832123
            </a>
            <a href="contact.html">
              Contact Us <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <small>© {new Date().getFullYear()} Boyani Ridge</small>
          <a href="privacy.html">Privacy Policy</a>
          <a className="back-top" href="#top">
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
