import puppeteer from "puppeteer-core";
import fs from "node:fs";
const svg = fs.readFileSync("src/app/icon.svg", "utf8");
const b = await puppeteer.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true });
const p = await b.newPage();
await p.setViewport({ width: 512, height: 512 });
await p.setContent(`<body style="margin:0">${svg.replace("<svg ", '<svg width="512" height="512" ')}</body>`);
await p.screenshot({ path: "public/images/brand/logo-512.png", omitBackground: true });
await b.close();
