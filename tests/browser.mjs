import assert from "node:assert/strict";
import { chromium } from "playwright-core";
import { AxeBuilder } from "@axe-core/playwright";
const baseURL = process.env.BASE_URL || "http://localhost:3000";
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const context = await browser.newContext({
  baseURL,
  reducedMotion: "reduce",
  hasTouch: true,
  permissions: ["clipboard-read", "clipboard-write"],
});
const page = await context.newPage();
page.setDefaultTimeout(8000);
const errors = [];
page.on("pageerror", (e) => errors.push(String(e)));
page.on("response", (r) => {
  if (r.status() >= 400) errors.push(r.status() + " " + r.url());
});
const widths = [320, 360, 390, 430, 768, 1024, 1440, 1920];
const routes = [
  "/",
  "/about",
  "/services",
  "/doctor",
  "/eyewear",
  "/gallery",
  "/contact",
  "/appointment",
  "/privacy",
];
const links = new Set();
const issues = [];
const visit = async (path) => {
  const response = await page.goto(path, { waitUntil: "load", timeout: 45000 });
  assert.equal(
    response?.status(),
    200,
    `${path} returned an unexpected status`,
  );
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(
    () => localStorage.language === document.documentElement.lang,
  );
};
const el = (s) => page.locator(s);
const click = async (s) => el(s).click();
const resize = async (width) => page.setViewportSize({ width, height: 820 });
const audit = async (label) => {
  const { violations } = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  for (const v of violations)
    issues.push([label, v.id, v.nodes[0].target, v.nodes[0].failureSummary]);
  console.log(
    "Accessibility",
    label,
    violations.map((v) => v.id),
  );
};
try {
  if (!process.env.ONLY_FLOW) {
    for (const prefix of ["", "/hi"]) {
      for (const route of routes) {
        const path = prefix + (route === "/" && prefix ? "" : route);
        await visit(path);
        assert.equal(await el("h1").count(), 1, path + " main heading");
        assert.equal(
          await el("html").getAttribute("lang"),
          prefix ? "hi" : "en",
        );
        assert.equal(
          new URL(await el("link[rel=canonical]").getAttribute("href"))
            .pathname,
          path,
        );
        for (const href of await el("a").evaluateAll((list) =>
          list.map((a) => a.getAttribute("href")),
        )) {
          assert(href && href !== "#");
          if (href.startsWith("/")) links.add(href.split("?")[0]);
        }
        for (const width of widths) {
          await resize(width);
          const result = await page.evaluate(() => {
            const ids = [...document.querySelectorAll("[id]")].map((e) => e.id);
            const overflow =
              document.documentElement.scrollWidth > innerWidth + 1;
            const inputs = [
              ...document.querySelectorAll("input,select"),
            ].filter((e) => e.clientHeight < 46 || e.clientWidth < 80);
            const clipped = [
              ...document.querySelectorAll(
                "h1,h2,h3,p,.header-inner,button,.hero-actions,form",
              ),
            ]
              .filter(
                (e) => e.scrollWidth > e.clientWidth + 3 && e.clientWidth > 0,
              )
              .map((e) => e.className + " " + e.textContent.slice(0, 20));
            return {
              duplicate: ids.length - new Set(ids).size,
              overflow,
              inputs: inputs.length,
              clipped,
            };
          });
          if (
            result.duplicate ||
            result.overflow ||
            result.inputs ||
            result.clipped.length
          )
            issues.push([path, width, result]);
        }
        console.log("Checked", path);
        if (["/", "/appointment"].includes(route)) {
          await resize(prefix ? 390 : 1440);
          await audit(path);
        }
      }
    }
    for (const path of [...links, "/sitemap.xml", "/robots.txt"]) {
      const response = await context.request.get(path);
      assert.equal(response.status(), 200, path);
    }
    console.log(
      "Working internal destinations",
      links.size,
      JSON.stringify(issues),
    );
    if (process.env.ONLY_LAYOUT) assert.deepEqual(issues, []);
  }
  if (!process.env.ONLY_LAYOUT) {
    await page.evaluate(() => localStorage.clear()).catch(() => {});
    await resize(1440);
    await visit("/");
    await click(".cover .arrows button:last-child");
    assert(await el(".cover .selected .plate-hero-clinic").count());
    await click(".cover .arrows button:first-child");
    for (let i = 0; i < 6; i++) {
      const row = el(".services h3 button").nth(i);
      if ((await row.getAttribute("aria-expanded")) === "true") {
        await row.click();
        assert.equal(await row.getAttribute("aria-expanded"), "false");
      }
      await row.click();
      assert.equal(await row.getAttribute("aria-expanded"), "true");
      assert.match(
        await el(".services .expanded a").getAttribute("href"),
        /appointment\?service=/,
      );
    }
    for (let i = 0; i < 5; i++) {
      await el("[role=tab]").nth(i).click();
      const product = await el("#showcase h3").innerText();
      await click("#showcase button");
      const href = new URL(await el("dialog a").getAttribute("href"));
      assert.equal(href.pathname, "/918319871988");
      assert(href.searchParams.get("text").includes(product));
      await page.keyboard.press("Escape");
      await el("dialog").waitFor({ state: "detached" });
    }
    await el(".landscape").focus();
    await page.keyboard.press("ArrowRight");
    assert.equal(
      await el(".landscape").evaluate((n) => n.style.getPropertyValue("--x")),
      "63%",
    );
    const box = await el(".landscape").boundingBox();
    await page.mouse.move(box.x + box.width * 0.31, box.y + 50);
    await page.waitForFunction(
      () =>
        Math.abs(
          parseFloat(
            document.querySelector(".landscape").style.getPropertyValue("--x"),
          ) - 31,
        ) < 1,
    );
    for (let i = 0; i < 6; i++) {
      await el(".mosaic button").nth(i).click();
      assert(
        (await el("dialog .light-controls").innerText()).includes(
          "0" + (i + 1),
        ),
      );
      await page.keyboard.press("ArrowRight");
      assert(
        (await el("dialog .light-controls").innerText()).includes(
          "0" + (((i + 1) % 6) + 1),
        ),
      );
      await click("dialog .arrows button:first-child");
      await click("dialog .close");
      await el("dialog").waitFor({ state: "detached" });
    }
    for (let i = 0; i < 8; i++) {
      const q = el(".faq h3 button").nth(i);
      await q.click();
      assert.equal(await q.getAttribute("aria-expanded"), "true");
      await q.click();
    }
    await click(".copy");
    assert.match(
      await page.evaluate(() => navigator.clipboard.readText()),
      /Opposite Anant Hospital/,
    );
    await page.route("https://maps.google.com/**", (r) =>
      r.fulfill({ body: "Map integration" }),
    );
    await click(".map button");
    assert.match(await el("iframe").getAttribute("src"), /Sitamarhi/);
    await click(".map button");
    await resize(390);
    await page.evaluate(() => scrollTo(0, 0));
    await click(".toggle");
    assert(await el("#mobile-nav").isVisible());
    await page.keyboard.press("Escape");
    await click(".language button[lang=hi]");
    await page.waitForURL("**/hi");
    await page.waitForFunction(() => localStorage.language === "hi");
    await page.goto("/");
    await page.waitForURL("**/hi");
    await click(".language button[lang=en]");
    await page.waitForURL(baseURL + "/");
    await el(".about").scrollIntoViewIfNeeded();
    await el(".mobilebar.visible").waitFor();
    await click(".toggle");
    await click('#mobile-nav a[href="/gallery"]');
    await page.waitForURL("**/gallery");
    await click(".mosaic button:first-child");
    const cdp = await context.newCDPSession(page);
    for (const [type, x] of [
      ["touchStart", 315],
      ["touchMove", 100],
      ["touchEnd", null],
    ]) {
      await cdp.send("Input.dispatchTouchEvent", {
        type,
        touchPoints: x ? [{ x, y: 300 }] : [],
      });
    }
    await el("dialog .light-controls span").filter({ hasText: "02" }).waitFor();
    await click(".close");
    console.log(
      "Service, product, gallery, lens, language, navigation and contact controls passed",
    );
    await page.route("https://wa.me/**", (r) =>
      r.fulfill({ contentType: "text/plain", body: "Intercepted locally" }),
    );
    for (const prefix of ["", "/hi"]) {
      await visit(prefix + "/appointment?service=vision-testing");
      await page.waitForFunction(
        () => document.querySelector("select").value === "vision-testing",
      );
      await click("form button");
      assert.equal(await el("form [role=alert]").count(), 4);
      await el("#name").fill(prefix ? "जाँच नाम" : "Test Visitor");
      await el("#mobile").fill("123");
      await el("#date").fill("2020-01-01");
      await el("#time").fill("11:30");
      await click("form button");
      assert.equal(await el("form [role=alert]").count(), 2);
      await el("#mobile").fill("9876543210");
      await el("#date").fill("2099-09-18");
      await click("form button");
      await page.waitForURL("https://wa.me/**");
      const url = new URL(page.url());
      assert.equal(url.pathname, "/918319871988");
      for (const value of [
        "9876543210",
        "2099",
        "11:30",
        prefix ? "नज़र की जाँच" : "Vision Testing",
      ])
        assert(url.searchParams.get("text").includes(value));
    }
    console.log(
      "Appointment validation and intercepted WhatsApp drafts passed",
    );
  }
  assert.deepEqual(errors, []);
  assert.deepEqual(issues, []);
} finally {
  await browser.close();
}
