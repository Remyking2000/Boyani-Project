import Picture from "./Picture";

export default function Events() {
  return (
    <main className="event-main visit-page" id="main" tabIndex={-1}>
      <section className="wrap visit-lead" aria-labelledby="event-title">
        <div className="visit-intro">
          <p className="eyebrow section-label">Events &amp; gatherings</p>
          <h1 id="event-title">Gather in Rabai</h1>
          <p>
            At Boyani Ridge, the garden slopes away from the house. From the
            veranda, you can watch the last of the daylight settle over the
            hills.
          </p>
          <p>
            We host weddings, birthdays and conferences by prior arrangement.
            Call us before you set a date.
          </p>
          <a className="text-link" href="tel:+254722832123">
            Call about your event
          </a>
        </div>
        <figure className="visit-photo">
          <Picture
            file="hillside-view"
            avifSet="assets/hillside-view-small.avif 780w, assets/hillside-view.avif 1400w"
            sizes="(max-width: 767px) 86vw, 47vw"
            alt="Tree-covered hills and a soft pink horizon at sunset, seen from Boyani Ridge"
            width="1400"
            height="1050"
            fetchPriority="high"
          />
          <figcaption>Evening in the Rabai hills</figcaption>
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
                  Would you like to hold the ceremony here, the reception or
                  both? Let us know how many people you’re inviting.
                </dd>
              </div>
              <div>
                <dt>Birthdays</dt>
                <dd>
                  Tell us who’s celebrating, when guests will arrive and what
                  you have in mind for the day.
                </dd>
              </div>
              <div>
                <dt>Family getaways</dt>
                <dd>
                  If some of you are staying the night, the four ensuite
                  bedrooms sleep up to eight guests in total.
                </dd>
              </div>
              <div>
                <dt>Meetings and conferences</dt>
                <dd>
                  Talk us through your schedule, seating and equipment needs so
                  we can check what’s possible.
                </dd>
              </div>
            </dl>
          </div>
          <figure className="visit-photo reveal">
            <Picture
              file="covered-terrace"
              avifSet="assets/covered-terrace-small.avif 640w, assets/covered-terrace.avif 1280w"
              sizes="(max-width: 767px) 86vw, 40vw"
              width="1280"
              height="960"
              alt="The covered terrace with timber posts and a woven roof"
              loading="lazy"
              decoding="async"
            />
            <figcaption>The covered terrace</figcaption>
          </figure>
        </div>
      </section>
      <section
        className="wrap visit-invite reveal"
        aria-labelledby="event-contact-title"
      >
        <h2 id="event-contact-title">Talk to us</h2>
        <p>
          Call with your preferred date and a rough guest count. We’ll check
          whether the house works for your group and talk through dates and
          costs.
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
