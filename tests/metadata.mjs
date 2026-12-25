import { chromium } from "playwright";
import assert from "node:assert/strict";
const b = await chromium.launch();
try {
  const p = await b.newPage();
  await p.goto("http://127.0.0.1:4417/articles");
  const first = await p.title();
  await p.goto("http://127.0.0.1:4417/evenements");
  assert.notEqual(
    await p.title(),
    first,
    "Chaque page doit posséder son titre",
  );
  console.log("PASS unique page metadata");
} finally {
  await b.close();
}
