import { chromium } from "playwright";
import assert from "node:assert/strict";
const b = await chromium.launch();
try {
  const p = await b.newPage({
    reducedMotion: "reduce",
    viewport: { width: 390, height: 844 },
  });
  await p.goto("http://127.0.0.1:4417/galerie");
  assert.match(await p.locator("h1").innerText(), /visages/);
  await p.locator(".album-card").first().click();
  await p.waitForURL("**/galerie/ensemble");
  await p
    .getByRole("button", { name: "Agrandir la photo 1", exact: true })
    .click();
  await p
    .getByRole("dialog", { name: "Visionneuse de photographies" })
    .waitFor();
  await p.keyboard.press("ArrowRight");
  assert.match(await p.locator(".lightbox-count").innerText(), /2 \/ 3/);
  await p.keyboard.press("Escape");
  assert.equal(await p.locator("dialog[open]").count(), 0);
  await p.goto("http://127.0.0.1:4417/recherche?q=fraternite");
  assert.ok(
    (await p.locator(".search-result").count()) > 0,
    "Recherche sans accents",
  );
  await p.goto("http://127.0.0.1:4417/la-pastorale");
  assert.match(await p.locator("h1").innerText(), /Église/);
  await p.getByRole("button", { name: "Menu", exact: true }).click();
  await p.keyboard.press("Escape");
  assert.equal(await p.locator("dialog[open]").count(), 0);
  await p.goto("http://127.0.0.1:4417/les-peres/jean");
  await p.getByRole("heading", { name: "Père Jean", exact: true }).waitFor();
  assert.ok((await p.locator(".article-row").count()) > 0);
  await p.goto("http://127.0.0.1:4417/contact");
  assert.match(await p.locator("main").innerText(), /non configuré/);
  console.log(
    "PASS community: gallery, keyboard lightbox, search, mobile menu, author, contact honesty",
  );
} finally {
  await b.close();
}
