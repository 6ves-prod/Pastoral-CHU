import { chromium } from "playwright";
import assert from "node:assert/strict";
const b = await chromium.launch();
try {
  const p = await b.newPage({ reducedMotion: "reduce" });
  await p.goto("http://127.0.0.1:4417/evenements");
  assert.match(await p.locator("h1").innerText(), /rencontrer/);
  await p.getByRole("button", { name: "Retraite", exact: true }).click();
  assert.equal(await p.locator(".agenda-row").count(), 1);
  await p.locator(".agenda-row").click();
  await p.waitForURL("**/evenements/retraite-avent");
  await p
    .getByRole("heading", { name: "Le fil de la journée", exact: true })
    .waitFor();
  const [download] = await Promise.all([
    p.waitForEvent("download"),
    p.getByRole("button", { name: /Ajouter au calendrier/ }).click(),
  ]);
  assert.match(download.suggestedFilename(), /\.ics$/);
  await p.goto("http://127.0.0.1:4417/formations");
  await p.getByRole("button", { name: "Découverte", exact: true }).click();
  assert.equal(await p.locator(".training-band").count(), 2);
  await p.locator(".training-band").first().click();
  await p.getByRole("heading", { name: "Le parcours", exact: true }).waitFor();
  console.log(
    "PASS events/training: filters, programs, calendar export, details",
  );
} finally {
  await b.close();
}
