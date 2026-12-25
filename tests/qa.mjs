import { chromium } from "playwright";
import { mkdir, writeFile } from "node:fs/promises";
import {
  articles,
  events,
  trainings,
  references,
  albums,
  authors,
} from "../src/data.ts";
const base = "http://127.0.0.1:4417";
const routes = [
  "/",
  "/la-pastorale",
  "/les-peres",
  "/articles",
  "/evenements",
  "/formations",
  "/bibliographie",
  "/galerie",
  "/contact",
  "/recherche",
  "/mentions",
  ...articles.map((x) => "/articles/" + x.id),
  ...events.map((x) => "/evenements/" + x.id),
  ...trainings.map((x) => "/formations/" + x.id),
  ...references.map((x) => "/bibliographie/" + x.id),
  ...albums.map((x) => "/galerie/" + x.id),
  ...authors.map((x) => "/les-peres/" + x.id),
  "/introuvable",
  "/articles/inexistant",
];
const shots = [
  "/",
  "/la-pastorale",
  "/les-peres",
  "/les-peres/jean",
  "/articles",
  "/articles/une-parole-pour-la-route",
  "/evenements",
  "/evenements/retraite-avent",
  "/formations",
  "/formations/entrer-dans-la-bible",
  "/bibliographie",
  "/bibliographie/evangelii-gaudium",
  "/galerie",
  "/galerie/ensemble",
  "/contact",
  "/recherche",
  "/mentions",
  "/introuvable",
];
await mkdir(".shots/qa", { recursive: true });
const browser = await chromium.launch();
const reports = [];
for (const [device, width, height] of [
  ["desktop", 1440, 1000],
  ["mobile", 390, 844],
]) {
  const context = await browser.newContext({
    bypassCSP: true, // Only the audit harness injects axe; keep server CSP intact.
    viewport: { width, height },
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  let errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  for (const route of routes) {
    errors = [];
    await page.goto(base + route);
    await page.waitForLoadState("networkidle");
    // Hidden duplicate marquee images are lazy by design; force them to load only in QA.
    await page.evaluate(() => {
      for (const image of document.images) image.loading = "eager";
    });
    for (
      let y = 0;
      y < (await page.evaluate(() => document.documentElement.scrollHeight));
      y += 850
    ) {
      await page.evaluate((y) => window.scrollTo(0, y), y);
      await page.waitForTimeout(20);
    }
    await page.evaluate(async () => {
      await Promise.all(
        [...document.images]
          .filter((i) => i.currentSrc)
          .map((i) => i.decode().catch(() => {})),
      );
      window.scrollTo(0, 0);
    });
    const dom = await page.evaluate(() => ({
      title: document.title,
      h1: document.querySelectorAll("h1").length,
      overflow: document.documentElement.scrollWidth > innerWidth + 1,
      brokenImages: [...document.images]
        .filter(
          (i) =>
            i.getBoundingClientRect().width > 0 &&
            (!i.complete || !i.naturalWidth),
        )
        .map((i) => i.currentSrc),
      links: [...document.querySelectorAll("a[href]")]
        .map((a) => a.getAttribute("href"))
        .filter((h) => h.startsWith("/") && !h.startsWith("//")),
      offscreen: [...document.querySelectorAll("main h1,main h2,main p")]
        .filter((e) => {
          const r = e.getBoundingClientRect();
          return r.width > 0 && (r.left < -5 || r.right > innerWidth + 5);
        })
        .map((e) => e.textContent.slice(0, 70)),
    }));
    await page.addScriptTag({ path: "node_modules/axe-core/axe.min.js" });
    const axe = await page.evaluate(() =>
      window.axe.run(document, {
        rules: { "color-contrast": { enabled: true } },
      }),
    );
    const violations = axe.violations.map((v) => ({
      id: v.id,
      impact: v.impact,
      nodes: v.nodes.map((n) => ({
        target: n.target,
        summary: n.failureSummary,
      })),
    }));
    const report = { device, route, ...dom, errors: [...errors], violations };
    reports.push(report);
    if (shots.includes(route)) {
      const slug = route === "/" ? "home" : route.slice(1).replaceAll("/", "_");
      await page.screenshot({ path: `.shots/qa/${device}-${slug}-hero.png` });
      await page.screenshot({
        path: `.shots/qa/${device}-${slug}-full.png`,
        fullPage: true,
      });
    }
    await writeFile(".shots/qa/report.json", JSON.stringify(reports, null, 2));
    console.log(
      device,
      route,
      "h1",
      dom.h1,
      "overflow",
      dom.overflow,
      "errors",
      errors.length,
      "axe",
      violations.map((v) => v.id).join(","),
    );
  }
  await context.close();
}
await browser.close();
const bad = reports.filter(
  (r) =>
    r.overflow ||
    r.h1 !== 1 ||
    r.brokenImages.length ||
    r.errors.length ||
    r.violations.some((v) => ["serious", "critical"].includes(v.impact)),
);
const badLinks = [...new Set(reports.flatMap((r) => r.links))].filter(
  (h) => !routes.includes(h.split("?")[0]),
);
await writeFile(
  ".shots/qa/summary.json",
  JSON.stringify(
    {
      routes: routes.length,
      checks: reports.length,
      screenshots: shots.length * 4,
      problemChecks: bad.length,
      badLinks,
      issues: bad.map((r) => ({
        device: r.device,
        route: r.route,
        overflow: r.overflow,
        images: r.brokenImages,
        errors: r.errors,
        violations: r.violations,
      })),
    },
    null,
    2,
  ),
);
console.log(
  "SUMMARY",
  JSON.stringify({
    routes: routes.length,
    checks: reports.length,
    problemChecks: bad.length,
    badLinks,
  }),
);
if (bad.length || badLinks.length) process.exitCode = 1;
