import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const base = process.env.BASE_URL || "http://localhost:3000";
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
  });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (e) => {
    if (e.type() === "error") errors.push(e.text());
  });
  for (const [prefix, width] of [
    ["", 1440],
    ["/hi", 360],
  ]) {
    await page.setViewportSize({ width, height: 850 });
    await page.goto(base + prefix + "/gallery", { waitUntil: "networkidle" });
    const buttons = page.locator(".mosaic button");
    const groups = page.locator(".categories button");
    const total = await buttons.count();
    assert(total >= 6);
    let found = 0;
    for (let i = 1; i < 4; i++) {
      await groups.nth(i).click();
      assert.equal(await groups.nth(i).getAttribute("aria-pressed"), "true");
      found += await buttons.count();
      assert((await buttons.count()) >= 2);
      await buttons.first().click();
      await page.locator("dialog .thumbs button").nth(1).click();
      await page.locator("dialog .thumbs button[aria-current=true]").waitFor();
      assert.equal(
        await page
          .locator("dialog .thumbs button")
          .nth(1)
          .getAttribute("aria-current"),
        "true",
      );
      await page.keyboard.press("ArrowRight");
      assert.equal(
        await page
          .locator("dialog .thumbs button")
          .nth(2 % (await buttons.count()))
          .getAttribute("aria-current"),
        "true",
      );
      await page.keyboard.press("Escape");
      await page.locator("dialog").waitFor({ state: "detached" });
    }
    assert.equal(found, total);
    await groups.nth(0).click();
    await buttons.first().click();
    await page.waitForTimeout(600);
    if (process.env.SNAP)
      await page.screenshot({
        path: "../scratch/album-" + width + ".jpg",
        quality: 95,
      });
    await page.locator("dialog .thumbs button").last().click();
    await page.keyboard.press("ArrowRight");
    assert.equal(
      await page
        .locator("dialog .thumbs button")
        .first()
        .getAttribute("aria-current"),
      "true",
    );
    await page.locator("dialog .close").click();
    await page.locator("dialog").waitFor({ state: "detached" });
    console.log(
      "Gallery filters, thumbnails, wraparound and close passed at",
      width,
    );
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
