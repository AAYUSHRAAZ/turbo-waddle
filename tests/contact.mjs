import assert from "node:assert/strict";
import { chromium } from "playwright-core";
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
try {
  const context = await browser.newContext({
    baseURL: process.env.BASE_URL || "http://localhost:3000",
    hasTouch: true,
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  page.setDefaultTimeout(10000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await context.route("https://wa.me/**", (route) =>
    route.fulfill({ body: "Intercepted locally" }),
  );
  const toggle = page.locator(".contact-toggle");
  const options = page.locator("#contact-options");
  const book = options.locator("a").first();
  for (const prefix of ["", "/hi"]) {
    await page.goto(prefix || "/", {
      waitUntil: "networkidle",
      timeout: 60000,
    });
    for (const width of [320, 360, 375, 390, 412, 430, 480, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 920 });
      const arrow = await page
        .locator(".plate-controls button")
        .last()
        .boundingBox();
      const floating = await toggle.boundingBox();
      assert(
        arrow.x + arrow.width < floating.x,
        "Carousel overlap at " + width,
      );
      assert(floating.width >= 48);
      await toggle.tap();
      await options.waitFor();
      const panel = await options.boundingBox();
      assert(
        panel.x > 0 &&
          panel.x + panel.width < width &&
          panel.y >= 0 &&
          panel.y + panel.height < floating.y,
      );
      assert.equal(await book.getAttribute("href"), prefix + "/appointment");
      assert.equal(
        await options.locator("a").nth(1).getAttribute("href"),
        "tel:+918319871988",
      );
      assert.equal(
        await options.locator("a").last().getAttribute("href"),
        "https://wa.me/918319871988",
      );
      if (process.env.SHOTS && (width === 390 || width === 1440))
        await page.screenshot({
          path: "../scratch/contact-" + width + (prefix ? "-hi" : "") + ".jpg",
          quality: 94,
        });
      await page.keyboard.press("Escape");
      assert(await toggle.evaluate((el) => el === document.activeElement));
      assert(await options.isHidden());
    }
    await page.setViewportSize({ width: 390, height: 844 });
    await page.evaluate(() => window.scrollTo(0, 730));
    const bar = page.locator(".mobilebar.visible");
    await bar.waitFor();
    const button = await toggle.boundingBox();
    assert(button.y + button.height < (await bar.boundingBox()).y);
    await toggle.tap();
    await page.mouse.click(12, 160);
    assert(await options.isHidden());
    await toggle.tap();
    const [chat] = await Promise.all([
      page.waitForEvent("popup"),
      options.locator("a").last().tap(),
    ]);
    await chat.waitForURL("https://wa.me/918319871988");
    await chat.close();
    await toggle.tap();
    await book.tap();
    await page.waitForURL("**" + prefix + "/appointment");
    await page.locator("#name").fill("Test visitor");
    await toggle.tap();
    await book.tap();
    await page.waitForURL("**#appointment-form");
    assert.equal(await page.locator("#name").inputValue(), "Test visitor");
    console.log(
      prefix || "/",
      "Quick contact placement, keyboard, chat, call link and appointment passed",
    );
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
