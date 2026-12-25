import { chromium } from "playwright";
import assert from "node:assert/strict";
const b = await chromium.launch();
try {
  const p = await b.newPage({
    viewport: { width: 390, height: 844 },
    reducedMotion: "reduce",
  });
  await p.goto("http://127.0.0.1:4417/");
  await p.waitForLoadState("networkidle");
  console.log(
    "COLLAGE",
    await p.locator(".faith-main,.faith-secondary").evaluateAll((els) =>
      els.map((el) => ({
        name: el.className,
        width: el.clientWidth,
        scrollWidth: el.scrollWidth,
        text: el.textContent,
      })),
    ),
  );
  assert.ok(
    await p
      .locator(".faith-main,.faith-secondary")
      .evaluateAll((els) =>
        els.every((el) => el.scrollWidth <= el.clientWidth + 1),
      ),
    "Aucun mot du collage ne doit être tronqué",
  );
  const rail = p.locator(".event-rail");
  await rail.scrollIntoViewIfNeeded();
  const r = await rail.boundingBox();
  const context = p.context();
  const session = await context.newCDPSession(p);
  const y = r.y + 150;
  await session.send("Input.dispatchTouchEvent", {
    type: "touchStart",
    touchPoints: [{ x: 300, y }],
  });
  for (let i = 1; i <= 18; i++) {
    await session.send("Input.dispatchTouchEvent", {
      type: "touchMove",
      touchPoints: [{ x: 300 - i * 12, y }],
    });
    await p.waitForTimeout(12);
  }
  await p.waitForTimeout(150);
  await session.send("Input.dispatchTouchEvent", {
    type: "touchEnd",
    touchPoints: [],
  });
  await p.waitForTimeout(300);
  assert.equal(
    await rail.getAttribute("data-active"),
    "1",
    "Balayage tactile mobile",
  );
  assert.equal(new URL(p.url()).pathname, "/");
  await rail.focus();
  await p.keyboard.press("End");
  await p.waitForTimeout(100);
  assert.equal(await rail.getAttribute("data-active"), "3");
  await p.keyboard.press("ArrowRight");
  assert.equal(await rail.getAttribute("data-active"), "3", "Borne de fin");
  await p.keyboard.press("Home");
  await p.waitForTimeout(100);
  const current = p.locator(".rail-slide").first();
  await current.click({ position: { x: 60, y: 120 } });
  await p.waitForURL("**/evenements/journee-fraternelle");
  await p.getByRole("heading", { level: 1 }).waitFor();
  console.log(
    "PASS touch: swipe, bounds, reduced motion, genuine click, intact collage text",
  );
} finally {
  await b.close();
}
