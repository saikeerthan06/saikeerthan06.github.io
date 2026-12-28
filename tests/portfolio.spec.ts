import { test, expect, type Page } from "@playwright/test";

const safeplant = "projects/safeplant-flora/";
const slugs = [
  "sayless-ai",
  "aimestics",
  "glasgow-hackathon",
  "customer-retention-prediction",
  "c4ai-avatar",
  "dengueops",
  "bert-resume-classification",
  "munkart",
  "salary-intelligence",
  "ez-lock",
  "safeplant-flora",
  "ml-training-platform",
  "parkinsons-classification",
  "iot-weather-station",
];
const rail = (page: Page) => page.locator("[data-project-rail]");
const offset = (page: Page) => rail(page).evaluate((el) => el.scrollLeft);
const phase = (page: Page) => page.locator(".portfolio");
const replayEntrance = (page: Page) => page.getByRole("button", { name: "Replay entrance" });
const skipEntrance = (page: Page) => page.getByRole("button", { name: "Skip entrance" });
const dialog = (page: Page) => page.getByRole("dialog");
const themeSwitch = (page: Page) => page.getByRole("switch", { name: "Dark mode" });

test("the theme switch mirrors Replay entrance and keeps the selected projects", async ({ page }) => {
  await page.goto("./");
  const toggle = themeSwitch(page);
  const replay = replayEntrance(page);
  await expect(toggle).toBeVisible();
  await expect(toggle).not.toBeChecked();
  const left = (await toggle.boundingBox())!;
  const right = (await replay.boundingBox())!;
  expect(left.x + left.width).toBeLessThan(right.x);
  expect(left.y + left.height / 2).toBeCloseTo(right.y + right.height / 2, 0);
  await page.getByRole("button", { name: "Grid", exact: true }).click();
  const software = page.getByRole("button", { name: "Software" });
  await software.click();
  await toggle.press("Space");
  await expect(toggle).toBeChecked();
  await expect(page.locator("html")).toHaveCSS("color-scheme", "dark");
  await expect(software).toHaveAttribute("aria-pressed", "true");
  await expect(rail(page)).toHaveAttribute("data-view", "grid");
  const logo = page.locator("#aimestics img:visible");
  await expect(logo).toHaveAttribute("src", /aimestics-logo-dark/);
  await logo.scrollIntoViewIfNeeded();
  await expect.poll(() => logo.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
  await page.reload();
  await expect(toggle).toBeChecked();
  await toggle.click();
  await page.reload();
  await expect(toggle).not.toBeChecked();
  await expect(page.locator("html")).toHaveCSS("color-scheme", "light");
});

test("dark mode follows previews, article artwork, station readings, slides and the 404 page", async ({ page }) => {
  await page.goto("./");
  await themeSwitch(page).click();
  await page.locator("#glasgow-hackathon").click();
  await expect(dialog(page)).toHaveCSS("color-scheme", "dark");
  await expect(dialog(page).locator("figure img")).toHaveAttribute("src", /#dark$/);
  await dialog(page).getByRole("link", { name: "Read full project" }).click();
  await expect(themeSwitch(page)).toBeChecked();
  const graph = page.locator("[data-gallery-slide]:visible img");
  await expect(graph).toHaveAttribute("src", /#dark$/);
  await expect(page.locator("[data-gallery-slide]:visible a")).toHaveAttribute("href", /#dark$/);
  await themeSwitch(page).click();
  await expect(graph).not.toHaveAttribute("src", /#dark$/);
  await themeSwitch(page).click();
  await page.goto("projects/iot-weather-station/");
  await expect(page.locator(".plot:visible")).toHaveCSS("color", "rgb(117, 222, 203)");
  await page.goto(safeplant + "presentation/");
  await expect(themeSwitch(page)).toBeChecked();
  await page.goto("404.html");
  await expect(themeSwitch(page)).toBeChecked();
  await themeSwitch(page).click();
  await page.goto("./");
  await expect(themeSwitch(page)).not.toBeChecked();
});

test("switching themes works when local storage is blocked", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, "localStorage", { get() { throw new Error("Storage unavailable"); } });
  });
  await page.goto("./");
  await themeSwitch(page).click();
  await expect(themeSwitch(page)).toBeChecked();
  await themeSwitch(page).click();
  await expect(themeSwitch(page)).not.toBeChecked();
});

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
  for (const img of await page.locator(".pf-art img:visible, .pf-portrait").all()) {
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

test("the compact grid keeps all projects in order and opens the same previews", async ({ page }) => {
  await page.goto("./#work");
  const grid = page.getByRole("button", { name: "Grid", exact: true });
  const carousel = page.getByRole("button", { name: "Carousel", exact: true });
  await expect(carousel).toHaveAttribute("aria-pressed", "true");
  await grid.click();
  await expect(grid).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("button", { name: "Next projects" })).toBeHidden();
  const cards = rail(page).getByRole("link");
  expect(await cards.evaluateAll(items => items.map(item => item.id))).toEqual(slugs);
  const width = page.viewportSize()!.width;
  const columns = width < 680 ? 2 : width < 1024 ? 3 : 4;
  expect(await cards.evaluateAll(items => items.filter(item =>
    item.getBoundingClientRect().top === items[0].getBoundingClientRect().top).length)).toBe(columns);
  expect(await rail(page).evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
  await expect(rail(page).locator(".pf-blurb:visible, .pf-year:visible")).toHaveCount(0);
  await expect(rail(page).locator(".pf-art img:visible")).toHaveCount(slugs.length);
  await expect(rail(page).locator(".pf-project-meta:visible")).toHaveCount(slugs.length);
  const project = page.locator("#dengueops");
  await project.click();
  await expect(dialog(page).getByRole("heading", { level: 2 })).toHaveText("DengueOps Singapore");
  await page.keyboard.press("Escape");
  await expect(project).toBeFocused();
  await expect(grid).toHaveAttribute("aria-pressed", "true");
  await carousel.click();
  await expect(cards.first().locator(".pf-blurb")).toBeVisible();
});

test("both views share category counts, overlapping matches and the All reset", async ({ page }) => {
  await page.goto("./#work");
  const categories = page.getByRole("group", { name: "Project categories" });
  const cards = rail(page).getByRole("link");
  const results = () => cards.evaluateAll(items => items.map(item => item.id));
  for (const [name, count] of [
    ["AI & ML", 10], ["Software", 6], ["Data Science", 6], ["IoT & Hardware", 3], ["All", 14],
  ] as const) {
    const filter = categories.getByRole("button", { name, exact: true });
    await expect(filter.locator("span")).toHaveText(String(count));
    await filter.click();
    await expect(cards).toHaveCount(count);
    const matches = await results();
    if (name === "AI & ML" || name === "Data Science") expect(matches).toContain("glasgow-hackathon");
    if (name === "All") expect(matches).toEqual(slugs);
    const toggle = page.getByRole("group", { name: "Project view" });
    await toggle.getByRole("button", { pressed: false }).click();
    await expect(filter).toHaveAttribute("aria-pressed", "true");
    expect(await results()).toEqual(matches);
  }
});

test("filtered carousel skips hidden cards and restores position after switching views", async ({ page }) => {
  await page.goto("./#work");
  const next = page.getByRole("button", { name: "Next projects" });
  await next.click();
  await expect.poll(() => offset(page)).toBeGreaterThan(20);
  await page.getByRole("button", { name: "IoT & Hardware" }).click();
  const cards = rail(page).getByRole("link");
  expect(await cards.evaluateAll(items => items.map(item => item.id))).toEqual([
    "munkart", "ez-lock", "iot-weather-station",
  ]);
  await expect.poll(() => offset(page)).toBe(0);
  await cards.first().focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.locator("#ez-lock")).toBeFocused();
  await expect.poll(() => offset(page)).toBeGreaterThan(20);
  const position = await offset(page);
  await page.getByRole("button", { name: "Grid", exact: true }).click();
  await cards.last().click();
  await expect(dialog(page)).toBeVisible();
  await page.goBack();
  await expect(cards.last()).toBeFocused();
  await expect(cards).toHaveCount(3);
  await page.getByRole("button", { name: "Carousel", exact: true }).click();
  await expect.poll(() => offset(page)).toBeCloseTo(position, 0);
  await page.getByRole("button", { name: "Previous projects" }).click();
  await expect.poll(() => offset(page)).toBe(0);
});

test("training platform opens a sharp panel and returns to the same card and scroll position", async ({
  page,
}) => {
  await page.goto("./#work");
  const card = page.locator("#ml-training-platform");
  await rail(page).locator("a").first().focus();
  for (let i = 0; i < slugs.indexOf("ml-training-platform"); i++) {
    await page.keyboard.press("ArrowRight");
  }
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

test("SayLess AI leads with the SynTalk logo and its three demo screens", async ({ page }) => {
  await page.goto("./#work");
  const first = rail(page).getByRole("link").first();
  await expect(first).toHaveAccessibleName("Learn more about SayLess AI");
  await expect(first).toBeInViewport();
  await expect(first.locator("img")).toHaveAttribute("src", /syntalk-logo/);
  await first.click();
  const panel = dialog(page);
  await expect(panel.getByRole("heading", { name: "SayLess AI" })).toBeVisible();
  await expect(panel.locator("figure img")).toHaveCount(2);
  await panel.getByRole("link", { name: "Read full project" }).click();
  await expect(page).toHaveURL(/\/projects\/sayless-ai\/$/);
  const controls = page.locator("[data-gallery-button]");
  await expect(controls).toHaveCount(3);
  for (const button of await controls.all()) {
    await button.click();
    const screen = page.locator("[data-gallery-slide]:visible img");
    await expect.poll(() => screen.evaluate((img: HTMLImageElement) => img.naturalHeight)).toBeGreaterThan(0);
    await expect(screen).toBeVisible();
  }
  await expect(page.locator("[data-gallery-slide]:visible figcaption")).toContainText("meeting prep");
});

test("AIMestics follows SayLess AI and opens the alignment and masking gallery", async ({ page }) => {
  await page.goto("./#work");
  const card = rail(page).getByRole("link").nth(1);
  await expect(card).toHaveAccessibleName("Learn more about AIMestics");
  await expect(card.locator("img:visible")).toHaveAttribute("src", /aimestics-logo\./);
  await card.click();
  await expect(dialog(page).getByRole("heading", { name: "Matching the scale" })).toBeVisible();
  await dialog(page).getByRole("link", { name: "Read full project" }).click();
  await expect(page).toHaveURL(/\/projects\/aimestics\/$/);
  await expect(page.getByRole("heading", { name: "AIMestics" })).toBeVisible();
  const controls = page.locator("[data-gallery-button]");
  await expect(controls).toHaveCount(3);
  for (const button of await controls.all()) {
    await button.click();
    const image = page.locator("[data-gallery-slide]:visible img");
    await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  }
  await expect(page.locator("[data-gallery-slide]:visible figcaption")).toContainText("mask");
});

test("Glasgow opens the technical preview, notebook results and original plot", async ({ page }) => {
  await page.goto("./#work");
  await page.locator("#glasgow-hackathon").click();
  const panel = dialog(page);
  await expect(panel.getByRole("heading", { name: "Did a bigger network help?" })).toBeVisible();
  await panel.getByRole("link", { name: "Read full project" }).click();
  await expect(page).toHaveURL(/\/projects\/glasgow-hackathon\/$/);
  await expect(page.locator(".prose")).toContainText("0.822");
  await expect(page.getByRole("link", { name: /notebook on GitHub/ })).toHaveAttribute(
    "href", "https://github.com/saikeerthan06/Glasgow-Hackathon/blob/Final-File/glasgow2%20copy.ipynb",
  );
  for (const button of await page.locator("[data-gallery-button]").all()) {
    await button.click();
    await expect.poll(() => page.locator("[data-gallery-slide]:visible img")
      .evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  }
  await expect(page.locator("[data-gallery-slide]:visible figcaption")).toContainText("XGBoost");
});

test("customer retention opens the team project, order chart and sources", async ({ page }) => {
  await page.goto("./#work");
  await page.locator("#customer-retention-prediction").click();
  const panel = dialog(page);
  await expect(panel.locator(".pf-detail-intro")).toContainText("I led a team of four");
  await panel.getByRole("link", { name: "Read full project" }).click();
  await expect(page).toHaveURL(/\/projects\/customer-retention-prediction\/$/);
  await expect(page.getByRole("heading", { name: "My contribution" })).toBeVisible();
  await expect(page.locator(".prose")).toContainText("2,801");
  await expect(page.locator("[data-gallery-button]")).toHaveCount(2);
  await page.locator("[data-gallery-button]").last().click();
  const plot = page.locator("[data-gallery-slide]:visible");
  await expect(plot).toContainText("2,573");
  await expect.poll(() => plot.locator("img").evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  await expect(page.getByRole("link", { name: /View code on GitHub/ })).toHaveAttribute(
    "href", "https://github.com/saikeerthan06/309-Project",
  );
});

for (const [slug, title, repo] of [
  ["c4ai-avatar", "C4AI Avatar", null],
  ["dengueops", "DengueOps Singapore", "Dengue-Analysis-SG"],
  ["bert-resume-classification", "Résumé classification with BERT", "BERT-NLP"],
  ["munkart", "MunKart", "M5stack-Project"],
  ["salary-intelligence", "Salary Intelligence", "BigData-Assignment"],
] as const) {
  test(`${title} opens its preview, project page and both gallery images`, async ({ page }) => {
    await page.goto("./#work");
    const card = rail(page).locator(`#${slug}`);
    await expect(card).toHaveAccessibleName(`Learn more about ${title}`);
    await card.click();
    const panel = dialog(page);
    await expect(panel.getByRole("heading", { level: 2 })).toHaveText(title);
    await panel.getByRole("link", { name: "Read full project" }).click();
    await expect(page).toHaveURL(new RegExp(`/projects/${slug}/$`));
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(title);
    const controls = page.locator("[data-gallery-button]");
    await expect(controls).toHaveCount(2);
    for (const button of await controls.all()) {
      await button.click();
      await expect(button).toHaveAttribute("aria-pressed", "true");
      const img = page.locator("[data-gallery-slide]:visible img");
      await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
    }
    if (repo) {
      await expect(page.getByRole("link", { name: /on GitHub/ })).toHaveAttribute(
        "href", `https://github.com/saikeerthan06/${repo}`,
      );
    }
  });
}

test("experience gallery starts with Flexxon and supports arrows, thumbnails and keys", async ({ page }) => {
  await page.goto("./#activities");
  const section = page.getByRole("region", { name: "Experience & Activities" });
  const article = section.getByRole("article");
  const previous = section.getByRole("button", { name: "Previous experience" });
  const next = section.getByRole("button", { name: "Next experience" });
  const flexxon = section.getByRole("button", { name: "Flexxon" });
  const glasgow = section.getByRole("button", { name: "Glasgow Hackathon" });
  await expect(section.getByRole("button", { name: "Gallery" })).toHaveAttribute("aria-pressed", "true");
  await expect(article).toHaveCount(1);
  await expect(article.getByRole("heading")).toHaveText("QA engineering internship at Flexxon");
  await expect(article.getByText(/March–May 2026/)).toBeVisible();
  await expect(article.locator("figcaption")).toHaveText("Singapore · 12 weeks");
  await expect(previous).toBeDisabled();
  await expect(flexxon).toHaveAttribute("aria-pressed", "true");
  const checkArt = async (name: RegExp) => {
    const image = article.getByRole("img", { name });
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  };
  await checkArt(/Flexxon sign/);
  await expect(flexxon.locator("img")).toHaveAttribute("src", /flexxon-team/);
  await next.click();
  await expect(next).toBeDisabled();
  await expect(glasgow).toHaveAttribute("aria-pressed", "true");
  await expect(article.getByRole("heading")).toHaveText("University of Glasgow Hackathon");
  await expect(article.getByText(/17 October 2024/)).toBeVisible();
  await expect(article.locator("figcaption")).toHaveText("SIT Punggol Campus, Singapore");
  await checkArt(/Hackathon illustration/);
  await previous.click();
  await expect(previous).toBeDisabled();
  await glasgow.click();
  await glasgow.press("ArrowLeft");
  await expect(flexxon).toBeFocused();
  await expect(flexxon).toHaveAttribute("aria-pressed", "true");
  await flexxon.press("ArrowRight");
  await expect(glasgow).toBeFocused();
  await article.getByText("Read my experience").click();
  await article.getByRole("link", { name: /Explore the hackathon project/ }).click();
  await expect(page).toHaveURL(/\/projects\/glasgow-hackathon\/$/);
});

test("Flexxon opens a standalone internship page and links back to the album", async ({ page }) => {
  await page.goto("./#activities");
  await themeSwitch(page).click();
  const album = page.locator("#activities");
  await album.getByRole("link", { name: "Read my experience" }).click();
  await expect(page).toHaveURL(/\/experience\/flexxon\/$/);
  await page.reload();
  await expect(themeSwitch(page)).toBeChecked();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("QA engineering internship at Flexxon");
  await expect(page.getByText(/I joined Flexxon’s R&D team/)).toBeVisible();
  await expect(page.getByText(/hardware relays/)).toBeVisible();
  const photo = page.getByRole("img", { name: /Flexxon sign/ });
  await expect(photo).toBeVisible();
  await expect.poll(() => photo.evaluate((img: HTMLImageElement) => img.naturalWidth / img.naturalHeight)).toBeCloseTo(4 / 3);
  await expect(page.getByRole("main")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  await page.getByRole("link", { name: "Back to Experience & Activities" }).last().click();
  await expect(page).toHaveURL(/\/#activities$/);
  await expect(album.getByRole("button", { name: "Flexxon" })).toHaveAttribute("aria-pressed", "true");
  await expect(album).toBeInViewport();
});

test("Flexxon document previews and downloads point to the same local PDFs", async ({ page }) => {
  await page.goto("./experience/flexxon/");
  await page.getByRole("link", { name: "View internship documents" }).click();
  const documents = page.getByRole("region", { name: "Internship documents" });
  await expect(documents).toBeInViewport();
  await expect(documents.getByRole("listitem")).toHaveCount(3);
  for (const [name, filename, length] of [
    ["Final internship report", "flexxon-internship-report.pdf", "2 pages"],
    ["Final internship presentation", "flexxon-presentation.pdf", "31 slides"],
    ["Worklog reflections", "flexxon-worklog-excerpts.pdf", "2 pages"],
  ]) {
    const open = documents.getByRole("link", { name: new RegExp(`^${name}`) });
    const save = documents.getByRole("link", { name: `Download ${name} (PDF)` });
    const url = new URL(`../../flexxon/${filename}`, page.url());
    await expect(open).toHaveAttribute("href", url.pathname);
    await expect(open).toContainText(`PDF · ${length}`);
    await expect(open).toHaveAttribute("target", "_blank");
    await expect(save).toHaveAttribute("href", url.pathname);
    await expect(save).toHaveAttribute("download");
    await expect.poll(() => open.locator("img").evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
    const response = await page.request.get(url.href);
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("application/pdf");
    expect((await response.body()).subarray(0, 5).toString()).toBe("%PDF-");
  }
});

test("the timeline filters experiences and shares the open story with the gallery", async ({ page }) => {
  await page.goto("./#activities");
  const section = page.getByRole("region", { name: "Experience & Activities" });
  const button = (name: string) => section.getByRole("button", { name, exact: true });
  const entries = section.getByRole("article");
  await button("Timeline").click();
  await expect(button("Timeline")).toHaveAttribute("aria-pressed", "true");
  await expect(button("Next experience")).toBeHidden();
  await expect(entries).toHaveCount(2);
  await expect(entries.locator("summary")).toContainText(["2026", "2024"]);
  await button("Competitions").click();
  await expect(entries).toHaveCount(1);
  await expect(entries).toHaveAccessibleName("University of Glasgow Hackathon");
  await entries.locator("summary").click();
  await expect(entries.getByRole("link")).toBeVisible();
  await button("Internships").click();
  await expect(entries).toHaveAccessibleName("QA engineering internship at Flexxon");
  await expect(entries.locator("summary img")).toHaveAttribute("src", /flexxon-team/);
  await entries.locator("summary").press("Enter");
  await button("All").click();
  const read = entries.first().getByRole("link", { name: "Read my experience" });
  await expect(read).toHaveAttribute("href", /\/experience\/flexxon\/$/);
  await entries.last().locator("summary").click();
  await expect(read).toBeHidden();
  await themeSwitch(page).click();
  await expect(button("Timeline")).toHaveAttribute("aria-pressed", "true");
  await button("Gallery").click();
  await expect(button("Glasgow Hackathon")).toHaveAttribute("aria-pressed", "true");
  await expect(entries.getByRole("link", { name: /Explore the hackathon project/ })).toBeVisible();
  await entries.getByText("Close story").click();
  await button("Flexxon").click();
  await button("Timeline").click();
  await entries.first().locator("summary").click();
  await expect(entries.last().getByRole("link")).toBeHidden();
  await read.click();
  await expect(page).toHaveURL(/\/experience\/flexxon\/$/);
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
    await expect(page.locator(".theme-toggle")).toBeHidden();
    await expect(page.locator(".pf-views, .pf-filters").filter({ visible: true })).toHaveCount(0);
    const activities = page.locator("#activities");
    await expect(activities.getByRole("article")).toHaveCount(2);
    await expect(activities.getByRole("link", { name: "Read my experience" })).toHaveAttribute("href", /\/experience\/flexxon\/$/);
    await activities.locator("summary").last().click();
    await expect(activities.getByRole("link", { name: /Explore the hackathon project/ })).toBeVisible();
    await expect(rail(page).getByRole("link")).toHaveCount(slugs.length);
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

test("reduced motion opens About immediately and supports a static replay", async ({
  page,
}) => {
  await page.clock.install();
  await page.goto("./");
  expect(await phase(page).getAttribute("data-phase")).toBe("revealed");
  await expect(page.locator(".universe")).toBeHidden();
  await expect(page.locator("#about-title")).toBeInViewport();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  await replayEntrance(page).click();
  await expect(page.locator(".universe")).toBeVisible();
  const logo = (project: string) => page.locator(`[data-orbiter="${project}"] img:visible`);
  await expect(logo("SynTalk AI")).toHaveAttribute("src", /syntalk-logo/);
  await expect(logo("SafePlant+")).toHaveAttribute("src", /safeplant-plus/);
  await expect(logo("MunKart")).toHaveAttribute("src", /munkart-logo/);
  await expect(logo("X-PHY Connect")).toHaveAttribute("src", /x-phy-logo/);
  await expect(logo("AIMestics")).toHaveAttribute("src", /aimestics-logo\./);
  await themeSwitch(page).click();
  await expect(logo("AIMestics")).toHaveAttribute("src", /aimestics-logo-dark/);
  // No automatic transition after the usual entrance duration.
  await page.clock.fastForward(5000);
  await skipEntrance(page).click();
  await expect(replayEntrance(page)).toBeVisible();
});

test("a direct section link bypasses the entrance even with motion enabled", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("./#contact");
  expect(await phase(page).getAttribute("data-phase")).toBe("revealed");
  await expect(page.locator(".universe")).toBeHidden();
  await expect(page.locator("#contact")).toBeInViewport();
});

async function openTimedEntrance(page: Page) {
  // Drive animation frames on the browser clock so CI load cannot shorten the test window.
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.clock.install({ time: new Date("2026-01-01T00:00:00Z") });
  await page.clock.pauseAt(new Date("2026-01-01T00:01:00Z"));
  await page.goto("./");
}

test("seven project symbols orbit, reveal About automatically and replay only on request in the same tab", async ({
  page,
  context,
}) => {
  await openTimedEntrance(page);
  const stage = page.locator(".universe");
  const objects = stage.locator("[data-orbiter]");
  await expect(phase(page)).toHaveAttribute("data-phase", "orbiting");
  await expect(skipEntrance(page)).toBeVisible();
  await expect(objects).toHaveCount(7);
  const position = () => objects.first().evaluate((el) => {
    const { x, y } = el.getBoundingClientRect();
    return [Math.round(x), Math.round(y)];
  });
  await page.clock.fastForward(800);
  const start = await position();
  await page.clock.fastForward(800);
  expect(await position()).not.toEqual(start);
  await page.clock.fastForward(2000);
  await expect(phase(page)).toHaveAttribute("data-phase", "orbiting");
  await page.clock.fastForward(80);
  await expect(phase(page)).toHaveAttribute("data-phase", "revealed");
  await expect(stage).toBeHidden();
  await expect(page.locator("#portfolio-sections")).not.toHaveAttribute("inert");
  await expect(page.locator("#about-title")).toBeInViewport();
  await expect(page.locator(".pf-portrait")).toBeInViewport();

  await page.reload();
  expect(await phase(page).getAttribute("data-phase")).toBe("revealed");
  await replayEntrance(page).click();
  await expect(phase(page)).toHaveAttribute("data-phase", "orbiting");
  await page.keyboard.press("Escape");
  await expect(stage).toBeHidden({ timeout: 1000 });
  await expect(replayEntrance(page)).toBeVisible();

  const second = await context.newPage();
  await second.emulateMedia({ reducedMotion: "no-preference" });
  await second.goto("./", { waitUntil: "domcontentloaded" });
  await skipEntrance(second).click();
  await expect(phase(second)).toHaveAttribute("data-phase", "revealed", { timeout: 1000 });
  await second.reload();
  expect(await phase(second).getAttribute("data-phase")).toBe("revealed");
  await second.close();
});

test("About opens if the browser suspends animation frames", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.addInitScript(() => { window.requestAnimationFrame = () => 0; });
  await page.goto("./", { waitUntil: "domcontentloaded" });
  await expect(phase(page)).toHaveAttribute("data-phase", "orbiting");
  await expect(phase(page)).toHaveAttribute("data-phase", "revealed", { timeout: 9000 });
  await expect(page.locator("#portfolio-sections")).not.toHaveAttribute("inert");
  await expect(page.locator("#about-title")).toBeInViewport();
});

test("the orbit closes on the About portrait and a click opens the page immediately", async ({ page }) => {
  await openTimedEntrance(page);
  const objects = page.locator("[data-orbiter] img:visible, .pf-portrait");
  await expect(objects).toHaveCount(8);
  await objects.evaluateAll((images: HTMLImageElement[]) => Promise.all(images.map(image => image.decode())));

  await page.clock.fastForward(2016);
  await expect(page.locator(".intro-name span")).toHaveText("AI & Data Engineer");
  await expect(page.locator(".intro-name")).toHaveCSS("opacity", "1");
  const orbiter = page.locator("[data-orbiter]").first();
  const before = await orbiter.boundingBox();
  await page.clock.fastForward(288);
  expect(await orbiter.boundingBox()).not.toEqual(before);
  await expect(page.locator(".intro-name")).toHaveCSS("opacity", "1");
  await page.clock.fastForward(712);
  const portrait = page.locator(".pf-portrait");
  const center = async () => {
    const rect = (await portrait.boundingBox())!;
    return { x: rect.x + rect.width / 2, y: rect.y + rect.height / 2 };
  };
  const stage = (await page.locator(".universe").boundingBox())!;
  const position = await center();
  expect(position.x).toBeCloseTo(stage.x + stage.width / 2, 0);
  expect(position.y).toBeCloseTo(stage.y + stage.height / 2, 0);
  await expect(page.locator(".portrait-frame")).toHaveCSS("opacity", "1");
  await page.mouse.click(position.x, position.y);
  await expect(phase(page)).toHaveAttribute("data-phase", "revealed");
  expect((await center()).x).toBeGreaterThan(position.x);
  await expect(page.locator("#portfolio-sections")).not.toHaveAttribute("inert");
});

test("the prepaint fallback releases the portfolio if modules never load", async ({ page, baseURL }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  // Keep the inline prepaint script. Astro can inline or split the module bundles.
  await page.route(baseURL!, async (route) => {
    const response = await route.fetch();
    const body = (await response.text()).replaceAll('type="module"', 'type="application/json"');
    await route.fulfill({ response, body });
  });
  await page.goto("./");
  await expect(page.locator("html")).not.toHaveAttribute("data-entrance-pending", { timeout: 7000 });
  await expect(page.locator(".universe")).toBeHidden();
  await expect(replayEntrance(page)).toBeHidden();
  await expect(page.locator("#about-title")).toBeInViewport();
  await page.locator("#ez-lock").click();
  await expect(page).toHaveURL(/\/projects\/ez-lock\/$/);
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
