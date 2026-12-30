import Picture from "./Picture";

export default function Stay() {
  return (
    <main className="stay-main visit-page" id="main" tabIndex={-1}>
      <section className="wrap visit-lead" aria-labelledby="stay-title">
        <div className="visit-intro">
          <p className="eyebrow section-label">Rabai, Kilifi</p>
          <h1 id="stay-title">Stay at Boyani Ridge</h1>
          <p>
            Take your coffee out to the veranda in the morning. From here,
            you can look across the hills towards Mombasa before heading
            down for a swim.
          </p>
          <p>
            The house sleeps up to eight, and each of the four bedrooms has
            its own bathroom. We welcome children of all ages.
          </p>
          <a className="text-link" href="contact.html">
            Enquire about your stay
          </a>
        </div>
        <figure className="visit-photo">
          <Picture
            file="pool-ridge-view"
            avifSet="assets/pool-ridge-view-small.avif 640w, assets/pool-ridge-view.avif 1280w"
            sizes="(max-width: 767px) 86vw, 49vw"
            alt="Swimming pool and stone terrace looking out over the Rabai hills"
            width="1280"
            height="960"
            fetchPriority="high"
          />
          <figcaption>Poolside views over Rabai</figcaption>
        </figure>
      </section>
      <section className="visit-details" aria-labelledby="amenities-title">
        <div className="wrap visit-spread">
          <div className="visit-copy reveal">
            <h2 id="amenities-title">At the house</h2>
            <dl className="visit-list stay-amenities">
              <div>
                <dt>Kitchen</dt>
                <dd>The kitchen has a stove, an oven and a breakfast counter.</dd>
              </div>
              <div>
                <dt>Chef and housekeeping</dt>
                <dd>
                  If you’d like a chef or help with housekeeping, ask us about
                  arrangements and costs when you call.
                </dd>
              </div>
              <div>
                <dt>Pool and garden</dt>
                <dd>
                  The garden and swimming pool sit within an acre and a half
                  of private, fenced grounds.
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
          <div className="visit-photo-stack">
            <figure className="visit-photo reveal">
              <Picture
                file="kitchen-breakfast"
                avifSet="assets/kitchen-breakfast-small.avif 640w, assets/kitchen-breakfast.avif 911w"
                sizes="(max-width: 767px) 86vw, 40vw"
                width="911"
                height="683"
                alt="Kitchen breakfast counter with stools, place settings and blue cabinets"
                loading="lazy"
                decoding="async"
              />
              <figcaption>The kitchen and breakfast counter</figcaption>
            </figure>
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
        </div>
      </section>
      <section
        className="wrap visit-invite reveal"
        aria-labelledby="rules-title"
      >
        <h2 id="rules-title">Before you arrive</h2>
        <p>
          Everyone staying overnight needs to be included in your booking
          and paid for. Please leave pets at home and use the designated
          outdoor areas if you smoke.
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
