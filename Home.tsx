import GardenFilm from "./GardenFilm";
import Picture from "./Picture";
import { Plus } from "lucide-react";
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
          For a morning out, start at Rabai Historic Museum or ask a local guide
          about the footpaths that follow the streams near Ribe.
        </p>
        <div className="local-guide">
          <details>
            <summary>
              Rabai Historic Museum <Plus />
            </summary>
            <p>
              Work on the mission church at Rabai began in 1846. Today the
              museum tells the story of early schools in the area and the
              mission’s role in freeing enslaved people in East Africa.
            </p>
            <a className="text-link" href="https://museums.or.ke/rabai-museum/">
              Visit the museum website
            </a>
          </details>
          <details>
            <summary>
              The historic churches <Plus />
            </summary>
            <p>
              You’ll find St Paul’s Anglican Church in Rabai. In nearby Ribe,
              you can trace the beginnings of Kenya’s Methodist Church back to
              1862.
            </p>
          </details>
          <details>
            <summary>
              Kaya Ribe &amp; Kaya Rabai <Plus />
            </summary>
            <p>
              Kaya Ribe and Kaya Rabai are sacred forests where Mijikenda
              communities once lived. Elders care for these sites. Please ask
              their custodians whether visits are welcome before you go.
            </p>
            <a
              className="text-link"
              href="https://whc.unesco.org/en/list/1231/"
            >
              Read about the Kayas at UNESCO
            </a>
          </details>
          <details>
            <summary>
              Forest trails &amp; streams <Plus />
            </summary>
            <p>
              Some paths run beside the streams. Others climb back towards the
              ridge. A local guide can tell you which trails are open and how
              long each walk takes.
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
        <figcaption>The garden overlooking the hills</figcaption>
      </figure>
    </section>
  );
}

function StayTeaser() {
  return (
    <section
      className="stay-teaser"
      id="stay-details"
      aria-labelledby="stay-teaser-title"
    >
      <div className="wrap stay-lead reveal">
        <div className="stay-intro">
          <p className="eyebrow section-label">Staying here</p>
          <h2 id="stay-teaser-title">A day at Boyani</h2>
          <p>
            After a swim, there’s shade under the pavilion beside the pool. You
            can cook together in the kitchen or ask us to arrange a chef.
          </p>
          <a className="text-link" href="stay.html">
            See the amenities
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
          <h3>Events &amp; gatherings</h3>
          <p>
            If you’re getting everyone together for a birthday, a wedding or a
            team retreat, call us before you settle on a date.
          </p>
        </div>
        <a className="text-link" href="events.html">
          Explore events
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
            A path between the hedges leads up to Boyani Ridge, our four-bedroom
            holiday home in Rabai. There’s room for eight, and children of all
            ages are welcome.
          </p>
          <p>
            Pull up a chair on the veranda. You can look out over the garden and
            across the treetops all the way to Mombasa.
          </p>
          <div className="stay-story-links">
            <a href="stay.html">Staying here</a>
            <a href="#the-estate">Gardens &amp; views</a>
          </div>
        </div>
        <div className="stay-glance" aria-labelledby="glance-title">
          <h3 id="glance-title" className="eyebrow">
            At a glance
          </h3>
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
            <figcaption>On the veranda</figcaption>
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
            <figcaption>The garden path</figcaption>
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
            The hedges follow the slope of the hill below the house. At dusk,
            you can watch the lights of Mombasa come on beyond the trees.
          </p>
          <a className="text-link" href="#gallery">
            View the gallery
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
            <h2 id="gallery-title">Inside and out</h2>
          </div>
          <Gallery />
        </div>
      </section>
      <Location />
    </main>
  );
}
