import { Hero, Gallery } from "./Media";
import { ArrowUpRight } from "lucide-react";
export default function Home() {
  return (
    <main id="main">
      <Hero />

      <section
        className="wrap home-story"
        id="the-home"
        aria-labelledby="home-title"
      >
        <div className="editorial-head">
          <div>
            <p className="eyebrow section-label">The Home</p>
            <h2 id="home-title">
              A home above
              <br />
              <em>the treetops.</em>
            </h2>
          </div>
          <p>
            Set into the green hills of Rabai, Boyani Ridge is a four-bedroom
            holiday home for time away together. Each bedroom has its own
            ensuite, and the veranda is a place to sit and watch the light
            change over the hills.
          </p>
        </div>
        <div className="photo-pair">
          <figure className="photo-main reveal">
            <img
              src="assets/terrace.webp"
              alt="Chairs and a cushioned bench on the veranda overlooking the hills"
              width="1600"
              height="1200"
              loading="lazy"
              decoding="async"
            />
            <figcaption>The veranda at Boyani Ridge</figcaption>
          </figure>
          <figure className="photo-offset reveal">
            <img
              src="assets/garden-path.webp"
              alt="A narrow path through terraced hedges leading up to the house"
              width="1200"
              height="1600"
              loading="lazy"
              decoding="async"
            />
            <figcaption>The path up to the house</figcaption>
          </figure>
        </div>
        <dl className="property-facts">
          <div>
            <dt>Bedrooms</dt>
            <dd>Four, all ensuite</dd>
          </div>
          <div>
            <dt>Grounds</dt>
            <dd>1½ fenced acres</dd>
          </div>
          <div>
            <dt>Setting</dt>
            <dd>Rabai hills, Kilifi</dd>
          </div>
        </dl>
      </section>

      <section
        className="estate"
        id="the-estate"
        aria-labelledby="estate-title"
      >
        <div className="estate-image reveal">
          <img
            src="assets/hillside-view.webp"
            alt="Tree-covered hills and a distant horizon at sunset, seen from Boyani Ridge"
            width="1600"
            height="1200"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="estate-copy">
          <p className="eyebrow section-label">The Gardens &amp; Views</p>
          <h2 id="estate-title">
            Room to <em>breathe.</em>
          </h2>
          <p>
            The manicured gardens follow the contours of the hillside across a
            private, fenced one-and-a-half-acre estate. From the ridge, the view
            stretches towards Mombasa, where distant lights come into view after
            sunset.
          </p>
          <a className="text-link" href="#gallery">
            See the estate in photos <ArrowUpRight size={18} />
          </a>
        </div>
      </section>

      <section
        className="wrap explore"
        id="explore"
        aria-labelledby="explore-title"
      >
        <div className="explore-copy">
          <p className="eyebrow section-label">Explore Rabai</p>
          <h2 id="explore-title">
            Beyond <em>the ridge.</em>
          </h2>
          <p>
            Follow the forest trails and streams of Rabai, or spend time with
            the area’s history at Rabai Historic Museum and its historic
            churches. Kaya Ribe and Kaya Rabai are sacred forest sites tied to
            local Mijikenda heritage. Ask locally about access and visiting
            etiquette before setting out.
          </p>
        </div>
        <figure className="explore-image reveal">
          <img
            src="assets/garden-overlook.webp"
            alt="Terraced planting and the green hills just beyond the grounds at Boyani Ridge"
            width="1200"
            height="1600"
            loading="lazy"
            decoding="async"
          />
          <figcaption>Looking out from Boyani Ridge</figcaption>
        </figure>
      </section>

      <section
        className="gallery-section"
        id="gallery"
        aria-labelledby="gallery-title"
      >
        <div className="wrap">
          <p className="eyebrow section-label">Photo Gallery</p>
          <h2 id="gallery-title">
            Around <em>Boyani.</em>
          </h2>
          <Gallery>
            <figure className="gallery-item reveal">
              <a
                href="assets/house.webp"
                data-gallery=""
                aria-label="Enlarge photo of the courtyard"
              >
                <img
                  src="assets/house.webp"
                  alt="Boyani Ridge from the stone courtyard"
                  width="1600"
                  height="1200"
                  loading="lazy"
                  decoding="async"
                />
                <ArrowUpRight size={18} />
              </a>
              <figcaption>The Courtyard</figcaption>
            </figure>
            <figure className="gallery-item reveal">
              <a
                href="assets/living-room.webp"
                data-gallery
                aria-label="Enlarge photo of the living room"
              >
                <img
                  src="assets/living-room.webp"
                  alt="Double-height living room with timber-framed windows and grey sofas"
                  width="1600"
                  height="1200"
                  loading="lazy"
                  decoding="async"
                />
                <ArrowUpRight size={18} />
              </a>
              <figcaption>The Living Room</figcaption>
            </figure>
            <figure className="gallery-item reveal">
              <a
                href="assets/garden-overlook.webp"
                data-gallery
                aria-label="Enlarge photo of the gardens"
              >
                <img
                  src="assets/garden-overlook.webp"
                  alt="Clipped hedges framing a garden path below the veranda"
                  width="1200"
                  height="1600"
                  loading="lazy"
                  decoding="async"
                />
                <ArrowUpRight size={18} />
              </a>
              <figcaption>The Gardens</figcaption>
            </figure>
            <figure className="gallery-item reveal">
              <a
                href="assets/covered-terrace.webp"
                data-gallery
                aria-label="Enlarge photo of the covered terrace"
              >
                <img
                  src="assets/covered-terrace.webp"
                  alt="Timber posts and woven roof above the open-sided terrace"
                  width="1600"
                  height="1200"
                  loading="lazy"
                  decoding="async"
                />
                <ArrowUpRight size={18} />
              </a>
              <figcaption>The Covered Terrace</figcaption>
            </figure>
            <figure className="gallery-item reveal">
              <a
                href="assets/bedroom.webp"
                data-gallery
                aria-label="Enlarge photo of a bedroom"
              >
                <img
                  src="assets/bedroom.webp"
                  alt="A bedroom with a draped mosquito net and daylight at the veranda doors"
                  width="1600"
                  height="1200"
                  loading="lazy"
                  decoding="async"
                />
                <ArrowUpRight size={18} />
              </a>
              <figcaption>A Bedroom</figcaption>
            </figure>
            <figure className="gallery-item reveal">
              <a
                href="assets/hillside-view.webp"
                data-gallery
                aria-label="Enlarge photo of the view from the ridge"
              >
                <img
                  src="assets/hillside-view.webp"
                  alt="A view over trees and low hills towards the distant horizon"
                  width="1600"
                  height="1200"
                  loading="lazy"
                  decoding="async"
                />
                <ArrowUpRight size={18} />
              </a>
              <figcaption>The View from the Ridge</figcaption>
            </figure>
          </Gallery>
        </div>
      </section>

      <section className="wrap visit" aria-labelledby="visit-title">
        <div className="visit-top">
          <div>
            <p className="eyebrow section-label">Location &amp; Enquiries</p>
            <h2 id="visit-title">
              Find us <em>in Rabai.</em>
            </h2>
            <p>
              Boyani Ridge is in the hills of Rabai, Kilifi County. Call us for
              directions and to talk through your stay.
            </p>
          </div>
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
        </div>
        <div className="visit-actions">
          <a className="button button-coral" href="contact.html">
            Enquire about your stay <ArrowUpRight size={18} />
          </a>
          <a className="text-link" href="tel:+254722832123">
            0722 832123 <ArrowUpRight size={18} />
          </a>
        </div>
      </section>
    </main>
  );
}
