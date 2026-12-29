import { ArrowUpRight, CalendarHeart, Cake, Trees, UsersRound } from "lucide-react";
import Picture from "./Picture";

const occasions = [
  {
    icon: CalendarHeart,
    title: "Weddings",
    description: "Enquire about celebrating your wedding against the hillside setting of Rabai.",
  },
  {
    icon: Cake,
    title: "Birthday celebrations",
    description: "Discuss your birthday gathering and the arrangements you have in mind.",
  },
  {
    icon: Trees,
    title: "Getaways",
    description: "Plan time away with family, friends or a group and explore the property.",
  },
  {
    icon: UsersRound,
    title: "Conferences",
    description: "Get in touch to discuss your group's meeting or conference requirements.",
  },
];

export default function Events() {
  return (
    <main className="event-main" id="main" tabIndex={-1}>
      <section className="wrap event-intro" aria-labelledby="event-title">
        <p className="eyebrow section-label">Events &amp; gatherings</p>
        <h1 id="event-title">Occasions worth remembering</h1>
        <p>
          From intimate celebrations to time spent together in the hills,
          Boyani Ridge hosts weddings, birthday celebrations, getaways and
          conferences by prior arrangement.
        </p>
        <a className="button" href="tel:+254722832123">
          Discuss your event <ArrowUpRight size={18} />
        </a>
        <figure className="event-photo reveal">
          <Picture
            file="hillside-view"
            avifSet="assets/hillside-view-small.avif 780w, assets/hillside-view.avif 1400w"
            sizes="86vw"
            alt="Tree-covered hills and a soft pink horizon at sunset, seen from Boyani Ridge"
            width="1400"
            height="1050"
            fetchPriority="high"
            decoding="async"
          />
          <figcaption>The view from Boyani Ridge</figcaption>
        </figure>
      </section>
      <section className="wrap event-types" aria-labelledby="occasions-title">
        <h2 id="occasions-title" className="stay-amenity-title reveal">
          A setting for your occasion
        </h2>
        <ul className="event-grid" aria-label="Types of gatherings">
          {occasions.map(({ icon: Icon, title, description }) => (
            <li className="reveal" key={title}>
              <Icon size={30} strokeWidth={1.3} aria-hidden="true" />
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ul>
        <div className="event-contact reveal" aria-labelledby="event-contact-title">
          <div>
            <p className="eyebrow">By prior arrangement</p>
            <h2 id="event-contact-title">Let’s plan together</h2>
            <p>
              Please tell us the occasion, preferred date and number of attendees.
              Ask us about suitability, availability and arrangements before booking.
            </p>
          </div>
          <div>
            <a className="button button-coral" href="tel:+254722832123">
              Call 0722 832123 <ArrowUpRight size={18} />
            </a>
            <p>For overnight accommodation, the home accommodates up to eight guests.</p>
            <a className="text-link" href="stay.html">Explore the stay <ArrowUpRight size={16} /></a>
          </div>
        </div>
      </section>
    </main>
  );
}
