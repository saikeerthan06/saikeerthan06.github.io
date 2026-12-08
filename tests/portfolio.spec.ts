import { test, expect, type Page } from "@playwright/test";

const safeplant = "projects/safeplant-flora/";
const slugs = [
  "ez-lock",
  "safeplant-flora",
  "ml-training-platform",
  "parkinsons-classification",
  "iot-weather-station",
];
const rail = (page: Page) => page.locator("[data-project-rail]");
const offset = (page: Page) => rail(page).evaluate((el) => el.scrollLeft);
const phase = (page: Page) => page.locator(".portfolio");
const dialog = (page: Page) => page.getByRole("dialog");

test("the four sections, project artwork and contact links match the settled design", async ({
  page,
  baseURL,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (err) => errors.push(err.message));
  await page.goto("./");
  await expect(page.locator("main h2")).toHaveText([
    "About",
    "Projects",
    "Experience & Activities",
    "Contact",
  ]);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Sai Keerthan",
  );
  expect(
    await page
      .locator(".pf-card")
      .evaluateAll((cards) => cards.map((card) => card.id)),
  ).toEqual(slugs);
  for (const img of await page.locator(".pf-art img, .pf-portrait").all()) {
    await img.scrollIntoViewIfNeeded();
    await expect
      .poll(() => img.evaluate((el: HTMLImageElement) => el.naturalWidth))
      .toBeGreaterThan(0);
    expect(await img.getAttribute("src")).toContain(
      new URL("./_astro/", baseURL).pathname,
    );
  }
  await expect(
    page.locator('a[href="mailto:sai.keerthan01@gmail.com"]'),
  ).toBeVisible();
  await expect(
    page.getByRole("navigation", { name: "Social profiles" }).getByRole("link"),
  ).toHaveCount(2);
  expect(errors).toEqual([]);
});

test("carousel arrows, keyboard and edge of next card", async ({ page }) => {
  await page.goto("./#work");
  const previous = page.getByRole("button", { name: "Previous projects" });
  const next = page.getByRole("button", { name: "Next projects" });
  const cards = rail(page).getByRole("link");
  await expect(previous).toBeDisabled();
  const edge = await cards
    .nth((page.viewportSize()?.width ?? 0) <= 520 ? 1 : 2)
    .boundingBox();
  expect(edge!.x).toBeLessThan(page.viewportSize()!.width);
  expect(edge!.x + edge!.width).toBeGreaterThan(page.viewportSize()!.width);
  await next.click();
  await expect.poll(() => offset(page)).toBeGreaterThan(20);
  await previous.click();
  await expect(previous).toBeDisabled();
  await cards.first().focus();
  await page.keyboard.press("ArrowRight");
  await expect(cards.nth(1)).toBeFocused();
  await page.keyboard.press("ArrowLeft");
  await expect(cards.first()).toBeFocused();
});

test("third card opens a sharp panel and returns to the same card and scroll position", async ({
  page,
}) => {
  await page.goto("./#work");
  const card = page.locator("#ml-training-platform");
  await rail(page).locator("a").first().focus();
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("ArrowRight");
  await expect(card).toBeFocused();
  await expect.poll(() => offset(page)).toBeGreaterThan(30);
  const x = await offset(page);
  const y = await page.evaluate(() => scrollY);
  await page.keyboard.press("Enter");
  const panel = dialog(page);
  await expect(panel.getByRole("heading", { level: 2 })).toHaveText(
    "ML training platform",
  );
  await expect(panel.locator(".pf-detail-intro")).toContainText("dataset");
  await expect(
    panel.getByRole("heading", { name: "How it works" }),
  ).toBeVisible();
  await expect(page).toHaveURL(/\/projects\/ml-training-platform\/$/);
  const close = panel.getByRole("button", { name: "Close project" });
  await expect(close).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  expect(
    await page.evaluate(() => !!document.activeElement?.closest("dialog")),
  ).toBe(true);
  expect(
    await phase(page).evaluate((el) => getComputedStyle(el).filter),
  ).toContain("blur");
  expect(await panel.evaluate((el) => getComputedStyle(el).filter)).toBe(
    "none",
  );
  const bounds = (await panel.boundingBox())!;
  expect(bounds.x).toBeGreaterThan(8);
  expect(bounds.y).toBeGreaterThan(8);
  expect(bounds.x + bounds.width).toBeLessThan(page.viewportSize()!.width - 8);
  await page.keyboard.press("Escape");
  await expect(panel).toBeHidden();
  await expect(card).toBeFocused();
  await expect.poll(() => offset(page)).toBeCloseTo(x, 0);
  await expect.poll(() => page.evaluate(() => scrollY)).toBeCloseTo(y, 0);
  await page.goForward();
  await expect(panel).toBeVisible();
  await page.goBack();
  await expect(panel).toBeHidden();
  await expect(card).toBeFocused();
  await page.keyboard.press("Enter");
  await close.click();
  await expect(panel).toBeHidden();
  await expect.poll(() => offset(page)).toBeCloseTo(x, 0);
  await page.keyboard.press("Enter");
  await panel.getByRole("link", { name: "Read full project" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "ML training platform",
  );
  await expect(panel).toHaveCount(0);
});

test("activity caption, photograph and counter move together while the introduction stays put", async ({
  page,
}) => {
  await page.goto("./#activities");
  const photo = page.locator(".pf-album-photo:visible");
  const caption = page.locator(".pf-album-caption");
  const copy = await page.locator(".pf-album-copy").innerText();
  const original = await photo.getAttribute("src");
  for (const count of ["2 / 3", "3 / 3", "1 / 3"]) {
    await page.getByRole("button", { name: "Next photo" }).click();
    await expect(page.locator(".pf-album-count")).toHaveText(count);
    await expect(photo).toHaveCount(1);
    await expect(caption).toHaveText(
      (await photo.getAttribute("data-caption"))!,
    );
  }
  await expect(photo).toHaveAttribute("src", original!);
  expect(await page.locator(".pf-album-copy").innerText()).toBe(copy);
});

test("direct project URL, standalone gallery and return link work after reload", async ({
  page,
}) => {
  await page.goto(safeplant);
  await page.reload();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "SafePlant+ & Flora",
  );
  await expect(
    page.getByRole("heading", { name: "My contribution" }),
  ).toBeVisible();
  await expect(dialog(page)).toHaveCount(0);
  const buttons = page.locator("[data-gallery-button]");
  await buttons.nth(1).click();
  await expect(
    page.locator("[data-gallery-slide]:visible figcaption"),
  ).toContainText("Previous scans");
  await page.keyboard.press("ArrowRight");
  await expect(buttons.nth(2)).toBeFocused();
  await expect(buttons.nth(2)).toHaveAttribute("aria-pressed", "true");
  await page
    .getByRole("link", { name: "Back to selected work" })
    .first()
    .click();
  await expect(page.locator("#safeplant-flora")).toBeInViewport();
  await expect(phase(page)).toHaveAttribute("data-phase", "revealed");
});

test("project links and all gallery images work without JavaScript", async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    baseURL,
  });
  try {
    const page = await context.newPage();
    await page.goto("./");
    await page.locator("#safeplant-flora").click();
    await expect(
      page.getByRole("heading", { name: "My contribution" }),
    ).toBeVisible();
    await expect(page.locator("[data-gallery-slide]:visible")).toHaveCount(3);
    await expect(page.locator("[data-gallery-controls]")).toBeHidden();
  } finally {
    await context.close();
  }
});

test("failed preview fetch opens the standalone page", async ({ page }) => {
  await page.goto("./#work");
  await page.route("**/projects/safeplant-flora/", (route) =>
    route.request().resourceType() === "fetch"
      ? route.abort("failed")
      : route.continue(),
  );
  await page.locator("#safeplant-flora").click();
  await expect(
    page.getByRole("heading", { name: "My contribution" }),
  ).toBeVisible();
  await expect(dialog(page)).toHaveCount(0);
});

test("a missing gallery image has a readable fallback", async ({ page }) => {
  await page.route("**/_astro/safeplant-results*", (route) => route.abort());
  await page.goto(safeplant);
  await expect(page.locator(".image-error").first()).toBeVisible();
  await page.locator("[data-gallery-button]").nth(1).click();
  await expect(page.locator("[data-gallery-slide]:visible img")).toBeVisible();
});

test("reduced motion and direct section visits bypass the entrance; the page fits the viewport", async ({
  page,
}) => {
  await page.goto("./");
  await expect(phase(page)).toHaveAttribute("data-phase", "revealed");
  await expect(page.getByRole("button", { name: "Turn me" })).toBeHidden();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("./#contact");
  await expect(phase(page)).toHaveAttribute("data-phase", "revealed");
  await expect(page.locator("#contact")).toBeInViewport();
});

test("first visit accepts a partial drag, completes the turn, remembers the tab and replays", async ({
  page,
  context,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("./");
  const hasGraphics = await page.evaluate(
    () => !!document.createElement("canvas").getContext("webgl"),
  );
  if (!hasGraphics) {
    await expect(phase(page)).toHaveAttribute("data-phase", "revealed");
    await expect(
      page.getByRole("heading", { name: "About", exact: true }),
    ).toBeVisible();
    return;
  }
  await expect(phase(page)).toHaveAttribute("data-rendering", "");
  const canvas = page.locator(".hero-stage canvas");
  const box = (await canvas.boundingBox())!;
  const y = box.y + box.height / 2;
  const x = box.x + box.width * 0.25;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + box.width * 0.14, y, { steps: 3 });
  await page.mouse.up();
  await expect(phase(page)).toHaveAttribute("data-phase", "turning");
  const turn = page.getByRole("button", { name: "Turn me" });
  await turn.focus();
  await page.keyboard.press("Enter");
  await expect(phase(page)).toHaveAttribute("data-phase", "revealed", {
    timeout: 10000,
  });
  await expect(page.locator(".fold")).not.toHaveAttribute("inert", "");
  await page.reload();
  await expect(
    page.getByRole("button", { name: "Replay entrance" }),
  ).toBeVisible();
  await expect(turn).toBeHidden();
  await page.getByRole("button", { name: "Replay entrance" }).click();
  await expect(turn).toBeVisible();
  await expect(canvas).toBeVisible();
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + box.width * 0.48, y, { steps: 5 });
  await page.mouse.up();
  await expect(canvas).toHaveAttribute(
    "aria-label",
    "The sculpture spells LOOK.",
  );
  await expect(phase(page)).toHaveAttribute("data-phase", "revealed", {
    timeout: 10000,
  });
  const second = await context.newPage();
  await second.emulateMedia({ reducedMotion: "no-preference" });
  await second.goto("./");
  await expect(second.getByRole("button", { name: "Turn me" })).toBeVisible();
  await second.close();
});

test("graphics initialization failure exposes the portfolio", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.route("**/_astro/sculpture*.js", (route) => route.abort());
  await page.goto("./");
  await expect(phase(page)).toHaveAttribute("data-phase", "revealed");
  await expect(page.locator("#ez-lock")).toBeVisible();
  await page.locator("#ez-lock").click();
  await expect(dialog(page)).toBeVisible();
});

test("sharing metadata, favicon and missing page respect the deployment path", async ({
  page,
  baseURL,
}) => {
  await page.goto("./");
  expect(
    new URL((await page.locator("link[rel=canonical]").getAttribute("href"))!)
      .pathname,
  ).toBe(new URL(baseURL!).pathname);
  const image = new URL(
    (await page.locator('[property="og:image"]').getAttribute("content"))!,
  );
  expect(image.pathname).toBe(
    new URL("portfolio-preview.jpg", baseURL).pathname,
  );
  expect((await page.request.get(image.pathname)).ok()).toBe(true);
  expect(
    (
      await page.request.get(
        (await page.locator("link[rel=icon]").getAttribute("href"))!,
      )
    ).ok(),
  ).toBe(true);
  const result = await page.goto("missing-portfolio-page/");
  expect(result?.status()).toBe(404);
  await page.getByRole("link", { name: "Back to my work" }).click();
  await expect(page).toHaveURL(baseURL!);
});

test("weather project opens its recorded chart and works offline", async ({ page, context, isMobile }) => {
  const path = "projects/iot-weather-station/";
  const weatherRequests: string[] = [];
  page.on("request", request => {
    if (new URL(request.url()).pathname.startsWith("/api/")) weatherRequests.push(request.url());
  });
  await page.goto("./#work");
  await page.getByRole("link", { name: "Learn more about IoT Weather Station" }).click();
  await dialog(page).getByRole("link", { name: "Explore the readings" }).click();
  await expect(page).toHaveURL(new RegExp(path + "#recorded-readings$"));
  const panel = page.locator("#recorded-readings");
  await expect(panel.getByRole("heading", { name: "Recorded station readings" })).toBeInViewport();
  await expect(page.getByRole("link", { name: /View code on GitHub/ })).toHaveAttribute(
    "href", "https://github.com/saikeerthan06/IoT_Weather_Station"
  );
  await page.reload();
  const slider = panel.getByRole("slider", { name: "Inspect time" });
  await expect(slider).toHaveAttribute("aria-valuetext", "00:01:14, 39 °C");
  await context.setOffline(true);
  await panel.getByText("Humidity", { exact: true }).click();
  await slider.focus();
  await slider.press("End");
  await expect(slider).toHaveAttribute("aria-valuetext", "23:56:14, 51 %");
  await slider.press("ArrowLeft");
  await expect(slider).toHaveValue("286");
  await panel.getByText("Pressure", { exact: true }).click();
  const plot = panel.locator(".plot:visible");
  if (isMobile) await plot.tap();
  else await plot.hover();
  await expect(slider).toHaveAttribute("aria-valuetext", /^(11:56:14, 1018\.864|12:01:14, 1018\.805) hPa$/);
  await panel.getByText("View all 288 readings").click();
  const rows = panel.locator("tbody tr");
  await expect(rows).toHaveCount(288);
  await expect(rows.last().locator("td").last()).toHaveText("1017.895");
  expect(weatherRequests).toEqual([]);
});
