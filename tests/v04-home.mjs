import { chromium } from "playwright";
import assert from "node:assert/strict";
const b = await chromium.launch();
try {
  const p = await b.newPage({ reducedMotion: "reduce" });
  for (const width of [390, 768, 1440, 1920]) {
    await p.setViewportSize({ width, height: 1000 });
    await p.goto("http://127.0.0.1:4417/");
    await p.waitForLoadState("networkidle");
    const sizes = await p.evaluate(() => {
      const rect = (s) => document.querySelector(s).getBoundingClientRect();
      return {
        hero: rect(".hero").height,
        collage: rect(".faith-collage").height,
        church: rect(".church").height,
        total: rect(".faith-collage").bottom - rect(".hero").top,
        overflow: document.documentElement.scrollWidth > innerWidth + 1,
        clipped: [...document.querySelectorAll(".faith-main,.faith-secondary")]
          .filter((n) => n.scrollWidth > n.clientWidth + 1)
          .map((n) => n.className),
      };
    });
    console.log(width, sizes);
    assert.ok(
      sizes.total < 930,
      "Hero et collage doivent former une composition compacte",
    );
    if (width >= 1440) {
      assert.ok(sizes.hero < 590);
      assert.ok(sizes.church < 470);
      assert.ok(sizes.collage < 360);
    }
    assert.equal(sizes.overflow, false);
    assert.deepEqual(sizes.clipped, []);
  }
  console.log(
    "PASS compact home: proportioned hero + collage, smaller church, intact type, four widths",
  );
} finally {
  await b.close();
}
