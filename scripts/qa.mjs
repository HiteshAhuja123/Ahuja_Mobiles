// Visual QA: node scripts/qa.mjs <width> <height> <prefix> [mobile]
import puppeteer from "puppeteer-core";
const [w, h, prefix, mobile] = [+process.argv[2], +process.argv[3], process.argv[4], process.argv[5] === "mobile"];
const b = await puppeteer.launch({
  executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: true,
});
const p = await b.newPage();
await p.setViewport({ width: w, height: h, deviceScaleFactor: 1, isMobile: mobile, hasTouch: mobile });
await p.goto("http://localhost:3100", { waitUntil: "networkidle0" });
await new Promise((r) => setTimeout(r, 1800));
console.log("overflow:", await p.evaluate(() => [document.documentElement.scrollWidth, innerWidth]));
const total = await p.evaluate(() => document.documentElement.scrollHeight);
let i = 0;
for (let y = 0; y < total; y += h) {
  await p.evaluate((y) => window.scrollTo(0, y), y);
  await new Promise((r) => setTimeout(r, 1300));
  await p.screenshot({ path: `/tmp/ahuja/${prefix}-${String(i++).padStart(2, "0")}.png` });
}
console.log("shots", i, "height", total);
await b.close();
