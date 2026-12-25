import { chromium } from "playwright";
import { writeFile } from "node:fs/promises";
const b = await chromium.launch();
try {
  const p = await b.newPage({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 1,
  });
  await p.addInitScript(() => {
    window.__vitals = { lcp: 0, cls: 0 };
    new PerformanceObserver((list) => {
      for (const e of list.getEntries()) window.__vitals.lcp = e.startTime;
    }).observe({ type: "largest-contentful-paint", buffered: true });
    new PerformanceObserver((list) => {
      for (const e of list.getEntries())
        if (!e.hadRecentInput) window.__vitals.cls += e.value;
    }).observe({ type: "layout-shift", buffered: true });
  });
  const session = await p.context().newCDPSession(p);
  await session.send("Emulation.setCPUThrottlingRate", { rate: 4 });
  await session.send("Network.enable");
  await session.send("Network.emulateNetworkConditions", {
    offline: false,
    latency: 100,
    downloadThroughput: 200000,
    uploadThroughput: 100000,
  });
  await p.goto(
    process.argv[2] || process.env.SITE_URL || "http://127.0.0.1:4417/",
  );
  await p.waitForLoadState("networkidle");
  await p.waitForTimeout(3000);
  const metrics = await p.evaluate(() => ({
    ...window.__vitals,
    transferBytes: performance
      .getEntriesByType("resource")
      .reduce((sum, r) => sum + r.transferSize, 0),
    resourceCount: performance.getEntriesByType("resource").length,
  }));
  console.log(
    JSON.stringify(
      {
        method:
          "Chromium, CPU x4, latency 100ms, 200KB/s, cold navigation, local production",
        ...metrics,
      },
      null,
      2,
    ),
  );
  await writeFile(
    ".shots/qa/performance.json",
    JSON.stringify(metrics, null, 2),
  );
} finally {
  await b.close();
}
