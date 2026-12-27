// SEO verification against a running server: node scripts/seo-check.mjs [base]
const base = process.argv[2] ?? "http://localhost:3100";
const canonicalHost = "https://www.ahujamobiles.com";
let fail = 0;
const ok = (c, m) => { console.log(`${c ? "PASS" : "FAIL"}  ${m}`); if (!c) fail++; };
const get = async (p) => { const r = await fetch(base + p); return { r, t: await r.text() }; };

// robots.txt
{
  const { r, t } = await get("/robots.txt");
  ok(r.status === 200, "robots.txt 200");
  for (const b of ["OAI-SearchBot", "GPTBot", "Googlebot", "Bingbot", "PerplexityBot", "ChatGPT-User"]) ok(t.includes(`User-Agent: ${b}`), `robots lists ${b}`);
  ok(t.includes(`Sitemap: ${canonicalHost}/sitemap.xml`), "robots points to canonical sitemap");
  ok(!/Disallow: \/\s*$/m.test(t) || t.includes("Allow: /"), "robots does not block the site");
}

// sitemap
const sm = await get("/sitemap.xml");
ok(sm.r.status === 200 && sm.r.headers.get("content-type")?.includes("xml"), "sitemap.xml 200 xml");
const urls = [...sm.t.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
ok(urls.length === 9, `sitemap has 9 URLs (got ${urls.length})`);
ok(urls.every((u) => u.startsWith(canonicalHost)), "all sitemap URLs use canonical host");
ok(new Set(urls).size === urls.length, "no duplicate sitemap URLs");

// llms.txt + profile
{
  const l = await get("/llms.txt");
  ok(l.r.status === 200 && l.t.includes("2005") && l.t.includes("+919822450850") && l.t.includes("421003"), "llms.txt has year, phone, postcode");
  ok(!/1990/.test(l.t), "llms.txt has no stale year");
  const j = await get("/ai-business-profile.json");
  let prof; try { prof = JSON.parse(j.t); } catch { prof = null; }
  ok(!!prof, "ai-business-profile.json is valid JSON");
  ok(prof?.establishedYear === 2005 && prof?.wholesale === false && prof?.authorisedServiceCentre === false, "profile: year 2005, not wholesale, not authorised");
}

// pages
const pages = ["/", ...urls.map((u) => new URL(u).pathname).filter((p) => p !== "/")];
const allLinks = new Set();
for (const p of pages) {
  const { r, t } = await get(p);
  ok(r.status === 200, `${p} 200`);
  const title = t.match(/<title>([^<]*)<\/title>/)?.[1] ?? "";
  const desc = t.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "";
  const canon = t.match(/<link rel="canonical" href="([^"]*)"/)?.[1] ?? "";
  ok(title.length > 20 && title.length <= 72, `${p} title ok (${title.length}): ${title}`);
  ok(desc.length >= 70 && desc.length <= 175, `${p} description ok (${desc.length})`);
  ok(canon === canonicalHost + (p === "/" ? "" : p) || canon === canonicalHost + p + "/" || canon === canonicalHost + "/", `${p} canonical ${canon}`);
  ok((t.match(/<h1[ >]/g) ?? []).length === 1, `${p} exactly one h1`);
  ok(!/Photo pending/.test(t), `${p} no "Photo pending" placeholders`);
  const blocks = [...t.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  ok(blocks.length >= 1, `${p} has JSON-LD (${blocks.length})`);
  for (const b of blocks) {
    try {
      const d = JSON.parse(b.replace(/\\u003c/g, "<"));
      const g = d["@graph"] ?? [d];
      const types = g.flatMap((n) => [].concat(n["@type"]));
      ok(true, `${p} JSON-LD parses: ${[...new Set(types)].join(", ")}`);
      const biz = g.find((n) => String(n["@id"]).endsWith("#business"));
      ok(!!biz && biz.foundingDate === "2005" && biz.telephone === "+919822450850" && biz.address?.postalCode === "421003", `${p} business node: year/phone/postcode`);
      ok(!JSON.stringify(d).includes("aggregateRating") && !JSON.stringify(d).includes('"review"'), `${p} no fake ratings/reviews`);
    } catch (e) { ok(false, `${p} JSON-LD invalid: ${e.message}`); }
  }
  for (const m of t.matchAll(/href="(\/[^"#]*)(#[^"]*)?"/g)) allLinks.add(m[1]);
}

// internal links
for (const l of [...allLinks].filter((l) => !l.startsWith("/_next") && !l.match(/\.(png|jpg|svg|ico|mp4|css|js|woff2?)$/))) {
  const r = await fetch(base + l);
  ok(r.status === 200, `internal link ${l} -> ${r.status}`);
}

// real assets referenced
for (const a of ["/images/brand/logo-512.png", "/images/shop/counter.jpg", "/images/shop/signage.jpg", "/images/shop/team-counter.jpg", "/images/shop/interior.jpg", "/icon.svg"]) {
  const r = await fetch(base + a);
  ok(r.status === 200, `asset ${a} -> ${r.status}`);
}
console.log(fail ? `\n${fail} CHECK(S) FAILED` : "\nALL CHECKS PASSED");
process.exit(fail ? 1 : 0);
