import { expect, test } from "@playwright/test";

const services = [
  ["Self-Drive Car Rentals", "self-drive-car-rentals", "SELF_DRIVE_RENTAL"],
  ["Institutional Tenders", "institutional-tenders", "INSTITUTIONAL_TENDERS"],
  ["Package Trips", "package-trips", "PACKAGE_TRIPS"],
] as const;

test("service details preselect the requested quote category", async ({ page }) => {
  test.setTimeout(120000);
  for (const [label, slug, type] of services) {
    await page.goto("/services");
    const panel = page
      .getByRole("article")
      .filter({ has: page.getByRole("heading", { name: label }) });
    await panel.getByRole("link", { name: "Service Details" }).click();
    await expect(page).toHaveURL(new RegExp("/services/" + slug + "$"));
    const image = page.locator("main img").first();
    await expect(image).toHaveAttribute("src", /\.webp$/);
    await image.scrollIntoViewIfNeeded();
    await expect
      .poll(() => image.evaluate((el) => (el as HTMLImageElement).naturalWidth))
      .toBeGreaterThan(0);
    await page.getByRole("link", { name: "Enquire for " + label }).click();
    await expect(page).toHaveURL(new RegExp("/get-quote[?]service=" + type + "$"), {
      timeout: 15000,
    });
    await expect(page.locator("#ge-service")).toHaveValue(type);
  }
});

test("Careers is reachable from the main menu", async ({ page, isMobile }) => {
  await page.goto("/services");
  if (isMobile) await page.getByRole("button", { name: "Open navigation menu" }).click();
  await page
    .getByRole("navigation", { name: isMobile ? "Mobile Navigation" : "Primary Navigation" })
    .getByRole("link", { name: "Careers" })
    .click();
  await expect(page).toHaveURL(/\/careers$/);
  await expect(page.getByRole("heading", { name: "Explore our teams" })).toBeVisible();
  const email = page.getByRole("button", { name: "Email the team" });
  await expect(email).toBeVisible();
  if (await page.getByText("Demo Configuration Active").count()) {
    await email.click();
    await expect(page.getByRole("dialog")).toContainText("Email Preview");
  }
});
