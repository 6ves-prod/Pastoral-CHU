import { chromium } from "playwright";
import assert from "node:assert/strict";
const b = await chromium.launch();
try {
  const p = await b.newPage({ reducedMotion: "reduce" });
  await p.goto("http://127.0.0.1:4417/");
  await p.waitForLoadState("networkidle");
  assert.equal(
    await p.locator("footer button").count(),
    0,
    "Aucun bouton global d’animation dans le footer",
  );
  assert.equal(
    await p.locator(".footer-paths").count(),
    0,
    "Suppression complète de footer-paths",
  );
  assert.equal(
    await p.locator(".footer-practical").count(),
    1,
    "Bloc pratique conventionnel",
  );
  for (const w of [390, 768, 1440]) {
    await p.setViewportSize({ width: w, height: 1000 });
    await p.waitForTimeout(180);
    assert.equal(
      await p.evaluate(
        () => document.documentElement.scrollWidth > innerWidth + 1,
      ),
      false,
    );
    for (const route of ["/articles", "/formations", "/contact"])
      assert.ok(
        await p.locator(`.footer-practical a[href="${route}"]`).isVisible(),
      );
  }
  console.log(
    "PASS conventional footer: no pause, no timeline, real practical links, responsive",
  );
} finally {
  await b.close();
}
