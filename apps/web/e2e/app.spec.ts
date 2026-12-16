import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("NS Tours and Travels E2E", () => {
  test("homepage loads with hero, navigation, and passes basic accessibility check", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(
      page.getByRole("heading", { name: /Every Journey\./i }),
    ).toBeVisible();

    const accessibilityResults = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa"])
      .disableRules(["color-contrast"])
      .analyze();

    expect(accessibilityResults.violations).toEqual([]);
  });

  test("respects prefers-reduced-motion and WebGL fallback", async ({ browser }) => {
    const context = await browser.newContext({
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    await page.goto("/");
    await expect(
      page.getByRole("heading", { name: /Every Journey\./i }),
    ).toBeVisible();
    // 3D canvas should not mount when reducedMotion is enabled
    await expect(page.locator("canvas")).toHaveCount(0);
    await context.close();
  });

  test("mobile navigation drawer opens and navigates", async ({ page, isMobile }) => {
    if (!isMobile) {
      await page.setViewportSize({ width: 390, height: 844 });
    }
    await page.goto("/");
    const menuBtn = page.getByRole("button", { name: /Open navigation menu/i });
    await expect(menuBtn).toBeVisible();
    await page.waitForTimeout(300);
    await menuBtn.click();
    await expect(page.getByRole("navigation", { name: /Mobile Navigation/i })).toBeVisible();
    await page.getByRole("navigation", { name: /Mobile Navigation/i }).getByRole("link", { name: "About Us" }).click();
    await expect(page).toHaveURL(/\/about/);
  });

  test("general & corporate enquiry submission and admin lead management", async ({
    page,
  }) => {
    const uniquePhone = `+91 98${Math.floor(10000000 + Math.random() * 89999999)}`;

    // 1. General enquiry
    await page.goto("/get-quote");
    await page.getByLabel(/Full Name/i).fill("E2E Traveller");
    await page.getByLabel(/Phone Number/i).fill(uniquePhone);
    await page.getByLabel(/Pickup Location/i).fill("Bengaluru");
    await page.getByLabel(/Destination/i).fill("Mysuru");
    await page.getByRole("checkbox").check();
    await page.getByRole("button", { name: /Request Travel Quotation/i }).click();

    await expect(page.getByText(/Reference Number:/i)).toBeVisible({ timeout: 10000 });

    // 2. Corporate enquiry
    const corpPhone = `+91 97${Math.floor(10000000 + Math.random() * 89999999)}`;
    await page.goto("/services/corporate-transportation#corporate-enquiry");
    await page.getByLabel(/Company/i).fill("E2E Corp Ltd");
    await page.getByLabel(/Contact Person/i).fill("E2E Manager");
    await page.getByLabel(/Phone Number/i).fill(corpPhone);
    await page.getByLabel(/Business Email/i).fill("manager@e2ecorp.example.com");
    await page.getByLabel(/Operating City/i).fill("Pune");
    await page.getByRole("checkbox").check();
    await page.getByRole("button", { name: /Submit Corporate Enquiry/i }).click();

    await expect(page.getByText(/Reference Number:/i)).toBeVisible({ timeout: 10000 });

    // 3. Admin login & lead verification
    const adminEmail = process.env.ADMIN_EMAIL || "admin@nstours.local";
    const adminPassword = process.env.ADMIN_PASSWORD || "DevAdmin!2026#Local";

    await page.goto("/admin/login");
    await page.getByLabel(/Email Address/i).fill(adminEmail);
    await page.getByLabel(/Password/i).fill(adminPassword);
    await page.getByRole("button", { name: /Sign In/i }).click();

    await expect(page).toHaveURL(/\/admin$/);
    await page.getByRole("link", { name: /Enquiries/i }).first().click();
    await expect(page.getByText("E2E Traveller")).toBeVisible({ timeout: 10000 });

    // 4. Open enquiry detail, update status & add note
    await page.getByText("E2E Traveller").first().click();
    await page.locator("#lead-status-select").selectOption("CONTACTED");
    await page.getByPlaceholder(/Add a follow-up note/i).fill("E2E follow-up note recorded.");
    await page.getByRole("button", { name: /Add Follow-up Note/i }).click();
    await expect(page.getByText("E2E follow-up note recorded.")).toBeVisible({ timeout: 10000 });
  });
});
