import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const destination = "-3.8900461,39.6316321";

for (const path of ["/", "/stay.html", "/events.html", "/contact.html", "/privacy.html"]) {
  test(
    path + " has accessible content and fits the screen",
    async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (error) => errors.push(error.message));
      await page.goto(path);
      await expect(page.locator("h1")).toBeVisible();
      await page.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all(
          Array.from(document.images, (img) => {
            img.loading = "eager";
            return img.decode();
          }),
        );
      });
      const headings = await page
        .locator("h1, h2, .brand")
        .evaluateAll((elements) =>
          elements.every((el) => {
            const style = getComputedStyle(el);
            return (
              style.fontFamily.includes("Italiana") &&
              style.textTransform === "uppercase"
            );
          }),
        );
      expect(headings).toBe(true);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
      const { violations } = await new AxeBuilder({ page }).analyze();
      expect(violations).toEqual([]);
      expect(errors).toEqual([]);
    },
  );
}

for (const path of ["/", "/contact.html"]) {
  test(
    path + " positions the pin on the supplied coordinates in both views",
    async ({ page }) => {
      await page.goto(path + "#location");
      const map = page.locator(".ridge-map");
      await map.scrollIntoViewIfNeeded();
      // Expected coordinates in pixels on each 1500 x 1600 terrain print.
      for (const [name, x, y] of [
        ["Coast", 635.2, 369.65],
        ["Local area", 750, 600],
      ] as const) {
        const toggle = map.getByRole("button", { name });
        await toggle.click();
        await expect(toggle).toHaveAttribute("aria-pressed", "true");
        await map
          .locator("img")
          .evaluate((img: HTMLImageElement) => img.decode());
        const position = await map
          .locator(".map-pin")
          .evaluate((pin: HTMLElement) => {
            const point = pin.getBoundingClientRect();
            const paper = pin.parentElement!.getBoundingClientRect();
            const mark = getComputedStyle(pin, "::after");
            const centerY =
              point.y + parseFloat(mark.top) + parseFloat(mark.height) / 2;
            return {
              x: parseFloat(pin.style.left) * 15,
              y: parseFloat(pin.style.top) * 16,
              pixelX: point.x + point.width / 2 - paper.x,
              pixelY: centerY - paper.y,
              width: paper.width,
              height: paper.height,
            };
          });
        expect(position.x).toBeCloseTo(x, 1);
        expect(position.y).toBeCloseTo(y, 1);
        // Transforms can round to the nearest CSS pixel on mobile WebKit.
        expect(
          Math.abs(position.pixelX - (x * position.width) / 1500),
        ).toBeLessThan(0.51);
        expect(
          Math.abs(position.pixelY - (y * position.height) / 1600),
        ).toBeLessThan(0.51);
        const collisions = await map.evaluate((el) => {
          const controls = el
            .querySelector(".map-switch")!
            .getBoundingClientRect();
          return Array.from(
            el.querySelectorAll(".place span, .ocean, .map-pin"),
          )
            .filter((node) => {
              const box = node.getBoundingClientRect();
              return (
                box.right > controls.left &&
                box.left < controls.right &&
                box.bottom > controls.top &&
                box.top < controls.bottom
              );
            })
            .map((node) => node.textContent);
        });
        expect(collisions).toEqual([]);
        for (const link of await page
          .locator(".map-pin,.directions,.footer-contact a[href*='google.com']")
          .all()) {
          const url = new URL((await link.getAttribute("href")) || "");
          expect(url.origin + url.pathname).toBe(
            "https://www.google.com/maps/dir/",
          );
          expect(url.searchParams.get("api")).toBe("1");
          expect(url.searchParams.get("destination")).toBe(destination);
        }
      }
    },
  );
}

test("contact preview validates, shows the draft and keeps it local", async ({
  page,
}) => {
  await page.goto("/contact.html");
  const form = page.getByRole("form");
  const preview = form.getByRole("button", { name: "Preview enquiry" });
  const submissions: string[] = [];
  page.on("request", (request) => {
    if (request.method() !== "GET" || request.isNavigationRequest())
      submissions.push(request.url());
  });
  await preview.click();
  await expect(page.getByRole("dialog")).toBeHidden();
  await form.getByLabel("Full name").fill("Test Guest");
  await form.getByLabel("Email address").fill("guest@example.com");
  await form.getByLabel("Message").fill("   ");
  await preview.click();
  await expect(page.getByRole("dialog")).toBeHidden();
  expect(await form.getByLabel("Message").evaluate((field: HTMLTextAreaElement) => field.validity.valid)).toBe(false);
  await form.getByLabel("Message").fill("Can we visit in June?");
  await expect(form.getByLabel("Decrease Adults")).toBeDisabled();
  await form.getByLabel("Increase Teenagers").click();
  for (let i = 0; i < 6; i++) await form.getByLabel("Increase Children").click();
  await expect(form.getByLabel("Increase Adults")).toBeDisabled();
  await form.getByText("I know my dates").click();
  await form.getByLabel("Next month").click();
  const dates = form.locator(".travel-month").first().locator("button");
  await dates.first().click();
  await dates.nth(3).click();
  await expect(form.locator(".in-range")).toHaveCount(2);
  await preview.click();
  const draft = page.getByRole("dialog");
  await expect(draft).toContainText("Arrival");
  await expect(draft).toContainText("Departure");
  await expect(draft).toContainText("Children6");
  await expect(draft).toContainText("Can we visit in June?");
  await expect(draft).toContainText("Nothing has been sent");
  await expect(draft).not.toContainText("Phone number");
  await draft.getByRole("button").click();
  await form.getByLabel("Phone number").fill("+254 700 000 000");
  await preview.click();
  await expect(draft).toContainText("+254 700 000 000");
  await draft.getByRole("button").click();
  await expect(form.getByLabel("Message")).toHaveValue("Can we visit in June?");
  expect(submissions).toEqual([]);
});

test("travel preferences switch inline and keep only active choices", async ({ page, isMobile }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/contact.html");
  const form = page.getByRole("form");
  await form.getByText("I know my dates").press("Enter");
  await expect(form.locator(".travel-month:visible")).toHaveCount(isMobile ? 1 : 2);
  await expect(form.getByLabel("Previous month")).toBeDisabled();
  await form.getByText("I have a rough idea").click();
  await form.getByLabel("Next year").click();
  await form.getByRole("button", { name: /^January/ }).click();
  await form.getByRole("button", { name: /^March/ }).click();
  await expect(form.locator('[name="Months"]')).toHaveValue(/January .*March/);
  await form.getByText("Any month", { exact: true }).first().click();
  await expect(form.locator('[name="Months"]')).toHaveValue("Any month");
  await expect(form.locator(".travel-options button")).toHaveCount(2);
  await form.getByText("I have a rough idea").click();
  await expect(form.locator(".travel-year")).toBeHidden();
  await expect(form.locator('[name="Preferred dates"]')).toHaveCount(0);
  await expect(form.locator('[name="Months"]')).toHaveCount(0);
});

test("section fades retrace both edges and keep focused content visible", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const item = page.locator(".gallery-item").first();
  const opacity = () => item.evaluate(el => Number(getComputedStyle(el).opacity));
  const position = (edge: "top" | "bottom", fraction: number) =>
    item.evaluate((el, { edge, fraction }) => {
      const rect = el.getBoundingClientRect();
      const inset = (innerHeight + rect.height) * fraction;
      const top = edge === "bottom" ? innerHeight - inset : inset - rect.height;
      scrollTo({ top: scrollY + rect.top - top, behavior: "instant" });
    }, { edge, fraction });
  for (const edge of ["bottom", "top"] as const) {
    for (const fraction of [0.05, 0.15, 0.05, 0, 0.05]) {
      await position(edge, fraction);
      await expect.poll(opacity).toBeCloseTo(Math.min(1, fraction * 10), 1);
    }
  }
  await item.locator("a").evaluate(el => el.focus({ preventScroll: true }));
  await expect.poll(opacity).toBe(1);
  await item.locator("a").evaluate(el => el.blur());
  await expect.poll(opacity).toBeCloseTo(0.5, 1);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect.poll(opacity).toBe(1);
});

test("section links glide, yield to the visitor and restore focus", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const scroll = () => page.evaluate(() => scrollY);
  const link = page.locator(".hero-down");
  await link.click();
  await expect(page.locator("#the-home")).toBeFocused();
  await expect.poll(() => page.locator("#the-home").evaluate((el) => {
    const top = el.getBoundingClientRect().top;
    const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
    return Math.abs(top - padding - parseFloat(getComputedStyle(el).scrollMarginTop));
  })).toBeLessThan(1);
  await page.goBack();
  await expect.poll(scroll).toBe(0);

  // Interrupt a long jump as soon as the page starts moving.
  const stopped = await page.evaluate(async () => {
    document.querySelector<HTMLAnchorElement>('.footer-nav [href="#location"]')!.click();
    while (scrollY === 0) await new Promise(requestAnimationFrame);
    document.dispatchEvent(new Event("touchstart", { bubbles: true }));
    return scrollY;
  });
  expect(await page.locator("#location").evaluate(el => el.getBoundingClientRect().top)).toBeGreaterThan(100);
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  expect(await scroll()).toBe(stopped);
});

test("wheel steps ease, reverse and respect reduced motion", async ({ page, isMobile }) => {
  test.skip(isMobile, "Touch scrolling is native");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/stay.html");
  await expect(page.locator(".wordmark")).toHaveCSS("opacity", "1");
  const scroll = () => page.evaluate(() => scrollY);
  await page.mouse.wheel(0, 120);
  await expect.poll(scroll).toBe(94);
  await page.mouse.wheel(0, -120);
  await expect.poll(scroll).toBe(0);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator(".visit-intro h1")).toHaveCSS("animation-name", "none");
  await page.mouse.wheel(0, 120);
  await expect.poll(scroll).toBe(120);
});

test("navigation unfolds from the centre and follows scroll direction", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const header = page.locator(".site-header");
  const logo = header.locator(".brand img");
  const scroll = (top: number) =>
    page.evaluate((y) => window.scrollTo({ top: y, behavior: "instant" }), top);
  const offset = () =>
    logo.evaluate((image) => {
      const mark = image.getBoundingClientRect();
      const bar = image.closest("header")!.getBoundingClientRect();
      return Math.abs((mark.left + mark.right - bar.left - bar.right) / 2);
    });
  await expect
    .poll(() => logo.evaluate((el) => el.getAnimations().length))
    .toBe(1);
  await expect.poll(offset).toBeGreaterThan(90);
  await scroll(600);
  await expect(header).toHaveAttribute("data-compact", "true");
  await expect.poll(offset).toBeLessThan(1);
  await scroll(596);
  await expect(header).toHaveAttribute("data-compact", "true");
  await scroll(490);
  await expect(header).toHaveAttribute("data-compact", "false");
  await expect.poll(offset).toBeGreaterThan(90);
  await scroll(720);
  const expand = page.getByRole("button", { name: "Show navigation" });
  await expect(expand).toBeVisible();
  await expand.click();
  await expect(header).toHaveAttribute("data-compact", "false");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect
    .poll(() => logo.evaluate((el) => el.getAnimations().length))
    .toBe(0);
  await scroll(920);
  await expect(expand).toBeVisible();
  await expand.focus();
  await page.keyboard.press("Enter");
  await expect(header.locator(".brand:focus, #toggle:focus")).toHaveCount(1);
});

test("quick scroll reversals leave the navigation aligned", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const bar = page.locator(".site-header");
  await expect(bar.locator(".wordmark")).toHaveCSS("opacity", "1");
  const heights = await bar.evaluate(async (header) => {
    const heights = new Set<number>();
    for (const top of [680, 410, 750, 480, 920, 500]) {
      window.scrollTo({ top, behavior: "instant" });
      await new Promise((resolve) => setTimeout(resolve, 120));
      heights.add(header.getBoundingClientRect().height);
    }
    return heights.size;
  });
  expect(heights).toBe(1);
  await expect(bar).toHaveAttribute("data-compact", "false");
  await expect(bar.locator(".wordmark")).toHaveCSS("opacity", "1");
  await expect
    .poll(() =>
      bar.evaluate((header) => {
        const mark = header.querySelector("img")!.getBoundingClientRect();
        const text = header.querySelector(".wordmark")!.getBoundingClientRect();
        return text.left - mark.right;
      }),
    )
    .toBeGreaterThan(6);
});

test("the gallery supports keyboard navigation and returns focus", async ({
  page,
}) => {
  await page.goto("/#gallery");
  const photo = page.locator("[data-gallery]").first();
  await photo.focus();
  await page.keyboard.press("Enter");
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(dialog.getByRole("status")).toContainText("A bedroom");
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(photo).toBeFocused();
});

test("photos change independently of the inline garden film", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator("header video, .hero video")).toHaveCount(0);
  await expect(page.locator("#garden-film video")).toHaveAttribute(
    "preload",
    "none",
  );
  await expect(page.getByRole("button", { name: "Play film" })).toBeVisible();
  await page.getByRole("button", { name: "Next photo" }).first().click();
  await expect(page.locator(".hero picture").nth(1)).toHaveCSS("opacity", "1");
  await expect(page.locator(".hero picture").first()).toHaveCSS("opacity", "0");
});

test("hero photos crossfade as whole images", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await page.getByRole("button", { name: "Next photo" }).first().click();
  const photos = page.locator(".hero picture");
  await expect(photos.nth(1)).toHaveCSS("transition-property", "opacity");
  await page.waitForFunction(
    () => {
      const images = document.querySelectorAll(".hero picture");
      return (
        images.length === 2 &&
        Array.from(images).every((image) => {
          const opacity = Number(getComputedStyle(image).opacity);
          return opacity > 0 && opacity < 1;
        })
      );
    },
    undefined,
    { timeout: 5000 },
  );
  await expect(photos.first()).toHaveCSS("opacity", "0");
  await expect(photos.nth(1)).toHaveCSS("opacity", "1");
  await expect(photos.first().locator("img")).toHaveCSS(
    "animation-name",
    "none",
  );
  await expect(photos.nth(1).locator("img")).toHaveCSS(
    "animation-name",
    "hero-zoom",
  );
  await page.getByRole("button", { name: "Previous photo" }).first().click();
  await expect(photos.first().locator("img")).toHaveCSS(
    "animation-name",
    "hero-zoom",
  );
  await expect(photos.first()).toHaveCSS("opacity", "1");
});

test("motion responds to the visitor's preference", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const title = page.locator("h1 span").first();
  await expect(title).toHaveCSS("animation-name", "rise");
  await page.evaluate(() => window.scrollTo({ top: 180, behavior: "instant" }));
  await expect(page.locator(".hero-content")).not.toHaveCSS("opacity", "1");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(title).toHaveCSS("animation-name", "none");
  await expect(page.locator(".hero picture img").first()).toHaveCSS(
    "animation-name",
    "none",
  );
  await expect(page.locator(".hero-content")).toHaveCSS("opacity", "1");
  await expect(page.locator(".hero-photos")).toHaveCSS("transform", "none");
  await expect(page.locator("html")).toHaveCSS("scroll-behavior", "auto");
  await page.locator(".map-switch button").last().click();
  await expect(page.locator(".map-pin span")).toHaveCSS(
    "animation-name",
    "none",
  );
});

test("the production page has phone and directions before JavaScript", async ({
  browser,
  baseURL,
}) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL });
  await page.goto("/");
  await expect(page.locator(".footer-phone")).toHaveAttribute(
    "href",
    "tel:+254722832123",
  );
  await expect(page.locator(".directions")).toHaveAttribute(
    "href",
    /destination=-3\.8900461%2C39\.6316321$/,
  );
  await page.close();
});


test("property information and guest amenities are easy to find", async ({ page }) => {
  await page.goto("/");
  const glance = page.locator(".stay-glance");
  await expect(glance.getByRole("heading", { name: "At a glance" })).toBeVisible();
  await expect(glance).toContainText("Up to eight guests");
  await expect(glance).toContainText("Four, all ensuite");
  await expect(glance).toContainText("1½ fenced acres");
  await page.getByRole("link", { name: "Staying here" }).click();
  await expect(page).toHaveURL(/stay.html$/);
  const menu = page.getByRole("button", { name: "Menu", exact: true });
  const mobileMenu = await menu.isVisible();
  if (mobileMenu) await menu.click();
  await expect(page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Stay", exact: true })).toHaveAttribute("aria-current", "page");
  if (mobileMenu) await page.getByRole("button", { name: "Close", exact: true }).click();
  const stay = page.locator(".stay-main");
  await expect(stay.getByRole("heading", { name: "Stay at Boyani Ridge" })).toBeVisible();
  for (const detail of ["swimming pool", "stove", "fans", "Wi-Fi", "washing machine", "park on the property", "Chef and housekeeping"]) {
    await expect(stay.locator(".stay-amenities")).toContainText(detail);
  }
  await expect(stay).toContainText("children of all ages");
  await expect(stay).toContainText("leave pets at home");
  await expect(stay.getByRole("link", {name:"talk to us about your event"})).toHaveAttribute("href","events.html");
  await expect(stay).not.toContainText("parties and events are not permitted");
  await stay.getByRole("link", { name: "Plan your stay" }).click();
  await expect(page).toHaveURL(/contact.html$/);
  await expect(page.getByRole("form")).toContainText("Preview only");
  await expect(page.getByText("(1 of 8)")).toBeVisible();
});


test("homepage has a concise stay teaser and dedicated page works without JavaScript", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL });
  await page.goto("/");
  await expect(page.getByRole("link", { name: "See the amenities" })).toHaveAttribute("href", "stay.html");
  await expect(page.locator(".stay-amenities")).toHaveCount(0);
  await page.getByRole("link", { name: "See the amenities" }).click();
  await expect(page.getByRole("heading", { name: "Stay at Boyani Ridge" })).toBeVisible();
  await expect(page.locator(".stay-amenities")).toContainText("swimming pool");
  await expect(page.getByRole("heading", { name: "Before you arrive" })).toBeVisible();
  await page.close();
});


test("events page features confirmed gatherings and clear enquiry access", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Explore events" }).click();
  await expect(page).toHaveURL(/events.html$/);
  const menu = page.getByRole("button", { name: "Menu", exact: true });
  const mobileMenu = await menu.isVisible();
  if (mobileMenu) await menu.click();
  await expect(page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Events", exact: true })).toHaveAttribute("aria-current", "page");
  if (mobileMenu) await page.getByRole("button", { name: "Close", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Gather in Rabai" })).toBeVisible();
  for (const title of ["Weddings", "Birthdays", "Family getaways", "Meetings and conferences"]) {
    await expect(page.getByText(title, {exact:true})).toBeVisible();
  }
  await expect(page.locator(".event-main")).toContainText("by prior arrangement");
  await expect(page.locator(".event-main")).toContainText("sleep up to eight guests");
  await expect(page.getByRole("link", { name: "Call about your event" })).toHaveAttribute("href", "tel:+254722832123");
  await expect(page.getByRole("link", { name: "Call 0722 832123" })).toHaveAttribute("href", "tel:+254722832123");
  await expect(page.getByRole("img", { name: "Tree-covered hills and a soft pink horizon at sunset, seen from Boyani Ridge" })).toBeVisible();
  await page.getByRole("link", { name: "See what’s at the house" }).click();
  await expect(page).toHaveURL(/stay.html$/);
});

test("events and contact details are prerendered", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL });
  await page.goto("/events.html");
  await expect(page.getByText("Weddings", {exact:true})).toBeVisible();
  await expect(page.getByRole("link", { name: "Call about your event" })).toHaveAttribute("href", "tel:+254722832123");
  await page.close();
});


test("new property photographs load on Stay and in the keyboard gallery", async ({ page }) => {
  await page.goto("/stay.html");
  const stayPool = page.locator('.visit-lead img');
  const kitchen = page.getByRole("img", {name:"Kitchen breakfast counter with stools, place settings and blue cabinets"});
  await expect(stayPool).toHaveAttribute("src", "assets/pool-ridge-view.webp");
  await expect(kitchen).toHaveAttribute("src", "assets/kitchen-breakfast.webp");
  for (const photo of [stayPool, kitchen]) {
    await photo.scrollIntoViewIfNeeded();
    await photo.evaluate((img: HTMLImageElement) => img.decode());
    expect(await photo.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  }
  await expect(page.getByText("One of the four ensuite bedrooms", { exact: true })).toBeVisible();
  await page.goto("/#gallery");
  for (const [title, filename] of [
    ["the pool and hillside", "pool-ridge-view"],
    ["the pool pavilion", "pool-pavilion"],
    ["the kitchen", "kitchen-cooking"],
  ]) {
    const link = page.getByRole("link", {name: "Enlarge photo of " + title, exact:true});
    await expect(link).toHaveAttribute("href", "assets/" + filename + ".webp");
    await link.click();
    const dialog = page.getByRole("dialog", {name:"Photo gallery"});
    await expect(dialog).toBeVisible();
    await dialog.getByRole("img").evaluate((img: HTMLImageElement) => img.decode());
    await expect(dialog.getByRole("img")).toHaveAttribute("src", "assets/" + filename + ".webp");
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  }
});

test("gallery previews wrap around and keep the selected photo centred", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/#gallery");
  await page.locator("[data-gallery]").first().click();
  const viewer = page.getByRole("dialog");
  await viewer.getByRole("button", { name: "Show the kitchen" }).click();
  await expect(viewer.getByRole("status")).toContainText("The kitchen");
  await viewer.getByRole("button", { name: "Next photo" }).click();
  await expect(viewer.getByRole("status")).toContainText("The living room");
  await expect(viewer.getByRole("img")).toHaveCount(1);
  await expect(viewer.locator(".viewer-preview")).toHaveCount(2);
  for (const preview of await viewer.locator(".viewer-preview").all()) {
    await expect(preview).toBeInViewport();
  }
  await viewer.getByRole("button", { name: "Close" }).click();
  await expect(viewer).toBeHidden();
});

test("gallery waits for decoded thumbnails, stays steady through rapid navigation, and closes smoothly", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  // Delay high-resolution AVIFs so the cached gallery-sized previews must
  // actually carry the opening and rapid navigation.
  let release!: () => void;
  const gate = new Promise<void>((resolve) => { release = resolve; });
  await page.route(/\/assets\/(living-room|bedroom|staircase|garden-at-dusk|covered-terrace|house|pool-ridge-view|pool-pavilion|kitchen-cooking)\.avif$/, async (route) => {
    await gate;
    await route.continue();
  });
  try {
    await page.goto("/#gallery", { waitUntil: "domcontentloaded" });
    const opener = page.locator("[data-gallery]").first();
    await opener.click();
    const viewer = page.getByRole("dialog", { name: "Photo gallery" });
    await expect(viewer).toBeVisible();
    await expect(viewer).toHaveAttribute("data-visible", "true");
    const stage = viewer.locator(".viewer-stage");
    const current = viewer.locator('.viewer-slide[data-offset="0"] > picture img');
    await expect.poll(() => current.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
    const dimensions = await stage.evaluate((el) => [el.clientWidth, el.clientHeight]);
    const scroll = await page.evaluate(() => scrollY);
    const counter = viewer.locator(".viewer-controls");
    const y = (await counter.boundingBox())!.y;

    // All items have durable keys: rapid steps cannot replace a moving DOM
    // layer with an empty high-resolution image, even at circular wraparound.
    const original = await viewer.locator(".viewer-slide").elementHandles();
    for (let i = 0; i < 12; i++) await page.keyboard.press("ArrowRight");
    await expect(viewer.getByRole("status")).toContainText("The garden at dusk");
    await expect.poll(() => current.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
    expect(await stage.evaluate((el) => [el.clientWidth, el.clientHeight])).toEqual(dimensions);
    expect((await counter.boundingBox())!.y).toBeCloseTo(y, 0);
    const stillMounted = await Promise.all(original.map((slide) => slide.evaluate((el) => el.isConnected)));
    expect(stillMounted.every(Boolean)).toBe(true);
    for (let i = 0; i < 5; i++) await page.keyboard.press("ArrowLeft");
    await expect(viewer.getByRole("status")).toContainText("The pool pavilion");
    await expect(viewer.getByRole("img")).toHaveCount(1);

    // Once the enhanced file arrives, it fades over the already-decoded copy.
    release();
    await expect(viewer.locator('.viewer-slide[data-offset="0"] .viewer-detail')).toHaveAttribute("data-ready", "true");
    await viewer.getByRole("button", { name: "Close" }).click();
    await expect(viewer).toHaveAttribute("data-closing", "true");
    await expect(viewer).toBeHidden();
    await expect(opener).toBeFocused();
    expect(await page.evaluate(() => scrollY)).toBe(scroll);
    await opener.click();
    await expect(viewer).toBeVisible();
    await expect(viewer.getByRole("status")).toContainText("The living room");
    await page.keyboard.press("Escape");
    await expect(viewer).toBeHidden();
    await expect(opener).toBeFocused();
  } finally {
    release();
  }
});

test("gallery gestures, next/previous controls, backdrop and reduced motion remain usable", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#gallery");
  const opener = page.locator("[data-gallery]").first();
  await opener.click();
  const viewer = page.getByRole("dialog");
  await expect(viewer).toBeVisible();
  const stage = viewer.locator(".viewer-stage");
  expect(await stage.evaluate((el) => getComputedStyle(el.querySelector(".viewer-slide")!).transitionDuration)).toBe("0s");
  await stage.evaluate((el) => {
    // WebKit doesn't expose a constructible Touch in every environment.
    const start = { identifier: 1, target: el, clientX: 240, clientY: 140 };
    const end = { ...start, clientX: 90, clientY: 142 };
    el.dispatchEvent(Object.assign(new Event("touchstart", { bubbles: true }), {
      touches: [start], changedTouches: [start],
    }));
    el.dispatchEvent(Object.assign(new Event("touchend", { bubbles: true }), {
      touches: [], changedTouches: [end],
    }));
  });
  await expect(viewer.getByRole("status")).toContainText("A bedroom");
  await viewer.getByRole("button", { name: "Next photo" }).click();
  await expect(viewer.getByRole("status")).toContainText("The timber staircase");
  await viewer.getByRole("button", { name: "Previous photo" }).click();
  await expect(viewer.getByRole("status")).toContainText("A bedroom");
  await viewer.click({ position: { x: 8, y: 8 } });
  await expect(viewer).toBeHidden();
  await expect(opener).toBeFocused();
});
