import { chromium } from "playwright";
const b = await chromium.launch();
try {
  const p = await b.newPage();
  p.on("request", (r) =>
    console.log("REQ", r.url(), r.headers()["accept-encoding"]),
  );
  p.on("response", async (r) =>
    console.log(
      "RES",
      r.url(),
      r.headers()["content-encoding"],
      r.headers()["content-length"],
    ),
  );
  await p.goto("http://127.0.0.1:4418/");
  await p.waitForLoadState("networkidle");
  console.log(
    await p.evaluate(() =>
      performance.getEntriesByType("resource").map((r) => ({
        url: r.name,
        encoded: r.encodedBodySize,
        decoded: r.decodedBodySize,
        transfer: r.transferSize,
      })),
    ),
  );
} finally {
  await b.close();
}
