import { chromium } from "playwright";
import assert from "node:assert/strict";
import { writeFile } from "node:fs/promises";
const b = await chromium.launch();
const report = { viewports: [], motion: [], errors: [] };
try {
  const p = await b.newPage({ viewport: { width: 1440, height: 1000 } });
  p.on("pageerror", (e) => report.errors.push(e.message));
  for (const width of [390, 768, 1024, 1440, 1920]) {
    await p.setViewportSize({ width, height: 1000 });
    for (const route of [
      "/",
      "/evenements",
      "/formations",
      "/bibliographie",
      "/galerie",
    ]) {
      await p.goto("http://127.0.0.1:4417" + route);
      await p.waitForLoadState("networkidle");
      await p.waitForTimeout(1500);
      const overflow = await p.evaluate(
        () => document.documentElement.scrollWidth > innerWidth + 1,
      );
      assert.equal(overflow, false, `${width} ${route} overflow`);
      report.viewports.push({ width, route, overflow });
    }
  }
  await p.setViewportSize({ width: 1440, height: 1000 });
  await p.goto("http://127.0.0.1:4417/");
  await p.waitForLoadState("networkidle");
  await p.waitForTimeout(1400);
  const first = await p
    .locator("[data-reading] span")
    .first()
    .evaluate((el) => Number(getComputedStyle(el).opacity));
  await p.locator(".home-events").scrollIntoViewIfNeeded();
  await p.waitForTimeout(1500);
  const last = await p
    .locator("[data-reading] span")
    .last()
    .evaluate((el) => Number(getComputedStyle(el).opacity));
  assert.ok(first < 0.5 && last > 0.95, "Lecture progressive effective");
  report.motion.push({ readingStart: first, readingEnd: last });
  await p.evaluate(() => window.scrollTo(0, 0));
  await p.waitForTimeout(500);
  await p.screenshot({ path: ".shots/qa/normal-home-hero.png" });
  await p.locator(".desktop-nav a").filter({ hasText: "Articles" }).click();
  await p.waitForURL("**/articles");
  await p.locator(".article-row").first().waitFor();
  await p.waitForTimeout(700);
  assert.equal(
    await p
      .locator("#curtain")
      .evaluate((el) => getComputedStyle(el).visibility),
    "hidden",
  );
  assert.equal(await p.evaluate(() => document.activeElement?.id), "main");
  await p.goBack();
  await p.getByRole("heading", { level: 1 }).waitFor();
  await p.waitForTimeout(1500);
  assert.match(await p.locator("h1").innerText(), /Une foi/);
  await p.emulateMedia({ reducedMotion: "reduce" });
  await p.waitForTimeout(200);
  assert.equal(
    await p
      .locator("[data-reading] span")
      .last()
      .evaluate((el) => getComputedStyle(el).opacity),
    "1",
  );
  await p.setViewportSize({ width: 390, height: 500 });
  await p.getByRole("button", { name: "Menu", exact: true }).click();
  const dialog = p.locator("#mobile-menu");
  await dialog.waitFor({ state: "visible" });
  await dialog
    .getByRole("link", { name: /Nous rencontrer/ })
    .scrollIntoViewIfNeeded();
  await dialog.getByRole("link", { name: /Nous rencontrer/ }).click();
  await p.waitForURL("**/contact");
  await p.getByRole("heading", { level: 1 }).waitFor();
  assert.equal(await p.locator("dialog[open]").count(), 0);
  assert.deepEqual(report.errors, []);
  console.log(JSON.stringify(report, null, 2));
  await writeFile(
    ".shots/qa/interactions.json",
    JSON.stringify(report, null, 2),
  );
} finally {
  await b.close();
}
