import { expect, test } from "@playwright/test";

test("extension attributes on body do not trigger a hydration warning", async ({ page }) => {
  const warnings: string[] = [];
  page.on("console", (message) => {
    if (/hydrat/i.test(message.text())) warnings.push(message.text());
  });
  page.on("pageerror", (error) => warnings.push(error.message));

  // Simulate Grammarly modifying the DOM before React takes over.
  await page.route("/", async (route) => {
    const response = await route.fetch();
    const body = (await response.text()).replace(
      "<body ",
      '<body data-new-gr-c-s-check-loaded="14.1174.0" data-gr-ext-installed="" ',
    );
    await route.fulfill({ response, body });
  });

  await page.goto("/");
  await expect(page.locator("body")).toHaveAttribute("data-gr-ext-installed", "");
  await expect(page.locator("[data-bird]").first()).toHaveAttribute("transform", /translate/);
  expect(warnings).toEqual([]);
});
