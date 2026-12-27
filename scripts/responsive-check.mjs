// Responsive + no-JS check: node scripts/responsive-check.mjs
import puppeteer from "puppeteer-core";
const base = "http://localhost:3100";
const pages = ["/", "/services/iphone-repair-ulhasnagar", "/services/mobile-motherboard-repair-ulhasnagar"];
const sizes = [[375, 812, true], [390, 844, true], [402, 874, true], [768, 1024, true], [1440, 900, false], [1920, 1080, false]];
const b = await puppeteer.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true });
let bad = 0;
for (const path of pages) {
  for (const [w, h, mobile] of sizes) {
    const p = await b.newPage();
    await p.setViewport({ width: w, height: h, isMobile: mobile, hasTouch: mobile });
    await p.goto(base + path, { waitUntil: "networkidle0" });
    await new Promise((r) => setTimeout(r, 900));
    const sw = await p.evaluate(() => document.documentElement.scrollWidth);
    const ok = sw <= w;
    if (!ok) bad++;
    console.log(`${ok ? "PASS" : "FAIL"}  ${path} @${w}px scrollWidth=${sw}`);
    if (path.includes("iphone") && w === 390) await p.screenshot({ path: "/tmp/ahuja/svc-m.png", fullPage: false });
    if (path.includes("iphone") && w === 1440) await p.screenshot({ path: "/tmp/ahuja/svc-d.png", fullPage: false });
    await p.close();
  }
}
// JavaScript disabled: content must still be in the HTML
const p = await b.newPage();
await p.setJavaScriptEnabled(false);
await p.goto(base + "/services/iphone-repair-ulhasnagar", { waitUntil: "load" });
const txt = await p.evaluate(() => document.body.innerText);
for (const needle of ["iPhone Repair in Ulhasnagar", "Where can I repair my iPhone in Ulhasnagar?", "10, Maruti Complex", "Common problems we see"]) {
  const ok = txt.includes(needle);
  if (!ok) bad++;
  console.log(`${ok ? "PASS" : "FAIL"}  no-JS content: "${needle}"`);
}
await b.close();
console.log(bad ? `${bad} FAILED` : "RESPONSIVE + NO-JS: ALL PASSED");
