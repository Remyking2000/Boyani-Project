import GardenFilm from "./GardenFilm";
import Picture from "./Picture";
import { ArrowUpRight, Plus } from "lucide-react";
import { Hero, Gallery } from "./Media";
import Location from "./Location";

function Explore() {
  return (
    <section
      className="wrap explore"
      id="explore"
      aria-labelledby="explore-title"
    >
      <div className="explore-copy">
        <p className="eyebrow section-label">Explore Rabai</p>
        <h2 id="explore-title">Beyond the ridge</h2>
        <p>
          A walk in the hills might take you past a stream or a village church.
          A little further afield, Rabai’s museum and sacred forests tell two
          very different stories of the coast.
        </p>
        <div className="local-guide">
          <details>
            <summary>
              Rabai Historic Museum <Plus />
            </summary>
            <p>
              The museum tells the story of Rabai’s mission station, where work
              on a church began in 1846. It traces the mission’s part in the
              history of education and the emancipation of enslaved people in
              East Africa.
            </p>
            <a className="text-link" href="https://museums.or.ke/rabai-museum/">
              Museum information <ArrowUpRight size={16} />
            </a>
          </details>
          <details>
            <summary>
              The historic churches <Plus />
            </summary>
            <p>
              St Paul’s Anglican Church stands in Rabai. Nearby Ribe is where
              the Methodist Church in Kenya began in 1862.
            </p>
          </details>
          <details>
            <summary>
              Kaya Ribe &amp; Kaya Rabai <Plus />
            </summary>
            <p>
              These sacred Mijikenda forests protect the sites of earlier
              settlements. Councils of elders care for the Kayas. Ask the local
              custodians whether visits are welcome before making plans.
            </p>
            <a
              className="text-link"
              href="https://whc.unesco.org/en/list/1231/"
            >
              UNESCO’s guide to the Kayas <ArrowUpRight size={16} />
            </a>
          </details>
          <details>
            <summary>
              Forest trails &amp; streams <Plus />
            </summary>
            <p>
              For a morning on foot, ask locally about the trails near Ribe and
              which paths are open. A local guide can help you choose a walk
              that follows the streams or climbs back towards the ridge.
            </p>
          </details>
        </div>
      </div>
      <figure className="explore-image reveal">
        <Picture
          file="garden-overlook"
          avifSet="assets/garden-overlook-small.avif 640w, assets/garden-overlook.avif 960w"
          sizes="(max-width: 767px) 86vw, 38vw"
          alt="Clipped hedges descending towards the wooded hills beyond Boyani Ridge"
          width="960"
          height="1280"
          loading="lazy"
          decoding="async"
        />
        <figcaption>Looking out from Boyani Ridge</figcaption>
      </figure>
    </section>
  );
}

function StayTeaser() {
  return (
    <section className="stay-teaser" id="stay-details" aria-labelledby="stay-teaser-title">
      <div className="wrap stay-lead reveal">
        <div className="stay-intro">
          <p className="eyebrow section-label">Amenities &amp; staying here</p>
          <h2 id="stay-teaser-title">Stay a little longer</h2>
          <p>
            Swim in the property's pool, relax with family and friends, and
            make yourself at home. Discover the amenities and guest services
            available during your stay.
          </p>
          <a className="text-link" href="stay.html">
            Explore your stay <ArrowUpRight size={18} />
          </a>
        </div>
        <figure className="stay-photo">
          <Picture
            file="pool-courtyard"
            sizes="(max-width: 767px) 86vw, 49vw"
            alt="Swimming pool beside palms and a shaded pavilion at Boyani Ridge"
            width="1280"
            height="960"
            loading="lazy"
            decoding="async"
          />
          <figcaption>The pool at Boyani Ridge</figcaption>
        </figure>
      </div>
      <div className="wrap event-teaser reveal">
        <div>
          <p className="eyebrow">Events &amp; gatherings</p>
          <h3>Make it a special occasion</h3>
          <p>Weddings, birthday celebrations, getaways and conferences by prior arrangement.</p>
        </div>
        <a className="text-link" href="events.html">
          Explore events <ArrowUpRight size={18} />
        </a>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main id="main" tabIndex={-1}>
      <Hero />
      <section
        className="wrap home-story"
        id="the-home"
        aria-labelledby="home-title"
      >
        <div className="editorial-head reveal">
          <p className="welcome">
            <span lang="sw">Karibu</span> Boyani Ridge
          </p>
          <h2 id="home-title">
            A home above
            <br />
            the treetops
          </h2>
          <p>
            Follow the garden path up to Boyani Ridge, a private holiday home in
            the hills of Rabai, Kilifi. Four ensuite bedrooms accommodate up to
            eight guests, and families with children of all ages are welcome.
          </p>
          <p>
            The veranda is where you come together. From here, the view
            stretches over the garden and the treetops to the lights of Mombasa.
          </p>
          <div className="stay-story-links">
            <a href="stay.html">Amenities &amp; staying here</a>
            <a href="#the-estate">Gardens &amp; views</a>
          </div>
        </div>
        <div className="stay-glance" aria-labelledby="glance-title">
          <h3 id="glance-title" className="eyebrow">At a glance</h3>
          <dl className="property-facts">
            <div>
              <dt>Bedrooms</dt>
              <dd>Four, all ensuite</dd>
            </div>
            <div>
              <dt>Capacity</dt>
              <dd>Up to eight guests</dd>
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
        </div>
        <div className="photo-pair">
          <figure className="photo-main reveal">
            <Picture
              file="terrace"
              avifSet="assets/terrace-small.avif 720w, assets/terrace.avif 1360w"
              sizes="(max-width: 767px) 86vw, 50vw"
              alt="Chairs and a cushioned bench on the veranda overlooking the hills"
              width="1360"
              height="1020"
              loading="lazy"
              decoding="async"
            />
            <figcaption>The veranda at Boyani Ridge</figcaption>
          </figure>
          <figure className="photo-offset reveal">
            <Picture
              file="garden-path"
              avifSet="assets/garden-path-small.avif 540w, assets/garden-path.avif 900w"
              sizes="(max-width: 767px) 67vw, 30vw"
              alt="A path through bright green hedges leading up to the house"
              width="900"
              height="1200"
              loading="lazy"
              decoding="async"
            />
            <figcaption>The path up to the house</figcaption>
          </figure>
        </div>
      </section>
      <StayTeaser />
      <section
        className="estate"
        id="the-estate"
        aria-labelledby="estate-title"
      >
        <div className="estate-image">
          <Picture
            file="hillside-view"
            avifSet="assets/hillside-view-small.avif 780w, assets/hillside-view.avif 1400w"
            sizes="100vw"
            alt="Tree-covered hills and a soft pink horizon at sunset, seen from the ridge"
            width="1400"
            height="1050"
            loading="lazy"
            decoding="async"
          />
        </div>
        <GardenFilm />
        <div className="estate-copy">
          <p className="eyebrow section-label">Gardens &amp; views</p>
          <h2 id="estate-title">As the sun sets</h2>
          <p>
            Clipped hedges follow the slope of the garden. A fence surrounds the
            acre and a half of private grounds, but the view carries on over the
            trees. As daylight fades, the lights of Mombasa begin to show.
          </p>
          <a className="text-link" href="#gallery">
            See the photographs <ArrowUpRight size={18} />
          </a>
        </div>
      </section>
      <Explore />
      <section
        className="gallery-section"
        id="gallery"
        aria-labelledby="gallery-title"
      >
        <div className="wrap">
          <div className="editorial-head reveal">
            <p className="welcome">Photo gallery</p>
            <h2 id="gallery-title">Around Boyani</h2>
          </div>
          <Gallery />
        </div>
      </section>
      <Location />
    </main>
  );
}
