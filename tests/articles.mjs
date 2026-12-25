import { chromium } from "playwright";
import assert from "node:assert/strict";
const b = await chromium.launch();
try {
  const p = await b.newPage({ reducedMotion: "reduce" });
  await p.goto("http://127.0.0.1:4417/articles");
  await p.waitForLoadState("networkidle");
  assert.match(
    await p.locator("h1").innerText({ timeout: 4000 }),
    /Paroles/,
    "Index des articles présent",
  );
  await p.getByRole("button", { name: "Méditation", exact: true }).click();
  await p.waitForFunction(
    () => document.querySelectorAll(".article-row").length === 2,
  );
  assert.equal(
    await p.locator(".article-row").count(),
    2,
    "Filtre de catégorie",
  );
  await p.locator(".article-row").first().click();
  await p.waitForURL("**/articles/une-parole-pour-la-route");
  await p
    .getByRole("heading", { name: "Pour aller plus loin", exact: true })
    .waitFor();
  await p.getByRole("link", { name: /Evangelii gaudium/ }).click();
  await p.waitForURL("**/bibliographie/evangelii-gaudium");
  await p.getByRole("heading", { name: "Cité dans", exact: true }).waitFor();
  console.log(
    "PASS articles: filter, reading, bibliography and reverse citation",
  );
} finally {
  await b.close();
}
