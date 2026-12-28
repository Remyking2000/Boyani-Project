import Picture, { PreparePicture } from "./Picture";
import { useEffect, useState, type CSSProperties } from "react";
import { ArrowUpRight, Check, Copy, Plane, TrainFront } from "lucide-react";

type Point = { lat: number; lon: number };
type Place = Point & { name: string; label?: string };

const boyani = { lat: -3.8900461, lon: 39.6316321 };
const coordinates = [boyani.lat, boyani.lon].join(",");
export const directions =
  "https://www.google.com/maps/dir/?api=1&destination=" +
  encodeURIComponent(coordinates);

// Both north-up relief maps use the same equirectangular grid.
// Smaller screens reveal more of the southern extent without moving the pin.
const printRatio = 1500 / 1600;
const maps = {
  coast: {
    title: "Coast",
    west: 39.447,
    north: -3.7826,
    width: 0.436,
    scale: 5,
    alt: "Regional map of the Kenyan coast. Boyani Ridge is inland, north of Mombasa and northeast of Rabai.",
    places: [
      { name: "Mombasa", lat: -4.05052, lon: 39.667169, label: "city" },
      { name: "Rabai", lat: -3.9321697, lon: 39.570065, label: "left" },
      { name: "Mtwapa", lat: -3.947402, lon: 39.742359 },
      {
        name: "Mazeras",
        lat: -3.9668056,
        lon: 39.5515373,
        label: "left detail",
      },
      { name: "Mariakani", lat: -3.865835, lon: 39.47377, label: "detail" },
      {
        name: "Kaloleni",
        lat: -3.814156,
        lon: 39.6321273,
        label: "left detail",
      },
      {
        name: "Vipingo",
        lat: -3.8198725,
        lon: 39.7982313,
        label: "left detail",
      },
      { name: "Miritini", lat: -4.003548, lon: 39.5783392, label: "left" },
    ],
  },
  ridge: {
    title: "Local area",
    west: 39.5766321,
    north: -3.8460461,
    width: 0.11,
    scale: 1,
    alt: "Local map of the Rabai hills. The house is south of Ribe and east of Ruruma.",
    places: [
      { name: "Kasidi", lat: -3.8833, lon: 39.6, label: "left" },
      { name: "Ruruma", lat: -3.9002633, lon: 39.5980313, label: "left" },
      { name: "Ribe", lat: -3.8831954, lon: 39.6318226 },
      { name: "C205", lat: -3.8519586, lon: 39.6331664, label: "road" },
      { name: "Makobeni", lat: -3.8666, lon: 39.6333 },
      { name: "Mwakunde", lat: -3.9166, lon: 39.6166, label: "left" },
      { name: "Mafigani", lat: -3.9166, lon: 39.65, label: "detail" },
      {
        name: "Bedzine Village",
        lat: -3.9075831,
        lon: 39.6806875,
        label: "left detail",
      },
    ],
  },
} satisfies Record<
  string,
  {
    title: string;
    west: number;
    north: number;
    width: number;
    scale: number;
    alt: string;
    places: Place[];
  }
>;

type Area = keyof typeof maps;
function project(point: Point, area: Area): CSSProperties {
  const map = maps[area];
  return {
    left: ((point.lon - map.west) / map.width) * 100 + "%",
    top: (((map.north - point.lat) * printRatio) / map.width) * 100 + "%",
  };
}

function RidgeMap() {
  const [area, setArea] = useState<Area>("coast");
  const [requested, setRequested] = useState(area);
  const map = maps[area];
  const scaleWidth = (map.scale / (map.width * 110.94)) * 100;
  return (
    <figure className="ridge-map reveal" aria-label="Boyani Ridge location map">
      <div className="map-frame">
        {requested !== area && (
          <PreparePicture
            file={"map-" + requested}
            ready={() => setArea(requested)}
          />
        )}
        <div className={"map-print " + area} key={area}>
          <Picture
            file={"map-" + area}
            width="1500"
            height="1600"
            alt={map.alt}
            loading="lazy"
            decoding="async"
          />
          <div aria-hidden="true">
            {map.places.map((place: Place) => (
              <span
                className={"place " + (place.label ?? "")}
                key={place.name}
                style={project(place, area)}
              >
                <span>{place.name}</span>
              </span>
            ))}
            {area === "coast" && <span className="ocean">Indian Ocean</span>}
          </div>
          <a
            className="map-pin"
            style={project(boyani, area)}
            href={directions}
            aria-label="Boyani Ridge — get directions in Google Maps"
          >
            <span>
              Boyani Ridge <ArrowUpRight size={16} />
            </span>
          </a>
        </div>
        <span
          className="map-scale"
          aria-hidden="true"
          style={{ width: scaleWidth + "%" }}
        >
          {map.scale} km
        </span>
        <span className="north" aria-hidden="true">
          N
        </span>
        <div className="map-switch" role="group" aria-label="Map area">
          {(["coast", "ridge"] as const).map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={area === key}
              onClick={() => setRequested(key)}
            >
              {maps[key].title}
            </button>
          ))}
        </div>
        <span className="sr-only" role="status">
          {map.alt}
        </span>
      </div>
      <figcaption>
        <a href="https://www.openstreetmap.org/copyright">
          © OpenStreetMap contributors
        </a>
        <span aria-hidden="true">·</span>
        <a href="https://registry.opendata.aws/terrain-tiles/">
          Relief by Mapzen / USGS
        </a>
      </figcaption>
    </figure>
  );
}

function Coordinates() {
  const [status, setStatus] = useState("");
  useEffect(() => {
    if (!status) return;
    const reset = window.setTimeout(() => setStatus(""), 3500);
    return () => window.clearTimeout(reset);
  }, [status]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(coordinates);
      setStatus("Coordinates copied");
    } catch {
      setStatus("Select the coordinates to copy them.");
    }
  }
  return (
    <div className="coordinates">
      <span>
        {boyani.lat}, {boyani.lon}
      </span>
      <button
        type="button"
        aria-label="Copy coordinates"
        title="Copy coordinates"
        onClick={copy}
      >
        {status === "Coordinates copied" ? (
          <Check size={17} />
        ) : (
          <Copy size={16} />
        )}
      </button>
      <span role="status">{status}</span>
    </div>
  );
}

export default function Location() {
  return (
    <section
      id="location"
      className="wrap location"
      aria-labelledby="location-title"
    >
      <div className="location-intro">
        <p className="eyebrow section-label">Getting here</p>
        <h2 id="location-title">
          Find us <em>in Rabai.</em>
        </h2>
        <p>
          Boyani Ridge sits in the hills of Kilifi County, inland from Mombasa.
        </p>
      </div>
      <RidgeMap />
      <div className="location-details">
        <dl className="travel">
          <div>
            <dt>
              <TrainFront />
              From the train station
            </dt>
            <dd>About 45 min</dd>
          </div>
          <div>
            <dt>
              <Plane />
              From the airport
            </dt>
            <dd>About 50 min</dd>
          </div>
        </dl>
        <a className="button directions" href={directions}>
          Directions in Google Maps <ArrowUpRight size={19} />
        </a>
        <Coordinates />
      </div>
    </section>
  );
}
