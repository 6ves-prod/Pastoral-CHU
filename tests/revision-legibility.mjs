import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto("http://127.0.0.1:4417/");
  await page.waitForLoadState("networkidle");
  const sizes = await page
    .locator(
      ".footer-reference-nav nav a,.footer-practical nav a,.footer-new-bottom a",
    )
    .evaluateAll((nodes) =>
      nodes.map((n) => ({
        text: n.textContent.trim(),
        size: parseFloat(getComputedStyle(n).fontSize),
      })),
    );
  assert.deepEqual(
    sizes.filter((n) => n.size < 12),
    [],
    "Footer mobile : liens utiles à au moins 12 px",
  );
  for (const selector of [".footer-reference-nav nav", ".footer-practical"]) {
    const direction = await page
      .locator(selector)
      .first()
      .evaluate(
        (n) =>
          getComputedStyle(n).display === "grid" ||
          getComputedStyle(n).flexDirection === "column",
      );
    assert.ok(direction, "Navigation mobile composée en colonnes stables");
  }
  await page.locator(".faith-collage").scrollIntoViewIfNeeded();
  const clipped = await page.locator(".faith-block").evaluateAll((nodes) =>
    nodes
      .filter((n) => {
        const r = n.getBoundingClientRect();
        return r.left < 0 || r.right > innerWidth;
      })
      .map((n) => n.className),
  );
  assert.deepEqual(clipped, [], "Aucun bloc coupé pendant l’entrée mobile");
  console.log(
    "PASS mobile legibility: useful links >=12px, deliberate columns, collage entry within viewport",
  );
} finally {
  await browser.close();
}
