import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 1000 },
    reducedMotion: "reduce",
  });
  await page.goto("http://127.0.0.1:4417/");
  await page.waitForLoadState("networkidle");
  await page.locator(".faith-collage").waitFor({ timeout: 3000 });
  assert.ok(
    (await page.locator(".faith-block").count()) >= 12,
    "Bandeau composé de vrais blocs emboîtés",
  );
  const bands = await page
    .locator(".faith-main,.faith-secondary")
    .evaluateAll((els) =>
      els.map((el) => {
        const r = el.getBoundingClientRect();
        return {
          left: r.left,
          right: r.right,
          top: r.top,
          bottom: r.bottom,
          rotation: getComputedStyle(el).rotate,
          text: el.textContent,
        };
      }),
    );
  assert.equal(bands.length, 2);
  assert.ok(bands[1].top >= bands[0].bottom - 1);
  assert.ok(
    bands[1].left > bands[0].left,
    "Décroché horizontal entre les deux lignes",
  );
  assert.ok(
    bands.every((b) => b.rotation === "none" || b.rotation === "0deg"),
    "Pas de cartes inclinées",
  );
  for (const width of [390, 768, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.waitForTimeout(150);
    console.log(
      "WIDTH",
      width,
      await page.evaluate(() => ({
        scroll: document.documentElement.scrollWidth,
        bad: [...document.querySelectorAll("body>*,main>*,.faith-board>*")]
          .filter((el) => el.getBoundingClientRect().right > innerWidth + 1)
          .map((el) => ({
            class: el.className,
            right: el.getBoundingClientRect().right,
          })),
      })),
    );
    assert.equal(
      await page.evaluate(
        () => document.documentElement.scrollWidth > innerWidth + 1,
      ),
      false,
    );
  }
  console.log(
    "PASS collage: blocs emboîtés, deux bandes, décroché, angles droits, responsive",
  );
} finally {
  await browser.close();
}
