import puppeteer from "puppeteer-core";
const b = await puppeteer.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true });
const p = await b.newPage();
await p.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
await p.goto("http://localhost:3100", { waitUntil: "networkidle0" });
const r = await p.evaluate(() => {
  const out = [];
  document.querySelectorAll("body *").forEach((e) => {
    const b = e.getBoundingClientRect();
    if (b.right > 391 && b.width > 0) out.push(`${e.tagName}.${String(e.className).slice(0, 50)} r=${Math.round(b.right)}`);
  });
  return out.slice(0, 15);
});
console.log(r.join("\n"));
await b.close();
