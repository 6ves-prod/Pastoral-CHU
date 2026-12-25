import { chromium } from "playwright";
import { mkdir, writeFile } from "node:fs/promises";
const browser = await chromium.launch();
await mkdir(".shots/revision", { recursive: true });
try {
  for (const [name, width, height] of [
    ["desktop", 1440, 1000],
    ["mobile", 390, 844],
  ]) {
    const p = await browser.newPage({
      viewport: { width, height },
      bypassCSP: true,
    });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await p.goto("http://127.0.0.1:4417/");
    await p.waitForLoadState("networkidle");
    await p.waitForTimeout(1000);
    for (const [section, selector] of [
      ["collage", ".faith-collage"],
      ["ribbon", ".parole-ribbon"],
      ["events", ".home-events"],
      ["footer", ".footer-rebuilt"],
    ]) {
      const el = p.locator(selector);
      await el.scrollIntoViewIfNeeded();
      await p.waitForTimeout(section === "ribbon" ? 1500 : 700);
      await el.screenshot({ path: `.shots/revision/${name}-${section}.png` });
    }
    await p.evaluate(() => scrollTo(0, 0));
    for (
      let y = 0;
      y < (await p.evaluate(() => document.documentElement.scrollHeight));
      y += 650
    ) {
      await p.evaluate((y) => scrollTo(0, y), y);
      await p.waitForTimeout(40);
    }
    await p.waitForTimeout(1000);
    await p.screenshot({
      path: `.shots/revision/${name}-full.png`,
      fullPage: true,
    });
    await p.addScriptTag({ path: "node_modules/axe-core/axe.min.js" });
    const axe = await p.evaluate(() => window.axe.run());
    await writeFile(
      `.shots/revision/${name}-axe.json`,
      JSON.stringify(
        axe.violations.map((v) => ({
          id: v.id,
          impact: v.impact,
          nodes: v.nodes.map((n) => ({
            target: n.target,
            summary: n.failureSummary,
          })),
        })),
        null,
        2,
      ),
    );
    console.log(
      name,
      "errors",
      errors,
      "axe",
      axe.violations.map((v) => v.id),
    );
    await p.close();
  }
} finally {
  await browser.close();
}
