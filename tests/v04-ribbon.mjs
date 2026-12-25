import { chromium } from "playwright";
import assert from "node:assert/strict";
const b = await chromium.launch();
try {
  const p = await b.newPage({ viewport: { width: 1440, height: 1000 } });
  await p.goto("http://127.0.0.1:4417/");
  await p.waitForLoadState("networkidle");
  const ribbon = p.locator(".parole-ribbon");
  await ribbon.scrollIntoViewIfNeeded();
  await p.waitForTimeout(300);
  assert.equal(
    await ribbon.locator("button").count(),
    0,
    "Aucun bouton pause du ruban",
  );
  const padding = await ribbon.evaluate((n) => {
    const s = getComputedStyle(n);
    return parseFloat(s.paddingTop) + parseFloat(s.paddingBottom);
  });
  assert.ok(padding <= 70, "Padding vertical compact");
  await ribbon.hover();
  const x = () =>
    p
      .locator(".ribbon-track")
      .evaluate(
        (n) => new DOMMatrixReadOnly(getComputedStyle(n).transform).m41,
      );
  const before = await x();
  await p.waitForTimeout(900);
  assert.ok(
    (await x()) < before - 30,
    "Le survol ne doit pas arrêter le défilement",
  );
  const samples = await p.evaluate(async () => {
    const nodes = [
      ...document.querySelectorAll(".ribbon-group:first-child .ribbon-phrase"),
    ];
    const data = [];
    for (let i = 0; i < 90; i++) {
      const n = nodes[0];
      const image = n.querySelector(".ribbon-image");
      const words = n.querySelectorAll(".ribbon-word");
      const a = words[0].getBoundingClientRect(),
        c = words[1].getBoundingClientRect();
      data.push({
        width: image.getBoundingClientRect().width,
        gap: c.left - a.right,
        font: parseFloat(getComputedStyle(words[0]).fontSize),
        copyWidth: document
          .querySelectorAll(".ribbon-group")[1]
          .getBoundingClientRect().width,
        groupWidth: n.parentElement.getBoundingClientRect().width,
      });
      await new Promise((r) => setTimeout(r, 80));
    }
    return data;
  });
  const min = Math.min(...samples.map((s) => s.gap)),
    max = Math.max(...samples.map((s) => s.gap));
  assert.ok(
    min <= samples[0].font * 0.36 + 2,
    "Image fermée : seulement une espace typographique",
  );
  assert.ok(
    max - min > 150,
    "Image ouverte : la place doit revenir entre les mots",
  );
  assert.ok(
    samples.every((s) => Math.abs(s.copyWidth - s.groupWidth) < 1),
    "Copies du ruban synchronisées pour le raccord",
  );
  await p.emulateMedia({ reducedMotion: "reduce" });
  await p.waitForTimeout(300);
  assert.equal(await ribbon.getAttribute("data-motion"), "off");
  const stopped = await x();
  await p.waitForTimeout(400);
  assert.ok(Math.abs((await x()) - stopped) < 1);
  console.log(
    "PASS ribbon v04: no controls, no hover pause, true inline reflow, synchronized seam, reduced motion",
    { minGap: min, maxGap: max },
  );
} finally {
  await b.close();
}
