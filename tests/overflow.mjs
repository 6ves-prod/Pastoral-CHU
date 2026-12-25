import { chromium } from "playwright";
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1024, height: 1000 } });
await p.goto("http://127.0.0.1:4417/");
await p.waitForTimeout(1800);
console.log(
  await p.evaluate(() => ({
    width: innerWidth,
    scroll: document.documentElement.scrollWidth,
    overflow: [...document.querySelectorAll("body *")]
      .filter((e) => {
        const r = e.getBoundingClientRect();
        return r.width > 0 && (r.right > innerWidth + 1 || r.left < -1);
      })
      .map((e) => ({
        tag: e.tagName,
        cls: e.className,
        left: e.getBoundingClientRect().left,
        right: e.getBoundingClientRect().right,
      }))
      .slice(0, 35),
  })),
);
await p.screenshot({ path: ".shots/qa/1024-overflow.png" });
await b.close();
