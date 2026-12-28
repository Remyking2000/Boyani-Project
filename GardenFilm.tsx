import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";

export default function GardenFilm() {
  const player = useRef<HTMLVideoElement>(null);
  const [state, setState] = useState<
    "idle" | "playing" | "paused" | "ended" | "error"
  >("idle");
  const playing = state === "playing";
  const ended = state === "ended";
  const action = playing
    ? "Pause"
    : ended
      ? "Replay"
      : state === "paused"
        ? "Resume"
        : "Play";
  const Icon = playing ? Pause : ended ? RotateCcw : Play;

  useEffect(() => {
    const video = player.current!;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  async function toggle() {
    const video = player.current!;
    if (!video.paused) {
      video.pause();
      return;
    }
    try {
      await video.play();
    } catch (error) {
      if ((error as Error).name !== "AbortError") setState("error");
    }
  }

  return (
    <figure className="film-print reveal" id="garden-film">
      <div className="film-window">
        <video
          ref={player}
          width="464"
          height="832"
          playsInline
          muted
          preload="none"
          poster="assets/garden-still.webp"
          src="assets/garden.mp4"
          aria-label="A silent walk past clipped hedges, the house and red flowers at sunset"
          onPlay={() => setState("playing")}
          onPause={(event) =>
            setState(event.currentTarget.ended ? "ended" : "paused")
          }
          onEnded={() => setState("ended")}
          onTimeUpdate={({ currentTarget: video }) => {
            if (video.duration)
              video.parentElement?.style.setProperty(
                "--progress",
                String(video.currentTime / video.duration),
              );
          }}
        />
        {state === "error" ? (
          <a className="film-control" href="assets/garden.mp4">
            <span>Open film</span>
          </a>
        ) : (
          <button
            type="button"
            className="film-control"
            onClick={toggle}
          >
            <span>
              <Icon size={17} fill={ended ? "none" : "currentColor"} />
              {action} film
            </span>
          </button>
        )}
      </div>
      <figcaption>
        <em>A walk in the garden</em>
        <span>00:09</span>
      </figcaption>
    </figure>
  );
}
