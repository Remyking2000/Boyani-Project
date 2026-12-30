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
      tabIndex={-1}
      aria-labelledby="explore-title"
    >
      <div className="explore-copy reveal">
        <p className="eyebrow section-label">Explore Rabai</p>
        <h2 id="explore-title">Beyond the ridge</h2>
        <p>
          The hills around Boyani Ridge are home to forest paths, sacred
          sites and some of Kenya’s oldest churches.
        </p>
        <div className="local-guide">
          <details>
            <summary>
              Rabai Historic Museum <Plus />
            </summary>
            <p>
              The original mission church, built in 1846, now houses the Krapf Memorial
              Museum. Inside, you can learn about Rabai’s first schools and the
              people who found refuge here after escaping slavery.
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
              Look for St Paul’s Anglican Church beside the museum in Rabai.
              The church you see today opened in 1887. Nearby Ribe was home to
              Kenya’s first Methodist mission, founded in 1862.
            </p>
          </details>
          <details>
            <summary>
              Kaya Ribe &amp; Kaya Rabai <Plus />
            </summary>
            <p>
              The forests around the old Mijikenda settlements are sacred.
              Local elders care for Kaya Ribe and Kaya Rabai. Please ask
              permission before visiting either forest.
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
              Some trails follow the streams below the ridge, while others
              climb through the trees. Ask your guide how long the walk back
              uphill will take before you set out.
            </p>
          </details>
        </div>
      </div>
      <figure className="explore-image reveal">
        <Picture
          file="rabai-church"
          avifSet="assets/rabai-church-small.avif 640w, assets/rabai-church.avif 1200w"
          sizes="(max-width: 767px) 86vw, 38vw"
          alt="The white gabled front and bell tower of St Paul’s Anglican Church in Rabai"
          width="1200"
          height="1600"
          loading="lazy"
          decoding="async"
        />
        <figcaption>
          St Paul’s Church, Rabai
          <small>
            Photo by{" "}
            <a href="https://commons.wikimedia.org/wiki/File:The_second_church_of_rabai_community_after_an_increament_in_number_of_new_converts.jpg">Mkjsh</a>
            {" · "}<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>
            {" · "}Resized
          </small>
        </figcaption>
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
            After a swim, head for the shade of the poolside pavilion.
            When it’s time for lunch, cook together in the kitchen or ask
            us to arrange a chef.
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
            Bringing the family together for a wedding or birthday? Tell us
            how many people you’re expecting and what you’d like to do.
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
        tabIndex={-1}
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
            Follow the path between the hedges and you’ll come to our home in
            the Rabai hills. With four ensuite bedrooms, there’s room for
            eight of you to stay together.
          </p>
          <p>
            The veranda looks out over the garden. Pull up a chair and you can
            see across the treetops all the way to Mombasa.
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
            <div className="reveal">
              <dt>Bedrooms</dt>
              <dd>Four, all ensuite</dd>
            </div>
            <div className="reveal">
              <dt>Capacity</dt>
              <dd>Up to eight guests</dd>
            </div>
            <div className="reveal">
              <dt>Grounds</dt>
              <dd>1½ fenced acres</dd>
            </div>
            <div className="reveal">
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
        tabIndex={-1}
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
        <div className="estate-copy reveal">
          <p className="eyebrow section-label">Gardens &amp; views</p>
          <h2 id="estate-title">As the sun sets</h2>
          <p>
            From the veranda, you can follow the lines of the hedges down the
            hillside. Stay a little longer and you’ll see the lights of Mombasa
            come on beyond the trees.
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
        tabIndex={-1}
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
