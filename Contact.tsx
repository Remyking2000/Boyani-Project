import Picture from "./Picture";
import { ArrowDown, Phone } from "lucide-react";
import Location from "./Location";

export default function Contact() {
  return (
    <main id="main" className="contact-main" tabIndex={-1}>
      <section className="contact-hero" aria-labelledby="contact-title">
        <div className="contact-copy">
          <p className="eyebrow section-label">Contact Us</p>
          <h1 id="contact-title">
            Plan your <em>stay.</em>
          </h1>
          <p>
            Call us at Boyani Ridge to ask about dates, talk through your stay
            or find your way to the house.
          </p>
          <a className="button button-coral" href="tel:+254722832123">
            <Phone size={18} /> Call 0722 832123
          </a>
          <a className="text-link" href="#location">
            View the map <ArrowDown size={17} />
          </a>
        </div>
        <figure className="contact-photo">
          <Picture
            file="garden-at-dusk"
            avifSet="assets/garden-at-dusk-small.avif 640w, assets/garden-at-dusk.avif 1080w"
            sizes="(max-width: 767px) 88vw, 44vw"
            alt="The path lined with hedges beneath the balconies of Boyani Ridge at sunset"
            width="1080"
            height="1080"
            fetchPriority="high"
          />
        </figure>
      </section>
      <Location />
    </main>
  );
}
