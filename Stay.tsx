import Picture from "./Picture";
import {
  ArrowUpRight,
  Waves,
  CookingPot,
  Fan,
  Car,
  Wifi,
  ConciergeBell,
  WashingMachine,
  UsersRound,
} from "lucide-react";

export default function Stay() {
  const amenities = [
    { icon: Waves, title: "Swimming pool", description: "Enjoy the pool on the property during your stay." },
    { icon: CookingPot, title: "Kitchen", description: "Stove and oven available." },
    { icon: Fan, title: "Fans", description: "Fans for added comfort." },
    { icon: Wifi, title: "Wi-Fi", description: "Stay connected while you unwind." },
    { icon: WashingMachine, title: "Laundry", description: "A washing machine is available." },
    { icon: Car, title: "Car access", description: "Ample on-site parking for guests arriving by car." },
    { icon: ConciergeBell, title: "Guest services", description: "Housekeeping and chefs are available. Enquire about arrangements and charges." },
    { icon: UsersRound, title: "Families welcome", description: "Children of all ages are welcome, within the eight-guest capacity." },
  ];
  return (
    <main className="stay-details stay-main" id="main" tabIndex={-1}>
      <div className="wrap">
        <div className="stay-lead">
          <div className="stay-intro">
            <p className="eyebrow section-label">Amenities &amp; staying here</p>
            <h1 id="stay-title">Time to unwind</h1>
            <p>
              Take a swim, enjoy the hillside air and make yourself at home.
              With four ensuite bedrooms for up to eight guests, Boyani Ridge welcomes families and friends looking for a quiet escape in Rabai.
            </p>
            <a className="text-link" href="contact.html">
              Enquire about your stay <ArrowUpRight size={18} />
            </a>
          </div>
          <figure className="stay-photo">
            <Picture
              file="pool-courtyard"
              sizes="(max-width: 767px) 86vw, 49vw"
              alt="Swimming pool beside palms and a shaded pavilion at Boyani Ridge"
              width="1280"
              height="960"
              fetchPriority="high"
              decoding="async"
            />
            <figcaption>The pool at Boyani Ridge</figcaption>
          </figure>
        </div>
        <h2 className="stay-amenity-title reveal">Make yourself at home</h2>
        <ul className="stay-amenities" aria-label="Amenities and guest services">
          {amenities.map(({ icon: Icon, title, description }) => (
            <li key={title} className="reveal">
              <Icon size={25} strokeWidth={1.4} aria-hidden="true" />
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="stay-notes reveal">
          <div>
            <p className="eyebrow">Before you arrive</p>
            <h3>House guidelines</h3>
          </div>
          <p>
            Up to eight paid guests may stay overnight. Pets are not permitted.
            Smoking is prohibited indoors; designated outdoor smoking areas are
            available. Events and celebrations are by prior arrangement; contact
            us to discuss your plans.
          </p>
          <div className="stay-note-action">
            <p>For rates, availability and arrival arrangements, please get in touch.</p>
            <a className="button" href="contact.html">
              Plan your stay <ArrowUpRight size={17} />
            </a>
            <a className="text-link stay-event-link" href="events.html">
              Explore events <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}

