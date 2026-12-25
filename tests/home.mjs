import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 1000 },
    reducedMotion: "reduce",
  });
  await page.goto("http://127.0.0.1:4417/");
  await page.waitForLoadState("networkidle");
  assert.match(
    await page.locator("h1").innerText(),
    /Une foi[\s\S]*rassemble/,
    "Accueil pastoral et titre requis",
  );
  assert.equal(
    await page.locator("img.church").count(),
    1,
    "Église détourée à droite",
  );
  await page
    .getByRole("button", { name: "Article suivant", exact: true })
    .click();
  assert.match(
    await page.locator(".featured-copy h2").innerText(),
    /fraternité/,
  );
  assert.ok(
    await page.getByRole("link", { name: /Tous les événements/ }).count(),
  );
  assert.equal(await page.locator("footer").count(), 1);
  assert.equal(
    await page.evaluate(
      () => document.documentElement.scrollWidth > innerWidth,
    ),
    false,
  );
  console.log("PASS home: hero, church, carousel, events, footer, no overflow");
} finally {
  await browser.close();
}
