import Picture from "./Picture";
import { useRef, useState } from "react";
import Location from "./Location";

function EnquiryForm() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [draft, setDraft] = useState<string[]>([]);
  return (
    <form
      className="enquiry reveal"
      aria-labelledby="enquiry-title"
      onSubmit={(event) => {
        event.preventDefault();
        const fields = event.currentTarget.querySelectorAll<
          HTMLInputElement | HTMLTextAreaElement
        >("input, textarea");
        const message = event.currentTarget.querySelector("textarea");
        if (message && !message.value.trim()) {
          message.setCustomValidity("What would you like to ask us?");
          message.reportValidity();
          return;
        }
        setDraft(Array.from(fields, (field) => field.value.trim()));
        dialog.current?.showModal();
      }}
    >
      <h2 id="enquiry-title">Your stay</h2>
      <p>
        Preview only. Jot down your questions here before you call.
      </p>
      <div className="enquiry-fields">
        <label>
          Full name
          <input
            autoComplete="name"
            placeholder="Your name"
            required
            maxLength={100}
            pattern=".*\S.*"
          />
        </label>
        <label>
          Email address
          <input
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
            maxLength={254}
          />
        </label>
        <label>
          Preferred dates <span>(optional)</span>
          <input placeholder="e.g. 12–16 June" maxLength={100} />
        </label>
        <label>
          Guests <span>(optional)</span>
          <input
            type="number"
            inputMode="numeric"
            min="1"
            max="8"
            placeholder="Up to 8 guests"
          />
        </label>
        <label>
          Message
          <textarea
            placeholder="What would you like to know about the house?"
            rows={3}
            onInput={(event) => event.currentTarget.setCustomValidity("")}
            required
            maxLength={1500}
          />
        </label>
      </div>
      <div className="enquiry-actions">
        <button type="submit" className="button">
          Preview enquiry
        </button>
        <a href="privacy.html">Privacy policy</a>
      </div>
      <dialog ref={dialog} className="draft" aria-labelledby="draft-title">
        <h2 id="draft-title">Your enquiry</h2>
        <p>
          Nothing has been sent. Call us on{" "}
          <a href="tel:+254722832123">0722 832123</a>.
        </p>
        <dl>
          {draft.map(
            (value, index) =>
              value && (
                <div key={index}>
                  <dt>
                    {
                      ["Name", "Email", "Preferred dates", "Guests", "Message"][
                        index
                      ]
                    }
                  </dt>
                  <dd>{value}</dd>
                </div>
              ),
          )}
        </dl>
        <button
          type="button"
          className="button"
          onClick={() => dialog.current?.close()}
        >
          Back to form
        </button>
      </dialog>
    </form>
  );
}

export default function Contact() {
  return (
    <main id="main" className="contact-main" tabIndex={-1}>
      <section className="contact-hero" aria-labelledby="contact-title">
        <div className="contact-copy">
          <p className="eyebrow section-label">Contact Us</p>
          <h1 id="contact-title">Plan your stay</h1>
          <p>
            Have dates in mind? Call us to check availability and rates. We’re
            happy to answer questions about the house or help you find your way
            here.
          </p>
          <a className="button button-coral" href="tel:+254722832123">
            Call 0722 832123
          </a>
          <a className="text-link" href="#location">
            View the map
          </a>
        </div>
        <figure className="contact-photo">
          <Picture
            file="garden-at-dusk"
            avifSet="assets/garden-at-dusk-small.avif 640w, assets/garden-at-dusk.avif 1080w"
            sizes="100vw"
            alt="The path lined with hedges beneath the balconies of Boyani Ridge at sunset"
            width="1080"
            height="1080"
            fetchPriority="high"
          />
        </figure>
        <EnquiryForm />
      </section>
      <Location />
    </main>
  );
}
