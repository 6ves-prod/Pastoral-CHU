import { chromium } from "playwright";
import assert from "node:assert/strict";
const b = await chromium.launch();
try {
  const p = await b.newPage({ viewport: { width: 1440, height: 1000 } });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.goto("http://127.0.0.1:4417/evenements");
  await p.waitForLoadState("networkidle");
  assert.equal(
    await p.locator(".events-orbit").count(),
    1,
    "Hero événement : titre central entouré de photos",
  );
  assert.equal(
    await p.locator(".event-triptych").count(),
    0,
    "Ancien triptyque remplacé",
  );
  assert.equal(await p.locator(".orbit-card").count(), 5);
  assert.equal(
    await p
      .locator(
        ".orbit-card-caption,.orbit-photo-note,.events-page>.page-shell>.demo-note",
      )
      .count(),
    0,
    "Sans légendes ni notes de démonstration sur cette page",
  );
  const heading = await p.locator(".events-orbit h1").boundingBox();
  const boxes = await p.locator(".orbit-card").evaluateAll((ns) =>
    ns.map((n) => {
      const r = n.getBoundingClientRect();
      return { x: r.x, y: r.y, w: r.width, h: r.height };
    }),
  );
  assert.ok(
    boxes.some((r) => r.x + r.w < heading.x + 10) &&
      boxes.some((r) => r.x > heading.x + heading.width - 10),
    "Photos réparties autour du titre",
  );
  const center = heading.x + heading.width / 2;
  assert.equal(
    boxes.filter((r) => r.x + r.w / 2 < center).length,
    3,
    "Trois photos à gauche",
  );
  assert.equal(
    boxes.filter((r) => r.x + r.w / 2 > center).length,
    2,
    "Deux photos à droite",
  );
  const layer = p.locator(".orbit-parallax").first(),
    tile = p.locator(".orbit-tilt").first();
  const hero = await p.locator(".events-orbit").boundingBox();
  await p.mouse.move(hero.x + hero.width * 0.5, hero.y + hero.height * 0.35);
  await p.waitForTimeout(500);
  const rest = await layer.evaluate((n) => getComputedStyle(n).transform);
  await p.mouse.move(hero.x + hero.width * 0.73, hero.y + hero.height * 0.6);
  await p.waitForTimeout(500);
  assert.notEqual(
    await layer.evaluate((n) => getComputedStyle(n).transform),
    rest,
    "Les photos réagissent au curseur dans la section",
  );
  const card = await p.locator(".orbit-card").first().boundingBox();
  await p.mouse.move(card.x + card.width * 0.85, card.y + card.height * 0.18);
  await p.waitForTimeout(500);
  const one = await tile.evaluate((n) => {
    const m = new DOMMatrixReadOnly(getComputedStyle(n).transform);
    return { z: m.m43, rx: m.m23, ry: m.m13 };
  });
  await p.mouse.move(card.x + card.width * 0.18, card.y + card.height * 0.82);
  await p.waitForTimeout(500);
  const two = await tile.evaluate((n) => {
    const m = new DOMMatrixReadOnly(getComputedStyle(n).transform);
    return { z: m.m43, rx: m.m23, ry: m.m13 };
  });
  assert.ok(
    Math.abs(one.ry - two.ry) > 0.04 && Math.abs(one.rx - two.rx) > 0.04,
    "L’inclinaison suit le coin survolé, pas une animation de survol prédéfinie",
  );
  await p.mouse.move(2, 2);
  await p.waitForTimeout(900);
  const neutral = await tile.evaluate((n) => {
    const m = new DOMMatrixReadOnly(getComputedStyle(n).transform);
    return Math.abs(m.m13) + Math.abs(m.m23) + Math.abs(m.m43);
  });
  assert.ok(neutral < 0.1, "Retour au repos");
  await p.emulateMedia({ reducedMotion: "reduce" });
  await p.waitForTimeout(300);
  await p.locator(".orbit-card").first().hover();
  await p.waitForTimeout(300);
  assert.ok(
    await tile.evaluate((n) => getComputedStyle(n).transform === "none"),
    "Pas de 3D avec mouvement réduit",
  );
  for (const w of [390, 768, 1024]) {
    await p.setViewportSize({ width: w, height: 900 });
    await p.waitForTimeout(150);
    assert.equal(
      await p.evaluate(
        () => document.documentElement.scrollWidth > innerWidth + 1,
      ),
      false,
    );
    assert.ok(await p.locator(".events-orbit h1").isVisible());
  }
  await p.setViewportSize({ width: 1440, height: 1000 });
  await p.locator(".orbit-card").first().click();
  await p.waitForURL("**/evenements/journee-fraternelle");
  assert.deepEqual(errors, []);
  console.log(
    "PASS events orbit: 5 images, central title, global parallax, real corner-dependent 3D, reset, reduced motion, responsive, real navigation",
  );
} finally {
  await b.close();
}
