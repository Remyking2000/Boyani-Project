import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "@fontsource/italiana/latin-400.css";
import "@fontsource-variable/manrope/index.css";
import "./styles.css";
import "./navigation.css";
import "./location.css";
import "./story.css";
import "./contact.css";

const root = document.getElementById("root")!;
const app = <App page={location.pathname.split("/").pop() || "index.html"} />;
if (root.hasChildNodes()) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
  if (location.hash)
    requestAnimationFrame(() =>
      document
        .getElementById(location.hash.slice(1))
        ?.scrollIntoView({ behavior: "instant" }),
    );
}
