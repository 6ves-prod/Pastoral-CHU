import { chromium } from "playwright";
import assert from "node:assert/strict";
const b = await chromium.launch();
try {
  const p = await b.newPage({ reducedMotion: "reduce" });
  await p.goto("http://127.0.0.1:4417/galerie/ensemble");
  await p.waitForLoadState("networkidle");
  await p.addScriptTag({ path: "node_modules/axe-core/axe.min.js" });
  const result = await p.evaluate(() => window.axe.run());
  console.log(
    JSON.stringify(
      result.violations.map((v) => ({ id: v.id, nodes: v.nodes })),
      null,
      2,
    ),
  );
  assert.equal(result.violations.length, 0);
  console.log("PASS gallery axe");
} finally {
  await b.close();
}
