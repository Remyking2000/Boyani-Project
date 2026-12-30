import Picture from "./Picture";
import { useRef, useState } from "react";
import Location from "./Location";
import { TravelDates, Travellers } from "./TravelFields";

function EnquiryForm() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [draft, setDraft] = useState<[string, string][]>([]);
  return (
    <form
      className="enquiry reveal"
      method="dialog"
      aria-labelledby="enquiry-title"
      onSubmit={(event) => {
        event.preventDefault();
        const fields = new FormData(event.currentTarget);
        const message = event.currentTarget.querySelector("textarea");
        if (message && !message.value.trim()) {
          message.setCustomValidity("What would you like to ask us?");
          message.reportValidity();
          return;
        }
        setDraft(Array.from(fields, ([name, value]) => [name, String(value).trim()]));
        dialog.current?.showModal();
      }}
    >
      <h2 id="enquiry-title">Your stay</h2>
      <p>
        Preview only. Use this form to plan your call. Your details stay in
        your browser.
      </p>
      <div className="enquiry-fields">
        <label>
          Full name
          <input
            autoComplete="name"
            name="Name"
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
            name="Email"
            autoComplete="email"
            placeholder="you@example.com"
            required
            maxLength={254}
          />
        </label>
        <label className="enquiry-wide">
          Phone number <span>(optional)</span>
          <input
            type="tel"
            name="Phone number"
            autoComplete="tel"
            placeholder="Your phone number"
            maxLength={40}
          />
        </label>
        <TravelDates />
        <Travellers />
        <label className="enquiry-wide">
          Message
          <textarea
            name="Message"
            placeholder="What would you like to ask about your stay?"
            rows={4}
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
          Nothing has been sent. To check dates and rates, call us on{" "}
          <a href="tel:+254722832123">0722 832123</a>.
        </p>
        <dl>
          {draft.map(
            ([name, value]) =>
              value && (
                <div key={name}>
                  <dt>{name}</dt>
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
        <div className="contact-copy reveal">
          <p className="eyebrow section-label">Contact Us</p>
          <h1 id="contact-title">Plan your stay</h1>
          <p>
            Call us with your dates and the number of people coming. We’ll
            check availability, talk you through the rates and answer any
            questions about the house.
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
