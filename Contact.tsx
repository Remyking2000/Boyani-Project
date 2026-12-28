import { ArrowUpRight } from "lucide-react";
export default function Contact() {
  return (
    <main id="main" className="contact-main">
      <section className="contact-hero" aria-labelledby="contact-title">
        <div className="contact-copy">
          <p className="eyebrow section-label">Contact Us</p>
          <h1 id="contact-title">
            Plan your <em>stay.</em>
          </h1>
          <p>
            Call us to ask about staying at Boyani Ridge, or for help finding
            your way to the house.
          </p>
          <a className="button button-coral" href="tel:+254722832123">
            Call 0722 832123 <ArrowUpRight size={18} />
          </a>
          <p className="contact-location">Rabai, Kilifi County, Kenya</p>
        </div>
        <figure className="contact-photo">
          <img
            src="assets/ridge-at-dusk.webp"
            alt="Boyani Ridge above the garden at dusk"
            width="1600"
            height="1200"
            fetchPriority="high"
          />
        </figure>
      </section>

      <section
        className="wrap contact-details"
        aria-label="Enquiries and travel"
      >
        <div className="arrival">
          <p className="eyebrow section-label">Getting Here</p>
          <h2>
            Up in <em>the hills.</em>
          </h2>
          <dl className="travel">
            <div>
              <dt>From the train station</dt>
              <dd>Approx. 45 minutes</dd>
            </div>
            <div>
              <dt>From the airport</dt>
              <dd>Approx. 50 minutes</dd>
            </div>
          </dl>
          <p>
            Travel times are approximate. Please call for directions before
            travelling.
          </p>
        </div>
        <div className="form-card">
          <h2>Send an enquiry</h2>
          <p id="form-status">
            Online enquiries are currently unavailable. Please call{" "}
            <a href="tel:+254722832123">0722 832123</a>.
          </p>
          <fieldset disabled aria-describedby="form-status">
            <legend className="visually-hidden">Enquiry form preview</legend>
            <div className="grid gap-4 sm:grid-cols-2">
              <label htmlFor="name">
                Name
                <input id="name" type="text" autoComplete="off" />
              </label>
              <label htmlFor="email">
                Email
                <input id="email" type="email" autoComplete="off" />
              </label>
            </div>
            <label htmlFor="message">
              Message
              <textarea id="message" rows={3} autoComplete="off"></textarea>
            </label>
            <button className="button" type="button" disabled>
              Send enquiry <ArrowUpRight size={18} />
            </button>
          </fieldset>
          <a className="form-privacy" href="privacy.html">
            Privacy Policy
          </a>
        </div>
      </section>
    </main>
  );
}
