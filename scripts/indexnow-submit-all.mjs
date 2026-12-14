// One-off: submit every URL in the live sitemap to IndexNow.
// Run after a deploy that adds pages:  node scripts/indexnow-submit-all.mjs
const SITE = "https://www.raastarealty.com";
const KEY = "a792c0f1b12583fe28d136b785ede5b8";

const xml = await (await fetch(`${SITE}/sitemap.xml`)).text();
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
if (!urlList.length) throw new Error("No URLs found in sitemap");

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow: HTTP ${res.status} for ${urlList.length} URLs (200/202 = accepted)`);
