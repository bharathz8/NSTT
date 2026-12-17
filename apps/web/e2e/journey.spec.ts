import { test, expect } from "@playwright/test";

test("trip guide opens a relevant service and the planner carries corporate details forward", async ({
  page,
  isMobile,
}) => {
  test.setTimeout(60000);
  await page.goto("/");
  await expect(page.locator("[data-bird]").first()).toHaveAttribute("transform", /translate/);
  await page.getByRole("button", { name: "A weekend away" }).click();
  await expect(page.getByRole("link", { name: "Plan an outstation trip" })).toHaveAttribute(
    "href",
    "/get-quote?service=OUTSTATION_TRAVEL",
  );
  const planner = page.locator("#journey-selector");
  await page.getByRole("link", { name: "Plan Your Journey", exact: true }).first().click();
  const submit = planner.getByRole("button", { name: "Get a quote" });
  await expect(submit).toBeInViewport();
  if (isMobile) await planner.locator("select").selectOption("CORPORATE_TRANSPORTATION");
  else await planner.getByText("Corporate", { exact: true }).click();
  await planner.locator("#js-pickup").fill("Bengaluru");
  await planner.locator("#js-destination").fill("Example Industries");
  await planner.locator("#js-date").fill("2028-03-10");
  await planner.locator("#js-passengers").fill("6");
  await submit.click();
  await expect(page.locator("#ce-company")).toHaveValue("Example Industries", { timeout: 15000 });
  await expect(page.locator("#ce-location")).toHaveValue("Bengaluru");
  await expect(page.locator("#ce-vehicles")).toHaveValue("6");
  await expect(page.locator("#ce-message")).toHaveValue(/2028-03-10/);
});

test("desktop services disclosure works by keyboard", async ({ page, isMobile }) => {
  test.skip(isMobile, "The mobile menu lists all services directly.");
  await page.goto("/");
  await expect(page.locator("[data-bird]").first()).toHaveAttribute("transform", /translate/);
  const toggle = page.getByRole("button", { name: "Travel services menu" });
  await toggle.focus();
  await page.keyboard.press("Enter");
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "All Travel Services" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(toggle).toBeFocused();
});
