import { readFile, writeFile } from "node:fs/promises";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";

// Render the same React tree into each HTML entry so the first request
// contains the photographs, directions and contact links, even before JS.
const server = await createServer({
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true },
});
try {
  const { default: App } = await server.ssrLoadModule("/App.tsx");
  for (const page of ["index.html", "stay.html", "events.html", "contact.html", "privacy.html"]) {
    const file = new URL("./dist/" + page, import.meta.url);
    const html = await readFile(file, "utf8");
    const marker = '<div id="root"></div>';
    if (!html.includes(marker))
      throw new Error("Missing React root in " + page);
    const content = renderToString(createElement(App, { page }));
    await writeFile(
      file,
      html.replace(marker, () => '<div id="root">' + content + "</div>"),
    );
  }
} finally {
  await server.close();
}
