import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:4174";
export default defineConfig({
  testDir: "./tests",
  workers: 2,
  use: { baseURL, reducedMotion: "reduce" },
  webServer: {
    command:
      "npm run build && npm run preview -- --host 127.0.0.1 --port 4174 --strictPort --bypass-lock",
    url: baseURL,
  },
  projects: [
    {
      name: "desktop",
      use: { browserName: "chromium", viewport: { width: 1440, height: 900 } },
    },
    {
      name: "phone",
      use: {
        browserName: "webkit",
        viewport: { width: 375, height: 812 },
        isMobile: true,
        hasTouch: true,
      },
    },
  ],
});
