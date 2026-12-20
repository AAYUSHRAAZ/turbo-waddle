import { chromium } from "playwright-core";
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const page = await browser.newPage();
page.on("pageerror", (e) => console.error(e));
page.on("console", (e) => {
  if (e.type() === "error") console.log(e.text().slice(0, 200));
});
for (const arg of process.argv.slice(2)) {
  const [width, height, path = "", scroll = "0"] = arg.split(",");
  await page.setViewportSize({ width: +width, height: +height });
  await page.context().clearCookies();
  await page.addInitScript(() => localStorage.clear());
  await page.goto(
    "http://localhost:" + (process.env.PORT || 3010) + "/" + path,
    { waitUntil: "networkidle", timeout: 90000 },
  );
  await page.evaluate((y) => window.scrollTo(0, y), +scroll);
  await page.waitForTimeout(950);
  console.log(
    arg,
    await page.evaluate(() => [
      document.body.scrollWidth,
      document.body.scrollHeight,
    ]),
  );
  await page.screenshot({
    path: "../scratch/" + arg.replaceAll("/", "_") + ".jpg",
    quality: 92,
  });
}
await browser.close();
