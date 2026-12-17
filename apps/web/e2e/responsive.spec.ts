import { test, expect } from "@playwright/test";

const widths = [
  [320, 568],
  [360, 800],
  [390, 844],
  [430, 932],
  [667, 375],
  [768, 1024],
  [820, 1180],
  [1024, 768],
  [1280, 720],
  [1366, 768],
  [1440, 900],
  [1920, 1080],
  [2560, 1080],
] as const;
const routes = [
  "/",
  "/about",
  "/fleet",
  "/services",
  "/careers",
  "/contact",
  "/get-quote",
  "/privacy-policy",
  ...[
    "local-travel",
    "outstation-travel",
    "airport-transfers",
    "corporate-transportation",
    "group-travel",
    "self-drive-car-rentals",
    "institutional-tenders",
    "package-trips",
  ].map((slug) => "/services/" + slug),
];
test("public layouts fit phone through widescreen sizes", async ({ page, isMobile }) => {
  test.skip(isMobile, "Viewport matrix runs once");
  test.setTimeout(300000);
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const route of routes) {
    const res = await page.goto(route);
    expect(res?.ok(), route).toBeTruthy();
    await page.evaluate(() => document.fonts.ready);
    for (const [width, height] of widths) {
      await page.setViewportSize({ width, height });
      const issues = await page.evaluate(() => {
        const bad: string[] = [];
        if (document.documentElement.scrollWidth > innerWidth) bad.push("page overflow");
        for (const el of document.querySelectorAll<HTMLElement>(
          "header a,header button,main h1,main h2,main h3,main input,main select,main button,main a,footer button",
        )) {
          const r = el.getBoundingClientRect();
          if (!r.width || el.closest("[role=tablist], [aria-hidden=true]")) continue;
          if (r.left < -1 || r.right > innerWidth + 1) {
            let ancestor = el.parentElement;
            while (ancestor && getComputedStyle(ancestor).overflowX !== "auto")
              ancestor = ancestor.parentElement;
            if (!ancestor) bad.push(el.outerHTML.slice(0, 80));
          }
        }
        return bad;
      });
      expect.soft(issues, route + " at " + width).toEqual([]);
    }
  }
});
test("browse mobile slides and expand footer links", async ({ page, isMobile }) => {
  test.setTimeout(60000);
  test.skip(!isMobile, "Mobile controls");
  for (const [path, label, count] of [
    ["/", "service", 8],
    ["/services", "service", 8],
    ["/fleet", "vehicle", 6],
  ] as const) {
    await page.goto(path);
    const slider = page.getByRole("group", { name: label, exact: true });
    const select = slider.getByRole("combobox");
    await expect(slider.getByRole("button", { name: "Previous " + label })).toBeDisabled();
    await slider.getByRole("button", { name: "Next " + label }).click();
    await expect(select).toHaveValue("1");
    await select.selectOption(String(count - 1));
    await expect(slider.getByRole("article").last()).toBeInViewport({ ratio: 0.5 });
    await expect(slider.getByRole("button", { name: "Next " + label })).toBeDisabled();
    await slider.getByRole("button", { name: "Previous " + label }).click();
    await expect(select).toHaveValue(String(count - 2));
  }
  const card = page.locator("main article").nth(4);
  await card.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
  const session = await page.context().newCDPSession(page);
  for (const x of [290, 250, 210, 170, 130, 90, 50]) {
    await session.send("Input.dispatchTouchEvent", {
      type: x === 290 ? "touchStart" : "touchMove",
      touchPoints: [{ x, y: 340 }],
    });
    await page.waitForTimeout(30);
  }
  await session.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  await expect(page.getByRole("combobox", { name: "Choose vehicle" })).toHaveValue("5");
  await page.getByRole("button", { name: "Open navigation menu" }).click();
  const nav = page.getByRole("navigation", { name: "Mobile Navigation" });
  await expect(nav.getByRole("link", { name: "Contact Us" })).toBeInViewport();
  await nav.locator("summary").click();
  await expect(nav.getByRole("link", { name: "Package Trips" })).toBeVisible();
  await page.getByRole("button", { name: "Close navigation menu" }).click();
  const footer = page.locator("footer");
  await footer.getByRole("button", { name: "Explore" }).click();
  await expect(footer.getByRole("link", { name: "Careers" })).toBeVisible();
});
