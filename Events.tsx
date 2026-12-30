import Picture from "./Picture";

export default function Events() {
  return (
    <main className="event-main visit-page" id="main" tabIndex={-1}>
      <section className="wrap visit-lead" aria-labelledby="event-title">
        <div className="visit-intro">
          <p className="eyebrow section-label">Events &amp; gatherings</p>
          <h1 id="event-title">Gather in Rabai</h1>
          <p>
            We host weddings, birthdays and conferences by prior arrangement
            at our home in the Rabai hills. The garden slopes away from the
            house, with a covered terrace beside it.
          </p>
          <p>
            Give us a call while you’re choosing a date. We can help you
            work out whether the space will suit your plans.
          </p>
          <a className="text-link" href="tel:+254722832123">
            Call about your event
          </a>
        </div>
        <figure className="visit-photo">
          <Picture
            file="covered-terrace"
            avifSet="assets/covered-terrace-small.avif 640w, assets/covered-terrace.avif 1280w"
            sizes="(max-width: 767px) 86vw, 47vw"
            alt="Timber stools and a long counter under the woven roof of the covered terrace"
            width="1280"
            height="960"
            fetchPriority="high"
          />
          <figcaption>The covered terrace at Boyani Ridge</figcaption>
        </figure>
      </section>
      <section className="visit-details" aria-labelledby="occasions-title">
        <div className="wrap visit-spread">
          <div className="visit-copy reveal">
            <h2 id="occasions-title">What are you planning?</h2>
            <dl className="visit-list">
              <div>
                <dt>Weddings</dt>
                <dd>
                  Are you thinking of a ceremony, a reception or both? Let us
                  know how many guests you’d like to invite.
                </dd>
              </div>
              <div>
                <dt>Birthdays</dt>
                <dd>
                  Tell us a little about the person you’re celebrating and
                  how you’d like to spend the day together.
                </dd>
              </div>
              <div>
                <dt>Family getaways</dt>
                <dd>
                  If you’d like to stay on after the gathering, our four
                  ensuite bedrooms sleep up to eight guests.
                </dd>
              </div>
              <div>
                <dt>Meetings and conferences</dt>
                <dd>
                  Share your schedule and tell us what seating and equipment
                  you’ll need. We’ll go through the details with you.
                </dd>
              </div>
            </dl>
          </div>
          <figure className="visit-photo reveal">
            <Picture
              file="hillside-view"
              avifSet="assets/hillside-view-small.avif 780w, assets/hillside-view.avif 1400w"
              sizes="(max-width: 767px) 86vw, 40vw"
              width="1400"
              height="1050"
              alt="Tree-covered hills and a soft pink horizon at sunset, seen from Boyani Ridge"
              loading="lazy"
              decoding="async"
            />
            <figcaption>Evening in the Rabai hills</figcaption>
          </figure>
        </div>
      </section>
      <section
        className="wrap visit-invite reveal"
        aria-labelledby="event-contact-title"
      >
        <h2 id="event-contact-title">Have a date in mind?</h2>
        <p>
          A rough guest count is enough for the first call. We’ll check
          availability and talk through the costs with you.
        </p>
        <a className="button" href="tel:+254722832123">
          Call 0722 832123
        </a>
        <p>
          Staying overnight? <a href="stay.html">See what’s at the house</a>.
        </p>
      </section>
    </main>
  );
}
