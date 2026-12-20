import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    hasTouch: true,
    reducedMotion: "no-preference",
  });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (e) => {
    if (e.type() === "error") errors.push(e.text());
  });
  await page.goto(process.env.BASE_URL || "http://localhost:3000/", {
    waitUntil: "networkidle",
  });
  await page.waitForFunction(() => localStorage.language === "en");
  const art = page.locator(".instrument");
  const ring = page.locator(".graduations");
  const angle = () => ring.evaluate((e) => getComputedStyle(e).transform);
  const name = () => page.locator(".plate-title").innerText();
  const eye = page.locator(
    ".cover-art .selected .plate-hero-eye-examination img",
  );
  await eye.evaluate((image) => image.decode());
  const firstAngle = await angle();
  const box = await art.boundingBox();
  await page.mouse.move(box.x + box.width * 0.84, box.y + box.height / 2);
  await page.waitForTimeout(950);
  assert.notEqual(firstAngle, await angle());
  const initial = await name();
  assert.match(initial, /Eye examination|Eye illustration/);
  await page.mouse.move(0, 0);
  await page.setViewportSize({ width: 390, height: 844 });
  await art.scrollIntoViewIfNeeded();
  const { x, y, width, height } = await art.boundingBox();
  const session = await page.context().newCDPSession(page);
  for (const label of ["Our clinic", "Eyewear collection", initial]) {
    for (const [type, offset] of [
      ["touchStart", 0.82],
      ["touchMove", 0.45],
      ["touchMove", 0.18],
      ["touchEnd", 0],
    ]) {
      await session.send("Input.dispatchTouchEvent", {
        type,
        touchPoints: offset
          ? [{ x: x + width * offset, y: y + height / 2 }]
          : [],
      });
    }
    await page.waitForTimeout(600);
    assert((await name()).includes(label));
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload({ waitUntil: "networkidle" });
  const animations = await page
    .locator(".hero")
    .evaluate((e) =>
      e.getAnimations({ subtree: true }).map((x) => x.animationName),
    );
  assert.deepEqual(animations, []);
  await page.goto(new URL("/hi", page.url()).href, { waitUntil: "load" });
  await eye.evaluate((image) => image.decode());
  assert.match(await name(), /आँखों की जाँच|आँख का चित्र/);
  assert.deepEqual(errors, []);
  console.log(
    "Pointer rotation, touchscreen carousel, reduced motion and rendering passed.",
  );
} finally {
  await browser.close();
}
