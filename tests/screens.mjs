import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
const b = await chromium.launch();
await mkdir(".shots", { recursive: true });
for (const [name, width, height] of [
  ["desktop", 1440, 1000],
  ["mobile", 390, 844],
]) {
  const p = await b.newPage({
    viewport: { width, height },
    reducedMotion: "reduce",
  });
  await p.goto("http://127.0.0.1:4417/");
  await p.waitForLoadState("networkidle");
  await p.screenshot({ path: `.shots/home-${name}.png` });
  for (
    let y = 0;
    y < (await p.evaluate(() => document.documentElement.scrollHeight));
    y += 700
  ) {
    await p.evaluate((y) => window.scrollTo(0, y), y);
    await p.waitForTimeout(50);
  }
  await p.screenshot({ path: `.shots/home-${name}-full.png`, fullPage: true });
  await p.close();
}
await b.close();
console.log("Screenshots saved in .shots");
