import { chromium } from "playwright-core";
import sharp from "sharp";
const b = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const p = await b.newPage({
  viewport: { width: 1440, height: 900 },
  reducedMotion: "reduce",
});
await p.goto("http://localhost:" + (process.env.PORT || 3010), {
  waitUntil: "networkidle",
  timeout: 60000,
});
await p.waitForFunction(() => localStorage.language === "en");
await p.evaluate(async () =>
  Promise.all(
    [...document.images].map((img) => {
      img.loading = "eager";
      return img.decode();
    }),
  ),
);
const shot = await p.screenshot({ fullPage: true });
await sharp(shot).resize(540).jpeg().toFile("../scratch/full.jpg");
for (const width of [320, 360, 390, 430, 768, 1024, 1091, 1180, 1440]) {
  await p.setViewportSize({ width, height: 800 });
  await p.waitForFunction(() => localStorage.language === "en");
  console.log(
    width,
    await p.evaluate(() => [
      document.documentElement.scrollWidth,
      [...document.querySelectorAll("body *")]
        .filter(
          (e) =>
            e.getBoundingClientRect().right > innerWidth + 1 &&
            !e.closest(".plate,.cover,.mosaic"),
        )
        .map((e) => e.className + " " + e.getBoundingClientRect().right)
        .slice(0, 10),
    ]),
  );
}
await b.close();
