import { test, expect } from "@playwright/test";

test("company information and contact details fit the screen", async ({ page }) => {
  test.setTimeout(90000);
  for (const path of [
    "/about",
    "/fleet",
    "/services",
    "/contact",
    "/services/corporate-transportation",
    "/",
  ]) {
    await page.goto(path);
    const main = page.getByRole("main");
    await expect(main).toBeVisible();
    await expect(page.locator("footer")).toContainText("29AAYFN0563F1ZT");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
    if (path === "/about" || path === "/") {
      const stats = main.locator("dl").first();
      await expect(stats).toContainText("40,000+");
      await expect(stats).toContainText("12+");
      await expect(stats).toContainText("300+");
    }
    if (path === "/about") {
      for (const name of ["R Vivek", "Kiran S", "Vinod Khar"])
        await expect(main.getByRole("heading", { name })).toBeVisible();
    }
    if (path === "/fleet" || path === "/services") {
      const images = main.locator("article img");
      await expect(images).toHaveCount(path === "/fleet" ? 6 : 8);
      for (const image of await images.all()) {
        await expect(image).toHaveAttribute("src", /\.webp$/);
        await image.scrollIntoViewIfNeeded();
        await expect(image).toHaveCSS("transform", "none");
        await expect
          .poll(() => image.evaluate((el) => (el as HTMLImageElement).naturalWidth))
          .toBeGreaterThan(0);
      }
    }
    if (path === "/contact") {
      await expect(main).toContainText("560041");
      await expect(main).toContainText("10 AM to 6 PM");
      await expect(main.getByRole("link", { name: "Search Google Maps" })).toHaveAttribute(
        "href",
        /560041/,
      );
    }
    if (path === "/services/corporate-transportation") {
      await expect(main).toContainText("12+ corporate clients");
      await expect(main).toContainText("Yearly contracts");
    }
  }
});

test("fleet tabs switch between still vehicle photos", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("[data-bird]").first()).toHaveAttribute("transform", /translate/);
  const tabs = page.getByRole("tablist", { name: "Vehicle Categories" });
  const photo = tabs.locator("..").locator("img");
  const sources = new Set();
  for (const tab of await tabs.getByRole("tab").all()) {
    await tab.click();
    await expect(tab).toHaveAttribute("aria-selected", "true");
    await expect(photo).toHaveAttribute("src", /fleet-.*\.webp$/);
    await photo.scrollIntoViewIfNeeded();
    await expect
      .poll(() => photo.evaluate((el) => (el as HTMLImageElement).naturalWidth))
      .toBeGreaterThan(0);
    await expect(photo).toHaveCSS("transform", "none");
    sources.add(await photo.getAttribute("src"));
  }
  expect(sources.size).toBe(6);
});
