import { expect, test } from "@playwright/test";

test("the whole drive follows the system motion preference automatically", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const scene = page.getByRole("region", { name: "Hero", exact: true });
  await expect(scene.locator("[data-bird]").first()).toHaveAttribute("transform", /translate/);
  await scene.getByRole("button", { name: "Night" }).click();
  await expect(scene).toHaveAttribute("data-sky", "Night");
  const sample = () =>
    scene.evaluate((root) =>
      [
        ["[data-bird]", "transform"],
        ["[data-cloud]", "transform"],
        ["[data-depth]", "style"],
        ["[data-marker] path", "d"],
        ["[data-twinkle]", "opacity"],
      ].map(([selector, attribute]) => root.querySelector(selector!)!.getAttribute(attribute!)),
    );
  const expectMotion = async () => {
    const before = await sample();
    await expect
      .poll(async () => (await sample()).every((value, i) => value !== before[i]))
      .toBe(true);
  };
  await expectMotion();
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expectMotion();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expectMotion();
});

test("the drive runs only while the scene and tab are visible", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("button", { name: /^(play|pause) animation$/i })).toHaveCount(0);
  const bird = page.locator("[data-bird]").first();
  await expect(bird).toHaveAttribute("transform", /translate/);
  const position = () => bird.getAttribute("transform");
  const expectMoving = async () => {
    const start = await position();
    await expect.poll(position).not.toBe(start);
  };
  const expectStill = async () => {
    await page.waitForTimeout(150);
    const start = await position();
    await page.waitForTimeout(250);
    expect(await position()).toBe(start);
  };
  // Headless tabs stay foregrounded. Simulate the browser visibility event.
  const setHidden = (hidden: boolean) =>
    page.evaluate((value) => {
      Object.defineProperty(document, "hidden", { configurable: true, value });
      document.dispatchEvent(new Event("visibilitychange"));
    }, hidden);
  await expectMoving();
  await setHidden(true);
  await expectStill();
  await setHidden(false);
  await expectMoving();
  await page.evaluate(() => window.scrollTo({ top: 1500, behavior: "instant" }));
  await expect(bird).not.toBeInViewport();
  await expectStill();
  await setHidden(true);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await expectStill();
  await setHidden(false);
  await expectMoving();
});
