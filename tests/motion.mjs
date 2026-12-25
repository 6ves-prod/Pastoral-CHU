import { chromium } from "playwright";
import assert from "node:assert/strict";
const b = await chromium.launch();
try {
  const p = await b.newPage({ viewport: { width: 1440, height: 1000 } });
  await p.addInitScript(() => localStorage.setItem("pastorale-motion", "off"));
  await p.goto("http://127.0.0.1:4417/");
  await p.waitForLoadState("networkidle");
  assert.equal(await p.locator("footer button").count(), 0);
  assert.equal(
    await p.locator(".parole-ribbon").getAttribute("data-motion"),
    "on",
    "Ancienne préférence retirée, mouvement réglé par le système",
  );
  await p.locator(".parole-ribbon").scrollIntoViewIfNeeded();
  await p.emulateMedia({ reducedMotion: "reduce" });
  await p.waitForTimeout(250);
  assert.equal(
    await p.locator(".parole-ribbon").getAttribute("data-motion"),
    "off",
  );
  assert.equal(
    await p
      .locator("[data-reading] span")
      .last()
      .evaluate((n) => getComputedStyle(n).opacity),
    "1",
  );
  const x = await p
    .locator(".ribbon-track")
    .evaluate((n) => getComputedStyle(n).transform);
  await p.waitForTimeout(350);
  assert.equal(
    await p
      .locator(".ribbon-track")
      .evaluate((n) => getComputedStyle(n).transform),
    x,
  );
  await p.emulateMedia({ reducedMotion: "no-preference" });
  await p.waitForTimeout(200);
  assert.equal(
    await p.locator(".parole-ribbon").getAttribute("data-motion"),
    "on",
  );
  console.log(
    "PASS motion: no removed controls, live system preference, static readable fallback, restart",
  );
} finally {
  await b.close();
}
