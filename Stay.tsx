import Picture from "./Picture";

export default function Stay() {
  return (
    <main className="stay-main visit-page" id="main" tabIndex={-1}>
      <section className="wrap visit-lead" aria-labelledby="stay-title">
        <div className="visit-intro">
          <p className="eyebrow section-label">Rabai, Kilifi</p>
          <h1 id="stay-title">Stay at Boyani Ridge</h1>
          <p>
            Start the day with a swim or take your coffee out to the veranda.
            From there you can see across the hills towards Mombasa.
          </p>
          <p>
            Each of the four bedrooms has its own bathroom. We welcome children
            of all ages. The house sleeps up to eight people in total.
          </p>
          <a className="text-link" href="contact.html">
            Enquire about your stay
          </a>
        </div>
        <figure className="visit-photo">
          <Picture
            file="pool-courtyard"
            alt="Swimming pool beside palms and a shaded pavilion at Boyani Ridge"
            width="1280"
            height="960"
            fetchPriority="high"
          />
          <figcaption>By the pool</figcaption>
        </figure>
      </section>
      <section className="visit-details" aria-labelledby="amenities-title">
        <div className="wrap visit-spread">
          <div className="visit-copy reveal">
            <h2 id="amenities-title">At the house</h2>
            <dl className="visit-list stay-amenities">
              <div>
                <dt>Kitchen</dt>
                <dd>There’s a stove and an oven if you’d like to cook.</dd>
              </div>
              <div>
                <dt>Chef and housekeeping</dt>
                <dd>
                  We can arrange both. Please ask about the cost when you call.
                </dd>
              </div>
              <div>
                <dt>Pool and garden</dt>
                <dd>
                  The swimming pool is beside the pavilion. The fenced grounds
                  cover an acre and a half.
                </dd>
              </div>
              <div>
                <dt>Everyday essentials</dt>
                <dd>
                  You’ll find Wi-Fi, fans and a washing machine in the house.
                </dd>
              </div>
              <div>
                <dt>Parking</dt>
                <dd>You can park on the property.</dd>
              </div>
            </dl>
          </div>
          <figure className="visit-photo reveal">
            <Picture
              file="bedroom"
              avifSet="assets/bedroom-small.avif 640w, assets/bedroom.avif 1280w"
              sizes="(max-width: 767px) 86vw, 40vw"
              width="1280"
              height="960"
              alt="A bedroom with white netting around the bed and daylight through the veranda doors"
              loading="lazy"
              decoding="async"
            />
            <figcaption>One of the four ensuite bedrooms</figcaption>
          </figure>
        </div>
      </section>
      <section
        className="wrap visit-invite reveal"
        aria-labelledby="rules-title"
      >
        <h2 id="rules-title">Before you arrive</h2>
        <p>
          Only guests you’ve booked and paid for can stay overnight. Please
          leave pets at home. If you smoke, use the designated areas outside.
        </p>
        <p>
          Planning a celebration? Please{" "}
          <a href="events.html">talk to us about your event</a> before you book.
        </p>
        <a className="button" href="contact.html">
          Plan your stay
        </a>
      </section>
    </main>
  );
}
