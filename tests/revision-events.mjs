import { chromium } from "playwright";
import assert from "node:assert/strict";
const b = await chromium.launch();
try {
  const p = await b.newPage({ viewport: { width: 1440, height: 1000 } });
  await p.goto("http://127.0.0.1:4417/");
  await p.waitForLoadState("networkidle");
  const rail = p.locator(".event-rail");
  await rail.waitFor({ timeout: 3000 });
  await rail.scrollIntoViewIfNeeded();
  await p.waitForTimeout(300);
  assert.equal(
    await p
      .getByRole("button", { name: /Événements (précédents|suivants)/ })
      .count(),
    0,
    "Aucune commande back/next",
  );
  assert.equal(
    await rail.evaluate((el) => getComputedStyle(el).overflowX),
    "hidden",
    "Pas de rail natif avec barre",
  );
  const cards = p.locator(".rail-slide");
  const a = await cards.nth(0).boundingBox();
  const next = await cards.nth(1).boundingBox();
  assert.ok(a.width > next.width * 1.35, "La carte de gauche est dominante");
  const viewport = await rail.boundingBox();
  const x = viewport.x + Math.min(420, a.width * 0.7);
  const y = viewport.y + 180;
  await p.mouse.move(x, y);
  await p.mouse.down();
  await p.mouse.move(x - 390, y, { steps: 22 });
  await p.waitForTimeout(130);
  await p.mouse.up();
  await p.waitForTimeout(1100);
  assert.equal(
    new URL(p.url()).pathname,
    "/",
    "Un glisser ne doit pas ouvrir une fiche",
  );
  assert.equal(await rail.getAttribute("data-active"), "1");
  const promoted = await cards.nth(1).boundingBox();
  const following = await cards.nth(2).boundingBox();
  assert.ok(
    promoted.width > following.width * 1.35,
    "La carte suivante grandit en prenant la première place",
  );
  assert.ok(Math.abs(promoted.x - viewport.x) < 4);
  await rail.focus();
  await p.keyboard.press("ArrowRight");
  await p.waitForTimeout(1100);
  assert.equal(
    await rail.getAttribute("data-active"),
    "2",
    "Alternative clavier",
  );
  await p.keyboard.press("Home");
  await p.waitForTimeout(1100);
  assert.equal(await rail.getAttribute("data-active"), "0");
  console.log(
    "PASS events drag: no arrows/scrollbar, dominant left card, promotion, no accidental navigation, keyboard",
  );
} finally {
  await b.close();
}
