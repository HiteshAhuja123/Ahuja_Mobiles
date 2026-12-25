import puppeteer from "puppeteer-core";
const A = (fill, x = 0, y = 0, s = 1) =>
  `<path transform="translate(${x} ${y}) scale(${s})" fill="${fill}" fill-rule="evenodd" d="M7 54V17q0-7 7-7h36q7 0 7 7v37H43V43H21v11ZM21 21v12h22V21Z"/>`;
const variants = {
  // 1: phone body in ivory, squared A on its screen
  v1: `<rect width="64" height="64" rx="12" fill="#273746"/><rect x="14" y="4" width="36" height="56" rx="7" fill="#F7F7F4"/>${A("#273746", 18.6, 14.6, 0.53)}<rect x="27" y="7.5" width="10" height="2.2" rx="1.1" fill="#273746"/>`,
  // 2: big squared A, small bronze phone bottom-right
  v2: `<rect width="64" height="64" rx="12" fill="#273746"/>${A("#F7F7F4", 0, -2, 1)}<rect x="40" y="38" width="18" height="24" rx="4" fill="#B18B62"/><rect x="43" y="42" width="12" height="15" rx="1.5" fill="#273746"/>`,
  // 3: ivory tile, slate A, small phone notch top
  v3: `<rect width="64" height="64" rx="12" fill="#F7F7F4" stroke="#273746" stroke-width="3"/>${A("#273746", 0, 0, 1)}<rect x="26" y="4" width="12" height="3" rx="1.5" fill="#B18B62"/>`,
};
const svg = (b) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${b}</svg>`;
const html = `<body style="margin:0;padding:20px;background:#fff;font:14px sans-serif">${Object.entries(variants)
  .map(([k, b]) => `<div style="display:inline-block;margin:10px;text-align:center">${k}<br><div style="width:200px">${svg(b)}</div><div style="display:flex;gap:10px;align-items:end;justify-content:center;margin-top:8px"><div style="width:32px">${svg(b)}</div><div style="width:16px">${svg(b)}</div></div></div>`)
  .join("")}</body>`;
const b = await puppeteer.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true });
const p = await b.newPage();
await p.setViewport({ width: 800, height: 340 });
await p.setContent(html);
await p.screenshot({ path: "/tmp/ahuja/icons.png" });
await b.close();
