import { chromium } from "playwright";
import { mkdir, writeFile } from "node:fs/promises";
const b = await chromium.launch();
await mkdir(".shots/v04", { recursive: true });
const reports = [];
try {
  for (const [device, width, height] of [
    ["desktop", 1440, 1100],
    ["mobile", 390, 844],
  ]) {
    const p = await b.newPage({ viewport: { width, height }, bypassCSP: true });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await p.goto("http://127.0.0.1:4417/");
    await p.waitForLoadState("networkidle");
    await p.waitForTimeout(1300);
    await p.screenshot({ path: `.shots/v04/${device}-home.png` });
    await p.locator(".parole-ribbon").scrollIntoViewIfNeeded();
    await p.waitForTimeout(1800);
    await p
      .locator(".parole-ribbon")
      .screenshot({ path: `.shots/v04/${device}-ribbon.png` });
    await p.locator("footer").scrollIntoViewIfNeeded();
    await p.waitForTimeout(1200);
    await p
      .locator("footer")
      .screenshot({ path: `.shots/v04/${device}-footer.png` });
    await p.goto("http://127.0.0.1:4417/evenements");
    await p.waitForLoadState("networkidle");
    await p.waitForTimeout(1200);
    await p
      .locator(".events-orbit")
      .screenshot({ path: `.shots/v04/${device}-events.png` });
    if (device === "desktop") {
      const r = await p.locator(".orbit-card").first().boundingBox();
      await p.mouse.move(r.x + r.width * 0.86, r.y + r.height * 0.16);
      await p.waitForTimeout(650);
      await p
        .locator(".events-orbit")
        .screenshot({ path: ".shots/v04/desktop-events-tilt.png" });
    }
    await p.addScriptTag({ path: "node_modules/axe-core/axe.min.js" });
    const axe = await p.evaluate(async () => ({
      violations: (await window.axe.run()).violations.map((v) => ({
        id: v.id,
        impact: v.impact,
        nodes: v.nodes.map((n) => ({
          target: n.target,
          summary: n.failureSummary,
        })),
      })),
    }));
    reports.push({ device, errors, ...axe });
    await p.close();
  }
  await writeFile(".shots/v04/report.json", JSON.stringify(reports, null, 2));
  console.log(JSON.stringify(reports, null, 2));
} finally {
  await b.close();
}
